/* 【st2.js】第二站：看見累積。流量圖底下的面積＝一共多少水；最後發現變化和累積剛好相反 */
{
const { $, S, clamp, snap, num, R, pick, nz, mix, kit, Plot, fill } = CF, { goal, read, btns, slider, mini, pic, el } = kit;
const par = v => v < 0 ? `(${v})` : v;
/* 水桶：v 公升，最多 max */
const tank = (h, max, o = {}) => { const d = el(h, 'tank'); return v => { const k = clamp(v / max, 0, 1), H = 92, y = 98 - k * H; d.innerHTML = `<svg width="150" height="112" viewBox="0 0 150 112" aria-hidden="true"><path d="M24 4H126L118 106H32Z" fill="#fff" stroke="#1f2a44" stroke-width="3.500" stroke-linejoin="round"/>${k > 0 ? `<path d="M${(25.600 + (y - 4) * .078).toFixed(1)} ${y.toFixed(1)}Q50 ${y - 5} 75 ${y}T${(124.400 - (y - 4) * .078).toFixed(1)} ${y.toFixed(1)}L116.500 104H33.500Z" fill="#35b4c6"/>` : ''}<path d="M24 14H8V34H20" fill="none" stroke="#1f2a44" stroke-width="3.500" stroke-linejoin="round" opacity="0"/></svg><b>${num(v, 2)} 公升</b>`; }; };
const FT = { sx: 1, sy: 1, xl: '時間（分）', yl: '每分鐘流進幾公升' };
/* 長條圖：每分鐘流量 */
const bars = (p, v, at = -1) => v.map((q, i) => p.rect(i, i + 1, 0, q, q < 0 ? 'a4' : 'a3') + (i === at ? p.rect(i, i + 1, 0, q, 'a5') : '')).join('');

fill('tap', {
  take: '把「每分鐘流多少」畫成圖，下面圍起來的<b>面積</b>，就是一共流了多少水。流量乘以時間，剛好就是長方形的長乘以寬。',
  pages: [
    { t: '水龍頭每分鐘流一樣多的水。拖右上角的點：往上，水開大一點；往右，開久一點。讓水桶剛好裝到十二公升。', why: '數數看，藍綠色的格子剛好有十二格。一格就是一公升！', hint: ['每分鐘的公升數，乘以幾分鐘，要等於十二。', '試試每分鐘三公升，開四分鐘。'],
      toy(h, api) { let x = 2, y = 2; const T = tank(h, 24); const g = new Plot(h, Object.assign({ x: [0, 8], y: [0, 6], ratio: .66, label: '拖右上角的點', drag(a, b, ph) { if (api.ok) return; const nx = clamp(Math.round(a), 1, 8), ny = clamp(Math.round(b), 1, 6); if (nx !== x || ny !== y) S.tick(); x = nx; y = ny; T(x * y); if (ph === 'up') test(); }, key(a, b) { if (api.ok) return; x = clamp(x + a, 1, 8); y = clamp(y + b, 1, 6); T(x * y); test(); },
        draw: p => { let s = ''; for (let i = 0; i < x; i++) for (let j = 0; j < y; j++) s += p.rect(i, i + 1, j, j + 1, 'a3'); return s + p.seg(0, y, x, y, 'c4') + p.dot(x, y, 'd2', 13); } }, FT)); T(x * y); const test = () => { if (x * y === 12) api.done(); };
        return { solve() { x = 4; y = 3; T(12); g.draw(); test(); }, destroy: () => g.destroy() }; } },
    { t: '水龍頭每分鐘流五公升，開了六分鐘。一共流了幾公升？', pic: pic(Object.assign({ x: [0, 8], y: [0, 6], draw: p => p.rect(0, 6, 0, 5, 'a2') + p.seg(0, 5, 6, 5, 'c4') }, FT)), num: { a: 30, pre: '一共', u: '公升' }, wrong: [[11, '這是加起來了。每一分鐘都有五公升，要用乘的。']], why: '五乘以六等於三十，就是長方形的面積。', hint: ['看圖上的長方形，寬是六，高是五。'] },
    { t: '先開小水，再開大水。五分鐘以後，一共流了幾公升？', pic: pic(Object.assign({ x: [0, 6], y: [0, 5], draw: p => p.rect(0, 3, 0, 2, 'a2') + p.rect(3, 5, 0, 4, 'a2') + p.poly([[0, 2], [3, 2], [3, 4], [5, 4]], 'c4') }, FT)), num: { a: 14, pre: '一共', u: '公升' }, wrong: [[20, '不是一直都開大水喔，前三分鐘每分鐘只有兩公升。'], [10, '前面三分鐘的水算了嗎？兩塊都要算進去。'], [6, '這只有第一塊，還有後面兩分鐘的水。']], why: '前面三分鐘有六公升，後面兩分鐘有八公升，加起來十四公升。', hint: ['分成兩個長方形來算。', '第一塊是三乘以二，第二塊是二乘以四。'] },
    { t: '換成車子。這張圖畫的是車子的速度，底下的面積會是什麼？', pic: pic({ x: [0, 4], y: [0, 80], sx: 1, sy: 20, xl: '時間（小時）', yl: '速度（每小時幾公里）', draw: p => p.rect(0, 2, 0, 60, 'a2') + p.seg(0, 60, 2, 60, 'c4') }), pick: [['一共開了多遠', true], ['車子最快開多快', false, '最快有多快，看的是高度，不是面積。'], ['開車花了多少時間', false, '時間看的是往右的寬度，不是面積。']], why: '每小時六十公里，乘以兩小時，就是一百二十公里。速度圖下面的面積，就是走過的路。', hint: ['面積是高乘以寬，也就是速度乘以時間。'] },
    { t: '小滑騎腳踏車，前兩秒每秒騎四公尺，後面三秒每秒騎六公尺。他一共騎了幾公尺？', pic: pic({ x: [0, 6], y: [0, 8], sx: 1, sy: 2, xl: '時間（秒）', yl: '速度（每秒幾公尺）', draw: p => p.rect(0, 2, 0, 4, 'a2') + p.rect(2, 5, 0, 6, 'a2') + p.poly([[0, 4], [2, 4], [2, 6], [5, 6]], 'c4') }), num: { a: 26, pre: '一共', u: '公尺' }, wrong: [[30, '前兩秒比較慢喔，要分開算。'], [50, '兩個速度不能直接加起來，再乘以全部的時間。']], why: '四乘以二是八，六乘以三是十八，一共二十六公尺。', hint: ['分成兩塊長方形，再加起來。'] }
  ],
  gen(lv) {
    const n = lv === 1 ? 1 : lv < 4 ? 2 : 3, W = Array.from({ length: n }, () => R(1, lv > 2 ? 4 : 3)), H = []; while (H.length < n) { const v = R(1, lv > 3 ? 9 : 6); if (v !== H[H.length - 1]) H.push(v); } const t = W.reduce((a, b) => a + b, 0), a = W.reduce((s, w, i) => s + w * H[i], 0); let x = 0; const seg = W.map((w, i) => { const r = [x, x + w, H[i]]; x += w; return r; }), car = lv > 2 && R(0, 1);
    return { t: car ? `看速度圖，$${t}$ 秒一共走了幾公尺？` : `看流量圖，$${t}$ 分鐘一共流了幾公升？`, pic: pic({ x: [0, Math.max(6, t)], y: [0, lv > 3 ? 10 : 7], sx: 1, sy: 1, ly: lv > 3 ? 2 : 1, xl: car ? '時間（秒）' : '時間（分）', yl: car ? '速度（每秒幾公尺）' : '每分鐘流進幾公升', draw: p => seg.map(s => p.rect(s[0], s[1], 0, s[2], 'a2')).join('') + p.poly(seg.flatMap(s => [[s[0], s[2]], [s[1], s[2]]]), 'c4') }), num: { a, pre: '一共', u: car ? '公尺' : '公升' }, hint: n > 1 ? ['一塊一塊長方形分開算，再加起來。', `第一塊是 $${W[0]}×${H[0]}=${W[0] * H[0]}$。`] : ['面積就是寬乘以高。'], why: `$${W.map((w, i) => `${w}×${H[i]}`).join('+')}=${a}$`, ck: [W.map((w, i) => `${w}*${H[i]}`).join('+'), a] };
  }
});

fill('flow', {
  take: '流進來是正的，漏出去是負的。要算最後剩多少，零以上的面積用加的，零以下的面積用減的。',
  pages: [
    { t: '水有時候流進來，有時候漏出去。上下拖每一條，決定每分鐘的水量。讓最後剛好剩四公升，而且至少有一分鐘在漏水。', why: '流進來的面積，減掉漏出去的面積，就是剩下的水。', hint: ['先讓前幾分鐘多流一點進來，再讓後面漏掉一些。', '試試前兩分鐘都拉到三，後兩分鐘都拉到負一。'],
      toy(h, api) { let v = [1, 1, 1, 1], at = 0; const T = tank(h, 12), tot = () => v.reduce((a, b) => a + b, 0), low = () => { let s = 0; return v.some(q => (s += q) < 0); };
        const g = new Plot(h, Object.assign({}, FT, { x: [0, 4], y: [-4, 4], ratio: .66, yl: '每分鐘的水量（公升）', label: '上下拖每一條', drag(a, b, ph) { if (api.ok) return; if (ph === 'down') at = clamp(Math.floor(a), 0, 3); const q = clamp(Math.round(b), -4, 4); if (q !== v[at]) { S.tick(); v[at] = q; } T(Math.max(0, tot())); if (ph === 'up') test(); }, key(a, b) { if (api.ok) return; if (a) at = clamp(at + a, 0, 3); v[at] = clamp(v[at] + b, -4, 4); T(Math.max(0, tot())); test(); }, draw: p => bars(p, v, api.ok ? -1 : at) + v.map((q, i) => p.txt(i + .5, q, (q > 0 ? '+' : '') + num(q), 't', 0, q < 0 ? 18 : -7)).join('') }));
        const test = () => { if (low()) return api.tip('水桶空了就沒有水可以漏。前面要先流進來多一點。'); if (tot() !== 4) return api.clear(); if (v.every(q => q >= 0)) return api.tip('剛好四公升了！不過還要有一分鐘是漏水的，把其中一條拉到零的下面。'); api.done(); }; T(tot());
        return { solve() { v = [3, 3, -1, -1]; at = -1; T(4); g.draw(); api.done(); }, destroy: () => g.destroy() }; } },
    { t: '一開始水桶是空的。四分鐘以後，水桶裡有幾公升？', pic: pic(Object.assign({}, FT, { x: [0, 4], y: [-5, 5], yl: '每分鐘的水量（公升）', draw: p => bars(p, [4, 3, -5, 2]) })), num: { a: 4, pre: '剩下', u: '公升' }, wrong: [[14, '零以下的那一塊是漏掉的，要用減的。'], [9, '這是流進來的。漏掉的五公升減掉了嗎？']], why: '四加三，減五，再加二，剩下四公升。', hint: ['第三分鐘的長條在零的下面，表示漏掉五公升。'] },
    { t: '看這張流量圖。水桶裡的水在什麼時候最多？', pic: pic(Object.assign({}, FT, { x: [0, 6], y: [-3, 4], yl: '每分鐘的水量（公升）', draw: p => p.area(x => 3 - x, 0, 3, 'a2') + p.area(x => 3 - x, 3, 5.5, 'a4') + p.seg(0, 3, 5.5, -2.5, 'c4') + p.dot(3, 0, 'd2', 7) })), pick: [['第三分鐘', true], ['一開始，水流最大的時候', false, '水流最大的時候，桶子裡才剛開始有水呢。'], ['最後，第五分半', false, '第三分鐘以後變成負的，水正在漏掉。']], why: '三分鐘以前一直流進來，三分鐘以後開始漏掉，所以第三分鐘最多。', hint: ['只要是正的，水就還在變多。'] },
    { t: '水龍頭慢慢轉大，從零開始，四分鐘後變成每分鐘六公升。這四分鐘一共流了幾公升？', pic: pic(Object.assign({}, FT, { x: [0, 5], y: [0, 7], draw: p => p.area(x => 1.5 * x, 0, 4, 'a2') + p.seg(0, 0, 4, 6, 'c4') })), num: { a: 12, pre: '一共', u: '公升' }, wrong: [[24, '這是整個長方形。水龍頭是慢慢轉大的，所以是三角形，只有一半。']], why: '三角形的面積是底乘以高除以二，四乘以六除以二，等於十二。', hint: ['底下的形狀是三角形。', '底是四，高是六，三角形是長方形的一半。'] },
    { t: '這是流量圖：先流進來，再關掉，最後漏出去。水桶裡的水量，會是哪一張圖？', pic: pic(Object.assign({}, FT, { x: [0, 6], y: [-3, 3], ratio: .42, max: 200, yl: '流量', draw: p => p.rect(0, 2, 0, 2, 'a3') + p.rect(4, 6, 0, -1, 'a4') + p.poly([[0, 2], [2, 2]], 'c4') + p.poly([[2, 0], [4, 0]], 'c4') + p.poly([[4, -1], [6, -1]], 'c4') })), cols: 3, pick: [[mini([[0, 0], [2, 4], [4, 4], [6, 2]], { c: 'c4' }), true], [mini([[0, 4], [2, 4], [2, 2], [4, 2], [4, .6], [6, .6]], { c: 'c4' }), false, '這張很像流量圖的樣子。水量是慢慢累積的，不會一下子跳下去。'], [mini([[0, 0], [2, 4], [4, 0], [6, 0]], { c: 'c4' }), false, '中間是關掉，水不會變少，會停在一樣的高度。']], why: '流進來就往上，關掉就平平的，漏水就往下。', hint: ['流量是零的時候，水量不會變。'] }
  ],
  gen(lv) {
    const O = (x, y, f) => pic({ x, y, sx: 1, sy: 1, ly: y[1] - y[0] > 9 ? 2 : 1, xl: '時間（分）', yl: '每分鐘的水量（公升）', draw: f });
    if (lv < 4) { const n = lv + 2, v = []; let s = 0; for (let i = 0; i < n; i++) { let q; do q = i === 0 ? R(3, 5) : nz(-4, 5); while (s + q < 0 || (i === 1 && q > 0)); v.push(q); s += q; } return { t: '水桶一開始是空的。看圖，最後剩下幾公升？', pic: O([0, n], [-5, 6], p => bars(p, v)), num: { a: s, pre: '剩下', u: '公升' }, wrong: [[v.reduce((a, b) => a + Math.abs(b), 0), '零以下的是漏掉的，要用減的。']], hint: ['零以上的用加的，零以下的用減的。'], why: `$${v.map((q, i) => (q < 0 ? '-' : i ? '+' : '') + Math.abs(q)).join('')}=${s}$`, ck: [v.map(par).join('+'), s] }; }
    const b = 2 * R(1, 3), h = R(2, 6), c = 2 * R(1, 2), k = lv === 5 ? R(1, 4) : 0, a = b * h / 2, d = c * k / 2; if (a - d < 0) return CF.LESSONS.find(l => l.id === 'flow').gen(lv);
    return { t: k ? '水先流進來，後來漏出去。看圖，最後剩下幾公升？' : `水慢慢變小，$${b}$ 分鐘後停了。一共流了幾公升？`, pic: O([0, b + (k ? c : 1)], [k ? -5 : 0, 7], p => p.area(x => h - h * x / b, 0, b, 'a2') + p.seg(0, h, b, 0, 'c4') + (k ? p.area(x => -k * (x - b) / c, b, b + c, 'a4') + p.seg(b, 0, b + c, -k, 'c4') : '')), num: { a: a - d, pre: k ? '剩下' : '一共', u: '公升' }, wrong: [[2 * a, '三角形是長方形的一半，記得除以二。'], [a + d, '零以下的那塊是漏掉的，要用減的。']], hint: ['三角形的面積是底乘以高除以二。', `上面那塊是 $${b}×${h}÷2=${a}$。`], why: k ? `$${a}-${d}=${a - d}$` : `$${b}×${h}÷2=${a}$`, ck: [`${b}*${h}/2-${c}*${k}/2`, a - d] };
  }
});

const cf = x => 3 * x * x / 8, NS = [1, 2, 4, 8, 16, 24, 40, 60, 80];
const strips = (p, n, f, a, b, hi) => { let s = ''; const w = (b - a) / n; for (let i = 0; i < n; i++) s += p.rect(a + i * w, a + (i + 1) * w, 0, f(a + (hi ? i + 1 : i) * w), n > 30 ? 'a6' : 'a6 ed'); return s; }, sum = (n, f, a, b, hi) => { let s = 0; const w = (b - a) / n; for (let i = 0; i < n; i++) s += w * f(a + (hi ? i + 1 : i) * w); return s; };
fill('slice', {
  take: '彎彎的形狀，切成很多細長條，每一條都當成長方形，再全部加起來。切得越細，就越接近真正的面積。這個「切細再加起來」的做法，就叫<b>積分</b>。',
  pages: [
    { t: '這條線是彎的，底下的面積怎麼算？切成長方形來估！拉動「切幾條」，讓空隙越來越小。真正的面積是八。', why: '切成八十條，就只差一點點了。', hint: ['切越多條，空白的地方就越少。', '拉到最右邊看看。'],
      toy(h, api) { let k = 1; const r = read(h), g = new Plot(h, { x: [0, 4], y: [0, 6.500], sx: 1, sy: 1, ratio: .7, draw: p => p.area(cf, 0, 4, 'a7') + strips(p, NS[k], cf, 0, 4) + p.fn(cf, 'c4') }); const show = () => r(`$${NS[k]}$ 條加起來 <span class="v">${num(sum(NS[k], cf, 0, 4), 2)}</span>`); show(); const s = slider(h, '切幾條', 0, 8, 1, k, v => { k = v; S.tick(); show(); g.draw(); if (8 - sum(NS[k], cf, 0, 4) < .21) api.done(); }); return { solve: () => s.set(8), destroy: () => g.destroy() }; } },
    { t: '有兩種切法。矮的那種少算了一點，高的那種多算了一點。真正的面積被夾在中間。把它們夾到相差不到零點五。', why: '兩邊越夾越緊，中間只剩下一個數：八。', hint: ['切越多條，兩邊就越接近。'],
      toy(h, api) { let k = 2; const r = read(h), g = new Plot(h, { x: [0, 4], y: [0, 6.500], sx: 1, sy: 1, ratio: .7, draw: p => strips(p, NS[k], cf, 0, 4, 1).replace(/a6/g, 'a7') + strips(p, NS[k], cf, 0, 4) + p.fn(cf, 'c4') }); const lo = () => sum(NS[k], cf, 0, 4), hi = () => sum(NS[k], cf, 0, 4, 1), show = () => r(`矮的 <span class="v">${num(lo(), 2)}</span>　高的 <span class="v">${num(hi(), 2)}</span>　相差 ${num(hi() - lo(), 2)}`); show(); const s = slider(h, '切幾條', 0, 8, 1, k, v => { k = v; S.tick(); show(); g.draw(); if (hi() - lo() < .5) api.done(); }); return { solve: () => s.set(8), destroy: () => g.destroy() }; } },
    { t: '條數越來越多，每一條越來越細。全部加起來會怎麼樣？', pick: [['越來越靠近一個固定的數', true], ['變成無限大，因為有好多條', false, '條數變多了，可是每一條也變得好細好小。'], ['變成零，因為每條都好細', false, '每一條都很小沒錯，可是條數變得非常多。']], why: '一邊變多、一邊變細，兩個剛好打平，靠近的那個數就是面積。', hint: ['想想剛剛切到八十條的時候，數字變成多少？'] },
    { t: '自己算一次。每一條寬都是 $1$，高度寫在上面。這四條加起來是多少？', pic: pic({ x: [0, 4], y: [0, 14], sx: 1, sy: 2, ratio: .62, draw: p => [1, 3, 6, 10].map((q, i) => p.rect(i, i + 1, 0, q, 'a3') + p.txt(i + .5, q, q, 't', 0, -6)).join('') }), num: { a: 20, pre: '加起來 =' }, why: '一加三加六加十，等於二十。寬是一，所以高度直接加起來就好。', hint: ['每一條的面積是寬一乘以高。'] },
    { t: '圓形也可以切！把圓切成一圈一圈的，剪開、拉直，排在一起。拉動「展開」看看會變成什麼形狀。', why: '變成三角形了！底是最外圈的長度 $2πr$，高是半徑 $r$，面積是一半，剛好是 $πr^2$。圓面積的公式就是這樣來的。', hint: ['把「展開」拉到最右邊。'],
      toy(h, api) { let t = 0; const N = 14, d = el(h, 'plot'); const draw = () => {
        const w = d.clientWidth || 340, r = Math.min(64, (w - 44) / 2 / Math.PI), bw = r / N, H = r * 3 + 92, cx = w / 2, cy = r + 10, x0 = (w - 2 * Math.PI * r) / 2, base = H - 34; let s = '';
        for (let i = 0; i < N; i++) { const q = (i + .5) * bw, L = 2 * Math.PI * q, a = clamp(t * 1.7 - (N - 1 - i) / N * .7, 0, 1), c = i % 2 ? '#0f8ea0' : '#5cc7d4', th = (1 - a) * Math.PI, mx = cx + (x0 + L / 2 - cx) * a, yb = cy + q + (base - r + q - cy - q) * a; let P = [];
          if (th < .02) P = [[mx - L / 2, yb], [mx + L / 2, yb]]; else for (let j = 0; j <= 40; j++) { const u = -th + 2 * th * j / 40, rr = L / 2 / th; P.push([mx + rr * Math.sin(u), yb - rr * (1 - Math.cos(u))]); }
          s += `<path d="M${P.map(z => z[0].toFixed(1) + ' ' + z[1].toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="${(bw + .5).toFixed(2)}"/>`; }
        if (t >= .99) s += `<text class="lb" x="${w / 2}" y="${H - 9}" text-anchor="middle">最外圈的長度 2πr</text><text class="lb" x="${x0 + 4}" y="${base - r - 14}">高是半徑 r</text><path d="M${x0 - 7} ${base}V${base - r}" stroke="#1f2a44" stroke-width="2"/>`;
        d.innerHTML = `<svg width="${w}" height="${H}" aria-hidden="true">${s}</svg>`; }; draw(); const s = slider(h, '展開', 0, 1, .01, 0, v => { t = v; draw(); if (v >= .99) api.done(); }); return { solve: () => s.set(1) }; } }
  ],
  gen(lv) {
    const F = [['x^2', x => x * x], ['x^2+1', x => x * x + 1], ['2x', x => 2 * x], ['3x', x => 3 * x], ['x^2+x', x => x * x + x], ['x+1', x => x + 1], ['2x+1', x => 2 * x + 1]], [s, f] = F[lv < 2 ? pick([2, 3, 5, 6]) : lv < 3 ? pick([2, 3, 0, 5]) : pick([0, 1, 4])], w = lv > 3 ? .5 : 1, n = lv < 2 ? R(3, 4) : 4, a = lv === 5 ? 1 : 0, hi = lv > 1 && R(0, 1), X = Array.from({ length: n }, (_, i) => a + (i + (hi ? 1 : 0)) * w), v = w * X.reduce((t, x) => t + f(x), 0), b = a + n * w, top = f(b);
    return { t: `高度是 $${s}$。從 $x=${a}$ 到 $x=${b}$ 切成 $${n}$ 條，每條的高看${hi ? '右' : '左'}邊。加起來是多少？`, pic: pic({ x: [a, b], y: [0, top * 1.08], sx: w, sy: top > 12 ? 4 : 2, ratio: .6, draw: p => strips(p, n, f, a, b, hi) + p.fn(f, 'c4') }), num: { a: v, pre: '加起來 =' }, hint: [`每一條寬 $${w}$，高度是把${hi ? '右' : '左'}邊的 $x$ 放進 $${s}$。`, `高度分別是 $${X.map(x => num(f(x), 4)).join('$、$')}$。`], why: `$${w}×(${X.map(x => num(f(x), 4)).join('+')})=${num(v, 4)}$`, ck: [X.map(x => `${w}*(${s.replace(/x/g, `(${x})`)})`).join('+'), v] };
  }
});

const ff = x => 1.5 + 1.5 * Math.sin(Math.PI * x / 4), FA = x => 1.5 * x + 6 / Math.PI * (1 - Math.cos(Math.PI * x / 4));
fill('pair', {
  take: '流量加起來，變成水量；水量的坡度，又變回流量。先累積、再看坡度，就回到原來的樣子。變化和累積剛好相反，這就是<b>微積分基本定理</b>，微積分最重要的發現。',
  pages: [
    { t: '上面是流量，下面是水桶裡一共有多少水。從左邊拖到右邊，看面積變成下面的線。', why: '上面塗滿的面積有多大，下面的線就有多高。', hint: ['從最左邊一直拖到最右邊。'],
      toy(h, api) { let x = 0; const seen = { m: 0 }, go = v => { x = clamp(snap(v, .1), 0, 8); seen.m = Math.max(seen.m, Math.min(x, seen.m + 3)); }; const r = read(h), show = () => r(`塗滿的面積 <span class="v">${num(FA(x), 1)}</span> 公升`);
        const g = new Plot(h, Object.assign({}, FT, { x: [0, 8], y: [0, 3.500], ratio: .46, max: 220, xl: '', yl: '流量', label: '拖時間', drag(a, b, ph) { if (api.ok) return; go(a); show(); g2.draw(); if (ph === 'up') test(); }, key(a) { if (api.ok) return; go(x + a * .4); show(); g2.draw(); test(); }, draw: p => p.area(ff, 0, x, 'a2') + p.fn(ff, 'c4') + p.seg(x, 0, x, ff(x), 'c4') + p.dot(x, ff(x), 'd2', 11) })), g2 = new Plot(h, { x: [0, 8], y: [0, 14], sx: 1, sy: 2, ly: 4, ratio: .5, max: 230, yl: '一共有多少水', draw: p => p.fn(FA, 'c4', 0, Math.max(.01, seen.m)) + p.dot(x, FA(x), 'd2', 9) }); show(); const test = () => { if (seen.m > 7.900) api.done(); else api.tip('再往右拖，走到最後。'); };
        return { solve() { seen.m = 8; x = 8; show(); g.draw(); g2.draw(); test(); }, destroy() { g.destroy(); g2.destroy(); } }; } },
    { t: '水桶裡的水，在什麼時候升得最快？', pic: pic(Object.assign({}, FT, { x: [0, 8], y: [0, 3.500], ratio: .46, max: 220, yl: '流量', draw: p => p.fn(ff, 'c4') + [2, 6, 8].map((v, i) => p.dot(v, ff(v), 'd2', 7) + p.txt(v, ff(v), '甲乙丙'[i], '', i === 2 ? -12 : 0, -13)).join('') })), pick: [['甲，流量最大的時候', true], ['乙，流量最小的時候', false, '流量是零，水就不會再上升了。'], ['丙，水最多的時候', false, '水最多，不代表升得最快。升得快不快，要看流量。']], why: '流量就是水量變化的快慢。流量最大，水就升得最快。', hint: ['流量說的是「每分鐘多多少」。'] },
    { t: '第三分鐘的時候，流量是每分鐘四公升。再過短短的零點一分鐘，大約會多幾公升？', num: { a: .4, pre: '大約多', u: '公升' }, wrong: [[4, '四公升是過一整分鐘的量。現在只過了零點一分鐘。'], [40, '時間這麼短，不會多那麼多。要用乘的。']], why: '四乘以零點一等於零點四，就是多了一條細細的長方形。', hint: ['多出來的那一條，高是四，寬是零點一。'] },
    { t: '剛剛那個時候，水量的圖往右走零點一，往上走零點四。水量圖的坡度是多少？', num: { a: 4, pre: '坡度 =' }, wrong: [[.4, '零點四是往上的量，還要除以往右的零點一。'], [.04, '要用除的，不是乘的。']], why: '零點四除以零點一等於四，剛好就是流量！水量圖的坡度，就是流量。', hint: ['坡度是往上除以往右。'] },
    { t: '「看坡度」和「算面積」，是什麼關係？', pick: [['剛好相反，一個會把另一個變回來', true], ['完全沒有關係', false, '想想剛剛：流量加起來是水量，水量的坡度又是什麼？'], ['是同一件事', false, '一個是看有多陡，一個是量有多大，做的事不一樣。']], why: '就像穿鞋和脫鞋，做了一個，再做另一個，就回到原來。以後想算面積，只要把微分倒過來做就好。', hint: ['流量經過累積變成水量，水量看坡度又變回流量。'] }
  ]
});
}
