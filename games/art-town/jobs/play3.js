/* 【jobs/play3.js】工作好好玩：第四批職業的小關卡（釣魚、補中間的畫面、記旋律、排房間、當小老闆） */
/* 寫法跟 jobs/games.js 一樣（JBG.代號）；JBG.代號.say = 這一關 => 還會念到的英文 */

/* 收線：按住收線，線快斷了就放開。o.L：[圖, 中文, 英文, 力氣 1～3]、n 幾條、bg、big 太大的會怎樣 */
JBG.reel = G => {
  const N = G.hard ? G.o.n + 1 : G.o.n, Q = shuffle(G.o.L.slice()).slice(0, N); let i = 0, d = 100, ten = 20, on = false, snap = 0, sg = 0, nx = 1.6, over = false, rest = 0, t = 0;
  G.el.classList.add('swp2'); G.el.innerHTML = jbBg(G.o.bg) + `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="none"><path id="jbLn" fill="none" stroke="#fff" stroke-width="2.5"/></svg><div class="jbworker">${jbManSvg(JB_WHO[jbS.k])}</div><div class="jbfsh"></div><div class="jbten"><i></i><small>線</small></div><div class="jbcount">🎣 <b>0</b> / ${N}</div>`;
  G.ctl.innerHTML = jbBtn('id="jbGas"', '🎣 Hold to pull <span class="zb">按住收線，紅紅的就放開</span>', 'jbbig green');
  const f = jbQ(G.el, '.jbfsh'), ln = jbQ(G.el, '#jbLn'), bar = jbQ(G.el, '.jbten i'), box = jbQ(G.el, '.jbten'), b = jbQ(G.ctl, '#jbGas'), up = () => (on = false);
  b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (q) {} on = true; }; b.onpointerup = up; b.onpointercancel = up; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); on = true; } }; b.onkeyup = up;
  const set = () => { f.innerHTML = '<b>🐟</b>'; d = 100; ten = 20; sg = 0; nx = 1.4; };
  set();
  jbLoop(G.el, dt => {
    if (over) return false; t += dt; if (rest > 0) { rest -= dt; if (rest <= 0) { if (i >= N) { over = true; return void G.end({ stars: jbStars(-snap, 0, -2), msg: snap ? '線斷了也沒關係，慢慢來，力氣要用得剛剛好！' : G.o.win, n: { [G.o.lab]: N } }); } set(); G.say(G.o.do); } return; }
    const p = Q[i][3] || 1; nx -= dt; if (nx <= 0) { if (sg) { sg = 0; nx = 1.3 + Math.random() * 1.4; } else { sg = 1; nx = .7 + p * .25; f.classList.add('pull'); } if (!sg) f.classList.remove('pull'); }
    if (on) { d -= (sg ? 6 : 24) * dt; ten += (sg ? 62 : 16) * (G.hard ? 1.25 : 1) * dt; } else { d = Math.min(100, d + (sg ? 7 : 2) * dt); ten = Math.max(8, ten - 58 * dt); }
    bar.style.height = Math.min(100, ten) + '%'; box.classList.toggle('hot', ten > 68); const x = 34 + d * .54, y = 24 + Math.sin(t * (sg ? 15 : 3)) * (sg ? 4 : 1.5); f.style.left = x + '%'; f.style.bottom = y + '%'; ln.setAttribute('d', `M92 96 Q${(92 + x * 3.6) / 2} ${130 - ten * .45} ${x * 3.6} ${240 - y * 2.4 - 6}`);
    if (ten >= 100) { snap++; S.no(); jbPop(G.el, '啪！線斷了', 50, 34); G.say('魚用力的時候要放開，讓牠游一下，再慢慢收'); rest = 1.5; on = false; f.classList.remove('pull'); f.innerHTML = '<b>💦</b>'; }
    else if (d <= 0) { const q = Q[i]; i++; S.win(); f.classList.remove('pull'); f.innerHTML = `<b>${q[0]}</b>`; jbQ(G.el, '.jbcount b').textContent = i; G.word(q[2], q[1], q[0], !snap); jbEn(q[2]); G.say(`釣到${q[1]}了！`); rest = 1.7; on = false; }
  });
  G.hint = () => (over || rest > 0 || (sg && !(G.bad && !snap)) || ten > 66 ? null : { hold: b, stop: () => over || rest > 0 || (G.bad && !snap ? false : sg || ten > 74) });
};
JBG.reel.say = t => t.L.map(x => x[2]);

/* 補中間：看第一張和最後一張，選中間那一張，圖就會動起來 */
const JB_TWEEN = {
  ball: ['The ball is flying.', '球飛過去了', t => `<path d="M0 88 H120 V100 H0Z" fill="#8bc34a"/><circle cx="${16 + t * 88}" cy="${78 - Math.sin(t * Math.PI) * 54}" r="10" fill="#ef5350"/><path d="M${10 + t * 88} ${76 - Math.sin(t * Math.PI) * 54} q6 -5 12 0" stroke="#fff" stroke-width="2" fill="none"/>`],
  sun: ['The sun is rising.', '太陽升起來了', t => `<rect width="120" height="100" fill="hsl(${28 + t * 170} 90% ${70 + t * 8}%)"/><circle cx="60" cy="${88 - t * 58}" r="14" fill="#ffca28"/><path d="M0 100 V80 Q30 62 60 80 Q90 64 120 80 V100Z" fill="#558b2f"/>`],
  flower: ['The flower is opening.', '花開了', t => `<path d="M0 88 H120 V100 H0Z" fill="#8d6e63"/><path d="M60 90 V${74 - t * 32}" stroke="#43a047" stroke-width="5"/><path d="M60 78 q14 -12 22 -2 q-10 8 -22 2z" fill="#66bb6a"/>${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="60" cy="${70 - t * 32 - (5 + t * 8)}" rx="${4 + t * 5}" ry="${6 + t * 7}" fill="#f06292" transform="rotate(${i * 60} 60 ${70 - t * 32})"/>`).join('')}<circle cx="60" cy="${70 - t * 32}" r="${3 + t * 5}" fill="#ffd54f"/>`],
  cat: ['The cat is jumping.', '貓咪跳上去了', t => `<path d="M0 90 H70 V52 H120 V100 H0Z" fill="#a1887f"/><g transform="translate(${20 + t * 66} ${80 - t * 38 - Math.sin(t * Math.PI) * 30}) rotate(${-28 * Math.cos(t * Math.PI) * (t > 0 && t < 1 ? 1 : 0)})"><ellipse rx="16" ry="10" fill="#ffb74d"/><circle cx="14" cy="-8" r="9" fill="#ffb74d"/><path d="M8 -14 l2 -8 6 5z M16 -16 l6 -5 1 8z" fill="#fb8c00"/><path d="M-15 -2 q-12 -8 -8 -16" stroke="#fb8c00" stroke-width="4" fill="none"/><circle cx="17" cy="-9" r="1.8" fill="#3e2723"/></g>`],
  boat: ['The boat is sailing away.', '小船開走了', t => `<rect width="120" height="100" fill="#bfe6ff"/><path d="M0 56 H120 V100 H0Z" fill="#29b6f6"/><g transform="translate(${28 + t * 58} ${74 - t * 16}) scale(${1.1 - t * .75})"><path d="M-22 0 H22 L14 14 H-14Z" fill="#8d5a34"/><path d="M0 -2 V-36 L20 -8Z" fill="#fff"/><path d="M-3 -4 V-28 L-16 -8Z" fill="#ef5350"/></g>`],
  candle: ['The candle is getting short.', '蠟燭變短了', t => `<rect width="120" height="100" fill="#37314f"/><rect x="50" y="${28 + t * 44}" width="20" height="${62 - t * 44}" fill="#fff3e0"/><path d="M60 ${10 + t * 44} q8 10 0 16 q-8 -6 0 -16z" fill="#ffb300"/><ellipse cx="60" cy="90" rx="${20 + t * 14}" ry="5" fill="#ffe0b2"/>`]
};
JBG.tween = G => {
  const N = G.hard ? 5 : 3, Q = shuffle(Object.keys(JB_TWEEN)).slice(0, N), W = G.hard ? [.22, .78] : [.04, .96]; let i = 0, bad = 0, busy = false, miss = false, opt; const pic = (k, t) => `<svg viewBox="0 0 120 100"><rect width="120" height="100" fill="#e3f2fd"/>${JB_TWEEN[k][2](t)}</svg>`;
  const show = () => {
    busy = false; miss = false; const k = Q[i], T = JB_TWEEN[k]; opt = shuffle([.5, ...W]); G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbfilm"><span>${pic(k, 0)}<em>1</em></span><span class="q">？<em>2</em></span><span>${pic(k, 1)}<em>3</em></span></div><button class="jbline lo" id="jbHr"><i>🔊</i><b>${T[0]}</b>${G.hard ? '' : `<small>${T[1]}</small>`}</button><div class="jbcount">🎞️ <b>${i + 1}</b> / ${N}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(T[0]); jbEn(T[0]);
    G.ctl.innerHTML = `<div class="jbframes">${opt.map((t, j) => `<button data-f="${j}" aria-label="Picture ${j + 1}">${pic(k, t)}</button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-f]').forEach(b => (b.onclick = () => { if (busy) return; const t = opt[+b.dataset.f]; if (t !== .5) { bad++; miss = true; S.no(); b.classList.add('bad'); return G.say(t < .5 ? '這張太靠近第 1 張了，要選正中間的' : '這張太靠近第 3 張了，要選正中間的'); } busy = true; S.win(); G.word(T[0], T[1], '🎞️', !miss); G.say('對了！看，它動起來了！'); const m = jbQ(G.el, '.jbfilm'); m.className = 'jbfilm mv'; let s = 0; jbLoop(G.el, dt => { if (!m.isConnected || s > 2.6) return false; s += dt; m.innerHTML = `<span>${pic(k, Math.min(1, Math.floor(Math.min(1, (s % 1.3) / 1.1) * 12) / 12))}</span>`; }); jbWait(G.el, 2700, () => (++i < N ? (show(), G.say(G.o.do)) : G.end({ stars: jbStars(-bad, 0, -2), msg: G.o.win, n: { [G.o.lab]: N } }))); }));
  };
  show(); G.hint = () => (busy ? null : { tap: G.ctl.querySelector(`[data-f="${opt.findIndex(t => (G.bad && !bad ? t !== .5 : t === .5))}"]`) });
};
JBG.tween.say = () => Object.values(JB_TWEEN).map(x => x[0]);

/* 記旋律：聽一段，照樣彈回來。o.n 幾段 */
const JB_KEYS = [['Do', 262, '#ef5350'], ['Re', 294, '#ffa726'], ['Mi', 330, '#ffd54f'], ['Fa', 349, '#66bb6a'], ['Sol', 392, '#42a5f5'], ['La', 440, '#ab47bc']], JB_TUNE = [[0, 1, 2], [2, 2, 4], [4, 3, 2], [0, 2, 4, 2], [4, 5, 4, 2], [2, 3, 4, 3, 2], [0, 0, 4, 4, 5, 5], [4, 2, 0, 1, 2, 0]];
JBG.notes = G => {
  const K = G.hard ? 6 : 5, P = JB_TUNE.filter(x => x.every(k => k < K)), R = (G.hard ? [3, 4, 5, 6] : [3, 3, 4]).slice(0, G.hard ? 4 : G.o.n || 3), used = []; let i = 0, at = 0, bad = 0, play = true, T, miss = false, tk = 0;
  const pick = n => { const c = P.filter(x => x.length === n && !used.includes(x)), x = c.length ? c[rnd(0, c.length - 1)] : P[rnd(0, P.length - 1)]; used.push(x); return x; };
  G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbworker">${jbManSvg(JB_WHO[jbS.k])}</div><div class="jbstaff"></div><div class="jbcount">🎵 <b>1</b> / ${R.length}</div>`;
  G.ctl.innerHTML = `<div class="jbkeys" style="--k:${K}">${JB_KEYS.slice(0, K).map((k, j) => `<button data-k="${j}" style="--c:${k[2]}">${k[0]}</button>`).join('')}</div><div class="row jbmid">${jbBtn('id="jbRe"', '🔊 Again <span class="zb">再聽一次</span>', 'ghost small')}</div>`;
  const st = jbQ(G.el, '.jbstaff'), key = j => G.ctl.querySelector(`[data-k="${j}"]`), lit = (j, d = 320) => { const b = key(j); b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), d); beep([[JB_KEYS[j][1], .3]]); };
  const dots = () => { st.innerHTML = T.map((k, j) => `<i style="background:${j < at ? JB_KEYS[k][2] : ''};bottom:${j < at ? 10 + k * 13 : 36}%">${j < at ? JB_KEYS[k][0] : '？'}</i>`).join(''); };
  const demo = () => { const me = ++tk; play = true; at = 0; dots(); G.say('👂 先仔細聽、看哪個鍵亮起來'); T.forEach((k, j) => jbWait(G.el, 700 + j * 620, () => me === tk && lit(k, 420))); jbWait(G.el, 800 + T.length * 620, () => { if (me !== tk) return; play = false; G.say('🎵 換你了！照樣彈一次'); }); };
  const next = () => { T = pick(R[i]); miss = false; jbQ(G.el, '.jbcount b').textContent = i + 1; demo(); };
  jbQ(G.ctl, '#jbRe').onclick = () => { if (!play || at === 0) { S.tap(); demo(); } };
  G.ctl.querySelectorAll('[data-k]').forEach(b => (b.onpointerdown = e => { e.preventDefault(); if (play) return; const k = +b.dataset.k; lit(k, 200); if (k !== T[at]) { bad++; miss = true; play = true; jbWait(G.el, 350, () => { S.no(); G.say('差一點點！再聽一次，慢慢來'); jbWait(G.el, 1100, demo); }); return; } at++; dots(); if (at < T.length) return; play = true; jbWait(G.el, 500, () => { S.win(); G.word(T.map(k => JB_KEYS[k][0]).join(' '), '一段旋律', '🎵', !miss); jbPop(G.el, G.o.ok || '好好聽！', 55, 30, 'ok'); jbWait(G.el, 1100, () => (++i < R.length ? next() : G.end({ stars: jbStars(-bad, 0, -2), msg: bad ? '彈錯就再聽、再彈，這就是練琴！' : G.o.win, n: { [G.o.lab || '學會的旋律']: R.length } }))); }); }));
  next(); G.hint = () => (play || at >= T.length ? null : { tap: key(G.bad && !bad ? (T[at] + 1) % K : T[at]) });
};

/* 排房間：聽客人的希望，把房間放進房子裡。格子 0 1 2 是上排（陽光），3 4 5 是下排；3 旁邊是大門，2、5 旁邊是馬路 */
const JB_ROOM = { living: ['🛋️', '客廳', 'Living room'], kitchen: ['🍳', '廚房', 'Kitchen'], dining: ['🍽️', '餐廳', 'Dining room'], bed: ['🛏️', '臥室', 'Bedroom'], bath: ['🛁', '浴室', 'Bathroom'], study: ['📚', '書房', 'Study'] };
const jbNear = (a, b) => (Math.abs(a - b) === 3 || (Math.abs(a - b) === 1 && Math.floor(a / 3) === Math.floor(b / 3)));
const JB_WANT = [['The living room is by the door.', '客廳要靠近大門。', p => p.living === 3], ['The kitchen is next to the dining room.', '廚房要在餐廳旁邊。', p => jbNear(p.kitchen, p.dining)], ['The bedroom is far from the road.', '臥室要離馬路遠一點。', p => p.bed !== 2 && p.bed !== 5], ['The bathroom is next to the bedroom.', '浴室要在臥室旁邊。', p => jbNear(p.bath, p.bed)], ['The study needs a lot of sun.', '書房要在上面那排，陽光多。', p => p.study < 3]];
JBG.plan = G => {
  const KS = Object.keys(JB_ROOM), R = G.hard ? 2 : 1, U = shuffle([1, 2, 3, 4]).slice(0, G.hard ? 4 : 3).concat(0).sort(); let r = 0, bad = 0, busy = false, sol, at, sel = null, fix, mk = {};
  const start = () => {
    busy = false; sel = null; mk = {}; let c = 0; do { const p = shuffle([0, 1, 2, 3, 4, 5]); sol = {}; KS.forEach((k, i) => (sol[k] = p[i])); } while (!U.every(u => JB_WANT[u][2](sol)) && ++c < 9000); at = {}; fix = G.hard ? ['dining'] : ['dining', 'study']; fix.forEach(k => (at[k] = sol[k]));
    G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbhouse"><u class="sun">☀️</u><u class="road">🚗<br>🚙</u><u class="door">🚪</u>${[0, 1, 2, 3, 4, 5].map(i => `<button data-c="${i}" aria-label="Room ${i + 1}"></button>`).join('')}</div>`;
    G.el.querySelectorAll('[data-c]').forEach(b => (b.onclick = () => { if (busy) return; const i = +b.dataset.c, k = KS.find(k => at[k] === i); if (sel) { if (k && fix.includes(k)) return G.say('這一間是客人已經決定好的，不能換'); if (k) delete at[k]; at[sel] = i; jbEn(JB_ROOM[sel][2]); sel = null; S.tap(); } else if (k && !fix.includes(k)) { delete at[k]; sel = k; S.tap(); } paint(); })); paint(); jbEn(JB_WANT[0][0]);
  };
  const paint = () => {
    G.el.querySelectorAll('[data-c]').forEach((b, i) => { const k = KS.find(k => at[k] === i); b.className = k ? (fix.includes(k) ? 'fx' : 'on') : ''; b.innerHTML = k ? `<b>${JB_ROOM[k][0]}</b><small>${JB_ROOM[k][1]}</small>` : ''; });
    const L = KS.filter(k => at[k] == null); G.ctl.innerHTML = `<div class="jbrooms">${L.map(k => `<button data-r="${k}" class="${sel === k ? 'on' : ''}"><b>${JB_ROOM[k][0]}</b><small>${JB_ROOM[k][2]}<br>${JB_ROOM[k][1]}</small></button>`).join('')}</div>${L.length ? '' : `<div class="row jbmid">${jbBtn('id="jbOk"', '📐 Done <span class="zb">畫好了，給客人看</span>', 'green')}</div>`}<div class="jbwants">${U.map(u => `<button data-w="${u}" class="${mk[u] || ''}"><b>🔊 ${JB_WANT[u][0]}</b>${G.hard ? '' : `<small>${JB_WANT[u][1]}</small>`}</button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-w]').forEach(b => (b.onclick = () => jbEn(JB_WANT[+b.dataset.w][0])));
    G.ctl.querySelectorAll('[data-r]').forEach(b => (b.onclick = () => { if (busy) return; sel = b.dataset.r; S.tap(); paint(); G.say(`${JB_ROOM[sel][1]}要放哪裡？點一個空格`); }));
    const ok = jbQ(G.ctl, '#jbOk'); if (ok) ok.onclick = () => { if (busy) return; const w = U.find(u => !JB_WANT[u][2](at)); U.forEach(u => { mk[u] = JB_WANT[u][2](at) ? 'ok' : 'bad'; }); G.ctl.querySelectorAll('[data-w]').forEach(b => (b.className = mk[+b.dataset.w])); if (w != null) { bad++; S.no(); jbEn(JB_WANT[w][0]); return G.say(`客人說：「${JB_WANT[w][1]}」再換一下`); } busy = true; S.win(); confetti(['🏠', '📐']); U.forEach(u => G.word(JB_WANT[u][0], JB_WANT[u][1], '📐', !bad)); G.say('客人說：「就是我想要的家！」'); jbWait(G.el, 1700, () => (++r < R ? start() : G.end({ stars: jbStars(-bad, 0, -2), msg: G.o.win, n: { '設計好的房子': R } }))); };
  };
  start(); G.hint = () => { if (busy) return null; const ok = jbQ(G.ctl, '#jbOk'), w = KS.find(k => at[k] != null && at[k] !== sol[k]); if (sel) return { tap: G.el.querySelector(`[data-c="${sol[sel]}"]`) }; if (ok && (!w || U.every(u => JB_WANT[u][2](at)))) return { tap: ok }; if (w) return { tap: G.el.querySelector(`[data-c="${at[w]}"]`) }; const k = KS.find(k => at[k] == null); return k ? { tap: G.ctl.querySelector(`[data-r="${k}"]`) } : null; };
};
JBG.plan.say = () => JB_WANT.map(x => x[0]).concat(Object.values(JB_ROOM).map(x => x[2]));

/* 當小老闆：看天氣，決定做幾份、賣多少錢，算算賺還是賠。o：item 圖、name 名字、cost 一份成本、rent 一天的房租 */
const JB_WX = { sun: ['☀️', '大晴天', 'It will be sunny and hot.', 30], cloud: ['⛅', '多雲', 'It will be cloudy.', 20], rain: ['🌧️', '下雨', 'It will rain all day.', 10] };
JBG.boss = G => {
  const C = G.o.cost || 10, RT = G.o.rent || 150, D = shuffle(['sun', 'cloud', 'rain']).concat(G.hard ? [shuffle(['sun', 'cloud', 'rain'])[0]] : []), NUM = [10, 20, 30], PR = [[20, 'Cheap', '便宜', 1.2], [30, 'Fair', '剛剛好', 1], [50, 'Expensive', '貴', .5]]; let i = 0, n = null, p = null, sum = 0, best = 0, busy = false, lost = 0, first;
  const gain = (w, n, p) => { const q = PR.find(x => x[0] === p), dm = Math.round(JB_WX[w][3] * q[3]), s = Math.min(n, dm); return { dm, s, left: n - s, in: s * p, out: n * C + RT, g: s * p - n * C - RT }; }, top = w => Math.max(...NUM.flatMap(a => PR.map(b => gain(w, a, b[0]).g))), topc = w => NUM.flatMap(a => PR.map(b => [a, b[0], gain(w, a, b[0]).g])).sort((x, y) => y[2] - x[2])[0];
  const show = () => {
    busy = false; n = p = null; const w = JB_WX[D[i]]; G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbworker">${jbManSvg(JB_WHO[jbS.k])}</div><button class="jbline" id="jbHr"><i>${w[0]}</i><b>${w[2]}</b>${G.hard ? '' : `<small>明天${w[1]}</small>`}</button><div class="jbacct"></div><div class="jbcount">📅 第 <b>${i + 1}</b> 天 / ${D.length}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(w[2]); jbEn(w[2]); G.say(G.o.do); note(); ctl();
  };
  const note = r => { jbQ(G.el, '.jbacct').innerHTML = r ? `<p>🙂 想買的人 ${r.dm} 個，賣掉 ${r.s} 份</p><p>➕ 收到 ${r.in} 元</p><p>➖ 材料 ${n * C} 元、房租 ${RT} 元</p><p class="t ${r.g >= 0 ? 'ok' : 'no'}">${r.g >= 0 ? '賺' : '賠'} ${Math.abs(r.g)} 元</p>` : `<p>${G.o.item} 做一份要 ${C} 元</p><p>🏠 房租一天 ${RT} 元</p><p>💰 現在一共 ${sum >= 0 ? '賺' : '賠'} ${Math.abs(sum)} 元</p>`; };
  const ctl = () => {
    G.ctl.innerHTML = `<div class="jbrow"><em>做幾份<br>How many?</em>${NUM.map(v => `<button data-n="${v}" class="${n === v ? 'on' : ''}"><b>${v}</b></button>`).join('')}</div><div class="jbrow"><em>賣多少<br>Price</em>${PR.map(v => `<button data-p="${v[0]}" class="${p === v[0] ? 'on' : ''}"><b>$${v[0]}</b><small>${v[1]}</small><small>${v[2]}</small></button>`).join('')}</div><div class="row jbmid">${jbBtn('id="jbOk"', '🏪 Open the shop <span class="zb">開店！</span>', 'green')}</div>`;
    G.ctl.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { if (busy) return; S.tap(); n = +b.dataset.n; ctl(); })); G.ctl.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => { if (busy) return; S.tap(); p = +b.dataset.p; jbEn(PR.find(x => x[0] === p)[1]); ctl(); }));
    jbQ(G.ctl, '#jbOk').onclick = () => {
      if (busy) return; if (!n || !p) { S.no(); return G.say(n ? '還要決定賣多少錢' : '先決定要做幾份'); } busy = true; const w = D[i], r = gain(w, n, p), b = top(w); sum += r.g; best += b; note(r); if (r.g < 0) lost++; r.g > 0 ? S.win() : S.no(); G.word(JB_WX[w][2], '明天' + JB_WX[w][1], JB_WX[w][0], r.g >= b * .8);
      G.say(r.g >= b ? '算得好準！剛剛好賣完' : r.left > 3 ? `剩下 ${r.left} 份沒賣掉，材料錢浪費了` : r.dm > r.s + 3 ? `還有 ${r.dm - r.s} 個人想買，可是賣完了` : p === 20 ? '賣很快，可是一份只賺一點點' : '有些人覺得太貴，沒有買');
      G.ctl.innerHTML = `<div class="row jbmid">${jbBtn('id="jbNx"', i < D.length - 1 ? '➡️ Next day <span class="zb">下一天</span>' : '🧾 Finish <span class="zb">算總帳</span>', 'green')}</div>`; jbQ(G.ctl, '#jbNx').onclick = () => { S.tap(); if (++i < D.length) show(); else G.end({ stars: jbStars(sum / best, .85, .4), msg: sum < 0 ? `一共賠了 ${-sum} 元。很多老闆剛開始都會賠錢，要看數字、慢慢調整！` : lost ? `有一天賠錢，最後還是賺了 ${sum} 元！開店就是有賺有賠。` : G.o.win.replace('{n}', sum), n: { [sum < 0 ? '賠掉（元）' : '賺到（元）']: Math.abs(sum) } }); };
    };
  };
  show(); G.hint = () => { const x = jbQ(G.ctl, '#jbNx'); if (x) return { tap: x }; if (busy) return null; const b = G.bad ? [30, 50] : topc(D[i]); return n !== b[0] ? { tap: G.ctl.querySelector(`[data-n="${b[0]}"]`) } : p !== b[1] ? { tap: G.ctl.querySelector(`[data-p="${b[1]}"]`) } : { tap: jbQ(G.ctl, '#jbOk') }; };
};
JBG.boss.say = () => Object.values(JB_WX).map(x => x[2]).concat('Cheap', 'Fair', 'Expensive');

/* 描線的新圖：鋸木頭、剪頭髮。base 一開始就看得到 */
Object.assign(JB_LINE, {
  saw: { e: '🪚', bg: '#b98b5e', ink: '#5d3a1a', base: '<rect x="30" y="34" width="300" height="172" rx="6" fill="#edcf9f"/><path d="M36 62 Q180 50 324 66 M36 102 Q180 92 324 108 M36 146 Q180 134 324 150 M36 186 Q180 176 324 188" stroke="#d9b27c" stroke-width="3" fill="none"/>', d: ['M250 118 Q190 52 96 118', 'M96 118 Q190 184 250 118', 'M250 118 L296 82 L296 154 L250 118'], art: '<path d="M250 118 Q190 52 96 118 Q190 184 250 118 L296 82 V154Z" fill="#c98f4e" stroke="#8d5a34" stroke-width="4"/><circle cx="126" cy="112" r="5" fill="#3e2723"/><path d="M150 100 Q164 118 150 136" stroke="#8d5a34" stroke-width="3" fill="none"/>', w: ['A wooden fish', '木頭小魚', '🐟'] },
  board: { e: '🪚', bg: '#b98b5e', ink: '#5d3a1a', base: '<rect x="24" y="44" width="312" height="150" rx="6" fill="#edcf9f"/><path d="M30 76 Q180 66 330 80 M30 118 Q180 108 330 122 M30 160 Q180 150 330 164" stroke="#d9b27c" stroke-width="3" fill="none"/>', d: ['M112 40 L112 198', 'M224 198 L224 40'], art: '<path d="M112 44 V194 M224 44 V194" stroke="#b98b5e" stroke-width="12"/><text x="68" y="128" text-anchor="middle" font-size="26">✅</text><text x="168" y="128" text-anchor="middle" font-size="26">✅</text><text x="280" y="128" text-anchor="middle" font-size="26">✅</text>', w: ['Three boards', '三塊木板', '🪵'] },
  bangs: { e: '✂️', bg: '#fce4ec', ink: '#e91e63', base: '<path d="M96 112 Q92 32 180 32 Q268 32 264 112 L272 214 H88Z" fill="#5d4037"/><ellipse cx="180" cy="124" rx="62" ry="68" fill="#ffd9b8"/><circle cx="156" cy="134" r="6" fill="#3e2723"/><circle cx="204" cy="134" r="6" fill="#3e2723"/><path d="M164 162 Q180 174 196 162" stroke="#b56a5a" stroke-width="4" fill="none"/><path d="M116 120 Q112 48 180 48 Q248 48 244 120 Q240 132 228 126 L132 126 Q120 132 116 120Z" fill="#6d4c41"/>', d: ['M116 104 Q180 118 244 104', 'M84 178 L124 178', 'M236 178 L276 178'], art: '<rect x="80" y="180" width="200" height="40" fill="#fce4ec"/><path d="M130 180 Q180 204 230 180 V220 H130Z" fill="#f48fb1"/><path d="M118 108 Q180 122 242 108 V132 Q180 142 118 132Z" fill="#ffd9b8"/><circle cx="156" cy="134" r="6" fill="#3e2723"/><circle cx="204" cy="134" r="6" fill="#3e2723"/><path d="M150 160 Q180 184 210 160Z" fill="#c62828"/>', w: ['A new haircut', '新的髮型', '💇'] }
});
