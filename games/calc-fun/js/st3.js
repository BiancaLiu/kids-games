/* 【st3.js】第三站：換成符號。函數、次方、極限、無窮等比級數；只放學微積分夠用的份量 */
{
const { $, S, clamp, snap, num, R, pick, nz, mix, gcd, kit, Plot, fill, m } = CF, { goal, read, btns, slider, mini, pic, el } = kit;
const par = v => v < 0 ? `(${v})` : v;
/* 數字機器的圖：進去的數、機器名字、出來的數 */
const mach = (list, a) => { const n = list.length, W = 92 + n * 118; return `<svg class="mach" viewBox="0 0 ${W} 110" aria-hidden="true"><path d="M6 78H${W - 6}" stroke="#1f2a44" stroke-width="5" stroke-linecap="round"/>${Array.from({ length: Math.floor((W - 20) / 26) }, (_, i) => `<circle cx="${20 + i * 26}" cy="88" r="6" fill="#8ba0ab"/>`).join('')}${list.map((t, i) => `<g transform="translate(${50 + i * 118} 0)"><path d="M10 26H86Q94 26 94 34V76H2V34Q2 26 10 26Z" fill="${i % 2 ? '#0f8ea0' : '#e2452f'}"/><path d="M34 26L26 8H70L62 26Z" fill="#ffc72e"/><rect x="12" y="38" width="72" height="28" rx="7" fill="#fff"/><text x="48" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2a44">${t}</text></g>`).join('')}${a.map((v, i) => v === '' || v == null ? '' : `<g transform="translate(${i ? 40 + i * 118 : 26} 60)"><circle r="17" fill="#fff" stroke="#1f2a44" stroke-width="3"/><text y="6" text-anchor="middle" font-size="${String(v).length > 2 ? 13 : 17}" font-weight="700" fill="#1f2a44">${num(v)}</text></g>`).join('')}</svg>`; };

fill('machine', {
  take: '函數就像一台數字機器：丟一個數進去，照著規則，出來一個數。寫成 $f(x)$，$x$ 是丟進去的數。兩台機器接起來，就叫合成函數。',
  pages: [
    { t: '這台機器有一個祕密規則。丟幾個數進去，看看會跑出什麼。至少丟三個數。', why: '仔細看表格，先想想規則是什麼，下一頁要你寫出來。', hint: ['點下面的數字，把它丟進機器。'],
      toy(h, api) { const d = el(h, 'pan'), T = el(h, ''), got = {}; const draw = v => { d.innerHTML = mach(['？'], v == null ? [] : [v, 2 * v + 1]); const K = Object.keys(got).sort((a, b) => a - b); T.innerHTML = K.length ? `<table class="tb"><tr><th>丟進去</th>${K.map(k => `<td>${k}</td>`).join('')}</tr><tr><th>跑出來</th>${K.map(k => `<td>${got[k]}</td>`).join('')}</tr></table>` : ''; }; draw(); const go = v => { got[v] = 2 * v + 1; draw(v); if (Object.keys(got).length > 2) api.done(); }; btns(h, [0, 1, 2, 3, 4].map(String), go); return { solve() { [1, 2, 3].forEach(go); } }; } },
    { t: '丟 $x$ 進去，會跑出什麼？把規則寫成 $x$ 的式子。', pic: '<table class="tb"><tr><th>丟進去</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>跑出來</th><td>1</td><td>3</td><td>5</td><td>7</td></tr></table>', expr: { pre: 'f(x)=', a: '2x+1', wrong: [['x+1', '丟一進去是二，可是機器跑出來三喔。'], ['2x', '丟零進去會跑出一，再看看少了什麼。'], ['x+2', '丟零進去會是二，可是機器跑出來一。']] }, why: '先變成兩倍，再加一。這台機器叫做 $f$，寫成 $f(x)=2x+1$。', hint: ['丟進去的數每次多一，跑出來的數每次多多少？', '每次多二，所以有兩倍的 $x$。再看丟零進去是多少。'] },
    { t: '這台機器的規則是 $f(x)=x^2-1$。丟 $3$ 進去，$f(3)$ 是多少？', num: { a: 8, pre: '$f(3)=$' }, wrong: [[5, '三的平方是三乘以三，不是三乘以二。'], [9, '平方對了，還要減一。'], [4, '先算平方，再減一。順序不能倒過來。']], why: '把 $x$ 換成三，三的平方是九，再減一就是八。', hint: ['看到 $x$，就換成三。'] },
    { t: '負數也可以丟進去。$f(x)=x^2$，丟 $-2$ 進去，$f(-2)$ 是多少？', num: { a: 4, pre: '$f(-2)=$' }, wrong: [[-4, '負二乘以負二，負負得正喔。']], why: '負二乘以負二等於四。', hint: ['平方就是自己乘以自己。'] },
    { t: '兩台機器接在一起，丟 $2$ 進去。把機器排好順序，讓最後跑出 $25$。', why: '先加三變成五，再平方就是二十五。順序換掉，答案就不一樣。', hint: ['試試看先加三，再平方。'],
      toy(h, api) { let sw = 0; const A = [['平方', x => x * x], ['加 3', x => x + 3]], d = el(h, 'pan'); const L = () => sw ? [A[1], A[0]] : A, draw = () => { const [a, b] = L(), y = a[1](2); d.innerHTML = mach([a[0], b[0]], [2, y, b[1](y)]); }; draw(); const go = () => { if (api.ok) return; sw = 1 - sw; draw(); if (sw) api.done(); }; btns(h, ['交換順序'], go); return { solve: go }; } },
    { t: '$f(x)=2x$，$g(x)=x+1$。先丟進 $f$，再把結果丟進 $g$，寫成 $g(f(x))$。那麼 $g(f(3))$ 是多少？', num: { a: 7, pre: '$g(f(3))=$' }, wrong: [[8, '這是先丟進 $g$ 才會得到的。從括號最裡面的開始做。'], [6, '這是 $f(3)$，還要再丟進 $g$。']], why: '三先變成六，六再加一，就是七。', hint: ['從最裡面開始：先算 $f(3)$。', '$f(3)$ 是六，再丟進 $g$。'] }
  ],
  gen(lv) {
    const mk = () => { const a = nz(-4, 5), b = R(-6, 6); return CF.poly([b, a]); }, F = lv === 1 ? mk() : lv === 2 ? CF.poly([R(-5, 5), 0, 1]) : CF.poly([R(-5, 5), nz(-4, 4), pick([1, 1, 2])]), at = lv < 3 ? R(0, 5) : R(-3, 4);
    if (lv < 4) { const v = CF.comp(F)(at); return { t: `$f(x)=${F}$，$f(${at})$ 是多少？`, num: { a: v, pre: `$f(${at})=$` }, hint: [`把每一個 $x$ 都換成 $${at}$。`, '先算次方，再乘，最後加減。'], why: `$${F.replace(/x/g, `(${at})`).replace(/(\d)\(/g, '$1*(')}=${v}$`, ck: ['at', F, at, v] }; }
    const a = nz(-3, 4), b = R(-4, 4), g = lv === 4 ? 'x^2' : CF.poly([R(-3, 3), 0, 1]), f = CF.poly([b, a]), u = a * at + b, v = CF.comp(g)(u);
    return { t: `$f(x)=${f}$，$g(x)=${g}$，$g(f(${at}))$ 是多少？`, num: { a: v, pre: `$g(f(${at}))=$` }, wrong: [[a * CF.comp(g)(at) + b, '順序反了。括號最裡面的 $f$ 要先做。']], hint: ['從括號最裡面開始，先算 $f$。', `$f(${at})=${u}$，再丟進 $g$。`], why: `$f(${at})=${u}$，$g(${u})=${v}$`, ck: ['at', g, u, v] };
  }
});

fill('power', {
  take: '同一個數相乘，次方就相加。負的次方是「一分之」，二分之一次方就是根號。把它們都寫成 $x$ 的幾次方，後面做微分就會很輕鬆。',
  pages: [
    { t: '次方越大，線就彎得越厲害。拉動 $n$，找到剛好經過黃點的那一條。', why: '二的三次方是八，所以是 $n=3$。', hint: ['黃點在右二、上八的地方。二自己乘幾次會變成八？'],
      toy(h, api) { let n = 1; const r = read(h), show = () => r(`$y=x^{${n}}$`); const g = new Plot(h, { x: [0, 3], y: [0, 10], sx: 1, sy: 2, ratio: .74, draw: p => [1, 2, 3, 4, 5].map(k => p.fn(x => x ** k, 'c5')).join('') + p.fn(x => x ** n, 'c2') + p.dot(2, 8, 'd5', 10) }); show(); const s = slider(h, '$n$', 1, 5, 1, n, v => { n = v; S.tick(); show(); g.draw(); }, v => { if (v === 3) api.done(); else api.tip(v < 3 ? '線還在黃點下面，次方再大一點。' : '跑到黃點上面了，次方小一點。'); }); return { solve() { s.set(3); api.done(); }, destroy: () => g.destroy() }; } },
    { t: '$x^2$ 是兩個 $x$ 相乘，$x^3$ 是三個 $x$ 相乘。全部乘在一起，是幾次方？', fill: { tpl: 'x^2*x^3=x^{□}', a: [5], msg: [''] }, why: '兩個加三個，一共五個 $x$ 相乘。相乘的時候，次方用加的。', hint: ['數數看，一共有幾個 $x$ 在相乘？'] },
    { t: '每往下一行，次方少一，數字就除以二。接下去會是多少？', pic: '<table class="tb"><tr><td>$2^3$</td><td>$8$</td></tr><tr><td>$2^2$</td><td>$4$</td></tr><tr><td>$2^1$</td><td>$2$</td></tr></table>', fill: { tpl: '2^0=□, 2^{-1}=□', a: [1, .5], msg: ['二再除以二，是多少？', '一再除以二，是多少？可以寫成分數或小數。'] }, why: '任何不是零的數，零次方都是一。負一次方，就是一分之自己。', hint: ['二除以二是一。', '一除以二是二分之一。'] },
    { t: '照這個規則，把 $\\frac{1}{x^2}$ 寫成 $x$ 的幾次方。', fill: { tpl: '\\frac{1}{x^2}=x^{□}', a: [-2] }, why: '在分母的次方，搬上來就變成負的。', hint: ['負的次方，就是「一分之」。'] },
    { t: '兩個根號 $x$ 相乘，剛好等於 $x$。那麼根號 $x$ 是 $x$ 的幾次方？', pic: '<span class="eq">$\\sqrt{x}*\\sqrt{x}=x^1$</span>', fill: { tpl: '\\sqrt{x}=x^{□}', a: [.5] }, why: '相乘的時候次方相加，兩個二分之一加起來就是一。', hint: ['同一個次方加兩次，要等於一。'] },
    { t: '合起來試試看。$x$ 乘以根號 $x$，是 $x$ 的幾次方？', fill: { tpl: 'x*\\sqrt{x}=x^{□}', a: [1.5] }, why: '一加二分之一，等於二分之三次方。', hint: ['$x$ 是一次方，根號 $x$ 是二分之一次方。'] }
  ],
  gen(lv) {
    const a = R(1, 5), b = R(1, 5); let T;
    if (lv === 1) T = [`x^${a}*x^${b}`, a + b, ['相乘的時候，次方用加的。'], `$${a}+${b}=${a + b}$`]; else if (lv === 2) { const c = R(2, 4); T = R(0, 1) ? [`(x^${a})^${c}`, a * c, [`$x^${a}$ 自己乘 $${c}$ 次，一共有幾個 $x$？`], `$${a}×${c}=${a * c}$`] : [`\\frac{x^${a + b}}{x^${b}}`, a, ['相除的時候，次方用減的。'], `$${a + b}-${b}=${a}$`]; }
    else if (lv === 3) T = R(0, 1) ? [`\\frac{1}{x^${a}}`, -a, ['在分母的次方，搬上來要加負號。'], '「一分之」就是負的次方。'] : [`\\frac{x^${a}}{x^${a + b}}`, -b, ['相除的時候，次方用減的，可能會變成負的。'], `$${a}-${a + b}=-${b}$`];
    else if (lv === 4) T = R(0, 1) ? ['\\frac{1}{\\sqrt{x}}', -.5, ['根號是二分之一次方，在分母要加負號。'], '根號是二分之一次方，搬上來變成負的。'] : [`x^${a}*\\sqrt{x}`, a + .5, ['根號是二分之一次方，相乘就把次方加起來。'], `$${a}+0.5=${a + .5}$`]; else T = R(0, 1) ? [`\\frac{x^${a}}{\\sqrt{x}}`, a - .5, ['根號是二分之一次方，相除就用減的。'], `$${a}-0.5=${a - .5}$`] : [`\\frac{\\sqrt{x}}{x^${a}}`, .5 - a, ['根號是二分之一次方，相除就用減的。'], `$0.5-${a}=${.5 - a}$`];
    return { t: '寫成 $x$ 的幾次方？可以用分數或小數。', fill: { tpl: `${T[0]}=x^{□}`, a: [T[1]] }, hint: T[2], why: T[3], ck: ['at', T[0], 2, 2 ** T[1]] };
  }
});

const hole = x => (x * x - 1) / (x - 1);
fill('near', {
  take: '極限問的是：越走越近，會靠近哪裡？就算那一點本身算不出來，只要左邊和右邊都靠近同一個數，極限就是那個數。',
  pages: [
    { t: '這台機器丟 $1$ 進去會壞掉，因為分母變成零，不能除。可是可以丟很靠近一的數！從左邊和右邊，都把點拖到離一很近的地方。', pic: '<span class="eq">$f(x)=\\frac{x^2-1}{x-1}$</span>', why: '兩邊都越來越靠近二。圖上的空心圓圈，就是壞掉的那一點。', hint: ['先從左邊拖到零點九五，再從右邊拖到一點零五。'],
      toy(h, api) { let x = 0; const ok = { l: 0, r: 0 }; const r = read(h), show = () => r(Math.abs(x - 1) < .001 ? '$x=1$，算不出來！' : `$x=${num(x)}$　$f(x)=$ <span class="v">${num(hole(x), 2)}</span>`); const set = v => { x = clamp(snap(v, .05), 0, 2.500); show(); }, test = () => { const d = x - 1; if (Math.abs(d) < .001) return api.tip('剛好踩到一就壞掉了，往旁邊挪一點點。'); if (d < 0 && d > -.11) ok.l = 1; if (d > 0 && d < .11) ok.r = 1; if (ok.l && ok.r) api.done(); else if (ok.l || ok.r) api.tip(`${ok.l ? '左' : '右'}邊完成了！換從${ok.l ? '右' : '左'}邊靠近。`); else api.tip('再靠近一一點。'); };
        const g = new Plot(h, { x: [0, 2.500], y: [0, 4], sx: .5, sy: 1, ratio: .62, label: '左右拖', drag(a, b, ph) { if (api.ok) return; set(a); if (ph === 'up') test(); }, key(a) { if (!api.ok) { set(x + a * .05); test(); } }, draw: p => p.seg(0, 1, 2.500, 3.500, 'c1') + p.dot(1, 2, 'd4', 7) + (Math.abs(x - 1) < .001 ? p.txt(1, 2, '這裡壞掉了', 'r', 0, -18) : p.dot(x, hole(x), 'd1', 12)) }); show();
        return { solve() { set(.95); test(); set(1.05); test(); g.draw(); }, destroy: () => g.destroy() }; } },
    { t: '$x$ 越來越靠近 $1$，$f(x)$ 靠近的那個數，就叫做極限。寫成這樣，答案是多少？', num: { a: 2, pre: '$\\lim_{x→1}\\frac{x^2-1}{x-1}=$' }, why: '雖然一這個點本身算不出來，但是我們知道它要去哪裡。', hint: ['零點九五的時候是一點九五，一點零五的時候是二點零五。'] },
    { t: '不用圖，也可以算。先把上面拆開，再把一樣的約掉。$x$ 靠近 $3$ 的時候，會靠近多少？', pic: '<span class="eq">$\\frac{x^2-9}{x-3}=\\frac{(x-3)(x+3)}{x-3}=x+3$</span>', num: { a: 6, pre: '$\\lim_{x→3}\\frac{x^2-9}{x-3}=$' }, wrong: [[0, '上面和下面都是零，不代表答案是零。先約掉再算。'], [3, '三是 $x$ 靠近的數。答案要看 $x+3$ 靠近多少。']], why: '約掉以後剩下 $x+3$，$x$ 靠近三，就靠近六。', hint: ['約掉以後，就可以把三放進 $x+3$ 了。'] },
    { t: '這條路在 $2$ 的地方斷開了。$x$ 靠近 $2$ 的時候，極限是多少？', pic: pic({ x: [0, 4], y: [0, 5], sx: 1, sy: 1, draw: p => p.seg(0, 0, 2, 1, 'c1') + p.seg(2, 3, 4, 4, 'c1') + p.dot(2, 1, 'd4', 7) + p.dot(2, 3, 'd3', 7) }), pick: [['沒有極限', true], ['$1$', false, '從左邊走過去會靠近一，可是從右邊走過去呢？'], ['$3$', false, '從右邊走過去會靠近三，可是從左邊走過去呢？'], ['$2$，取中間', false, '沒有哪一邊是靠近二的，不能取中間。']], why: '左邊靠近一，右邊靠近三，兩邊講不一樣，所以沒有極限。', hint: ['分別從左邊和右邊走過去看看。'] },
    { t: '黑線抖來抖去，可是一直被兩條灰線夾在中間。$x$ 靠近 $0$ 的時候，黑線會靠近多少？', pic: pic({ x: [-1, 1], y: [-1, 1], sx: .5, sy: .5, lx: 1, ly: 1, ratio: .66, draw: p => p.fn(x => x * x, 'c7') + p.fn(x => -x * x, 'c7') + p.fn(x => x ? x * x * Math.sin(9 / x) : 0, 'c1 th', -1, 1, 900) }), num: { a: 0, pre: '靠近' }, why: '兩條灰線都靠近零，黑線被夾在中間，只能跟著靠近零。這招叫做<b>夾擠定理</b>。', hint: ['兩條灰線在中間碰在一起，碰在哪個高度？'] }
  ],
  gen(lv) {
    const a = nz(-4, 5), b = nz(-5, 5);
    if (lv === 1) { const f = CF.poly([b, R(1, 3), R(0, 1)]), v = CF.comp(f)(a); return { t: '這台機器沒有壞掉，直接把數字放進去就好。極限是多少？', num: { a: v, pre: `$\\lim_{x→${a}}(${f})=$` }, hint: [`把 $x$ 換成 $${a}$。`], why: '沒有斷掉、也沒有壞掉的地方，直接代進去就是答案。', ck: ['limx', f, a, v] }; }
    if (lv < 4) { const c = lv === 2 ? -a : (b === -a ? b + 1 || 2 : b), top = CF.poly([-a * c, c - a, 1]), v = a + c; return { t: '直接放進去會變成零分之零。先把上面拆開，再約掉。極限是多少？', num: { a: v, pre: `$\\lim_{x→${a}}\\frac{${top}}{${CF.poly([-a, 1])}}=$` }, wrong: v ? [[0, '零分之零不等於零。先約掉再算。']] : [], hint: [`上面可以拆成 $(${CF.poly([-a, 1])})(${CF.poly([c, 1])})$。`, `約掉以後剩下 $${CF.poly([c, 1])}$，再把 $${a}$ 放進去。`], why: `約掉以後是 $${CF.poly([c, 1])}$，靠近 $${v}$。`, ck: ['limx', `(${top})/(${CF.poly([-a, 1])})`, a, v] }; }
    const p = nz(-6, 9), q = pick([1, 2, 3, 4, 5]), k = p * q, d = lv === 5 ? 2 : 1, top = d === 1 ? CF.poly([b, k]) : CF.poly([b, a, k]), bot = d === 1 ? CF.poly([R(1, 9), q]) : CF.poly([R(1, 9), 0, q]);
    return { t: '$x$ 一直變大，大到沒有盡頭。這個分數會靠近多少？', num: { a: p, pre: `$\\lim_{x→∞}\\frac{${top}}{${bot}}=$` }, hint: ['$x$ 超級大的時候，只有次方最高的那一項重要，其他的都小到可以不管。', `看最高次方前面的數：$${k}$ 除以 $${q}$。`], why: `最高次方前面的數相除，$\\frac{${k}}{${q}}=${p}$。`, ck: ['limx', `(${top})/(${bot})`, 'oo', p] };
  }
});

fill('forever', {
  take: '一直加、加不完，總和卻可能停在一個數附近，因為後面加的越來越小。每次都乘以同一個小於一的數，總和就是：第一個數，除以「一減掉那個倍數」。',
  pages: [
    { t: '一塊巧克力，先吃掉一半，再吃剩下的一半，再吃剩下的一半。按「再吃一口」，至少吃六口，看看一共吃了多少。', why: '吃掉的越來越接近一整塊，可是永遠不會超過。', hint: ['一直按「再吃一口」。'],
      toy(h, api) { let n = 0; const r = read(h), d = el(h, 'plot'); const draw = () => { const w = Math.min(300, (d.clientWidth || 340) - 24); let x = 0, y = 0, W = w, H = w * .8, s = `<rect width="${w}" height="${w * .8}" rx="6" fill="#7a4a2b"/>`; const C = ['#ffd9b8', '#ffc9a0']; for (let i = 0; i < n; i++) { if (i % 2) { s += `<rect x="${x}" y="${y}" width="${W}" height="${H / 2}" fill="${C[1]}" stroke="#fff" stroke-width="2"/>`; if (i < 5) s += `<text class="lb" x="${x + W / 2}" y="${y + H / 4 + 6}" text-anchor="middle">1/${2 ** (i + 1)}</text>`; y += H / 2; H /= 2; } else { s += `<rect x="${x}" y="${y}" width="${W / 2}" height="${H}" fill="${C[0]}" stroke="#fff" stroke-width="2"/>`; if (i < 5) s += `<text class="lb" x="${x + W / 4}" y="${y + H / 2 + 5}" text-anchor="middle">1/${2 ** (i + 1)}</text>`; x += W / 2; W /= 2; } } d.innerHTML = `<svg width="${w}" height="${w * .8}" style="margin:6px auto" aria-hidden="true">${s}</svg>`; r(n ? `吃了 $${n}$ 口，一共 <span class="v">${num(1 - .5 ** n, 4)}</span> 塊` : '還沒開始吃'); }; draw(); const go = () => { if (n > 11) return; n++; draw(); if (n >= 6) api.done(); }; btns(h, ['再吃一口'], go); return { solve() { while (n < 6) go(); } }; } },
    { t: '如果一直吃下去，永遠不停，總和會靠近多少？', pic: '<span class="eq">$\\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8}+\\frac{1}{16}+…$</span>', num: { a: 1, pre: '總和 =' }, why: '就是一整塊巧克力。加不完的數，總和可以是一個普通的數。', hint: ['吃掉的部分，最後會填滿整塊巧克力。'] },
    { t: '這次每一個數都是前一個的三分之一。有個小技巧：把總和叫做 $S$，後面那一串，剛好是 $S$ 的三分之一。$S$ 是多少？', pic: '<span class="eq">$S=1+\\frac{1}{3}+\\frac{1}{9}+…=1+\\frac{S}{3}$</span>', num: { a: 1.5, pre: '$S=$' }, wrong: [[3, '再檢查一次：三分之二個 $S$ 等於一。']], why: '三分之二個 $S$ 等於一，所以 $S$ 是二分之三，也就是一點五。', hint: ['把右邊的三分之一個 $S$ 搬到左邊，左邊剩下三分之二個 $S$。', '一除以三分之二，等於多少？'] },
    { t: '下面哪一個一直加下去，會變成無限大？', pick: [['$1+1+1+1+…$', true], ['$1+\\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8}+…$', false, '每次都變成一半，總和會靠近二。'], ['$1+\\frac{1}{10}+\\frac{1}{100}+…$', false, '這個總和是一點一一一一，不會超過二。']], why: '每次都加一，沒有變小，就會一直長大。每次乘的倍數要比一小，才停得住。', hint: ['看看後面加的數有沒有越來越小。'] },
    { t: '$0.9999…$ 後面有無限多個九。它等於多少？', pic: '<span class="eq">$\\frac{9}{10}+\\frac{9}{100}+\\frac{9}{1000}+…$</span>', num: { a: 1, pre: '$0.9999…=$' }, wrong: [[.9, '後面還有好多好多九要加上去。'], [.9999, '九有無限多個，沒有停下來喔。']], why: '第一個數是零點九，每次乘以零點一。零點九除以零點九，剛好等於一。它不是「差一點點」，就是一！', hint: ['第一個數是零點九，每次乘以零點一。', '用零點九，除以「一減零點一」。'] }
  ],
  gen(lv) {
    const Q = lv < 3 ? [[1, 2], [1, 3], [1, 4]] : lv < 4 ? [[2, 3], [1, 5], [3, 4], [2, 5]] : [[2, 3], [3, 4], [-1, 2], [-1, 3], [-1, 4], [3, 5]], [p, q] = pick(Q), k = R(1, lv === 1 ? 3 : 6), a = k * (q - p), S = k * q, t = (i => { const n = a * p ** i, d = q ** i, g = gcd(n, d); return [n / g, d / g]; }), T = i => { const [n, d] = t(i), b = Math.abs(n); return (n < 0 ? '-' : i ? '+' : '') + (d === 1 ? b : `\\frac{${b}}{${d}}`); };
    return { t: '一直加下去，總和是多少？', pic: `<span class="eq">$${[0, 1, 2].map(T).join('')}${p < 0 ? '-' : '+'}…$</span>`, num: { a: S, pre: '總和 =' }, hint: ['先找出每次乘以多少，再用第一個數，除以「一減掉那個倍數」。', `每次乘以 $${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}$，第一個數是 $${a}$。`], why: `$\\frac{${a}}{1-${p < 0 ? '(' : ''}${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}${p < 0 ? ')' : ''}}=${S}$`, ck: ['sum', `${a}*(${p}/${q})^x`, 0, S] };
  }
});
}
