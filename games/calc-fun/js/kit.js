/* 【kit.js】每一課共用的小零件：目標牌、讀數、按鈕、滑桿、小圖 */
{
const { $, $$, S, rich } = CF; let n = 0;
const el = (h, c, t = '', tag = 'div') => { const d = document.createElement(tag); d.className = c; d.innerHTML = rich(t); h.append(d); return d; };
CF.kit = {
  el, goal: (h, t) => el(h, 'goal', t), read: (h, t = '') => { const d = el(h, 'read', t); return s => { d.innerHTML = rich(s); }; },
  btns(h, L, on, one) { const d = el(h, 'btns'); const draw = at => { d.innerHTML = L.map((x, i) => `<button type="button" data-i="${i}" ${one ? `aria-pressed="${i === at}"` : ''}>${rich(x)}</button>`).join(''); }; draw(one ? one.at : -1); d.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; S.tap(); if (one) draw(+b.dataset.i); on(+b.dataset.i, b); }; return { el: d, set: draw }; },
  slider(h, t, a, b, s, v, on, end) { const id = 'sl' + ++n, d = el(h, 'sld'); d.innerHTML = `<label for="${id}">${rich(t)}</label><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}">`; const i = $('input', d); i.oninput = () => on(+i.value); if (end) i.onchange = () => end(+i.value); return { el: d, in: i, set(x) { i.value = x; on(+i.value); } }; },
  /* 選項用的小圖 */
  mini: (f, o = {}) => h => new CF.Plot(h, Object.assign({ x: [0, 6], y: [0, 6], bare: 1, h: 96, grid: 0, draw: p => p.seg(p.o.x[0], Math.max(0, p.o.y[0]), p.o.x[1], Math.max(0, p.o.y[0]), 'c7') + (Array.isArray(f) ? p.poly(f, o.c || 'c1') : p.fn(f, o.c || 'c1')) }, o)),
  pic: o => h => new CF.Plot(h, o),
  /* 經過很多點的折線 → 函數 */
  pw: P => x => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (x - a) / (c - a); } return P[P.length - 1][1]; }
};
}
