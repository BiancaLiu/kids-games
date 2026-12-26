/* 【home.js】首頁（選象棋或西洋棋）和每一種棋的大廳（和電腦下、兩個人下、教我下）。
   以後要加別種棋：在 GAMES 加一行，寫好規則（像 xq.js）、棋盤（board.js）和課（l-xq.js）。 */
{
const { $, S, cfg, setCfg, best, allCoins, read, hush, btn, press, IC, FOES } = QP;
const town = /[?&]from=town\b/.test(location.search), inHub = () => { try { return window.parent !== window; } catch (e) { return true; } };
const out = () => { if (town) return void (location.href = '../art-town/'); if (inHub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
const GAMES = [
  { id: 'xq', n: '象棋', d: '紅方和黑方隔著一條河，看誰先抓到對方的將或帥。', v: [1, -1] },
  { id: 'ch', n: '西洋棋', d: '從來沒下過也沒關係，從認識棋盤開始教。', v: [6, -2] },
  { id: 'gm', n: '五子棋', d: '輪流放棋子，誰先把五顆連成一條線就贏。', v: [1, -1] },
  { id: 'bq', n: '暗棋', d: '棋子全部蓋起來，翻開才知道是什麼，運氣和動腦都要。', v: [1, 99] },
  { id: 'ot', n: '黑白棋', d: '把對方夾在中間，就能全部翻成你的顏色。', v: [1, -1] },
  { id: 'ck', n: '跳棋', d: '踩著別人跳過去，看誰先全部跳到對面。', v: [1, -1] },
  { id: 'go', n: '圍棋', d: '從小棋盤開始，先學吃子，再學圍地盤。', v: [1, -1] },
  { id: 'mj', n: '麻將', d: '台灣十六張，從認識牌開始學，和三隻小動物一起打。', v: [31, 9] }].filter(z => QP.INFO[z.id]);
const art = z => { const f = QP.LOOK[QP.INFO[z.id].look ? QP.INFO[z.id].look('') : z.id].face; return `<svg class="art" viewBox="-100 -52 200 106"><g transform="translate(-48 0)">${f(z.v[0])}</g><g transform="translate(48 0)">${f(z.v[1])}</g></svg>`; };
const ready = g => !!(QP.INFO[g] && (QP.LESSONS[g] || []).length), got = g => QP.LESSONS[g].filter(l => best(`${g}-${l.id}`)).length;
const bar = (t, id, back) => `<header class="bar"><button type="button" class="ib" id="${id}">${back}</button><h1>${t}</h1><button type="button" class="vo" id="vo" hidden></button><span class="coin"><i></i><b id="cn">${allCoins()}</b></span><span id="kg-cloud-slot"></span></header>`;
QP.home = () => {
  hush(); document.body.className = 'ho';
  $('#app').innerHTML = `${bar('', 'bk', town ? '回小鎮' : '回樂園')}<main><section class="hero"><div class="ht"><h1 data-r>下棋好好玩</h1><p data-r>到榕樹下找個位子，挑一種棋，和小動物玩一盤吧。</p></div>${QP.scene()}</section>
  <section class="wrap gm">${GAMES.map(z => `<button type="button" class="gc ${z.id}" data-g="${z.id}" ${ready(z.id) ? '' : 'disabled'}>${art(z)}<b>${z.n}</b><span>${ready(z.id) ? z.d : '老師還在備課，做好就會打開。'}</span></button>`).join('')}</section>${QP.logs().length ? '<section class="wrap"><button type="button" class="mr" id="al">看下過的棋</button></section>' : ''}</main>`;
  if ($('#al')) $('#al').onclick = () => { S.tap(); QP.logPage(); }; $('#bk').hidden = !!window.QPPV; $('#bk').onclick = () => { S.tap(); out(); }; $('#vo').onclick = press; $('.gm').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { S.tap(); QP.hub(b.dataset.g); } }; btn(); scrollTo(0, 0); read();
};
QP.hub = (g, to) => {
  hush(); document.body.className = 'hu ' + g; const L = QP.LESSONS[g], sv = QP.saved(g), n = got(g), next = L.find(l => !best(`${g}-${l.id}`)); let me = cfg()['me' + g] === -1 ? -1 : 1; const SD = QP.SIDE[g], I = QP.INFO[g]; let md = I.modes ? (I.modes.find(z => z.id === cfg()['md' + g]) || I.modes[0]).id : undefined; const deal = () => I.deal ? { fen: I.deal() } : {};
  $('#app').innerHTML = `${bar(QP.NM[g], 'bk', '換一種棋')}<main class="wrap">
  ${sv ? `<button type="button" class="cont" id="ct">${sv.lv ? QP.face(sv.lv) : ''}<span><b>${I.solo ? "接著打" : "接著下"}</b><small>${I.svt ? I.svt(sv) : sv.lv ? `和${FOES[sv.lv].n}的那一盤，下了 ${sv.mv.length} 步` : `兩個人的那一盤，下了 ${sv.mv.length} 步`}</small></span></button>` : ''}
  <section id="vs"><h2 data-r>${I.who || '和電腦下'}</h2><p data-r>先選難度。第一次玩，從小雞開始。</p>${I.modes ? `<div class="sd md" role="group" aria-label="玩法"><span>玩法</span>${I.modes.map(m => `<button type="button" data-m="${m.id}">${m.n}</button>`).join('')}</div>` : ''}<div class="fo">${FOES.slice(1).map((f, i) => `<button type="button" data-l="${i + 1}">${QP.face(i + 1)}<em>${f.lv}</em><b>${f.n}</b><small>${f.d}</small><span class="s3" aria-label="贏過 ${best(`${g}-w${i + 1}`)} 次，最多記三次">${[1, 2, 3].map(k => `<i class="${k <= best(`${g}-w${i + 1}`) ? 'y' : ''}"></i>`).join('')}</span></button>`).join('')}</div>
  ${I.solo ? '</section>' : `<div class="sd" id="sd" role="group" aria-label="你要用哪一邊"><span>你要用</span><button type="button" data-s="1">${I.first || SD[1] + '棋，先走'}</button><button type="button" data-s="-1">${I.second || SD[-1] + '棋，後走'}</button></div></section>
  <section class="tw"><h2 data-r>兩個人一起下</h2><p data-r>和家人用同一台輪流走，規則由遊戲幫忙看。</p><button type="button" class="go" id="two">擺好棋盤</button></section>`}
  <section id="ln"><h2 data-r>教我${I.solo ? '打' : '下'}${QP.NM[g]}</h2>${I.rule ? `<p class="ru" data-r>${I.rule}</p>` : ''}<p>${n ? `學會 ${n} 課，一共 ${L.length} 課。` : `一共 ${L.length} 課，邊看邊動手走。`}</p>${L[0].u ? '' : '<ol class="ls">'}${L.map((l, i) => `${l.u && l.u !== (L[i - 1] || {}).u ? `${i ? '</ol>' : ''}<h3>${l.u}</h3><ol class="ls">` : ''}<li><button type="button" data-i="${l.id}" class="${best(`${g}-${l.id}`) ? 'y' : l === next ? 'x' : ''}"><i>${best(`${g}-${l.id}`) ? IC.ok : i + 1}</i><b>${l.n}</b><small>${l.d}</small></button></li>`).join('')}</ol></section>
  ${QP.logs(g).length ? `<section class="tw"><h2 data-r>${I.solo ? '打過的牌' : '下過的棋'}</h2>${QP.logList(g, 3)}<button type="button" class="mr" id="al">看全部紀錄</button></section>` : ''}</main>`; QP.logTap(); if ($('#al')) $('#al').onclick = () => { S.tap(); QP.logPage(g); };
  if (I.modes) $('.md').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { md = b.dataset.m; setCfg({ ['md' + g]: md }); S.tap(); side(); } };
  const side = () => { document.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === md)); document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === me)); }; side(); btn();
  $('#bk').onclick = () => { S.tap(); QP.home(); }; $('#vo').onclick = press; if ($('#sd')) $('#sd').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { me = +b.dataset.s; setCfg({ ['me' + g]: me }); S.tap(); side(); } };
  $('.fo').onclick = e => { const b = e.target.closest('[data-l]'); if (b) { S.tap(); QP.play(g, { lv: +b.dataset.l, me, md, ...deal() }); } }; if ($('#two')) $('#two').onclick = () => { S.tap(); QP.play(g, { lv: 0, md, ...deal() }); }; if (sv) $('#ct').onclick = () => { S.tap(); QP.play(g, sv); };
  $('#ln').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { S.tap(); QP.lesson(g, b.dataset.i, best(`${g}-${b.dataset.i}`) ? 0 : (cfg().at || {})[`${g}-${b.dataset.i}`] || 0); } }; scrollTo(0, 0); if (to === 'learn') $('#ln').scrollIntoView(); read();
};
QP.boot = () => { const h = new URLSearchParams(location.search).get('g') || location.hash.slice(1); if (QP.RULE[h] && ready(h)) QP.hub(h); else QP.home(); };
}
/* 右上角的登入牌子（cloud.js 只放一次）：換頁會重畫標頭，所以記住它，回到大廳再放回去；下棋時收起來 */
(() => {
  let host, seated;
  new MutationObserver(() => {
    const h = document.getElementById('kg-cloud'), s = document.getElementById('kg-cloud-slot'); if (h && h !== host) { host = h; seated = h.parentNode !== document.body; } if (!host) return;
    if (!seated) { const d = s ? '' : 'none'; if (host.style.display !== d) host.style.display = d; } else if (s && !s.contains(host)) s.appendChild(host);
  }).observe(document.body, { childList: true, subtree: true });
})();
