/* 【paper.js】直式計算紙：＋ － × ÷ 都在格子上用筆算。
   build() 算出每一格的正確數字、「一起算」的步驟、常見錯誤的說明；W.paper 負責畫和檢查。 */
{
const { $, $$, esc, dig, S, wait, Ink, W } = MF;
const PL = ['個位', '十位', '百位', '千位', '萬位', '十萬位', '百萬位'], PD = ['十分位', '百分位', '千分位'];
const place = (i, dp) => i < dp ? PD[dp - 1 - i] : PL[i - dp]; // i：從右邊數來第幾格
const nd = n => String(n).length;

/* 加、減、乘、除：a、b 都先當整數算，da、db、dp 是小數點後有幾位 */
function build(op, a, b, o = {}) {
  const P = { op, rows: [], steps: [], exp: {}, need: [], opt: [], names: {}, diag: () => '' };
  const cell = (key, d, name, need) => { P.exp[key] = d; P.names[key] = name; (need ? P.need : P.opt).push(key); return { key }; };
  if (op === '+' || op === '-') {
    const nums = Array.isArray(b) ? [a, ...b] : [a, b], dps = o.dps || nums.map(() => 0), dp = Math.max(...dps), V = nums.map((n, i) => n * 10 ** (dp - dps[i]));
    const sum = op === '+' ? V.reduce((x, y) => x + y) : V[0] - V[1], w = Math.max(...V.map(nd), dp + 1) + 1, res = dig(sum).reverse(); while (res.length <= dp) res.push(0);
    P.cols = w; P.dp = dp; P.dotIn = 'r'; const T = i => V.map(v => Math.floor(v / 10 ** i) % 10);
    const car = [0]; for (let i = 0; i < w; i++) car.push(op === '+' ? Math.floor((T(i).reduce((x, y) => x + y) + car[i]) / 10) : T(i)[0] - car[i] < T(i)[1] ? 1 : 0);
    if (op === '+') P.rows.push({ h: .56, note: 1, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c; return i > 0 && i < w - (car[w - 1] ? 0 : 1) ? { key: 'c' + i, small: 1 } : {}; }) });
    else P.rows.push({ h: .56, borrow: 1, cells: Array.from({ length: w }, (_, c) => ({ bor: w - 1 - c })) });
    V.forEach((v, k) => { const s = String(nums[k]).padStart(dps[k] + 1, '0'), sh = dp - dps[k];
      P.rows.push({ sign: k === V.length - 1 ? (op === '+' ? '＋' : '－') : '', line: k === V.length - 1, top: k === 0, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c - sh; return { t: i >= 0 && i < s.length ? s[s.length - 1 - i] : '', dot: dps[k] > 0 && i === dps[k], tap: op === '-' && k === 0 ? w - 1 - c : null, i: w - 1 - c }; }) }); });
    P.rows.push({ ans: 1, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c; if (i === w - 1 && !(op === '+')) return {}; return { ...cell('r' + i, i < res.length ? res[i] : null, place(i, dp), 1), gap: dp ? i : null }; }) });
    P.order = Array.from({ length: w }, (_, i) => 'r' + i);
    const n = Math.max(res.length, ...V.map(nd));
    for (let i = 0; i < n; i++) { const t = T(i), c0 = car[i], pn = place(i, dp);
      if (op === '+') { const has = V.filter(v => nd(v) > i).length || i <= dp, s = t.reduce((x, y) => x + y) + c0; if (!has && !c0) continue; if (!has) { P.steps.push({ keys: ['r' + i], ask: `${pn}只有進位過來的 ${c0}，直接寫下來。`, tell: `${pn}寫 ${c0}。` }); continue; }
        const ex = t.filter((x, k) => nd(V[k]) > i || i <= dp).join(' ＋ ') + (c0 ? ` ＋ 進位的 ${c0}` : '');
        P.steps.push({ keys: ['r' + i], ask: `${pn}：${ex} ＝ ？`, tell: `${ex} ＝ ${s}，${pn}寫 ${s % 10}${s >= 10 ? `，進 ${Math.floor(s / 10)} 到${place(i + 1, dp)}` : ''}。`, carry: s >= 10 ? ['c' + (i + 1), Math.floor(s / 10)] : null });
      } else { const top = t[0] - c0, br = car[i + 1], v = top + br * 10 - t[1]; if (i >= res.length && i >= nd(V[1]) && top <= 0) continue; if (i >= res.length) { P.steps.push({ keys: [], ask: `${pn}：${top} － ${t[1]} ＝ 0，最前面的 0 不用寫。`, tell: '' }); continue; }
        P.steps.push({ keys: ['r' + i], borrow: br ? i + 1 : null, ask: br ? `${pn}：${top} 不夠減 ${t[1]}，點一下${place(borFrom(V[0], i, dp), dp)}，借 1 過來。` : `${pn}：${c0 ? `借走 1 剩 ${top}，` : ''}${top} － ${t[1]} ＝ ？`, ask2: br ? `${pn}：借 1 就是多 10 個，${top + 10} － ${t[1]} ＝ ？` : '', tell: `${br ? top + 10 : top} － ${t[1]} ＝ ${v}，${pn}寫 ${v}。` }); }
    }
    P.diag = (k, g) => { const i = +k.slice(1), t = T(i), pn = place(i, dp); if (g == null) return `${pn}還空著，把它算完。`;
      if (op === '+') { const s = t.reduce((x, y) => x + y); if (car[i] && g === s % 10) return `${pn}差一點點！想想看：有沒有加上進位的 ${car[i]}？`; return `${pn}再算一次：${t.join(' ＋ ')}${car[i] ? ' ＋ 進位的 ' + car[i] : ''}。`; }
      if (t[1] > t[0] && g === t[1] - t[0]) return `${pn}是上面減下面。上面不夠減的時候，要先跟${place(i + 1, dp)}借 1。`; if (car[i] && g === (t[0] + 10 - t[1]) % 10) return `${pn}差一點點！它剛剛被借走 1 了，記得少 1。`; return `${pn}再算一次，看看夠不夠減。`; };
    P.val = sum; P.car = car; P.V = V;
  }
  if (op === '*') {
    const da = o.da || 0, db = o.db || 0, dp = da + db, B = dig(b).reverse(), A = dig(a).reverse(), res = dig(a * b).reverse(); while (res.length <= dp) res.push(0); const w = Math.max(res.length, nd(a) + 1, nd(b) + 1, da + 2, db + 2) + (o.wide ? 1 : 0); P.cols = w; P.dp = dp; P.dotIn = 'r';
    const put = (n, d, sign, line) => { const s = String(n).padStart(d + 1, '0'); P.rows.push({ sign, line, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c; return { t: i < s.length ? s[s.length - 1 - i] : '', dot: d > 0 && i === d }; }) }); };
    put(a, da); put(b, db, '×', 1); const multi = B.length > 1, carryOf = (d) => { const c = [0]; A.forEach((x, i) => c.push(Math.floor((x * d + c[i]) / 10))); return c; };
    const line = (d, j, pre) => { const c = carryOf(d); A.forEach((x, i) => { const s = x * d + c[i], last = i === A.length - 1, keys = [pre + (i + j)]; if (last && s >= 10) keys.push(pre + (i + j + 1)); if (last && s === 0 && A.length > 1) return;
      P.steps.push({ keys, ask: `${i ? '再算 ' : ''}${d} × ${x}${c[i] ? ` ＋ 進位的 ${c[i]}` : ''} ＝ ？${i === 0 && j ? `（${B[j]} 在${PL[j]}，從${PL[j]}開始寫）` : ''}`, tell: `${d} × ${x} ＝ ${d * x}${c[i] ? `，加進位的 ${c[i]} 是 ${s}` : ''}${last ? `，寫 ${s}` : s >= 10 ? `，寫 ${s % 10}，進 ${Math.floor(s / 10)}` : `，寫 ${s}`}。` }); }); };
    if (multi) { B.forEach((d, j) => { if (!d) return; const p = dig(a * d).reverse(), lastR = j === B.length - 1; P.rows.push({ part: 1, line: lastR, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c - j; return i >= 0 && i < p.length ? cell(`p${j}_${i + j}`, p[i], `第 ${j + 1} 排`, 0) : {}; }) }); line(d, j, `p${j}_`); }); }
    P.rows.push({ ans: 1, cells: Array.from({ length: w }, (_, c) => { const i = w - 1 - c; return i < res.length + (w > res.length ? 1 : 0) ? { ...cell('r' + i, i < res.length ? res[i] : null, PL[i] || '', 1), gap: dp ? i : null } : {}; }) });
    if (multi) P.steps.push({ keys: res.map((_, i) => 'r' + i), ask: '最後把上面幾排加起來，從右邊開始加。', tell: `加起來是 ${a * b}。` }); else line(b, 0, 'r');
    P.order = multi ? [...P.opt.slice().sort((x, y) => x.split('_')[0] === y.split('_')[0] ? x.split('_')[1] - y.split('_')[1] : x < y ? -1 : 1), ...res.map((_, i) => 'r' + i)] : res.map((_, i) => 'r' + i);
    P.diag = (k, g) => { if (g == null) return '還有格子空著，把它算完。'; if (k[0] === 'p') { const [j, i] = k.slice(1).split('_').map(Number), d = B[j], c = carryOf(d), x = A[i - j]; if (x != null) return c[i - j] && g === (x * d) % 10 ? `${d} × ${x} 之後，有沒有加上進位的 ${c[i - j]}？` : `這一排是 ${a} × ${d}。${d} × ${x} 再算一次。`; return `這一排是 ${a} × ${d}，再看看最前面。`; }
      if (multi) return '上面每一排都對了嗎？再把它們從右邊加一次。'; const i = +k.slice(1), c = carryOf(b), x = A[i]; if (x == null) return '最前面的進位別忘了寫下來。'; return c[i] && g === (x * b) % 10 ? `${b} × ${x} 之後，有沒有加上進位的 ${c[i]}？` : `${b} × ${x} 再算一次${c[i] ? `，記得加進位的 ${c[i]}` : ''}。`; };
    P.val = a * b;
  }
  if (op === '/') { // a ÷ b；a 可以在後面補 0（o.dp：商到小數第幾位、o.da：被除數本來有幾位小數）
    const da = o.da || 0, dp = Math.max(o.dp || 0, da), N = a * 10 ** (dp - da), D = dig(N); while (D.length <= dp) D.unshift(0); const n = D.length, dv = dig(b), q = Math.floor(N / b), Q = String(q).padStart(n, '0').split('').map(Number); let lead = Q.findIndex(x => x); if (lead < 0) lead = n - 1; if (dp && lead > n - 1 - dp) lead = n - 1 - dp;
    P.cols = dv.length + n; P.dv = dv.length; P.div = 1; P.dp = dp; P.dotIn = 'q'; const off = dv.length;
    P.rows.push({ ans: 1, cells: [...dv.map(() => ({})), ...D.map((_, c) => ({ ...cell('q' + c, c >= lead ? Q[c] : null, '商', 1), gap: dp ? n - 1 - c : null }))] });
    P.rows.push({ dvd: 1, cells: [...dv.map((d, c) => ({ t: d, dv: 1 })), ...D.map((d, c) => ({ t: d, dot: dp > 0 && n - 1 - c === dp, add: n - 1 - c < dp - da, first: c === 0 }))] });
    let r = 0; const st = []; let cur = 0, start = lead;
    for (let c = 0; c < n; c++) { cur = r * 10 + D[c]; const qd = Math.floor(cur / b); if (c >= lead) st.push({ c, cur, qd, pr: qd * b, rem: cur - qd * b }); r = cur - qd * b; }
    const real = st.filter(x => x.qd > 0); P.rem = r; const nz = real.length ? real : [st[st.length - 1]];
    nz.forEach((x, k) => { const next = nz[k + 1], pr = dig(x.pr), base = off + x.c, row = (tag, val, end, line) => { const s = String(val); P.rows.push({ line, sub: tag[0] === 's', cells: Array.from({ length: P.cols }, (_, c) => { const i = end - c; return i >= 0 && i < s.length ? cell(`${tag}_${c}`, +s[s.length - 1 - i], tag[0] === 's' ? '乘出來的' : '減完剩下的', 0) : {}; }) }); return Array.from({ length: s.length }, (_, i) => `${tag}_${end - i}`); };
      if (!(x.qd === 0)) { const ks = row('s' + k, x.pr, base, 1); const endc = next ? next.c : n - 1, val = next ? next.cur : P.rem, kr = row('t' + k, val, off + endc, 0);
        P.steps.push({ keys: ['q' + x.c], ask: k === 0 ? `先看 ${x.cur}：${x.cur} 裡面有幾個 ${b}？寫在上面對齊的位置。` : `${x.cur} 裡面有幾個 ${b}？`, tell: `${b} × ${x.qd} ＝ ${x.pr}，最接近 ${x.cur} 又不超過，所以寫 ${x.qd}。` });
        P.steps.push({ keys: ks, ask: `${b} × ${x.qd} ＝ ？寫在 ${x.cur} 的下面。`, tell: `${b} × ${x.qd} ＝ ${x.pr}。` });
        const zs = st.filter(y => y.c > x.c && (next ? y.c < next.c : true) && y.qd === 0).map(y => 'q' + y.c);
        P.steps.push({ keys: kr, ask: next || endc > x.c ? `${x.cur} － ${x.pr} ＝ ${x.rem}，再把後面的數字拿下來，變成多少？` : `${x.cur} － ${x.pr} ＝ ？`, tell: next || endc > x.c ? `剩 ${x.rem}，把後面的數字拿下來，變成 ${val}。` : `剩下 ${val}。` });
        if (zs.length) P.steps.push({ keys: zs, ask: `拿下一位數字以後還不夠分，商的那一位要寫 0。`, tell: `不夠分的位置寫 0。` });
      } else P.steps.push({ keys: ['q' + x.c], ask: `${x.cur} 不夠分給 ${b}，商寫 0。`, tell: '商是 0。' }); });
    if (o.rem) for (const k of Object.keys(P.exp)) if (k.startsWith('t' + (nz.length - 1) + '_')) { P.opt.splice(P.opt.indexOf(k), 1); P.need.push(k); }
    P.order = P.steps.flatMap(s => s.keys); P.q = q; P.val = q;
    P.diag = (k, g) => { if (k[0] === 'q') { const c = +k.slice(1), x = st.find(y => y.c === c); if (!x) return `商要對齊。先看被除數的前面幾位，夠不夠分給 ${b}？不夠就再多看一位。`; if (g == null) return `商還有一位沒寫。${x.qd === 0 ? `不夠分的位置要寫 0。` : ''}`; if (g * b > x.cur) return `${b} × ${g} ＝ ${g * b}，超過 ${x.cur} 了，試小一點的數。`; return `${b} × ${g} ＝ ${g * b}，${x.cur} 還可以再分，試大一點的數。`; }
      const s = nz[+k[1]]; if (!s) return '再算一次。'; return k[0] === 's' ? `這裡寫 ${b} × ${s.qd} 的答案。` : `這裡是 ${s.cur} － ${s.pr}，剩下的再跟後面拿下來的數字放在一起。`; };
  }
  return P;
}
function borFrom(v, i, dp) { let j = i + 1; while (Math.floor(v / 10 ** j) % 10 === 0 && j < 9) j++; return j; } // 要借的那一位是 0 就再往前找

/* ---------- 畫出來 ---------- */
W.paper = (host, q, api) => {
  const p = q.p, P = build(p.op, p.a, p.b, p), el = document.createElement('div'); el.className = 'paper' + (P.div ? ' div' : ''); el.style.setProperty('--cols', P.cols);
  if (P.div) el.style.setProperty('--dv', P.dv);
  const wrong = p.wrong; // 找錯題：已經寫好、其中一格是錯的
  el.innerHTML = P.rows.map((r, ri) => `<div class="pr${r.line ? ' ln' : ''}${r.h ? ' sm' : ''}${r.note ? ' note' : ''}${r.dvd ? ' dvd' : ''}${r.ans ? ' ans' : ''}">${r.cells.map((c, ci) => {
    const cls = ['pc'], sgn = ci === 0 && r.sign ? `<em class="sg">${r.sign}</em>` : ''; if (c.key) cls.push('w'); if (c.small) cls.push('s'); if (c.dv) cls.push('dv'); if (c.first) cls.push('fst'); if (c.add) cls.push('add');
    return `<span class="${cls.join(' ')}"${c.key ? ` data-k="${c.key}"` : ''}${c.bor != null ? ` data-bor="${c.bor}"` : ''}>${sgn}${c.tap != null && c.t !== '' ? `<button type="button" class="tp" data-tap="${c.tap}">${c.t}</button>` : c.t != null ? c.t : ''}${c.dot ? '<b class="dt"></b>' : ''}${c.gap > 0 && c.gap < P.cols ? `<button type="button" class="gp" data-gap="${c.gap}" aria-label="把小數點放這裡"></button>` : ''}</span>`; }).join('')}</div>`).join('');
  if (P.div && P.rem != null && q.p.rem !== 0) el.classList.add('hasrem');
  host.appendChild(el); const cells = $$('[data-k]', el).map(e => ({ el: e, key: e.dataset.k, name: P.names[e.dataset.k] || '進位' })); let dot = null, bor = {}; // bor[i]=1：第 i 位被借走 1
  const row = document.createElement('div'); row.className = 'padrow'; host.appendChild(row);
  const ink = new Ink(el, cells, { order: P.order, pad: row, on: k => { api.changed(); if (G) stepCheck(); } });
  const cur = i => Math.floor(P.V[0] / 10 ** i) % 10 - (bor[i] || 0);
  function paintBor() { $$('[data-bor]', el).forEach(x => { const i = +x.dataset.bor, b = bor[i] || 0, got = bor[i + 1] ? 10 : 0; x.innerHTML = b || got ? `<i class="bo">${Math.floor(P.V[0] / 10 ** i) % 10 - b + got}</i>` : ''; }); $$('[data-tap]', el).forEach(x => { const i = +x.dataset.tap; x.classList.toggle('cut', !!(bor[i] || bor[i + 1])); }); }
  function borrow(i) { // 點上面的數字：借 1 給右邊那一位；再點一次還回去
    if (i < 1) { api.tip('個位是最右邊，右邊沒有人要跟它借喔。'); return; }
    if (bor[i]) { if (bor[i - 1] && !(Math.floor(P.V[0] / 10 ** (i - 1)) % 10)) delete bor[i - 1]; delete bor[i]; S.take(); paintBor(); return; }
    const have = Math.floor(P.V[0] / 10 ** i) % 10 + (bor[i + 1] ? 10 : 0); if (have < 1) { api.tip(`這一位是 0，沒有東西可以借。先點更前面的數字，借 1 過來。`); S.hmm(); return; }
    bor[i] = 1; S.ten(); paintBor(); if (G) stepShow();
  }
  if (p.op === '-') el.classList.add('sub');
  function paintDot() { $$('[data-gap]', el).forEach(x => x.classList.toggle('on', +x.dataset.gap === dot)); }
  el.addEventListener('click', e => { if (ink.lock) return; const t = e.target.closest('[data-tap]'); if (t) return borrow(+t.dataset.tap); const g = e.target.closest('[data-gap]'); if (g) { const v = +g.dataset.gap; dot = dot === v ? null : v; S.put(); paintDot(); api.changed(); } });
  if (P.dp) el.classList.add('dec');
  const ansKeys = P.need;
  let rem = null; // 有餘數：最後一排就是餘數
  function values() { return Object.fromEntries(cells.map(c => [c.key, ink.val(c.key)])); }
  function check() {
    const v = values(), bad = []; const lead0 = k => P.exp[k] == null && v[k] === 0 && !P.dp; // 最前面多寫 0 不算錯
    for (const k of P.need) if (v[k] !== P.exp[k] && !(v[k] == null && P.exp[k] == null) && !lead0(k)) bad.push(k);
    for (const k of P.opt) if (k[0] !== 'c' && v[k] != null && v[k] !== P.exp[k]) bad.push(k);
    for (const c of cells) { c.el.classList.toggle('bad', bad.includes(c.key)); }
    if (bad.length) { const o = [...(P.div ? P.steps.flatMap(s => s.keys) : P.order), ...bad], f = o.find(k => bad.includes(k)); return { ok: false, msg: P.diag(f, v[f]), key: f }; }
    if (P.dp && dot !== P.dp) return { ok: false, msg: dot == null ? '數字都對了！最後一步：小數點要放在哪裡？點兩個數字中間的小點點。' : p.op === '*' ? `數字都對了，小數點再想想：兩個數的小數點後面，一共有 ${P.dp} 位。` : '數字都對了，小數點要跟上面的對齊。', near: 1 };
    return { ok: true };
  }
  /* ---------- 一起算 ---------- */
  let G = null; const gb = document.createElement('div'); gb.className = 'gstep'; gb.hidden = true; gb.setAttribute('aria-live', 'polite'); host.insertBefore(gb, el);
  function stepShow() { const s = P.steps[G.i]; if (!s) return; $$('.pc', el).forEach(x => x.classList.toggle('now', s.keys.includes(x.dataset.k))); const needB = s.borrow != null && !bor[s.borrow]; const t = needB ? s.ask : s.ask2 || s.ask; $$('[data-tap]', el).forEach(x => x.classList.toggle('hop', needB && +x.dataset.tap === borFrom(P.V[0], s.borrow - 1, P.dp)));
    if (needB) { let j = borFrom(P.V[0], s.borrow - 1, P.dp); while (bor[j] && j > s.borrow) j--; $$('[data-tap]', el).forEach(x => x.classList.toggle('hop', +x.dataset.tap === j)); }
    gb.innerHTML = `<b>${G.i + 1}／${P.steps.length}</b><span>${t}</span>`; api.say(t); if (!s.keys.length) { setTimeout(() => { if (G) { G.i++; G.i < P.steps.length ? stepShow() : stepEnd(); } }, 2600); } else if (s.keys.length && !needB) { const f = el.querySelector(`[data-k="${s.keys[0]}"]`); if (f && ink.key) ink.pickSel(s.keys[0]); f && f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); stepCheck(1); } }
  function stepCheck(quiet) { const s = P.steps[G.i]; if (!s || !s.keys.length) return; const v = values(); if (s.keys.some(k => v[k] == null)) return; const bad = s.keys.filter(k => v[k] !== P.exp[k]); if (bad.length) { bad.forEach(k => ink.map.get(k).el.classList.add('bad')); gb.innerHTML = `<b>${G.i + 1}／${P.steps.length}</b><span>${s.tell} 再寫一次看看。</span>`; if (!quiet || 1) { api.say(s.tell); } return; }
    s.keys.forEach(k => { ink.map.get(k).el.classList.remove('bad'); ink.map.get(k).el.classList.add('good'); }); if (s.carry && ink.map.get(s.carry[0]) && ink.val(s.carry[0]) == null) { ink.set(s.carry[0], s.carry[1], 1); } S.put(); G.i++; if (G.i < P.steps.length) setTimeout(() => G && stepShow(), 350); else stepEnd(); }
  function stepEnd() { $$('.pc', el).forEach(x => x.classList.remove('now')); G = null; gb.innerHTML = `<b>✓</b><span>${P.dp && dot !== P.dp ? '數字都算好了！最後點上小數點，再按「好了」。' : '算完了！按「好了」看看。'}</span>`; api.changed(); }
  const ob = {
    ready: () => ansKeys.some(k => ink.has(k)), before: () => ink.askUnclear(), check, P, ink,
    guide() { if (G) return; G = { i: 0 }; const v = values(); for (const k in v) if (v[k] != null && P.exp[k] !== undefined && v[k] !== P.exp[k]) ink.set(k, null, 1); while (G.i < P.steps.length - 1 && P.steps[G.i].keys.length && P.steps[G.i].keys.every(k => v[k] != null && v[k] === P.exp[k])) G.i++; gb.hidden = false; stepShow(); },
    canGuide: true,
    solve() { G = null; gb.hidden = true; for (const k in P.exp) ink.set(k, P.exp[k], 1); dot = P.dp || null; paintDot(); ink.freeze(); },
    tryIt(ok = 1) { const v = {}; for (const k in P.exp) if (P.exp[k] != null && k[0] !== 'c') v[k] = P.exp[k]; if (!ok) { const k = P.need.find(x => P.exp[x] != null); v[k] = (v[k] + 1) % 10; } this.fill(v, P.dp || null); },
    fill(v, d) { for (const k in v) ink.set(k, v[k], 1); if (d != null) dot = d; paintDot(); api.changed(); },
    freeze() { G = null; gb.hidden = true; $$('.pc', el).forEach(x => x.classList.remove('now', 'bad')); ink.freeze(); }, destroy() { ink.destroy(); }, mode() { ink.mode(); }
  };
  if (p.guide) setTimeout(() => ob.guide(), 500);
  return ob;
};
MF.paperBuild = build;

/* 找錯題：小迷糊算好的直式，有一格寫錯了，點出來 */
W.spot = (host, q, api) => {
  const p = q.p, P = build(p.op, p.a, p.b, p), bad = p.bad; const el = document.createElement('div'); el.className = 'paper spot' + (P.div ? ' div' : ''); el.style.setProperty('--cols', P.cols); if (P.div) el.style.setProperty('--dv', P.dv); let sel = null, fix = null;
  el.innerHTML = P.rows.filter(r => !r.h).map(r => `<div class="pr${r.line ? ' ln' : ''}${r.dvd ? ' dvd' : ''}${r.ans ? ' ans' : ''}">${r.cells.map((c, ci) => { const sgn = ci === 0 && r.sign ? `<em class="sg">${r.sign}</em>` : ''; const v = c.key ? (c.key === bad.k ? bad.v : P.exp[c.key]) : c.t; return `<span class="pc${c.dv ? ' dv' : ''}${c.first ? ' fst' : ''}">${sgn}${c.key && v != null ? `<button type="button" class="sp" data-s="${c.key}">${v}</button>` : v == null ? '' : v}</span>`; }).join('')}</div>`).join('');
  host.appendChild(el); const fx = document.createElement('div'); fx.className = 'fixrow'; host.appendChild(fx); let ink = null;
  el.onclick = e => { const b = e.target.closest('[data-s]'); if (!b || el.classList.contains('frozen')) return; S.tap(); sel = b.dataset.s; $$('.sp', el).forEach(x => x.classList.toggle('on', x === b)); if (ink) ink.destroy(); fx.innerHTML = '<span>這一格應該是</span><span class="inkbox one"><span class="pc w big"></span></span>'; ink = new Ink($('.inkbox', fx), [{ el: $('.pc', fx), key: 'x', name: '改成' }], { on: () => api.changed() }); api.changed(); };
  return { ready: () => sel && ink && ink.has('x'), before: () => ink && ink.askUnclear(), check() { if (sel !== bad.k) return { ok: false, msg: '這一格其實是對的喔。從右邊開始，一格一格算算看。' }; if (ink.val('x') !== P.exp[bad.k]) return { ok: false, msg: '找到了，就是這一格！再算一次應該寫多少。' + P.diag(bad.k, ink.val('x')) }; return { ok: true }; },
    solve() { $$('.sp', el).forEach(x => { x.classList.remove('on'); if (x.dataset.s === bad.k) { x.textContent = P.exp[bad.k]; x.classList.add('fixed'); } }); fx.innerHTML = ''; el.classList.add('frozen'); }, freeze() { this.solve(); }, destroy() { ink && ink.destroy(); }, mode() { ink && ink.mode(); }, tryIt(ok = 1) { el.querySelector(`[data-s="${bad.k}"]`).click(); ink.set('x', ok ? P.exp[bad.k] : (P.exp[bad.k] + 1) % 10); } };
};
}
