/* 【guwen/kit.js】古文好好玩：每一篇的遊戲都會用到的小工具（點圖、沿著線畫、古文劇場、用用看、小聲音） */
const gwFit = l => { const n = l.z.split(' ').length; return n < 9 && GWP[gwK].k === 'p' ? ` fit" style="--n:${n}"` : '"'; }; // 詩的一句放在同一行，不要剩一個字掉到下一行
/* 把第幾句原文放在最上面 */
const gwLnB = (x, i, sm) => `<div class="gwln1">${[].concat(i).map(j => `<p class="gwl${sm ? ' sm' : ''}${gwFit(x.P.L[j])}>${gwZs(x.P.L[j].o, x.P.L[j].z)}</p>`).join('')}</div>`;
const gwT = (f, x, y, r, h = '') => `<g data-f="${f}" class="gwtap"><circle cx="${x}" cy="${y}" r="${r}" fill="transparent"/>${h}</g>`; // 圖裡面可以點的東西，外面包一圈看不見的，小手指才點得到
const gwLab = (x, y, t, s = 20, c = GI) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${c}" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round" text-anchor="middle">${t}</text>`;
const gwSay2 = (x, y, w, t, o = {}) => { const h = o.h || 40, d = o.d || 0; return `<g transform="translate(${x} ${y})"><path d="M${-w / 2 + 12} ${-h}H${w / 2 - 12}Q${w / 2} ${-h} ${w / 2} ${-h + 12}V-12Q${w / 2} 0 ${w / 2 - 12} 0H${d + 12}L${d + (o.t || 0)} 16L${d - 6} 0H${-w / 2 + 12}Q${-w / 2} 0 ${-w / 2} -12V${-h + 12}Q${-w / 2} ${-h} ${-w / 2 + 12} ${-h}Z" fill="${o.c || '#fff'}" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/>${[].concat(t).map((q, i, A) => `<text x="0" y="${-h / 2 + 7 + (i - (A.length - 1) / 2) * 23}" font-size="${o.s || 19}" font-weight="900" fill="${GI}" text-anchor="middle">${q}</text>`).join('')}</g>`; }; // 說話的泡泡（尖尖在下面）
/* 點圖裡（或一排按鈕裡）的 [data-f]：f(代號, 元素) 回傳 true 才算完成。h() 說出現在可以點哪一個（太久沒點會閃一下；測試也用它） */
const gwOn = (x, host, f, h) => new Promise(res => {
  let tm = 0; const nud = () => { clearTimeout(tm); host.querySelectorAll('.gwnud').forEach(e => e.classList.remove('gwnud')); if (h) tm = setTimeout(() => { const e = h(); if (e && !x.dead()) e.classList.add('gwnud'); }, 9000); };
  const c = e => { const b = e.target.closest('[data-f]'); if (!b || b.disabled || b.dataset.off) return; e.stopPropagation(); nud(); if (f(b.dataset.f, b, e)) { host.removeEventListener('click', c); clearTimeout(tm); x.hint = null; res(b.dataset.f); } };
  host.addEventListener('click', c); x.hint = h ? w => ({ tap: (w && h(w)) || h() }) : null; x.on(() => clearTimeout(tm)); nud();
});
/* 沿著一串點畫過去：R = [[x, y]…]，on(過了幾個)；下面那顆按鈕按一下走一點，不方便拖的人也能玩 */
const gwPath = (x, svg, R, on, o = {}) => new Promise(res => {
  let n = 0, fin = 0; const r = o.r || 36, B = $(o.btn || 'gwPb'), st = () => { n++; on(n); beep([[300 + 420 * n / R.length, .07]]); if (n >= R.length && !fin) { fin = 1; x.hint = null; if (B) B.hidden = true; res(); } };
  gwDrag(x, svg, ([a, b]) => { if (fin) return false; while (!fin && Math.hypot(a - R[n][0], b - R[n][1]) < r) st(); return !fin; });
  if (B) { B.hidden = false; B.onclick = e => { e.stopPropagation(); for (let i = 0; i < (o.by || 1) && !fin; i++) st(); }; } x.hint = w => (w && B ? { tap: B } : { drag: svg, pts: R.slice(Math.max(0, n - 1)) });
});
const gwPb = (t, id = 'gwPb') => `<div class="frow"><button class="gwbtn b3" id="${id}">${t}</button></div>`;
/* 拿一個東西（燈籠、窗戶）在圖上找：p 現在在哪；T = [[代號, x, y]]，照 seq 一個一個找，或隨便找到哪個都算；draw(p)、got(代號) */
const gwSeek = (x, svg, T, o) => new Promise(res => {
  let p = o.p.slice(), g = [0, 0], fin = 0; const left = T.slice(), r = o.r || 28, mv = (a, b) => { if (fin) return; p = [Math.max(o.x0 || 0, Math.min(360 - (o.x0 || 0), a)), Math.max(0, Math.min(230, b))]; const i = left.findIndex(t => Math.hypot(t[1] - p[0], t[2] - p[1]) < r); if (i >= 0) { const t = left.splice(i, 1)[0]; o.got(t[0]); } o.draw(p); if (!left.length) { fin = 1; x.hint = null; res(); } };
  gwDrag(x, svg, ([a, b], t) => { if (fin) return false; if (t === 'down') g = Math.hypot(a - p[0], b - p[1]) < 60 ? [p[0] - a, p[1] - b] : [0, 0]; if (t !== 'up') mv(a + g[0], b + g[1]); return true; });
  if (o.btn) o.btn.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; e.stopPropagation(); const [a, c] = b.dataset.m.split(':').map(Number); mv(p[0] + a * 26, p[1] + c * 24); }; x.hint = () => ({ drag: svg, pts: [p.slice(), [left[0][1], left[0][2]]] }); o.draw(p);
});
const gwArr = '<div class="gwact" style="--n:4" id="gwAr"><button data-m="-1:0" aria-label="往左">⬅</button><button data-m="0:-1" aria-label="往上">⬆</button><button data-m="0:1" aria-label="往下">⬇</button><button data-m="1:0" aria-label="往右">➡</button></div>';
/* 古文劇場：一幕選一個字的意思，演員照你選的演出來。A = [{ k 題目的代號, l 第幾句, s: [還沒選, 演對的, 演錯的(…)], b 前面先說的話 }]；選項是 k+'a'（對的）、k+'b'…，答對說 k+'y'，答錯說 k+'n' */
const gwThe = (A, win) => async x => {
  x.mo(x.P.st[gwN].o, 'quiet'); let first = 1;
  for (let i = 0; i < A.length; i++) {
    const a = A[i], k = a.k, os = ['a', 'b', 'c'].filter(c => k + c in x.T).map(c => k + c);
    x.el.innerHTML = `${gwLnB(x, a.l, 1)}<div class="gwthe" id="gwTh">${a.s[0]()}</div>${a.b ? `<div class="gwcap">${x.p(a.b)}</div>` : ''}<div id="gwQ"></div>`;
    if (first) { first = 0; await x.say(x.P.st[gwN].o); if (x.dead()) return; } if (a.b) { await x.say(a.b); if (x.dead()) return; }
    await x.ask($('gwQ'), { q: k, o: os, y: k + 'y', n: k + 'n', two: os.length === 2, try: j => { $('gwTh').innerHTML = (a.s[1 + j] || a.s[2])(); x.show($('gwTh')); } }); if (i < A.length - 1) await x.nextBtn('下一幕 ▶');
  }
  x.win(win);
};
/* 用用看：先看大大的幾個字，再一題一題選 */
const gwUse = (w, z, o, Q, win) => async x => { const H = document.createElement('div'); x.el.appendChild(H); H.innerHTML = gwBig(w, z); x.say(o); await x.nextBtn('出題吧 ▶'); H.remove(); await gwQuiz(Q.map(q => ({ q, o: ['a', 'b', 'c'].filter(c => q + c in x.T).map(c => q + c), y: q + 'y', n: q + 'n' })), win)(x); };
/* 左右兩邊配成一對：P = [[左代號, 左的樣子, 右的樣子]]，每配好一對 ok(代號) */
const gwPair = (x, host, P, no, ok) => new Promise(res => {
  const A = gwShuf(P), B = gwShuf(P); let a = null, n = 0; host.innerHTML = `<div class="gwmat txt"><div>${A.map(p => `<button data-a="${p[0]}">${p[1]}</button>`).join('')}</div><div>${B.map(p => `<button data-b="${p[0]}">${p[2]}</button>`).join('')}</div></div>`;
  host.onclick = e => { const b = e.target.closest('button'); if (!b || b.classList.contains('ok')) return; e.stopPropagation(); if (b.dataset.a) { host.querySelectorAll('[data-a]').forEach(z => z.classList.remove('sel')); b.classList.add('sel'); a = b; S.tap(); return; } if (!a) { host.querySelectorAll('[data-a]:not(.ok)').forEach(z => { z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 450); }); return; } if (a.dataset.a === b.dataset.b) { a.classList.remove('sel'); a.classList.add('ok'); b.classList.add('ok'); const k = a.dataset.a; a = null; n++; S.ok(); if (ok) ok(k); if (n === P.length) res(); } else { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); x.no(no); } };
});
/* 把字照順序排好：W = [[字, 注音]]，按對一個 on(第幾個) */
const gwRow = (x, host, W, no, on) => new Promise(res => {
  let k = 0; const N = W.length; host.innerHTML = `<div class="gwtiles n${N}">${gwShuf(W.map((w, i) => [w, i])).map(([w, i]) => `<button data-t="${i}">${gwZ1(w[0], w[1])}</button>`).join('')}</div>`;
  host.onclick = e => { const b = e.target.closest('[data-t]'); if (!b || b.disabled) return; e.stopPropagation(); if (W[+b.dataset.t][0] === W[k][0]) { k++; b.disabled = true; b.classList.add('ok'); beep([[320 + k * 40, .1]]); if (on) on(k); if (k === N) res(); } else { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); x.no(no); } };
});
/* 小聲音：直接用聲音合成，不用下載。gwSfx('bird'|'rain'|'wind'|'bell'|'splash'|'crow'|'poke'|'crack') */
function gwSfx(k) {
  try {
    beep([]); const t = AC.currentTime, out = AC.destination, G = (v, a, d) => { const g = AC.createGain(); g.gain.setValueAtTime(.0001, a); g.gain.linearRampToValueAtTime(v, a + .02); g.gain.exponentialRampToValueAtTime(.0008, a + d); g.connect(out); return g; };
    const O = (f0, f1, a, d, v = .16, ty = 'sine') => { const o = AC.createOscillator(); o.type = ty; o.frequency.setValueAtTime(f0, t + a); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); o.connect(G(v, t + a, d)); o.start(t + a); o.stop(t + a + d + .02); };
    const N = (d, f, v, a = 0) => { const n = AC.sampleRate * d | 0, b = AC.createBuffer(1, n, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1; const s = AC.createBufferSource(), q = AC.createBiquadFilter(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .7; s.connect(q); q.connect(G(v, t + a, d)); s.start(t + a); };
    if (k === 'bird') for (let i = 0; i < 3; i++) { O(2300, 3400, i * .17, .08, .11); O(3300, 2500, i * .17 + .08, .06, .09); }
    if (k === 'rain') { N(1.5, 3800, .2); for (let i = 0; i < 8; i++) N(.05, 2600 + i * 200, .2, i * .16); }
    if (k === 'wind') { N(1.7, 420, .5); N(1, 700, .25, .5); }
    if (k === 'bell') [[196, 3.4, .3], [392.5, 2.8, .16], [523, 2.1, .09], [784, 1.4, .05]].forEach(([f, d, v]) => O(f, f * .995, 0, d, v));
    if (k === 'splash') { N(.4, 900, .4); O(500, 180, .02, .2, .12); }
    if (k === 'crow') { O(620, 430, 0, .24, .1, 'sawtooth'); O(600, 410, .34, .28, .1, 'sawtooth'); }
    if (k === 'poke') { N(.09, 2200, .5); O(900, 260, 0, .12, .16, 'triangle'); }
    if (k === 'crack') { N(.12, 1500, .6); N(.1, 900, .4, .08); }
  } catch (e) {}
}
