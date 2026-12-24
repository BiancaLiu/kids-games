/* 【core/wallet.js】錢包和帳本：金幣、寶石、黃金、畫冊、小鎮資料 world() / saveWorld() */
const ledger = () => get('kg_ledger', {}) || {};
function bag() {
  const b = { gem: 0, gold: 0, tr: {} }, L = ledger();
  for (const id in L) { const d = (L[id] || {}).d || {}; for (const k in d) { if (k === 'gem' || k === 'gold') b[k] += d[k]; else if (k.startsWith('tr:')) b.tr[k.slice(3)] = (b.tr[k.slice(3)] || 0) + d[k]; } }
  b.gem = Math.max(0, b.gem); b.gold = Math.max(0, b.gold); return b;
}
/* 金幣共用一個錢包：學習遊戲樂園（kg_coins）＋ Phonics 單字樂園和繪本（phx2 每個年齡的 coins）加起來就是小鎮能用的金幣。
   花錢時先用 kg_coins，不夠的部分自動從 Phonics 那邊扣（記一筆 phx：Phonics 少、kg 多，跟以前手動搬一樣，雲端合併認得）。 */
const PH_AGES = ['6', '8', '11', '12'];
const phx = () => get('phx2', {}) || {};
const phCoins = a => Math.max(0, Math.trunc(+((phx()[a] || {}).coins) || 0));
const phTotal = () => PH_AGES.reduce((t, a) => t + phCoins(a), 0);
const kgCoins = () => Math.max(0, Math.trunc(+get('kg_coins', 0) || 0));
function rawLed(why, d, ref) {
  const L = ledger(); const id = uid(why); L[id] = { t: Date.now(), why, d }; if (ref) L[id].ref = ref;
  put('kg_ledger', L); if (d.coin) put('kg_coins', Math.max(0, get('kg_coins', 0) + d.coin));
}
function pullPhonics(need) { // 從 Phonics 拿 need 個金幣到 kg_coins，錢多的年齡先扣
  const P = phx(), d = { coin: 0 };
  for (const a of PH_AGES.slice().sort((x, y) => phCoins(y) - phCoins(x))) {
    if (d.coin >= need) break; const m = Math.min(phCoins(a), need - d.coin);
    if (m > 0) { P[a].coins = phCoins(a) - m; d.coin += m; d['ph:' + a] = -m; }
  }
  if (d.coin) { put('phx2', P); rawLed('phx', d); }
}
function addLed(why, d, ref) {
  if (d.coin < 0 && kgCoins() < -d.coin) pullPhonics(-d.coin - kgCoins());
  rawLed(why, d, ref); put('kg_bag', bag()); paintBar();
}
const coins = () => kgCoins() + phTotal();
/* 畫好的圖：先放 localStorage（kg_art）；放不下的放進 IndexedDB（空間大很多），舊的圖一張都不刪 */
const IMG = {};
const artsRaw = () => get('kg_art', []) || [];
const arts = () => artsRaw().map(a => (a.img ? a : Object.assign({}, a, { img: IMG[a.id] || '' })));
const ArtDB = (() => {
  let db = null;
  const open = () => db || (db = new Promise((res, rej) => { try { const r = indexedDB.open('kg_art_db', 1); r.onupgradeneeded = () => r.result.createObjectStore('art'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
  const tx = (mode, fn) => open().then(d => new Promise((res, rej) => { const t = d.transaction('art', mode), st = t.objectStore('art'); const out = fn(st); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }));
  return {
 put: (id, img) => tx('readwrite', st => st.put(img, id)),
 all: () => open().then(d => new Promise((res, rej) => { const o = {}, q = d.transaction('art').objectStore('art').openCursor(); q.onsuccess = () => { const c = q.result; if (c) { o[c.key] = c.value; c.continue(); } else res(o); }; q.onerror = () => rej(q.error); }))
};
})();
const artsReady = ArtDB.all().then(o => { Object.assign(IMG, o); }).catch(() => {});
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {} // 請瀏覽器不要自動清掉這個網站的資料
const artN = () => get('kg_art_n', 0);
const chestsOpened = () => Object.values(ledger()).filter(e => e.why === 'chest').length;
const chestsBought = () => Object.values(ledger()).filter(e => e.why === 'chestbuy').length;
const chestsReady = () => Math.max(0, Math.floor(artN() / PER_CHEST) + chestsBought() - chestsOpened());
const puzzles = () => new Set(Object.values(ledger()).filter(e => e.why === 'puzzle').map(e => e.ref));
function world() { const w = get('kg_world', null) || {}; w.houses = w.houses || []; w.plots = w.plots || []; w.basket = w.basket || {}; w.animals = w.animals || []; w.pantry = w.pantry || {}; w.dishes = w.dishes || {}; w.things = w.things || {}; wBase(w); return w; }
// 數量（菜籃、食材、料理、東西）：存檔時只把「這份 w 讀進來之後自己改的」加到最新存檔上。
// 這樣背景做料理（每秒改數量）進行時，另一個功能拿著舊的 w 存檔（例如開了視窗等一下才按），也不會把料理進度蓋掉。
const WCNT = ['basket', 'pantry', 'dishes', 'things'];
function wBase(w) { const b = {}; for (const m of WCNT) b[m] = Object.assign({}, w[m]); Object.defineProperty(w, '__b', { value: b, writable: true, enumerable: false, configurable: true }); }
function saveWorld(w) {
  const b = w.__b, cur = b ? get('kg_world', null) : null;
  if (b && cur) for (const m of WCNT) {
    const cm = cur[m] || {}, wm = w[m] || {}, bm = b[m] || {}, out = {};
    for (const k of new Set([...Object.keys(cm), ...Object.keys(wm), ...Object.keys(bm)])) { const v = (+cm[k] || 0) + ((+wm[k] || 0) - (+bm[k] || 0)); if (v > 0 || k in wm) out[k] = Math.max(0, v); }
    w[m] = out;
  }
  w.t = Date.now(); put('kg_world', w); wBase(w);
}

function paintBar() {
  const b = bag(); $('hCoin').textContent = coins(); $('hGem').textContent = b.gem; $('hGold').textContent = b.gold;
  $('hTr').textContent = Object.values(b.tr).reduce((a, n) => a + n, 0);
  const ready = chestsReady(), c = coins(), can = c >= CHEST_PRICE;
  $('chestTxt').innerHTML = ready ? `${ready} chest${ready > 1 ? 's are' : ' is'} waiting for you! <span class="zb">有 ${ready} 個寶箱在等你打開喔！</span>` : can ? `You have ${c} coins. Get a chest! <span class="zb">你有 ${c} 金幣，可以換一個寶箱了！</span>` : `Earn ${CHEST_PRICE - c} more coins for a chest! <span class="zb">再賺 ${CHEST_PRICE - c} 金幣，就能換一個寶箱！</span>`;
  $('chestBar').style.width = (ready || can ? 100 : c / CHEST_PRICE * 100) + '%';
  $('nav').querySelector('[data-v=chest] i').textContent = ready || can ? '✨' : '🎁';
  if (can && paintBar.can === false) { toast('🎉 You can get a chest now!|金幣夠換寶箱了！'); try { confetti(['💰', '🎁', '✨']); } catch (e) {} }
  paintBar.can = can;
}
