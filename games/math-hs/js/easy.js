/* 【easy.js】看圖一步一步懂：每一步一張圖、一句話，按「下一步」往下走，中間會問一個小問題。
   W.tale：p.s = [{ t: 一句話, f: 圖（svg 內容，沒寫就沿用上一張）, o: [選項], a: 第幾個對, no: 選錯時說的, y: 選對時說的 }]，p.h 圖的高 */
{
const { W, T, S, $, $$, U, R, RN, K, P, pick } = MH;
W.tale = (host, q, api) => {
  const p = q.p, n = p.s.length, ok = {}, ord = p.s.map(s => s.o ? MH.mix(s.o.map((_, k) => k)) : 0); let i = 0; const el = document.createElement('div'); el.className = 'tale'; host.appendChild(el);
  el.innerHTML = '<div class="board"></div><p class="tsay" aria-live="polite"></p><div class="opts c2"></div><div class="tfoot"><button type="button">上一步</button><span></span></div>'; const fig = $('.board', el), sy = $('.tsay', el), op = $('.opts', el), bk = $('button', el.querySelector('.tfoot')), dots = $('span', el.querySelector('.tfoot'));
  const pic = () => { for (let k = i; k >= 0; k--) if (p.s[k].f) return typeof p.s[k].f === 'function' ? p.s[k].f(p.h || 230) : p.s[k].f; return ''; }, line = () => p.s[i].t + (p.s[i].o && ok[i] ? `<b>${p.s[i].y}</b>` : '');
  function show() {
    const s = p.s[i]; const g = pic(); fig.innerHTML = g.startsWith('<div') ? g : `<svg viewBox="0 0 360 ${p.h || 230}" role="img" aria-label="${MH.esc(p.alt || q.t.replace(/[$\\]/g, ''))}">${g}</svg>`; sy.innerHTML = T(line());
    op.hidden = !s.o || !!ok[i]; op.innerHTML = s.o && !ok[i] ? ord[i].map(k => `<button type="button" data-o="${k}">${T(s.o[k])}</button>`).join('') : ''; bk.disabled = !i; dots.innerHTML = p.s.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join(''); api.label(i < n - 1 ? '下一步' : '下一頁'); api.changed();
  }
  op.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; const s = p.s[i]; if (+b.dataset.o === s.a) { ok[i] = 1; S.ok(); show(); MH.say(s.y); } else { S.hmm(); b.classList.add('bad'); api.tip(s.no); } };
  bk.onclick = () => { if (!i) return; S.tap(); i--; show(); MH.say(words()); }; const words = () => [p.s[i].t, ...(p.s[i].o && !ok[i] ? ord[i].map(k => p.s[i].o[k]) : [])]; show();
  return { ready: () => !p.s[i].o || !!ok[i], step() { if (i >= n - 1) return false; i++; show(); MH.say(words()); return true; }, words, check: () => ({ ok: true }), solve() {}, freeze() {}, get at() { return i; }, tryIt(r) { if (r) { i = n - 1; p.s.forEach((s, k) => s.o && (ok[k] = 1)); show(); } } };
};
const Y = (t, h, s, alt) => ({ t, q: '', w: 'tale', p: { free: 1, h, s, alt }, hint: [] });
const tx = (x, y, t, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="${c}" style="text-anchor:${a}">${t}</text>`, ln = (x1, y1, x2, y2, c = '') => `<path class="l ${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`, bx = (x, y, w, h, c = 'f1', r = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const mi = n => String(n).replace('-', '−');
const ci = (x, y, r, c = 'f1') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`, pa = (d, c = '') => `<path class="${c.includes('f') ? c : 'l ' + c}" d="${d}"/>`, pg = (L, c = 'f1') => `<path class="${c}" d="M${L.map(p => p.join(' ')).join('L')}Z"/>`;
const ar = (x1, y1, x2, y2, c = '') => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; return ln(x1, y1, x2 - u * 9, y2 - v * 9, c) + `<path class="s ${c}" d="M${x2} ${y2}L${x2 - u * 12 - v * 6} ${y2 - v * 12 + u * 6}L${x2 - u * 12 + v * 6} ${y2 - v * 12 - u * 6}Z"/>`; };
/* 算式一行一行排：M(行, 行…)；行首 ! 是重點、~ 是淡的；\r{ } \g{ } \b{ } 上色 */
const col = s => s.replace(/\\([rgb])\{/g, (m, c) => `\\textcolor{#aa000${{ r: 2, g: 1, b: 3 }[c]}}{`), M = (...L) => h => `<div class="mst" style="aspect-ratio:360/${h}">${L.map((x, i) => `<p class="${x[0] === '!' ? 'k' : x[0] === '~' ? 'q' : ''}${i === L.length - 1 ? ' pop' : ''}">${T(col(x.replace(/^[!~]/, ''))).replace(/#aa0002/g, 'var(--c2)').replace(/#aa0001/g, 'var(--c)').replace(/#aa0003/g, 'var(--c3)')}</p>`).join('')}</div>`;
/* 坐標圖、數線：gp(圖的設定) 用 board.js 畫一張不能動的圖，縮放到剛好放得下 */
const gp = (P0, x = '') => h => { const d = document.createElement('div'); MH.Board(d, P0); const v = d.querySelector('svg'), H = +v.getAttribute('viewBox').split(' ')[3], k = Math.min(1, h / H), y = (h - H * k) / 2; return `<g transform="translate(${180 - 180 * k} ${y}) scale(${k})">${v.innerHTML}</g>${x}`; };
const fq = (x, y, a, b, c = 'big') => tx(x, y - 5, a, c) + ln(x - 13, y, x + 13, y, c.replace('big', '').trim()) + tx(x, y + 20, b, c);
/* 換一站的教學頁：L(舊的教學頁) → 新的教學頁；步驟寫成 [話, 圖, [對的, 錯的], 選錯說, 選對說] */
const st = a => { const o = { t: a[0] }; if (a[1]) o.f = a[1]; if (a[2]) { o.o = a[2]; o.a = 0; o.no = a[3]; o.y = a[4]; } return o; }, Z = (t, h, ...s) => Y(t, h, s.map(st)), EZ = (id, L) => { const old = U(id, {}).lesson; U(id, { lesson: () => L(old(), old).flat() }); };
const re = (q, t, x) => Object.assign(q, { t }, x);
MH.EZ = { Y, Z, EZ, re, tx, ln, bx, ci, pa, pg, ar, M, gp, fq, mi };

/* ---------- 7-1 正負數：坐電梯 ---------- */
const FY = f => 130 - f * 31; // 每一層的高度
const man = (x, y) => `<circle class="s" cx="${x}" cy="${y - 21}" r="5"/><path class="l" d="M${x} ${y - 16}V${y - 8}M${x - 6} ${y - 12}H${x + 6}M${x} ${y - 8}l-5 8M${x} ${y - 8}l5 8"/>`;
const lift = (f, from) => `<g class="mv" style="--dy:${from == null ? 0 : (from - f) * -31}px">${bx(170, FY(f) - 28, 40, 28, 'f0', 3)}${man(190, FY(f))}</g>`;
const house = (f, from, x = '') => { let o = bx(0, 130, 360, 120, 'fm n') + bx(130, FY(3) - 31, 120, 124, 'f1') + bx(130, 130, 120, 104, 'f3'); for (let k = 3; k >= -3; k--) o += ln(130, FY(k), 250, FY(k), 'thin') + tx(118, FY(k) + (k ? 5 : -5), mi(k), k === f ? 'big c2' : '', 'end'); return o + ln(0, 130, 360, 130) + tx(22, 122, '地面', 'c1', 'start') + (f == null ? '' : lift(f, from)) + x; };
const span = (a, b, t, x = 292) => ln(x, FY(a), x, FY(b), 'c2') + ln(x - 6, FY(a), x + 6, FY(a), 'c2') + ln(x - 6, FY(b), x + 6, FY(b), 'c2') + tx(x + 12, (FY(a) + FY(b)) / 2 + 6, t, 'big c2', 'start');
const flat = () => { let o = ln(18, 120, 342, 120); for (let k = -5; k <= 5; k++) o += ln(180 + k * 30, 112, 180 + k * 30, 128, 'thin') + tx(180 + k * 30, 150, mi(k), k ? '' : 'big c1'); return o + tx(60, 84, '← 往下', 'c3') + tx(300, 84, '往上 →', 'c1') + tx(180, 84, '地面', 'c1'); };
const e71 = U('7-1', {}), m71 = e71.make, l71 = e71.lesson;
U('7-1', {
  lesson: () => [
    Y('坐電梯看正負數', 250, [
      { t: '這棟大樓，地面叫做 $0$。', f: house(0) },
      { t: '往上走三層，就是 $3$。', f: house(3, 0) },
      { t: '往下走三層，到了地面的下面，就寫成 $-3$。', f: house(-3, 3) },
      { t: '所以負數一點都不奇怪，就是「比 $0$ 還要下面」。', f: house(-3) },
      { t: '電梯在 $-3$。回到地面，要走幾層？', o: ['3 層', '−3 層'], a: 0, no: '我們數數看：一層、兩層、三層。', y: '對，要走 $3$ 層。', f: house(-3, null, span(0, -3, '？')) }
    ], '一棟大樓，有地上三層和地下三層，中間是地面'),
    Y('絕對值，就是離地面幾層', 250, [
      { t: '$-3$ 離地面 $3$ 層。', f: house(-3, null, span(0, -3, '3 層')) },
      { t: '「離地面幾層」有一個名字，叫做絕對值。', f: house(-3, null, span(0, -3, '3 層')) },
      { t: '數學的寫法，是在兩邊各畫一條直線：$|-3|=3$。', f: house(-3, null, span(0, -3, '3 層') + tx(62, 52, '|−3| = 3', 'big c2')) },
      { t: '換到上面。在 $3$ 的時候，離地面幾層？', o: ['3 層', '6 層'], a: 0, no: '從 $3$ 往下數到地面看看。', y: '對，也是 $3$ 層，所以 $|3|=3$。', f: house(3, -3, span(3, 0, '？')) },
      { t: '一個在上、一個在下，離地面一樣遠。$3$ 和 $-3$ 就叫做相反數。', f: house(3, null, span(3, 0, '3 層') + lift(-3) + span(0, -3, '3 層')) }
    ], '大樓裡的電梯，標出離地面幾層'),
    Y('誰比較大？看誰比較高', 250, [
      { t: '$-1$ 和 $-3$，哪一個比較高？', o: ['$-1$', '$-3$'], a: 0, no: '看圖，$-3$ 在比較下面。', y: '對。比較高就是比較大，所以 $-1$ 大於 $-3$。', f: house(-1, null, lift(-3)) },
      { t: '小心，不要只看 $3$ 比 $1$ 大。負數是越往下越小。', f: house(-1, null, lift(-3)) },
      { t: '把大樓往旁邊放倒，就變成數線。右邊是往上，左邊是往下。', f: `<g class="pop">${flat()}</g>` },
      { t: '所以在數線上，越右邊的數越大。', f: `<g>${flat()}${`<path class="l c2" d="M40 186H308"/><path class="s c2" d="M320 186l-14-7v14z"/>`}${tx(180, 212, '越來越大', 'big c2')}</g>` }
    ], '大樓放倒變成數線'),
    Object.assign(l71()[2], { t: '換你放放看' })
  ],
  make(lv) {
    if (lv < 3 && R(0, 9) < 5) {
      const t = R(0, 2), a = -R(1, 9), up = R(1, 9);
      if (t === 0) { const n = pick([a, up]); return K(`電梯在 $${n}$，離地面幾層？`, { a: String(Math.abs(n)), u: '層' }, ['地面是 $0$，從那裡開始數。', `從 $0$ 數到 $${n}$。`], `離地面 $${Math.abs(n)}$ 層，也就是 $|${n}|=${Math.abs(n)}$。`, { ck: () => Math.abs(n) === Math.sqrt(n * n) }); }
      if (t === 1) { let b; do b = -R(1, 9); while (b === a); const g = Math.max(a, b), l = Math.min(a, b); return P(`地下停車場有 $${a}$ 層和 $${b}$ 層。哪一層比較高？`, [`$${g}$`, `$${l}$`], 0, ['離地面比較近的，比較高。', `$${g}$ 離地面 $${-g}$ 層，$${l}$ 離地面 $${-l}$ 層。`], `$${g}$ 比較高，所以 $${g}>${l}$。`, { p: { cols: 2 }, ck: () => g > l }); }
      const d = R(1, 9), w = pick([1, -1]); return K(`地面是 $0$。從地面往${w > 0 ? '上' : '下'}走 $${d}$ 層，要寫成多少？`, w * d, [w > 0 ? '在地面的上面，是正數。' : '在地面的下面，前面要加負號。'], w > 0 ? `往上 $${d}$ 層，就是 $${d}$。` : `往下 $${d}$ 層，寫成 $${-d}$。`, { p: { keys: '-' }, ck: () => 0 + w * d === w * d });
    } return m71.call(e71, lv);
  }
});

/* ---------- 8-6 因式分解：排長方形 ---------- */
const A = 104, u = 30; // 大正方形邊長、小方塊邊長
const tile = (c, r, x0, y0, s, cl) => bx(x0 + c * s, y0 + r * s, s, s, cl); const grid = (C, Rr, x0, y0, s, cl = 'f1') => { let o = ''; for (let r = 0; r < Rr; r++) for (let c = 0; c < C; c++) o += tile(c, r, x0, y0, s, cl); return o; };
const loose = () => { const P0 = [[30, 40], [86, 24], [140, 52], [198, 30], [256, 48], [306, 26], [44, 112], [104, 128], [164, 108], [222, 126], [282, 108], [160, 176]]; return P0.map(([x, y], i) => `<g transform="rotate(${i % 2 ? 9 : -8} ${x + 15} ${y + 15})">${bx(x, y, 30, 30)}</g>`).join(''); };
const big = (x, y) => bx(x, y, A, A, 'f1') + tx(x + A / 2, y + A / 2 + 7, 'x²', 'big');
const pcs = () => { let o = big(16, 60); for (let i = 0; i < 5; i++) o += bx(134 + i * 32, 60, u - 4, A, 'f3'); for (let i = 0; i < 6; i++) o += bx(306 + (i % 2) * 26, 66 + (i / 2 | 0) * 32, 22, 22, 'f2'); return o + tx(16 + A / 2, 190, '1 塊大的') + tx(212, 190, '5 條長的') + tx(328, 190, '6 塊小的'); };
const asm = (a, b, o = {}) => { const x0 = 100, y0 = 60; let h = big(x0, y0); for (let i = 0; i < a; i++) h += bx(x0 + A + i * u, y0, u, A, 'f3'); for (let j = 0; j < b; j++) { h += bx(x0, y0 + A + j * u, A, u, 'f3'); for (let i = 0; i < a; i++) h += bx(x0 + A + i * u, y0 + A + j * u, u, u, 'f2'); }
  if (o.e) { h += tx(x0 + A / 2, y0 - 9, 'x', 'it c1'); for (let i = 0; i < a; i++) h += tx(x0 + A + i * u + u / 2, y0 - 9, '1', 'c3'); h += tx(x0 - 14, y0 + A / 2 + 5, 'x', 'it c1'); for (let j = 0; j < b; j++) h += tx(x0 - 14, y0 + A + j * u + 20, '1', 'c3'); }
  if (o.w) h += tx(x0 + (A + a * u) / 2, 26, o.w, 'big c2'); if (o.v) h += tx(46, y0 + (A + b * u) / 2 + 6, o.v, 'big c2'); if (o.c) h += `<rect x="${x0 + A - 2}" y="${y0 + A - 2}" width="${a * u + 4}" height="${b * u + 4}" fill="none" class="l c2"/>`; return h; };
const row = (y, a, b, on) => tx(64, y + 8, a, 'big') + tx(112, y + 8, '=', 'big') + bx(140, y - 22, 74, 44, on ? 'f2' : 'f1', 8) + tx(177, y + 8, b[0], 'big' + (on ? ' c2' : '')) + tx(233, y + 8, '×', 'big') + bx(252, y - 22, 74, 44, 'f0', 8) + tx(289, y + 8, b[1], 'big');
U('8-6', {
  lesson: (old => () => [
    Y('把東西排成長方形', 235, [
      { t: '這裡有 $12$ 塊地磚，想把它們排成一個長方形。', f: loose() },
      { t: '一排放 $4$ 塊，放 $3$ 排，剛剛好。所以 $12=4\\times 3$。', f: `<g class="pop">${grid(4, 3, 104, 56, 38)}${tx(180, 42, '4', 'big c2')}${tx(84, 120, '3', 'big c2')}</g>` },
      { t: '把一個東西改寫成「長乘以寬」，就叫做分解。', f: `<g>${grid(4, 3, 104, 56, 38)}${tx(180, 42, '4', 'big c2')}${tx(84, 120, '3', 'big c2')}${tx(180, 206, '12 = 4 × 3', 'big')}</g>` },
      { t: '有 $x$ 的式子，也可以這樣玩。先認識三種地磚。', f: big(20, 50) + bx(176, 50, u, A, 'f3') + bx(278, 88, u, u, 'f2') + tx(72, 178, 'x 乘 x') + tx(191, 178, 'x 乘 1') + tx(293, 178, '1 乘 1') },
      { t: '大正方形是 $x^2$，長條是 $x$，小方塊是 $1$。', f: big(20, 50) + bx(176, 50, u, A, 'f3') + bx(278, 88, u, u, 'f2') + tx(72, 178, 'x²', 'big') + tx(191, 178, 'x', 'it big') + tx(293, 178, '1', 'big') }
    ], '地磚排成長方形'),
    Y('$x^2+5x+6$ 也能排成長方形', 260, [
      { t: '$x^2+5x+6$，就是 $1$ 塊大的、$5$ 條長的、$6$ 塊小的。', f: pcs() },
      { t: '把它們拼起來，真的是一個長方形。', f: `<g class="pop">${asm(3, 2)}</g>` },
      { t: '看上面那一邊：一個 $x$，再加上幾個 $1$？', o: ['3 個', '2 個'], a: 0, no: '數數看上面標了幾個 $1$。', y: '對，所以長是 $x+3$。', f: asm(3, 2, { e: 1 }) },
      { t: '左邊那一邊：一個 $x$，再加上 $2$ 個 $1$，所以寬是 $x+2$。', f: asm(3, 2, { e: 1, w: 'x+3', v: 'x+2' }) },
      { t: '長乘以寬，就是答案：$x^2+5x+6=(x+3)(x+2)$。這就是因式分解。', f: asm(3, 2, { w: 'x+3', v: 'x+2' }) }
    ], '式子的地磚拼成長方形'),
    Y('不用排地磚，也找得到', 260, [
      { t: '看右下角的小方塊：一排 $3$ 塊、放 $2$ 排，乘起來是 $6$。', f: asm(3, 2, { c: 1 }) },
      { t: '再看長條：右邊 $3$ 條、下面 $2$ 條，加起來是 $5$。', f: asm(3, 2) + tx(249, 116, '3', 'big') + tx(152, 200, '2', 'big') },
      { t: '所以只要找兩個數：乘起來是 $6$，加起來是 $5$。', f: asm(3, 2) + tx(249, 116, '3', 'big') + tx(152, 200, '2', 'big') },
      { t: '換一題：$x^2+7x+10$。哪兩個數乘起來是 $10$，加起來是 $7$？', o: ['$2$ 和 $5$', '$1$ 和 $10$'], a: 0, no: '$1$ 加 $10$ 是 $11$，不是 $7$。', y: '對，所以是 $(x+2)(x+5)$。', f: `<g class="pop">${tx(180, 60, 'x² + 7x + 10', 'big')}${tx(180, 112, '乘起來是 10', 'big c2')}${tx(180, 150, '加起來是 7', 'big c3')}${tx(180, 204, '( x + ? )( x + ? )', 'big')}</g>` }
    ], '找兩個數'),
    old()[0],
    Y('每一項都有的，先拿到外面', 230, [
      { t: '$6x^2+9x$ 有兩項。把每一項拆開來看。', f: row(70, '6x²', ['3x', '2x'], 0) + row(140, '9x', ['3x', '3'], 0) },
      { t: '兩項裡面，都有什麼？', o: ['$3x$', '$2x$'], a: 0, no: '要兩項都有才算。$2x$ 只有第一項有。', y: '對，兩項都有 $3x$。', f: row(70, '6x²', ['3x', '2x'], 0) + row(140, '9x', ['3x', '3'], 0) },
      { t: '把 $3x$ 拿到外面，剩下的放進括號裡。', f: row(70, '6x²', ['3x', '2x'], 1) + row(140, '9x', ['3x', '3'], 1) + tx(180, 205, '3x( 2x + 3 )', 'big c2') },
      { t: '所以 $6x^2+9x=3x(2x+3)$。' }
    ], '把兩項拆開，找一樣的'),
    Object.assign(old()[1], { t: '換你試試看', q: '分解 $4x^2+6x$。', p: Object.assign({}, old()[1].p, { f: [{ a: '2x(2x+3)', form: 'fac' }] }), hint: ['$4$ 和 $6$ 都有 $2$，兩項也都有 $x$。', '把 $2x$ 拿到外面，剩下 $2x$ 和 $3$。'], why: '$4x^2=2x\\times 2x$，$6x=2x\\times 3$，所以是 $2x(2x+3)$。', ck: () => MH.eqp(x => 2 * x * (2 * x + 3), x => 4 * x * x + 6 * x) }),
    Y('少了中間那一項，也是一樣', 230, [
      { t: '$x^2-25$ 沒有中間的 $x$，就當作是 $0$ 個 $x$。', f: tx(180, 60, 'x² − 25', 'big') + tx(180, 110, 'x² + 0x − 25', 'big c2') },
      { t: '還是找兩個數：乘起來是 $-25$，加起來是 $0$。', f: tx(180, 50, 'x² + 0x − 25', 'big') + tx(180, 100, '乘起來是 −25', 'big c2') + tx(180, 138, '加起來是 0', 'big c3') },
      { t: '哪兩個數乘起來是 $-25$，加起來是 $0$？', o: ['$5$ 和 $-5$', '$5$ 和 $5$'], a: 0, no: '$5$ 加 $5$ 是 $10$，不是 $0$。', y: '對，一正一負剛好抵消。', f: tx(180, 50, 'x² + 0x − 25', 'big') + tx(180, 100, '乘起來是 −25', 'big c2') + tx(180, 138, '加起來是 0', 'big c3') },
      { t: '所以 $x^2-25=(x+5)(x-5)$。看到「平方減平方」，都可以這樣做。', f: tx(180, 60, 'x² − 5²', 'big') + tx(180, 120, '( x + 5 )( x − 5 )', 'big c2') }
    ], '平方差也是找兩個數')
  ])(U('8-6', {}).lesson)
});

/* ---------- 10-3 常用對數：數零 ---------- */
const card = (x, y, t, c, w = 100) => bx(x, y, w, 50, c, 8) + tx(x + w / 2, y + 33, t, 'big'), LG = MH.tex ? '\\log' : 'log';
const zer = (n, y, on) => { const s = '1' + '0'.repeat(n), w = 26, x0 = 36; return [...s].map((c, i) => (i && on ? bx(x0 + i * w - 1, y - 24, w - 3, 31, 'f2', 5) : '') + `<text x="${x0 + i * w + 10}" y="${y}" class="big" style="font-size:25px">${c}</text>`).join('') + (on ? tx(330, y, n + ' 個零', 'big c2', 'end') : ''); };
const rul = (x, x2) => { let o = ln(24, 120, 336, 120); ['1', '10', '100', '1000', '10000'].forEach((t, i) => { const X = 36 + i * 72; o += ln(X, 112, X, 128) + tx(X, 98, t, 'sm') + tx(X, 152, i, 'big c2'); }); return o + tx(24, 70, '數字', '', 'start') + tx(24, 182, '幾個零', 'c2', 'start') + (x ? `<circle class="d c1" cx="${36 + x * 72}" cy="120" r="7"/>${tx(36 + x * 72, 80, x2, 'big c1')}` : ''); };
const l103 = U('10-3', {}).lesson, m103 = U('10-3', {}).make;
U('10-3', {
  lesson: () => [
    Y('$\\log$ 就是數有幾個零', 220, [
      { t: '先不要管新的符號。數一數，$10$ 有 $1$ 個零。', f: zer(1, 50, 1) },
      { t: '$100$ 有 $2$ 個零。', f: zer(1, 50, 1) + zer(2, 96, 1) },
      { t: '$1000$ 有幾個零？', o: ['3 個', '4 個'], a: 0, no: '最前面的 $1$ 不算，只數後面的零。', y: '對，有 $3$ 個。', f: zer(1, 50, 1) + zer(2, 96, 1) + zer(3, 142, 0) },
      { t: '你剛剛做的事，就叫做 $\\log$。$1000$ 有 $3$ 個零，寫成 $\\log 1000=3$。', f: zer(1, 50, 1) + zer(2, 96, 1) + zer(3, 142, 1) + tx(180, 196, 'log 1000 = 3', 'big c1') },
      { t: '那 $\\log 100000$ 是多少？', o: ['5', '6'], a: 0, no: '只數零，不要把 $1$ 也算進去。', y: '對，有 $5$ 個零，所以是 $5$。', f: zer(5, 90, 0) }
    ], '數一數每個數有幾個零'),
    Y('零的個數是怎麼來的', 220, [
      { t: '$10$ 自己乘 $3$ 次，就是 $1000$，也就是 $10$ 的 $3$ 次方。', f: card(18, 40, '10', 'f1', 90) + tx(121, 73, '×', 'big') + card(135, 40, '10', 'f1', 90) + tx(238, 73, '×', 'big') + card(252, 40, '10', 'f1', 90) + tx(180, 160, '= 1000', 'big c2') },
      { t: '每乘一次 $10$，後面就多一個零。所以零的個數，就看有幾個 $10$ 乘在一起。' },
      { t: '$\\log 1000$ 其實就是在問：要乘幾次 $10$，才會變成 $1000$？' },
      { t: '$1$ 後面沒有零，一次都不用乘。所以 $\\log 1$ 是多少？', o: ['0', '1'], a: 0, no: '數的是零的個數。$1$ 後面有零嗎？', y: '對，$\\log 1=0$。', f: tx(180, 105, '1', 'big') + tx(180, 160, '後面沒有零', 'c2') }
    ], '三個十相乘'),
    Y('不是剛好的數，怎麼辦？', 220, [
      { t: '把數字排在一條線上，下面寫有幾個零。', f: rul() },
      { t: '$50$ 比 $10$ 大，比 $100$ 小。它在哪裡？', f: rul(1.7, '50') },
      { t: '$10$ 的下面是 $1$，$100$ 的下面是 $2$。所以 $\\log 50$ 會在哪裡？', o: ['$1$ 和 $2$ 中間', '剛好是 $50$'], a: 0, no: '看圖，$50$ 在 $10$ 和 $100$ 中間。', y: '對，大約是 $1.7$。', f: rul(1.7, '50') },
      { t: '數字很大的時候，$\\log$ 特別好用。一百萬太長了，$\\log$ 一下就只剩 $6$。', f: zer(6, 80, 1) + tx(180, 150, 'log 1000000 = 6', 'big c1') }
    ], '數線上面是數字，下面是有幾個零'),
    ...l103().map((q, i) => i ? q : Object.assign(q, { t: '拉拉看，數字怎麼變大', q: '往右走一格，數字就乘 $10$，多一個零。一直拉到最右邊看看。' }))
  ],
  make(lv) {
    const q = m103.call(U('10-3', {}), lv), m = /^\$\\log ([\d.]+)\$ 是多少？$/.exec(q.q); if (!m) return q; const s = m[1], n = +q.p.f[0].a;
    if (n > 0) { q.hint = [`數數看，$1$ 後面有幾個零？`]; q.why = `$${s}$ 有 $${n}$ 個零，所以 $\\log ${s}=${n}$。`; }
    else if (n < 0) { q.hint = ['比 $1$ 小的數，答案是負的。', '數數看，$1$ 在小數點後面第幾位？']; q.why = `$1$ 在小數點後面第 $${-n}$ 位，所以 $\\log ${s}=${n}$。`; }
    return q;
  }
});
}
