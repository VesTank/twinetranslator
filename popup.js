const $ = id => document.getElementById(id);
const fields = ['url', 'model', 'key', 'glossary'];
chrome.storage.local.get([...fields, 'enabled', 'keys']).then(s => {
  fields.forEach(f => $(f).value = s[f] || '');
  $('enabled').checked = !!s.enabled;
  keys = s.keys || {};
  if (s.url && s.key) keys[base()] ??= s.key;
  loadModels();
});
let keys = {}; // адрес API -> ключ
const base = () => $('url').value.trim().replace(/\/$/, '');

async function loadModels() {
  const url = base(), list = $('models');
  list.replaceChildren(new Option(url ? 'загружаю…' : 'сначала выбери сервис', ''));
  if (!url) return;
  try {
    const key = $('key').value.trim();
    const res = await fetch(url + '/models', { headers: key ? { Authorization: `Bearer ${key}` } : {} });
    if (!res.ok) throw new Error(`ошибка ${res.status}, проверь ключ`);
    let ids = (await res.json()).data.map(m => m.id.replace(/^models\//, ''))
      .filter(id => !/embed|whisper|tts|image|audio|guard|veo|imagen/i.test(id));
    if (url.includes('openrouter')) ids = ids.filter(id => id.endsWith(':free') || id === 'openrouter/free');
    if (url !== base()) return; // пока грузили, сменили сервис
    list.replaceChildren(new Option(`выбрать (${ids.length})…`, ''), ...ids.sort().map(id => new Option(id)));
  } catch (e) {
    list.replaceChildren(new Option('Не загрузились: ' + e.message, ''));
  }
}

async function saveKey() {
  if (base()) keys[base()] = $('key').value.trim();
  await chrome.storage.local.set({ keys });
}

$('preset').onchange = () => {
  if (!$('preset').value) return;
  [$('url').value, $('model').value] = $('preset').value.split('|');
  $('key').value = keys[base()] || '';
  loadModels();
};
$('key').onchange = $('url').onchange = async e => {
  if (e.target.id === 'url') $('key').value = keys[base()] || '';
  else await saveKey();
  loadModels();
};
$('models').onchange = () => { if ($('models').value) $('model').value = $('models').value; };
$('save').onclick = async () => {
  await chrome.storage.local.set(Object.fromEntries(fields.map(f => [f, $(f).value.trim()])));
  await saveKey();
  $('msg').textContent = 'Сохранено';
};
$('enabled').onchange = () => chrome.storage.local.set({ enabled: $('enabled').checked });
$('clear').onclick = async () => {
  const keys = Object.keys(await chrome.storage.local.get(null)).filter(k => k.startsWith('c:'));
  await chrome.storage.local.remove(keys);
  $('msg').textContent = `Удалено строк: ${keys.length}`;
};
