/* 【draw/puzzle.js】畫冊和拼圖 */
/* ===== 畫冊和拼圖 ===== */
function renderGallery() {
  const list = arts().slice().reverse(), own = puzzles();
  if (!list.length) { $('gal').innerHTML = '<div class="empty" style="grid-column:1/-1"><b>🎨</b>Your art book is empty. Go draw a picture!<span class="zb">畫冊還是空的。先去「畫圖」畫一張吧！</span></div>'; return; }
  $('gal').innerHTML = list.map(a => {
    const has = own.has(a.id);
    const btn = has ? `<button class="btn blue" data-play="${esc(a.id)}">🧩 Play puzzle <span class="zb">玩拼圖</span></button>`
      : `<button class="btn" data-buy="${esc(a.id)}">🧩 Make a puzzle <span class="zb">做成拼圖</span></button>`;
    return `<div class="art"><img src="${esc(a.img)}" alt="My picture"><div class="two">${btn}<button class="btn ghost" data-edit="${esc(a.id)}">✏️ Keep drawing <span class="zb">接著畫</span></button></div></div>`;
  }).join('');
}
$('gal').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return; S.tap();
  if (b.dataset.play) return startPuzzle(b.dataset.play);
  if (b.dataset.edit) return editArt(b.dataset.edit);
  if (b.dataset.buy) {
    const a = arts().find(x => x.id === b.dataset.buy); if (!a) return;
    addLed('puzzle', {}, a.id); S.win(); confetti(['🧩', '✨', '⭐']); startPuzzle(a.id);
  }
};
let PZ = null;
function startPuzzle(id, n) {
  const a = arts().find(x => x.id === id); if (!a) return;
  n = n || get('kg_pz_n', 3); put('kg_pz_n', n);
  $('pzList').hidden = true; $('pzPlay').hidden = false;
  $('pzN').innerHTML = [2, 3, 4].map(k => `<button class="btn small ${k === n ? '' : 'ghost'}" data-n="${k}">${k * k}</button>`).join('');
  $('pzN').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { S.tap(); startPuzzle(id, +b.dataset.n); } };
  const pcs = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) pcs.push({ r, c, x: Math.random() * (1 - 1 / n), y: .77 + Math.random() * (.48 - .75 / n), lock: false });
  PZ = { id, img: a.img, n, pcs, hint: false };
  $('pz').querySelectorAll('.pc').forEach(x => x.remove());
  pcs.forEach((p, i) => { const d = document.createElement('div'); d.className = 'pc'; d.dataset.i = i; $('pz').appendChild(d); p.el = d; });
  $('pzBoard').classList.remove('hint'); $('pzBoard').style.backgroundImage = '';
  layoutPz();
}
function layoutPz() {
  if (!PZ) return; const Wd = $('pz').clientWidth, n = PZ.n, bw = Wd, bh = Wd * .75, pw = bw / n, ph = bh / n;
  $('pz').style.height = (bh + 12 + Wd * .5) + 'px';
  Object.assign($('pzBoard').style, { width: bw + 'px', height: bh + 'px' });
  Object.assign($('pzTray').style, { top: (bh + 12) + 'px', width: bw + 'px', height: Wd * .5 + 'px' });
  PZ.pcs.forEach(p => Object.assign(p.el.style, { width: pw + 'px', height: ph + 'px', left: p.x * Wd + 'px', top: p.y * Wd + 'px', backgroundImage: `url("${PZ.img}")`, backgroundSize: `${bw}px ${bh}px`, backgroundPosition: `${-p.c * pw}px ${-p.r * ph}px` }));
}
window.addEventListener('resize', layoutPz);
$('pzHint').onclick = () => { if (!PZ) return; PZ.hint = !PZ.hint; $('pzBoard').classList.toggle('hint', PZ.hint); $('pzBoard').style.backgroundImage = PZ.hint ? `linear-gradient(rgba(255,255,255,.65),rgba(255,255,255,.65)),url("${PZ.img}")` : ''; };
$('pzBack').onclick = () => { PZ = null; $('pz').querySelectorAll('.pc').forEach(x => x.remove()); show('puzzle'); };
let drag = null, zTop = 5;
$('pz').addEventListener('pointerdown', e => {
  const el = e.target.closest('.pc'); if (!el || !PZ) return; const p = PZ.pcs[+el.dataset.i]; if (p.lock) return;
  e.preventDefault(); const r = $('pz').getBoundingClientRect(), Wd = r.width;
  drag = { p, dx: (e.clientX - r.left) / Wd - p.x, dy: (e.clientY - r.top) / Wd - p.y }; el.classList.add('drag'); el.style.zIndex = ++zTop;
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
});
$('pz').addEventListener('pointermove', e => {
  if (!drag) return; const r = $('pz').getBoundingClientRect(), Wd = r.width, n = PZ.n, p = drag.p;
  p.x = Math.min(1 - 1 / n, Math.max(0, (e.clientX - r.left) / Wd - drag.dx));
  p.y = Math.min(r.height / Wd - .75 / n, Math.max(0, (e.clientY - r.top) / Wd - drag.dy));
  p.el.style.left = p.x * Wd + 'px'; p.el.style.top = p.y * Wd + 'px';
});
const drop = () => {
  if (!drag) return; const p = drag.p, n = PZ.n, tx = p.c / n, ty = p.r * .75 / n; p.el.classList.remove('drag'); drag = null;
  if (Math.abs(p.x - tx) < .35 / n && Math.abs(p.y - ty) < .3 / n) {
    p.x = tx; p.y = ty; p.lock = true; p.el.classList.add('lock'); layoutPz(); S.tap();
    if (PZ.pcs.every(q => q.lock)) { S.win(); confetti(); setTimeout(() => dialog('<div class="big">🏆</div><p>You did it! Great job!<span class="zb">拼好了！你好厲害！</span></p>', [['Play again <span class="zh">再拼一次</span>', ''], ['Art book <span class="zh">回畫冊</span>', 'ghost']]).then(r => (r === 0 ? startPuzzle(PZ.id, PZ.n) : $('pzBack').onclick())), 500); }
  }
};
$('pz').addEventListener('pointerup', drop); $('pz').addEventListener('pointercancel', drop);
