/* 【widgets.js】基本玩法：寫答案、十格框、積木、選圖、排順序… 每個玩法是 W.名字(host, 題目, api)，回傳
   { ready 可以按「好了」了嗎, check 對不對（msg 是給孩子的話）, solve 直接示範, freeze 鎖住 } */
{
const { $, $$, esc, dig, S, wait, Ink, W, fr, mix } = MF;
const btn = (k, v, h, c = '') => `<button type="button" class="${c}" data-${k}="${v}">${h}</button>`;
MF.btn = btn;

/* ---------- 寫答案：可以有好幾格答案，整數、小數、分數、帶分數都行 ----------
   p.f = [{ a: 答案, n: 幾格, pre: 前面的字, u: 單位, t: 'i' 整數 | 'd' 小數 | 'f' 分數 [分子, 分母] | 'm' 帶分數 [整數, 分子, 分母], low: 要最簡 }]
   p.pic：上面的圖；p.any：答案順序可以交換 */
W.num = (host, q, api) => {
  const F = q.p.f; if (q.p.pic) { const d = document.createElement('div'); d.className = 'pic'; d.innerHTML = q.p.pic; host.appendChild(d); }
  const el = document.createElement('div'); el.className = 'nums inkbox' + (q.p.col ? ' col' : ''); const box = (k, n) => `<span class="cells">${Array.from({ length: n }, (_, i) => `<span class="pc w" data-k="${k}.${i}"></span>`).join('')}</span>`;
  el.innerHTML = F.map((f, i) => { const t = f.t || 'i', a = f.a; let h = '';
    if (t === 'i') h = box(i + 'a', f.n || Math.max(2, String(a).length)); if (t === 'd') { const s = String(a), ip = s.split('.')[0].length, n = f.n || s.replace('.', '').length + (s.length < 4 ? 1 : 0); h = `<span class="cells dc">${Array.from({ length: n }, (_, j) => `<span class="pc w" data-k="${i}a.${j}">${j < n - 1 ? `<button type="button" class="gp" data-gap="${i}.${j}" aria-label="把小數點放這裡"></button>` : ''}</span>`).join('')}</span>`; }
    if (t === 'f' || t === 'm') { const [w, x, y] = t === 'm' ? a : [0, ...a], n = f.n || 2; h = `${t === 'm' ? box(i + 'w', String(w).length > 1 ? 2 : 1) : ''}<span class="frac">${box(i + 'n', Math.max(n > 2 ? n : 2, String(x).length))}<hr>${f.den ? `<b class="den">${y}</b>` : box(i + 'd', Math.max(2, String(y).length))}</span>`; }
    return `<span class="fld">${f.pre ? `<label>${f.pre}</label>` : ''}${h}${f.u ? `<label>${f.u}</label>` : ''}</span>`; }).join('');
  host.appendChild(el); const row = document.createElement('div'); row.className = 'padrow'; host.appendChild(row);
  const cells = $$('[data-k]', el).map(e => ({ el: e, key: e.dataset.k, name: '答案' })), dots = {};
  const ink = new Ink(el, cells, { pad: row, on: () => api.changed() });
  const paint = () => $$('[data-gap]', el).forEach(b => { const [i, j] = b.dataset.gap.split('.'); b.classList.toggle('on', dots[i] === +j); });
  el.addEventListener('click', e => { const b = e.target.closest('[data-gap]'); if (!b || ink.lock) return; const [i, j] = b.dataset.gap.split('.'); dots[i] = dots[i] === +j ? null : +j; S.put(); paint(); api.changed(); });
  const read = (k) => { const c = cells.filter(x => x.key.startsWith(k + '.')).map(x => ink.val(x.key)); let s = '', gap = false, seen = false, end = false; c.forEach((v, j) => { if (v == null) { if (seen) end = true; return; } if (end) gap = true; seen = true; s += v; }); return { s, gap, c }; };
  const val = i => { const f = F[i], t = f.t || 'i'; if (t === 'i') { const r = read(i + 'a'); return r.gap ? 'gap' : r.s === '' ? null : +r.s; }
    if (t === 'd') { const r = read(i + 'a'); if (r.gap) return 'gap'; if (r.s === '') return null; const first = r.c.findIndex(x => x != null); if (dots[i] == null) return +r.s; const at = dots[i] - first + 1; if (at < 1 || at >= r.s.length) return at >= r.s.length ? +r.s : 'gap'; return +(r.s.slice(0, at) + '.' + r.s.slice(at)); }
    const g = ['n', 'd'].map(x => x === 'd' && f.den ? { s: String(f.a[f.a.length - 1]) } : read(i + x)); if (t === 'm') g.unshift(read(i + 'w')); if (g.some(x => x.gap)) return 'gap'; if (g.slice(-2).some(x => x.s === '')) return null; return g.map(x => x.s === '' ? 0 : +x.s); };
  const num = (t, v) => t === 'f' ? v[0] / v[1] : t === 'm' ? v[0] + v[1] / v[2] : v; const eq = (x, y) => Math.abs(x - y) < 1e-9;
  function check() {
    let vs = F.map((f, i) => val(i)); const mark = (i, bad) => cells.filter(c => c.key.startsWith(i)).forEach(c => c.el.classList.toggle('bad', bad && ink.has(c.key))); F.forEach((f, i) => mark(i, false));
    if (vs.some(v => v === 'gap')) return { ok: false, near: 1, msg: '數字中間空了一格，把它們寫在一起吧。' }; const no = vs.findIndex(v => v == null); if (no >= 0) return { ok: false, near: 1, msg: F.length > 1 ? '還有一個答案沒寫喔。' : '把答案寫進格子裡吧。' };
    if (q.p.any && F.length === 2 && !eq(vs[0], F[0].a) && eq(vs[0], F[1].a) && eq(vs[1], F[0].a)) return { ok: true };
    for (let i = 0; i < F.length; i++) { const t = F[i].t || 'i', A = F[i].a, v = vs[i]; if (t === 'f' || t === 'm') { if (!v[v.length - 1]) return { ok: false, msg: '分母不能是 0 喔。' }; }
      if (!eq(num(t, v), num(t, A))) { mark(i, true); return { ok: false, msg: (q.diag && q.diag(vs, i)) || '', v: vs, i }; }
      if ((t === 'f' || t === 'm') && F[i].same && v[v.length - 1] !== A[A.length - 1]) return { ok: false, near: 1, msg: `大小一樣！不過這題請把分母寫成 ${A[A.length - 1]}。` };
      if ((t === 'f' || t === 'm') && F[i].low && MF.gcd(v[v.length - 2], v[v.length - 1]) > 1) return { ok: false, near: 1, msg: `大小完全正確！還可以再約分：分子和分母都能除以 ${MF.gcd(v[v.length - 2], v[v.length - 1])}。` };
      if (t === 'm' && v[1] >= v[2]) return { ok: false, near: 1, msg: '大小對了！分子比分母大，還可以再換成 1。' }; }
    return { ok: true };
  }
  const put = (k, n) => { const c = cells.filter(x => x.key.startsWith(k + '.')); const s = dig(n); c.forEach((x, j) => ink.set(x.key, j < s.length ? s[j] : null, 1)); };
  const write = (vals) => { F.forEach((f, i) => { const t = f.t || 'i', a = vals[i]; if (t === 'i') put(i + 'a', a); else if (t === 'd') { const [x, y] = String(a).split('.'); put(i + 'a', x + (y || '')); dots[i] = y ? x.length - 1 : null; } else { const v = a.slice(); if (t === 'm') put(i + 'w', v.shift()); put(i + 'n', v[0]); put(i + 'd', v[1]); } }); paint(); };
  return { ready: () => cells.some(c => ink.has(c.key)), before: () => ink.askUnclear(), check, solve() { write(F.map(f => f.a)); ink.freeze(); }, write(v) { write(v); api.changed(); }, freeze() { ink.freeze(); }, destroy() { ink.destroy(); }, mode() { ink.mode(); }, ink, tryIt(ok = 1) { this.write(F.map((f, i) => { if (ok || i) return f.a; const t = f.t || 'i'; return t === 'i' ? (f.a > 0 && f.a % 10 ? f.a - 1 : f.a + 1) : t === 'd' ? +(f.a + (String(f.a).includes('.') ? 1 : 1)).toFixed(4) : t === 'f' ? [f.a[0] + 1, f.a[1]] : [f.a[0] + 1, f.a[1], f.a[2]]; })); } };
};

/* ---------- 選一選（每張卡都有圖或算式；答錯的先收起來，看完說明再想） ---------- */
W.pick = (host, q, api) => {
  const p = q.p; if (p.pic) host.insertAdjacentHTML('beforeend', `<div class="pic">${p.pic}</div>`); const el = document.createElement('div'); el.className = 'cards c' + p.o.length + (p.wide ? ' wide' : ''); el.innerHTML = p.o.map((o, i) => btn('o', i, o.h || o, 'cd')).join(''); host.appendChild(el); let s = null, lock = 0;
  el.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || lock || b.disabled) return; S.tap(); s = +b.dataset.o; $$('.cd', el).forEach(x => x.classList.toggle('on', x === b)); api.changed(); };
  return { ready: () => s != null, check() { if (s === p.a) return { ok: true }; const o = p.o[s], b = $$('.cd', el)[s]; b.disabled = true; b.classList.remove('on'); s = null; return { ok: false, msg: o.no || '' }; }, solve() { lock = 1; $$('.cd', el).forEach((x, i) => { x.classList.toggle('yes', i === p.a); x.classList.remove('on'); }); }, freeze() { this.solve(); }, tryIt(ok = 1) { $$('.cd', el)[ok ? p.a : p.o.findIndex((_, i) => i !== p.a && !$$('.cd', el)[i].disabled)].click(); } };
};

/* ---------- 百・十・個積木 ----------
   mode make：拿出指定的數；ten：把 10 個一換成 1 條十（或 10 條換 1 片百） */
const BL = { h: ['百', 100], t: ['十', 10], o: ['一', 1] };
const blk = k => k === 'k' ? '<svg class="bk k" viewBox="0 0 46 46"><path d="M4 14L14 4H42V32L32 42H4Z" fill="#f28a3c"/><path d="M4 14H32V42M32 14L42 4" stroke="#fff" stroke-width="1.6" fill="none"/></svg>' : k === 'h' ? `<svg class="bk h" viewBox="0 0 42 42"><rect x="1" y="1" width="40" height="40" rx="3" fill="#4aa3df"/><path d="${[5, 9, 13, 17, 21, 25, 29, 33, 37].map(i => `M${i} 1V41M1 ${i}H41`).join('')}" stroke="#fff" stroke-width=".8" opacity=".8"/></svg>` : k === 't' ? `<svg class="bk t" viewBox="0 0 10 62"><rect x="1" y="1" width="8" height="60" rx="2" fill="#1f8f6b"/><path d="${[7, 13, 19, 25, 31, 37, 43, 49, 55].map(i => `M1 ${i}H9`).join('')}" stroke="#fff" stroke-width="1"/></svg>` : '<svg class="bk o" viewBox="0 0 12 12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#ffb020"/></svg>';
MF.blk = blk;
W.blocks = (host, q, api) => {
  const p = q.p, n = Object.assign({ h: 0, t: 0, o: 0 }, p.start), ks = p.hun ? ['h', 't', 'o'] : ['t', 'o']; let lock = 0, did = 0;
  const el = document.createElement('div'); el.className = 'blk n' + ks.length; host.appendChild(el);
  const total = () => n.h * 100 + n.t * 10 + n.o;
  function draw(pop) {
    el.innerHTML = ks.map(k => { const up = k === 'o' ? 't' : k === 't' && p.hun ? 'h' : null, full = up && n[k] >= 10;
      return `<div class="bcol ${k}${full ? ' full' : ''}"><header>${{ h: '百位', t: '十位', o: '個位' }[k]}</header><div class="bin">${Array.from({ length: n[k] }, (_, i) => `<button type="button" class="b1${full && i < 10 ? ' grp' : ''}${pop === k && i === n[k] - 1 ? ' pop' : ''}" data-rm="${k}" aria-label="拿走 1 個${BL[k][0]}">${blk(k)}</button>`).join('')}</div>${full ? `<button type="button" class="swap" data-sw="${k}">圈起來，換 1 ${k === 'o' ? '條' : '片'}</button>` : ''}${p.mode === 'make' ? `<button type="button" class="addb" data-ad="${k}">＋${BL[k][1]}</button>` : ''}<b class="cnt">${n[k]}</b></div>`; }).join('');
  }
  draw();
  el.onclick = e => { if (lock) return; const a = e.target.closest('[data-ad]'), r = e.target.closest('[data-rm]'), s = e.target.closest('[data-sw]');
    if (s) { const k = s.dataset.sw, up = k === 'o' ? 't' : 'h'; n[k] -= 10; n[up]++; did++; S.ten(); draw(up); api.changed(); return; }
    if (a) { const k = a.dataset.ad; if (n[k] >= 18) return; n[k]++; S.put(); draw(k); api.changed(); }
    else if (r && p.mode === 'make') { n[r.dataset.rm]--; S.take(); draw(); api.changed(); } };
  return { ready: () => p.mode === 'make' ? total() > 0 : true, n,
    check() { if (total() !== p.a) return { ok: false, msg: total() > p.a ? `現在是 ${total()}，比 ${p.a} 多了 ${total() - p.a}。` : `現在是 ${total()}，還差 ${p.a - total()}。` }; const f = n.o >= 10 ? 'o' : p.hun && n.t >= 10 ? 't' : null; if (f) return { ok: false, near: 1, msg: `數量對了！不過${f === 'o' ? '「一」滿 10 個，可以換成 1 條「十」' : '「十」滿 10 條，可以換成 1 片「百」'}，按一下「圈起來」。` }; return { ok: true }; },
    solve() { let v = p.a; n.h = p.hun ? Math.floor(v / 100) : 0; v -= n.h * 100; n.t = Math.floor(v / 10); n.o = v % 10; lock = 1; draw(); el.classList.add('frozen'); }, freeze() { lock = 1; el.classList.add('frozen'); }, tryIt(ok = 1) { let g = 0; if (p.mode !== 'make') { while ((g = el.querySelector('[data-sw]'))) g.click(); return; } ks.forEach(k => { const w = k === 'h' ? Math.floor(p.a / 100) : k === 't' ? Math.floor(p.a / 10) % (p.hun ? 10 : 99) : p.a % 10; while (n[k] < w) el.querySelector(`[data-ad="${k}"]`).click(); while (n[k] > w) el.querySelector(`[data-rm="${k}"]`).click(); }); if (!ok) el.querySelector('[data-ad="o"]').click(); } };
};
}
