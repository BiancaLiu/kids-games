/* 【lesson.js】一課的流程：看一看、動手走、想一想。課的內容在 l-xq.js、l-ch.js。
   每一步 { t, x, fen, … }：
   seq 連續走好幾步，對方會照 line 回應（line：你、對方、你…；最後可以放 { 你的步: [後面的步] } 分岔）；寫 n（幾步殺）就自己算出所有正解，will 表示困斃也算
   say 看圖說明｜star 把棋走到星星（goal）｜all 點出 sq 這顆棋能去的每一格｜do 走一步，要符合 want｜pick 選一個答案（a、k） */
{
const { $, S, cfg, setCfg, best, setBest, allCoins, addCoins, confetti, read, hush, btn, press, IC } = QP;
QP.LESSONS = {};
/* do 的條件：走之前的局面 s、走法 m */
QP.WANT = {
  check: (G, s, m) => then(G, s, m, () => G.inCheck(s)), mate: (G, s, m) => then(G, s, m, () => G.inCheck(s) && !G.legal(s).length), stale: (G, s, m) => then(G, s, m, () => !G.inCheck(s) && !G.legal(s).length),
  cap: (G, s, m) => !!s.b[G.to(m)], any: () => true, castle: (G, s, m) => G.isKing(s.b[G.from(m)]) && Math.abs(G.to(m) - G.from(m)) === 2, promo: (G, s, m) => m >> 14 > 0, ep: (G, s, m) => Math.abs(s.b[G.from(m)]) === 1 && G.COL(G.from(m)) !== G.COL(G.to(m)) && !s.b[G.to(m)],
  safe: (G, s, m) => then(G, s, m, () => { G.pass(s); const d = QP.danger(G.id, s); (G.unpass || G.pass)(s); return !d.length; })
};
function then(G, s, m, f) { if (!G.make(s, m)) return false; const r = f(); G.unmake(s); return r; }
/* 紅方先走，n 步以內一定贏（will 為真時，困斃也算）：找出所有最快的走法，排成 seq 用的分岔。對方選撐最久的，一樣久就選吃子 */
const after = (G, s, m, f) => { G.make(s, m); const r = f(); G.unmake(s); return r; };
QP.wins = (G, s, n, will, all) => { const L = []; for (const m of G.legal(s)) if (after(G, s, m, () => { const c = G.inCheck(s); if (n === 1 && !c && !will) return false; const R = G.legal(s); return R.length ? n > 1 && R.every(r => after(G, s, r, () => QP.wins(G, s, n - 1, will).length > 0)) : c || !!will; })) { L.push(m); if (!all) break; } return L; };
QP.tree = (G, s, n, will) => { const o = {}; for (const m of QP.wins(G, s, n, will, true)) o[m] = after(G, s, m, () => { let b = 0, bn = -1; for (const r of G.legal(s)) { const k = after(G, s, r, () => { let i = 1; while (i < n && !QP.wins(G, s, i, will).length) i++; return i; }) + (s.b[G.to(r)] ? .5 : 0); if (k > bn) { bn = k; b = r; } } return bn < 0 ? [] : [b, after(G, s, b, () => QP.tree(G, s, bn | 0, will))]; }); return o; };
QP.good = (G, s, st) => { if (st.t === 'seq') { const z = st.ln[st.at || 0]; return typeof z === 'object' ? Object.keys(z).map(Number) : [z]; } const f = Array.isArray(st.want) ? m => st.want.some(w => w === (m & 16383)) : m => (G.WANT && G.WANT[st.want] || QP.WANT[st.want])(G, s, m); return G.legal(s).filter(f); };

QP.lesson = (g, id, at = 0) => {
  if (QP.INFO[g].lesson) return QP.INFO[g].lesson(id, at);
  const G = QP.RULE[g](), I = QP.INFO[g], own = k => G.own ? G.own(s, k) : s.b[k] * s.t > 0, pic = () => G.view ? G.view(s) : s.b, LL = QP.LESSONS[g], L = LL.find(z => z.id === id), N = L.s.length; let i = at < N ? at : 0, B = null, s, st, sel = -1, got = [], done = false, lock = false, moved = 0, lastM = -1, pend = -1, look = ''; hush(); document.body.className = 'le ' + g;
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回${QP.NM[g]}</button><h1>${L.n}</h1><button type="button" class="vo" id="vo" hidden></button><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header>
  <main class="game"><section class="tell"><div class="stp" id="sp" aria-hidden="true"></div><div id="tx"></div><p id="fb" class="fb" role="status" aria-live="polite"></p><div class="nav" id="nv"></div></section><div class="bw" id="bd"></div></main>`;
  $('#bk').onclick = () => { S.tap(); hush(); QP.hub(g, 'learn'); }; $('#vo').onclick = press;
  const fb = (t, c = '') => { const e = $('#fb'); e.className = 'fb ' + c; e.innerHTML = t ? `<span data-r>${t}</span>` : ''; if (t) read(); };
  function nav() {
    const need = st.t !== 'say' && !done; $('#nv').innerHTML = `${i ? '<button type="button" id="pv">上一步</button>' : ''}${need && st.t !== 'pick' ? '<button type="button" id="hp">看提示</button>' : ''}<button type="button" class="go" id="nx" ${need ? 'disabled' : ''}>${i === N - 1 ? '學會了' : '下一步'}</button>`;
    if ($('#pv')) $('#pv').onclick = () => { S.tap(); i--; load(); }; $('#nx').onclick = () => { S.tap(); if (i === N - 1) return fin(); i++; load(); }; if ($('#hp')) $('#hp').onclick = help;
  }
  function load() {
    st = L.s[i]; st.at = 0; s = G.fromFen(st.fen || G.START); st.ln = st.n ? [QP.tree(G, s, st.n, st.will)] : st.line; look = I.look ? I.look(st.md || '', s) : g; sel = st.t === 'all' ? st.sq : -1; got = []; done = lock = false; moved = 0; lastM = pend = -1;
    $('#sp').innerHTML = L.s.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'o' : ''}"></i>`).join('');
    $('#tx').innerHTML = `${st.h ? `<h2 data-r>${st.h}</h2>` : ''}<p data-r>${st.x}</p>${st.t === 'pick' ? `<div class="ans">${st.a.map((a, k) => `<button type="button" data-k="${k}">${a}</button>`).join('')}</div>` : ''}`; $('#fb').innerHTML = ''; $('#fb').className = 'fb';
    if (st.t === 'pick') $('.ans').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || done) return; if (+b.dataset.k === st.k) { b.classList.add('y'); win(); } else { b.classList.add('n'); b.disabled = true; S.hmm(); fb(st.no || '再看一次棋盤，想想看。', 'n'); } };
    B = QP.board($('#bd'), look, { flip: !!st.flip, tap, canDrag: k => !G.put && !done && ['star', 'do', 'seq'].includes(st.t) && own(k) }); B.show(pic()); draw(); nav(); setCfg({ at: { ...(cfg().at || {}), [`${g}-${id}`]: i } }); read(); scrollTo(0, 0);
  }
  const free = k => G.pieceTo(s, k, []).filter((m, j, a) => a.findIndex(x => G.to(x) === G.to(m)) === j), can = k => st.t === 'star' ? free(k) : G.legal(s).filter(m => G.from(m) === k), stars = () => st.t === 'star' ? st.goal.filter(x => !got.includes(x)) : [];
  function draw(arrows) {
    const k = { hi: st.hi || [], arrows: arrows || (st.t === 'say' || (done && st.t !== 'star') ? st.ar || [] : []), stars: [...stars(), ...(st.st || [])], win: st.win || (done && G.winLine ? G.winLine(s) : []), own: st.own ? G.areaMap(s, st.own) : null, last: st.t === 'seq' && lastM >= 0 ? G.put ? [lastM] : [G.from(lastM), G.to(lastM)] : [], chk: G.king && st.t !== 'star' && G.king(s, s.t) >= 0 && G.inCheck(s) ? G.king(s, s.t) : -1, dots: [], caps: [], no: st.no2 || [] };
    if (st.t === 'say' && st.show >= 0) { k.sel = st.show; for (const m of can(st.show)) (s.b[G.to(m)] ? k.caps : k.dots).push(G.to(m)); }
    if (st.t === 'all') { k.sel = st.sq; for (const x of got) (s.b[x] ? k.caps : k.dots).push(x); }
    else if (sel >= 0) { k.sel = sel; for (const m of can(sel)) (s.b[G.to(m)] ? k.caps : k.dots).push(G.to(m)); } B.mark(k);
  }
  function win(t) { done = true; lock = false; S.ok(); fb(t || st.ok || '答對了！', 'y'); nav(); draw(); const b = $('#nx'); if (b) b.focus({ preventScroll: true }); }
  function tap(x, how) {
    if (lock || done || st.t === 'say' || st.t === 'pick') return;
    const tos = () => G.put ? G.legal(s).filter(m => m >= 0 && m !== G.PASS) : [...new Set(can(st.sq).map(G.to))];
    if (st.t === 'all') {
      if (x === st.sq || got.includes(x)) return; const T = tos(); if (!T.includes(x)) { S.hmm(); B.shake(st.sq); return fb(QP.why(g, s, st.sq, x), 'n'); }
      got.push(x); S.tap(); draw(); if (got.length === T.length) win(); else fb(`找到 ${got.length} 個，還有 ${T.length - got.length} 個。`); return;
    }
    if (G.put || (G.flip && G.flip(s, x) != null)) { // 放棋子的棋：點哪裡就放哪裡
      const m = G.put ? x : G.flip(s, x), L = G.legal(s); if (!L.includes(m)) { S.hmm(); return fb(QP.why(g, s, x, x), 'n'); }
      if (!QP.good(G, s, st).includes(m)) { S.hmm(); return fb(st.no || '這裡也可以放，不過不是這題要找的。再試一次！', 'n'); }
      if (G.put && QP.tiny($('#bd'), look) && pend !== x) { pend = x; S.tap(); B.mark({ pend: [x, s.t] }); return fb('格子比較小，再點一次就放下去。'); } pend = -1;
      G.make(s, m); lock = true; B.mark({}); return B.show(pic(), { pop: G.pops ? G.pops(m, s) : [x], done: () => st.t === 'seq' ? answer(m) : win() });
    }
    if (own(x)) { sel = sel === x && how === 'tap' ? -1 : x; S.tap(); return draw(); } if (sel < 0) return;
    const T = can(sel).filter(m => G.to(m) === x); if (!T.length) { S.hmm(); B.shake(sel); return fb(QP.why(g, s, sel, x), 'n'); }
    if (st.t === 'star') {
      const f = sel, b = s.b, pth = G.path ? G.path(s, T[0]) : null; b[x] = b[f]; b[f] = 0; if (g === 'xq' && b[x] === 1) s.kr = x; sel = x; moved++; if (st.goal.includes(x) && !got.includes(x)) { got.push(x); S.goal(); } else S.tap(); B.mark({ stars: stars() });
      return B.show(b, { move: [f, x], path: pth, done: () => { if (!stars().length) { sel = -1; win(st.ok || `太好了，走 ${moved} 步就完成！`); } else draw(); } });
    }
    const ok = QP.good(G, s, st), m = T.find(z => ok.includes(z)); if (!m) { S.hmm(); B.shake(sel); sel = -1; draw(); return fb(st.no || '這一步也可以走，不過不是這題要找的。再試一次！', 'n'); }
    const t = sel; sel = -1; const path = G.path ? G.path(s, m) : null; G.make(s, m); lock = true; B.mark({}); B.show(pic(), { move: [t, x], path, done: () => st.t === 'seq' ? answer(m) : win() });
  }
  /* seq：你走對了，換對方照劇本走 */
  function answer(m) {
    const z = st.ln[st.at]; if (typeof z === 'object') { st.ln = z[m]; st.at = 0; } else st.at++; lastM = m; if (st.at >= st.ln.length) return win(); draw(); const my = st;
    setTimeout(() => { if (st !== my || !$('#nv')) return; const r = st.ln[st.at++]; G.make(s, r); lastM = r; S.tap(); B.show(pic(), { ...(G.put ? { pop: [r] } : { move: [G.from(r), G.to(r)] }), done: () => { lock = false; draw(); if (st.at >= st.ln.length) win(); else fb('對，再來！', 'y'); } }); }, QP.still() || window.QPFAST ? 60 : 600);
  }
  function help() {
    S.tap(); if (st.t === 'all') { const z = (G.put ? G.legal(s).filter(m => m !== G.PASS) : can(st.sq).map(G.to)).find(x => !got.includes(x)); if (G.put) return B.mark({ dots: got, stars: [z] }); return draw([[st.sq, z]]); }
    if (st.t === 'do' || st.t === 'seq') { const m = QP.good(G, s, st)[0]; if (G.put || G.from(m) === G.to(m)) { B.mark({ hi: st.hi || [], stars: [G.to(m)] }); return fb('看星星，點那裡試試。'); } draw([[G.from(m), G.to(m)]]); return fb(st.tip || '看箭頭，照著走走看。'); }
    const p = QP.route(G, s, st, stars()); if (p) { sel = p[0]; draw([p]); fb('先走到箭頭指的地方。'); }
  }
  function fin() {
    hush(); const first = !best(`${g}-${id}`); if (first) { setBest(`${g}-${id}`, 1); addCoins(5); } setCfg({ at: { ...(cfg().at || {}), [`${g}-${id}`]: 0 } }); S.win(); confetti(); const n = LL[LL.indexOf(L) + 1];
    $('#cn').textContent = allCoins(); $('#sp').innerHTML = L.s.map(() => '<i class="d"></i>').join(''); $('#tx').innerHTML = `<h2 data-r>學會了！</h2><p data-r>${L.end}</p>${first ? '<p class="gd"><i></i>金幣 +5</p>' : ''}`; $('#fb').innerHTML = '';
    $('#nv').innerHTML = `${n ? `<button type="button" class="go" id="nn">下一課：${n.n}</button>` : ''}<button type="button" class="${n ? '' : 'go'}" id="pl">和小雞下一盤</button>`; if (n) $('#nn').onclick = () => { S.tap(); QP.lesson(g, n.id); }; $('#pl').onclick = () => { S.tap(); QP.play(g, { lv: 1, me: 1 }); }; st = { t: 'say' }; read();
  }
  load(); QP.nowL = { get st() { return st; }, get done() { return done; }, get lock() { return lock; }, tap, get s() { return s; }, get i() { return i; }, stars };
};
/* 走到最近一顆星星的第一步（提示和測試用） */
QP.route = (G, s, st, stars) => {
  const b0 = s.b.slice(), seen = new Set(), key = b => b.join(), q = [[b0, null, 0]]; seen.add(key(b0));
  while (q.length && seen.size < 30000) { const [b, first, n] = q.shift(); if (n > 6) continue; for (let i = 0; i < b.length; i++) if (b[i] * s.t > 0) { const S2 = { ...s, b }; for (const m of G.pieceTo(S2, i, [])) { const t = G.to(m), c = b.slice(); c[t] = c[i]; c[i] = 0; const f = first || [i, t]; if (stars.includes(t)) return f; const k = key(c); if (!seen.has(k)) { seen.add(k); q.push([c, f, n + 1]); } } } } return null;
};
}
