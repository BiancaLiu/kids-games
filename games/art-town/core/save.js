/* 【core/save.js】存檔（localStorage）、共用小函式 $ esc rnd uid */
/* ===== 存檔：和學習遊戲樂園同一組鍵，之後雲端同步（coin-sync + art-town/wallet-sync.js）直接接上 ===== */
const mem = {}; let LSok = true;
try { localStorage.setItem('_t', '1'); localStorage.removeItem('_t'); } catch (e) { LSok = false; }
/* 空間滿了也不能丟存檔：金幣、帳本、小鎮存進 localStorage 失敗時，先暫存在 shadow（讀的時候優先用它），
   同時把畫冊的圖搬去 IndexedDB 騰出空間，騰出來就馬上補存進去。以前這種失敗是悄悄的：金幣扣了、田卻沒種下去。 */
const shadow = {}; let flushing = false, warnAt = 0;
const get = (k, d) => { try { const v = k in shadow ? shadow[k] : LSok ? localStorage.getItem(k) : mem[k]; return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
function flushShadow() {
  if (flushing) return; flushing = true;
  try { for (const k of Object.keys(shadow)) { try { localStorage.setItem(k, shadow[k]); delete shadow[k]; } catch (e) { break; } } } finally { flushing = false; }
}
const put = (k, v) => {
  const s = JSON.stringify(v);
  if (LSok) {
    try { localStorage.setItem(k, s); if (k in shadow) delete shadow[k]; if (Object.keys(shadow).length) flushShadow(); return true; }
    catch (e) {
      if (k === 'kg_art') return false; // 畫冊自己會改放 IndexedDB
      shadow[k] = s; makeRoom(); return true;
    }
  }
  mem[k] = s; return true;
};
let moving = false;
async function makeRoom() { // 把畫冊裡還放在 localStorage 的圖搬進 IndexedDB（確定寫進去了才從 localStorage 拿掉）
  if (Date.now() - warnAt > 30000) { warnAt = Date.now(); try { toast('Storage is almost full. Moving pictures to a safe place. Please wait.|儲存空間快滿了，正在搬圖片，先不要關掉頁面'); } catch (e) {} }
  if (moving) return; moving = true;
  try {
    const list = (get('kg_art', []) || []).filter(a => a.img); const done = new Set();
    for (const a of list) { try { await ArtDB.put(a.id, a.img); IMG[a.id] = a.img; done.add(a.id); } catch (e) {} }
    if (done.size) { const cur = get('kg_art', []) || []; put('kg_art', cur.map(a => (a.img && done.has(a.id) ? Object.assign({}, a, { img: undefined, db: 1 }) : a))); }
  } finally { moving = false; flushShadow(); }
}
window.addEventListener('pagehide', () => { try { flushShadow(); } catch (e) {} });

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
