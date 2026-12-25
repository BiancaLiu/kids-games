/* 【math.js】式子：排版、念法、計算。
   寫法像 LaTeX 的一小部分：x^2、x^{10}、\frac{a}{b}、\sqrt{x}、\int_{0}^{2}、\lim_{x→2}、f'、□（要填的格子）、\sin \cos \ln */
{
const VAR = /[a-zA-ZθπΔ]/, FN = { sin: 'sin', cos: 'cos', tan: 'tan', ln: 'ln', log: 'log' };
function parse(s) { // → 樹
  let i = 0;
  const group = () => { if (s[i] === '{') { i++; const r = seq('}'); i++; return r; } if (s[i] === '\\') return [atom()]; if (/\d/.test(s[i])) return [{ k: 'n', v: s[i++] }]; return [atom()]; };
  function atom() {
    const c = s[i];
    if (c === '\\') { const m = /^\\([a-z]+)/.exec(s.slice(i)); i += m[0].length; const w = m[1];
      if (w === 'frac') return { k: 'frac', a: group(), b: group() }; if (w === 'sqrt') return { k: 'sqrt', a: group() };
      if (w === 'int') return { k: 'int' }; if (w === 'lim') return { k: 'lim' }; if (w === 'sum') return { k: 'sum' }; if (FN[w]) return { k: 'fn', v: w }; if (w === 'text') { const j = s.indexOf('}', i), t = s.slice(i + 1, j); i = j + 1; return { k: 't', v: t }; } return { k: 't', v: w }; }
    if (/\d/.test(c)) { const m = /^\d+(\.\d+)?/.exec(s.slice(i)); i += m[0].length; return { k: 'n', v: m[0] }; }
    i++; if (c === '□') return { k: 'box' }; if (VAR.test(c)) return { k: 'v', v: c }; return { k: 'o', v: c };
  }
  function seq(end) { const out = []; while (i < s.length && s[i] !== end) { if (s[i] === ' ') { i++; continue; } if (s[i] === '^' || s[i] === '_') { const w = s[i++] === '^' ? 'up' : 'dn', p = out[out.length - 1] || (out.push({ k: 't', v: '' }), out[0]); p[w] = group(); continue; } out.push(atom()); } return out; }
  return seq();
}
const OP = { '-': '−', '*': '·', "'": '′' };
let bx = 0;
function html(L) {
  let h = '';
  L.forEach((x, i) => {
    let b = '';
    if (x.k === 'n' || x.k === 't') b = x.v; else if (x.k === 'v') b = /[πΔ]/.test(x.v) ? `<b class="up">${x.v}</b>` : `<i>${x.v}</i>`;
    else if (x.k === 'fn') b = `<b class="up">${x.v}</b>`;
    else if (x.k === 'box') b = `<button type="button" class="box" data-b="${bx}" aria-label="第 ${++bx} 格"></button>`;
    else if (x.k === 'o') { const v = OP[x.v] || x.v, p = L[i - 1], un = !p || (p.k === 'o' && /[(=+\-*,→<>≈|]/.test(p.v)); b = /[+\-=<>≈→×÷≤≥]/.test(x.v) && !un ? `<b class="op">${v}</b>` : v === '<' ? '&lt;' : v; }
    else if (x.k === 'frac') b = `<span class="frac"><span>${html(x.a)}</span><span>${html(x.b)}</span></span>`;
    else if (x.k === 'sqrt') b = `<span class="sqrt"><span class="rt">√</span><span>${html(x.a)}</span></span>`;
    else if (x.k === 'int') { h += `<span class="int">∫${x.up || x.dn ? `<span><sup>${html(x.up || [])}</sup><sub>${html(x.dn || [])}</sub></span>` : ''}</span>`; return; }
    else if (x.k === 'lim' || x.k === 'sum') { h += `<span class="lim"><small>${html(x.up || [])}</small><b>${x.k === 'lim' ? 'lim' : 'Σ'}</b><small>${html(x.dn || [])}</small></span>`; return; }
    if (x.k === 'v' && x.v === 'd' && i && L[i + 1] && L[i + 1].k === 'v' && /[xut]/.test(L[i + 1].v)) h += '&thinsp;';
    h += b + (x.dn ? `<sub>${html(x.dn)}</sub>` : '') + (x.up ? `<sup>${html(x.up)}</sup>` : '');
    if (x.k === 'fn' && !(L[i + 1] && L[i + 1].k === 'o' && L[i + 1].v === '(')) h += '&thinsp;';
  });
  return h;
}
CF.m = s => { bx = 0; return `<span class="m">${html(parse(s))}</span>`; };
/* 文字裡的 $式子$ 或 $式子|念法$ 換成排好的樣子 */
CF.rich = t => String(t).replace(/\$([^$|]+)(?:\|[^$]+)?\$/g, (m, a) => CF.m(a));

/* ---------- 念法（台灣老師平常的說法） ---------- */
const D = '零一二三四五六七八九';
const zh = n => { n = +n; if (n < 10) return D[n]; if (n < 100) return (n >= 20 ? D[n / 10 | 0] : '') + '十' + (n % 10 ? D[n % 10] : ''); if (n < 1000) { const r = n % 100, a = n / 100 | 0; return (a === 2 ? '兩' : D[a]) + '百' + (r ? (r < 10 ? '零' : r < 20 ? '一' : '') + zh(r) : ''); } const r = n % 1000, a = n / 1000 | 0; return (a === 2 ? '兩' : zh(a)) + '千' + (r ? (r < 100 ? '零' : '') + (r > 9 && r < 20 ? '一' : '') + zh(r) : ''); };
const numS = v => { const [a, b] = String(v).split('.'); return zh(a) + (b ? '點' + [...b].map(c => D[c]).join('') : ''); };
const OS = { '+': '加', '=': '等於', '*': '乘以', '×': '乘以', '÷': '除以', '/': '除以', '→': '趨近', '≈': '大約是', '<': '小於', '>': '大於', '≤': '小於等於', '≥': '大於等於', '(': '', ')': '', ',': '，', '|': '', '∞': '無限大', '°': '度' };
/* 括號：f(x) 這種不念括號；(x+1)^2 念「括號 x 加一，括號的平方」；整串加一撇念「…的微分」 */
const POW = u => u === '二' ? '平方' : u === '三' ? '三次方' : `的${u}次方`;
function sayL(L) {
  const o = [], shut = {};
  for (let i = 0; i < L.length; i++) {
    const x = L[i], p = L[i - 1], op = x.k === 'o' && x.v, after = p && (p.k === 'n' || p.k === 'v' || p.k === 'box' || p.k === 'frac' || p.k === 'sqrt' || (p.k === 'o' && p.v === ')')); let b = '';
    if (op === '(') {
      let d = 0, j = i; for (; j < L.length; j++) { if (L[j].k !== 'o') continue; if (L[j].v === '(') d++; if (L[j].v === ')' && !--d) break; }
      if (p && ((p.k === 'v' && /[fghF]/.test(p.v)) || (p.k === 'o' && p.v === "'"))) { shut[j] = 0; continue; }
      const whole = !L[j].up && ((L[j + 1] || {}).v === "'" || (p && p.k === 'int')); shut[j] = whole ? 1 : 2; b = (after ? '乘以' : '') + (whole ? '' : '括號');
    } else if (op === ')') {
      const u = x.up ? POW(sayL(x.up)) : '', m = shut[i]; if (!m) b = u; else if (u) b = '，括號' + (u[0] === '的' ? '' : '的') + u; else if (L[i + 1] && L[i + 1].v !== "'") b = '，'; if (b) o.push(b); continue;
    } else if (op === "'") { const n = (L[i + 1] || {}).v === "'"; if (p.k === 'o' && p.v === ')') { b = n ? '的二次微分' : '的微分'; if (n) i++; } else b = 'prime'; }
    else if (op === '-') b = !p || (p.k === 'o' && /[(=→,]/.test(p.v)) ? '負' : '減';
    else if (op) b = OS[x.v] ?? x.v;
    else if (x.k === 'n') b = numS(x.v); else if (x.k === 'v') b = { π: '拍', θ: '西塔', Δ: 'delta' }[x.v] || x.v; else if (x.k === 't') b = x.v; else if (x.k === 'fn') b = { sin: 'sine', cos: 'cosine', tan: 'tangent', ln: 'ln', log: 'log' }[x.v]; else if (x.k === 'box') b = '多少';
    else if (x.k === 'frac') b = `${after ? '乘以' : ''}${sayL(x.b)}${x.b.length && x.b[x.b.length - 1].k === 'sqrt' && x.b[x.b.length - 1].a.length > 2 ? '，' : ''}分之${sayL(x.a)}`; else if (x.k === 'sqrt') b = `根號${x.a.length > 2 ? '裡面 ' : ' '}${sayL(x.a)}`;
    else if (x.k === 'int') b = x.dn ? `積分從${sayL(x.dn)}到${sayL(x.up)}，` : '積分，'; else if (x.k === 'lim') b = `${sayL(x.dn)}的極限，`; else if (x.k === 'sum') b = '總和';
    if (x.up && x.k !== 'int') b += POW(sayL(x.up));
    if (b) o.push(b);
  }
  return o.join(' ').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g, '$1').replace(/加 *…/g, '，一直加下去').replace(/ *…/g, '，一直下去').replace(/ *， */g, '，').trim();
}
CF.sayM = s => sayL(parse(s)); CF.numS = numS;

/* ---------- 計算：把玩的人打的式子變成函式，用很多個點比對是不是一樣 ---------- */
CF.comp = src => { // 回傳 x → 值；寫不完整就丟出錯誤
  const s = src.replace(/−/g, '-').replace(/·|×/g, '*').replace(/\s+/g, ''); let i = 0; const bad = () => { throw new Error('式子還沒寫完'); };
  const expr = () => { let a = term(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], b = term(), c = a; a = o === '+' ? x => c(x) + b(x) : x => c(x) - b(x); } return a; };
  const term = () => { let a = un(); for (;;) { const c = a; if (s[i] === '*') { i++; const b = un(); a = x => c(x) * b(x); } else if (s[i] === '/') { i++; const b = un(); a = x => c(x) / b(x); } else if (i < s.length && /[0-9a-zπ(√]/.test(s[i])) { const b = pow(); a = x => c(x) * b(x); } else return a; } };
  const un = () => { if (s[i] === '-') { i++; const a = un(); return x => -a(x); } if (s[i] === '+') { i++; return un(); } return pow(); };
  const pow = () => { const a = base(); if (s[i] === '^') { i++; const b = s[i] === '-' ? (i++, (c => x => -c(x))(base())) : base(); return x => Math.pow(a(x), b(x)); } return a; };
  const base = () => {
    const c = s[i]; if (c === undefined) bad(); if (c === '(') { i++; const a = expr(); if (s[i] !== ')') bad(); i++; return a; }
    let m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; const v = +m[0]; return () => v; }
    m = /^(sin|cos|tan|ln|√)/.exec(s.slice(i)); if (m) { i += m[0].length; let p = null; if (s[i] === '^') { i++; p = base(); } const a = s[i] === '(' ? base() : fnarg(), f = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, '√': Math.sqrt }[m[0]]; return p ? x => Math.pow(f(a(x)), p(x)) : x => f(a(x)); }
    if (c === 'x' || c === 't') { i++; return x => x; } if (c === 'e') { i++; return () => Math.E; } if (c === 'π') { i++; return () => Math.PI; } if (c === 'C') { i++; return () => 0; } bad();
  };
  const fnarg = () => { let a = pow(); while (/[0-9xtπ]/.test(s[i] || '')) { const c = a, b = pow(); a = x => c(x) * b(x); } return a; };
  const f = expr(); if (i < s.length) bad(); return f;
};
CF.same = (a, b, pts = [.37, .83, 1.29, 1.91, 2.63, 3.17]) => { let n = 0; for (const x of pts) { const p = a(x), q = b(x); if (!isFinite(q)) continue; if (!isFinite(p) || Math.abs(p - q) > 1e-7 * Math.max(1, Math.abs(q))) return false; n++; } return n > 2; };
/* 打字用的式子（x^(2x+1)、3/4）→ 排版用的寫法 */
CF.pretty = s => { let t = s.replace(/(sin|cos|tan|ln)/g, '\\$1 '), o = ''; for (let i = 0; i < t.length; i++) { if (t[i] === '^' && t[i + 1] === '(') { let d = 0, j = i + 1; for (; j < t.length; j++) { if (t[j] === '(') d++; if (t[j] === ')' && !--d) break; } o += '^{' + t.slice(i + 2, j) + '}'; i = j; } else if (t[i] === '^') { const m = /^-?(\d+|[a-zπ])/.exec(t.slice(i + 1)); if (m) { o += '^{' + m[0] + '}'; i += m[0].length; } else o += '^{\\text{ }}'; } else o += t[i]; } return o; };
/* 多項式 [常數, x, x², …] → 寫法 */
CF.poly = (c, v = 'x') => { let s = ''; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const m = Math.abs(a), sg = a < 0 ? '-' : s ? '+' : ''; s += sg + (m === 1 && i ? '' : m) + (i ? v + (i > 1 ? `^${i > 9 ? `{${i}}` : i}` : '') : ''); } return s || '0'; };
CF.ev = (c, x) => c.reduceRight((s, a) => s * x + a, 0);
}
