/* 【play.js】一回合怎麼進行：先動手學一次 → 5 題，難度跟著孩子慢慢調 → 數寶長大。
   沒有時間限制、不扣分。答錯：先說哪裡可以再看 → 再來一次 → 跟著一步一步做 → 示範，最後再出一題像的，讓孩子自己做對。 */
{
const { $, $$, esc, S, say, hush, W, UNITS, best, setBest, buddy, buddyName, cfg, setCfg, allCoins, addCoins, pick, confetti } = MF;
const app = () => $('#app');
const OK1 = ['答對了！你有認真想。', '沒錯！你看得很仔細。', '對了！這個方法很好。', '做到了！一步一步算很棒。', '答對了！腦袋動得很快。'], OK2 = ['做對了！你沒有放棄，自己想出來了。', '對了！再想一次就做到，很厲害。', '就是這樣！想通了。'], OK3 = ['一起算完了！現在你知道怎麼做了。', '跟著做完了，下一題換你試試看。'], NO = ['還差一點點，再看一次。', '沒關係，換個方法想想看。', '快想到了！'];
const LV = ['', '暖身', '練習', '動動腦', '挑戰', '高手'];
let G = null, cur = null;
MF.LV = LV; MF.LINES = { OK1, OK2, OK3, NO };

function frame(u, inner) {
  hush(); if (cur && cur.w && cur.w.destroy) cur.w.destroy(); cur = null; document.body.className = 'playing g' + u.g;
  app().innerHTML = `<header class="bar"><button type="button" class="ib" id="bk" aria-label="回地圖">←</button><div class="beads" id="beads" aria-hidden="true"></div><span class="sr" id="prog" aria-live="polite"></span><button type="button" class="ib" id="padm" aria-label="換手寫或按鍵">${cfg().pad === 'key' ? '⌨️' : '✏️'}</button><button type="button" class="ib" id="vol" aria-label="念題目的聲音">${cfg().quiet ? '🔇' : '🔊'}</button><span class="coin">💰 <b id="cn">${allCoins()}</b></span></header>${inner}`;
  $('#bk').onclick = () => { S.tap(); quit(); }; $('#vol').onclick = () => { setCfg({ quiet: cfg().quiet ? 0 : 1 }); $('#vol').textContent = cfg().quiet ? '🔇' : '🔊'; if (cfg().quiet) hush(); else if (cur) say(cur.sayq); };
  $('#padm').onclick = () => { S.tap(); setCfg({ pad: cfg().pad === 'key' ? 'pen' : 'key' }); $('#padm').textContent = cfg().pad === 'key' ? '⌨️' : '✏️'; if (cur && cur.w.mode) cur.w.mode(); toast(cfg().pad === 'key' ? '改成按數字鍵' : '改成用手寫'); };
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1700); }
MF.toast = toast;
function quit() { hush(); if (cur && cur.w.destroy) cur.w.destroy(); cur = null; const g = G; G = null; MF.home(g ? g.u.g : null); }
const startLv = u => { const b = best(u.id), f = { easy: 1, mid: 2, hard: 4 }[cfg().feel || 'easy'] || 1; return b ? Math.min(5, Math.max(f, b + (b < 5 ? 1 : 0))) : f; };
MF.startLv = startLv;

function begin(id, lv, noLesson) {
  const u = UNITS.find(x => x.id === id); if (!u) return; setCfg({ last: id });
  G = { u, lv: lv || startLv(u), n: 5, i: 0, first: 0, helped: 0, coins: 0, seen: new Set(), extra: 0, up: 0, dn: 0, st: best(u.id), min: 0 }; G.lv0 = G.lv;
  if (u.lesson && !noLesson && !(cfg().seen || {})[u.id]) { G.les = u.lesson(); G.li = 0; intro(u); } else next();
}
MF.begin = begin; MF.quit = quit;
function intro(u) {
  frame(u, `<main class="stage intro"><div class="hero">${buddy(u, best(u.id), 'joy')}</div><h2>${u.n}</h2><p class="say">${u.intro}</p><button type="button" class="go" id="go">動手試試看</button><button type="button" class="lnk" id="skip">我會了，直接玩</button></main>`);
  say(u.intro); $('#go').onclick = () => { S.tap(); lesson(); }; $('#skip').onclick = () => { S.tap(); G.les = null; next(); };
}
function lesson() { if (G.li >= G.les.length) { setCfg({ seen: Object.assign({}, cfg().seen, { [G.u.id]: 1 }) }); G.les = null; return ready(); } task(G.les[G.li], 1); }
function ready() { frame(G.u, `<main class="stage intro"><div class="hero">${buddy(G.u, G.st, 'joy')}</div><h2>你學會方法了！</h2><p class="say">接下來 5 題換你自己來。不會的時候，按「給我提示」。</p><button type="button" class="go" id="go">開始</button></main>`); say('你學會方法了，換你自己來'); $('#go').onclick = () => { S.tap(); next(); }; }
function gen(u, lv) { let q, k; for (let t = 0; t < 30; t++) { q = u.make(lv); k = JSON.stringify([q.q, q.p]); if (!G || !G.seen.has(k)) break; } if (G) G.seen.add(k); q.lv = lv; return q; }
MF.gen = gen;
function next() { if (G.i >= G.n + G.extra) return end(); task(gen(G.u, G.lv), 0); }

function beads() {
  const n = G.les ? G.les.length : G.n + G.extra, i = G.les ? G.li : G.i; $('#beads').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join(''); $('#prog').textContent = `第 ${i + 1} 題，一共 ${n} 題`;
}
function task(q, les) {
  const u = G.u; frame(u, `<main class="stage"><div class="ask"><button type="button" class="who" id="rep" aria-label="再念一次">${buddy(u, G.st, '')}<i>🔊</i></button><div class="q"><span class="tagl">${les ? '一起學' : `${LV[q.lv]}`}</span><p id="qt">${q.q}</p></div></div><div class="host" id="host"></div><div class="fb" id="fb" aria-live="polite" hidden></div></main><footer class="act"><button type="button" class="hint" id="hint">💡 給我提示</button><button type="button" class="ok" id="ok" disabled>好了</button></footer>`);
  beads(); const c = cur = { q, les, miss: 0, near: 0, help: 0, hi: 0, done: 0, shown: 0, sayq: q.say || q.q };
  const api = { changed() { if (cur !== c || c.done || !c.w) return; $('#ok').disabled = !c.w.ready(); if (!c.stay) $('#fb').hidden = true; }, tip(t) { fb('tip', t); say(t); }, say(t) { say(t); }, done() { if (cur === c && !c.done) $('#ok').click(); }, u };
  const pic = q.pic || (q.w === 'num' || q.w === 'pick' ? '' : q.p.pic); if (pic) $('#host').insertAdjacentHTML('beforeend', `<div class="pic">${pic}</div>`); c.w = W[q.w]($('#host'), q, api); api.changed(); $('#rep').onclick = () => { S.tap(); say(c.sayq, 1); };
  $('#padm').hidden = !c.w.mode; const hs = hints(); $('#hint').hidden = !hs.length && !c.w.canGuide; say(c.sayq);
  $('#hint').onclick = () => { S.tap(); help(); };
  $('#ok').onclick = () => { if (c.done) return go(); if (c.w.before && c.w.before()) { S.tap(); return; } judge(); };
}
const hints = () => cur.q.hint || [];
function fb(cls, t, art) { const f = $('#fb'); f.hidden = false; f.className = 'fb ' + cls; f.innerHTML = `<span>${t}</span>${art || ''}`; f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
function help() { // 提示一次給一點：先一句話，再一句，再一步一步做，最後才示範
  const c = cur, hs = hints(); c.help++;
  if (c.hi < hs.length) { const h = hs[c.hi++], t = h.t || h; c.stay = 1; fb('tip', t, h.art); say(t); if (c.hi >= hs.length) $('#hint').innerHTML = c.w.canGuide ? '👣 跟我一起做' : '👀 做給我看'; return; }
  if (c.w.canGuide && !c.guided) { c.guided = 1; c.help++; $('#fb').hidden = true; c.w.guide(); $('#hint').innerHTML = '👀 做給我看'; return; }
  show();
}
function show() { const c = cur; if (c.done) return; c.shown = 1; c.done = 1; c.w.solve(); fb('why', `答案是這樣。${c.q.why || ''}`); say(`答案是這樣，${c.q.why || ''}`); after(false); }
function judge() {
  const c = cur, r = c.w.check(); if (r.ok) return right();
  if (r.near) { c.near++; S.put(); c.stay = 1; fb('tip', r.msg); say(r.msg); return; }
  c.miss++; S.hmm(); const hs = hints(); let t = r.msg || '';
  if (!t) { t = pick(NO); if (hs[c.hi]) { const h = hs[c.hi++]; t += h.t || h; } } else if (c.miss > 1 && hs[c.hi]) { const h = hs[c.hi++]; t += (h.t || h); }
  c.stay = 1; fb('no', t); say(t); $('#ok').disabled = !c.w.ready();
  if (c.miss >= 2) { $('#hint').hidden = false; $('#hint').classList.add('glow'); $('#hint').innerHTML = c.hi < hs.length ? '💡 給我提示' : c.w.canGuide && !c.guided ? '👣 跟我一起做' : '👀 做給我看'; }
}
function right() {
  const c = cur; c.done = 1; c.w.freeze(); const clean = !c.miss && !c.help; S.ok(); const t = c.les ? '對了！' : c.guided ? pick(OK3) : c.miss || c.help ? pick(OK2) : pick(OK1);
  $('#rep').innerHTML = buddy(G.u, G.st, 'joy') + '<i>🔊</i>'; $('#rep').classList.add('hopp'); fb('yes', `<b>${t}</b>${c.q.why ? ` ${c.q.why}` : ''}`); say(`${t}${c.q.why && c.q.sayw !== 0 ? c.q.why : ''}`); if (clean && !c.les) confetti(12); after(true, clean);
}
function after(ok, clean) {
  const c = cur; $('#hint').hidden = true; $('#ok').disabled = false; $('#ok').textContent = '下一題 →'; $('#ok').classList.add('nx'); $('#padm').hidden = true; if (c.les) return;
  const solo = ok && !c.guided;
  if (clean) { G.first++; G.coins += 2; addCoins(2); G.up++; G.dn = 0; } else if (ok) { G.coins++; addCoins(1); G.up = 0; if (c.help > 1 || c.miss > 1) G.dn++; else G.dn = 0; } else { G.up = 0; G.dn++; }
  if (solo) G.min = Math.max(G.min, 0); if (!solo) { G.helped++; if (G.extra < 2) { G.extra++; G.redo = 1; } } (G.log = G.log || []).push({ lv: c.q.lv, solo, clean });
  $('#cn').textContent = allCoins();
  if (G.up >= 2 && G.lv < 5 && G.lv < G.lv0 + 2) { G.lv++; G.up = 0; } else if (G.dn >= 2 && G.lv > 1) { G.lv--; G.dn = 0; }
}
function go() { S.tap(); if (cur.les) { G.li++; return lesson(); } G.i++; next(); }

function end() {
  const u = G.u, log = G.log || [], old = best(u.id); let top = 0; for (let l = 5; l >= 1; l--) if (log.filter(x => x.solo && x.lv >= l).length >= 3) { top = l; break; } // 自己做對 3 題以上，那一級就算會了
  const now = Math.max(old, top || (old ? old : 1)); setBest(u.id, now); const cg = cfg(), day = new Date().toDateString(); const t = cg.day === day ? cg.today || {} : {}; t[u.id] = (t[u.id] || 0) + 1; setCfg({ day, today: t, rounds: (cg.rounds || 0) + 1 });
  const stage = n => n < 1 ? 0 : n < 3 ? 1 : n < 5 ? 2 : 3, grew = stage(now) > stage(old), nm = buddyName(u), own = log.filter(x => x.solo).length, g = G;
  const head = !old ? `蛋孵出來了！這是「${nm}」` : grew ? (now >= 5 ? `${nm}披上高手披風了！` : `${nm}長大了！`) : now > old ? `${nm}更有力氣了！` : `${nm}今天又動腦了！`;
  const body = `你自己做對了 ${own} 題${g.helped ? `，還學會了 ${g.helped} 題新的` : ''}。`;
  frame(u, `<main class="stage end"><div class="hero ${grew ? 'grow' : ''}">${grew ? `<span class="was">${buddy(u, old)}</span>` : ''}<span class="now">${buddy(u, now, 'joy')}</span></div><h2>${head}</h2><p class="say">${body}</p><div class="steps5" aria-label="練到第 ${now} 級">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= now ? 'on' : ''}">${LV[i]}</i>`).join('')}</div><p class="gain">💰 +${g.coins}</p>
    <div class="ebt"><button type="button" class="go" id="again">${now < 5 ? `再玩一回（${LV[Math.min(5, now + 1)]}）` : '再玩一回'}</button><button type="button" class="sec" id="nxu">換一個玩</button><button type="button" class="lnk" id="all">看我的數寶</button></div></main>`);
  $('#beads').innerHTML = ''; $('#padm').hidden = true; grew ? S.grow() : S.win(); confetti(grew ? 40 : 20); say(`${head.replace(nm, nm + '，')}，${body}`);
  $('#again').onclick = () => { S.tap(); begin(u.id, null, 1); }; $('#nxu').onclick = () => { S.tap(); const L = UNITS.filter(x => x.g === u.g && x !== u && x.make), z = L.filter(x => !best(x.id)); G = null; if (!L.length) return MF.home(u.g); begin((z.length ? z : L)[Math.floor(Math.random() * (z.length || L.length))].id); }; $('#all').onclick = () => { S.tap(); G = null; MF.album(); };
}
MF.play = { get cur() { return cur; }, get G() { return G; }, judge, help };
}
