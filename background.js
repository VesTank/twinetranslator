let queue = Promise.resolve();
const sleep = ms => new Promise(r => setTimeout(r, ms));

chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg.type !== 'translate') return;
  // Запросы идут строго по одному, чтобы не упираться в лимиты
  queue = queue.then(() => translate(msg.texts))
    .then(result => reply({ result }), e => reply({ error: e.message }));
  return true;
});

async function translate(texts) {
  const cfg = await chrome.storage.local.get(['url', 'model', 'key', 'glossary']);
  if (!cfg.url || !cfg.model) throw new Error('Открой настройки расширения и нажми «Сохранить»');
  const keyOf = t => `c:${cfg.model}|${t}`;
  const unique = [...new Set(texts)];
  const cache = await chrome.storage.local.get(unique.map(keyOf));
  const missing = unique.filter(t => cache[keyOf(t)] === undefined);
  if (missing.length) await ask(missing, cfg, async (src, out) => {
    const add = Object.fromEntries(src.map((s, i) => [keyOf(s), out[i]]));
    Object.assign(cache, add);
    await chrome.storage.local.set(add);
  });
  return texts.map(t => cache[keyOf(t)] ?? t);
}

async function ask(src, cfg, save) {
  const system = 'You translate text from a video game into natural Russian. ' +
    'Input is a JSON array of strings, in page order. Reply with ONLY a JSON array of the same length. ' +
    'Keep placeholders, variables, markup and emoji unchanged. Some strings are fragments of one sentence.' +
    (cfg.glossary ? `\nGlossary and notes (follow strictly):\n${cfg.glossary}` : '');
  let res;
  for (let attempt = 0; ; attempt++) {
    res = await fetch(cfg.url.replace(/\/$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(cfg.key && { Authorization: `Bearer ${cfg.key}` }) },
      body: JSON.stringify({ model: cfg.model, temperature: 0.3, ...(/localhost|127\.0\.0\.1/.test(cfg.url) && { reasoning_effort: 'none',
        response_format: { type: 'json_schema', json_schema: { name: 'tr', strict: true,
          schema: { type: 'array', items: { type: 'string' }, minItems: src.length, maxItems: src.length } } } }),
        messages: [{ role: 'system', content: system }, { role: 'user', content: JSON.stringify(src) }] })
    });
    if (res.status !== 429 || attempt >= 3) break;
    await sleep(Math.min(Number(res.headers.get('retry-after')) || 15, 30) * 1000);
  }
  if (!res.ok) throw new Error(`API ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const text = ((await res.json()).choices?.[0]?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '');
  let out;
  try { out = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1)); } catch {}
  if (Array.isArray(out) && out.length === src.length && out.every(s => typeof s === 'string')) return save(src, out);
  // Модель сбилась со счёта: делим пачку пополам
  if (src.length === 1) return; // отказ или мусор: оставляем оригинал, не кэшируем
  const mid = src.length >> 1;
  await ask(src.slice(0, mid), cfg, save);
  await ask(src.slice(mid), cfg, save);
}
