/* 【read.js】把題目改成念得出來的中文：算式照台灣老師的念法。MH.speak(文字) → [小段, …]，小段是 {t: 要念的字, p: 後面停多久} */
{
const D = '零一二三四五六七八九', four = n => { let s = '', z = 0; for (const [u, k] of [['千', 1000], ['百', 100], ['十', 10], ['', 1]]) { const d = Math.floor(n / k) % 10; if (d) { if (z && s) s += '零'; z = 0; s += (d === 1 && k === 10 && !s ? '' : D[d]) + u; } else z = 1; } return s; };
const zh = n => { n = String(n).replace(/^0+(?=\d)/, ''); if (n.length > 16) return [...n].map(c => D[c]).join(''); let s = '', u = ['', '萬', '億', '兆'], P = []; while (n) { P.unshift(+n.slice(-4)); n = n.slice(0, -4); } P.forEach((v, i) => { const k = P.length - 1 - i; if (v) { if (s && v < 1000) s += '零'; let f = four(v); if (s && v >= 10 && v < 20) f = '一' + f; s += f + u[k]; } }); return s || '零'; };
const num = t => { const [a, b] = t.split('.'); return zh(a || '0') + (b ? '點' + [...b].map(c => D[c]).join('') : ''); };
const GK = { alpha: 'alpha', beta: 'beta', gamma: 'gamma', theta: 'theta', phi: 'phi', omega: 'omega', mu: 'mu', sigma: 'sigma', lambda: 'lambda', Delta: 'delta', Omega: 'omega', delta: 'delta', pi: 'pi' };
const FN = { sin: 'sine', cos: 'cosine', tan: 'tangent', log: 'log', ln: 'L N', cot: 'cotangent', sec: 'secant', csc: 'cosecant' };
const OP = { times: '乘以', div: '除以', ne: '不等於', neq: '不等於', le: '小於等於', leq: '小於等於', ge: '大於等於', geq: '大於等於', approx: '大約是', pm: '正負', mp: '負正', perp: '垂直', parallel: '平行', cap: '交集', cup: '聯集', in: '屬於', sim: '相似於', cong: '全等於', infty: '無限大', to: '趨近於', Rightarrow: '所以', rightarrow: '到', Leftrightarrow: '也就是', circ: '度', prime: '撇', cdots: '一直到', dots: '一直到', ldots: '一直到', mid: '整除', angle: '角', triangle: '三角形', square: '正方形', therefore: '所以', propto: '正比於', lt: '小於', gt: '大於', equiv: '恆等於' };
const REL = { '=': '等於', '<': '小於', '>': '大於', ':': '比' };
/* ---------- 讀 TeX ---------- */
function lex(s) { return s.match(/\\[a-zA-Z]+|\\.|\d+(?:\.\d+)?|\.\d+|[^\s]/g) || []; }
function parse(s) {
  const L = lex(s); let i = 0;
  const grp = () => { if (L[i] === '{') { i++; const g = seq('}'); i++; return g; } return [one()]; };
  const opt = () => { if (L[i] !== '[') return null; i++; const g = seq(']'); i++; return g; };
  const env = () => { let n = ''; i++; while (L[i] !== '}') n += L[i++]; i++; return n; };
  function one() {
    const c = L[i++]; if (c == null) return { k: 'z' }; if (/^[\d.]+\d*$/.test(c) && /\d/.test(c)) return { k: 'n', t: c }; if (c === '{') { const g = seq('}'); i++; return { k: 'g', c: g }; }
    if (c === '\\frac' || c === '\\dfrac' || c === '\\tfrac') return { k: 'f', a: grp(), b: grp() }; if (c === '\\sqrt') { const n = opt(); return { k: 'r', n, c: grp() }; }
    if (c === '\\overline' || c === '\\vec' || c === '\\overrightarrow' || c === '\\widehat' || c === '\\overset' || c === '\\overparen') return { k: c.slice(1), c: grp() };
    if (c === '\\text' || c === '\\mathrm' || c === '\\operatorname' || c === '\\mathbf' || c === '\\boxed') return { k: 'text', c: grp() };
    if (c === '\\begin') { const n = env(), R = [[[]]]; while (L[i] && L[i] !== '\\end') { if (L[i] === '\\\\') { i++; R.push([[]]); } else if (L[i] === '&') { i++; R[R.length - 1].push([]); } else if (n === 'array' && R.length === 1 && R[0].length === 1 && !R[0][0].length && L[i] === '{') { i++; seq('}'); i++; } else R[R.length - 1][R[R.length - 1].length - 1].push(sup(one())); } i++; env(); return { k: 'env', n, R }; }
    if (c === '\\left' || c === '\\right' || c === '\\big' || c === '\\Big' || c === '\\limits' || c === '\\displaystyle') { if (c === '\\right' && L[i] === '.') i++; else if (c === '\\left' && L[i] === '.') i++; return i < L.length ? one() : { k: 'z' }; }
    if (/^\\[,;!: ]$/.test(c) || c === '\\quad' || c === '\\qquad') return { k: 'z' }; return { k: 's', t: c };
  }
  const sup = x => { while (L[i] === '^' || L[i] === '_' || L[i] === "'") { const o = L[i++]; if (o === "'") x = Object.assign({}, x, { q: 1 }); else x = Object.assign({}, x, { [o === '^' ? 'up' : 'dn']: grp() }); } return x; };
  function seq(end) { const o = []; while (i < L.length && L[i] !== end) { if (L[i] === '}' || L[i] === ']' && end === ']') break; o.push(sup(one())); } return o; }
  return seq(null);
}
/* ---------- 念出來 ---------- 小段之間用 | 分開，停頓用 ， */
const flat = a => a.map(x => x.k === 'g' ? flat(x.c) : x.k === 'n' || x.k === 's' ? x.t : '').join(''), simple = a => a.length === 1 && !a[0].up && (a[0].k === 'n' || a[0].k === 's' || a[0].k === 'g' && simple(a[0].c));
const isOp = x => !x || x.k === 's' && !x.up && (/^[=<>+\-*/(,:|[]$/.test(x.t) || /^\\(times|div|le|ge|ne|neq|leq|geq|approx|pm|cdot|to|Rightarrow|cap|cup|perp|parallel|cdots|sim|cong|in)$/.test(x.t));
function pw(u, base) { // 次方的念法
  const s = flat(u); if (s === '\\circ') return '度'; if (s === '\\prime' || s === "'") return '撇'; if (s === '2') return '平方'; if (s === '3') return '立方'; if (s === '-1' && /^[fghFG]$/.test(base)) return '反函數'; return `的|${say(u)}|次方`;
}
const sy = (x, t) => !!x && x.k === 's' && x.t === t && !x.up && !x.dn;
function say(a) {
  const o = []; const put = t => o.push(t);
  for (let i = 0; i < a.length; i++) {
    let pi = i - 1; while (pi >= 0 && a[pi].k === 'z') pi--; const x = a[i], pv = a[pi], nx = a[i + 1]; let t = '';
    const nz = j => { while (a[j] && a[j].k === 'z') j++; return j; };
    if (x.k === 'z') continue;
    if (sy(x, '+') && sy(nx, '\\cdots')) { if (sy(a[i + 2], '+')) { put('一直加到'); i += 2; } else { put('一直加下去'); i++; } continue; }
    if (x.k === 'n') { t = num(x.t); if (nx && nx.k === 's' && nx.t === '\\%') { t = '百分之|' + t; i++; } if (nx && nx.k === 'overline') { t += '|循環|' + [...flat(nx.c)].map(c => D[c] || c).join(''); i++; if (!/\./.test(x.t)) t = t.replace('|循環', '點|循環'); } }
    else if (x.k === 'g') t = say(x.c);
    else if (x.k === 'f') t = `${say(x.b)}|分之|${say(x.a)}`;
    else if (x.k === 'r') t = `${x.n ? (flat(x.n) === '3' ? '三次' : say(x.n) + '|次') : ''}根號|${say(x.c)}`;
    else if (x.k === 'vec' || x.k === 'overrightarrow') t = say(x.c) + '|向量';
    else if (x.k === 'overline') t = /^[A-Z]{2}$/.test(flat(x.c)) ? '線段|' + say(x.c) : /^\d+$/.test(flat(x.c)) ? '循環|' + [...flat(x.c)].map(c => D[c]).join('') : say(x.c) + '|的共軛';
    else if (x.k === 'widehat' || x.k === 'overparen') t = '弧|' + say(x.c);
    else if (x.k === 'text') { t = flat(x.c); if (t === 'Var') t = '變異數'; }
    else if (x.k === 'env') { const r = x.R.filter(r => r.some(c => c.length)); t = x.n === 'cases' || x.n === 'array' ? '聯立，' + r.map(r => r.map(say).join('，')).join('，') : (x.n === 'vmatrix' ? '行列式，' : '矩陣，') + r.map((r, j) => `第${D[j + 1]}列，` + r.map(say).join('，')).join('，'); }
    else if (x.k === 's') {
      const c = x.t;
      if (c === '|') { // 絕對值或長度
        let j = i + 1; while (a[j] && !(a[j].k === 's' && a[j].t === '|')) j++; if (a[j] && j > i + 1) { const inn = a.slice(i + 1, j), v = inn.some(z => z.k === 'vec' || z.k === 'overrightarrow'); t = v ? `${say(inn)}|的長度` : `絕對值|${say(inn)}`; if (a[j].up) t += (v ? '|的|' : '|的|') + pw(a[j].up, ''); i = j; o.push(t); continue; } t = '給定'; }
      else if (c === '(' || c === '[' || c === '\\{') { // 括號：坐標念成逗號，函數的括號不念
        let d = 1, j = i + 1; for (; a[j]; j++) { if (a[j].k === 's' && /^(\(|\[|\\\{)$/.test(a[j].t)) d++; if (a[j].k === 's' && /^(\)|\]|\\\})$/.test(a[j].t) && !--d) break; }
        const inn = a.slice(i + 1, j); if (inn.length === 1 && inn[0].k === 'env') { o.push(say(inn)); i = j < a.length ? j : a.length; continue; } const co = inn.some(z => z.k === 's' && z.t === ','), fnc = pv && (pv.k === 's' && /^[fghEPFG]$/.test(pv.t) || pv.k === 'text' || pv.k === 's' && FN[pv.t.slice(1)]); let up = a[j] && a[j].up ? pw(a[j].up, '') : ''; const q = a[j] && a[j].q;
        if (!co && !fnc && !up && !q && inn.length === 2 && sy(inn[0], '-')) { o.push(say(inn)); i = j; continue; } if (co) { const S = []; let b = []; for (const z of inn) { if (z.k === 's' && z.t === ',') { S.push(b); b = []; } else b.push(z); } S.push(b); t = '，' + S.map(say).join('，') + '，'; }
        else t = (fnc ? '' : '括號|') + say(inn) + (inn.length > 1 && up && !fnc ? '，' : ''); if (up) t += '|' + (/^的/.test(up) ? up : '的|' + up); if (q) t += '|的補集'; if (!fnc && !co) t += '，'; if (fnc && a[nz(j + 1)] && !isOp(a[nz(j + 1)])) t += '，'; i = j; o.push(t); continue; }
      else if (c === ')' || c === ']' || c === '\\}') t = '';
      else if (c === '+') t = isOp(pv) ? '正' : '加'; else if (c === '-') t = isOp(pv) ? '負' : '減';
      else if (REL[c]) t = REL[c]; else if (c === '?') t = '多少'; else if (c === '□') t = '空格'; else if (c === ',' || c === ';') t = '，'; else if (c === '/') t = '除以'; else if (c === '!') t = '階乘'; else if (c === '\\%') t = '百分比';
      else if (c === '\\cdot') t = pv && (pv.k === 'vec' || pv.k === 'overrightarrow') || pv && pv.k === 's' && pv.t === ')' && nx && nx.k === 's' && nx.t === '(' ? '內積' : '乘以';
      else if (c === '\\times' && pv && (pv.k === 'vec' || pv.k === 'overrightarrow') && nx && (nx.k === 'vec' || nx.k === 'overrightarrow')) t = '外積';
      else if (c === '\\circ') t = '合成';
      else if (c === '\\sum') { const dn = x.dn ? say(x.dn).replace('等於', '從') : ''; t = `sigma|${dn}|到|${x.up ? say(x.up) : ''}，`; o.push(t); continue; }
      else if (c === '\\lim') { t = `極限，${x.dn ? say(x.dn) : ''}，`; o.push(t); continue; }
      else if (FN[c.slice(1)] && c[0] === '\\') { t = FN[c.slice(1)]; if (x.dn) t += `|以|${say(x.dn)}|為底|`; if (x.up) { const s = flat(x.up); t += s === '-1' ? '|反函數' : '|' + pw(x.up, ''); } o.push(t); continue; }
      else if (GK[c.slice(1)] && c[0] === '\\') t = GK[c.slice(1)];
      else if ((c === 'C' || c === 'P' || c === 'H') && x.up && x.dn) { o.push(`${c}|${say(x.up)}|取|${say(x.dn)}`); continue; }
      else if (OP[c.slice(1)] && c[0] === '\\') t = OP[c.slice(1)];
      else if (/^[a-zA-Z]$/.test(c)) t = c; else if (/[\u4e00-\u9fffα-ωπ°△∠]/.test(c)) t = { θ: 'theta', π: 'pi', '°': '度', '△': '三角形', '∠': '角' }[c] || c; else t = '';
    }
    if (x.dn && !(x.k === 's' && /^[=<>]$/.test(x.t))) t += '|' + say(x.dn); if (x.up) { const p = pw(x.up, x.t || ''); t += '|' + p; } if (x.q) t += /^[A-Z]$/.test(x.t || '') ? '|撇' : '|撇';
    if (x.k === 'f' && nx && !isOp(nx) && nx.k !== 'z' && !(nx.k === 's' && /^[),|\]]$/.test(nx.t))) t += '|的'; if (t) put(t);
  }
  return o.join('|');
}
const MEAS = /^(個|排|袋|件|顆|張|次|倍|位|人|天|年|元|片|根|枚|點|條|段|塊|杯|盒|本|公分|公尺|公里|公斤|公升|小時|分鐘|秒|邊|頁|題|種|組|列|行|球|場|支|包|匙|盞|階|球|層|隊|班|月|週|格|步|圈|站|間|台|單位|份|毫米|弧|平方|項|項|數|面|股|根|球)/;
/* 整句：文字照標點切，算式念成字 */
function text(t) {
  t = String(t == null ? '' : t).replace(/<table[\s\S]*?<\/table>/g, '').replace(/<\/?[a-z][^<>$]*>/gi, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); let o = ''; const P = t.split('$');
  P.forEach((s, i) => { if (i % 2) { let r = say(parse(s)); const nx = (P[i + 1] || '').trim(); if (s.trim() === '2' && MEAS.test(nx) && !/第\s*$/.test(P[i - 1])) r = '兩'; if (s.trim() === '-') r = '負'; o += '|' + r + '|'; } else o += s.replace(/\d+(\.\d+)?/g, (m, _, at) => '|' + (m === '2' && MEAS.test(s.slice(at + 1).trim()) && !/第\s*$/.test(s.slice(0, at)) ? '兩' : num(m)) + '|').replace(/=/g, '|等於|').replace(/~|～/g, '到').replace(/×/g, '|乘以|').replace(/÷/g, '|除以|').replace(/[＋+]/g, '|加|').replace(/[−－]/g, '|負|').replace(/＝/g, '|等於|').replace(/→/g, '，').replace(/²/g, '|平方|').replace(/°/g, '|度|').replace(/%/g, '|百分比|').replace(/□/g, '|空格|').replace(/[（(]/g, '，').replace(/[)）]/g, '，'); }); return o;
}
function speak(t) {
  const out = []; for (const s of text(t).replace(/\n/g, '。').split(/([，。？！、：；…「」『』,.?!:;]+)/)) {
    if (/^[，。？！、：；…「」『』,.?!:;]*$/.test(s)) { if (out.length) out[out.length - 1].p = Math.max(out[out.length - 1].p, /[。？！；]/.test(s) ? 2 : s ? 1 : 0); continue; }
    for (const w of s.split('|')) { const v = w.replace(/\s+/g, ' ').trim(); if (v) out.push({ t: v, p: 0 }); }
  } return out;
}
Object.assign(MH, { speak, texZh: s => say(parse(s)).split('|').filter(Boolean).join(' '), numZh: zh });
}
