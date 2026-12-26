/* 【review.js】下完一盤，回頭看哪幾步下得好、哪幾步可以更好（復盤）。在背景跑，由 log.js 顯示。
   原則：只說棋盤上真的看得到、或電腦想深一點確認過的事；不確定的就不說。
   review(q) 回傳 [{ i 第幾步（從 0 算）, k:'good'|'tip', v 有多重要, x 說明, m 比較好的走法 }] */
(function (root) {
const now = () => (typeof performance !== 'undefined' ? performance : Date).now();
const did = (G, s, m, f) => { G.make(s, m); const r = f(); G.unmake(s); return r; };
const asSide = (s, t, f) => { const o = s.t; s.t = t; const r = f(); s.t = o; return r; };
const good = (i, v, x) => ({ i, k: 'good', v, x }), tip = (i, v, x, m) => ({ i, k: 'tip', v, x, ...(m == null ? {} : { m }) });

/* ---------- 象棋、西洋棋：先找看得到的（一步將死、白吃），再請電腦想幾步，差很多才說 ---------- */
const mate1 = (G, s) => G.legal(s).find(m => { if (!G.make(s, m)) return false; const r = G.inCheck(s) && !G.legal(s).length; G.unmake(s); return r; });
function army(G, id, q, mine) {
  const s = G.fromFen(q.start), out = [], W = v => G.VAL[Math.abs(v)], big = 280, nm = v => G.pname(v), n = q.mv.filter((_, i) => mine(i % 2 ? -1 : 1)).length, T = Math.max(18, Math.min(90, (q.ms || 4500) / Math.max(1, n * 2))), Z = []; let pc = 0;
  const best = (fen, ms) => BRAIN.best(id, fen, ms);
  q.mv.forEach((m, i) => {
    if (!mine(s.t)) { pc = s.b[G.to(m)] ? W(s.b[G.to(m)]) : 0; return void G.make(s, m); } const t = G.to(m), c = s.b[t], p = s.b[G.from(m)], w = mate1(G, s), fen = G.toFen(s), hang = q.danger ? q.danger(s) : [];
    G.make(s, m); const end = !G.legal(s).length, fen2 = G.toFen(s), chk = G.inCheck(s);
    if (end && chk) out.push(good(i, 90, '這一步將死對方，漂亮！')); else if (w) out.push(tip(i, 1000, '這裡有一步可以直接將死對方，看箭頭。', w));
    else if (!end) {
      const om = mate1(G, s), a = best(fen, T), b = best(fen2, T), loss = a && b ? a.v + b.v : 0;
      if (om) { G.unmake(s); const safe = G.legal(s).filter(x => did(G, s, x, () => !mate1(G, s))); G.make(s, m); if (safe.length) out.push(tip(i, 950, `走了這一步以後，對方下一步就能將死你。先看看${id === 'XQ' ? nm(s.t > 0 ? -1 : 1) : '國王'}安不安全。`, a && safe.includes(a.m) ? a.m : safe[0])); }
      else if (a && b && a.d > 1 && b.d > 1) {
        if (loss > 150) Z.push({ i, m, fen, fen2, loss });
        else if (loss < 60 && c && W(c) >= 300 && pc < W(c) - 80 && !G.legal(s).some(x => G.to(x) === t)) out.push(good(i, 40 + W(c) / 20, `白白吃到對方的${nm(c)}，抓得很準！`));
        else if (loss < 60 && hang.length && W(did2(G, s, m, () => s.b[hang[0]])) >= 300) { const h = hang[0], v = G.from(m) === h ? p : did2(G, s, m, () => s.b[h]); out.push(good(i, 45, `你的${nm(v)}有危險，你有發現，馬上救了它。`)); }
      }
    }
  });
  Z.sort((x, y) => y.loss - x.loss); let k = 0;
  for (const z of Z.slice(0, 5)) { // 差最多的幾步，再想久一點確認
    if (k > 2) break; const a = best(z.fen, 420), b = best(z.fen2, 420); if (!a || !b || a.m === z.m || a.d < 3 || b.d < 3 || a.v + b.v < 150) continue; k++; const f = G.fromFen(z.fen2), r = b.m, x = f.b[G.to(r)], g = G.fromFen(z.fen), y = g.b[G.to(a.m)], v = 100 + Math.min(700, a.v + b.v);
    out.push(tip(z.i, v, x && W(x) >= 200 ? `走了這一步以後，對方可以吃掉你的${nm(x)}。看箭頭，換一步會比較好。` : y && W(y) >= 200 ? `這裡可以吃掉對方的${nm(y)}，看箭頭。` : '電腦往前想了幾步，覺得走箭頭這裡會更好。', a.m));
  }
  return out;
}
const did2 = (G, s, m, f) => { G.unmake(s); const r = f(); G.make(s, m); return r; };

/* ---------- 五子棋 ---------- */
function gm(G, q, mine) {
  const s = G.fromFen(q.start), out = [], f4 = i => { const me = s.t; return did(G, s, i, () => !s.win && G.ends(s, me) > 1); };
  q.mv.forEach((m, i) => {
    const me = s.t; if (mine(me)) {
      const w = G.five(s, me), h = G.five(s, -me), he = G.ends(s, -me), th = h < 0 && G.open3(s, -me), my = h < 0 && w < 0 ? G.near(s).find(f4) : null; let four = false; if (w < 0 && h < 0) four = f4(m);
      G.make(s, m); if (s.win) out.push(good(i, 50, '你連成五顆了，機會抓得很準！')); else if (w >= 0) out.push(tip(i, 1000, '這裡放一顆就連成五顆了，看星星。', w)); else if (h >= 0) { if (G.five(s, -me) >= 0) { if (he === 1) out.push(tip(i, 900, '對方已經有四顆了，要先擋住星星這裡。', h)); } else out.push(good(i, 60, '對方快連成五顆，你有擋住，看得很仔細！')); }
      else if (four) out.push(good(i, 95, '你排出四顆，兩頭都空著，對方擋不住了，好厲害！')); else if (my != null && my >= 0) out.push(tip(i, 500, '放在星星這裡，就有四顆連在一起，兩頭都空著，對方會擋不住。', my));
      else if (th) { const still = G.open3(s, -me); if (!still) out.push(good(i, 55, '對方有三顆，兩邊都空著，你先擋住了，好眼力！')); else if (G.five(s, me) < 0) { G.unmake(s); const ok = x => did(G, s, x, () => !G.open3(s, -me)), hm = G.think('hint', { fen: G.toFen(s), ms: 80 }, Math.random).m, z = ok(hm) ? hm : G.near(s).find(ok); G.make(s, m); if (z >= 0) out.push(tip(i, 450, '對方有三顆，兩邊都空著，這時候要先擋。可以放在星星這裡。', z)); } }
    } else G.make(s, m);
  }); return out;
}
/* ---------- 黑白棋 ---------- */
const CR = [0, 7, 56, 63];
function ot(G, q, mine) {
  const s = G.fromFen(q.start), out = [], cor = t => asSide(s, t, () => G.legal(s).filter(x => CR.includes(x)));
  q.mv.forEach((m, i) => {
    const me = s.t; if (!mine(me)) return void G.make(s, m); const L = G.legal(s), C = L.filter(x => CR.includes(x)), had = cor(-me).length, left = 64 - s.cnt;
    const gives = x => did(G, s, x, () => s.t !== me && cor(-me).length > 0), g = !had && !CR.includes(m) && gives(m), other = g ? L.filter(x => !gives(x)) : [];
    if (CR.includes(m)) out.push(good(i, 90, '你放到角落了，這顆棋永遠不會被翻走！')); else if (C.length) out.push(tip(i, 800, '這裡可以放角落，角落的棋永遠不會被翻走。', C[0]));
    else if (g && other.length) { const h = G.think('hint', { fen: G.toFen(s), ms: 120 }, Math.random); out.push(tip(i, 600, '放在這裡以後，對方就可以放角落了。放在星星這裡，對方就放不到。', h && other.includes(h.m) ? h.m : other[0])); }
    else if (left <= 8 && L.length > 1) { const v = x => did(G, s, x, () => G.solve(s, me)), a = v(m); let bm = m, bv = a; for (const x of L) { const z = v(x); if (z > bv) { bv = z; bm = x; } } if (bv - a >= 4) out.push(tip(i, 200 + (bv - a) * 8 + (a <= 0 && bv > 0 ? 300 : 0), bv > 0 && a <= 0 ? '快結束的時候，放在星星這裡，最後就會贏。' : '快結束的時候，放在星星這裡，最後會多好幾顆。', bm)); }
    G.make(s, m); if (s.t === me && G.legal(s).length) out.push(good(i, 70, '這一步讓對方沒有地方可以放，又換你下一次，很聰明！'));
  }); return out;
}
/* ---------- 跳棋 ---------- */
function ck(G, q, mine) {
  const s = G.fromFen(q.start), out = [], hop = m => G.NB[m & 127].includes(m >> 7) ? 0 : G.path(s, m).length - 1, last = {};
  q.mv.forEach((m, i) => {
    const me = s.t; if (mine(me)) { last[me] = i; const g = G.gain(m)(me), h = hop(m); if (h >= 3) out.push(good(i, 25 + h * 10, `一次連跳 ${h} 次，很會找路！`));
      const L = G.legal(s).map(x => [x, G.gain(x)(me)]).sort((a, b) => b[1] - a[1]), b = L[0]; if (b && b[1] - g >= 4 && hop(b[0]) >= 2) out.push(tip(i, 60 + (b[1] - g) * 30, `這顆可以連跳 ${hop(b[0])} 次，一口氣走很遠，看箭頭。`, b[0])); }
    G.make(s, m);
  });
  for (const me of [1, -1]) if (mine(me) && last[me] != null && G.inside(s, me) < 10) { const lag = [...s.b].map((v, i) => v === me && G.HOME[me].includes(i) ? i : -1).filter(i => i >= 0); if (lag.length) out.push(tip(last[me], 400, '還有棋子留在出發的角落。下次早一點帶後面的棋一起走，會比較快。')); }
  return out;
}
/* ---------- 暗棋：只看翻開的棋，不拿沒翻開的來說 ---------- */
function bq(G, q, mine) {
  const s = G.fromFen(q.start), out = [], W = v => G.W8[Math.abs(v)], caps = () => G.legal(s).filter(m => (m & 127) !== m >> 7 && s.b[m >> 7]), nm = v => G.pname(v), safe = m => did(G, s, m, () => !caps().some(x => x >> 7 === m >> 7));
  q.mv.forEach((m, i) => {
    const me = s.t; if (mine(me) && s.c) {
      const f = m & 127, t = m >> 7, c = f !== t ? s.b[t] : 0, C = caps().filter(safe).sort((a, b) => W(s.b[b >> 7]) - W(s.b[a >> 7]));
      if (c && W(c) >= 9 && safe(m)) out.push(good(i, 30 + W(c), `吃掉對方的${nm(c)}，而且不會馬上被吃回去，很棒！`)); else if (!c && C.length && W(s.b[C[0] >> 7]) >= 9) out.push(tip(i, 300 + W(s.b[C[0] >> 7]) * 5, `這裡可以吃掉對方的${nm(s.b[C[0] >> 7])}，而且不會馬上被吃回去。`, C[0]));
      const nx = q.mv[i + 1]; if (nx != null && !c) { const nf = nx & 127, nt = nx >> 7, v = s.b[nt]; const was = asSide(s, -me, () => caps().includes(nx)); if (nf !== nt && was && nt !== f && v && v !== 99 && W(v) >= 9) { const run = G.legal(s).filter(x => (x & 127) === nt && x >> 7 !== nt && safe(x)); if (run.length) out.push(tip(i, 350 + W(v) * 5, `你的${nm(v)}有危險，下一步就被吃掉了。這時候可以先躲開。`, run[0])); } }
    } G.make(s, m);
  }); return out;
}
/* ---------- 圍棋 ---------- */
function go(G, q, mine) {
  const s = G.fromFen(q.start), out = [], P = G.PASS, atari = v => { const o = [], z = new Set(); for (let i = 0; i < s.b.length; i++) if (s.b[i] === v && !z.has(i)) { const g = G.group(s, i); g.G.forEach(x => z.add(x)); if (g.lib.size === 1) o.push({ G: g.G, e: [...g.lib][0] }); } return o; }, need = s.md === 'cap' ? 1 : 2;
  const took = (m, f) => m === P ? 0 : did(G, s, m, () => { const n = s.st[s.st.length - 2].length; return f ? f(n) : n; }), n8 = k => k > 1 ? ` ${k} 顆棋` : '一顆棋';
  q.mv.forEach((m, i) => {
    const me = s.t; if (mine(me)) {
      const k = took(m), A = atari(-me).filter(x => G.tryAt(s, x.e) === 'ok').map(x => ({ e: x.e, n: took(x.e) })).sort((a, b) => b.n - a.n), M = atari(me), nx = q.mv[i + 1];
      if (k >= need) out.push(good(i, 30 + k * 15, k > 1 ? `一次吃掉對方 ${k} 顆棋，好厲害！` : '吃到對方的棋，看得很準！')); else if (A.length && A[0].n >= need && A[0].n > k) out.push(tip(i, 250 + A[0].n * 60, `放在星星這裡，可以吃掉對方${n8(A[0].n)}。`, A[0].e));
      const opp = nx != null && nx !== P ? did(G, s, m, () => took(nx)) : 0;
      if (opp >= need) {
        const lost = did(G, s, m, () => { const b = s.b.slice(); G.make(s, nx); const L = []; for (let j = 0; j < b.length; j++) if (b[j] === me && s.b[j] !== me) L.push(j); G.unmake(s); return L; }), old = M.find(x => lost.includes(x.G[0]) && x.G.length >= need);
        if (old) { const save = did3(G, s, old.e, () => { const g = G.group(s, old.G[0]); return g.lib.size; }); if (save >= 3) out.push(tip(i, 260 + old.G.length * 60, `你有${n8(old.G.length)}只剩一口氣。放在星星這裡，就能逃出去。`, old.e)); }
        else if (lost.includes(m) && !k) out.push(tip(i, 220 + lost.length * 50, `放在這裡以後只剩一口氣，馬上就被吃掉了。放之前先數一數有幾口氣。`));
      }
      if (M.length && !k) { const x = M.sort((a, b) => b.G.length - a.G.length)[0]; if (m !== P && x.G.length >= need && did(G, s, m, () => s.b[x.G[0]] === me && G.group(s, x.G[0]).lib.size >= 3)) out.push(good(i, 40 + x.G.length * 10, `你的棋只剩一口氣，你有發現，馬上逃出去了。`)); }
    } G.make(s, m);
  }); return out;
}
const did3 = (G, s, m, f) => G.tryAt(s, m) === 'ok' ? did(G, s, m, f) : 0;

const BY = { XQ: (q, me) => army(root.XQ, 'XQ', q, me), CH: (q, me) => army(root.CH, 'CH', q, me), GM: (q, me) => gm(root.GM, q, me), OT: (q, me) => ot(root.OT, q, me), CK: (q, me) => ck(root.CK, q, me), BQ: (q, me) => bq(root.BQ, q, me), GO: (q, me) => go(root.GO, q, me) };
/* q = { game, start, mv, me：1、-1，或 0（兩個人，兩邊都看） } */
function review(q) {
  const f = BY[q.game]; if (!f || !q.mv.length) return []; if (q.game === 'XQ' || q.game === 'CH') q = { ...q, ms: q.slow ? 900 : q.ms, danger: s => hang(root[q.game], s) };
  const A = f(q, t => !q.me || t === q.me).sort((a, b) => b.v - a.v), out = [], pick = (k, n) => { let c = 0; for (const x of A) { if (c >= n) break; if (x.k !== k || out.some(y => Math.abs(y.i - x.i) < (y.k === k ? 5 : 1) || (y.k === k && y.x === x.x))) continue; out.push(x); c++; } }; pick('tip', q.me ? 3 : 4); pick('good', 2); return out.sort((a, b) => a.i - b.i);
}
/* 自己的哪些棋，對方下一步可以白白吃掉（下棋時的「危險提醒」也用這個） */
function hang(G, s) {
  const out = []; if (G.inCheck(s)) return out; const val = v => G.VAL[Math.abs(v)]; G.pass(s);
  for (const m of G.legal(s)) { const t = G.to(m), v = s.b[t]; if (!v || out.includes(t) || val(v) < 150) continue; const a = val(s.b[G.from(m)]); if (!G.make(s, m)) continue; const back = G.legal(s).some(x => G.to(x) === t); G.unmake(s); if (val(v) - (back ? a : 0) > 60) out.push(t); }
  (G.unpass || G.pass)(s); return out;
}
root.BRAIN.review = review; root.BRAIN.hang = hang;
})(typeof self !== 'undefined' ? self : globalThis);
