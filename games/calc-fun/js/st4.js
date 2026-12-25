/* 【st4.js】第四站（上）：微分。從正方形長大找出公式，到多項式、切線、極值、彎曲方向 */
{
const { $, S, clamp, snap, num, R, pick, nz, mix, slope, poly, ev, kit, Plot, fill, comp } = CF, { goal, read, btns, slider, mini, pic, el } = kit;
const dp = c => c.slice(1).map((a, i) => a * (i + 1)); // 多項式的微分
const paren = v => v < 0 ? `(${v})` : v;
const nice = s => s.replace(/\^\{(\d+)\}/g, '^$1');
CF.dp = dp;

/* 長方形長大：a×b 變成 (a+da)×(b+db) */
CF.growBox = (h, a, b, da, db, o = {}) => { const d = el(h, 'plot'); return (k) => { const w = d.clientWidth || 340, H = 252, s = Math.min((w - 130) / (a + da), (H - 62) / (b + db)), x = 58, y = H - 34, A = a * s, B = b * s, p = da * k * s, q = db * k * s; d.innerHTML = `<svg width="${w}" height="${H}" aria-hidden="true"><rect x="${x}" y="${y - B}" width="${A}" height="${B}" fill="#d9e4ea"/><rect x="${x + A}" y="${y - B}" width="${p}" height="${B}" fill="#ff8a6e"/><rect x="${x}" y="${y - B - q}" width="${A}" height="${q}" fill="#ff8a6e"/><rect x="${x + A}" y="${y - B - q}" width="${p}" height="${q}" fill="#ffc72e"/><path d="M${x} ${y}h${A + p}v${-B - q}h${-A - p}Z" fill="none" stroke="#1f2a44" stroke-width="2"/><text class="lb" x="${x + A / 2}" y="${y - B / 2 + 5}" text-anchor="middle">${o.mid || ''}</text><text class="lb" x="${x + A / 2}" y="${y + 22}" text-anchor="middle">${o.a}</text><text class="lb" x="${x - 9}" y="${y - B / 2 + 5}" text-anchor="end">${o.b}</text>${p > 6 ? `<text class="lb r" x="${x + A + p / 2}" y="${y + 22}" text-anchor="middle">${o.da}</text>` : ''}${o.right ? `<text class="lb r" x="${x + A + p + 8}" y="${y - B / 2 + 5}">${o.right}</text>` : ''}${o.top ? `<text class="lb r" x="${x + A / 2}" y="${y - B - q - 9}" text-anchor="middle">${o.top}</text>` : ''}</svg>`; }; };

fill('grow', {
  take: '讓 $x$ 多一點點 $h$，看看結果多了多少，再除以 $h$，最後讓 $h$ 靠近零，就得到坡度的公式。寫成 $f\'(x)$，念作 f prime x。$x^2$ 微分以後，就是 $2x$。',
  pages: [
    { t: '正方形的邊長是 $3$，每一邊都多長一點點 $h$。橘紅色和黃色，就是多出來的面積。讓 $h$ 越來越小，看看多出來的面積除以 $h$，會靠近多少。', why: '越來越靠近六，剛好是三的兩倍。因為長出了兩條，每一條的長度都是三。', hint: ['把 $h$ 拉到最小。'],
      toy(h, api) { const H = [1, .5, .2, .1, .05, .01]; let k = 0; const r = read(h), dr = CF.growBox(h, 3, 3, 1, 1, { a: '3', b: '3', da: 'h', mid: '原來的 9' }); const show = () => { const q = H[k]; r(`$h=${q}$　多出來 $${num(6 * q + q * q, 4)}$<br>除以 $h$ 是 <span class="v">${num(6 + q, 2)}</span>`); dr(q); }; show(); const s = slider(h, '$h$ 變小', 0, 5, 1, 0, v => { k = v; S.tick(); show(); if (k === 5) api.done(); }); return { solve: () => s.set(5) }; } },
    { t: '多出來的有三塊：兩條長長的，還有角落一小塊正方形。$h$ 變得很小的時候，哪一塊會先小到可以不管？', pick: [['角落那一小塊', true], ['兩條長長的', false, '長條的長度還是三，只有變窄。角落那塊是兩個方向都在縮小。'], ['三塊一樣快', false, '$h$ 是零點零一的時候，長條是零點零三，角落只有零點零零零一。']], why: '角落是 $h$ 乘以 $h$，兩個很小的數相乘，會變得超級小。', hint: ['$h$ 是零點零一的時候，算算看各是多少。'] },
    { t: '現在不管邊長是多少，都叫它 $x$。把 $(x+h)^2$ 乘開，中間會有幾個 $xh$？', fill: { tpl: '(x+h)^2=x^2+□xh+h^2', a: [2] }, why: '就是那兩條長長的，每一條都是 $x$ 乘以 $h$。', hint: ['看剛剛的圖，長長的有幾條？'] },
    { t: '多出來的除以 $h$，會得到 $2x+h$。讓 $h$ 靠近零，剩下什麼？把答案寫成 $x$ 的式子。', pic: '<span class="eq">$\\lim_{h→0}\\frac{(x+h)^2-x^2}{h}=\\lim_{h→0}(2x+h)$</span>', expr: { pre: "(x^2)'=", a: '2x', wrong: [['x^2', '這是原來的函數。要找的是 $h$ 不見以後剩下的。'], ['2', '還有一個 $x$ 喔。']] }, why: '這就是你的第一個微分公式！$x^2$ 在每一點的坡度，都是那一點的兩倍。', hint: ['$h$ 變成零以後，$2x+h$ 只剩下 $2x$。'] },
    { t: '有了公式，就不用再一步一步逼近了。$f(x)=x^2$ 在 $x=5$ 的坡度是多少？', num: { a: 10, pre: "$f'(5)=$" }, wrong: [[25, '這是高度 $5^2$。坡度要用 $2x$。']], why: '二乘以五等於十。一秒就算出來了！', hint: ['把五放進 $2x$。'] },
    { t: '換成立方體。每一邊多長一點點，會多出三片，每一片的面積都是 $x^2$。那麼 $x^3$ 的微分是什麼？', pic: h => { const d = el(h, 'plot'), iso = (x, y, z) => [170 + (x - y) * .87, 150 + (x + y) * .5 - z], P = (L, c) => `<path d="M${L.map(q => iso(...q).map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="${c}" stroke="#1f2a44" stroke-width="1.500" stroke-linejoin="round"/>`, a = 74, g = 15, t = 10; d.innerHTML = `<svg viewBox="0 0 340 236" width="100%" aria-hidden="true">${P([[a, 0, 0], [a, a, 0], [a, a, a], [a, 0, a]], '#c5d4dc')}${P([[0, a, 0], [a, a, 0], [a, a, a], [0, a, a]], '#dce7ec')}${P([[0, 0, a], [a, 0, a], [a, a, a], [0, a, a]], '#eef4f6')}<g transform="translate(0 -${g + 4})">${P([[a, 0, a], [a, a, a], [a, a, a + t], [a, 0, a + t]], '#d2573d')}${P([[0, a, a], [a, a, a], [a, a, a + t], [0, a, a + t]], '#e96f53')}${P([[0, 0, a + t], [a, 0, a + t], [a, a, a + t], [0, a, a + t]], '#ff8a6e')}</g><g transform="translate(${g} ${g * .6})">${P([[a, 0, 0], [a + t, 0, 0], [a + t, a, 0], [a, a, 0]], '#d2573d')}${P([[a, 0, a], [a + t, 0, a], [a + t, a, a], [a, a, a]], '#ff8a6e')}${P([[a, a, 0], [a + t, a, 0], [a + t, a, a], [a, a, a]], '#e96f53')}${P([[a + t, 0, 0], [a + t, a, 0], [a + t, a, a], [a + t, 0, a]], '#d2573d')}</g><g transform="translate(-${g} ${g * .6})">${P([[0, a, a], [a, a, a], [a, a + t, a], [0, a + t, a]], '#ff8a6e')}${P([[a, a, 0], [a, a + t, 0], [a, a + t, a], [a, a, a]], '#d2573d')}${P([[0, a + t, 0], [a, a + t, 0], [a, a + t, a], [0, a + t, a]], '#e96f53')}</g></svg>`; }, expr: { pre: "(x^3)'=", a: '3x^2', wrong: [['x^2', '這是一片的面積。一共長出幾片？'], ['3x', '每一片的面積是 $x^2$，不是 $x$。']] }, why: '三片，每片 $x^2$，所以是 $3x^2$。公式都藏在圖形裡！', hint: ['上面一片、左邊一片、右邊一片，一共三片。'] }
  ],
  gen(lv) {
    const a = R(1, lv < 3 ? 6 : 9) * (lv > 2 && R(0, 1) ? -1 : 1), T = lv < 3 ? ['x^2', 2 * a, '2x'] : lv === 3 ? ['x^3', 3 * a * a, '3x^2'] : (k => lv === 4 ? [`x^2+${k}`, 2 * a, '2x'] : [`x^2+${k}x`, 2 * a + k, `2x+${k}`])(R(2, 7));
    if (lv === 2 || lv > 3) return { t: `$f(x)=${T[0]}$，把差算出來再除以 $h$，會得到 $${lv === 5 ? T[2] + '+h' : '2x+h'}$。讓 $h$ 靠近零，$x=${a}$ 的坡度是多少？`, num: { a: T[1], pre: `$f'(${a})=$` }, hint: ['先讓 $h$ 變成零，再把 $x$ 放進去。', `$f'(x)=${T[2]}$`], why: `$f'(x)=${T[2]}$，放進 $${a}$ 得到 $${T[1]}$。`, ck: ['dat', T[0], a, T[1]] };
    return { t: `$f(x)=${T[0]}$ 在 $x=${a}$ 的坡度是多少？`, num: { a: T[1], pre: `$f'(${a})=$` }, wrong: [[comp(T[0])(a), '這是高度。坡度要先微分，再把數字放進去。']], hint: [`$${T[0]}$ 微分以後是 $${T[2]}$。`], why: `把 $${a}$ 放進 $${T[2]}$，得到 $${T[1]}$。`, ck: ['dat', T[0], a, T[1]] };
  }
});

const pf = (n, a = 1) => [a * n, n - 1];
fill('rule', {
  take: '次方掉下來放前面，次方再減一：$x^n$ 微分以後是 $nx^{n-1}$。負的次方、二分之一次方，也都可以用。',
  pages: [
    { t: '看看左邊和右邊，發現什麼規則了嗎？把最後一行填完。', pic: '<table class="tb"><tr><th>原來</th><th>微分以後</th></tr><tr><td>$x^2$</td><td>$2x$</td></tr><tr><td>$x^3$</td><td>$3x^2$</td></tr><tr><td>$x^4$</td><td>？</td></tr></table>', fill: { tpl: "(x^4)'=□x^{□}", a: [4, 3], msg: ['前面的數，是從哪裡掉下來的？', '次方比原來少了多少？'] }, why: '四掉下來放前面，次方變成三。', hint: ['二次方的二跑到前面，三次方的三也跑到前面。', '跑到前面以後，次方少一。'] },
    { t: '選一個次方，看它怎麼掉下來。至少看三個不一樣的。', why: '不管次方多大，動作都一樣：掉下來，再減一。', hint: ['點下面的數字。'],
      toy(h, api) { const d = el(h, 'plot drop'), seen = new Set(); let stop = () => {}; const draw = (n, k) => { const e = k < .5 ? 0 : 1; d.innerHTML = `<svg viewBox="0 0 340 130" width="100%" aria-hidden="true"><text x="190" y="92" class="big1">x</text><text x="${222 - 80 * Math.min(1, k * 1.4)}" y="${54 + 38 * Math.min(1, k * 1.4) - 46 * Math.sin(Math.PI * Math.min(1, k * 1.4))}" class="big2" style="font-size:${34 + 26 * Math.min(1, k * 1.4)}px">${n}</text>${k > .72 ? `<text x="222" y="54" class="big3">${n - 1}</text>` : ''}</svg>`; }; draw(2, 0); const go = n => { stop(); seen.add(n); stop = CF.anim(1100, k => draw(n, k)); if (seen.size > 2) api.done(); }; btns(h, ['2', '3', '5', '8', '100'], i => go([2, 3, 5, 8, 100][i])); return { solve() { [3, 5, 8].forEach(go); }, destroy: () => stop() }; } },
    { t: '換你了，$x^7$ 微分是什麼？', fill: { tpl: "(x^7)'=□x^{□}", a: [7, 6], msg: ['次方要掉下來。', '掉下來以後，次方要減一。'] }, hint: ['七掉下來，次方剩下六。'], why: '七掉到前面，次方變成六。' },
    { t: '$f(x)=5$ 是一條平平的線，不管 $x$ 是多少，高度都是五。它的微分是多少？', pic: pic({ x: [0, 6], y: [0, 8], sx: 1, sy: 2, ratio: .5, draw: p => p.seg(0, 5, 6, 5, 'c1') }), num: { a: 0, pre: "$f'(x)=$" }, wrong: [[5, '五是高度。這條線有多陡呢？'], [1, '坡度是一的話，線會往上斜。']], why: '平平的線，坡度是零。所以單獨一個數，微分以後就不見了。', hint: ['平平的路，坡度是多少？'] },
    { t: '$\\frac{1}{x}$ 也可以寫成 $x$ 的負一次方，再用一樣的規則。', fill: { tpl: "(x^{-1})'=□x^{□}", a: [-1, -2], msg: ['負一掉下來放前面。', '負一再減一，是多少？小心，不是零喔。'] }, hint: ['負一掉下來。', '負一減一，等於負二。'], why: '所以 $\\frac{1}{x}$ 微分以後，是 $-\\frac{1}{x^2}$。' },
    { t: '根號 $x$ 是 $x$ 的二分之一次方。微分是什麼？', fill: { tpl: "(x^{0.5})'=□x^{□}", a: [.5, -.5], msg: ['零點五掉下來放前面。', '零點五減一，是多少？'] }, hint: ['零點五掉下來，次方再減一。'], why: '寫回根號，就是 $\\frac{1}{2\\sqrt{x}}$。' }
  ],
  gen(lv) {
    const n = lv === 1 ? R(2, 9) : lv === 2 ? R(5, 20) : lv === 3 ? -R(1, 6) : lv === 4 ? pick([.5, 1.5, 2.5, -.5]) : pick([-1.5, -2.5, 3.5, -3, -.5, 4.5]), e = n > 0 && n < 10 && Number.isInteger(n) ? n : `{${n}}`, alt = lv > 2 && R(0, 1) ? { '-0.5': '\\frac{1}{\\sqrt{x}}', .5: '\\sqrt{x}', 1.5: 'x\\sqrt{x}' }[n] || (Number.isInteger(n) ? `\\frac{1}{x${n === -1 ? '' : '^' + -n}}` : null) : null;
    return { t: alt ? '先寫成 $x$ 的幾次方，再微分。' : '用「掉下來，再減一」的規則來微分。', pic: alt ? `<span class="eq">$f(x)=${alt}$</span>` : '', fill: { tpl: `${alt ? "f'(x)" : `(x^${e})'`}=□x^{□}`, a: [n, n - 1], msg: ['次方要原封不動掉下來。', '次方要減一。'] }, hint: [alt ? `這是 $x$ 的 $${n}$ 次方。` : `$${n}$ 掉下來放前面。`, `次方變成 $${n}-1=${n - 1}$。`], why: `次方 $${n}$ 掉下來，次方變成 $${n - 1}$。`, ck: ['at', `(${n})*x^(${n - 1})`, 2, n * 2 ** (n - 1)] };
  }
});

const PO = ['']; // 多項式出題
const mkP = lv => { const d = lv < 2 ? 2 : lv < 4 ? 3 : 4, c = Array.from({ length: d + 1 }, () => R(0, 3) ? R(-7, 7) : 0); c[d] = nz(lv < 3 ? 1 : -5, lv < 3 ? 4 : 6); if (c.slice(1, d).every(x => !x)) c[1] = nz(-6, 6); return c; };
fill('mixup', {
  take: '長長的式子，一項一項分開微分就好。前面乘的數留著，單獨的數字會不見。',
  pages: [
    { t: '黑線是 $x^2$，灰線是 $x$，紅線是兩條加起來。拖動看看，找到紅線坡度剛好是 $5$ 的地方。', why: '在 $x=2$ 的地方，四加一等於五。高度加起來，坡度也跟著加起來。', hint: ['$x^2$ 的坡度是 $2x$，$x$ 的坡度一直都是一。', '拖到右二的地方。'],
      toy(h, api) { let x = .5; const r = read(h), show = () => r(`$${num(2 * x)}+1=$ <span class="v">${num(2 * x + 1)}</span>`); const g = new Plot(h, { x: [0, 3], y: [0, 12], sx: 1, sy: 2, ratio: .74, label: '左右拖', drag(a, b, ph) { if (api.ok) return; x = clamp(snap(a, .1), 0, 3); show(); if (ph === 'up') test(); }, key(a) { if (!api.ok) { x = clamp(x + a * .1, 0, 3); show(); test(); } }, draw: p => { const seg = (f, m, c) => p.clip(p.seg(x - .45, f - .45 * m, x + .45, f + .45 * m, c)); return p.fn(x => x * x, 'c1 th') + p.fn(x => x, 'c7') + p.fn(x => x * x + x, 'c2') + seg(x * x, 2 * x, 'c6') + seg(x, 1, 'c6') + seg(x * x + x, 2 * x + 1, 'c6') + p.dot(x, x * x + x, 'd1', 11) + p.dot(x, x * x, 'd3', 6) + p.dot(x, x, 'd3', 6); } }); show(); const test = () => { if (Math.abs(x - 2) < .11) { x = 2; show(); g.draw(); api.done(); } }; return { solve() { x = 2; show(); g.draw(); test(); }, destroy: () => g.destroy() }; } },
    { t: '一項一項來。$x^2+x$ 微分是什麼？', expr: { pre: "(x^2+x)'=", a: '2x+1', wrong: [['2x', '後面的 $x$ 微分以後是一，不會不見。'], ['3x', '兩項要分開算，不能混在一起。']] }, hint: ['$x^2$ 微分是 $2x$，$x$ 微分是 $1$。'], why: '兩項分開微分，再加起來。' },
    { t: '把整條路拉高成三倍，坡度也會變成三倍。$3x^2$ 微分是什麼？', expr: { pre: "(3x^2)'=", a: '6x', wrong: [['3x', '前面的三留著，次方的二也要掉下來一起乘。'], ['2x', '前面的三不見了，要留著喔。'], ['6x^2', '次方掉下來以後要減一。']] }, hint: ['三先留著，$x^2$ 微分是 $2x$。', '三乘以 $2x$。'], why: '三留著，乘以 $2x$，就是 $6x$。' },
    { t: '來一個長的。看起來很多項，其實就是一項一項來。', expr: { pre: "(x^3+4x^2-5x+7)'=", a: '3x^2+8x-5', wrong: [['3x^2+8x-5+7', '最後的七是單獨的數，微分以後會不見。'], ['3x^2+8x', '$-5x$ 微分以後是 $-5$，不能丟掉。'], ['3x^2+4x-5', '$4x^2$ 微分，四和二要乘起來。']] }, hint: ['$x^3$ 變成 $3x^2$，$4x^2$ 變成 $8x$。', '$-5x$ 變成 $-5$，$7$ 會不見。'], why: '四項變成三項，最後的七不見了。' },
    { t: '$f(x)=x^2-4x+1$，在 $x=2$ 的坡度是多少？', num: { a: 0, pre: "$f'(2)=$" }, wrong: [[-3, '這是高度。要先微分，再把二放進去。']], hint: ['先微分，得到 $2x-4$。', '再把二放進去。'], why: '坡度是零，表示這裡平平的，剛好在谷底！' }
  ],
  gen(lv) {
    const c = mkP(lv), f = poly(c), D = dp(c), a = poly(D).replace(/\*/g, '');
    if (lv === 5 || (lv > 2 && R(0, 2) === 0)) { const x = R(-2, 2), v = ev(D, x); return { t: `$f(x)=${f}$，在 $x=${x}$ 的坡度是多少？`, num: { a: v, pre: `$f'(${x})=$` }, wrong: [[ev(c, x), '這是高度。要先微分，再把數字放進去。']], hint: [`先微分：$f'(x)=${a}$`, `再把 $${x}$ 放進去。`], why: `$f'(x)=${a}$，放進 $${x}$ 得到 $${v}$。`, ck: ['dat', f, x, v] }; }
    const w = []; if (c[0] && D.length) w.push([poly([D[0] + c[0], ...D.slice(1)]), '單獨的數字微分以後會不見。']); const k = c.length - 1; if (Math.abs(c[k]) > 1) { const e = D.slice(); e[k - 1] = c[k]; w.push([poly(e), '次方掉下來，要和前面的數乘起來。']); }
    return { t: '一項一項分開微分。', expr: { pre: `(${f})'=`, a, wrong: w }, hint: ['每一項：次方掉下來乘，次方再減一。', c[0] ? '最後單獨的數會不見。' : `第一項變成 $${poly(D.map((q, i) => i === D.length - 1 ? q : 0))}$。`], why: `$${a}$`, ck: ['d', f] };
  }
});

fill('tang', {
  take: '切線就是貼著曲線的那條直線，坡度是 $f\'(a)$。在那一點附近，切線和曲線幾乎一樣，所以可以拿切線來猜答案。',
  pages: [
    { t: '轉動紅線的坡度，讓它在紅點剛好貼著曲線。這條曲線貼好的時候，紅線只會碰到紅點。', why: '坡度是二的時候剛好貼住，這條線叫做<b>切線</b>。$x^2$ 在 $x=1$ 的微分，也剛好是二。', hint: ['如果紅線從曲線裡面穿過去，就表示還沒貼好。'],
      toy(h, api) { let m = .5; const r = read(h), show = () => r(`坡度 <span class="v">${num(m)}</span>`); const g = new Plot(h, { x: [-1, 3], y: [-2, 6], sx: 1, sy: 1, ly: 2, ratio: .8, draw: p => p.fn(x => x * x, 'c1') + p.line(1, 1, m, 'c3') + p.dot(1, 1, 'd1', 9) + (m !== 2 && m - 1 > -1 && m - 1 < 3 ? p.dot(m - 1, (m - 1) ** 2, 'd4', 7) : '') }); show(); const s = slider(h, '坡度', 0, 4, .25, m, v => { m = v; S.tick(); show(); g.draw(); }, v => { if (v === 2) api.done(); else api.tip('紅線還從另一個地方穿過去，看看那個空心的點。'); }); return { solve() { s.set(2); api.done(); }, destroy: () => g.destroy() }; } },
    { t: '寫出這條切線：先往右走 $x-1$，每走一步上升多少？再加上原來的高度。', fill: { tpl: 'y=□(x-1)+□', a: [2, 1], msg: ['這裡放坡度。$x^2$ 在一的地方，坡度是多少？', '這裡放紅點的高度，一的平方。'] }, hint: ['第一格放坡度，第二格放高度。', '坡度是 $2×1$，高度是 $1^2$。'], why: '坡度二，從高度一的地方出發。' },
    { t: '換一點。$f(x)=x^2$ 在 $x=3$ 的切線是什麼？', fill: { tpl: 'y=□(x-3)+□', a: [6, 9], msg: ['坡度是 $2x$，把三放進去。', '高度是 $x^2$，把三放進去。'] }, hint: ['坡度是 $2×3$，高度是 $3^2$。'], why: '坡度六，高度九。' },
    { t: '不用計算機，猜 $1.02^3$ 是多少。$x^3$ 在 $1$ 的地方高度是一，坡度是三。往右走零點零二，大約會上升多少？寫出猜的答案。', num: { a: 1.06, pre: '$1.02^3≈$' }, wrong: [[.06, '這是上升的量，還要加上原來的一。'], [1.02, '坡度是三，上升的要乘以三。']], hint: ['上升的量大約是坡度乘以往右的距離：三乘以零點零二。', '一加上零點零六。'], why: '真正的答案是 $1.061208$，只差一點點！' },
    { t: '再猜一個。根號 $9$ 是三，$\\sqrt{x}$ 在九的坡度是六分之一。$\\sqrt{9.6}$ 大約是多少？', num: { a: 3.1, pre: '$\\sqrt{9.6}≈$' }, wrong: [[.1, '這是上升的量，還要加上原來的三。'], [3.6, '零點六還要乘以坡度六分之一。']], hint: ['往右走了零點六，乘以六分之一。', '三加上零點一。'], why: '真正的答案大約是 $3.0984$。手邊沒有計算機的時候，這一招很好用。' }
  ],
  gen(lv) {
    const F = lv < 2 ? [R(0, 3), 0, 1] : lv < 3 ? [0, 0, R(1, 2)] : mkP(2).map((q, i) => i > 2 ? Math.sign(q) : q), x = lv < 2 ? R(1, 5) : nz(lv < 3 ? -4 : -2, lv < 3 ? 4 : 3), D = dp(F), m = ev(D, x), y = ev(F, x), f = poly(F);
    if (lv > 3 && R(0, 1)) { const T = pick([['x^2', a => a * a, a => 2 * a, [3, 5, 10, 20]], ['x^3', a => a ** 3, a => 3 * a * a, [1, 2, 10]]]), a = pick(T[3]), d = pick([.01, .02, .1, -.01, -.1]), v = +(T[1](a) + T[2](a) * d).toFixed(4), z = num(a + d, 2); return { t: `用切線猜猜看，$${z}$ 的${T[0] === 'x^2' ? '平方' : '三次方'}大約是多少？`, num: { a: v, pre: `$${z}^${T[0].slice(-1)}≈$` }, hint: [`從 $${a}$ 出發，高度是 $${T[1](a)}$，坡度是 $${T[2](a)}$。`, `上升大約是 $${T[2](a)}×${paren(d)}$。`], why: `$${T[1](a)}+${T[2](a)}×${paren(d)}=${v}$`, ck: ['at', `${T[1](a)}+${T[2](a)}*x`, String(d), v] }; }
    return { t: `$f(x)=${f}$ 在 $x=${x}$ 的切線是什麼？`, fill: { tpl: `y=□(x${x < 0 ? '+' + -x : '-' + x})+□`, a: [m, y], msg: ['這裡放坡度，先微分再代進去。', '這裡放高度，直接代進原來的函數。'] }, hint: [`先微分：$f'(x)=${poly(D)}$`, `坡度是 $${m}$，高度是 $${y}$。`], why: `坡度 $${m}$，高度 $${y}$。`, ck: ['tan', f, x] };
  }
});

const pk = x => x ** 3 - 3 * x;
fill('peak', {
  take: '找最高和最低：先微分，找出坡度是零的地方，再看左右兩邊是往上還是往下。如果有規定範圍，兩端也要比一比。',
  pages: [
    { t: '這條路有一個山頂和一個谷底，可是圖不夠準。先微分，把坡度找出來。', pic: pic({ x: [-2, 2], y: [-3, 3], sx: 1, sy: 1, ratio: .66, draw: p => p.fn(pk, 'c1') }), expr: { pre: "(x^3-3x)'=", a: '3x^2-3', wrong: [['3x^2', '$-3x$ 微分以後是 $-3$。']] }, hint: ['一項一項來。'], why: '接著找坡度是零的地方。' },
    { t: '$3x^2-3=0$ 的時候，$x$ 有兩個答案，一個是 $-1$，另一個是多少？', num: { a: 1, pre: '$x=$' }, hint: ['把三搬過去，$x^2=1$。'], why: '一的平方是一，負一的平方也是一。' },
    { t: '坡度是零的地方，把路分成三段。每一段是往上還是往下？挑一個數放進 $3x^2-3$ 就知道。', why: '先往上、再往下，中間就是山頂；先往下、再往上，中間就是谷底。', hint: ['第一段試試負二，中間試試零，第三段試試二。', '放進零會得到負三，是負的，所以往下。'],
      toy(h, api) { const A = [1, -1, 1], v = [0, 0, 0], g = new Plot(h, { x: [-2.200, 2.200], y: [-1, 1], bare: 1, grid: 0, h: 130, draw: p => p.seg(-2.200, -.1, 2.200, -.1, 'c1') + [-1, 1].map(x => p.dot(x, -.1, 'd5', 8) + p.txt(x, -.1, `x = ${num(x)}`, '', 0, 30)).join('') + v.map((q, i) => { const x = [-1.600, 0, 1.600][i]; return q ? p.seg(x - .32, .45 - q * .25, x + .32, .45 + q * .25, 'c2') : p.txt(x, .4, '？', 'big', 0, 6); }).join('') }), s = el(h, 'slots'); const draw = () => { s.innerHTML = v.map((q, i) => `<button type="button" data-s="${i}">${q ? q > 0 ? '往上' : '往下' : '點一下'}</button>`).join(''); g.draw(); }; s.onclick = e => { const b = e.target.closest('[data-s]'); if (!b || api.ok) return; S.tick(); const i = +b.dataset.s; v[i] = v[i] === 1 ? -1 : 1; draw(); if (v.every((q, k) => q === A[k])) api.done(); else if (v.every(q => q)) { const w = v.findIndex((q, k) => q !== A[k]); api.tip(`第${'一二三'[w]}段再算算看，把 $${[-2, 0, 2][w]}$ 放進去是正的還是負的？`); } }; draw(); return { solve() { A.forEach((q, i) => { v[i] = q; }); draw(); api.done(); }, destroy: () => g.destroy() }; } },
    { t: '$x=-1$ 的左邊往上、右邊往下。所以這裡是什麼？', pick: [['山頂', true], ['谷底', false, '谷底是先往下，再往上。'], ['都不是', false, '想像一下，先爬上去，再走下來。']], hint: ['先往上爬，再往下走。'], why: '高度是二，是附近最高的地方，叫做<b>極大值</b>。' },
    { t: '坡度是零，就一定是山頂或谷底嗎？看看 $x^3$ 在零的地方。', pic: pic({ x: [-1.500, 1.500], y: [-2, 2], sx: .5, sy: 1, ratio: .56, max: 240, draw: p => p.fn(x => x ** 3, 'c1') + p.dot(0, 0, 'd1') }), pick: [['不一定', true], ['一定是', false, '看圖，紅點左邊往上，右邊呢？']], hint: ['看紅點的左邊和右邊，是往上還是往下？'], why: '這裡只是平一下，又繼續往上。所以一定要看左右兩邊。' },
    { t: '$f(x)=x^2-2x$，只看 $0$ 到 $3$ 這一段。最高的高度是多少？', pic: pic({ x: [0, 4], y: [-2, 4], sx: 1, sy: 1, draw: p => p.fn(x => x * x - 2 * x, 'c1', 0, 3) + p.dot(0, 0, 'd3', 7) + p.dot(3, 3, 'd3', 7) + p.dot(1, -1, 'd1', 8) }), num: { a: 3, pre: '最高 =' }, wrong: [[-1, '這是谷底，是最低的地方。'], [0, '左端是零，右端更高喔。']], hint: ['坡度是零的地方是谷底，所以最高的在兩端。', '把零和三都放進去比一比。'], why: '最高的地方在右端。所以有範圍的時候，兩端一定要檢查。' }
  ],
  gen(lv) {
    if (lv < 3) { const a = lv === 1 ? 1 : pick([1, -1, 2, -2]), x = R(-4, 5), k = R(-5, 5), c = [a * x * x + k, -2 * a * x, a], top = a < 0; if (lv === 1 || R(0, 1)) return { t: `$f(x)=${poly(c)}$，$x$ 是多少的時候，坡度是零？`, num: { a: x, pre: '$x=$' }, hint: [`先微分：$${poly(dp(c))}$`, '讓它等於零，解出 $x$。'], why: `$${poly(dp(c))}=0$，所以 $x=${x}$。`, ck: ['dat', poly(c), x, 0], z: 1 }; return { t: `$f(x)=${poly(c)}$，最${top ? '高' : '低'}的高度是多少？`, num: { a: k, pre: `最${top ? '高' : '低'} =` }, wrong: [[x, '這是 $x$ 的位置，還要放回原來的函數，算出高度。']], hint: [`先找坡度是零的地方：$${poly(dp(c))}=0$`, `$x=${x}$，再放回原來的函數。`], why: `在 $x=${x}$ 的地方，高度是 $${k}$。`, ck: ['at', poly(c), x, k] }; }
    if (lv < 5) { let p, q; do { p = R(-3, 2); q = p + 2 * R(1, 2); } while (0); const a = R(1, 2), k = R(-3, 3), c = [k, 3 * a * p * q, -3 * a * (p + q) / 2, a], max = R(0, 1), x = max ? p : q, f = poly(c); if (lv === 3) return { t: `$f(x)=${f}$ 的${max ? '山頂' : '谷底'}在 $x$ 等於多少的地方？`, num: { a: x, pre: '$x=$' }, wrong: [[max ? q : p, `這是另外一個。看看左右兩邊是不是${max ? '先往上再往下' : '先往下再往上'}。`]], hint: [`先微分：$${poly(dp(c))}$`, `坡度是零的地方有兩個：$${p}$ 和 $${q}$。`], why: `坡度是零在 $${p}$ 和 $${q}$，${max ? '左邊那個先上後下，是山頂' : '右邊那個先下後上，是谷底'}。`, ck: ['dat', f, x, 0], z: 1 }; const v = ev(c, x); return { t: `$f(x)=${f}$ 的${max ? '山頂' : '谷底'}高度是多少？`, num: { a: v, pre: '高度 =' }, wrong: [[x, '這是 $x$ 的位置，要再放回去算高度。'], [ev(c, max ? q : p), '這是另外一個。']], hint: [`先微分，坡度是零的地方是 $${p}$ 和 $${q}$。`, `把 $${x}$ 放回原來的函數。`], why: `在 $x=${x}$，高度是 $${v}$。`, ck: ['at', f, x, v] }; }
    const h = R(1, 3), k = R(-4, 4), c = [k, -2 * h, 1], b = 2 * h + R(1, 2), v = ev(c, b); return { t: `$f(x)=${poly(c)}$，只看 $0$ 到 $${b}$，最高的高度是多少？`, num: { a: v, pre: '最高 =' }, wrong: [[k - h * h, '這是谷底，是最低的地方。'], [k, '左端是這個高度，右端也要看一看。']], hint: ['坡度是零的地方是谷底，所以最高的在兩端。', `比較 $f(0)$ 和 $f(${b})$。`], why: `$f(0)=${k}$，$f(${b})=${v}$，比較高的是 $${v}$。`, ck: ['at', poly(c), b, v] };
  }
});

const cb = x => (x - 3) ** 3 / 6 - 1.5 * (x - 3) + 4;
fill('curve', {
  take: '再微分一次，叫做<b>二次微分</b>，寫成 $f\'\'(x)$。它是正的，路就像碗一樣往上彎；是負的，就像帽子一樣往下彎。彎的方向改變的地方，叫做反曲點。',
  pages: [
    { t: '坐著車子往前走。一開始路像帽子，後來變成像碗。把車子停在剛好換方向的地方，也就是往下衝得最快的地方。', why: '在這一點以前，坡度一直變小；過了以後，坡度開始變大。這裡叫做<b>反曲點</b>。', hint: ['看坡度的數字，找到最小的地方。', '在右三的地方。'],
      toy(h, api) { let x = .5; const D = x => (x - 3) ** 2 / 2 - 1.5, r = read(h), show = () => r(`坡度 <span class="v">${num(D(x), 2)}</span>　${x < 2.95 ? '像帽子' : x > 3.05 ? '像碗' : '正在換方向'}`); const g = new Plot(h, { x: [0, 6], y: [0, 9], sx: 1, sy: 1, ly: 2, ratio: .74, label: '拖車子', drag(a, b, ph) { if (api.ok) return; x = clamp(snap(a, .1), 0, 6); show(); if (ph === 'up') test(); }, key(a) { if (!api.ok) { x = clamp(x + a * .1, 0, 6); show(); test(); } }, draw: p => p.fn(cb, 'c4', 3, 6) + p.fn(cb, 'c2', 0, 3) + p.line(x, cb(x), D(x), 'c5') + p.cart(x, cb(x), D(x)) }); show(); const test = () => { if (Math.abs(x - 3) < .16) { x = 3; show(); g.draw(); api.done(); } else api.tip(x < 3 ? '再往前，坡度還會變得更小。' : '過頭了，坡度已經開始變大。'); }; return { solve() { x = 3; show(); g.draw(); test(); }, destroy: () => g.destroy() }; } },
    { t: '坡度自己也有快慢，所以可以再微分一次。$x^3$ 微分是 $3x^2$，再微分一次是什麼？', expr: { pre: "(x^3)''=", a: '6x', wrong: [['3x^2', '這是第一次。還要再微分一次。'], ['6', '微分太多次了，只要兩次。']] }, hint: ['把 $3x^2$ 再微分一次。'], why: '兩撇表示微分兩次。' },
    { t: '$f\'\'(x)$ 是正的，表示坡度一直變大。路會長得像哪一個？', cols: 2, pick: [[mini(x => .6 + (x - 3) ** 2 * .5), true, '坡度從負的變成零，再變成正的，一直變大，就像一個碗。'], [mini(x => 5.4 - (x - 3) ** 2 * .5), false, '這個像帽子，坡度從正的變成負的，是一直變小。']], hint: ['從左到右看坡度：先是負的，再變成零，再變成正的，會長怎樣？'] },
    { t: '$f(x)=x^3-6x^2$ 的二次微分是 $6x-12$。反曲點在 $x$ 等於多少的地方？', num: { a: 2, pre: '$x=$' }, hint: ['讓 $6x-12$ 等於零。'], why: '在二以前是負的，像帽子；二以後是正的，像碗。' },
    { t: '在某一點，坡度是零，而且二次微分是正的。這一點是什麼？', pick: [['谷底', true], ['山頂', false, '山頂的附近像帽子，二次微分是負的。'], ['反曲點', false, '反曲點的地方，彎的方向會改變。']], hint: ['二次微分是正的，路像一個碗。碗的中間平平的地方是哪裡？'], why: '像碗，又平平的，就是碗底。這樣就不用再試左右兩邊了。' }
  ],
  gen(lv) {
    const c = mkP(lv < 3 ? 2 : 4), f = poly(c), D2 = dp(dp(c)), a = poly(D2);
    if (lv < 3 || lv === 4) return { t: '微分兩次。', expr: { pre: `(${f})''=`, a, wrong: poly(dp(c)) !== a ? [[poly(dp(c)), '這是微分一次，還要再一次。']] : [] }, hint: [`微分一次是 $${poly(dp(c))}$。`, '再微分一次。'], why: `$${a}$`, ck: ['d2', f] };
    const k = R(1, 2), x = R(-3, 4), q = [R(-5, 5), R(-6, 6), -3 * k * x, k]; if (lv === 3) return { t: `$f(x)=${poly(q)}$ 的反曲點，在 $x$ 等於多少的地方？`, num: { a: x, pre: '$x=$' }, hint: [`微分兩次：$${poly(dp(dp(q)))}$`, '讓它等於零。'], why: `$${poly(dp(dp(q)))}=0$，所以 $x=${x}$。`, ck: ['d2at', poly(q), x, 0], z: 1 };
    const z = R(-2, 2), v = ev(D2, z); return { t: `$f(x)=${f}$，$f''(${z})$ 是多少？`, num: { a: v, pre: `$f''(${z})=$` }, wrong: [[ev(dp(c), z), '這是微分一次，還要再微分一次。']], hint: [`微分兩次：$${a}$`, `再把 $${z}$ 放進去。`], why: `$f''(x)=${a}$，放進去得到 $${v}$。`, ck: ['d2at', f, z, v] };
  }
});
}
