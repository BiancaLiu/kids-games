/* 【kit.js】出題用的小零件（單元檔都用這些）。K＝打答案、B＝操作圖形、P＝選答案、E＝探索頁、NL＝數線 */
{
const { rd, R, pick, mix } = MH;
const A = f => (Array.isArray(f) ? f : [f]).map(x => typeof x === 'object' ? x : { a: String(x) });
const K = (q, f, hint, why, x = {}) => Object.assign({ q, w: 'key', p: Object.assign({ f: A(f) }, x.p), hint, why }, x.ck && { ck: x.ck }, x.t && { t: x.t });
const B = (q, p, hint, why, x = {}) => Object.assign({ q, w: 'board', p, hint, why }, x);
const P = (q, o, a, hint, why, x = {}) => Object.assign({ q, w: 'pick', p: Object.assign({ o, a }, x.p), hint, why }, x.ck && { ck: x.ck }, x.t && { t: x.t });
const E = (t, q, p) => ({ t, q, w: 'board', p: Object.assign({ free: 1 }, p), hint: [] });
const O = (q, v, hint, why, x = {}) => Object.assign({ q, w: 'order', p: Object.assign({ v }, x.p), hint, why }, x.ck && { ck: x.ck });
const So = (q, bins, items, hint, why, x = {}) => Object.assign({ q, w: 'sort', p: Object.assign({ bins, items: items.map(([t, b]) => ({ t, b })) }, x.p), hint, why }, x.ck && { ck: x.ck });
const Q = (q, e, hint, why, x = {}) => Object.assign({ q, w: 'eqn', p: Object.assign({ e }, x.p), hint, why }, x.ck && { ck: x.ck });
/* 數線：刻度每 st 一格，每 lb 格寫數字 */
const NL = (a, b, o = {}) => { const st = o.tk || 1, lb = o.lb || Math.max(1, Math.ceil((b - a) / st / 11)), H = (b - a) * (o.tall || .2); return Object.assign({ x: [a, b], y: [-H, H], axes: 0, grid: 0, pad: 20 }, o, { draw(B, s) { let h = `<path class="l" d="M${B.X(a) - 14} ${B.Y(0)}H${B.X(b) + 14}"/><path class="s" d="M${B.X(b) + 19} ${B.Y(0)}l-9-5v10z"/>`; for (let i = 0; a + i * st <= b + 1e-9; i++) { const v = rd(a + i * st, 6), big = Math.abs(Math.round(v / st)) % lb === 0; h += `<path class="l thin" d="M${B.X(v)} ${B.Y(0) - (big ? 7 : 4)}v${big ? 14 : 8}"/>`; if (big) h += `<text class="nu" x="${B.X(v)}" y="${B.Y(0) + 23}">${String(v).replace('-', '−')}</text>`; } return h + (o.draw ? o.draw(B, s) : ''); } }); };
const onL = (lo, hi) => p => [Math.min(hi, Math.max(lo, p[0])), 0];
const m = n => String(rd(n, 6)).replace('-', '−'); // 圖上的負號
const uniq = (right, cand, n = 4) => { const s = [right]; for (const c of cand) if (s.length < n && !s.includes(c)) s.push(c); return s; }; // 正確答案放第一個、去掉重複
const close = (a, b, t = 1e-6) => Math.abs(a - b) <= t;
const D2 = Math.PI / 180, sind = d => Math.sin(d * D2), cosd = d => Math.cos(d * D2), tand = d => Math.tan(d * D2);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
Object.assign(MH, { K, B, P, E, O, So, Q, NL, onL, m, uniq, close, sind, cosd, tand, dist });
}
