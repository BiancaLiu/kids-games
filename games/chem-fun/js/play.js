/* 【play.js】一個單元怎麼玩：封面 → 一步一步動手玩 → 亮起格子 → 挑戰 5 題（最多 3 顆星）。不計時、答錯不扣分。
   步驟和題目長一樣：{ t: 小標題, p: 說明, w: 玩法, o: 玩法的設定, ok: 做對以後的說明, tip: [提示] } */
{
const { $, $$, S, W, fmt, say, hush, best, setBest, cfg, setCfg, allCoins, addCoins, confetti, mix, pick } = CF;
const app = () => $('#app'); let G = null, cur = null;
const NO = ['還差一點點，再試一次。', '不是這個，再想想看。', '快想到了，再看一次題目。'], OK = ['答對了！', '沒錯！', '就是這樣！', '做到了！'];
CF.LINES = { NO, OK };
const stars = n => `<span class="stars" aria-label="${n} 顆星">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}" aria-hidden="true"><path d="M12 2.5l2.9 6.1l6.6.8l-4.9 4.6l1.3 6.6L12 17.3l-5.9 3.3l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`).join('')}</span>`;
CF.stars = stars;
const bar = (mid, lab) => `<header class="bar"><button type="button" class="ib" id="bk" aria-label="${lab}"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8l8 8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${mid}<button type="button" class="ib" id="snd"></button><span class="coin"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f2b81b"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#a87400" stroke-width="1.8"/></svg><b id="cn">${allCoins()}</b></span></header>`;
CF.bar = bar;
function stop() { if (cur && cur.w && cur.w.stop) cur.w.stop(); cur = null; hush(); }
CF.stopPlay = stop;
function page(u, html, back) { stop(); $$('.conf').forEach(c => c.remove()); document.body.className = 'in st-' + u.st; app().innerHTML = html; scrollTo(0, 0); $('#bk').onclick = () => { S.tap(); stop(); back(); }; $('#snd').onclick = CF.sndTap; CF.paint(); }

/* 封面 */
CF.open = id => {
  const u = CF.LIST.find(x => x.id === id); if (!u) return CF.home(); if (!u.steps) return CF.toast('這個單元還在準備'); setCfg({ last: id }); const b = best(id), g = CF.STG[u.st];
  page(u, bar(`<h1>${g[0]}</h1>`, '回單元表') + `<main class="cover"><div class="tile lg on"><small>${u.no}</small><b>${u.c}</b></div><h2>${u.n}</h2><p class="lead">${fmt(u.d)}</p>${b ? stars(b) : ''}<div class="btns"><button type="button" class="go" id="go">${b ? '再玩一次' : '開始玩'}</button>${u.q ? `<button type="button" class="sec" id="ch">挑戰 5 題</button>` : ''}</div>${u.link ? `<p class="lk">${u.link.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</p>` : ''}<p class="code">${g[2]}${u.sub ? '・' + u.sub : ''}・課綱 ${u.code}</p></main>`, () => CF.home(u.st));
  $('#go').onclick = () => { S.tap(); G = { u, i: 0, L: u.steps, miss: 0 }; next(); }; if ($('#ch')) $('#ch').onclick = () => { S.tap(); quiz(u); }; say([u.n + '。', u.d]);
};
function quiz(u) { G = { u, i: 0, L: mix(u.q).slice(0, 5), quiz: 1, first: 0 }; next(); }
const next = () => G.i >= G.L.length ? (G.quiz ? endQuiz() : endUnit()) : run(G.L[G.i]);

function run(s) {
  const u = G.u, n = G.L.length; page(u, bar(`<div class="dots" role="img" aria-label="第 ${G.i + 1} 步，一共 ${n} 步">${G.L.map((_, i) => `<i class="${i < G.i ? 'd' : i === G.i ? 'n' : ''}"></i>`).join('')}</div>`, '離開這個單元') + `<main class="step"><div class="txt">${s.t ? `<h2>${fmt(s.t)}</h2>` : ''}<p>${fmt(s.p)}</p></div><div class="host" id="host"></div><div class="fb" id="fb" aria-live="polite" hidden></div></main><footer class="act"><button type="button" class="hint" id="hint">提示</button><button type="button" class="nx" id="nx" disabled>${G.i + 1 < n ? '下一步' : '完成'}</button></footer>`, () => CF.open(u.id));
  const c = cur = { s, miss: 0, help: 0, done: 0 }, me = () => cur === c, tips = s.tip || [];
  const box = (cls, t) => { const f = $('#fb'); f.hidden = false; f.className = 'fb ' + cls; f.innerHTML = fmt(t); };
  const api = {
    u, say(t) { if (me() && !c.done) say(t, 2); }, tip(t, quiet, sp) { if (!me() || c.done) return; box('tip', t); say(sp || t, 1); },
    no(t, sp) { if (!me() || c.done) return; c.miss++; S.hmm(); t = t || pick(NO); box('no', t); say(sp || t); },
    win(t) { if (!me() || c.done) return; c.done = 1; S.ok(); const clean = !c.miss && !c.help, a = pick(OK), k = t || s.ok || ''; box('yes', `**${a}** ${k}`); say([a, k]); if (G.quiz && clean) G.first++; addCoins(clean ? 2 : 1); if (clean) confetti(10); $('#nx').disabled = false; $('#hint').hidden = true; $('#fb').scrollIntoView({ block: 'nearest', behavior: CF.still() ? 'auto' : 'smooth' }); }
  };
  c.api = api; const W1 = W[s.w || 'pick']; c.w = W1($('#host'), s.o || s, api) || {}; say([s.t ? s.t + '。' : '', s.p].concat(c.w.read || []));
  if (s.w === 'read') { $('#nx').disabled = false; c.done = 1; $('#hint').hidden = true; } if (!tips.length && !c.w.solve) $('#hint').hidden = true;
  $('#hint').onclick = () => { S.tap(); if (c.done) return; c.help++; if (c.help <= tips.length) { api.tip(tips[c.help - 1]); if (c.help >= tips.length && c.w.solve) $('#hint').textContent = '做給我看'; } else if (c.w.solve) { $('#hint').disabled = true; c.w.solve(); } }; if (!tips.length && c.w.solve) $('#hint').textContent = '做給我看';
  $('#nx').onclick = () => { S.tap(); G.i++; next(); };
}
W.read = (host, o) => { host.innerHTML = (o.html || '') + (o.list ? `<ul class="rlist">${o.list.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''); return { read: o.list || [] }; };

function endUnit() {
  const u = G.u, old = setBest(u.id, 1), n = CF.LIST.filter(x => x.st === u.st && best(x.id)).length; if (!old) addCoins(5);
  page(u, bar('<h1>完成</h1>', '回單元封面') + `<main class="cover end"><div class="tile lg on pop"><small>${u.no}</small><b>${u.c}</b></div><h2>${old ? '又玩了一次' : '點亮一格了'}</h2><p class="lead">${CF.STG[u.st][0]}已經亮了 ${n} 格。${u.q ? '再挑戰 5 題，最多可以拿 3 顆星。' : ''}</p>${stars(Math.max(old, 1))}<div class="btns">${u.q ? '<button type="button" class="go" id="ch">挑戰 5 題</button>' : ''}<button type="button" class="sec" id="nu">下一個單元</button><button type="button" class="lnk" id="hm">回單元表</button></div></main>`, () => CF.open(u.id)); wire(u); S.win(); confetti(30); say(old ? '又玩了一次。' : '點亮一格了。');
}
function endQuiz() {
  const u = G.u, f = G.first, s = f >= 5 ? 3 : f >= 3 ? 2 : 1, old = setBest(u.id, s), t = s === 3 ? '全部一次就對' : s === 2 ? '你抓到重點了' : '多玩幾次會更熟';
  page(u, bar('<h1>挑戰結果</h1>', '回單元封面') + `<main class="cover end"><div class="tile lg on pop"><small>${u.no}</small><b>${u.c}</b></div><h2>${t}</h2><p class="lead">5 題裡有 ${f} 題一次就答對。</p>${stars(Math.max(old, s))}<div class="btns"><button type="button" class="go" id="ch">再挑戰一次</button><button type="button" class="sec" id="nu">下一個單元</button><button type="button" class="lnk" id="hm">回單元表</button></div></main>`, () => CF.open(u.id)); wire(u); S.win(); confetti(s * 12); say(t + '。');
}
function wire(u) { if ($('#ch')) $('#ch').onclick = () => { S.tap(); quiz(u); }; $('#hm').onclick = () => { S.tap(); CF.home(u.st); }; const L = CF.LIST.filter(x => x.steps), k = L[(L.indexOf(u) + 1) % L.length]; $('#nu').onclick = () => { S.tap(); CF.open(k.id); }; }
CF.toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); };
CF.play = { get cur() { return cur; }, get G() { return G; }, go(id, i, quiz) { const u = CF.LIST.find(x => x.id === id); G = quiz ? { u, i: i || 0, L: u.q, quiz: 1, first: 0 } : { u, i: i || 0, L: u.steps }; next(); }, next() { $('#nx').click(); } };
}
