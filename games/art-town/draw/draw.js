/* 【draw/draw.js】畫圖白板、把畫放進畫冊、接著畫 */
/* ===== 畫圖白板 ===== */
const cv = $('cv'), cx = cv.getContext('2d', { willReadFrequently: true }), W = 800, H = 600;
const COLORS = ['#2a2340', '#e53935', '#ff7a1a', '#ffd23f', '#43c463', '#1e9e5a', '#3aa8f0', '#2556d8', '#8e4ad8', '#ff6fb5', '#8a5a2b', '#f2c79a', '#9aa0a6', '#ffffff'];
const STAMPS = ['⭐', '❤️', '🌸', '🌈', '☀️', '🐱', '🐶', '🦋', '🍎', '🚗', '🦖', '🐟'];
let tool = 'pen', size = 16, color = COLORS[1], stamp = STAMPS[0], drawing = false, last = null, undo = [], editing = null, dirty = false;
function blank() { cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); }
blank();
$('colors').innerHTML = COLORS.map(c => `<button class="sw" style="background:${c}" data-c="${c}" aria-pressed="${c === color}" aria-label="Color 顏色"></button>`).join('');
$('stamps').innerHTML = STAMPS.map(s => `<button data-st="${s}" aria-pressed="${s === stamp}">${s}</button>`).join('');
$('colors').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; color = b.dataset.c; if (tool === 'eraser') setTool('pen'); $('colors').querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === b)); };
$('stamps').onclick = e => { const b = e.target.closest('[data-st]'); if (!b) return; stamp = b.dataset.st; $('stamps').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
function setTool(t) { tool = t; $('tools').querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x.dataset.t === t)); $('stamps').hidden = t !== 'stamp'; }
$('tools').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; S.tap();
  if (b.dataset.t) setTool(b.dataset.t);
  if (b.dataset.s) { size = +b.dataset.s; $('tools').querySelectorAll('[data-s]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
};
$('undo').onclick = () => { const u = undo.pop(); if (u) cx.putImageData(u, 0, 0); else toast('Nothing to undo.|已經是一開始的樣子囉'); };
$('clr').onclick = async () => { if (await dialog('<div class="big">🗑️</div><p>Clear the whole picture and start again?<span class="zb">要把整張畫擦掉，重新畫嗎？</span></p>', [['Clear <span class="zh">擦掉</span>', ''], ['No <span class="zh">不要</span>', 'ghost']]) === 0) { pushUndo(); blank(); } };
function pushUndo() { undo.push(cx.getImageData(0, 0, W, H)); if (undo.length > 10) undo.shift(); }
function pos(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }
function line(a, b) { cx.strokeStyle = tool === 'eraser' ? '#fff' : color; cx.lineWidth = tool === 'eraser' ? size * 2 : size; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x + .01, b.y); cx.stroke(); }
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); const p = pos(e); pushUndo(); dirty = true;
  if (tool === 'fill') { flood(Math.floor(p.x), Math.floor(p.y), color); S.tap(); return; }
  if (tool === 'stamp') { cx.font = `${size * 4 + 30}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(stamp, p.x, p.y); S.tap(); return; }
  drawing = true; last = p; line(p, p); try { cv.setPointerCapture(e.pointerId); } catch (err) {}
});
cv.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); line(last, p); last = p; });
const stop = () => { drawing = false; };
cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
function flood(x, y, hex) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const img = cx.getImageData(0, 0, W, H), d = img.data, r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  const k0 = (y * W + x) * 4, tr = d[k0], tg = d[k0 + 1], tb = d[k0 + 2];
  if (Math.abs(tr - r) + Math.abs(tg - g) + Math.abs(tb - b) < 12) return;
  const near = k => Math.abs(d[k] - tr) + Math.abs(d[k + 1] - tg) + Math.abs(d[k + 2] - tb) < 110;
  const seen = new Uint8Array(W * H), st = [y * W + x];
  while (st.length) {
    const p = st.pop(); if (seen[p]) continue; seen[p] = 1; const k = p * 4; if (!near(k)) continue;
    d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = 255; const px = p % W;
    if (px > 0) st.push(p - 1); if (px < W - 1) st.push(p + 1); if (p >= W) st.push(p - W); if (p < W * H - W) st.push(p + W);
  }
  cx.putImageData(img, 0, 0);
}
function inked() { const d = cx.getImageData(0, 0, W, H).data; let n = 0; for (let i = 0; i < d.length; i += 16) if (d[i] + d[i + 1] + d[i + 2] < 735) n++; return n; }
function thumb() { const c = document.createElement('canvas'); c.width = 640; c.height = 480; c.getContext('2d').drawImage(cv, 0, 0, 640, 480); return c.toDataURL('image/jpeg', .8); }
async function saveArt(rec) {
  const list = artsRaw();
  if (put('kg_art', list.concat([rec]))) return true;
  // localStorage 滿了：圖片放進 IndexedDB，清單只記編號（舊的圖都不刪）
  try { await ArtDB.put(rec.id, rec.img); IMG[rec.id] = rec.img; } catch (e) { return false; }
  return put('kg_art', list.concat([{ id: rec.id, t: rec.t, db: 1 }]));
}
$('done').onclick = async () => {
  if (inked() < 600) { S.no(); toast('Draw a little more first!|再多畫一點點，就可以放進畫冊喔！'); return; }
  if (editing) { // 接著畫的那張：問要換掉原來那張，還是另外存一張新的（原來那張留著）
    const ch = await dialog('<div class="big">🖼️</div><p>How do you want to save it?<span class="zb">這張畫要怎麼放進畫冊？</span></p><p class="lead">“Save as new” keeps the old one too.<span class="zb">「另存一張新的」會留著原來那張。</span></p>', [['Update the old one <span class="zb">更新原來那張</span>', ''], ['Save as new <span class="zb">另存一張新的</span>', 'ghost'], ['Keep drawing <span class="zb">還要再畫</span>', 'ghost']]);
    if (ch === 2) return;
    const img = thumb(); let ok;
    if (ch === 0) ok = await updateArt(editing, img);
    else ok = await saveArt({ id: uid('a'), t: Date.now(), img, from: editing });
    if (!ok) { toast('This device is full. Ask a grown-up to free up space.|這台裝置的空間滿了，這張先存不進去。請大人清出一點空間再試'); return; }
    S.ok(); endEdit(); undo = []; blank(); dirty = false;
    const r = await dialog(`<div class="big">🖼️</div><p>${ch === 0 ? 'Your picture is updated!<span class="zb">畫冊裡那張更新好了！</span>' : 'Saved as a new picture. The old one is still there.<span class="zb">新的一張放進畫冊了，原來那張也還在。</span>'}</p>`, [['My art book <span class="zh">看我的畫冊</span>', ''], ['Draw another <span class="zh">再畫一張</span>', 'ghost']]);
    if (r === 0) show('puzzle');
    return;
  }
  const rec = { id: uid('a'), t: Date.now(), img: thumb() };
  if (!(await saveArt(rec))) { toast('This device is full. Ask a grown-up to free up space.|這台裝置的空間滿了，這張先存不進去。請大人清出一點空間再試'); return; }
  const before = chestsReady(); put('kg_art_n', artN() + 1); paintBar(); S.ok();
  const got = chestsReady() > before;
  const r = await dialog(`<div class="big">${got ? '🎁' : '🖼️'}</div><p>${got ? 'Wow! You drew 10 pictures. You get a chest!<span class="zb">哇！你畫滿 10 張了，得到一個寶箱！</span>' : 'Beautiful! It is in your art book.<span class="zb">好漂亮！這張畫放進畫冊了。</span>'}</p>`, got ? [['Open the chest <span class="zh">去開寶箱</span>', ''], ['Draw another <span class="zh">再畫一張</span>', 'ghost']] : [['Draw another <span class="zh">再畫一張</span>', ''], ['My art book <span class="zh">看我的畫冊</span>', 'ghost']]);
  undo = []; blank(); dirty = false;
  if (got) { confetti(); if (r === 0) show('chest'); } else if (r === 1) show('puzzle');
};
/* 接著畫：把畫冊裡的畫放回白板。原來那張一直留在畫冊，除非小朋友選「更新原來那張」 */
async function updateArt(id, img) {
  const list = artsRaw(), i = list.findIndex(a => a.id === id); if (i < 0) return saveArt({ id: uid('a'), t: Date.now(), img });
  const a = list[i], rec = Object.assign({}, a, { te: Date.now() });
  if (!a.db) { rec.img = img; const nl = list.slice(); nl[i] = rec; if (put('kg_art', nl)) return true; delete rec.img; rec.db = 1; }
  try { await ArtDB.put(id, img); IMG[id] = img; } catch (e) { return false; }
  const nl = list.slice(); nl[i] = rec; return put('kg_art', nl);
}
function endEdit() { editing = null; $('editBar').hidden = true; }
async function editArt(id) {
  await artsReady; const a = arts().find(x => x.id === id); if (!a || !a.img) { toast('Picture not found.|找不到這張畫'); return; }
  if (dirty && inked() >= 600 && (await dialog('<div class="big">✏️</div><p>Your drawing is not saved yet. Switch to the picture from your book?<span class="zb">白板上的畫還沒放進畫冊，要換成畫冊裡那張嗎？</span></p>', [['Switch <span class="zh">換過去</span>', ''], ['No <span class="zh">不要</span>', 'ghost']])) !== 0) return;
  const im = new Image();
  im.onload = () => { blank(); cx.drawImage(im, 0, 0, W, H); undo = []; dirty = false; editing = id; $('editImg').src = a.img; $('editBar').hidden = false; show('draw'); toast('Keep drawing! Tap “Done” when you finish.|可以接著畫了！畫好按「放進畫冊」'); };
  im.onerror = () => toast('This picture won’t open.|這張畫打不開');
  im.src = a.img;
}
$('editCancel').onclick = async () => {
  if (dirty && (await dialog('<p>Throw away the new lines? The old picture is still in your book.<span class="zb">剛剛接著畫的線條不要了嗎？畫冊裡原來那張還在。</span></p>', [['Throw away <span class="zh">不要了</span>', ''], ['Keep drawing <span class="zh">繼續畫</span>', 'ghost']])) !== 0) return;
  S.tap(); endEdit(); undo = []; blank(); dirty = false;
};
