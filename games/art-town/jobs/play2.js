/* 【jobs/play2.js】工作好好玩：第三批職業的小關卡（照單子做、端盤子、找線索、排書、找人、指揮交通、跟節拍、開飛機） */
/* 寫法跟 jobs/games.js 一樣（JBG.代號）；JBG.代號.say = 這一關 => 還會念到的英文 */
JBG.hose.say = JBG.ward.say = t => ((t.y || {}).L || []).map(x => x[2]);

/* 照客人的單子做：每一排選一個。o.rows：[[這一排的名字, [[圖, 中文, 英文]…]]…]、o.cup 做好的東西、bg */
JBG.recipe = G => {
  const R = G.hard ? G.o.rows : G.o.rows.slice(0, G.o.easy || 3), N = G.hard ? G.o.n + 1 : G.o.n; let c = 0, want, pick, bad = 0, busy = false, miss = false, seq = 0, ht;
  const talk = () => { const me = ++seq; want.forEach((w, i) => jbWait(G.el, i * 1250, () => { if (me === seq && !busy) jbEn(R[i][1][w][2]); })); };
  const bub = on => { const w = jbQ(G.el, '.jbwant'); w.innerHTML = on ? want.map((k, i) => { const x = R[i][1][k]; return `<span class="o"><b>${G.hard ? '' : x[0] + ' '}${esc(x[2])}</b>${G.hard ? '' : `<small>${x[1]}</small>`}</span>`; }).join('') : '<span class="q">🔊<small>點我再聽一次</small></span>'; clearTimeout(ht); if (on && G.hard) ht = setTimeout(() => { if (G.el.isConnected && !busy) bub(false); }, 5200); };
  const cup = () => { jbQ(G.el, '.jbmade').innerHTML = `<b>${G.o.cup}</b>` + pick.map((k, i) => (k < 0 ? '' : `<i>${R[i][1][k][0]}</i>`)).join(''); };
  const start = () => {
    want = R.map(r => rnd(0, r[1].length - 1)); pick = R.map(() => -1); busy = false; miss = false;
    G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbcust">${jbManSvg(Object.assign({}, JB_CUST[c % 4], c === 2 ? { face: 'tired' } : {}))}</div><div class="jbbub"><button class="jbwant" aria-label="Listen again"></button></div><div class="jbmade"></div><div class="jbcount">🙂 <b>${c + 1}</b> / ${N}</div>`;
    jbQ(G.el, '.jbwant').onclick = () => { if (!busy) { bub(true); talk(); } }; bub(true); cup(); talk(); ctl(); if (c) G.say(G.o.do);
  };
  const ctl = () => {
    G.ctl.innerHTML = R.map((r, i) => `<div class="jbrow"><em>${r[0]}</em>${r[1].map((x, k) => `<button data-r="${i}:${k}" class="${pick[i] === k ? 'on' : ''}"><b>${x[0]}</b><small>${esc(x[2])}</small>${G.hard ? '' : `<small>${x[1]}</small>`}</button>`).join('')}</div>`).join('') + `<div class="row jbmid">${jbBtn('id="jbOk"', `✅ ${G.o.ok || 'Here you are! <span class="zb">做好了，給您！</span>'}`, 'green')}</div>`;
    G.ctl.querySelectorAll('[data-r]').forEach(b => (b.onclick = () => { if (busy) return; const [i, k] = b.dataset.r.split(':').map(Number); S.tap(); pick[i] = k; b.parentNode.querySelectorAll('button').forEach(z => z.classList.toggle('on', z === b)); cup(); }));
    jbQ(G.ctl, '#jbOk').onclick = () => {
      if (busy) return; const w = R.findIndex((_, i) => pick[i] !== want[i]); if (w >= 0) { bad++; miss = true; S.no(); bub(true); return G.say(pick[w] < 0 ? `「${R[w][0]}」還沒選喔` : `「${R[w][0]}」不對喔，再聽一次`); }
      busy = true; seq++; clearTimeout(ht); S.win(); want.forEach((k, i) => { const x = R[i][1][k]; G.word(x[2], x[1], x[0], !miss); }); jbQ(G.el, '.jbcust').innerHTML = jbManSvg(Object.assign({}, JB_CUST[c % 4], { face: 'happy' })); jbQ(G.el, '.jbwant').innerHTML = '<b>Perfect! Thank you!<small>剛剛好！謝謝你！</small></b>'; jbEn('Perfect! Thank you!'); jbWait(G.el, 1700, () => (++c < N ? start() : G.end({ stars: jbStars(-bad, 0, -3), msg: G.o.win, n: { [G.o.lab]: N } })));
    };
  };
  start();
  G.hint = () => { if (busy) return null; let i = pick.findIndex((p, k) => p !== want[k]); if (G.bad && !bad && pick[0] >= 0) return { tap: jbQ(G.ctl, '#jbOk') }; return { tap: i < 0 ? jbQ(G.ctl, '#jbOk') : G.ctl.querySelector(`[data-r="${i}:${want[i]}"]`) }; };
};
JBG.recipe.say = t => t.rows.flatMap(r => r[1].map(x => x[2])).concat('Perfect! Thank you!');

/* 端得穩：東西會歪，按左右扶正。o.it 盤子上的東西、n 幾趟、bg、go 走到哪裡 */
JBG.balance = G => {
  const N = G.hard ? G.o.n + 1 : G.o.n, LEN = G.hard ? 11 : 8; let r = 0, a = 0, va = 0, d = 0, spill = 0, nx = 1, over = false, st = 0;
  G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbwalkr"><div class="jbplate"><span>${G.o.it}</span><i></i></div>${jbManSvg(JB_WHO[jbS.k])}</div><div class="jbgoalz">${G.o.go || '🍽️'}</div><div class="jbcount">${G.o.e || '🥤'} <b>0</b> / ${N}</div>`;
  G.ctl.innerHTML = `<div class="jbfeet"><button data-f="L">⬅️<b>往左扶</b><small>Left</small></button><button data-f="R">➡️<b>往右扶</b><small>Right</small></button></div>`;
  const w = jbQ(G.el, '.jbwalkr'), p = jbQ(G.el, '.jbplate');
  G.ctl.querySelectorAll('[data-f]').forEach(b => (b.onpointerdown = e => { e.preventDefault(); if (over || st > 0) return; va += b.dataset.f === 'L' ? -26 : 26; beep([[330, .04]]); }));
  jbLoop(G.el, dt => {
    if (over) return false; if (st > 0) { st -= dt; if (st <= 0) { a = va = 0; p.classList.remove('sp'); G.say(G.o.do); } return; }
    d += dt; nx -= dt; if (nx <= 0) { nx = 1.1 + Math.random() * 1.1; va += (Math.random() < .5 ? -1 : 1) * (G.hard ? 16 : 10) * (1 + G.tired * .4); }
    va += a * (G.hard ? 1.6 : .85) * dt; va *= 1 - .35 * dt; a += va * dt; p.style.transform = `rotate(${a}deg)`; p.classList.toggle('lean', Math.abs(a) > 14); w.style.left = 6 + Math.min(1, d / LEN) * 62 + '%';
    if (Math.abs(a) > 30) { spill++; st = 1.4; p.classList.add('sp'); S.no(); jbPop(G.el, '💦 灑出來了！', 50, 40); G.say('沒關係，擦乾淨，重新端好再走'); d = Math.max(0, d - 2); return; }
    if (d >= LEN) { r++; S.ok(); jbPop(G.el, '送到了！', 70, 36, 'ok'); jbQ(G.el, '.jbcount b').textContent = r; if (r >= N) { over = true; jbWait(G.el, 900, () => G.end({ stars: jbStars(-spill, 0, -2), msg: spill ? '灑出來也沒關係，慢慢走就會越來越穩！' : G.o.win, n: { [G.o.lab]: N } })); } else { d = 0; a = va = 0; nx = 1.2; } }
  });
  G.hint = () => (over || st > 0 ? null : Math.abs(a) > 4 && a * va > -30 && !(G.bad && !spill) ? { tap: G.ctl.querySelector(`[data-f=${a > 0 ? 'L' : 'R'}]`) } : null);
};

const JB_KID = [{ hs: 2, shirt: '#ffb3c7', hair: '#4a3426' }, { hs: 0, shirt: '#ffd54f', hair: '#212121', skin: '#f2c49b' }, { hs: 0, shirt: '#80cbc4', hair: '#6d4c41' }, { hs: 1, shirt: '#ce93d8', hair: '#212121', specs: 0 }]; // 小朋友
/* 找線索：先檢查，再決定。o.cases：{ who 大人／kid 小朋友, e 圖, say [英文, 中文], t: [[圖, 中文, 英文, 查到什麼, 有用嗎 1／0]…], q 問題, a: [[圖, 中文, 對嗎, 說明]…] } */
JBG.clue = G => {
  const L = shuffle(G.o.cases.slice()).slice(0, G.hard ? 3 : 2); let i = 0, bad = 0, waste = 0, seen, mode, busy = false; const need = () => L[i].t.filter((x, k) => x[4] && !seen.has(k)).length;
  const scene = (f, tx) => { const C = L[i]; G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbcli">${C.e ? `<b class="jbbige">${C.e}</b>` : jbManSvg(Object.assign({}, C.kid != null ? JB_KID[C.kid] : JB_CUST[C.who || 0], { face: f }), C.kid != null ? 'kid' : '')}</div><button class="jbline" id="jbHr"><i>🔊</i><b>${esc(C.say[0])}</b>${G.hard ? '' : `<small>${C.say[1]}</small>`}</button><div class="jbclues">${tx}</div><div class="jbcount">${G.o.e || '🔎'} <b>${i + 1}</b> / ${L.length}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(C.say[0]); };
  const notes = () => [...seen].map(k => `<p>${L[i].t[k][0]} ${L[i].t[k][3]}</p>`).join('') || '<p class="q">❓ 還沒有線索</p>';
  const ctl = () => {
    const C = L[i]; if (mode) G.ctl.innerHTML = `<div class="jbopts">${shuffle(C.a.map((_, k) => k)).map(k => `<button data-a="${k}"><b>${C.a[k][0]}</b><span>${C.a[k][1]}</span></button>`).join('')}</div>`; else G.ctl.innerHTML = `<div class="jbgear">${C.t.map((x, k) => `<button data-t="${k}" class="${seen.has(k) ? 'ok' : ''}"><b>${x[0]}</b><small>${esc(x[2])}<br>${x[1]}</small></button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => { if (busy) return; const k = +b.dataset.t, x = C.t[k]; if (seen.has(k)) return; seen.add(k); jbEn(x[2]); G.word(x[2], x[1], x[0], !!x[4]); if (x[4]) S.ok(); else { waste++; S.tap(); } b.classList.add('ok'); scene('smile', notes()); if (!need()) { busy = true; G.say('線索夠了，想一想！'); jbWait(G.el, 1500, () => { busy = false; mode = 1; G.say(C.q); ctl(); }); } else G.say(x[4] ? '找到一個線索！還要再查查看' : '這個沒有看到問題，再查別的'); }));
    G.ctl.querySelectorAll('[data-a]').forEach(b => (b.onclick = () => { if (busy) return; const x = C.a[+b.dataset.a]; if (!x[2]) { bad++; S.no(); b.classList.add('bad'); return G.say('💡 ' + x[3]); } busy = true; S.win(); b.classList.add('gd'); scene('happy', `<p class="ok">✅ ${x[3]}</p>`); G.say('你找到原因了！'); const nx = document.createElement('div'); nx.className = 'row jbmid'; nx.innerHTML = jbBtn('id="jbNx"', '➡️ Next <span class="zb">下一個</span>', 'green'); G.ctl.appendChild(nx); jbQ(nx, '#jbNx').onclick = () => { S.tap(); if (++i < L.length) start(); else G.end({ stars: jbStars(-(bad * 2 + waste), -1, -4), msg: G.o.win, n: { [G.o.lab]: L.length } }); }; }));
  };
  const start = () => { seen = new Set(); mode = 0; busy = false; scene('sad', notes()); G.say(G.o.do); ctl(); jbEn(L[i].say[0]); }; start();
  G.hint = () => { const n = jbQ(G.ctl, '#jbNx'); if (n) return { tap: n }; if (busy) return null; const C = L[i]; if (mode) return { tap: G.ctl.querySelector(`[data-a="${C.a.findIndex(x => (G.bad && !bad ? !x[2] : x[2]))}"]`) }; const k = C.t.findIndex((x, k) => x[4] && !seen.has(k)), z = C.t.findIndex((x, k) => !x[4] && !seen.has(k)); return { tap: G.ctl.querySelector(`[data-t="${G.bad && !waste && z >= 0 ? z : k}"]`) }; };
};
JBG.clue.say = t => t.cases.flatMap(c => [c.say[0]].concat(c.t.map(x => x[2])));

/* 排順序：把手上的放到對的空格。o.L：[排序用的字或數字, 圖, 中文, 英文] */
JBG.shelf = G => {
  const N = G.hard ? 7 : 5, K = G.hard ? 6 : 4, ALL = shuffle(G.o.L.slice()).slice(0, N + K - 1), cmp = (a, b) => (a[0] < b[0] ? -1 : 1); let on = ALL.splice(0, G.hard ? 3 : 2).sort(cmp), i = 0, bad = 0, busy = false, miss = false; const Q = ALL.slice(0, K + (G.hard ? 0 : 0));
  const show = () => { const x = Q[i]; G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbhandb"><button id="jbHr">🔊 <b>${x[1]} ${esc(String(x[0]))}</b>${G.hard ? '' : `<small>${x[2]}</small>`}</button></div><div class="jbshelfb">${on.map((b, k) => `<button data-s="${k}" aria-label="Gap">＋</button><span style="--b:${['#ef5350', '#42a5f5', '#66bb6a', '#ffa726', '#ab47bc'][k % 5]}"><u>${b[1]}</u>${esc(String(b[0]))}</span>`).join('')}<button data-s="${on.length}" aria-label="Gap">＋</button></div><div class="jbcount">${G.o.e} <b>${i}</b> / ${Q.length}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(x[3]); G.el.querySelectorAll('[data-s]').forEach(b => (b.onclick = () => put(+b.dataset.s, b))); };
  const ok = () => { const x = Q[i]; let k = on.findIndex(b => cmp(x, b) < 0); return k < 0 ? on.length : k; };
  const put = (k, b) => { if (busy) return; const x = Q[i]; if (k !== ok()) { bad++; miss = true; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return G.say(G.o.tipx); } busy = true; S.ok(); on.splice(k, 0, x); G.word(x[3], x[2], x[1], !miss); i++; if (i >= Q.length) { i--; show(); jbQ(G.el, '.jbhandb').remove(); jbQ(G.el, '.jbcount b').textContent = Q.length; S.win(); return jbWait(G.el, 1200, () => G.end({ stars: jbStars(-bad, 0, -2), msg: G.o.win, n: { [G.o.lab]: Q.length } })); } show(); busy = false; miss = false; jbEn(Q[i][3]); };
  G.ctl.innerHTML = `<p class="jbnote">${G.o.note}</p>`; show(); jbEn(Q[0][3]);
  G.hint = () => { if (busy || i >= Q.length) return null; const k = ok(); return { tap: G.el.querySelector(`[data-s="${G.bad && !bad ? (k + 1) % (on.length + 1) : k}"]`) }; };
};
JBG.shelf.say = t => t.L.map(x => x[3]);

/* 找人：聽英文描述，在人群裡找到他 */
const JB_LOOK = [['glasses', '戴眼鏡', { specs: 1, hs: 0 }], ['long hair', '長頭髮', { hs: 1 }], ['a hair bun', '綁丸子頭', { hs: 2 }], ['white hair', '白頭髮', { hs: 3 }], ['short hair', '短頭髮', { hs: 0 }]], JB_SHIRT = [['red', '紅色', '#e53935'], ['blue', '藍色', '#1e88e5'], ['green', '綠色', '#43a047'], ['yellow', '黃色', '#fdd835'], ['purple', '紫色', '#8e24aa']];
const jbWhoEn = (s, l) => `A ${JB_SHIRT[s][0]} shirt and ${JB_LOOK[l][0]}.`;
JBG.who = G => {
  const R = G.hard ? 4 : 3, K = G.hard ? 10 : 6; let r = 0, bad = 0, ans, P, busy = false, miss = false, t = 0;
  const start = () => {
    busy = false; miss = false; const all = shuffle(JB_SHIRT.flatMap((_, s) => JB_LOOK.map((_, l) => [s, l]))), a = all[0], near = all.filter(x => x !== a && (x[0] === a[0] || x[1] === a[1])).slice(0, 4); P = shuffle([a, ...near, ...all.filter(x => x !== a && !near.includes(x))].slice(0, K)); ans = P.indexOf(a); const en = jbWhoEn(...a);
    G.el.innerHTML = jbBg(G.o.bg) + `<button class="jbline" id="jbHr"><i>🔊</i><b>${esc(en)}</b>${G.hard ? '' : `<small>穿${JB_SHIRT[a[0]][1]}衣服、${JB_LOOK[a[1]][1]}</small>`}</button><div class="jbcrowd n${K}">${P.map(([s, l], i) => `<button data-p="${i}" aria-label="Person ${i + 1}">${jbManSvg(Object.assign({ shirt: JB_SHIRT[s][2], hair: ['#4a3426', '#212121', '#6d4c41'][i % 3], skin: ['', '#f2c49b', '#e0ac7e'][i % 3] || undefined }, JB_LOOK[l][2]))}</button>`).join('')}</div><div class="jbcount">${G.o.e || '🔎'} <b>${r + 1}</b> / ${R}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(en); jbEn(en); G.say(G.o.do);
    G.el.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => { if (busy) return; const i = +b.dataset.p; if (i !== ans) { bad++; miss = true; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); const [s, l] = P[i]; return G.say(s !== a[0] ? `要找的是${JB_SHIRT[a[0]][1]}衣服（${JB_SHIRT[a[0]][0]}）` : `衣服對了！可是要找${JB_LOOK[a[1]][1]}的（${JB_LOOK[a[1]][0]}）`); } busy = true; S.win(); b.classList.add('ok'); G.word(en, `穿${JB_SHIRT[a[0]][1]}衣服、${JB_LOOK[a[1]][1]}`, '🔎', !miss); G.say(G.o.found || '找到了！'); jbWait(G.el, 1500, () => (++r < R ? start() : G.end({ stars: jbStars(-bad, 0, -2), msg: G.o.win, n: { [G.o.lab]: R } }))); }));
  };
  G.ctl.innerHTML = `<p class="jbnote">${G.o.note || '👂 聽清楚衣服的顏色和頭髮，再點他'}</p>`; start();
  G.hint = () => (busy ? null : { tap: G.el.querySelector(`[data-p="${G.bad && !bad ? (ans + 1) % K : ans}"]`) });
};
JBG.who.say = () => JB_SHIRT.flatMap((_, s) => JB_LOOK.map((_, l) => jbWhoEn(s, l)));

/* 指揮交通：讓兩個方向輪流走，救護車優先 */
JBG.traffic = G => {
  const N = G.hard ? 34 : 22, MAX = 6, q = [[], []], CAR = ['🚗', '🚕', '🚙', '🚌', '🛵', '🚚']; let open = -1, sw = 0, gt = 0, run = 0, out = 0, honk = 0, made = 0, nx = [.2, .8], over = false, hk = [0, 0], amb = 0;
  G.el.innerHTML = `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice"><rect width="360" height="240" fill="#a5d6a7"/><rect y="84" width="360" height="72" fill="#6d7a82"/><rect x="144" width="72" height="240" fill="#6d7a82"/><path d="M0 120 H136 M224 120 H360 M180 0 V76 M180 164 V240" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><path d="M138 86 V154 M222 86 V154 M146 78 H214 M146 162 H214" stroke="#fff" stroke-width="5" opacity=".9"/><circle cx="66" cy="40" r="26" fill="#66bb6a"/><circle cx="300" cy="200" r="28" fill="#66bb6a"/><rect x="262" y="18" width="62" height="46" rx="4" fill="#ffccbc"/><rect x="24" y="176" width="70" height="48" rx="4" fill="#90caf9"/></svg><div class="jblane h"></div><div class="jblane v"></div><div class="jbcop">${jbManSvg(JB_WHO[jbS.k])}</div><div class="jbcount">🚗 <b>0</b> / ${N}</div>`;
  G.ctl.innerHTML = `<div class="jbfeet"><button data-d="0">↔️<b>左右先走</b><small>Go this way</small></button><button data-d="1">↕️<b>上下先走</b><small>Go that way</small></button></div>`;
  const ln = [jbQ(G.el, '.h'), jbQ(G.el, '.v')], paint = i => { ln[i].innerHTML = q[i].map(c => `<span class="${c === '🚑' ? 'am' : ''}">${c}</span>`).join(''); ln[i].classList.toggle('full', q[i].length >= MAX - 1); };
  G.ctl.querySelectorAll('[data-d]').forEach(b => (b.onclick = () => { const d = +b.dataset.d; if (over || d === open) return; S.tap(); open = d; sw = .55; gt = run = 0; beep([[1800, .12]]); G.ctl.querySelectorAll('[data-d]').forEach(z => z.classList.toggle('nx', z === b)); }));
  jbLoop(G.el, dt => {
    if (over) return false; if (sw > 0) sw -= dt; else if (open >= 0) { gt += dt; if (q[open].length && gt > .42) { gt = 0; const c = q[open].shift(); out++; run++; if (c === '🚑') { S.win(); jbPop(G.el, '🚑 謝謝！', 50, 50, 'ok'); } else beep([[420, .03]]); const g = document.createElement('i'); g.className = 'jbgo ' + 'hv'[open]; g.textContent = c; G.el.appendChild(g); setTimeout(() => g.remove(), 700); paint(open); jbQ(G.el, '.jbcount b').textContent = Math.min(N, out); } }
    if (out >= N) { over = true; return void jbWait(G.el, 700, () => G.end({ stars: jbStars(-honk, -1, -5), msg: honk > 4 ? '好多車在按喇叭，可是你一直冷靜指揮，大家都平安通過了！' : '兩邊輪流走，順順的，大家都平安通過！', n: { '指揮通過的車': N } })); }
    [0, 1].forEach(i => { nx[i] -= dt; if (nx[i] <= 0 && made < N + 8) { nx[i] = (G.hard ? .8 : 1.15) * (.7 + Math.random() * .8); if (q[i].length < MAX) { made++; const a = made % 9 === 7 && !q.flat().includes('🚑'); if (a) { beep([[960, .12], [770, .12], [960, .12]]); G.say('🚑 救護車來了！先讓那一邊走'); } q[i].push(a ? '🚑' : CAR[rnd(0, 5)]); paint(i); } } if (q[i].length >= MAX && open !== i) { hk[i] += dt; if (hk[i] > 1.6) { hk[i] = 0; honk++; S.no(); jbPop(G.el, '📢 叭叭！', i ? 50 : 20, i ? 16 : 34); } } else hk[i] = 0; const k = q[i].indexOf('🚑'); if (k >= 0 && open !== i) { amb += dt; if (amb > 4) { amb = 0; honk++; G.say('救護車還在等！快讓那一邊先走'); } } });
  });
  G.hint = () => { if (over || sw > 0) return null; let d = q[0].includes('🚑') ? 0 : q[1].includes('🚑') ? 1 : open < 0 || q[open].length === 0 || (run > 2 && q[1 - open].length >= 4) ? (open < 0 ? 0 : 1 - open) : open; return d === open ? null : { tap: G.ctl.querySelector(`[data-d="${d}"]`) }; };
};

/* 跟著節拍按：心臟按壓、打鼓。o：bpm、n、art、push、ok、win、lab */
JBG.rhythm = G => {
  const T = 60 / G.o.bpm, N = G.hard ? Math.round(G.o.n * 1.5) : G.o.n, W = G.hard ? .13 : .19; let t = -2.2, k = 0, hit = 0, miss = 0, over = false; const B = Array.from({ length: N }, (_, i) => ({ at: i * T, s: 0 }));
  G.el.innerHTML = jbBg(G.o.bg) + `<div class="jbworker">${jbManSvg(JB_WHO[jbS.k])}</div><div class="jbdough"><b class="jbart">${G.o.art}</b></div><div class="jbtrk"><u></u><span></span></div><div class="jbcount">${G.o.e || '🎵'} <b>0</b> / ${N}</div>`; G.ctl.innerHTML = jbBtn('id="jbHit"', G.o.push, 'jbbig');
  const tr = jbQ(G.el, '.jbtrk span'), ar = jbQ(G.el, '.jbdough'); tr.innerHTML = B.map(() => '<i></i>').join(''); const D = [...tr.children];
  const end = () => { over = true; jbWait(G.el, 700, () => { const p = hit / N; if (G.o.why && p < .45) return G.end({ fail: 1, msg: G.o.lose || '節拍還不太穩。先在心裡數「一、二、三、四」，再試一次。' }); G.end({ stars: jbStars(p, .85, .55), msg: G.o.win, n: { [G.o.lab]: hit } }); }); };
  jbQ(G.ctl, '#jbHit').onpointerdown = e => { e.preventDefault(); if (over || t < -.4) return; ar.classList.remove('sq'); void ar.offsetWidth; ar.classList.add('sq'); let j = -1, m = 9; for (let i = Math.max(0, k - 2); i < Math.min(N, k + 3); i++) if (!B[i].s && Math.abs(B[i].at - t) < m) { m = Math.abs(B[i].at - t); j = i; } if (j >= 0 && m <= W) { B[j].s = 1; hit++; D[j].className = 'ok'; beep([[G.o.hz || 200, .07]]); jbQ(G.el, '.jbcount b').textContent = hit; if (hit % 8 === 0) jbPop(G.el, G.o.ok, 52, 34, 'ok'); } else { miss++; jbPop(G.el, j >= 0 && B[j].at > t ? '快了一點' : '慢了一點', 52, 34); } };
  jbLoop(G.el, dt => { if (over) return false; const o = t; t += dt; while (k < N && B[k].at < t - W) { if (!B[k].s) { B[k].s = 2; D[k].className = 'no'; } k++; } for (let i = 0; i < N; i++) { const x = 20 + (B[i].at - t) * 42; D[i].style.display = x > 104 || x < -6 ? 'none' : ''; D[i].style.left = x + '%'; } if (Math.floor(o / T) !== Math.floor(t / T) && t > -2 && t < 0) beep([[700, .05]]); if (k >= N) end(); });
  G.hint = () => { if (over) return null; const b = B.find(b => !b.s && b.at > t - .06); return b && b.at - t < .035 && !(G.bad && Math.random() < .3) ? { tap: jbQ(G.ctl, '#jbHit') } : null; };
};

/* 開飛機：按住往上、放開往下，穿過圈圈、躲開雷雨雲，最後對準跑道降落 */
JBG.fly = G => {
  const N = G.hard ? 10 : 7, SP = G.hard ? 26 : 20, RA = G.hard ? 11 : 15; let y = 50, vy = 0, x = 0, on = false, got = 0, bad = 0, over = false, land = false, again = 0; const O = []; let px = 70; for (let i = 0; i < N; i++) { px += 36; const c = rnd(24, 74); O.push({ x: px, y: c, k: 'o' }); if (i % 2) O.push({ x: px, y: c > 50 ? c - 42 : c + 42, k: 's' }); } let RX = px + 90;
  G.el.classList.add('swp2'); G.el.innerHTML = `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="none"><defs><linearGradient id="jbfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa8e8"/><stop offset="1" stop-color="#d8f1ff"/></linearGradient></defs><rect width="360" height="240" fill="url(#jbfl)"/><path d="M0 214 L60 196 L130 212 L210 192 L290 210 L360 198 V240 H0Z" fill="#7cc27f"/></svg><div class="jbsky"></div><div class="jbplane">✈️</div><div class="jbcount">⭕ <b>0</b> / ${N}</div>`; G.ctl.innerHTML = jbBtn('id="jbGas"', '⬆️ Hold to go up <span class="zb">按住往上，放開往下</span>', 'jbbig green');
  const sky = jbQ(G.el, '.jbsky'), pl = jbQ(G.el, '.jbplane'); O.forEach(o => { o.el = document.createElement('i'); o.el.textContent = o.k === 'o' ? '⭕' : '⛈️'; o.el.className = o.k; sky.appendChild(o.el); }); const rw = document.createElement('u'); rw.innerHTML = '<b>🛬</b>'; sky.appendChild(rw);
  const b = jbQ(G.ctl, '#jbGas'), up = () => (on = false); b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (q) {} on = true; }; b.onpointerup = up; b.onpointercancel = up; b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); on = true; } }; b.onkeyup = up;
  const fin = () => { over = true; S.win(); confetti(['🛬', '👏']); jbWait(G.el, 1200, () => G.end({ stars: jbStars(got / N - bad * .15 - again * .1, .85, .5), msg: again ? '第一次太高，你冷靜「重飛」一圈再降落。真的機師也會這樣做，安全第一！' : '輕輕降落，乘客都在拍手！', n: { '飛過的航點': got } })); };
  jbLoop(G.el, dt => {
    if (over) return false; vy += (on ? 62 : -46) * dt; vy = Math.max(-30, Math.min(32, vy)); y += vy * dt; if (y > 92) { y = 92; vy = 0; } if (y < 12) { y = 12; vy = 0; } x += SP * dt; pl.style.bottom = y + '%'; pl.style.transform = `translate(-50%,50%) rotate(${45 - vy * .7}deg)`;
    for (const o of O) { const s = o.x - x; o.el.style.display = s > -10 && s < 110 ? '' : 'none'; o.el.style.left = s + '%'; o.el.style.bottom = o.y + '%'; if (!o.d && s < 24) { o.d = 1; const h = Math.abs(o.y - y); if (o.k === 'o') { if (h < RA) { got++; S.ok(); o.el.classList.add('ok'); jbQ(G.el, '.jbcount b').textContent = got; } else o.el.style.opacity = .3; } else if (h < 13) { bad++; S.no(); jbPop(G.el, '⚡ 好晃！', 30, 40); G.say('碰到雷雨雲了！要繞開，乘客才不會害怕'); } } }
    rw.style.left = RX - x + '%'; if (!land && RX - x < 100) { land = true; G.say('🛬 看到跑道了！放開，慢慢降低高度'); } if (RX - x < 18) { if (y < 26) return void fin(); again++; S.no(); G.say('太高了！不要硬降，往前飛再繞一圈（重飛）'); RX = x + 130; land = false; }
  });
  G.hint = () => { if (over) return null; const o = O.find(o => !o.d && o.k === 'o'), ty = () => { const q = O.find(o => !o.d && o.k === 'o'); return q ? q.y : 16; }, go = () => y + vy * .35 < ty() - 1; if (!o && G.bad && !again) return { hold: b, stop: () => over || again || y > 60 && RX - x < 16 }; return go() ? { hold: b, stop: () => over || !go() } : null; };
};
