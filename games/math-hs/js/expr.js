/* 【expr.js】看懂學生輸入的式子：數字、分數、根號、π、次方、x y…，可以算值、排版、檢查有沒有化到最簡 */
{
const { gcd, sqf } = MH;
function parse(src) {
  const s = String(src).replace(/\s/g, '').replace(/[−－]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/（/g, '(').replace(/）/g, ')'); let i = 0; const err = m => { throw new Error(m); };
  const add = () => { let l = mul(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], r = mul(); l = { k: o, l, r }; } return l; };
  const mul = () => { let l = una(); for (;;) { const c = s[i]; if (c === '*' || c === '/') { i++; const r = una(); l = { k: c, l, r }; } else if (c && /[0-9.a-zA-Zπθ√(]/.test(c)) { const r = pow(); l = { k: '*', l, r, imp: 1 }; } else return l; } };
  const una = () => { if (s[i] === '-') { i++; return { k: 'n', l: una() }; } if (s[i] === '+') { i++; return una(); } return pow(); };
  const pow = () => { const b = atom(); if (s[i] === '^') { i++; let e; if (s[i] === '-') { i++; e = { k: 'n', l: atom() }; } else e = atom(); return { k: '^', l: b, r: e }; } return b; };
  const atom = () => { const c = s[i]; if (c == null) err('end'); if (c === '(') { i++; const e = add(); if (s[i] !== ')') err(')'); i++; return { k: 'p', l: e }; } if (c === '√') { i++; return { k: '√', l: atom() }; }
    if (/[0-9.]/.test(c)) { let j = i; while (/[0-9.]/.test(s[i] || '')) i++; const t = s.slice(j, i); if ((t.match(/\./g) || []).length > 1 || t === '.') err('num'); return { k: '#', v: +t, t }; }
    if (c === 'π') { i++; return { k: 'π' }; } if (/[a-zA-Zθ]/.test(c)) { i++; return { k: 'v', t: c }; } err('ch ' + c); };
  if (!s) err('empty'); const e = add(); if (i < s.length) err('rest'); return e;
}
const val = (e, x = {}) => { const v = n => val(n, x); switch (e.k) { case '#': return e.v; case 'π': return Math.PI; case 'v': return e.t === 'e' && x.e == null ? Math.E : x[e.t] == null ? NaN : x[e.t]; case 'p': return v(e.l); case 'n': return -v(e.l); case '√': return Math.sqrt(v(e.l)); case '+': return v(e.l) + v(e.r); case '-': return v(e.l) - v(e.r); case '*': return v(e.l) * v(e.r); case '/': return v(e.l) / v(e.r); case '^': return Math.pow(v(e.l), v(e.r)); } };
const un = e => e.k === 'p' ? un(e.l) : e;
function tx(e) { switch (e.k) { case '#': return e.t; case 'π': return '\\pi '; case 'v': return e.t === 'θ' ? '\\theta ' : e.t; case 'p': return `(${tx(e.l)})`; case 'n': return '-' + tx(e.l); case '√': return `\\sqrt{${tx(un(e.l))}}`; case '+': case '-': return tx(e.l) + e.k + tx(e.r); case '*': return tx(e.l) + (e.imp ? '' : '\\times ') + tx(e.r); case '/': { let l = e.l, s = ''; if (l.k === 'n') { s = '-'; l = l.l; } return `${s}\\frac{${tx(un(l))}}{${tx(un(e.r))}}`; } case '^': return `${tx(e.l)}^{${tx(un(e.r))}}`; } }
const hasV = e => !e ? false : e.k === 'v' ? true : hasV(e.l) || hasV(e.r), has = (e, k) => !e || typeof e !== 'object' ? false : k.includes(e.k) || has(e.l, k) || has(e.r, k);
const terms = (e, sg = 1, o = []) => { e = un(e); if (e.k === '+' || e.k === '-') { terms(e.l, sg, o); terms(e.r, e.k === '-' ? -sg : sg, o); } else if (e.k === 'n') terms(e.l, -sg, o); else o.push([sg, e]); return o; };
const facs = (e, o = []) => { e = un(e); if (e.k === '*') { facs(e.l, o); facs(e.r, o); } else if (e.k === 'n') { o.push({ k: '#', v: -1, t: '-1' }); facs(e.l, o); } else if (e.k === '^' && un(e.r).k === '#') { for (let i = 0; i < un(e.r).v; i++) facs(e.l, o); } else o.push(e); return o; };
const coef = e => facs(e).filter(f => f.k === '#').reduce((t, f) => t * f.v, 1); // 一項前面的整數
/* 化到最簡了嗎？回傳要給學生的話，沒問題就回傳 '' */
function rough(e) {
  let m = ''; const walk = n => { if (!n || m) return; walk(n.l); walk(n.r); if (m) return;
    if (n.k === '√') { const v = val(n.l); if (!hasV(n.l) && Number.isInteger(v) && (v < 2 || sqf(v)[0] > 1)) m = '根號裡面還能再開出來。'; if (!hasV(n.l) && un(n.l).k === '/') m = '根號裡面還有分數，再化簡一次。'; }
    if (n.k === '/' && !hasV(n)) { let a = un(n.l), b = un(n.r); if (a.k === 'n') a = un(a.l); if (has(b, '√')) { m = '分母還有根號，再有理化一次。'; return; } if (b.k === 'n') { m = '分母不要留負號，把負號移到前面。'; return; } const d = coef(b); if (d === 1 && b.k === '#') { m = '分母是 1，寫成整數就好。'; return; } const g = terms(a).reduce((t, [, x]) => gcd(t, coef(x)), d); if (Number.isInteger(g) && Math.abs(g) > 1) m = '還可以約分。'; }
    if ((n.k === '+' || n.k === '-') && !hasV(n)) { const L = terms(n), key = x => [...facs(x)].filter(f => f.k !== '#').map(tx).sort().join(); const s = new Set(); for (const [, x] of L) { const k = key(x.k === '/' ? x.l : x); if (s.has(k)) { m = '同類的還可以合併，把它算完。'; return; } s.add(k); } }
    if (n.k === '*' && !hasV(n)) { const F = facs(n); if (F.filter(f => f.k === '#' && f.v !== -1).length > 1) m = '還可以乘起來，把它算完。'; if (F.filter(f => f.k === '√').length > 1) m = '兩個根號可以乘在一起，再化簡一次。'; }
    if (n.k === '^' && !hasV(n) && un(n.l).k === '#' && un(n.r).k === '#' && !n.keep) m = '次方還可以算出來。'; };
  walk(e); return m;
}
const same = (a, b, t) => t ? Math.abs(a - b) <= t + 1e-9 : Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const PT = [0.37, 1.41, -0.83, 2.29, 3.7], vars = e => { const s = new Set(); (function w(n) { if (!n) return; if (n.k === 'v') s.add(n.t); w(n.l); w(n.r); })(e); return [...s]; };
const sameE = (a, b) => { const V = [...new Set([...vars(a), ...vars(b)])]; return PT.every((p, i) => { const x = {}; V.forEach((v, j) => x[v] = PT[(i + j * 2) % 5] + j * .13); const l = val(a, x), r = val(b, x); return (isNaN(l) && isNaN(r)) || same(l, r); }); };
/* 對答案：f = { a: 答案, form: ''｜'fac' 要分解｜'exp' 要展開｜'pow' 可以留次方, tol: 容許誤差 }；回傳 {ok, near, msg} */
function judge(raw, f) {
  if (!String(raw).trim()) return { ok: false, near: 1, msg: '先把答案填進去。' }; let e; try { e = parse(raw); } catch (x) { return { ok: false, near: 1, msg: '這個式子還沒寫完，再看一次。' }; }
  const A = parse(f.a); if (hasV(A) || hasV(e)) { if (!hasV(A)) return { ok: false }; if (!sameE(e, A)) return { ok: false };
    if (f.form === 'fac') { const F = facs(e).filter(hasV), G = facs(A).filter(hasV); if (F.length < G.length) return { ok: false, near: 1, msg: F.length < 2 && G.length > 1 ? '式子是對的，但還沒分解成相乘的樣子。' : '還可以再分解。' }; for (const x of F) { const V = vars(x); if (terms(x).length < 2) continue; const cs = terms(x).map(([, t]) => coef(t)).filter(Number.isInteger), g = cs.reduce((a, b) => gcd(a, b), 0); if (g > 1) return { ok: false, near: 1, msg: `括號裡還有公因數 ${g}，提出來。` }; } }
    if (f.form === 'exp') { const L = terms(e); if (L.some(([, t]) => facs(t).some(x => ['+', '-'].includes(un(x).k)))) return { ok: false, near: 1, msg: '還有括號沒乘開。' }; if (L.length > terms(A).length) return { ok: false, near: 1, msg: '還有同類項可以合併。' }; }
    return { ok: true }; }
  if (!same(val(e), val(A), f.tol)) return { ok: false }; if (f.tol || f.any) return { ok: true }; if (f.form === 'pow') return { ok: true }; const m = rough(e); return m ? { ok: false, near: 1, msg: '答案的大小對了，' + m } : { ok: true };
}
MH.X = { parse, val, tx, rough, judge, hasV, sameE, facs, terms, un };
}
