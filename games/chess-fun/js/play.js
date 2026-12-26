/* 【play.js】下一盤棋：和電腦下、兩個人一起下、悔棋、提示、存到一半的棋。 */
{
const { $, S, cfg, setCfg, best, setBest, allCoins, addCoins, confetti, read, hush, btn, press, IC, FOES } = QP;
const RULE = {}, NM = {}, SIDE = {}, INFO = {};
/* 登記一種棋：QP.game(代號, { n 名字, G 規則, side 先走和後走的顏色, … })。規則裡 G.put 是「放棋子」的棋（五子棋、黑白棋、圍棋），其他是「移動棋子」的棋 */
QP.game = (id, o) => { INFO[id] = o; RULE[id] = () => o.G; NM[id] = o.n; SIDE[id] = o.side; }; QP.INFO = INFO;
QP.RULE = RULE; QP.NM = NM; QP.SIDE = SIDE;
const pname = (g, v) => RULE[g]().pname(v); QP.pname = pname;

/* ---------- 電腦在背景想；不能開背景程式時改用比較淺的想法，盡量不卡 ---------- */
let wk = null, no = false, seq = 0, wait = {};
function worker() { if (wk || no) return wk; try { wk = new Worker('js/worker.js'); wk.onmessage = e => { const f = wait[e.data.id]; delete wait[e.data.id]; if (f) f(e.data.r); }; wk.onerror = () => { no = true; wk = null; const L = Object.values(wait); wait = {}; L.forEach(f => f(null)); }; } catch (e) { no = true; } return wk; }
function here(kind, q) { return BRAIN[kind]({ ...q, slow: 1, ms: 320 }); }
QP.think = (kind, q) => new Promise(ok => { if (!worker()) return setTimeout(() => ok(here(kind, q)), 30); const id = ++seq; wait[id] = r => { if (r && !r.err) ok(r); else setTimeout(() => ok(here(kind, q)), 30); }; wk.postMessage({ id, kind, q }); });
QP.stopThink = () => { if (wk && Object.keys(wait).length) { wk.terminate(); wk = null; wait = {}; } };

/* ---------- 不能走的時候，說為什麼 ---------- */
QP.why = (g, s, f, t) => {
  const G = RULE[g](); if (G.why) return G.why(s, f, t); const v = s.b[f], p = Math.abs(v), nm = pname(g, v), me = v > 0 ? 1 : -1, ps = G.pieceTo(s, f, []).some(m => G.to(m) === t);
  if (ps) return G.inCheck(s) ? `要先救${g === 'xq' ? pname(g, me) : '國王'}！這一步救不了。` : g === 'xq' ? `這樣走，${pname(g, me)}會被吃掉，不行喔。` : '這樣走，國王會被吃掉，不行喔。';
  if (g === 'xq') {
    if (p === 4) { const z = XQ.HM[f].find(x => x[0] === t); if (z && s.b[z[1]]) return `${nm}腳被擋住了，跳不過去。這叫蹩馬腿。`; return `${nm}要走「日」字：先直走一格，再斜走一格。`; }
    if (p === 3) { const z = XQ.EM[me > 0 ? 0 : 1][f].find(x => x[0] === t); if (z && s.b[z[1]]) return `田字中間有棋，${nm}過不去。這叫塞象眼。`; const r1 = XQ.ROW(t), r0 = XQ.ROW(f); if (Math.abs(r1 - r0) === 2 && Math.abs(XQ.COL(t) - XQ.COL(f)) === 2) return `${nm}不能過河。`; return `${nm}要走「田」字的對角。`; }
    if (p === 2) return `${nm}只能在九宮裡斜走一格。`; if (p === 1) return `${nm}只能在九宮裡直走或橫走一格。`; if (p === 5) return `${nm}走直線，中間不能有棋擋住。`;
    if (p === 6) return s.b[t] ? `${nm}要剛好隔一顆棋，才能吃。` : `${nm}走直線，中間不能有棋擋住。`; return XQ.pieceTo({ b: s.b }, f, []).length > 1 ? `${nm}過河後可以往前或往左右，不能後退。` : `${nm}還沒過河，只能往前走一格。`;
  }
  return ['', '兵往前走，斜斜地吃。', '騎士要先直走兩格，再轉彎走一格。', '主教走斜線，中間不能有棋擋住。', '城堡走直線，中間不能有棋擋住。', '皇后走直線或斜線，中間不能有棋擋住。', '國王一次只能走一格。'][p];
};
/* 自己的哪些棋，對方下一步可以白白吃掉 */
QP.danger = (g, s) => INFO[g].danger ? BRAIN.hang(RULE[g](), s) : [];
const saves = () => { const o = cfg().games; return o && typeof o === 'object' ? o : {}; };
QP.saved = g => { const z = saves()[g]; return z && Array.isArray(z.mv) && z.mv.length ? z : null; };

/* ---------- 對局畫面 ---------- */
QP.play = (g, set) => { // set = { lv: 1~5 或 0（兩個人）, me: 1 或 -1, mv: [走過的步], md: 玩法, fen: 開局 }
  if (INFO[g].play) return INFO[g].play(set); const G = RULE[g](), I = INFO[g], md = set.md || (I.modes ? I.modes[0].id : ''), start = set.fen || (G.start ? G.start(md) : G.START), look = I.look ? I.look(md) : g, two = !set.lv, foe = FOES[set.lv], me = two ? 1 : set.me || 1; let s, log, sel = -1, busy = false, over = null, tip = null, tok = 0, mv = (set.mv || []).slice(), help = cfg().warn, talk = '', eaten, pend = -1; const old = set.mv ? null : QP.saved(g); if (old && old.mv.length > 5 && old.t0) QP.note({ g, md: old.md, lv: old.lv, me: old.me, a: old.t0, b: old.t1 || Date.now(), n: old.mv.length }); const t0 = set.t0 || Date.now(), rec = () => ({ g, md, lv: set.lv, me: two ? 0 : me, a: t0, b: Date.now(), w: over.w, s: two && over.w ? side(over.w) : undefined, y: over.why, n: mv.length, f: set.fen, m: mv.slice() });
  if (help == null) help = set.lv > 0 && set.lv < 3 ? 1 : 0; if (!I.danger) help = 0; const LG = (s0 => G.inCheck ? G.inCheck(s0) : false); hush(); setCfg({ last: g });
  document.body.className = 'pl ' + g;
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回${NM[g]}</button><h1>${two ? '兩個人一起下' : `${foe.n}<small>${foe.lv}</small>`}</h1><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header>
  <main class="game"><section class="foe">${two ? '' : QP.face(set.lv)}<p id="tk" role="status" aria-live="polite"></p><div class="eat" id="e1" aria-label="被吃掉的棋"></div></section><div class="bw" id="bd"></div>
  <section class="side"><div class="eat" id="e2" aria-label="被吃掉的棋"></div><div class="tools ${I.danger || G.canPass ? '' : 't3'}"><button type="button" id="un">${IC.undo}<b>悔棋</b></button><button type="button" id="hn">${IC.hint}<b>提示</b></button>${I.danger ? `<button type="button" id="wn" aria-pressed="${!!help}">${IC.warn}<b>危險提醒</b></button>` : G.canPass ? `<button type="button" id="ps">${IC.pass}<b>停一手</b></button>` : ''}<button type="button" id="ag">${IC.again}<b>重新開始</b></button></div>
  <details class="rec"><summary>走過的每一步</summary><ol id="rc"></ol></details></section></main>`;
  const B = QP.board($('#bd'), look, { flip: me < 0 && !I.noflip, tap, canDrag: i => !G.put && !busy && !over && s.t === (two ? s.t : me) && own(i) });
  const own = i => G.own ? G.own(s, i) : s.b[i] * s.t > 0;
  const mine = () => two || s.t === me;
  function replay() { s = G.fromFen(start); log = [{ key: G.key(s), chk: false }]; const ok = []; eaten = []; for (const m of mv) { if (!G.legal(s).includes(m)) break; const c = capOf(m); G.make(s, m); ok.push(m); eaten.push(...c); log.push({ key: G.key(s), chk: LG(s) }); } mv = ok; }
  const capOf = m => { if (G.capOf) return G.capOf(s, m); if (G.put) return []; const c = s.b[G.to(m)] || (g === 'ch' && Math.abs(s.b[G.from(m)]) === 1 && G.COL(G.from(m)) !== G.COL(G.to(m)) ? -s.t : 0); return c ? [c] : []; };
  function save() { const o = { ...saves() }; if (mv.length && !over) o[g] = { lv: set.lv, me, mv, md, t0, t1: Date.now(), ...(set.fen ? { fen: set.fen } : {}) }; else delete o[g]; setCfg({ games: o }); }
  const targets = i => G.put ? [] : G.legal(s).filter(m => G.from(m) === i);
  function draw() {
    const k = { last: mv.length ? G.lastOf ? G.lastOf(mv[mv.length - 1]) : [G.from(mv[mv.length - 1]), G.to(mv[mv.length - 1])] : [], chk: LG(s) ? G.king(s, s.t) : -1, dots: [], caps: [], no: [], warn: [], arrows: tip && !G.put ? [tip] : [], stars: tip && G.put ? [tip[1]] : [], win: over && G.winLine ? G.winLine(s) : [], own: over && G.ownMap ? G.ownMap(s) : null, pend: pend >= 0 && !busy && !over ? [pend, s.t] : null }; if (G.show && !over && !busy && mine()) k.dots = G.show(s);
    if (sel >= 0) { k.sel = sel; const T = targets(sel); for (const m of T) if (G.to(m) !== sel) (s.b[G.to(m)] ? k.caps : k.dots).push(G.to(m)); if (g === 'ch') for (const m of T) if (Math.abs(s.b[sel]) === 1 && G.COL(sel) !== G.COL(G.to(m)) && !s.b[G.to(m)]) { k.dots = k.dots.filter(x => x !== G.to(m)); k.caps.push(G.to(m)); }
      if (g === 'xq') { const p = Math.abs(s.b[sel]); if (p === 4) for (const [, leg] of XQ.HM[sel]) { if (s.b[leg] && !k.no.includes(leg)) k.no.push(leg); } if (p === 3) for (const [, e] of XQ.EM[s.b[sel] > 0 ? 0 : 1][sel]) if (s.b[e]) k.no.push(e); } }
    if (help && !over && !busy && mine()) k.warn = QP.danger(g, s); B.mark(k);
    if ($('#ps')) $('#ps').disabled = busy || !!over || !mine(); $('#un').disabled = !mv.length || !canUndo() || (over && !two && over.w === me) || (!two && me < 0 && mv.length < 2 && !over); $('#hn').disabled = busy || !!over;
    const pic = v => `<svg viewBox="-46 -48 92 98">${QP.LOOK[look].face(v)}</svg>`, E = sd => eaten.filter(v => v * sd > 0).sort((a, b) => Math.abs(b) - Math.abs(a)).map(pic).join(''); if (G.tally) { const z = G.tally(s, me, two, set); $('#e1').innerHTML = z[0]; $('#e2').innerHTML = z[1]; } else { $('#e1').innerHTML = E(me); $('#e2').innerHTML = E(-me); }
    const t = G.fromFen(start); let h = ''; mv.forEach((m, i) => { const n = G.note(t, m); G.make(t, m); h += i % 2 ? `<span>${n}</span></li>` : `<li><span>${n}</span>`; }); $('#rc').innerHTML = h;
  }
  const deal = () => I.deal ? { fen: I.deal() } : {};
  const side = t => G.sideName ? G.sideName(s, t) : SIDE[g][t];
  const speak = (t, cls) => { const e = $('#tk'); e.textContent = t; e.className = cls || ''; };
  function status() {
    if (over) return; const c = LG(s), nm = side(s.t); if (!c && G.status) { const z = G.status(s, { two, me, busy, talk, nm, mv }); if (z) return speak(z); }
    if (two) return speak(c ? `將軍！${nm}方要先救${g === 'xq' ? pname(g, s.t) : '國王'}。` : `換${nm}方走。`, c ? 'hot' : ''); if (busy) return speak(talk || '換我，想一下…');
    speak(c ? `將軍！先救你的${g === 'xq' ? pname(g, me) : '國王'}。` : talk || `換你走，你是${side(me)}方。`, c ? 'hot' : '');
  }
  function step(m, done) {
    const L = capOf(m), cap = L.length, path = G.path ? G.path(s, m) : null; G.make(s, m); mv.push(m); eaten.push(...L); log.push({ key: G.key(s), chk: LG(s) }); sel = -1; tip = null; over = G.result(s, log); save(); B.mark({});
    B.show(G.view ? G.view(s) : s.b, { ...(G.put || (G.pops && G.pops(m)) ? { pop: G.pops ? G.pops(m, s) : [G.to(m)] } : { move: [G.from(m), G.to(m)], path }), done: () => { over && !over.said ? finish() : (cap ? S.goal : S.tap)(); draw(); status(); if (done) done(); } });
  }
  function mePlay(m) { busy = true; talk = ''; step(m, () => { busy = false; if (over) return; if (mine()) { if (!two) talk = G.again || ''; return next(); } reply(); }); }
  const next = () => { draw(); status(); };
  function reply() {
    busy = true; talk = ''; draw(); status(); const my = ++tok, t0 = Date.now();
    QP.think('play', { game: g.toUpperCase(), fen: G.toFen(s), log, lv: set.lv, md }).then(r => setTimeout(() => {
      if (my !== tok || !$('#tk')) return; const L = G.legal(s), m = r && L.includes(r.m) ? r.m : L[0], c = G.put ? 0 : s.b[G.to(m)], w = G.put ? '' : pname(g, s.b[G.from(m)]);
      talk = G.talk ? G.talk(s, m) : c ? `我用${w}吃掉你的${pname(g, c)}。` : ''; step(m, () => { busy = false; if (over) return; if (!mine()) return reply(); if (!talk && mv.length < 3) talk = foe.hi; next(); });
    }, Math.max(0, (window.QPFAST ? 0 : 650) - (Date.now() - t0))));
  }
  function promo(L) { // 升變：選要變成什麼
    const d = document.createElement('div'); d.className = 'dlg'; d.innerHTML = `<div role="dialog" aria-modal="true" aria-label="兵要變成什麼"><h2>兵走到底了，要變成什麼？</h2><div class="pr">${L.map((m, i) => `<button type="button" data-i="${i}"><svg viewBox="10 0 80 92">${QP.chessPiece((m >> 14) * s.t)}</svg><b>${CH.NAME[m >> 14]}</b></button>`).join('')}</div></div>`;
    document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { const b = e.target.closest('[data-i]'); d.remove(); if (b) mePlay(L[+b.dataset.i]); };
  }
  function tap(i, how) {
    if (busy || over) { return; } if (!mine()) return; const v = s.b[i];
    if (G.put) { if (G.legal(s).includes(i)) { if (QP.tiny($('#bd'), look) && pend !== i) { pend = i; S.tap(); draw(); return speak('格子比較小，再點一次就放下去。'); } pend = -1; return mePlay(i); } S.hmm(); return speak(G.why(s, i, i)); }
    if (G.flip && G.flip(s, i) != null) return mePlay(G.flip(s, i));
    if (own(i)) { sel = sel === i && how === 'tap' ? -1 : i; tip = null; S.tap(); const none = sel >= 0 && !targets(sel).length; draw(); if (none) speak(LG(s) ? '這顆棋救不了，換一顆看看。' : `這顆${pname(g, v)}現在沒有地方可以走。`); else status(); return; }
    if (sel < 0) { if (v) speak('這是對方的棋。先點自己的棋。'); return; }
    const L = targets(sel).filter(m => G.to(m) === i); if (!L.length) { S.hmm(); B.shake(sel); return speak(QP.why(g, s, sel, i)); }
    const t = s.t; let r = null; if (g === 'xq') { G.make(s, L[0]); r = G.result(s, log.concat({ key: G.key(s), chk: G.inCheck(s) })); G.unmake(s); } if (r && r.why === 'perp' && r.w !== t) { S.hmm(); return speak('一直用同樣的走法將軍，第三次就算輸。換一步吧。'); }
    if (L.length > 1) return promo(L); mePlay(L[0]);
  }
  function finish() {
    over.said = 1; busy = false; tok++; const w = over.w, win = two ? w !== 0 : w === me, W = side(w), kn = g === 'xq' ? pname(g, -w) : '國王';
    const why = G.overText ? G.overText(s, over, side) : { mate: `將死！${side(-w)}方的${kn}逃不掉了。`, stale: w ? `困斃！${side(-w)}方沒有棋可以走，也算輸。` : '逼和！沒有被將軍，可是也沒有棋可以走，算平手。', perp: `${side(-w)}方一直重複將軍，算輸。`, rep: '同一個局面出現三次，算平手。', quiet: g === 'xq' ? '很久都沒有人吃棋，算平手。' : '五十回合都沒有吃棋，也沒有動兵，算平手。', bare: '剩下的棋都贏不了，算平手。' }[over.why];
    const R = QP.note(rec()); let gold = 0; if (!two && win) { const day = new Date().toDateString(), c = cfg(), P = c.day === day ? c.won || [] : [], k = g + set.lv; gold = P.includes(k) ? 1 : set.lv * 2; setCfg({ day, won: P.concat(k) }); addCoins(gold); setBest(`${g}-w${set.lv}`, Math.min(3, best(`${g}-w${set.lv}`) + 1)); $('#cn').textContent = allCoins(); }
    win ? (S.win(), confetti()) : S.hmm(); speak(why, w ? 'hot' : ''); setTimeout(() => {
      if (!$('#tk') || !over) return; const d = document.createElement('div'); d.className = 'dlg'; const up = !two && win && set.lv < 5;
      d.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="dh">${two ? '' : QP.face(set.lv)}<h2 id="dh">${two ? (w ? W + '方贏了！' : '平手！') : win ? '你贏了！' : w ? '這盤輸了' : '平手！'}</h2><p>${why}</p>${two ? '' : `<p class="sy">「${win ? foe.win : w ? foe.lose : '勢均力敵，再比一場？'}」</p>`}${gold ? `<p class="gd"><i></i>金幣 +${gold}</p>` : ''}<div class="ds"><button type="button" class="rvb" data-a="rv">${IC.hint}看這盤的建議</button><button type="button" class="go" data-a="${up ? 'up' : 'again'}">${up ? `挑戰${FOES[set.lv + 1].n}` : '再下一盤'}</button>${up ? '<button type="button" data-a="again">再下一盤</button>' : !two && !win && set.lv > 1 ? `<button type="button" data-a="dn">換${FOES[set.lv - 1].n}</button>` : ''}<button type="button" data-a="see">看棋盤</button></div></div>`;
      document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; d.remove(); if (a.a === 'rv') return QP.review(R); if (a.a === 'again') QP.play(g, { lv: set.lv, me, md, ...deal() }); if (a.a === 'up') QP.play(g, { lv: set.lv + 1, me, md, ...deal() }); if (a.a === 'dn') QP.play(g, { lv: set.lv - 1, me, md, ...deal() }); };
    }, 900);
  }
  /* 悔棋：一直退到又換你走為止 */
  const canUndo = () => !G.noBack || !G.noBack(mv, two, me, s);
  function undo() {
    pend = -1; if (!mv.length || !canUndo() || (over && !two && over.w === me)) return; QP.stopThink(); tok++; S.tap(); if (over) QP.unnote(t0); do { mv.pop(); replay(); } while (!two && mv.length && s.t !== me);
    over = null; sel = -1; tip = null; busy = false; talk = two ? '' : '退回來了，換你走。'; B.show(G.view ? G.view(s) : s.b); save(); next(); if (!mine()) reply();
  }
  function hint() {
    if (busy || over || !mine()) return; busy = true; speak('幫你想一下…'); $('#hn').disabled = true; const my = ++tok;
    QP.think('hint', { game: g.toUpperCase(), fen: G.toFen(s), log, md }).then(r => { if (my !== tok || !$('#tk')) return; busy = false; if (!r || !G.legal(s).includes(r.m)) return next(); if (G.canPass && r.m === G.PASS) { next(); return speak('地盤都圍好了，可以按停一手。'); } tip = [G.from(r.m), G.to(r.m)]; sel = G.put ? -1 : tip[0]; draw(); speak(G.reason ? G.reason(s, r.m, r) : reason(r)); });
  }
  function reason(r) { // 提示的理由，只說看得到的事
    const f = G.from(r.m), t = G.to(r.m), p = pname(g, s.b[f]), c = s.b[t], was = QP.danger(g, s).includes(f), chk = G.inCheck(s); G.make(s, r.m); const ck = G.inCheck(s), end = !G.legal(s).length; G.unmake(s);
    if (end && ck) return `${p}走這裡，就將死了！`; if (chk) return `用${p}走這裡，可以解除將軍。`; if (c) return `${p}可以吃掉對方的${pname(g, c)}。`; if (ck) return `${p}走這裡，可以將軍。`; if (was) return `你的${p}有危險，先走到這裡。`; return `試試把${p}走到這裡。`;
  }
  $('#bk').onclick = () => { S.tap(); tok++; QP.stopThink(); QP.hub(g); }; $('#un').onclick = undo; $('#hn').onclick = hint; if ($('#ps')) $('#ps').onclick = () => { if (!busy && !over && mine()) { S.tap(); mePlay(G.PASS); } }; if ($('#wn')) $('#wn').onclick = () => { help = help ? 0 : 1; setCfg({ warn: help }); $('#wn').setAttribute('aria-pressed', !!help); S.tap(); draw(); speak(help ? '打開了：有危險的棋會出現驚嘆號。' : '關掉危險提醒了。'); };
  $('#ag').onclick = () => { if (mv.length < 2 || over) return QP.play(g, { lv: set.lv, me, md, ...deal() }); const d = document.createElement('div'); d.className = 'dlg'; d.innerHTML = '<div role="dialog" aria-modal="true"><h2>要重新開始嗎？</h2><p>這一盤會收起來，不能再接著下。</p><div class="ds"><button type="button" class="go" data-a="y">重新開始</button><button type="button" data-a="n">繼續下</button></div></div>'; document.body.appendChild(d); d.querySelector('button').focus(); d.onclick = e => { const b = e.target.closest('[data-a]'); if (!b && e.target !== d) return; d.remove(); if (b && b.dataset.a === 'y') { tok++; QP.stopThink(); QP.play(g, { lv: set.lv, me, md, ...deal() }); } }; };
  replay(); over = G.result(s, log); if (over) { mv = []; over = null; replay(); } B.show(G.view ? G.view(s) : s.b); talk = two ? '' : mv.length ? '接著下吧！' : foe.hi; next(); scrollTo(0, 0); if (!mine()) reply();
  QP.now = { get s() { return s; }, get over() { return over; }, get busy() { return busy; }, tap, undo, hint, pass: () => mePlay(G.PASS), get mv() { return mv; } };
};
QP.game('xq', { n: '象棋', G: XQ, side: { 1: '紅', '-1': '黑' }, danger: 1 });
QP.game('ch', { n: '西洋棋', G: CH, side: { 1: '白', '-1': '黑' }, danger: 1 });
}
