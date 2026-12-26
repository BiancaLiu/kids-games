/* 【play.js】一個單元怎麼進行：猜一猜 → 動手做（3 個任務）→ 看懂它 → 考考你（3 題）→ 完成。
   答錯不扣分，可以再選；任務卡住時按「提示」，再按一次會做給你看。同一個單元一天只給一次金幣。 */
{
const { $, $$, S, read, hush, press, btn, UNITS, best, setBest, cfg, setCfg, allCoins, addCoins, confetti } = PF;
const app = () => $('#app'), STEP = ['猜一猜', '動手做', '看懂它', '考考你']; let G = null, lab = null;
const day = () => new Date().toDateString();
const paid = id => { const c = cfg(); return c.day === day() && (c.paid || []).includes(id); };
function pay(n) { if (!G.free) return; G.coins += n; addCoins(n); const e = $('#cn'); if (e) e.textContent = allCoins(); }
const shut = () => { hush(); if (lab) lab.destroy(); lab = null; };
PF.bar = (t, back) => `<header class="bar"><button type="button" class="ib" id="bk">${back}</button><h1>${t}</h1><button type="button" class="vo" id="vo" hidden></button><span class="coin"><i></i><b id="cn">${allCoins()}</b></span></header>`;
function frame(inner, foot) {
  shut(); const u = G.u; document.body.className = u.st + ' play'; app().innerHTML = PF.bar(u.n, '離開') + `<nav class="stp" aria-label="進度">${STEP.map((x, i) => `<button type="button" data-p="${i}" ${i === G.p ? 'aria-current="step"' : ''} ${i <= G.far ? '' : 'disabled'}>${x}</button>`).join('')}</nav><main class="stage">${inner}</main>${foot ? `<footer class="act">${foot}</footer>` : ''}`;
  $('#bk').onclick = () => { S.tap(); quit(); }; $('#vo').onclick = press; btn(); $('.stp').onclick = e => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) { S.tap(); page(+b.dataset.p); } }; scrollTo(0, 0);
}
function quit() { shut(); const u = G && G.u; G = null; PF.home(u ? u.st : null); }
PF.quit = quit;
PF.begin = (id, p) => { const u = UNITS.find(x => x.id === id); if (!u) return PF.home(); setCfg({ last: id }); G = { u, p: 0, far: 0, guess: null, goal: 0, q: 0, first: 0, coins: 0, free: !paid(id), miss: 0 }; page(p || 0); };
function page(p) { G.p = p; G.far = Math.max(G.far, p); [guess, doit, learn, quiz][p](); }
const opts = (o, cls = '') => `<div class="opts ${cls}">${o.map((x, i) => `<button type="button" data-i="${i}"><i>${'甲乙丙丁'[i]}</i><span>${x}</span></button>`).join('')}</div>`;
const saySet = o => { const a = o.map(x => x.replace(/。$/, '')); return a.slice(0, -1).join('，') + '，還是' + a[a.length - 1] + '？'; };

function guess() {
  const { u } = G, h = u.guess; frame(`<div class="ask"><canvas id="pic" width="720" aria-hidden="true"></canvas><p class="lead" data-r>${h.q}</p><p class="sm" data-r data-say="${saySet(h.o)}">先猜，猜錯沒關係，等一下動手做就知道。</p>${opts(h.o)}</div>`, `<button type="button" class="go" id="nx" ${G.guess == null ? 'disabled' : ''}>動手做實驗</button>`);
  PF.thumb($('#pic'), u); const mark = () => $$('.opts button').forEach((b, i) => b.setAttribute('aria-pressed', i === G.guess)); mark();
  $('.opts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; S.tap(); G.guess = +b.dataset.i; mark(); $('#nx').disabled = false; }; $('#nx').onclick = () => { S.tap(); page(1); }; read();
}
function doit() {
  const { u } = G; frame(`<div class="lab"><section class="todo" id="now"></section><div id="host"></div></div>`, `<button type="button" class="sec" id="hint">提示</button><button type="button" class="go" id="nx">看懂它</button>`);
  let tips = 0; const L = u.goals, NUM = '一二三四';
  const list = () => { const i = G.goal, all = i >= L.length, g = L[i]; tips = 0; $('#now').innerHTML = `<div class="dots" aria-label="完成 ${i} 個，一共 ${L.length} 個任務">${L.map((x, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join('')}<span>${all ? '任務都完成了' : `任務 ${i + 1}／${L.length}`}</span></div>${i ? `<p class="y" data-r>${L[i - 1].y}</p>` : `<p class="sm" data-r>${u.how}</p>`}${all ? '<b data-r>任務都完成了，按「看懂它」看看為什麼。</b>' : `<b data-r data-say="任務${NUM[i]}，${g.t}">${g.t}</b>`}<div class="tip" id="tip" hidden><p data-r></p></div>`;
    $('#hint').hidden = all; $('#nx').className = all ? 'go' : 'lnk'; $('#nx').textContent = all ? '看懂它' : '先看說明'; $('#hint').textContent = '提示'; };
  lab = PF.lab($('#host'), u, i => { G.goal = i + 1; S.goal(); if (!(cfg().day === day() && (cfg().gp || []).includes(u.id + i))) { const c = cfg(), same = c.day === day(); setCfg({ day: day(), gp: (same ? c.gp || [] : []).concat(u.id + i), paid: same ? c.paid || [] : [] }); G.coins++; addCoins(1); $('#cn').textContent = allCoins(); } list(); $('#now').classList.remove('pop'); void $('#now').offsetWidth; $('#now').classList.add('pop'); if ($('#now').getBoundingClientRect().top < 40) scrollTo({ top: 0, behavior: 'smooth' }); if (G.goal >= L.length) { setBest(u.id, 1); confetti(14); } read(); });
  lab.gi = G.goal; G.lab = lab; list(); btn();
  $('#hint').onclick = () => { S.tap(); const g = L[G.goal]; if (!g) return; if (!tips++) { $('#tip').hidden = false; $('#tip p').textContent = g.h; $('#hint').textContent = '做給我看'; read(); } else { lab.show(); $('#hint').textContent = '再做一次'; } };
  $('#nx').onclick = () => { S.tap(); page(2); }; read();
}
function learn() {
  const { u } = G, h = u.guess; frame(`<div class="note">${G.guess != null ? `<p class="mine">你一開始猜：${h.o[G.guess]}</p>` : ''}<p class="lead" data-r>${h.y}</p>${u.learn.map(x => typeof x === 'string' ? `<p data-r>${x}</p>` : `<div class="fx" data-r data-say="${x.s}"><b>${x.f}</b><small>${x.s}</small></div>`).join('')}<aside><h3>模擬裡簡化的地方</h3><p data-r>${u.omit}</p></aside>${u.home ? `<aside class="hm"><h3>在家試試看</h3><p data-r>${u.home}</p></aside>` : ''}<p class="cd">${u.code}</p></div>`, `<button type="button" class="sec" id="bk2">回去再做</button><button type="button" class="go" id="nx">考考你</button>`);
  $('#bk2').onclick = () => { S.tap(); page(1); }; $('#nx').onclick = () => { S.tap(); page(3); }; read();
}
function quiz() {
  const { u } = G, Q = u.quiz; if (G.q >= Q.length) { G.q = 0; G.first = 0; } const q = Q[G.q]; G.miss = 0;
  frame(`<div class="ask"><p class="cnt">第 ${G.q + 1} 題，一共 ${Q.length} 題</p><p class="lead" data-r>${q.q}</p><span class="sr" data-r data-say="${saySet(q.o)}">.</span>${opts(q.o)}<div class="fb" id="fb" hidden><p data-r></p></div></div>`, `<button type="button" class="go" id="nx" disabled>${G.q + 1 < Q.length ? '下一題' : '完成'}</button>`);
  $('.opts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled || !$('#nx').disabled) return; const f = $('#fb'); f.hidden = false;
    if (+b.dataset.i === q.a) { b.classList.add('ok'); S.ok(); f.className = 'fb yes'; $('p', f).textContent = '答對了！' + q.y; $$('.opts button').forEach(x => x.disabled = x !== b); $('#nx').disabled = false; if (!G.miss) { G.first++; pay(2); } else pay(1); } else { G.miss++; b.classList.add('no'); b.disabled = true; S.hmm(); f.className = 'fb'; $('p', f).textContent = q.t || '不是這個，再想想剛剛的實驗。'; }
    f.scrollIntoView({ block: 'nearest' }); read(); };
  $('#nx').onclick = () => { S.tap(); G.q++; if (G.q < Q.length) quiz(); else done(); }; read();
}
function done() {
  const { u } = G, all = G.first === u.quiz.length, lab3 = G.goal >= u.goals.length, n = all && lab3 ? 3 : lab3 || all ? 2 : 1; setBest(u.id, n); { const c = cfg(), same = c.day === day(); setCfg({ day: day(), paid: (same ? c.paid || [] : []).concat(u.id), gp: same ? c.gp || [] : [] }); }
  const L = UNITS.filter(x => x.st === u.st), nx = L[L.indexOf(u) + 1], t = n === 3 ? '全部做到了，三顆星！' : lab3 ? '實驗都完成了，做得很好！' : '題目完成了，任務還可以再挑戰。', b = n === 3 ? '實驗自己做出來，題目也都一次答對。' : lab3 ? `一次就答對 ${G.first} 題。全部一次答對，就有三顆星。` : '回去把任務都做完，可以拿到更多星星。';
  frame(`<div class="end"><div class="stars" aria-label="${n} 顆星">${[1, 2, 3].map(i => PF.star(i <= n)).join('')}</div><h2 data-r>${t}</h2><p data-r>${b}</p><p class="gain">${G.coins ? `金幣 ＋${G.coins}` : '今天的金幣已經拿過了'}</p></div>`, `<button type="button" class="sec" id="ag">再玩一次</button><button type="button" class="go" id="nx">${nx ? '下一個實驗' : '回實驗室'}</button>`);
  $$('.stp button').forEach(x => x.removeAttribute('aria-current')); S.win(); confetti(n * 10); $('#ag').onclick = () => { S.tap(); PF.begin(u.id); }; $('#nx').onclick = () => { S.tap(); nx ? PF.begin(nx.id) : quit(); }; read();
}
PF.star = on => `<svg class="st ${on ? 'on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.500l6.600-.9z"/></svg>`;
PF.play = { get G() { return G; }, get lab() { return lab; }, page };
}
