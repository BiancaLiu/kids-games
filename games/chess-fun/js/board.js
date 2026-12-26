/* 【board.js】棋盤：畫象棋盤和西洋棋盤、棋子、可以走的點、箭頭；點一下或拖一下都能走。規則不在這裡。 */
{
const XR = '#c3281d', XB = '#1c2b26';
/* 西洋棋子：自己畫的，100×100，站在格子中間 */
const CP = {
  1: '<circle cx="50" cy="31" r="13"/><path d="M37 46h26l-5 6c1 11 4 18 10 24H32c6-6 9-13 10-24z"/><path d="M26 76h48v11H26z"/>',
  2: '<path d="M34 76c0-15 14-20 13-32-6 6-14 9-19 9-4 0-7-6-4-9l13-17 2-12 9 7c18 1 27 17 26 54z"/><circle class="e" cx="43" cy="33" r="2.8"/><path class="l" d="M58 28c8 8 9 22 7 36"/><path d="M26 76h50v11H26z"/>',
  3: '<circle cx="50" cy="15" r="5.5"/><path d="M50 20c13 11 17 21 13 30-2 5-6 7-6 7H43s-4-2-6-7c-4-9 0-19 13-30z"/><path class="l" d="M54 29l-8 12"/><path d="M40 57h20l6 19H34z"/><path d="M26 76h48v11H26z"/>',
  4: '<path d="M29 16h10v8h6v-8h10v8h6v-8h10v18l-7 7H36l-7-7z"/><path d="M37 41h26l4 35H33z"/><path d="M25 76h50v11H25z"/>',
  5: '<circle cx="21" cy="27" r="5"/><circle cx="40" cy="18" r="5"/><circle cx="60" cy="18" r="5"/><circle cx="79" cy="27" r="5"/><path d="M22 32l12 14 6-23 10 22 10-22 6 23 12-14-10 34H32z"/><path d="M33 66h34l3 10H30z"/><path d="M25 76h50v11H25z"/>',
  6: '<path d="M46 8h8v7h7v8h-7v9h-8v-9h-7v-8h7z"/><path d="M50 32c6-8 27-9 28 7 0 13-12 17-14 27H36c-2-10-14-14-14-27 1-16 22-15 28-7z"/><path class="l" d="M50 34v31"/><path d="M34 66h32l3 10H31z"/><path d="M25 76h50v11H25z"/>'
};
QP.chessPiece = v => `<g class="cp ${v > 0 ? 'w' : 'k'}">${CP[Math.abs(v)]}</g>`;
QP.xqPiece = v => `<g class="xp ${v > 0 ? 'r' : 'k'}"><circle class="sd" cy="4" r="45"/><circle class="fc" r="44"/><circle class="rg" r="36.5"/><text y="20" text-anchor="middle">${XQ.CH[v]}</text></g>`;
const xqGrid = () => {
  let d = ''; for (let r = 0; r < 10; r++) d += `M50 ${50 + r * 100}H850`; for (let c = 0; c < 9; c++) d += c === 0 || c === 8 ? `M${50 + c * 100} 50V950` : `M${50 + c * 100} 50V450M${50 + c * 100} 550V950`;
  d += 'M350 50L550 250M550 50L350 250M350 750L550 950M550 750L350 950'; let k = '';
  for (const [r, c] of [[2, 1], [2, 7], [7, 1], [7, 7], ...[3, 6].flatMap(r => [0, 2, 4, 6, 8].map(c => [r, c]))]) for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { if ((c === 0 && a < 0) || (c === 8 && a > 0)) continue; const x = 50 + c * 100 + a * 9, y = 50 + r * 100 + b * 9; k += `M${x + a * 16} ${y}H${x}V${y + b * 16}`; }
  return `<rect class="wood" width="900" height="1000" rx="18"/><rect class="edge" x="38" y="38" width="824" height="924"/><path class="ln" d="${d}"/><path class="ln t" d="${k}"/>`;
};
const chGrid = () => { let o = ''; for (let i = 0; i < 64; i++) o += `<rect class="${((i >> 3) + i) & 1 ? 'dk' : 'lt'}" x="${(i & 7) * 100}" y="${(i >> 3) * 100}" width="100" height="100"/>`; return o; };

/* 每一種棋的棋盤長相。用 QP.look(代號, { W, H, grid, words, face, pt }) 登記；pt 是棋子站在點上（象棋、圍棋）還是格子裡（西洋棋）。
   不是方格的棋盤（跳棋）自己給 vw、vh、N、pos(格)、at(x, y)。 */
const LOOK = {};
QP.look = (id, o) => {
  const { W, H } = o; LOOK[id] = o.pos ? o : { vw: W * 100, vh: H * 100, N: W * H, ...o,
    pos: (i, f) => { const r = (i / W) | 0, c = i % W; return f ? [(W - 1 - c) * 100 + 50, (H - 1 - r) * 100 + 50] : [c * 100 + 50, r * 100 + 50]; },
    at: (x, y, f) => { const c = Math.floor(x / 100), r = Math.floor(y / 100); if (c < 0 || r < 0 || c >= W || r >= H) return -1; return f ? (H - 1 - r) * W + W - 1 - c : r * W + c; } };
};
QP.LOOK = LOOK;
/* 格子太小（大棋盤在手機上）就要點兩次才放，免得放錯 */
QP.tiny = (host, look) => { const b = host && host.querySelector('.bd'), w = b ? b.getBoundingClientRect().width : 0; return w > 0 && LOOK[look].W > 9 && w / LOOK[look].W < 34; };
const xqWords = f => { const a = f ? ['漢界', '楚河'] : ['楚河', '漢界']; return `<text class="rv" x="250" y="518" text-anchor="middle">${a[0]}</text><text class="rv" x="650" y="518" text-anchor="middle">${a[1]}</text>`; };
const chWords = f => { let t = ''; for (let k = 0; k < 8; k++) { const c = f ? 7 - k : k, r = f ? k + 1 : 8 - k; t += `<text class="co ${k & 1 ? 'a' : 'b'}" x="${k * 100 + 92}" y="792" text-anchor="end">${'abcdefgh'[c]}</text><text class="co ${k & 1 ? 'b' : 'a'}" x="7" y="${k * 100 + 24}">${r}</text>`; } return t; };
QP.look('xq', { W: 9, H: 10, pt: 1, n: '象棋', grid: xqGrid, words: xqWords, face: QP.xqPiece, name: v => (v > 0 ? '紅' : '黑') + XQ.CH[v] });
QP.look('ch', { W: 8, H: 8, n: '西洋棋', grid: chGrid, words: chWords, face: v => `<g transform="translate(-50 -50)">${QP.chessPiece(v)}</g>`, name: v => (v > 0 ? '白' : '黑') + CH.NAME[Math.abs(v)], where: i => CH.sqn(i) });

/* QP.board(放哪裡, 長相代號, { tap(格), canDrag(格), flip })
   show(棋盤陣列, { move:[從,到] 或 path:[…], done })、mark({ sel, dots, caps, no, last, chk, warn, arrows, hi, stars }) */
QP.board = (host, game, o = {}) => {
  const K = LOOK[game], { vw, vh, N, W } = K, pt = K.pt; let flip = !!o.flip, cur = -1, nodes = {}, arr = null, timer = 0;
  const pos = i => K.pos(i, flip);
  host.innerHTML = `<svg class="bd ${K.cls || game}" viewBox="0 0 ${vw} ${vh}" role="application" tabindex="0" aria-label="${K.n}棋盤，用方向鍵移動、按 Enter 選擇"><g class="g"></g><g class="tx"></g><g class="un"></g><g class="ps"></g><g class="ov"></g></svg>`; host.style.setProperty('--rt', (vw / vh).toFixed(3));
  const svg = host.firstChild, [g, tx, un, ps, ov] = svg.children; g.innerHTML = K.grid();
  const words = () => { tx.innerHTML = K.words ? K.words(flip) : ''; }, face = v => K.face(v), tf = i => { const [x, y] = pos(i); return `translate(${x}px,${y}px)`; };
  function paint(b, pop) { arr = Array.from(b); nodes = {}; ps.innerHTML = ''; for (let i = 0; i < N; i++) if (arr[i]) add(i, arr[i]); if (pop) for (const i of pop) if (nodes[i]) nodes[i].firstChild.classList.add('pp'); }
  function add(i, v) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('class', 'pc'); e.innerHTML = face(v); e.style.transform = tf(i); ps.appendChild(e); nodes[i] = e; return e; }
  function show(b, m) {
    clearTimeout(timer); if (!m || !m.move || !arr || !nodes[m.move[0]]) { paint(b, m && m.pop); if (m && m.done) m.done(); return; }
    const e = nodes[m.move[0]], P = m.path && m.path.length > 2 ? m.path : m.move; let k = 0; ps.appendChild(e); void e.getBoundingClientRect(); e.classList.add('go');
    const go = () => { if (++k < P.length) { e.style.transform = tf(P[k]); timer = setTimeout(go, QP.still() ? 20 : 260); } else { paint(b); if (m.done) m.done(); } }; go(); // 先滑過去，再換成新的盤面（吃子、易位、升變都在這時候處理）
  }
  function mark(k = {}) {
    let u = '', v = ''; const box = (i, c) => { const [x, y] = pos(i); return pt ? `<rect class="${c}" x="${x - 48}" y="${y - 48}" width="96" height="96" rx="14"/>` : `<rect class="${c}" x="${x - 50}" y="${y - 50}" width="100" height="100"/>`; };
    for (const i of k.hi || []) u += box(i, 'hi'); for (const i of k.last || []) u += box(i, 'la'); if (k.sel >= 0) u += box(k.sel, 'se');
    if (k.chk >= 0) { const [x, y] = pos(k.chk); v += `<circle class="ck" cx="${x}" cy="${y}" r="49"/>`; }
    for (const i of k.stars || []) { const [x, y] = pos(i); v += `<path class="st" transform="translate(${x} ${y})" d="M0-30L9-10 31-9 14 5 20 27 0 14-20 27-14 5-31-9-9-10z"/>`; }
    for (const i of k.dots || []) { if ((k.stars || []).includes(i)) continue; const [x, y] = pos(i); v += `<circle class="dt" cx="${x}" cy="${y}" r="16"/>`; } for (const i of k.caps || []) { const [x, y] = pos(i); v += `<circle class="cp2" cx="${x}" cy="${y}" r="45"/>`; }
    for (const i of k.no || []) { const [x, y] = pos(i); v += `<g class="no" transform="translate(${x} ${y})"><circle r="24"/><path d="M-10-10L10 10M10-10L-10 10"/></g>`; }
    for (const i of k.warn || []) { const [x, y] = pos(i); v += `<g class="wn" transform="translate(${x + 31} ${y - 31})"><circle r="17"/><path d="M0-9V2M0 8V9"/></g>`; }
    for (const [a, b] of k.arrows || []) { const [x1, y1] = pos(a), [x2, y2] = pos(b), l = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / l, uy = (y2 - y1) / l, ex = x2 - ux * 26, ey = y2 - uy * 26; v += `<path class="ar" d="M${x1 + ux * 20} ${y1 + uy * 20}L${ex - ux * 30} ${ey - uy * 30}"/><path class="ah" d="M${ex} ${ey}L${ex - ux * 42 - uy * 26} ${ey - uy * 42 + ux * 26}L${ex - ux * 42 + uy * 26} ${ey - uy * 42 - ux * 26}z"/>`; }
    for (const i of k.win || []) { const [x, y] = pos(i); v += `<circle class="wl" cx="${x}" cy="${y}" r="47"/>`; }
    if (k.own) { const D = new Set(k.own.dead); k.own.own.forEach((z, i) => { const [x, y] = pos(i); if (z && (!arr[i] || D.has(i))) v += `<rect class="ow ${z > 0 ? 'k' : 'w'}" x="${x - 14}" y="${y - 14}" width="28" height="28"/>`; }); }
    if (k.pend) { const [x, y] = pos(k.pend[0]); v += `<g transform="translate(${x} ${y})"><g opacity=".6">${face(k.pend[1])}</g><circle class="pd" r="60"/></g>`; }
    if (cur >= 0) v += box(cur, 'cu'); un.innerHTML = u; ov.innerHTML = v; mark.k = k;
  }
  /* 點、拖、鍵盤 */
  const at = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * vw, y = (e.clientY - r.top) / r.height * vh; return K.at(x, y, flip); };
  let dr = null;
  svg.addEventListener('pointerdown', e => { if (e.button) return; cur = -1; const i = at(e); if (i < 0) return; if (o.canDrag && o.canDrag(i) && nodes[i]) { dr = { i, x: e.clientX, y: e.clientY, on: false, id: e.pointerId }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} o.tap(i, 'down'); } else o.tap(i, 'tap'); });
  svg.addEventListener('pointermove', e => { if (!dr || e.pointerId !== dr.id) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (!dr.on && Math.hypot(dx, dy) < 8) return; const n = nodes[dr.i]; if (!n) return; if (!dr.on) { dr.on = true; ps.appendChild(n); n.classList.add('dr'); } const k = vw / svg.getBoundingClientRect().width, [x, y] = pos(dr.i); n.style.transform = `translate(${x + dx * k}px,${y + dy * k}px) scale(1.12)`; });
  const drop = (e, no) => { if (!dr) return; const d = dr; dr = null; const n = nodes[d.i]; if (!d.on) return; if (n) { n.classList.remove('dr'); n.style.transform = tf(d.i); } const i = no ? -1 : at(e); if (i >= 0 && i !== d.i) o.tap(i, 'drop'); };
  svg.addEventListener('pointerup', e => drop(e)); svg.addEventListener('pointercancel', e => drop(e, true));
  svg.addEventListener('keydown', e => { const D = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (D) { e.preventDefault(); if (cur < 0) cur = N >> 1; else { const [x, y] = pos(cur); let q = -1, qd = 1e9; for (let i = 0; i < N; i++) { const [a, b] = pos(i), u = (a - x) * D[0] + (b - y) * D[1], v = Math.abs((a - x) * D[1]) + Math.abs((b - y) * D[0]); if (u > 5 && u + v * 3 < qd) { qd = u + v * 3; q = i; } } if (q >= 0) cur = q; } mark(mark.k); svg.setAttribute('aria-label', say(cur)); } else if ((e.key === 'Enter' || e.key === ' ') && cur >= 0) { e.preventDefault(); o.tap(cur, 'tap'); } });
  const say = i => { const v = arr && arr[i]; return (K.where ? K.where(i) : `第 ${((i / W) | 0) + 1} 排第 ${i % W + 1} 個`) + '，' + (v ? K.name(v) : '空的'); };
  words(); return { show, mark, svg, get flip() { return flip; }, setFlip(f) { flip = f; words(); if (arr) paint(arr); mark(mark.k); }, shake(i) { const n = nodes[i]; if (n) { n.classList.remove('sk'); void n.getBoundingClientRect(); n.classList.add('sk'); } } };
};
}
