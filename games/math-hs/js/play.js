/* 【play.js】一站怎麼玩：先用幾頁動手看懂 → 5 題，難度跟著表現調整 → 這一站的燈多亮一格。
   不計時、不扣分。答錯先說哪裡可以再看，再給提示，最後才示範，並且補一題讓學生自己做對。 */
{
const { $, $$, S, T, W, UNITS, best, setBest, cfg, setCfg, allCoins, addCoins, pick, hush, esc } = MH, say = (...a) => MH.say(...a);
const app = () => $('#app'), LV = ['', '暖身', '基礎', '熟練', '進階', '挑戰'];
const OK1 = ['答對了。', '沒錯。', '對，就是這樣。', '答對了，抓到重點。'], OK2 = ['對了，改一下就想通了。', '答對了，剛剛差一點而已。', '對，這次抓到了。'], OK3 = ['現在你知道怎麼做了。', '下一題換你自己來。'], NO = ['還差一點。', '再看一次。', '這裡再想一下。'];
let G = null, cur = null; MH.LV = LV; MH.LINES = { OK1, OK2, OK3, NO };
const ico = { back: '<path d="M15 5l-7 7 7 7"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>', snd: '<path d="M4 10v4h4l5 4V6L8 10zM16 9q2 3 0 6M18.5 7q4 5 0 10"/>', bulb: '<path d="M9 18h6M10 21h4M8 14q-2-2-2-5a6 6 0 0 1 12 0q0 3-2 5v2H8z"/>' };
const ic = n => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${ico[n]}</svg>`; MH.ic = ic;
MH.badge = u => `<span class="stn"><b>${esc(MH.LN[u.g].c)}</b>${String(u.no).padStart(2, '0')}</span>`;

function frame(u, inner, foot = '') {
  hush(); if (cur) cur.gone = 1; cur = null; document.body.className = 'play ln' + u.ln;
  app().innerHTML = `<header class="bar"><button type="button" class="ib" id="bk" aria-label="回路線">${ic('back')}</button><div class="track" id="trk" aria-hidden="true"></div><span class="sr" id="prog" aria-live="polite"></span>${MH.hasVoice ? `<button type="button" class="ib" id="rd" aria-label="念這一頁">${ic('snd')}</button>` : ''}<button type="button" class="ib" id="dr" aria-label="打開計算紙">${ic('pen')}</button><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header>${inner}${foot}`;
  $('#bk').onclick = () => { S.tap(); quit(); }; $('#dr').onclick = () => { S.tap(); draft(); }; if ($('#rd')) $('#rd').onclick = () => MH.readPage(1); scrollTo(0, 0);
}
MH.toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); };
function quit() { hush(); cur = null; const u = G && G.u; G = null; closeDraft(); MH.line(u ? u.g : 7, u && u.id); }
const startLv = u => { const b = best(u.id), f = { easy: 1, mid: 2, hard: 4 }[cfg().feel || 'easy'] || 1; return b ? Math.min(5, Math.max(f, b + (b < 5 ? 1 : 0))) : f; };
MH.startLv = startLv;
function begin(id, lv, noLesson) {
  const u = UNITS.find(x => x.id === id); if (!u || !u.make) return; setCfg({ last: id });
  G = { u, lv: lv || startLv(u), n: 5, i: 0, coins: 0, helped: 0, extra: 0, up: 0, dn: 0, seen: new Set(), log: [] }; G.lv0 = G.lv; if (u.lesson && !noLesson) { G.les = u.lesson(); G.li = 0; task(G.les[0], 1); } else next();
}
MH.begin = begin; MH.quit = quit;
function gen(u, lv) { let q, k; for (let t = 0; t < 40; t++) { q = u.make(lv); k = JSON.stringify([q.q, q.p.f, q.p.a, q.p.e]); if (!G || !G.seen.has(k)) break; } if (G) G.seen.add(k); q.lv = lv; return q; }
MH.gen = gen;
function next() { if (G.i >= G.n + G.extra) return end(); task(gen(G.u, G.lv), 0); }
function track() { const n = G.les ? G.les.length : G.n + G.extra, i = G.les ? G.li : G.i; $('#trk').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join(''); $('#prog').textContent = `${G.les ? '第' : '第'} ${i + 1} ${G.les ? '頁' : '題'}，一共 ${n}`; }
function task(q, les) {
  const u = G.u, free = les && q.p.free; frame(u, `<main class="stage"><div class="ask"><div class="tg">${MH.badge(u)}<span>${les ? u.n : `${u.n}・${LV[q.lv]}`}</span>${les ? '<button type="button" id="skip">直接做題</button>' : ''}</div>${q.t ? `<h2>${T(q.t)}</h2>` : ''}${q.q ? `<p id="qt">${T(q.q)}</p>` : ''}</div><div class="host" id="host"></div><div class="fb" id="fb" aria-live="polite" hidden></div></main>`, `<footer class="act"><button type="button" class="hint" id="hint">${ic('bulb')}提示</button><button type="button" class="ok" id="ok" disabled>${free ? '下一頁' : '確認'}</button></footer>`);
  track(); const c = cur = { q, les, free, miss: 0, help: 0, hi: 0, done: 0 };
  const api = { changed() { if (cur !== c || c.done || !c.w) return; $('#ok').disabled = !c.w.ready(); if (!c.stay) $('#fb').hidden = true; c.stay = 0; }, tip(t) { fb('tip', t); c.stay = 1; }, done() { if (cur === c && !$('#ok').disabled) $('#ok').click(); }, label(t) { $('#ok').textContent = t; } };
  c.w = W[q.w]($('#host'), q, api); api.changed(); if ($('#skip')) $('#skip').onclick = () => { S.tap(); G.les = null; next(); };
  $('#hint').hidden = !!free || !(q.hint || []).length; $('#hint').onclick = () => { S.tap(); help(); }; $('#ok').onclick = () => { if (c.done) return go(); if (c.w.step && c.w.step()) { S.tap(); $('#fb').hidden = true; c.stay = 0; return; } judge(); }; MH.readPage && MH.readPage();
}
function fb(cls, t) { const f = $('#fb'); f.hidden = false; f.className = 'fb ' + cls; f.innerHTML = T(t); if (MH.readFb) MH.readFb(t); f.scrollIntoView({ block: 'nearest', behavior: MH.still() ? 'auto' : 'smooth' }); }
function help() { const c = cur, hs = c.q.hint || []; c.help++; if (c.hi < hs.length) { fb('tip', hs[c.hi++]); c.stay = 1; if (c.hi >= hs.length) $('#hint').innerHTML = '看做法'; return; } show(); }
function show() { const c = cur; if (c.done) return; c.done = 1; c.w.solve(); fb('why', `<b>做法</b> ${c.q.how ? `<ol>${c.q.how.map(x => `<li>${x}</li>`).join('')}</ol>` : c.q.why || ''}`); after(false); }
function judge() {
  const c = cur, r = c.w.check(); if (r.ok) return c.free ? (S.tap(), go()) : right(); if (r.near) { S.put(); fb('tip', r.msg); c.stay = 1; return; }
  c.miss++; S.hmm(); const hs = c.q.hint || []; let t = r.msg || pick(NO); if ((!r.msg || c.miss > 1) && hs[c.hi]) t += ' ' + hs[c.hi++]; fb('no', t); c.stay = 1; if (c.miss >= 2) { $('#hint').hidden = false; $('#hint').classList.add('glow'); if (c.hi >= hs.length) $('#hint').innerHTML = '看做法'; }
}
function right() { const c = cur; c.done = 1; c.w.freeze(); const clean = !c.miss && !c.help; S.ok(); fb('yes', `<b>${c.les ? '對了。' : clean ? pick(OK1) : pick(OK2)}</b> ${c.q.why || ''}`); after(true, clean); }
function after(ok, clean) {
  const c = cur; $('#hint').hidden = true; $('#ok').disabled = false; $('#ok').textContent = c.les ? '下一頁' : '下一題'; $('#ok').classList.add('nx'); if (c.les) return;
  if (ok) { const n = clean ? 2 : 1; G.coins += n; addCoins(n); } if (clean) { G.up++; G.dn = 0; } else { G.up = 0; if (!ok || c.help > 1 || c.miss > 1) G.dn++; else G.dn = 0; }
  if (!ok) { G.helped++; if (G.extra < 2) G.extra++; } G.log.push({ lv: c.q.lv, solo: ok }); $('#cn').textContent = allCoins();
  if (G.up >= 2 && G.lv < 5 && G.lv < G.lv0 + 2) { G.lv++; G.up = 0; } else if (G.dn >= 2 && G.lv > 1) { G.lv--; G.dn = 0; }
}
function go() { S.tap(); if (cur.les) { G.li++; if (G.li >= G.les.length) { G.les = null; return ready(); } return task(G.les[G.li], 1); } G.i++; next(); }
function ready() { frame(G.u, `<main class="stage mid"><div class="tg">${MH.badge(G.u)}<span>${G.u.n}</span></div><h2>換你做 5 題</h2><p>不計時，答錯不扣分。卡住就按「提示」。</p><div class="feel" role="group" aria-label="從哪個難度開始">${LV.slice(1).map((n, i) => `<button type="button" data-l="${i + 1}" aria-pressed="${G.lv === i + 1}">${n}</button>`).join('')}</div><button type="button" class="go" id="go">開始</button></main>`); $('#trk').innerHTML = ''; $('.feel').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; S.tick(); G.lv = G.lv0 = +b.dataset.l; $$('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === b)); }; $('#go').onclick = () => { S.tap(); next(); }; MH.readPage && MH.readPage(); }
MH.ring = (n, s = 44) => { const r = 17, L = []; for (let i = 0; i < 5; i++) { const a = (-90 + i * 72 + 7) * Math.PI / 180, z = (-90 + i * 72 + 65) * Math.PI / 180; L.push(`<path class="${i < n ? 'on' : ''}" d="M${22 + r * Math.cos(a)} ${22 + r * Math.sin(a)}A${r} ${r} 0 0 1 ${22 + r * Math.cos(z)} ${22 + r * Math.sin(z)}"/>`); } return `<svg class="ring" viewBox="0 0 44 44" width="${s}" height="${s}" role="img" aria-label="練到第 ${n} 級，一共 5 級">${L.join('')}<circle cx="22" cy="22" r="${n ? 9 : 5}" class="${n ? 'on' : ''}"/></svg>`; };
function end() {
  const u = G.u, old = best(u.id), g = G; let top = 0; for (let l = 5; l >= 1; l--) if (g.log.filter(x => x.solo && x.lv >= l).length >= 3) { top = l; break; } const now = Math.max(old, top || (old || 1)); setBest(u.id, now); setCfg({ rounds: (cfg().rounds || 0) + 1 });
  const own = g.log.filter(x => x.solo).length, head = !old ? '這一站通車了' : now > old ? `升到「${LV[now]}」` : '又多熟一點', sib = UNITS.filter(x => x.g === u.g && x.make), nx = sib[(sib.indexOf(u) + 1) % sib.length];
  frame(u, `<main class="stage mid">${MH.ring(now, 150)}<h2>${head}</h2><p>${u.n}：自己做對 ${own} 題${g.helped ? `，另外看懂 ${g.helped} 題` : ''}。</p><div class="lv5">${LV.slice(1).map((n, i) => `<i class="${i < now ? 'on' : ''}">${n}</i>`).join('')}</div><p class="gain"><i class="ci"></i>＋${g.coins}</p><button type="button" class="go" id="again">${now < 5 ? `再一回（${LV[Math.min(5, now + 1)]}）` : '再一回'}</button><button type="button" class="sec" id="nx">下一站：${nx.n}</button><button type="button" class="lnk" id="all">回路線圖</button></main>`);
  $('#trk').innerHTML = ''; MH.readPage && MH.readPage(); S.win(); $('#again').onclick = () => { S.tap(); begin(u.id, null, 1); }; $('#nx').onclick = () => { S.tap(); begin(nx.id); }; $('#all').onclick = () => { S.tap(); G = null; MH.home(); };
}
/* ---------- 計算紙：可以用手指或筆寫，換題會清掉 ---------- */
let dft = null; const closeDraft = () => { if (dft) { dft.remove(); dft = null; } };
function draft() {
  if (dft) return closeDraft(); const d = dft = document.createElement('section'); d.className = 'draft'; d.setAttribute('aria-label', '計算紙'); d.innerHTML = '<div><b>計算紙</b><button type="button" data-a="u">退一筆</button><button type="button" data-a="c">擦掉</button><button type="button" data-a="x">收起來</button></div><canvas></canvas>'; document.body.appendChild(d);
  const cv = $('canvas', d), cx = cv.getContext('2d'), r = devicePixelRatio || 1; let L = draft.keep && draft.k === (cur && cur.q) ? draft.keep : [], on = null; draft.k = cur && cur.q; draft.keep = L; const fit = () => { cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r; red(); };
  function red() { cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.lineWidth = 2.4; cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = getComputedStyle(cv).color; for (const s of L) { cx.beginPath(); s.forEach((p, i) => i ? cx.lineTo(...p) : cx.moveTo(...p)); if (s.length < 2) cx.lineTo(s[0][0] + .1, s[0][1]); cx.stroke(); } }
  const at = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }; cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} on = [at(e)]; L.push(on); red(); }; cv.onpointermove = e => { if (!on) return; (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(x => on.push(at(x))); red(); }; cv.onpointerup = cv.onpointercancel = () => { on = null; };
  d.onclick = e => { const a = e.target.dataset.a; if (a === 'u') L.pop(); if (a === 'c') L.length = 0; if (a === 'x') { S.tap(); return closeDraft(); } if (a) red(); }; fit();
}
MH.play = { get cur() { return cur; }, get G() { return G; }, judge, help };
}
