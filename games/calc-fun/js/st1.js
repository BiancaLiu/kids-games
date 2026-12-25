/* 【st1.js】第一站：看見變化。不用公式，從走路的圖一路走到「坡度的影子」（導函數） */
{
const { $, S, clamp, snap, num, R, pick, nz, mix, slope, kit, Plot, fill } = CF, { goal, read, btns, slider, mini, pic, pw, el } = kit;
const par = v => v < 0 ? `(${v})` : v;
const TD = { x: [0, 8], y: [0, 10], sx: 1, sy: 2, xl: '時間（秒）', yl: '離家多遠（公尺）' };
const legs = v => { let y = 0; const P = [[0, 0]]; v.forEach((s, i) => { y += s; P.push([(i + 1) * 2, y]); }); return P; };

fill('walk', {
  take: '往右看是時間，往上看是離家多遠。線越陡，走得越快；線平平的，就是停住；線往下，就是走回家。',
  pages: [
    { t: '按「開始走」，然後用手指拖著小滑往前走、停一下、再走回來。下面的圖會把你走的路畫下來。', why: '這就是你剛剛走的路！越往右，時間越晚；越往上，離家越遠。',
      hint: ['先按「開始走」，再拖動跑道上的小滑。'],
      toy(h, api) {
        let P = [], x = 0, raf = 0, on = 0, t0 = 0; const T = 8; const run = el(h, 'run'); run.innerHTML = '<svg class="rs" height="84"></svg>';
        const b = btns(h, ['開始走'], start); const g = new Plot(h, Object.assign({}, TD, { draw: p => P.length ? p.poly(P, 'c2') + p.dot(...P[P.length - 1]) : p.txt(4, 5, '這裡會畫出你走的路') }));
        const W = () => run.clientWidth, px = v => 34 + v / 10 * (W() - 68);
        const draw = () => { run.innerHTML = `<svg width="${W()}" height="84" aria-hidden="true"><path d="M${px(0)} 66H${px(10)}" stroke="#a42a18" stroke-width="7" stroke-linecap="round"/><path d="M${px(0) - 18} 58V34L${px(0)} 20L${px(0) + 18} 34V58Z" fill="#fff" stroke="#1f2a44" stroke-width="2.500"/><path d="M${px(0) - 5} 58V44H${px(0) + 5}V58Z" fill="#1f2a44"/>${[5, 10].map(v => `<text class="tk" x="${px(v)}" y="82" text-anchor="middle">${v} 公尺</text>`).join('')}<g transform="translate(${px(x)} 63)">${CF.cartArt}</g></svg>`; }; draw();
        const mv = e => { const r = run.getBoundingClientRect(); x = clamp((e.clientX - r.left - 34) / (W() - 68) * 10, 0, 10); draw(); }; let dn = 0;
        run.onpointerdown = e => { dn = 1; try { run.setPointerCapture(e.pointerId); } catch (z) {} mv(e); if (!on && !api.ok) start(); }; run.onpointermove = e => { if (dn) mv(e); }; run.onpointerup = run.onpointercancel = () => { dn = 0; };
        function start() { if (on) return; on = 1; P = [[0, x]]; t0 = performance.now(); $('button', b.el).disabled = true; $('button', b.el).textContent = '走路中…'; const f = n => { const t = Math.min(T, (n - t0) / 1000 * 1.15); if (t > P[P.length - 1][0]) P.push([t, x]); g.draw(); if (t < T) raf = requestAnimationFrame(f); else { on = 0; $('button', b.el).disabled = false; $('button', b.el).textContent = '再走一次'; const y = P.map(q => q[1]); if (Math.max(...y) - Math.min(...y) < .5) api.tip('小滑沒有動，所以線是平的。再按一次，這次拖著小滑走走看。'); else api.done(); } }; raf = requestAnimationFrame(f); }
        return { solve() { cancelAnimationFrame(raf); on = 0; P = [[0, 0], [3, 8], [5, 8], [8, 2]]; x = 2; draw(); g.draw(); $('button', b.el).disabled = false; $('button', b.el).textContent = '再走一次'; api.done('先往前走，線往上；停住，線變平；走回來，線往下。'); }, destroy() { cancelAnimationFrame(raf); g.destroy(); } };
      } },
    { t: '灰色虛線是小滑昨天走的路。每一段選一種走法，讓紅線跟虛線一模一樣。', why: '走得快，線就陡；停住，線就平；往回走，線就往下。',
      hint: ['先看第一段：虛線只往上一點點，所以是慢慢走。', '第二段往上衝很多，第三段是平的，第四段往下。'],
      toy(h, api) {
        const N = [['慢慢走', 1], ['快快走', 5], ['停住', 0], ['往回走', -3]], A = [0, 1, 2, 3], v = [-1, -1, -1, -1]; let at = 0;
        const g = new Plot(h, Object.assign({}, TD, { draw: p => p.poly(legs(A.map(i => N[i][1])), 'c5') + (v[0] < 0 ? '' : p.poly(legs(v.slice(0, v.findIndex(x => x < 0) < 0 ? 4 : v.findIndex(x => x < 0)).map(i => N[i][1])), 'c2')) + [0, 1, 2, 3].map(i => p.txt(i * 2 + 1, 9.2, `第${'一二三四'[i]}段`, i === at ? 'r' : '')).join('') }));
        const s = el(h, 'slots'), draw = () => { s.innerHTML = v.map((x, i) => `<button type="button" data-s="${i}" class="${i === at ? 'on' : ''}">${x < 0 ? '？' : N[x][0]}</button>`).join(''); g.draw(); }; s.onclick = e => { const b = e.target.closest('[data-s]'); if (b && !api.ok) { S.tick(); at = +b.dataset.s; draw(); } };
        const set = i => { if (api.ok) return; api.clear(); v[at] = i; const e = v.findIndex(x => x < 0); if (e >= 0) at = e; draw(); if (e < 0) { const w = v.findIndex((x, k) => x !== A[k]); if (w < 0) { at = -1; draw(); api.done(); } else { at = w; draw(); api.no(`第${'一二三四'[w]}段和虛線不一樣，再看看它有多陡。`); } } };
        btns(h, N.map(x => x[0]), set); draw(); return { solve() { A.forEach((x, i) => { v[i] = x; }); at = -1; draw(); api.done(); }, destroy: () => g.destroy() };
      } },
    { t: '小滑去上學的路分成三段。哪一段走得最快？直接點圖上的那一段。', why: '第二段同樣是兩秒，往上最多，所以最陡，也最快。', hint: ['比比看，哪一段最陡？'],
      toy(h, api) { const P = [[0, 0], [3, 2], [5, 8], [8, 9]]; let sel = -1; const go = i => { if (api.ok) return; sel = i; g.draw(); i === 1 ? api.done() : api.no(i === 2 ? '這一段離家最遠，可是線比較平，所以走得慢。' : '這一段走了三秒，才往前一點點。'); };
        const g = new Plot(h, Object.assign({}, TD, { tap: k => go(+k), draw: p => [0, 1, 2].map(i => { const a = P[i], b = P[i + 1]; return `<g data-t="${i}"><path d="M${p.px(a[0])} ${p.py(a[1])}L${p.px(b[0])} ${p.py(b[1])}" stroke="#fff" stroke-opacity=".01" stroke-width="50" fill="none"/>${p.poly([a, b], i === sel ? 'c2' : 'c1')}${p.txt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, `第${'一二三'[i]}段`, '', i === 1 ? -36 : 0, i === 1 ? -6 : -16)}</g>`; }).join('') }));
        return { solve: () => go(1), destroy: () => g.destroy() }; } },
    { t: '圖上有一段線是平平的。這時候小滑在做什麼？', pic: pic(Object.assign({}, TD, { draw: p => p.seg(2, 6, 6, 6, 'c6') + p.poly([[0, 0], [2, 6], [6, 6], [8, 10]], 'c1') })), pick: [['停在原地', true], ['走在平平的路上', false, '這張圖畫的不是山路的樣子，是「離家多遠」。離家的距離沒有變，代表什麼呢？'], ['用一樣的速度往前走', false, '往前走的話，離家會越來越遠，線就會往上。']], why: '時間一直過，離家的距離卻沒有變，所以是停住了。', hint: ['從第二秒到第六秒，離家都是六公尺。'] },
    { t: '小滑出門，走到一半發現忘了帶水壺，跑回家拿，再出門去學校。哪一張圖是這個故事？', cols: 3, pick: [[mini([[0, 0], [2, 3], [3, 0], [6, 6]]), true], [mini([[0, 0], [2, 3], [3, 3], [6, 6]]), false, '這張中間是平的，代表停住，不是跑回家。'], [mini([[0, 6], [2, 3], [3, 3], [6, 0]]), false, '這張一直往下，越走離家越近。']], why: '線先往上，再掉回最下面，就是回到家；然後再往上走到學校。', hint: ['回到家的時候，離家的距離是零。'] }
  ]
});

/* ---------- 坡度 ---------- */
const ramp = (h, api, o) => {
  let x = o.from[0], y = o.from[1]; const r = read(h); const S1 = { x: [0, 8], y: o.y || [0, 8], sx: 1, sy: 1 };
  const g = new Plot(h, Object.assign(S1, { ratio: .8, max: 380, label: '拖右邊的點', drag(a, b, ph) { if (api.ok) return; const nx = clamp(Math.round(a), 1, 8), ny = clamp(Math.round(b), S1.y[0], S1.y[1]); if (nx !== x || ny !== y) S.tick(); x = nx; y = ny; show(); if (ph === 'up') test(); }, key(dx, dy) { if (api.ok) return; x = clamp(x + dx, 1, 8); y = clamp(y + dy, S1.y[0], S1.y[1]); show(); test(); },
    draw: p => p.seg(0, 0, x, 0, 'c5') + (y ? p.seg(x, 0, x, y, 'c5') : '') + p.seg(0, 0, x, y, 'c2') + p.txt(x / 2, 0, `往右 ${x}`, '', 0, y < 0 ? -10 : -10) + (y ? p.txt(x, y / 2, `${y > 0 ? '往上' : '往下'} ${Math.abs(y)}`, 'r', x > 6 ? -8 : 8, 5, x > 6 ? 'end' : 'start') : '') + p.dot(0, 0, 'd3', 6) + p.dot(x, y, 'd1', 13) })); g.el.classList.add('free');
  const show = () => r(`坡度 = $\\frac{${y}}{${x}}$ = <span class="v">${num(y / x)}</span>`), test = () => { if (o.ok(x, y)) api.done(typeof o.why === 'function' ? o.why(x, y) : o.why); }; show();
  return { solve() { [x, y] = o.sol; show(); g.draw(); test(); }, destroy: () => g.destroy() };
};
const lineQ = (a, m, x1, x2, o = {}) => Object.assign({ x: [0, 8], y: [0, 10], sx: 1, sy: 1, ly: 2, draw: p => p.line(0, a, m, 'c1') + p.dot(x1, a + m * x1, 'd1') + p.dot(x2, a + m * x2, 'd1') }, o);
fill('steep', {
  take: '坡度就是「往上多少」除以「往右多少」。數學課本叫它<b>斜率</b>。往上爬是正的，往下滑是負的，平平的就是零。',
  pages: [
    { t: '這條坡有多陡？用一個數字說：往上幾格，除以往右幾格。拖紅色的點，做出坡度剛好是 $2$ 的坡。', why: '往右走一格就往上兩格，這就是坡度二。', hint: ['往上的格數，要是往右的兩倍。', '試試往右三格、往上六格。'],
      toy: (h, api) => ramp(h, api, { from: [6, 3], sol: [3, 6], ok: (x, y) => y === 2 * x }) },
    { t: '往下滑的坡，坡度是負的。做出坡度是 $-1$ 的下坡。', why: '往右一格就往下一格，所以坡度是負一。', hint: ['往下的格數，要跟往右的一樣多。', '試試往右三格、往下三格。'],
      toy: (h, api) => ramp(h, api, { from: [6, 2], y: [-5, 5], sol: [3, -3], ok: (x, y) => y === -x }) },
    { t: '兩條坡，一條長、一條短。哪一條比較陡？', pic: pic({ x: [0, 12], y: [0, 5], sx: 1, sy: 1, ratio: .5, draw: p => p.seg(0, 0, 8, 4, 'c2') + p.seg(9, 0, 11, 1, 'c4') + p.txt(4, 2, '長坡', 'r', -14, -12) + p.txt(10, .5, '短坡', 't', -10, -12) }), pick: [['一樣陡', true], ['長坡比較陡', false, '長坡爬得比較高，可是也走得比較遠。算算看往上除以往右。'], ['短坡比較陡', false, '短坡是往右二、往上一。長坡是往右八、往上四。除除看。']], why: '四除以八，一除以二，都是二分之一。坡度只看「往右一格會往上多少」，跟坡有多長沒關係。', hint: ['長坡往右八格、往上四格；短坡往右兩格、往上一格。'] },
    { t: '這條線經過兩個紅點。它的坡度是多少？', pic: pic(lineQ(1, 2, 1, 4)), num: { a: 2, pre: '坡度 =' }, wrong: [[3, '往右是三格，可是往上是六格喔。'], [.5, '上下顛倒了。要用往上的格數，除以往右的格數。'], [6, '往上六格沒錯，還要除以往右的格數。']], why: '往右三格，往上六格，六除以三等於二。', hint: ['從左邊的紅點走到右邊的紅點：往右幾格？往上幾格？', '往右三格，往上六格。'] },
    { t: '小滑用一樣的速度走，三秒走了十二公尺。他每秒走幾公尺？', pic: pic({ x: [0, 4], y: [0, 16], sx: 1, sy: 4, xl: '時間（秒）', yl: '距離（公尺）', draw: p => p.line(0, 0, 4, 'c1') + p.dot(3, 12, 'd1') + p.seg(3, 0, 3, 12, 'c5') + p.seg(0, 12, 3, 12, 'c5') }), num: { a: 4, pre: '每秒', u: '公尺' }, wrong: [[36, '這是乘起來了。每秒走多少，要用除的。'], [.25, '除反了。要用公尺數除以秒數。']], why: '十二除以三等於四。你看，這條線的坡度就是走路的速度！', hint: ['十二公尺分給三秒，一秒分到多少？'] },
    { t: '水桶破了，水越來越少。看這張圖，坡度是多少？', pic: pic({ x: [0, 6], y: [0, 10], sx: 1, sy: 2, xl: '時間（分）', yl: '剩下的水（公升）', draw: p => p.seg(0, 10, 5, 0, 'c1') + p.dot(1, 8, 'd1') + p.dot(4, 2, 'd1') }), num: { a: -2, pre: '坡度 =' }, wrong: [[2, '數字對了！不過水是變少的，前面要有負號。']], why: '每過一分鐘，就少兩公升。負號告訴我們它在變少。', hint: ['從左邊的紅點到右邊的紅點，往右三格，往下六公升。', '往下要用負的，負六除以三。'] }
  ],
  gen(lv) {
    if (lv <= 2) { const m = lv === 1 ? R(1, 3) : nz(-3, 3), w = R(1, 3), x1 = R(0, 2), a = m > 0 ? R(0, 1) : 10; const x2 = x1 + w; if (a + m * x2 > 10 || a + m * x2 < 0) return CF.LESSONS.find(l => l.id === 'steep').gen(lv); return { t: '看圖上的兩個紅點，這條線的坡度是多少？', pic: pic(lineQ(a, m, x1, x2)), num: { a: m, pre: '坡度 =' }, wrong: [[-m, '大小對了，再看看是往上還是往下。'], [m * w, '這是往上或往下的格數，還要除以往右的格數。']], hint: ['數數看往右幾格，往上或往下幾格。', `往右 $${w}$ 格，${m > 0 ? '往上' : '往下'} $${Math.abs(m * w)}$ 格。`], why: `$\\frac{${m * w}}{${w}}=${m}$`, ck: [`(${m * w})/(${w})`, m] }; }
    const den = lv === 3 ? 1 : pick([2, 4]), mN = lv === 3 ? nz(-5, 5) : nz(-7, 7), x1 = R(lv > 4 ? -5 : 0, 4), dx = den * R(1, 3), dy = mN * dx / den, y1 = R(lv > 3 ? -6 : 0, 9), m = dy / dx;
    return { t: `一條線經過 $(${x1}, ${y1})$ 和 $(${x1 + dx}, ${y1 + dy})$ 這兩個點，坡度是多少？`, num: { a: m, pre: '坡度 =' }, wrong: [[-m, '大小對了，正負號再檢查一次。'], [dx / dy, '除反了。上下的變化要放在上面。']], hint: ['先算往右多少：第二個點的第一個數，減掉第一個點的第一個數。', `往右 $${dx}$，上下變了 $${dy}$。`], why: `$\\frac{${y1 + dy}-${par(y1)}}{${x1 + dx}-${par(x1)}}=\\frac{${dy}}{${dx}}=${CF.num(m, 4).replace('−', '-')}$`, ck: [`((${y1 + dy})-(${y1}))/((${x1 + dx})-(${x1}))`, m] };
  }
});

/* ---------- 平均坡度 ---------- */
const hf = x => x * x / 2;
const two = (h, api, o) => {
  let a = o.a, b = o.b, w = 1; const r = read(h), F = o.f || hf, st = o.st || .5;
  const mv = x => { x = clamp(snap(x, st), 0, o.x1 || 4); if (w ? x === a : x === b) return; if (w) b = x; else a = x; S.tick(); show(); };
  const g = new Plot(h, { x: [0, o.x1 || 4], y: [0, o.y1 || 8], sx: 1, sy: 1, ly: 2, ratio: .8, max: 380, label: '拖紅點', drag(x, y, ph) { if (api.ok) return; if (ph === 'down') w = o.fix ? 1 : Math.abs(x - a) < Math.abs(x - b) ? 0 : 1; mv(x); if (ph === 'up') test(); }, key(d) { if (!api.ok) { mv((w ? b : a) + d * st); test(); } },
    draw: p => p.fn(F, 'c1') + p.line(a, F(a), (F(b) - F(a)) / (b - a), 'c3') + p.dot(a, F(a), o.fix ? 'd3' : 'd1', o.fix ? 8 : 12) + p.dot(b, F(b), 'd1', 12) });
  const m = () => (F(b) - F(a)) / (b - a), show = () => r(`往右 $${num(b - a, 3)}$，往上 $${num(F(b) - F(a), 4)}$　平均坡度 <span class="v">${num(m(), 3)}</span>`), test = () => { if (o.ok(a, b, m())) api.done(); else if (o.nope) o.nope(a, b, m()); }; show();
  return { solve() { [a, b] = o.sol; show(); g.draw(); test(); }, destroy: () => g.destroy() };
};
fill('bend', {
  take: '彎彎的路，坡度一直在變。先選兩個點，拉一條直線，就能算出中間的<b>平均坡度</b>。兩個點靠得越近，就越接近那個地方真正的坡度。',
  pages: [
    { t: '這條路越來越陡。在路上選兩個點，拉一條直線，直線的坡度就是這一段的平均坡度。拖兩個紅點，讓平均坡度變成 $2$。', why: '找到了！選不同的兩點，也有可能得到一樣的平均。', hint: ['把點往右拖，平均坡度會變大；往左拖會變小。', '試試一個點在一，另一個點在三。'],
      toy: (h, api) => two(h, api, { a: 0, b: 2, sol: [1, 3], ok: (a, b, m) => Math.abs(m - 2) < 1e-9 }) },
    { t: '爸爸開車，兩個小時開了一百二十公里。他的平均速度是每小時幾公里？', num: { a: 60, pre: '每小時', u: '公里' }, wrong: [[240, '這是乘起來了。平均要用除的。']], why: '一百二十除以二等於六十。', hint: ['一百二十公里，平均分給兩個小時。'] },
    { t: '平均每小時六十公里。那麼路上有沒有可能，某一個時刻開到每小時九十公里？', pick: [['有可能', true], ['不可能，一直都是六十', false, '等紅綠燈的時候是零，那其他時候就要開得比六十快，才補得回來。']], why: '平均只看頭和尾，中間可以忽快忽慢。想知道某一個時刻有多快，要用別的方法。', hint: ['想一想，等紅燈的時候，速度是多少？'] },
    { t: '看圖上的兩個紅點，算出這一段的平均坡度。', pic: pic({ x: [0, 4], y: [0, 8], sx: 1, sy: 1, ratio: .8, max: 340, draw: p => p.fn(hf, 'c1') + p.line(2, 2, 3, 'c3') + p.dot(2, 2) + p.dot(4, 8) }), num: { a: 3, pre: '平均坡度 =' }, wrong: [[6, '往上六格沒錯，還要除以往右兩格。'], [4, '四是右邊那個點的位置。要看兩個點差了多少。']], why: '往右兩格，往上六格，六除以二等於三。', hint: ['左邊的點在右二上二，右邊的點在右四上八。'] },
    { t: '黑點固定在 $1$。把紅點拖過來，越靠近越好，看看平均坡度會靠近哪個數。', why: '紅點越靠近，平均坡度就越靠近一。', hint: ['一直往左拖，拖到黑點旁邊。'],
      toy: (h, api) => two(h, api, { a: 1, b: 3.5, fix: 1, st: .05, sol: [1, 1.05], ok: (a, b) => Math.abs(b - a) < .11, nope: () => api.tip('再靠近一點，看看數字怎麼變。') }) },
    { t: '兩個點的距離一直變小，平均坡度依序是這樣。你猜最後會靠近多少？', pic: '<span class="eq">$2$　$1.5$　$1.1$　$1.01$　$1.001$</span>', num: { a: 1, pre: '靠近' }, wrong: [[0, '數字越來越小，可是每次都比一大一點點，不會跑到零。']], why: '這就是微積分最重要的一招：越靠越近，看它要去哪裡。', hint: ['小數點後面的零越來越多，多出來的部分快要不見了。'] }
  ],
  gen(lv) {
    const F = [['\\frac{x^2}{2}', x => x * x / 2], ['x^2', x => x * x], ['x^2+1', x => x * x + 1], ['x^2+x', x => x * x + x]];
    if (lv <= 2) { const v = R(2, lv === 1 ? 9 : 15) * 10, h = R(2, lv === 1 ? 3 : 5); return { t: `一輛車 $${h}$ 小時開了 $${v * h}$ 公里，平均每小時開幾公里？`, num: { a: v, pre: '每小時', u: '公里' }, hint: ['用公里數除以小時數。'], why: `$${v * h}÷${h}=${v}$`, ck: [`${v * h}/${h}`, v] }; }
    const [s, f] = F[lv === 3 ? 1 : R(1, 3)], a = R(0, 3), b = a + (lv === 5 ? R(2, 4) : R(1, 2)), m = (f(b) - f(a)) / (b - a);
    return { t: `一條彎彎的路，走到 $x$ 的時候高度是 $${s}$。從 $x=${a}$ 到 $x=${b}$，平均坡度是多少？`, num: { a: m, pre: '平均坡度 =' }, wrong: [[f(b) - f(a), '這是上升了多少，還要除以往右走了多少。']], hint: [`先算兩邊的高度：$x=${a}$ 時是 $${f(a)}$，$x=${b}$ 時是 $${f(b)}$。`, `上升 $${f(b) - f(a)}$，往右 $${b - a}$。`], why: `$\\frac{${f(b)}-${f(a)}}{${b}-${a}}=${m}$`, ck: [`(${f(b)}-${f(a)})/(${b}-${a})`, m] };
  }
});

/* ---------- 放大鏡 ---------- */
const zoomer = (h, api, o) => {
  let k = 0; const N = o.n || 8, X = o.at, Y = o.f(X); const r = read(h); const rng = () => { const s = 2 ** k; return { x: [X - 2 / s, X + 2 / s], y: [Y - 1.6 / s, Y + 1.6 / s], sx: 1 / s * .5, sy: 1 / s * .4 }; };
  const g = new Plot(h, Object.assign(rng(), { bare: 1, ratio: .74, max: 340, draw: p => (k >= N && o.line ? p.line(X, Y, slope(o.f, X), 'c6') : '') + p.fn(o.f, 'c1', undefined, undefined, 200) + p.dot(X, Y, 'd1', 8) }));
  const s = slider(h, '放大', 0, N, .25, 0, v => { k = v; g.set(rng()); r(`放大 <span class="v">${num(2 ** k, 0)}</span> 倍`); if (k >= N) api.done(); }); r('放大 <span class="v">1</span> 倍');
  return { solve: () => s.set(N), destroy: () => g.destroy() };
};
const wavy = x => .55 * x * x - .12 * x * x * x + .5;
fill('zoom', {
  take: '彎彎的線，放大到夠大，看起來就是直的。那條直線的坡度，就是<b>那一點的坡度</b>。車子的時速表，看的就是這一個時刻的快慢。',
  pages: [
    { t: '這條線彎彎的。拉動放大鏡，對準紅點一直放大，看看會變成什麼樣子。', why: '變成直線了！就像地球是圓的，可是站在地上看，地看起來是平的。', hint: ['把「放大」拉到最右邊。'], toy: (h, api) => zoomer(h, api, { f: x => 1.6 * Math.sin(x * 1.3) + 2, at: .9, line: 1 }) },
    { t: '這次換一個尖尖的角。對準尖角放大，會變直嗎？', why: '不管放大幾倍，都還是尖的。左邊和右邊的坡度不一樣，所以尖角這一點，沒有一個確定的坡度。', hint: ['把「放大」拉到最右邊。'], toy: (h, api) => zoomer(h, api, { f: x => 2 - Math.abs(x - 2) * .9, at: 2 }) },
    { t: '這是放大一百倍以後的樣子，已經看不出彎了。這一點的坡度是多少？', pic: pic({ x: [1.98, 2.02], y: [2.99, 3.05], sx: .01, sy: .01, fx: v => v.toFixed(2), fy: v => v.toFixed(2), l: 48, r: 24, ly: .02, draw: p => p.line(2, 3.02, 2, 'c1') + p.dot(2, 3.02, 'd1') + p.dot(2.01, 3.04, 'd1') }), num: { a: 2, pre: '坡度 =' }, wrong: [[.02, '這是往上的量，還要除以往右的零點零一。'], [.5, '除反了，往上的要放在上面。']], why: '往右零點零一，往上零點零二，相除就是二。格子變小了，算法一樣。', hint: ['兩個紅點，往右一小格，往上兩小格。'] },
    { t: '開車的時候，時速表上的數字，說的是哪一種快慢？', pick: [['現在這個時刻有多快', true], ['從出門到現在的平均', false, '等紅燈的時候，時速表會變成零。平均會是零嗎？'], ['一共開了多遠', false, '那是里程表，不是時速表。']], why: '時速表看的是「這一瞬間」的快慢，就是距離圖上那一點的坡度。', hint: ['停下來等紅燈，時速表的指針在哪裡？'] },
    { t: '高度是 $\\frac{x^2}{2}$ 的路，走到 $x=2$ 的時候坡度是多少？看看點靠近時，平均坡度怎麼變。', pic: '<table class="tb"><tr><th>往右走一點點</th><th>平均坡度</th></tr><tr><td>$1$</td><td>$2.5$</td></tr><tr><td>$0.1$</td><td>$2.05$</td></tr><tr><td>$0.01$</td><td>$2.005$</td></tr></table>', num: { a: 2, pre: '這一點的坡度 =' }, wrong: [[2.005, '很接近了！再靠近下去，會變成哪個整數？'], [2.5, '這是走了一大步的平均。要看越走越小步的時候。']], why: '步伐越小，越靠近二。所以在這一點，坡度就是二。', hint: ['後面多出來的部分，越來越小了。'] }
  ],
  gen(lv) {
    const a = R(1, lv < 2 ? 6 : 9), T = lv < 3 ? ['x^2', 2 * a, h => 2 * a + h] : lv < 5 ? [`${2}x^2`, 4 * a, h => 4 * a + 2 * h] : ['x^3', 3 * a * a, h => 3 * a * a + 3 * a * h + h * h], H = lv % 2 ? [1, .1, .01] : [.1, .01, .001];
    return { t: `高度是 $${T[0]}$ 的路，從 $x=${a}$ 往右走一點點，平均坡度像這樣。$x=${a}$ 這一點的坡度是多少？`, pic: `<table class="tb"><tr><th>往右走</th><th>平均坡度</th></tr>${H.map(h => `<tr><td>$${h}$</td><td>$${num(T[2](h), 6)}$</td></tr>`).join('')}</table>`, num: { a: T[1], pre: '坡度 =' }, hint: ['看看平均坡度越來越靠近哪個整數。'], why: `走得越小步，越靠近 $${T[1]}$。`, ck: ['lim', T[0], a, T[1]] };
  }
});

/* ---------- 坡度的影子 ---------- */
const hillf = x => 3 + 2 * Math.sin(Math.PI * x / 4), hilld = x => Math.PI / 2 * Math.cos(Math.PI * x / 4);
const rider = (h, api, o) => {
  let x = o.x0; const seen = new Set(), found = new Set(); const r = read(h), K = v => Math.round(v * 10);
  const mv = v => { v = clamp(snap(v, .1), 0, 8); const a = K(x), b = K(v); for (let i = Math.min(a, b); i <= Math.max(a, b); i++) seen.add(i); x = v; show(); };
  const g = new Plot(h, { x: [0, 8], y: [0, 6.6], sx: 1, sy: 1, ly: 2, ratio: .52, max: 260, label: '拖車子', drag(a, b, ph) { if (api.ok) return; mv(a); if (ph === 'up') test(); g2 && g2.draw(); }, key(d) { if (!api.ok) { mv(x + d * .2); test(); g2 && g2.draw(); } }, draw: p => p.fn(hillf, 'c1') + p.line(x, hillf(x), hilld(x), 'c5') + [...found].map(v => p.dot(v, hillf(v), 'd5', 8)).join('') + p.cart(x, hillf(x), hilld(x)) });
  let g2 = null; if (o.shadow) g2 = new Plot(h, { x: [0, 8], y: [-2, 2], sx: 1, sy: 1, ratio: .44, max: 210, yl: '坡度', cls: 'sh2', draw: p => { let s = ''; seen.forEach(i => { s += p.dot(i / 10, hilld(i / 10), 'd1 sm', 4); }); return s + p.dot(x, hilld(x), 'd1', 9); } });
  const show = () => { const m = hilld(x); r(`這裡的坡度 <span class="v">${num(Math.abs(m) < .005 ? 0 : m, 1)}</span>`); }, test = () => o.test && o.test({ x, seen, found, api, g }); show();
  return { solve() { o.sol(v => { mv(v); g.draw(); g2 && g2.draw(); test(); }); g.draw(); g2 && g2.draw(); }, destroy() { g.destroy(); g2 && g2.destroy(); } };
};
const M6 = { x: [0, 6], y: [-3.4, 3.4] }, up6 = { x: [0, 6], y: [0, 6] };
fill('shade', {
  take: '把每一點的坡度畫下來，會得到一張新的圖，我們叫它坡度的影子，課本叫<b>導函數</b>。從原來的圖找出坡度，這件事就叫<b>微分</b>。恭喜你，已經懂微分在做什麼了！',
  pages: [
    { t: '拖著車子從頭走到尾。下面會把每一個地方的坡度點出來，看看會變成什麼圖。', why: '坡度自己也變成一條線了。這條新的線，就是坡度的影子。', hint: ['把車子從最左邊慢慢拖到最右邊，每個地方都要經過。'],
      toy: (h, api) => rider(h, api, { x0: 0, shadow: 1, sol: go => { go(0); go(8); }, test: ({ seen, api }) => { if (seen.size >= 78) api.done(); else api.tip('還有地方沒走過，下面的點還沒連起來。'); } }) },
    { t: '坡度剛好是零的地方，車子會平平的。這條路上有兩個，把車子拖過去停好。', why: '一個在山頂，一個在谷底。最高和最低的地方，坡度都是零。這個祕密以後很好用！', hint: ['山頂和谷底，車子會是平的。', '試試右二的地方，還有右六的地方。'],
      toy: (h, api) => rider(h, api, { x0: 4, sol: go => { go(2); go(6); }, test: ({ x, found, api, g }) => { const z = [2, 6].find(v => Math.abs(v - x) < .16); if (z == null) return api.tip('這裡還有一點斜，再移動一下。'); found.add(z); g.draw(); if (found.size > 1) api.done(); else { S.ok(); api.tip(`找到${z === 2 ? '山頂' : '谷底'}了！還有一個。`); } } }) },
    { t: '原來的路往下走的時候，坡度的影子會在哪裡？', pic: h => { const a = new Plot(h, { x: [0, 8], y: [0, 6], ratio: .4, max: 190, sx: 1, sy: 2, draw: p => p.fn(hillf, 'c6', 2, 6) + p.fn(hillf, 'c1') }); return a; }, pick: [['在零的下面', true], ['在零的上面', false, '往下走的坡，坡度是正的還是負的？'], ['剛好在零', false, '剛好是零的地方只有山頂和谷底。']], why: '往下走，坡度是負的，所以影子在零的下面。', hint: ['往下滑的坡，坡度是負的。'] },
    { t: '這座山的坡度影子是哪一張？灰色的線是零。', pic: pic({ x: [0, 6], y: [0, 6], ratio: .5, max: 220, sx: 1, sy: 1, ly: 2, draw: p => p.fn(x => 5 - (x - 3) ** 2 / 2, 'c1') }), cols: 3, pick: [[mini([[0, 3], [6, -3]], Object.assign({ c: 'c2' }, M6)), true], [mini(x => 2.6 - (x - 3) ** 2 * .6, Object.assign({ c: 'c2' }, M6)), false, '這是山本身的樣子。影子畫的是「有多陡」，不是「有多高」。'], [mini([[0, -3], [6, 3]], Object.assign({ c: 'c2' }, M6)), false, '一開始是往上爬，坡度應該是正的。']], why: '一開始很陡往上，坡度是正的；到山頂變成零；後來往下，變成負的。', hint: ['左邊是往上爬，坡度是正的；右邊往下，坡度是負的。'] },
    { t: '倒過來想：坡度的影子是一條平平的線，在零的上面。原來的路長什麼樣子？', pic: pic({ x: [0, 6], y: [-1, 3], ratio: .36, max: 170, sx: 1, sy: 1, yl: '坡度', draw: p => p.seg(0, 1, 6, 1, 'c2') }), cols: 3, pick: [[mini([[0, 1], [6, 5.5]], up6), true], [mini([[0, 3], [6, 3]], up6), false, '這條路是平的，坡度會是零。'], [mini(x => .5 + x * x / 7, up6), false, '這條路越來越陡，坡度會一直變大，影子就不會是平的。']], why: '每個地方都一樣陡，而且往上，所以是一條直直的上坡。', hint: ['坡度一直都是一樣的數，代表每個地方一樣陡。'] }
  ]
});
}
