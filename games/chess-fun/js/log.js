/* 【log.js】對局紀錄和建議。每下完一盤，記：什麼棋、對手、開始和結束時間、輸贏、幾步。
   存在 kg_qp_log_<孩子>（只在這台，不進雲端的金幣存檔，免得存檔太大）：最多 200 盤，最新 25 盤才留走過的步，可以再看建議。
   登入的帳號另外在「使用紀錄」多一行字（KGUse.ev），家長的管理頁看得到。 */
{
const { $, S, store, cfg, hush, read, btn, press, IC, FOES } = QP;
const KEEP = 200, MOVES = 25, key = () => 'kg_qp_log' + (k => k ? '_' + k : '')(store.get('cloud_kid', '')), all = () => { const L = store.get(key(), []); return Array.isArray(L) ? L.filter(x => x && QP.INFO[x.g]) : []; };
QP.logs = g => all().filter(x => !g || x.g === g).sort((a, b) => b.b - a.b);
const put = L => store.set(key(), L.slice(-KEEP).map((x, i, A) => i < A.length - MOVES ? (({ m, f, rv, ...o }) => o)(x) : x));
const out = r => QP.INFO[r.g].out ? QP.INFO[r.g].out(r) : r.w == null ? '沒下完' : !r.lv ? (r.w ? r.s + '方贏' : '平手') : r.w === r.me ? '贏了' : r.w ? '輸了' : '平手', cls = r => QP.INFO[r.g].cls ? QP.INFO[r.g].cls(r) : r.w == null ? 'q' : !r.lv ? 'd' : r.w === r.me ? 'w' : r.w ? 'l' : 'd';
const foe = r => QP.INFO[r.g].foe ? QP.INFO[r.g].foe(r) : r.lv ? `和${FOES[r.lv].n}（${FOES[r.lv].lv}）` : '兩個人一起下', mode = r => { const M = QP.INFO[r.g].modes, z = M && M.find(x => x.id === r.md); return QP.NM[r.g] + (z ? `・${z.n}` : ''); };
const p2 = n => String(n).padStart(2, '0'), D = t => new Date(t), day = t => `${D(t).getMonth() + 1}月${D(t).getDate()}日`, hm = t => `${D(t).getHours()}:${p2(D(t).getMinutes())}`, span = r => `${day(r.a)} ${hm(r.a)} 到 ${day(r.b) === day(r.a) ? '' : day(r.b) + ' '}${hm(r.b)}`;
QP.span = span;
QP.note = r => { put(all().filter(x => x.a !== r.a).concat(r)); try { if (window.KGUse && KGUse.ev) KGUse.ev(`下棋：${mode(r)}，${foe(r)}，${out(r)}，${r.n} ${QP.INFO[r.g].unit || '步'}`); } catch (e) {} return r; };
QP.unnote = a => put(all().filter(x => x.a !== a));
QP.logList = (g, n = 1e9) => `<ol class="lg">${QP.logs(g).slice(0, n).map(r => `<li><button type="button" data-t="${r.a}"><em class="${cls(r)}">${out(r)}</em><b>${mode(r)}，${foe(r)}</b><small>${span(r)}，${r.n} ${QP.INFO[r.g].unit || '步'}</small></button></li>`).join('')}</ol>`;
QP.logTap = () => { const e = $('.lg'); if (e) e.onclick = x => { const b = x.target.closest('[data-t]'); if (!b) return; S.tap(); const r = all().find(z => z.a === +b.dataset.t); if (r) QP.review(r); }; };
QP.logPage = g => {
  hush(); document.body.className = 'hu ' + (g || 'lgp'); const L = QP.logs(g), W = L.filter(r => cls(r) === 'w').length, Z = L.filter(r => cls(r) === 'l').length;
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">${g ? '回' + QP.NM[g] : '回首頁'}</button><h1>下過的棋</h1></header><main class="wrap"><p class="ru">${L.length ? `和電腦下：贏 ${W} 盤，輸 ${Z} 盤。點一盤，可以看建議。` : '還沒有下過的棋。下完一盤，就會記在這裡。'}</p>${QP.logList(g)}<p class="ru">紀錄只存在這台，留最近 ${KEEP} 盤；最近 ${MOVES} 盤可以看建議。</p></main>`;
  $('#bk').onclick = () => { S.tap(); g ? QP.hub(g) : QP.home(); }; QP.logTap(); scrollTo(0, 0);
};
/* 兩句開場：照輸贏說，都是鼓勵的話 */
const OPEN = { w: '這盤你贏了，下得很好！來看看哪幾步最棒。', l: '輸了也沒關係，每一盤都能學到東西。來看看這幾步。', d: '勢均力敵，下得很認真！來看看這幾步。', q: '這盤還沒下完，先看看走過的這幾步。', t: '兩個人都很認真！來看看這幾步。' };
const NONE = '看完了，沒有找到特別要改的地方，繼續保持！', SMALL = '這是電腦看棋的想法，當作參考就好。', OLD = '這盤太久以前了，只留下時間和輸贏。', WAITS = '貓頭鷹爺爺正在看這盤棋…';
QP.REVSAY = [...Object.values(OPEN), NONE];
QP.review = (r, nx) => {
  if (QP.INFO[r.g].review) return QP.INFO[r.g].review(r, nx);
  hush(); const g = r.g, G = QP.RULE[g](), I = QP.INFO[g], look = I.look ? I.look(r.md) : g, start = r.f || (G.start ? G.start(r.md) : G.START); document.body.className = 'le rvw ' + g;
  $('#app').innerHTML = `<header class="bar"><button type="button" class="ib" id="bk">回${QP.NM[g]}</button><h1>這盤的建議</h1><button type="button" class="vo" id="vo" hidden></button></header><main class="game"><section class="tell"><div class="who">${QP.face(5)}<div id="tx"></div></div><div class="nav" id="nv"></div></section><div class="bw" id="bd"></div></main>`;
  let L = null, i = -1; const go = () => { S.tap(); QP.hub(g); }; $('#bk').onclick = go; $('#vo').onclick = press;
  const at = n => { const s = G.fromFen(start); (r.m || []).slice(0, n).forEach(m => G.make(s, m)); return s; }, board = (s, fl) => { const B = QP.board($('#bd'), look, { flip: fl && !I.noflip, tap() {}, canDrag: () => false }); B.show(G.view ? G.view(s) : s.b); return B; }, ft = m => G.lastOf ? G.lastOf(m) : [G.from(m), G.to(m)];
  const who = x => { const s = at(x.i), n = r.m.slice(0, x.i + 1).filter((m, k) => at1[k] === s.t).length; return `${r.lv ? '你' : G.sideName ? G.sideName(s, s.t) + '方' : QP.SIDE[g][s.t] + '方'}的第 ${n} 步`; }; let at1 = [];
  if (r.m) { const s = G.fromFen(start); at1 = r.m.map(m => { const t = s.t; G.make(s, m); return t; }); }
  function page() {
    const n = L.length, x = L[i]; if (i < 0) {
      $('#tx').innerHTML = `<h2>${mode(r)}：${out(r)}</h2><p class="tm">${span(r)}，下了 ${r.n} 步</p><p data-r>${!r.m ? OLD : n ? OPEN[r.w == null ? 'q' : r.lv ? cls(r) : 't'] : NONE}</p>${n ? `<p class="tm">${SMALL}</p>` : ''}`; const s = at(1e9), B = board(s, r.me < 0); B.mark({ last: r.m && r.m.length ? ft(r.m[r.m.length - 1]) : [], own: r.w != null && G.ownMap ? G.ownMap(s) : null, win: G.winLine ? G.winLine(s) : [] });
    } else {
      const s = at(x.i), m = r.m[x.i], tip = x.k === 'tip', put = G.put || G.from(m) === G.to(m), B = tip ? board(s, s.t < 0 && r.lv) : board(at(x.i + 1), s.t < 0 && r.lv);
      $('#tx').innerHTML = `<h2><i class="tg ${x.k}">${tip ? '可以更好' : '下得好'}</i>${who(x)}</h2><p data-r>${x.x}</p>${tip ? `<p class="tm">${put ? '黃色那格' : '黃色那兩格'}是${r.lv ? '你' : ''}那時候走的。</p>` : ''}`;
      B.mark(tip ? { last: ft(m), arrows: x.m != null && !(G.put || G.from(x.m) === G.to(x.m)) ? [[G.from(x.m), G.to(x.m)]] : [], stars: x.m != null && (G.put || G.from(x.m) === G.to(x.m)) ? [G.to(x.m)] : [] } : { last: ft(m) });
    }
    $('#nv').innerHTML = `${i >= 0 ? '<button type="button" id="pv">上一個</button>' : ''}${i < n - 1 ? `<button type="button" class="go" id="nx">${i < 0 ? '開始看' : '下一個'}</button>` : '<button type="button" class="go" id="nx">看完了</button>'}`;
    if ($('#pv')) $('#pv').onclick = () => { S.tap(); i--; page(); }; $('#nx').onclick = () => { if (i < n - 1) { S.tap(); i++; page(); } else go(); }; read(); if (matchMedia('(max-width:899px)').matches) scrollTo(0, 0);
  }
  const ready = R => { if (!$('.rvw #tx') && !document.body.classList.contains('rvw')) return; L = Array.isArray(R) ? R : []; page(); };
  board(at(1e9), r.me < 0); if (!r.m || r.m.length < 2) return ready([]); $('#tx').innerHTML = `<p>${WAITS}</p>`; const mine = $('#tx');
  QP.think('review', { game: g.toUpperCase(), start, mv: r.m, me: r.lv ? r.me : 0, md: r.md }).then(R => { if ($('#tx') === mine) ready(R); }); QP.nowR = { get L() { return L; }, get i() { return i; }, r };
};
}
