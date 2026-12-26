/* 【core.js】國高中版共用小工具：存檔、金幣、音效、亂數、數學排版。
   存檔：每一站的最好成績放 kg_best（mh-單元），和國小的 mf- 分開；設定放 kg_mh（只在這台）。金幣加進 kg_coins，和其他遊戲同一個錢包。 */
window.MH = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const cfg = () => obj(store.get('kg_mh', {})), setCfg = o => store.set('kg_mh', Object.assign(cfg(), o));
  const best = u => +obj(store.get('kg_best', {}))['mh-' + u] || 0;
  function setBest(u, v) { const b = obj(store.get('kg_best', {})), k = 'mh-' + u, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const allCoins = () => { const P = obj(store.get('phx2', {})); return Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + Math.max(0, Math.trunc(+((P[a] || {}).coins) || 0)), 0); };
  const addCoins = n => store.set('kg_coins', Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + n);

  /* ---------- 亂數（檢查程式可以換成固定的） ---------- */
  let rnd = Math.random;
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)];
  const RN = (a, b) => { let v; do v = R(a, b); while (!v); return v; }; // 不要 0
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a), lcm = (a, b) => Math.abs(a / gcd(a, b) * b);
  const fact = n => n < 2 ? 1 : n * fact(n - 1), nCr = (n, r) => r < 0 || r > n ? 0 : Math.round(fact(n) / fact(r) / fact(n - r)), nPr = (n, r) => Math.round(fact(n) / fact(n - r));
  const rd = (x, p = 4) => +(+x).toFixed(p);

  /* ---------- 音效 ---------- */
  let ac = null;
  const AC = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function tone(seq) {
    if (cfg().mute) return;
    try { AC(); let t = ac.currentTime; for (const [f, d, type = 'sine', v = .1] of seq) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .75; } } catch (e) {}
  }
  const S = { tap: () => tone([[520, .05, 'sine', .06]]), put: () => tone([[440, .05], [587, .07]]), tick: () => tone([[760, .025, 'sine', .035]]), ok: () => tone([[587, .1], [880, .22]]), hmm: () => tone([[330, .12], [294, .16]]), win: () => tone([[440, .12], [587, .12], [740, .12], [880, .34]]) };

  /* ---------- 排版：文字裡的 $…$ 是數學式 ---------- */
  const tc = {};
  const up = s => { let o = '', i = 0; while (i < s.length) { if ((s[i] === '^' || s[i] === '_') && s[i + 1] === '{') { let d = 0, j = i + 1; do { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } while (d && j < s.length); o += s.slice(i, j).replace(/\\frac/g, '\\tfrac'); i = j; } else if (s.startsWith('\\frac', i)) { o += '\\dfrac'; i += 5; } else o += s[i++]; } return o; }; // 次方裡的分數用小的
  const tex = s => tc[s] || (tc[s] = window.katex ? katex.renderToString(up(s.replace(/\\sqrt\[2\]/g, '\\sqrt').replace(/\\(sum|lim)(?=_)/g, '\\$1\\limits')), { throwOnError: false, output: 'html', strict: false }) : `<i>${esc(s)}</i>`);
  const T = s => String(s == null ? '' : s).replace(/\n/g, '<br>').replace(/\$([^$]+)\$/g, (m, a, i, w) => `${/[\u4e00-\u9fff]/.test(w[i - 1] || '') ? ' ' : ''}<span class="nb">${tex(a)}</span>${/[\u4e00-\u9fff]/.test(w[i + m.length] || '') ? ' ' : ''}`);
  /* 常用的 TeX 小零件 */
  const pm = n => n < 0 ? String(n) : '+' + n; // +3、-3
  const par = n => n < 0 ? `(${n})` : String(n); // 負數加括號
  const fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };
  const fa = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; }; // 答案格式
  const sqf = n => { let o = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; o *= i; } return [o, n]; }; // √n = o√r
  const sq = (n, k = 1) => { const [o, r] = sqf(n), c = o * k; return r === 1 ? String(c) : `${c === 1 ? '' : c === -1 ? '-' : c}\\sqrt{${r}}`; };
  const sa = (n, k = 1) => { const [o, r] = sqf(n), c = o * k; return r === 1 ? String(c) : `${c === 1 ? '' : c === -1 ? '-' : c}√${r}`; };
  const co = (c, v) => c === 1 ? v : c === -1 ? '-' + v : c + v; // 係數
  function poly(a, v = 'x') { // [a_n,…,a_0]（可以是數字或 [分子,分母]）→ TeX
    let s = ''; const n = a.length - 1; a.forEach((c, i) => { const p = n - i, isF = Array.isArray(c), val = isF ? c[0] / c[1] : c; if (!val) return; const m = isF ? fr(Math.abs(c[0]), Math.abs(c[1])) : String(rd(Math.abs(c))); s += (val < 0 ? '-' : s ? '+' : '') + (p === 0 ? m : (m === '1' ? '' : m) + v + (p > 1 ? `^{${p}}` : '')); }); return s || '0';
  }
  const polyA = (a, v = 'x') => poly(a, v).replace(/\^\{(\d+)\}/g, '^$1'); // 答案格式
  const ev = (a, x) => a.reduce((t, c) => t * x + c, 0);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  return { $, $$, esc, store, cfg, setCfg, best, setBest, allCoins, addCoins, R, RN, pick, mix, gcd, lcm, fact, nCr, nPr, rd, AC, S, tex, T, pm, par, fr, fa, sqf, sq, sa, co, poly, polyA, ev, still, seed(f) { rnd = f || Math.random; }, rnd: () => rnd(), W: {}, UNITS: [], say() {}, hush() {}, hasVoice: false };
})();
