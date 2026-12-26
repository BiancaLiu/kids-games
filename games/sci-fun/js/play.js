/* 【play.js】一個單元怎麼進行：猜猜看 → 動手做 → 發現了什麼 → 小挑戰 → 收集觀察卡。
   沒有時間限制，答錯不扣分：第一次給提示，第二次一起看答案。 */
{
const { $, $$, S, UNITS, best, setBest, allCoins, addCoins, mix, setCfg, readPage, readMore, wireRead, hush, confetti, still } = SF;
const app = () => $('#app'), kid = u => u.g[0] === 'e';
let G = null, L = null; // G 這一回、L 正在跑的實驗
const STEPS = ['猜猜看', '動手做', '發現', '小挑戰'];
SF.svg = (u, s, c = '') => `<svg class="${c}" viewBox="0 0 360 ${u.lab.h || 250}" role="img" aria-label="${SF.esc(u.n)}">${u.lab.draw(s, 0)}</svg>`;
SF.fresh = u => Object.assign({ t: 0, log: [] }, u.lab.init ? u.lab.init() : {});
SF.thumb = u => { try { return SF.svg(u, Object.assign(SF.fresh(u), u.lab.th || {}), 'th'); } catch (e) { return ''; } };

function frame(step, inner, foot) {
  stop(); hush(); $$('.conf').forEach(e => e.remove()); const u = G.u; document.body.className = 'play ' + (kid(u) ? 'kid' : 'teen') + ' g-' + u.g;
  app().innerHTML = `<header class="bar"><button type="button" class="ib" id="bk" aria-label="離開">←</button><b class="un">${u.n}</b><ol class="stp" aria-label="進度">${STEPS.map((x, i) => `<li class="${i < step ? 'd' : i === step ? 'n' : ''}"><span class="sr">${x}</span></li>`).join('')}</ol><button type="button" class="ib" id="rdb">🔊</button><span class="coin">💰 <b id="cn">${allCoins()}</b></span></header><main class="stage s${step}">${inner}</main>${foot ? `<footer class="act">${foot}</footer>` : ''}`;
  $('#bk').onclick = () => { S.tap(); quit(); }; wireRead(); scrollTo(0, 0);
}
function quit() { stop(); hush(); const u = G && G.u; G = null; SF.home(u ? u.g : null); }
function stop() { if (L) { L.dead = 1; cancelAnimationFrame(L.raf); L = null; } }

function begin(id, at) {
  const u = UNITS.find(x => x.id === id); if (!u) return SF.start(); setCfg({ last: id }); G = { u, guess: null, i: 0, first: 0, coins: 0 };
  [guess, lab, learn, quiz][at || 0]();
}
/* ---------- 1 猜猜看 ---------- */
function guess() {
  const { u } = G, h = u.hook;
  frame(0, `<p class="tag">猜猜看</p><h2 class="rd big">${h.q}</h2><div class="pic">${h.pic ? `<svg viewBox="0 0 360 ${h.ph || 170}">${h.pic}</svg>` : SF.svg(u, Object.assign(SF.fresh(u), h.st || {}))}</div><div class="opts">${h.o.map((o, i) => `<button type="button" class="opt rd" data-o="${i}">${o}</button>`).join('')}</div><p class="soft rd">${kid(u) ? '猜錯沒關係，等一下動手試試看就知道。' : '先記下你的想法，等一下用實驗檢查。'}</p>`);
  readPage(); $('.opts').onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; S.tap(); G.guess = +b.dataset.o; lab(); };
}
/* ---------- 2 動手做 ---------- */
function lab() {
  const { u } = G, b = u.lab, s = SF.fresh(u), me = L0(s);
  frame(1, `<p class="tag">動手做</p><p class="how rd">${b.how}</p><div class="benchbox"><div class="bench" id="bench"></div>${b.out ? '<dl class="outs" id="outs"></dl>' : ''}</div><div class="ctls" id="ctls"></div>${b.log ? '<div class="logbox" id="logbox"></div>' : ''}<h3 class="gt">${kid(u) ? '試試看' : '任務'}</h3><ol class="goals" id="goals">${b.goals.map((g, i) => `<li data-g="${i}"><i></i><div><b class="rd">${g.t}</b><p class="find" hidden></p></div></li>`).join('')}</ol>${b.warn ? `<p class="warn rd">${b.warn}</p>` : ''}`,
    `<button type="button" class="ghost" id="hint">給我提示</button><button type="button" class="go" id="nx">先看發現</button>`);
  L = me; const bench = $('#bench'); let html = '', focus = null;
  const draw = () => { const h = b.draw(s, s.t); if (h === html) return; html = h; const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.t : null; bench.innerHTML = `<svg viewBox="0 0 360 ${b.h || 250}" id="sv">${h}</svg>`; $$('[data-t]', bench).forEach(e => { e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); }); if (f != null) { const e = $$('[data-t]', bench).find(x => x.dataset.t === f); e && e.focus({ preventScroll: true }); } };
  const outs = () => { if (b.out) { const h = b.out(s).map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join(''), o = $('#outs'); if (o && o._h !== h) { o._h = h; o.innerHTML = h; } } };
  const done = new Set(); me.done = done;
  const goals = () => b.goals.forEach((g, i) => { if (done.has(i) || !g.ok(s)) return; done.add(i); const li = $(`[data-g="${i}"]`), p = $('.find', li); li.classList.add('d'); const hp = $('.hintp', li); if (hp) hp.remove(); p.hidden = false; p.innerHTML = `<span class="rd">${g.f}</span>`; S.get(); readMore(p); const n = $('#nx'); if (done.size === b.goals.length) { n.textContent = '看看發現了什麼'; n.classList.add('rdy'); $('#hint').hidden = true; } });
  const up = () => { if (me.dead) return; draw(); outs(); ctl.sync(); goals(); };
  me.up = up; me.s = s;
  const ctl = controls($('#ctls'), b, s, up); logs(b, s, up); up();
  /* 拖和點 */
  const pt = e => { const r = $('#sv').getBoundingClientRect(), k = 360 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }; let drag = null;
  bench.addEventListener('pointerdown', e => { const d = e.target.closest('[data-d]'), t = e.target.closest('[data-t]'); if (d && b.drag) { drag = d.dataset.d; try { bench.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); const p = pt(e); b.drag(s, drag, p[0], p[1], 0); up(); } else if (t && b.tap) { S.tap(); const p = pt(e); b.tap(s, t.dataset.t, p[0], p[1]); up(); } });
  bench.addEventListener('pointermove', e => { if (!drag) return; const p = pt(e); b.drag(s, drag, SF.cl(p[0], 0, 360), SF.cl(p[1], 0, b.h || 250), 1); up(); });
  const end = () => { if (!drag) return; const d = drag; drag = null; if (b.drop) b.drop(s, d); up(); }; bench.addEventListener('pointerup', end); bench.addEventListener('pointercancel', end);
  bench.addEventListener('keydown', e => { const t = e.target.closest('[data-t]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); b.tap(s, t.dataset.t, NaN, NaN); up(); } });
  if (b.tick) { let p = 0, acc = 0; const loop = n => { if (me.dead) return; const dt = Math.min(.05, (n - (p || n)) / 1000); p = n; acc += dt; if (acc > .03) { s.t += acc; b.tick(s, acc); acc = 0; up(); } me.raf = requestAnimationFrame(loop); }; me.raf = requestAnimationFrame(loop); }
  let hn = 0; $('#hint').onclick = () => { S.tap(); const i = b.goals.findIndex((g, j) => !done.has(j)); if (i < 0) return; const li = $(`[data-g="${i}"]`); if (hn++ && li.dataset.h && b.goals[i].go) { b.goals[i].go(s); up(); return; } li.dataset.h = 1; let p = $('.hintp', li); if (!p) { p = document.createElement('p'); p.className = 'hintp rd'; p.innerHTML = b.goals[i].h || '慢慢調調看，注意畫面哪裡變了。'; $('div', li).appendChild(p); readMore(p); } $('#hint').textContent = '示範給我看'; li.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); };
  $('#nx').onclick = () => { S.tap(); learn(); }; readPage();
}
const L0 = s => ({ dead: 0, raf: 0, s });
function controls(host, b, s, up) {
  const C = b.ctl || []; host.innerHTML = C.map((c, i) => c.t === 'btn' ? `<button type="button" class="cbtn" data-c="${i}">${c.n}</button>` : c.t === 'seg' ? `<div class="ctl seg" data-w="${i}"><span class="cl">${c.n}</span><div role="group" aria-label="${c.n}">${c.o.map((o, j) => `<button type="button" data-c="${i}" data-v="${j}">${o[1]}</button>`).join('')}</div></div>` : `<label class="ctl" data-w="${i}"><span class="cl">${c.n}<output></output></span><input type="range" id="r${i}" data-c="${i}" min="${c.min}" max="${c.max}" step="${c.step || 1}"></label>`).join('');
  host.addEventListener('input', e => { const i = e.target.dataset.c; if (i == null || e.target.type !== 'range') return; s[C[i].k] = +e.target.value; C[i].on && C[i].on(s); up(); });
  host.addEventListener('click', e => { const x = e.target.closest('button[data-c]'); if (!x) return; const c = C[x.dataset.c]; S.tap(); if (c.t === 'btn') c.on(s); else { s[c.k] = c.o[x.dataset.v][0]; c.on && c.on(s); } up(); });
  return { sync() { C.forEach((c, i) => { if (c.t === 'btn') { const x = host.querySelector(`[data-c="${i}"]`); x.disabled = !!(c.dis && c.dis(s)); if (c.lab) { const t = c.lab(s); if (x.textContent !== t) x.textContent = t; } x.hidden = !!(c.hide && c.hide(s)); return; } const w = host.querySelector(`[data-w="${i}"]`); w.hidden = !!(c.hide && c.hide(s)); if (c.t === 'seg') $$('button', w).forEach((x, j) => x.setAttribute('aria-pressed', s[c.k] === c.o[j][0])); else { const r = $('input', w); if (+r.value !== s[c.k]) r.value = s[c.k]; $('output', w).innerHTML = (c.f ? c.f(s[c.k], s) : s[c.k] + (c.u || '')); } }); } };
}
/* 觀察記錄：按「記下來」留一列，可以畫成點圖 */
function logs(b, s, up) {
  if (!b.log) return; const box = $('#logbox'), l = b.log;
  const paint = () => { const P = l.plot; box.innerHTML = `<div class="lgh"><b>觀察記錄</b><button type="button" class="cbtn" id="rec">記下來</button>${s.log.length ? '<button type="button" class="lnk" id="clr">清掉重記</button>' : ''}</div>${s.log.length ? `<div class="scroll"><table><thead><tr>${l.c.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${s.log.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="soft">調好一種情形，就按「記下來」。</p>'}${P && s.log.length ? SF.plot(P, s.log.map(r => [parseFloat(r[P.x]), parseFloat(r[P.y])])) : ''}`;
    $('#rec').onclick = () => { S.tap(); const r = l.row(s).map(String); if (!s.log.some(x => x.join() === r.join())) { s.log.push(r); if (s.log.length > 10) s.log.shift(); } paint(); up(); }; if ($('#clr')) $('#clr').onclick = () => { S.tap(); s.log.length = 0; paint(); up(); }; };
  paint();
}
SF.plot = (P, pts) => { const [x0, x1] = P.xr, [y0, y1] = P.yr, X = v => 44 + (v - x0) / (x1 - x0) * 300, Y = v => 158 - (v - y0) / (y1 - y0) * 140; const q = pts.slice().sort((a, b) => a[0] - b[0]);
  return `<svg class="plot" viewBox="0 0 360 196" role="img" aria-label="${P.yl}和${P.xl}的關係圖"><path d="M44 12V158H350" class="ax"/>${[0, .5, 1].map(k => `<text x="38" y="${162 - 140 * k}" text-anchor="end">${+(y0 + (y1 - y0) * k).toFixed(2)}</text><text x="${44 + 300 * k}" y="174" text-anchor="middle">${+(x0 + (x1 - x0) * k).toFixed(2)}</text>`).join('')}<text x="196" y="191" text-anchor="middle">${P.xl}</text><text x="50" y="12">${P.yl}</text>${q.length > 1 ? `<path class="ln" d="M${q.map(p => X(p[0]) + ' ' + Y(p[1])).join('L')}"/>` : ''}${q.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5"/>`).join('')}</svg>`; };
/* ---------- 3 發現了什麼 ---------- */
function learn() {
  const { u } = G, h = u.hook, gi = G.guess;
  frame(2, `<p class="tag">發現</p>${gi != null && h.a != null ? `<p class="yours rd">你猜「${SF.plain(h.o[gi])}」。${gi === h.a ? '和實驗的結果一樣！' : h.no || `實驗的結果是「${SF.plain(h.o[h.a])}」。`}</p>` : ''}<h2 class="rd big">${u.key}</h2><div class="facts">${u.learn.map(x => { const [t, p, ph] = Array.isArray(x) ? x : [x]; return `<section>${p ? `<svg viewBox="0 0 360 ${ph || 150}" aria-hidden="true">${p}</svg>` : ''}<p class="rd">${t}</p></section>`; }).join('')}</div>${u.home ? `<aside class="try"><b class="rd">在家試試</b><p class="rd">${u.home}</p></aside>` : ''}${u.more ? `<p class="soft">想多看一點：${u.more.map(m => `<a href="${m[1]}">${m[0]}</a>`).join('、')}</p>` : ''}<details class="src"><summary>課綱和資料來源</summary><p>課綱：${u.std}</p><p>資料：${u.src}</p></details>`,
    `<button type="button" class="ghost" id="ag">再做一次實驗</button><button type="button" class="go rdy" id="nx">來挑戰</button>`);
  $('#ag').onclick = () => { S.tap(); lab(); }; $('#nx').onclick = () => { S.tap(); quiz(); }; readPage();
}
/* ---------- 4 小挑戰 ---------- */
SF.qs = u => { const A = u.quiz.slice(), n = Math.min(5, A.length); while (A.length > n) A.splice(SF.R(0, A.length - 1), 1); return A.map(q => typeof q === 'function' ? q() : q); };
function quiz() { G.Q = SF.qs(G.u); G.i = 0; G.first = 0; G.coins = 0; ask(); }
const T = q => q.t || 'pick';
function ask() {
  const { u, Q, i } = G, q = Q[i]; let miss = 0, over = 0;
  frame(3, `<p class="tag">小挑戰 ${i + 1}／${Q.length}</p><h2 class="rd big">${q.q}</h2>${q.pic ? `<div class="pic"><svg viewBox="0 0 360 ${q.ph || 150}">${q.pic}</svg></div>` : ''}<div id="qh" class="qh"></div><div id="fb" class="fb" hidden></div>`, `<button type="button" class="go" id="ok" disabled>好了</button>`);
  const ok = $('#ok'), fb = $('#fb'), say = (c, h) => { fb.hidden = false; fb.className = 'fb ' + c; fb.innerHTML = h; readMore(fb); fb.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); };
  const w = QW[T(q)]($('#qh'), q, { ready: v => { if (!over) ok.disabled = !v; }, miss: m => { miss++; S.hmm(); say('no', `<p class="rd">${m}</p>`); }, done: () => fin(miss === 0) });
  function fin(first) { over = 1; if (first) G.first++; const c = first ? 2 : 1; G.coins += c; addCoins(c); $('#cn').textContent = allCoins(); first || miss < 2 ? S.ok() : S.tap(); w.show(); say(first || miss < 2 ? 'yes' : 'why', `<p class="rd">${first ? '答對了！' : miss < 2 ? '想通了！' : '一起看答案。'}</p><p class="rd">${q.why}</p>`); ok.disabled = false; ok.classList.add('rdy'); ok.textContent = G.i + 1 < Q.length ? '下一題' : '看成果'; ok.focus({ preventScroll: true }); }
  ok.onclick = () => { if (over) { S.tap(); if (++G.i < Q.length) ask(); else fini(); return; } if (w.right()) return fin(miss === 0); miss++; if (miss >= 2) return fin(false); S.hmm(); say('no', `<p class="rd">${w.hint && w.hint() || q.h || '還差一點，再想一次。'}</p>`); ok.disabled = !w.keep; };
  readPage();
}
const QW = SF.QW = {
  pick(h, q, api) { const od = q.keep ? q.o.map((_, i) => i) : mix(q.o.map((_, i) => i)); let s = null; h.innerHTML = `<div class="opts">${od.map(i => `<button type="button" class="opt rd" data-o="${i}">${q.o[i]}</button>`).join('')}</div>`; h.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; S.tap(); s = +b.dataset.o; $$('.opt', h).forEach(x => x.classList.toggle('on', x === b)); api.ready(1); };
    return { right: () => s === q.a, hint() { const b = $(`[data-o="${s}"]`, h); b.disabled = true; b.classList.remove('on'); s = null; return q.h; }, show() { $$('.opt', h).forEach(x => { x.disabled = true; x.classList.remove('on'); x.classList.toggle('yes', +x.dataset.o === q.a); }); }, auto(ok) { $(`[data-o="${ok ? q.a : od.find(i => i !== q.a && !$(`[data-o="${i}"]`, h).disabled)}"]`, h).click(); } }; },
  multi(h, q, api) { const s = new Set(); h.innerHTML = `<p class="soft rd">可以選不只一個。</p><div class="opts">${mix(q.o.map((_, i) => i)).map(i => `<button type="button" class="opt rd" data-o="${i}" aria-pressed="false">${q.o[i]}</button>`).join('')}</div>`; h.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; S.tap(); const i = +b.dataset.o; s.has(i) ? s.delete(i) : s.add(i); b.classList.toggle('on', s.has(i)); b.setAttribute('aria-pressed', s.has(i)); api.ready(s.size); };
    return { keep: 1, right: () => s.size === q.a.length && q.a.every(i => s.has(i)), hint: () => q.h || (q.a.every(i => s.has(i)) ? '多選了，再看看哪個不對。' : '還有對的沒選到，或是選到不對的。'), show() { $$('.opt', h).forEach(x => { x.disabled = true; x.classList.remove('on'); x.classList.toggle('yes', q.a.includes(+x.dataset.o)); }); }, auto(ok) { $$('.opt.on', h).forEach(b => b.click()); (ok ? q.a : [q.o.findIndex((_, i) => !q.a.includes(i))]).forEach(i => $(`[data-o="${i}"]`, h).click()); } }; },
  num(h, q, api) { h.innerHTML = `<div class="numq"><input id="na" type="text" inputmode="decimal" autocomplete="off" aria-label="答案"><span>${q.u || ''}</span></div>`; const n = $('#na', h), v = () => n.value.trim().replace(/，|,/g, '').replace(/[０-９．－]/g, c => '0123456789.-'['０１２３４５６７８９．－'.indexOf(c)]); n.oninput = () => api.ready(v() !== '' && !isNaN(+v())); n.onkeydown = e => { if (e.key === 'Enter') $('#ok').click(); };
    return { keep: 1, right: () => Math.abs(+v() - q.a) <= (q.tol || 1e-9), show() { n.value = q.a; n.disabled = true; n.classList.add('yes'); }, auto(ok) { n.value = ok ? q.a : q.a + 7 + (q.tol || 0) * 3; n.oninput(); } }; },
  order(h, q, api) { const od = mix(q.items.map((_, i) => i)); let s = []; h.innerHTML = `<p class="soft rd">照順序點，點錯可以再點一次取消。</p><div class="ords">${od.map(i => `<button type="button" class="opt ord" data-o="${i}"><i></i><span class="rd">${q.items[i]}</span></button>`).join('')}</div>`; const pt = () => $$('.ord', h).forEach(b => { const k = s.indexOf(+b.dataset.o); $('i', b).textContent = k < 0 ? '' : k + 1; b.classList.toggle('on', k >= 0); }); h.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; S.tap(); const i = +b.dataset.o; s.includes(i) ? s = s.filter(x => x !== i) : s.push(i); pt(); api.ready(s.length === q.items.length); };
    return { right: () => s.every((x, i) => x === i || q.items[x] === q.items[i]), hint() { const k = s.findIndex((x, i) => x !== i); s = s.slice(0, k); pt(); return q.h || (k ? `前面 ${k} 個對了，再想想下一個。` : '再想想，哪一個最先？'); }, show() { s = q.items.map((_, i) => i); pt(); const o = $('.ords', h); s.forEach(i => o.appendChild($(`[data-o="${i}"]`, h))); $$('.ord', h).forEach(b => { b.disabled = true; b.classList.add('yes'); }); }, auto(ok) { while (s.length) $(`[data-o="${s[0]}"]`, h).click(); const o = q.items.map((_, i) => i); (ok ? o : o.reverse()).forEach(i => $(`[data-o="${i}"]`, h).click()); } }; },
  sort(h, q, api) { const od = mix(q.items); let i = 0; h.innerHTML = `<div class="srt"><div class="cur" id="cur"></div><div class="bins b${q.bins.length}">${q.bins.map((b, k) => `<button type="button" class="binb" data-b="${k}"><b class="rd">${b}</b><span></span></button>`).join('')}</div></div>`; $('#ok').hidden = true; const cur = () => { $('#cur', h).innerHTML = i < od.length ? `<span class="rd">${od[i][0]}</span><small>還有 ${od.length - i} 個</small>` : '<span>都放好了</span>'; };
    cur(); h.onclick = e => { const b = e.target.closest('[data-b]'); if (!b || i >= od.length) return; const it = od[i]; if (+b.dataset.b === it[1]) { S.tap(); $('span', b).insertAdjacentHTML('beforeend', `<em>${it[0]}</em>`); i++; cur(); if (i < od.length) readMore($('#cur', h)); else { $('#ok').hidden = false; api.done(); } } else { b.classList.remove('shk'); void b.offsetWidth; b.classList.add('shk'); api.miss(it[2] || q.h || '再想想，它比較像另一邊。'); } };
    return { right: () => i >= od.length, show() {}, auto(ok) { if (!ok) { $(`[data-b="${(od[i][1] + 1) % q.bins.length}"]`, h).click(); return; } while (i < od.length) $(`[data-b="${od[i][1]}"]`, h).click(); } }; }
};
function fini() {
  const { u, Q, first, coins } = G, r = first / Q.length, st = r >= .8 ? 3 : r >= .5 ? 2 : 1, old = setBest(u.id, st), k = UNITS.indexOf(u), nx = UNITS.slice(k + 1).find(x => x.g === u.g) || UNITS.find(x => x.g === u.g && !best(x.id));
  frame(4, `<div class="card new"><div class="cpic">${SF.thumb(u)}</div><b>${u.n}</b><span class="stars" aria-label="${st} 顆星">${'★'.repeat(st)}<i>${'★'.repeat(3 - st)}</i></span></div><h2 class="rd big">${old ? '觀察卡更新了！' : '收到一張新的觀察卡！'}</h2><p class="rd say">${u.key}</p><p class="gain">第一次就答對 ${first} 題，金幣加 ${coins}</p><div class="ebt">${nx && nx !== u ? `<button type="button" class="go rdy" id="nu">下一個：${nx.n}</button>` : ''}<button type="button" class="ghost" id="re">再挑戰一次</button><button type="button" class="ghost" id="hm">回單元表</button></div>`);
  S.win(); confetti(); readPage(); if ($('#nu')) $('#nu').onclick = () => { S.tap(); begin(nx.id); }; $('#re').onclick = () => { S.tap(); quiz(); }; $('#hm').onclick = () => { S.tap(); quit(); };
}
SF.begin = begin; Object.defineProperty(SF, 'L', { get: () => L }); Object.defineProperty(SF, 'G', { get: () => G }); SF.go = { guess, lab, learn, quiz };
}
