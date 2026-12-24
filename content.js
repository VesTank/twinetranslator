const seen = new WeakMap(); // узел -> уже переведённый текст
const mem = new Map();      // оригинал -> перевод (и отказы), пока открыта страница
let history = [];           // [узел, оригинал, перевод]
let on = false, busy = false, again = false, timer;
const SKIP = 'script,style,textarea,code,tw-storydata,[contenteditable],#tt-status';
const needs = t => /\p{L}/u.test(t) && !/[а-яё]/i.test(t);

function status(text) {
  let el = document.getElementById('tt-status');
  if (!text) return el?.remove();
  if (!el) {
    el = document.createElement('div');
    el.id = 'tt-status';
    el.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483647;background:#222;color:#fff;font:13px sans-serif;padding:6px 10px;max-width:320px';
    document.documentElement.append(el);
  }
  el.textContent = text;
}

function collect() {
  const items = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const v = n.nodeValue;
    if (seen.get(n) !== v && needs(v) && !n.parentElement?.closest(SKIP)) items.push({ n, v, t: v.trim() });
  }
  return items;
}

function apply({ n, v, t }, tr) {
  if (!on || n.nodeValue !== v) return;
  const out = v.replace(t, () => tr);
  seen.set(n, out);
  history.push([n, v, out]);
  n.nodeValue = out;
}

function applyCached() {
  if (!on || !document.body) return;
  for (const item of collect()) if (mem.has(item.t)) apply(item, mem.get(item.t));
}

function rank(n) {
  const r = n.parentElement?.getBoundingClientRect();
  if (!r || !r.height || r.bottom <= 0) return 2;
  return r.top < innerHeight ? 0 : 1;
}

async function run() {
  if (!on || !document.body) return;
  if (busy) { again = true; return; }
  busy = true;
  applyCached();
  try {
    for (let items; on && (items = collect()).length;) {
      items = items.map(x => [rank(x.n), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
      const batch = [];
      for (let size = 0; batch.length < items.length && batch.length < 8 && size < 900;) {
        const item = items[batch.length];
        batch.push(item); size += item.t.length;
      }
      status(`Перевожу… осталось ${items.length}`);
      const r = await chrome.runtime.sendMessage({ type: 'translate', texts: batch.map(x => x.t) });
      if (r.error) throw new Error(r.error);
      batch.forEach((item, j) => { mem.set(item.t, r.result[j]); apply(item, r.result[j]); });
    }
    status('');
  } catch (e) {
    on = false; // не долби API после ошибки, забанить может
    status(e.message + ' (Alt+T — повторить)');
  }
  busy = false;
  history = history.filter(([n]) => n.isConnected);
  if (again) { again = false; run(); }
}

function set(value) {
  on = value;
  mem.clear();
  if (on) return run();
  for (const [n, orig, out] of history) if (n.nodeValue === out) { n.nodeValue = orig; seen.delete(n); }
  history = [];
  status('');
}

new MutationObserver(() => { applyCached(); clearTimeout(timer); timer = setTimeout(run, 400); })
  .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
addEventListener('keydown', e => { if (e.altKey && e.code === 'KeyT') set(!on); });
chrome.storage.onChanged.addListener(c => { if (c.enabled) set(c.enabled.newValue); });
chrome.storage.local.get('enabled').then(s => set(!!s.enabled));
