// 離線快取：樂園首頁和遊戲開過後，沒有網路也能打開
// 有網路時先拿最新版（首頁、遊戲頁、kg.js、kg.css）；網路超過 1.5 秒沒回來或沒網路，才用快取
const CACHE = 'kids-games-v133';
// 畫畫小鎮拆成很多小檔（games/art-town/<區>/*.js、*.css，網址後面的 ?v= 是檔案內容的指紋）：
// 存在自己的快取，換版本號時不清掉，沒改過的檔就不用再下載一次；整組都拿到、指紋都對，才把新的小鎮首頁存起來，
// 所以沒網路或網路慢的時候，不會新的首頁配到舊的程式
const TOWN = 'kids-games-town-files';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(async ks => {
    const old = ks.filter(k => k.startsWith('kids-games-') && k !== CACHE && k !== TOWN);
    try { await carryTown(old); } catch (err) {}
    await Promise.all(old.map(k => caches.delete(k)));
  }).then(() => self.clients.claim()));
});
/* ---------- 畫畫小鎮的小檔 ---------- */
const townHome = () => new URL('games/art-town/', self.registration.scope).href;
const townFiles = html => [...html.matchAll(/["']([\w\/.-]+\.(?:js|css))\?v=([0-9a-f]{10})["']/g)].map(m => new URL(m[1] + '?v=' + m[2], townHome()).href);
async function rightFile(href, r) { // 內容的指紋對不對
  const d = await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer());
  return [...new Uint8Array(d, 0, 5)].map(b => b.toString(16).padStart(2, '0')).join('') === new URL(href).searchParams.get('v');
}
const going = {}; // 正在下載的檔：頁面和 keepTown 同時要同一個檔時，只下載一次
async function townFile(href, req) { // 存過的就直接用（指紋一樣＝內容一樣）；沒有才上網拿，對了才存
  const c = await caches.open(TOWN), hit = await c.match(href); if (hit) return hit;
  const again = !!req && req.cache === 'reload', id = href + (again ? '#again' : '');
  const p = going[id] = going[id] || fetch(href, { cache: again ? 'reload' : 'no-cache' }).then(async r => {
    if (r && r.ok && r.type === 'basic' && await rightFile(href, r)) await c.put(href, r.clone()).catch(() => {}); // 空間滿了就不存，照樣能玩
    return r;
  });
  try { return (await p).clone(); } finally { delete going[id]; }
}
async function keepTown(key, r) { // 小鎮首頁有新版：先把它要的檔都存好，才換掉存著的首頁
  const html = await r.clone().text(), want = townFiles(html), c = await caches.open(TOWN), main = await caches.open(CACHE);
  if (want.length) {
    await Promise.all(want.map(f => townFile(f)));
    for (const f of want) if (!(await c.match(f))) return;
  }
  const before = await main.match(key), last = before ? townFiles(await before.text()) : []; // 上一版的檔先留著，可能有分頁正在用
  await main.put(key, r);
  const keep = new Set(want.concat(last)); for (const q of await c.keys()) if (!keep.has(q.url)) await c.delete(q);
}
async function carryTown(old) { // 換 sw.js 版本號時，把存著的小鎮首頁（和它要的檔）帶到新的快取，沒網路還是能玩
  const key = townHome(), main = await caches.open(CACHE), c = await caches.open(TOWN); if (await main.match(key)) return;
  for (const k of old.reverse()) {
    const o = await caches.open(k), page = await o.match(key); if (!page) continue;
    for (const f of townFiles(await page.clone().text())) {
      if (await c.match(f)) continue;
      const r = await o.match(f.split('?')[0]); if (!r || !(await rightFile(f, r))) return; await c.put(f, r);
    }
    return main.put(key, page);
  }
}
/* ---------- 第二個網站：朗讀檔 ----------
   /kids-games/ 放不下的朗讀檔放在 /kids-games-audio/，後面的路徑一模一樣（說明在 README「朗讀檔放在哪裡」）。
   兩邊一起管：沒網路時一樣有存好的聲音；一邊沒有（404）就去另一邊拿同一個檔，所以還在用舊版頁面的裝置也不會沒聲音。
   網址有 ?v= 的，存的時候連 ?v= 一起記，才不會拿到舊的錄音配新的句子位置 */
const VOICE = new URL('../kids-games-audio/', self.registration.scope).pathname;
const twin = url => { // 同一個朗讀檔在另一個網站的網址
  const here = new URL('./', self.registration.scope).pathname, p = url.pathname, [from, to] = p.startsWith(VOICE) ? [VOICE, here] : [here, VOICE];
  return /\/(voice|audio)\//.test(p) && p.startsWith(from) ? url.origin + to + p.slice(from.length) + url.search : null;
};
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL('./', self.registration.scope).pathname;
  const mine = url.origin === location.origin && (url.pathname.startsWith(scope) || url.pathname.startsWith(VOICE));
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !font) return;
  if (font) {
    // 字型很少變，用快取就好
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; })));
    return;
  }
  if (url.pathname.includes('/games/shared/ear/') || /\/games\/eng-fun\/ear\/\w+\.bin$/.test(url.pathname)) return; // 錄音背詩、英文好好玩的模型很大，自己存在 kg-ear-*，這裡不要再存一份
  const other = twin(url);
  if (!other && url.searchParams.has('v') && url.href.startsWith(townHome())) { e.respondWith(townFile(url.href, req)); return; }
  // 每一頁、每個檔案各自存，不會把遊戲頁存成首頁
  const key = other ? url.href : url.origin + url.pathname.replace(/index\.html$/, '');
  // 網路慢的時候（超過 1.5 秒）先拿這台存好的版本，免得白畫面等很久；新版在背景存好，下次打開就是新的
  const net = (req.mode === 'navigate' ? fetch(req) : fetch(req, { cache: 'no-cache' })).then(async r => {
    if (other && r && r.status === 404) { const t = await fetch(other, { cache: 'no-cache' }).catch(() => null); if (t && t.ok) r = t; }
    if (r && r.ok && r.type === 'basic') { const cp = r.clone(); const kept = key === townHome() ? keepTown(key, cp) : caches.open(CACHE).then(c => c.put(key, cp)); e.waitUntil(kept.catch(() => {})); }
    return r;
  });
  const saved = () => caches.open(CACHE).then(async c => (await c.match(key)) || (await c.match(other || req, { ignoreSearch: !other })));
  e.respondWith(new Promise(res => {
    let done = false; const give = r => { if (!done && r) { done = true; res(r); } };
    net.then(give).catch(async () => { give((await saved()) || Response.error()); });
    setTimeout(async () => { if (!done) give(await saved()); }, 1500);
  }));
  e.waitUntil(net.catch(() => {}));
});
