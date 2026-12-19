// 離線快取：樂園首頁和遊戲開過後，沒有網路也能打開
// 有網路時先拿最新版（首頁、遊戲頁、kg.js、kg.css）；網路超過 1.5 秒沒回來或沒網路，才用快取
const CACHE = 'kids-games-v39';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kids-games-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL('./', self.registration.scope).pathname;
  const mine = url.origin === location.origin && url.pathname.startsWith(scope);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !font) return;
  if (font) {
    // 字型很少變，用快取就好
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; })));
    return;
  }
  // 每一頁、每個檔案各自存，不會把遊戲頁存成首頁
  const key = url.origin + url.pathname.replace(/index\.html$/, '');
  // 網路慢的時候（超過 1.5 秒）先拿這台存好的版本，免得白畫面等很久；新版在背景存好，下次打開就是新的
  const net = (req.mode === 'navigate' ? fetch(req) : fetch(req, { cache: 'no-cache' })).then(r => {
    if (r && r.ok && r.type === 'basic') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(key, cp)); }
    return r;
  });
  const saved = () => caches.open(CACHE).then(async c => (await c.match(key)) || (await c.match(req, { ignoreSearch: true })));
  e.respondWith(new Promise(res => {
    let done = false; const give = r => { if (!done && r) { done = true; res(r); } };
    net.then(give).catch(async () => { give((await saved()) || Response.error()); });
    setTimeout(async () => { if (!done) give(await saved()); }, 1500);
  }));
  e.waitUntil(net.catch(() => {}));
});
