/* 【jobs/games.js】工作好好玩：每一種小關卡怎麼玩（JBG.代號），各種職業都可以重複用 */
/* 每一關收到 G：el 畫面、ctl 下面的按鈕區、o 這一關的設定、hard 挑戰、tired 0～1 多累、tries 練過幾次
   玩完呼叫 G.end({ stars: 1～3, fail: 沒過關, msg: 一句話, n: { 做了什麼: 幾個 } })
   G.hint()：下一步要點哪裡，給自動測試用 */
const JBG = {};
const jbLoop = (el, fn) => { let last = performance.now(); const go = now => { if (!el.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (fn(dt) !== false) requestAnimationFrame(go); }; requestAnimationFrame(go); };
const jbWait = (el, ms, fn) => setTimeout(() => { if (el.isConnected) fn(); }, ms);
const jbQ = (el, s) => el.querySelector(s);
const jbPop = (el, txt, x = 50, y = 40, c = '') => { const p = document.createElement('span'); p.className = 'jbpop ' + c; p.textContent = txt; p.style.left = x + '%'; p.style.top = y + '%'; el.appendChild(p); setTimeout(() => p.remove(), 900); };
const jbStars = (v, a, b) => (v >= a ? 3 : v >= b ? 2 : 1);
const jbBtn = (attr, html, cls = '') => `<button class="btn ${cls}" ${attr}>${html}</button>`;

/* 英文：同一句的代號（文字 → jb_e_xxx），錄音檔就用這個名字 */
const jbEk = en => 'jb_e_' + en.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 48);
const jbEn = en => { jbSay[jbEk(en)] = en; speak(en, jbEk(en)); };

/* 認工具：聽英文，點對的東西（挑戰：只看英文） */
JBG.gear = G => {
  const it = shuffle(G.o.items.slice()), N = G.hard ? 6 : 5; let i = 0, bad = 0, busy = false, miss = false; const say = () => jbEn(it[i][2]);
  G.el.innerHTML = jbBg(JB[jbS.k].bg, { dawn: jbS.k === 'clean', night: jbMin(G.o.start) < 300 }) + `<div class="jbme">${jbManSvg(JB_WHO[jbS.k])}</div><button class="jbword" id="jbHr"></button><div class="jbbagl">🎒<span></span></div><div class="jbcount">🎒 <b>0</b> / ${N}</div>`;
  G.ctl.innerHTML = `<div class="jbgear">${shuffle(G.o.items.slice()).map(x => `<button data-g="${x[2]}"><b>${x[0]}</b><small></small></button>`).join('')}</div>`;
  const ask = () => { busy = false; miss = false; jbQ(G.el, '#jbHr').innerHTML = `<i>🔊</i><b>${esc(it[i][2])}</b>${G.hard ? '' : `<small>${it[i][1]}</small>`}`; say(); };
  jbQ(G.el, '#jbHr').onclick = say;
  G.ctl.querySelectorAll('[data-g]').forEach(b => (b.onclick = () => {
    if (busy || b.classList.contains('ok')) return; const x = G.o.items.find(z => z[2] === b.dataset.g);
    if (x !== it[i]) { bad++; miss = true; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); b.querySelector('small').textContent = x[2]; jbEn(x[2]); return G.say(`這是 ${x[2]}（${x[1]}）。再聽一次，找 ${it[i][2]}`); }
    busy = true; S.ok(); b.classList.add('ok'); b.querySelector('small').innerHTML = `${esc(x[2])}<br>${x[1]}`; G.word(x[2], x[1], x[0], !miss); jbQ(G.el, '.jbbagl span').textContent += x[0]; i++; jbQ(G.el, '.jbcount b').textContent = i; G.say(G.o.do);
    jbWait(G.el, 900, () => (i < N ? ask() : G.end({ stars: jbStars(-bad, 0, -2), msg: bad ? '東西都帶齊了，也多認識了幾個英文！' : '英文都聽懂了，東西也帶齊了！', n: { '用到的英文': N } })));
  }));
  ask();
  G.hint = () => (busy || i >= N ? null : { tap: (G.bad && !miss && [...G.ctl.querySelectorAll('[data-g]:not(.ok)')].find(b => b.dataset.g !== it[i][2])) || G.ctl.querySelector(`[data-g="${it[i][2]}"]`) });
};

/* 說英文：聽對方說一句，選一句回答 */
JBG.talk = G => {
  const L = G.o.lines; let i = 0, bad = 0, miss = false, busy = false; const kid = G.o.who === 'kid', P = kid ? { hs: 1, shirt: '#ffb3c7', hair: '#4a3426' } : JB_CUST[G.o.who];
  const scene = (f, en, zh) => { G.el.innerHTML = jbBg(JB[jbS.k].bg, { day: jbS.k !== 'nurse' }) + `<div class="jbtalk two${kid ? ' kid' : ''}">${jbManSvg(Object.assign({}, P, { face: f }))}${jbManSvg(JB_WHO[jbS.k])}</div><button class="jbline" id="jbHr"><i>🔊</i><b>${esc(en)}</b>${G.hard && !busy ? '' : `<small>${zh}</small>`}</button><div class="jbcount">💬 <b>${i + 1}</b> / ${L.length}</div>`; jbQ(G.el, '#jbHr').onclick = () => jbEn(L[i][0]); };
  const ask = () => {
    const [en, zh, ...op] = L[i]; busy = false; miss = false; scene(kid && i === 0 ? 'sad' : 'smile', en, zh); jbEn(en); const ix = shuffle(op.map((_, k) => k)).filter(k => G.hard || k < 2 || op.length < 3 || i > 0);
    G.ctl.innerHTML = `<div class="jbopts en">${ix.map(k => `<button data-t="${k}"><b>💬</b><span>${esc(op[k][0])}${G.hard ? '' : `<small>${op[k][1]}</small>`}</span></button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => {
      if (busy) return; const k = +b.dataset.t, o = op[k]; jbEn(o[0]);
      if (k) { bad++; miss = true; b.classList.add('bad'); G.say(`「${o[1]}」？哈哈，好像怪怪的，換一句試試`); return; }
      busy = true; b.classList.add('gd'); b.querySelector('span').innerHTML = `${esc(o[0])}<small>${o[1]}</small>`; G.word(o[0], o[1], '💬', !miss); confetti(['💬', '😊']); scene('happy', en, zh); G.say('說得真好！');
      jbWait(G.el, 1900, () => (++i < L.length ? (G.say(G.o.do), ask()) : G.end({ stars: jbStars(-bad, 0, -2), msg: '你用英文跟他聊天，他好開心！', n: { '說出口的英文': L.length } })));
    }));
  };
  ask();
  G.hint = () => { if (busy || i >= L.length) return null; const b = G.ctl.querySelector(`[data-t="${G.bad && !miss ? 1 : 0}"]`); return b ? { tap: b } : null; };
};

/* 滅火：按住火噴水，火會變大、會蔓延 */
JBG.hose = G => {
  const Y = G.o.y || {}; // y：換成別的東西，例如牙醫沖掉細菌 { svg 背景, W 位置, e 圖, cls, lab, msg… }
  const W = Y.W || [[27, 20], [50, 20], [73, 20], [27, 46], [50, 46], [73, 46], [50, 72]], N = G.hard ? 13 : 8, F = Array(W.length).fill(null); let made = 0, out = 0, hit = -1, big = 0, over = false, nx = .3, pt = null, wet = 0;
  G.el.classList.add('swp'); G.el.innerHTML = (Y.svg ? `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="none">${Y.svg}</svg>` : `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="none"><rect width="360" height="240" fill="#36406b"/><rect y="212" width="360" height="28" fill="#59636b"/><rect x="58" y="14" width="244" height="200" fill="#d9a58c" stroke="#8d5a44" stroke-width="4"/><rect x="50" y="6" width="260" height="12" rx="3" fill="#8d5a44"/></svg>`) + `${W.map(([x, y], i) => `<div class="jbwin${Y.cls ? ' ' + Y.cls : i === 6 ? ' door' : ''}" data-w="${i}" style="left:${x}%;top:${y}%"><b>${Y.e || '🔥'}</b></div>`).join('')}<svg class="jbjet" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="" fill="none" stroke="#b3e5fc" stroke-width="3.4" stroke-linecap="round" opacity=".95"/></svg><div class="jbfm">${jbManSvg(Object.assign({}, JB_WHO[Y.svg ? jbS.k : 'fire'], { face: G.tired > .4 ? 'tired' : 'smile' }))}</div><div class="jbcount">${Y.e || '🔥'} ${Y.lab || '滅掉'} <b>0</b> / ${N}</div>`;
  G.ctl.innerHTML = `<p class="jbnote">👆 ${Y.note || '按住火不放，噴到火熄掉。大火要噴比較久！'}</p>`;
  const win = i => G.el.querySelector(`[data-w="${i}"]`), jet = jbQ(G.el, '.jbjet path');
  const paint = i => { const w = win(i), f = F[i]; w.classList.toggle('on', !!f); if (f) w.querySelector('b').style.transform = `translate(-50%,-50%) scale(${(.55 + f.v * .75).toFixed(2)})`; };
  const mv = e => { const r = G.el.getBoundingClientRect(); pt = [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; hit = W.findIndex(([x, y]) => Math.abs(pt[0] - x) < 11.5 && Math.abs(pt[1] - y) < 14); jet.setAttribute('d', `M93 82 Q${(93 + pt[0]) / 2} ${Math.min(82, pt[1]) - 14} ${pt[0]} ${pt[1]}`); };
  const up = () => { pt = null; hit = -1; jet.setAttribute('d', ''); };
  G.el.onpointerdown = e => { e.preventDefault(); try { G.el.setPointerCapture(e.pointerId); } catch (x) {} mv(e); }; G.el.onpointermove = e => { if (pt) mv(e); }; G.el.onpointerup = up; G.el.onpointercancel = up;
  jbLoop(G.el, dt => {
    if (over) return false; nx -= dt; wet += dt;
    if (made < N && nx <= 0 && F.filter(Boolean).length < (G.hard ? 5 : 3)) { const fr = F.map((f, i) => (f ? -1 : i)).filter(i => i >= 0), i = fr[rnd(0, fr.length - 1)]; F[i] = { v: .35 }; made++; paint(i); nx = (G.hard ? .9 : 1.6) + Math.random(); }
    F.forEach((f, i) => { if (!f) return; if (i === hit) { f.v -= dt * (G.hard ? .75 : .95) * (1 - G.tired * .35); if (wet > .16) { wet = 0; beep([[180 + Math.random() * 120, .05]]); } } else f.v = Math.min(1.15, f.v + dt * (G.hard ? .1 : .055)); if (f.v >= 1.1 && !f.b) { f.b = 1; big++; jbPop(G.el, Y.big || '火變大了！快！', W[i][0], W[i][1]); } if (f.v <= 0) { F[i] = null; out++; S.ok(); jbPop(G.el, Y.out || '💨 熄了！', W[i][0], W[i][1], 'ok'); jbQ(G.el, '.jbcount b').textContent = out; } paint(i); });
    if (out >= N) { over = true; up(); S.win(); jbWait(G.el, 800, () => G.end({ stars: jbStars(-big, -1, -4), msg: Y.win || (big > 1 ? '火好大，可是你沒有放棄，全部滅掉了！' : '動作好快，火全部滅掉了！'), n: { [Y.n || '滅掉的火']: N } })); }
  });
  G.hint = () => { if (over) return null; let i = -1, m = 0; F.forEach((f, k) => { if (f && f.v > m) { m = f.v; i = k; } }); return i < 0 ? null : { hold: win(i), stop: () => !F[i] || over }; };
};

/* 按住倒材料 */
JBG.hold = G => {
  const it = G.o.items, band = (G.hard ? .05 : .11) + G.tries * .03; let i = 0, v = 0, on = false, again = 0, good = 0, busy = false;
  const draw = () => {
    const [k, zh, en, n, u, c] = it[i], lo = (1 - band) * 66, hi = (1 + band) * 66;
    G.el.innerHTML = jbBg(G.o.bg || 'bakery') + `<div class="jbpour"><div class="jbbag" style="--c:${c}">${it[i][6] || { flour: '🌾', water: '💧', sugar: '🍬' }[k] || '📦'}<b>${zh}</b><small>${en}</small></div><i class="jbstream" style="--c:${c}"></i><div class="jbbowl${G.o.box ? ' box' : ''}"><i style="background:${c}"></i>${G.o.box ? `<u>${it[i][7].repeat(4)}</u>` : ''}</div><div class="jbscale"><b id="jbNum">0</b> ${u}</div></div><div class="jbgauge"><i id="jbFill"></i>${G.hard ? `<u style="bottom:66%"></u>` : `<em style="bottom:${lo}%;height:${hi - lo}%"></em>`}</div><div class="jbgoal">🎯 ${zh} ${n} ${u}</div>`;
    G.ctl.innerHTML = jbBtn('id="jbHold"', G.o.btn || '👇 Hold to pour <span class="zb">按住倒</span>', 'jbbig'); v = 0; on = false; busy = false;
    const b = jbQ(G.ctl, '#jbHold'), dn = e => { e.preventDefault(); if (!busy) { on = true; G.el.classList.add('pouring'); } }, up = () => { if (!on) return; on = false; G.el.classList.remove('pouring'); check(); };
    b.onpointerdown = e => { try { b.setPointerCapture(e.pointerId); } catch (x) {} dn(e); }; b.onpointerup = up; b.onpointercancel = up; b.oncontextmenu = e => e.preventDefault();
    b.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) dn(e); }; b.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') up(); };
  };
  const check = () => {
    if (v < .03) return; const n = it[i][3];
    if (v > 1 + band) { busy = true; again++; S.no(); G.say(G.o.much || '倒太多了！挖出來，再試一次'); jbWait(G.el, 1100, draw); }
    else if (v >= 1 - band) { busy = true; good++; S.ok(); jbPop(G.el, '剛剛好！', 50, 30, 'ok'); jbWait(G.el, 900, () => { if (++i < it.length) draw(); else G.end({ stars: again > 2 ? 1 : again ? 2 : 3, msg: again ? '多倒了幾次，手就越來越準了！' : '每一樣都量得好準！' }); }); }
    else G.say(`還差一點點，再加一些（要 ${n}）`);
  };
  draw();
  jbLoop(G.el, dt => { if (i >= it.length) return false; if (on) { v = Math.min(1.5, v + dt * (G.hard ? .5 : .36)); } const f = jbQ(G.el, '#jbFill'); if (f) { f.style.height = v * 66 + '%'; jbQ(G.el, '#jbNum').textContent = Math.round(v * it[i][3]); jbQ(G.el, '.jbbowl i').style.height = Math.min(92, v * 62) + '%'; } });
  G.hint = () => (busy ? null : { hold: jbQ(G.ctl, '#jbHold'), stop: () => v >= 1 - band * .4 });
};

/* 看準時間按：揉麵團 */
JBG.knead = G => {
  const Y = Object.assign({ bg: 'bakery', push: '👐 Push! <span class="zb">壓下去！</span>', ok: ['好！', '讚！', '有彈性了！'], win: '麵團又光滑又有彈性！', lose: '手好痠，麵團還黏黏的。師傅說：「我以前也是這樣，多練就會了。」', n: '揉麵團（下）', e: '👐' }, G.o.y); // 看準時間按：y 可以換成切菜、訓練大象……
  const N = G.o.hits, max = G.o.miss ? G.o.miss + (G.hard ? 0 : 1) : 0; let w = Math.min(.5, (G.hard ? .17 : .26) + G.tries * .07), sp = (G.hard ? .95 : .62) * (1 + G.tired * .5), x = 0, dir = 1, z = .4, hit = 0, miss = 0, over = false;
  G.el.innerHTML = jbBg(Y.bg, { night: Y.bg === 'bakery' }) + `<div class="jbworker">${jbManSvg(Object.assign({}, JB_WHO[jbS.k], { face: G.tired > .4 ? 'tired' : 'smile' }))}</div><div class="jbdough">${Y.art ? `<b class="jbart">${Y.art}</b>` : ''}<svg${Y.art ? ' hidden' : ''} viewBox="0 0 120 70"><ellipse cx="60" cy="62" rx="54" ry="7" fill="#000" opacity=".15"/><path id="jbDo" d="M8 58 Q4 24 34 20 Q60 6 86 20 Q116 26 112 58 Q60 70 8 58Z" fill="#fff0cf" stroke="#dcbf8a" stroke-width="3"/><path d="M40 34 q6 5 12 0 M66 30 q7 6 14 1" stroke="#dcbf8a" stroke-width="3" fill="none" stroke-linecap="round"/></svg></div><div class="jbbar"><em></em><i></i></div><div class="jbcount">${Y.e} <b>0</b> / ${N}${max ? ` <span>❤️ <b>${max}</b></span>` : ''}</div>`;
  G.ctl.innerHTML = jbBtn('id="jbHit"', Y.push, 'jbbig');
  const em = jbQ(G.el, '.jbbar em'), ar = jbQ(G.el, '.jbbar i'), put = () => { em.style.left = z * 100 + '%'; em.style.width = w * 100 + '%'; }; put();
  jbQ(G.ctl, '#jbHit').onpointerdown = e => {
    e.preventDefault(); if (over) return; const d = jbQ(G.el, '.jbdough'); d.classList.remove('sq'); void d.offsetWidth; d.classList.add('sq');
    if (x >= z - .012 && x <= z + w + .012) { hit++; S.ok(); jbPop(G.el, Y.ok[hit % 3], 52, 38, 'ok'); z = .05 + Math.random() * (.9 - w); put(); }
    else { miss++; S.no(); jbPop(G.el, '再看準一點', 52, 38); }
    const c = G.el.querySelectorAll('.jbcount b'); c[0].textContent = hit; if (max) c[1].textContent = Math.max(0, max - miss);
    if (hit >= N) { over = true; jbWait(G.el, 700, () => G.end({ stars: jbStars(-miss, -1, -4), msg: Y.win, n: { [Y.n]: hit + miss } })); }
    else if (max && miss >= max) { over = true; jbWait(G.el, 600, () => G.end({ fail: 1, msg: Y.lose })); }
  };
  jbLoop(G.el, dt => { if (over) return false; x += dir * sp * dt; if (x > 1) { x = 1; dir = -1; } if (x < 0) { x = 0; dir = 1; } ar.style.left = x * 100 + '%'; });
  G.hint = () => (!over && x > z + w * .25 && x < z + w * .75 ? { tap: jbQ(G.ctl, '#jbHit') } : null);
};

/* 顧烤箱 */
JBG.oven = G => {
  const slots = G.hard ? 4 : 3, total = G.hard ? 9 : 6, lo = G.hard ? .84 : .78, hi = G.hard ? 1.14 : 1.24, KS = Object.keys(JB_BREAD); let made = 0, good = 0, burnt = 0, out = 0; const L = [];
  G.el.innerHTML = jbBg('bakery', { night: 1 }) + `<div class="jboven">${Array.from({ length: slots }, (_, i) => `<button class="jbslot" data-o="${i}" aria-label="Oven ${i + 1}"><span></span></button>`).join('')}</div><div class="jbtray"></div><div class="jbcount">🥐 <b>0</b> / ${total}</div>`;
  G.ctl.innerHTML = `<div class="jbkey">${[['生', .25], ['快好了', .62], ['金黃色！', 1], ['焦了', 1.6]].map(([t, v]) => `<span>${jbBreadSvg('bolo', jbBakeCol(v), v > 1.4 ? '#2b1c16' : '#b56f28')}${t}</span>`).join('')}</div>`;
  const fill = i => { if (made >= total) { L[i] = null; paint(i); return; } made++; L[i] = { k: KS[made % KS.length], t: 0, v: (G.hard ? .17 : .115) * (.8 + Math.random() * .5) * (1 + G.tired * .4) }; };
  const paint = i => { const b = L[i], s = G.el.querySelector(`[data-o="${i}"] span`); if (!s) return; if (!b) { s.innerHTML = ''; return; } const q = b.t > hi + .12, key = Math.round(b.t * 24) + (b.t >= lo && b.t <= hi ? 'g' : ''); if (b.p === key) return; b.p = key; s.innerHTML = jbBreadSvg(b.k, jbBakeCol(b.t), b.t > 1.4 ? '#2b1c16' : '#b56f28') + (q ? '<u>💨</u>' : b.t >= lo && b.t <= hi ? '<u class="g">✨</u>' : ''); };
  for (let i = 0; i < slots; i++) jbWait(G.el, i * 700, () => fill(i));
  G.el.querySelectorAll('.jbslot').forEach(b => (b.onpointerdown = e => {
    e.preventDefault(); const i = +b.dataset.o, x = L[i]; if (!x) return; const px = 14 + i * (72 / (slots - 1));
    if (x.t < lo) { S.no(); jbPop(G.el, '還沒熟', px, 42); return; }
    const ok = x.t <= hi; out++; if (ok) { good++; S.ok(); jbPop(G.el, '好香！', px, 42, 'ok'); } else { burnt++; S.no(); jbPop(G.el, '焦了…', px, 42); }
    jbQ(G.el, '.jbtray').innerHTML += `<span>${jbBreadSvg(x.k, jbBakeCol(x.t), ok ? '#b56f28' : '#2b1c16')}</span>`; jbQ(G.el, '.jbcount b').textContent = out; L[i] = null; paint(i);
    if (out >= total) return jbWait(G.el, 800, () => G.end({ stars: jbStars(good / total, .85, .5), msg: burnt ? `烤好 ${good} 個，烤焦 ${burnt} 個。要一直盯著看，真的不簡單！` : '全部都是漂亮的金黃色！', n: { '烤好的麵包': good } }));
    jbWait(G.el, 600, () => fill(i));
  }));
  jbLoop(G.el, dt => { L.forEach((b, i) => { if (b) { b.t += b.v * dt; paint(i); } }); });
  G.hint = () => { const i = L.findIndex(b => b && b.t >= lo + .04); return i < 0 ? null : { tap: G.el.querySelector(`[data-o="${i}"]`) }; };
};

/* 幫客人裝麵包（挑戰：要記住，還要算錢找錢） */
JBG.orders = G => {
  const KS = Object.keys(JB_BREAD), N = G.o.n + (G.hard ? 1 : 0); let c = 0, want, bag, wrong = 0, sold = 0, ask = null, hideT;
  const total = () => KS.reduce((t, k) => t + (want[k] || 0) * JB_BREAD[k][2], 0);
  const start = () => {
    want = {}; bag = {}; ask = null; const kinds = shuffle(KS.slice()).slice(0, G.hard ? 2 + (c % 2) : 1 + (c > 0 ? 1 : 0)); kinds.forEach(k => (want[k] = rnd(1, G.hard ? 3 : 2)));
    const P = Object.assign({}, JB_CUST[c % JB_CUST.length], c === 2 ? { face: 'angry' } : {});
    G.el.innerHTML = jbBg('bakery') + `<div class="jbcust">${jbManSvg(P)}</div><div class="jbbub"><button class="jbwant" aria-label="Look again"></button></div><div class="jbpaper">🛍️<span></span></div><div class="jbcount">🙂 <b>${c + 1}</b> / ${N}</div>`;
    bub(true); if (G.hard) hideT = setTimeout(() => { if (G.el.isConnected && !ask) bub(false); }, 4200);
    jbQ(G.el, '.jbwant').onclick = () => { if (ask) return; bub(true); clearTimeout(hideT); if (G.hard) hideT = setTimeout(() => { if (G.el.isConnected && !ask) bub(false); }, 2500); };
    ctl();
    if (c === 2) G.say('這位客人在趕時間，有點不耐煩。你還是要好好招呼他');
  };
  let seq = 0; const talk = () => { const L = KS.filter(k => want[k]).map(k => jbOrderEn(k, want[k])), me = ++seq; L.forEach((x, j) => jbWait(G.el, j * 2000, () => { if (me === seq && ask == null) jbEn(x); })); };
  const bub = (on, quiet) => { const w = jbQ(G.el, '.jbwant'); if (!w) return; w.innerHTML = on ? KS.filter(k => want[k]).map(k => `<span class="o">${G.hard ? '' : jbBreadSvg(k)}<b>${esc(jbOrderEn(k, want[k]))}</b>${G.hard ? '' : `<small>×${want[k]}</small>`}</span>`).join('') : '<span class="q">🔊<small>點我再聽一次</small></span>'; if (on && !quiet) talk(); };
  const paper = () => { jbQ(G.el, '.jbpaper span').innerHTML = KS.flatMap(k => Array(bag[k] || 0).fill(k)).map(k => jbBreadSvg(k)).join(''); };
  const ctl = () => {
    G.ctl.innerHTML = `<div class="jbshelf">${KS.map(k => `<button data-b="${k}">${jbBreadSvg(k)}<b>${JB_BREAD[k][0]}</b><small>${JB_BREAD[k][1]}${G.hard ? '<br>' + JB_BREAD[k][2] + ' 元' : ''}</small></button>`).join('')}</div><div class="row jbmid">${jbBtn('id="jbClr"', '↩️ 重裝', 'ghost small')}${jbBtn('id="jbOk"', '✅ Here you are! <span class="zb">裝好了，給你！</span>', 'green')}</div>`;
    G.ctl.querySelectorAll('[data-b]').forEach(b => (b.onclick = () => { const k = b.dataset.b; if (KS.reduce((t, x) => t + (bag[x] || 0), 0) >= 12) return; S.tap(); bag[k] = (bag[k] || 0) + 1; paper(); }));
    jbQ(G.ctl, '#jbClr').onclick = () => { S.tap(); bag = {}; paper(); };
    jbQ(G.ctl, '#jbOk').onclick = () => {
      if (!KS.every(k => (bag[k] || 0) === (want[k] || 0))) { wrong++; S.no(); bub(true); G.say('客人說：「好像不太對喔。」再看一次他要什麼'); return; }
      if (G.hard) return pay(); done();
    };
  };
  const pay = () => { // 找錢
    const t = total(), give = [100, 200, 500, 1000].find(x => x >= t), a = give - t, op = shuffle([...new Set([a, a + 10, Math.abs(a - 5) === a ? a + 5 : Math.abs(a - 5), a + 100])].slice(0, 3)); if (!op.includes(a)) op[0] = a; ask = a; clearTimeout(hideT); bub(true, true);
    G.say(`一共 ${t} 元，客人給你 ${give} 元，要找多少？`); G.ctl.innerHTML = `<div class="row jbmid">${op.map(x => jbBtn(`data-m="${x}"`, `💰 ${x} 元`, 'ghost')).join('')}</div>`;
    G.ctl.querySelectorAll('[data-m]').forEach(b => (b.onclick = () => { if (+b.dataset.m === a) done(); else { wrong++; S.no(); b.disabled = true; } }));
  };
  const done = () => { const ang = c === 2; sold += KS.reduce((t, k) => t + (want[k] || 0), 0); c++; S.win(); ask = -1; jbEn(ang ? 'Thank you for your help!' : 'Thank you! It smells great!'); KS.forEach(k => { if (want[k]) G.word(JB_BREAD[k][1], JB_BREAD[k][0], '🥐'); }); clearTimeout(hideT); G.ctl.innerHTML = ''; jbQ(G.el, '.jbcust').innerHTML = jbManSvg(Object.assign({}, JB_CUST[(c - 1) % JB_CUST.length], { face: 'happy' })); jbQ(G.el, '.jbbub').innerHTML = `<div class="jbwant"><b>${ang ? 'Thank you for your help!<small>謝謝你這麼有耐心！</small>' : 'Thank you! It smells great!<small>謝謝！好香喔！</small>'}</b></div>`; jbWait(G.el, 1900, () => (c < N ? start() : G.end({ stars: jbStars(-wrong, -1, -3), msg: '每位客人都帶著麵包，開心地去上班、上學了！', n: { '服務的客人': N, '賣出的麵包': sold } }))); };
  start();
  G.hint = () => { if (ask != null) { const b = G.ctl.querySelector(`[data-m="${ask}"]`); return b ? { tap: b } : null; } const k = KS.find(x => (bag[x] || 0) < (want[x] || 0)); const b = k ? G.ctl.querySelector(`[data-b="${k}"]`) : jbQ(G.ctl, '#jbOk'); return b ? { tap: b } : null; };
};

/* 遇到問題，你會怎麼做 */
JBG.choice = G => {
  let first = 0, end = false; const bg = JB[jbS.k].bg, op = G.o.opts;
  const scene = face => { const me = JB_WHO[G.o.who === 'angry' ? 'nurse' : G.o.who]; G.el.innerHTML = jbBg(bg, { night: bg === 'office' }) + `<div class="jbtalk">${G.o.who === 'angry' ? jbManSvg(Object.assign({}, JB_WHO.angry, face === 'happy' ? { face: 'smile' } : {})) : `<b class="jbprop">${G.o.prop ? `<i>${G.o.prop}</i>` : { baker: jbBreadSvg('bolo', jbBakeCol(1.75), '#2b1c16').replace('<svg', '<svg class="s"').repeat(3), clean: '<i>🛍️</i>', game: '<i>🐞</i>' }[G.o.who] || '<i>❗</i>'}</b>`}${jbManSvg(Object.assign({}, me, { face }))}</div>`; };
  scene('sad');
  const list = () => {
    G.ctl.innerHTML = `<div class="jbopts">${op.map((o, i) => `<button data-c="${i}"${o.used ? ' class="used"' : ''}><b>${o[0]}</b><span>${o[1]}</span></button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-c]').forEach(b => (b.onclick = () => {
      const i = +b.dataset.c, o = op[i], ok = o[2] === 3; if (!first) first = o[2]; ok ? S.ok() : S.no(); scene(ok ? 'happy' : 'sad');
      G.ctl.innerHTML = `<div class="jbres ${ok ? 'ok' : ''}"><p>${o[0]} ${o[3]}</p>${ok ? jbBtn('id="jbGo"', '👍 OK <span class="zb">好，繼續</span>', 'green') : jbBtn('id="jbBack"', '🤔 Try another way <span class="zb">換一個做法</span>', '')}</div>`;
      const g = jbQ(G.ctl, '#jbGo'), k = jbQ(G.ctl, '#jbBack'); if (g) g.onclick = () => { if (!end) { end = true; G.end({ stars: first === 3 ? 3 : 2, msg: first === 3 ? '你冷靜想辦法，事情就解決了！' : '試了不同的做法，也找到好辦法了！', n: { '解決的問題': 1 } }); } }; if (k) k.onclick = () => { S.tap(); list(); };
    }));
  };
  list();
  G.hint = () => { const g = jbQ(G.ctl, '#jbGo') || jbQ(G.ctl, '#jbBack') || G.ctl.querySelector(`[data-c="${G.bad && !first ? op.findIndex(o => o[2] < 3) : op.findIndex(o => o[2] === 3)}"]`); return g ? { tap: g } : null; };
};

/* 考試：60 分及格 */
JBG.quiz = G => {
  const Q = G.hard ? G.o.qs : G.o.qs.slice(), pts = 100 / Q.length; let i = 0, ok = 0, lock = false; const wrong = [];
  const show = () => {
    const q = Q[i], ix = shuffle(q[1].map((_, j) => j)); lock = false;
    G.el.classList.add('paper'); G.el.innerHTML = `<div class="jbexam"><div class="jbexh"><b>📝 ${esc(G.o.t)}</b><span>${i + 1} / ${Q.length}</span></div><p>${q[0]}</p><div class="jbexs">${Q.map((_, j) => `<i class="${j < i ? (wrong.includes(j) ? 'no' : 'ok') : ''}"></i>`).join('')}</div><small class="jbwhy"></small></div>`;
    G.ctl.innerHTML = `<div class="jbopts q">${ix.map(j => `<button data-a="${j}"><span>${q[1][j]}</span></button>`).join('')}</div>`;
    G.ctl.querySelectorAll('[data-a]').forEach(b => (b.onclick = () => {
      if (lock) return; lock = true; const good = +b.dataset.a === q[2]; if (good) { ok++; S.ok(); } else { wrong.push(i); S.no(); b.classList.add('bad'); } G.ctl.querySelector(`[data-a="${q[2]}"]`).classList.add('gd');
      jbQ(G.el, '.jbwhy').textContent = (good ? '✅ ' : '💡 ') + q[3]; const nx = document.createElement('div'); nx.className = 'row jbmid'; nx.innerHTML = jbBtn('id="jbNx"', '➡️ Next <span class="zb">下一題</span>', 'green'); G.ctl.appendChild(nx); nx.querySelector('button').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      jbQ(nx, '#jbNx').onclick = () => { S.tap(); if (++i < Q.length) return show(); const sc = Math.round(ok * pts); G.end(sc >= 60 ? { stars: jbStars(sc, 100, 80), msg: `你考了 ${sc} 分，及格了！` } : { fail: 1, msg: `這次考了 ${sc} 分，還差一點點。沒有考上的人，會回去念書，下次再考一次。` }); };
    }));
  };
  show();
  G.hint = () => { const n = jbQ(G.ctl, '#jbNx'); if (n) return { tap: n }; const b = G.ctl.querySelector(`[data-a="${G.bad ? (Q[i][2] + 1) % 3 : Q[i][2]}"]`); return b ? { tap: b } : null; };
};

/* 扛沙包跑 60 公尺 */
JBG.run = G => {
  const step = (G.hard ? 2.2 : 3) * (1 + G.tries * .15), limit = G.hard ? 16 : 30, st = G.o.stair; let d = 0, t = 0, side = '', go = false, over = false, trip = 0, stop = 0;
  G.el.innerHTML = (st ? jbBg('stairs') : jbBg('street') + `<div class="jbtrack"><span class="s">起點</span><span class="e">🚩</span></div>`) + `<div class="jbrunner${st ? ' st' : ''}">${jbManSvg(st ? Object.assign({}, JB_WHO[G.o.who || 'fire'], { face: G.tired > .3 ? 'tired' : 'smile' }) : Object.assign({}, JB_WHO[jbS.k], { fit: '', shirt: '#ff8f3a' }))}<b>${st && G.o.who ? '🧰' : st || jbS.k === 'clean' ? '🎒' : ''}</b></div><div class="jbcount">⏱️ <b>0.0</b> 秒 <span>還有 <b>${st ? 10 : 60}</b> ${st ? '層樓' : '公尺'}</span></div>`;
  G.ctl.innerHTML = `<div class="jbfeet"><button data-f="L">🦶<b>左</b><small>Left</small></button><button data-f="R">🦶<b>右</b><small>Right</small></button></div>`;
  const r = jbQ(G.el, '.jbrunner'), c = G.el.querySelectorAll('.jbcount b');
  const tap = f => {
    if (over || stop > 0) return; go = true;
    if (f === side) { trip++; stop = .5; S.no(); jbPop(G.el, '要左右輪流喔', 50, 34); return; }
    side = f; d = Math.min(60, d + step); beep([[f === 'L' ? 300 : 360, .05]]); r.classList.toggle('up', f === 'L'); if (st) { r.style.left = 12 + d / 60 * 68 + '%'; r.style.bottom = 6 + d / 60 * 56 + '%'; c[1].textContent = Math.ceil((60 - d) / 6); } else { r.classList.toggle('back', d > 30); r.style.left = 8 + (d <= 30 ? d / 30 : 2 - d / 30) * 74 + '%'; c[1].textContent = Math.ceil(60 - d); }
    G.ctl.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('nx', b.dataset.f !== f));
    if (d >= 60) { over = true; const s = t.toFixed(1); jbWait(G.el, 600, () => (st ? G.end({ stars: jbStars(-t, -limit * .7, -limit * 1.1), msg: G.o.win || '爬上 10 樓了！真的救護和救災，揹著 20 幾公斤也要爬', n: { '爬的樓層': 10 } }) : t <= limit ? G.end({ stars: jbStars(-t, -limit * .6, -limit * .8), msg: `${s} 秒跑完！平常有練習，果然不一樣！` }) : G.end({ fail: 1, msg: `跑了 ${s} 秒，要在 ${limit} 秒以內才過關。回去練體力，腳步就會變大！` }))); }
  };
  G.ctl.querySelectorAll('[data-f]').forEach(b => (b.onpointerdown = e => { e.preventDefault(); tap(b.dataset.f); })); G.ctl.querySelector('[data-f=L]').classList.add('nx');
  jbLoop(G.el, dt => { if (over) return false; if (go) { t += dt; c[0].textContent = t.toFixed(1); } if (stop > 0) stop -= dt; });
  G.hint = () => (over || stop > 0 ? null : { tap: G.ctl.querySelector(`[data-f=${side === 'L' ? 'R' : 'L'}]`) });
};

/* 垃圾分類 */
JBG.sort = G => {
  const TR = G.o.L || JB_TRASH, BN = G.o.bins || JB_BIN, own = !!G.o.L; // L、bins：換成別的東西和桶子（格式和 JB_TRASH、JB_BIN 一樣）
  const N = G.o.n + (G.hard && !G.o.slow ? 4 : 0), T = G.o.slow ? 99 : (G.hard ? 4.5 : 9) * (1 - G.tired * .3), pool = shuffle(TR.filter(x => G.hard || !x[5])); while (pool.length < N) pool.push(...shuffle(TR.filter(x => !x[5]))); // 簡單模式不出難的
  let i = 0, t = 0, ok = 0, busy = false; const oneEach = Object.keys(BN).map(b => pool.find(x => x[3] === b)); const list = shuffle(oneEach.concat(pool.filter(x => !oneEach.includes(x))).slice(0, N));
  G.el.innerHTML = jbBg(G.o.bg || 'street', { dawn: !G.o.slow }) + `<div class="jbtruck${G.o.slow ? ' off' : ''}"${own ? ' hidden' : ''}><svg viewBox="0 0 170 110"><rect x="4" y="14" width="112" height="70" rx="8" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/><path d="M116 34 H146 L162 58 V84 H116Z" fill="#fff176" stroke="#f9a825" stroke-width="3"/><path d="M122 40 H143 L153 57 H122Z" fill="#b3e5fc"/><text x="60" y="54" text-anchor="middle" font-size="22">♻️ 🌱</text><rect x="18" y="6" width="16" height="9" rx="3" fill="#ff7043"/><circle cx="36" cy="88" r="13" fill="#37474f"/><circle cx="36" cy="88" r="5" fill="#cfd8dc"/><circle cx="134" cy="88" r="13" fill="#37474f"/><circle cx="134" cy="88" r="5" fill="#cfd8dc"/></svg></div><div class="jbitem"></div><div class="jbcount">${G.o.e || '🗑️'} <b>1</b> / ${N}</div>`;
  G.ctl.innerHTML = `<div class="jbbins n${Object.keys(BN).length}">${Object.entries(BN).map(([k, B]) => `<button data-bin="${k}" style="--c:${B[3]}"><b>${B[0]}</b><span>${B[1]}</span><small>${B[2]}</small></button>`).join('')}</div>`;
  const box = jbQ(G.el, '.jbitem');
  const next = () => { if (i >= N) return G.end({ stars: jbStars(ok / N, .85, .6), msg: ok === N ? '全部分對了，超厲害！' : `分對 ${ok} 個！分錯的，你也知道為什麼了`, n: { [G.o.lab || '分好的垃圾']: ok } }); t = 0; busy = false; const x = list[i]; box.innerHTML = `<i>${x[0]}</i><b>${esc(x[2])}</b>${G.hard ? '' : `<small>${x[1]}</small>`}`; if (!(G.o.music && i === 0)) jbEn(x[2]); box.className = 'jbitem in'; jbQ(G.el, '.jbcount b').textContent = i + 1; };
  const put = b => { if (busy) return; busy = true; const x = list[i], good = b === x[3], B = BN[x[3]]; if (good) { ok++; S.ok(); G.word(x[2], x[1], x[0]); } else S.no(); box.className = 'jbitem ' + (good ? 'yes' : 'nope'); G.say(`${good ? '✅' : '💡 是' + B[0] + B[1] + '。'}${x[4]}`, !good); i++; jbWait(G.el, good ? 750 : 2100, next); };
  G.ctl.querySelectorAll('[data-bin]').forEach(b => (b.onclick = () => put(b.dataset.bin)));
  if (G.o.music) { const E = 659, D = 622, B4 = 494, D5 = 587, C5 = 523, A4 = 440; beep([[E, .22], [D, .22], [E, .22], [D, .22], [E, .22], [B4, .22], [D5, .22], [C5, .22], [A4, .5]]); } // 〈給愛麗絲〉：貝多芬，公版
  next();
  jbLoop(G.el, dt => { if (busy || i >= N) return; t += dt; box.style.left = 26 + Math.min(1, t / T) * (G.o.slow ? 0 : 48) + '%'; if (t > T) { busy = true; S.no(); G.say(G.o.late || '來不及了，車子要開到下一站！這個先帶回去再分'); i++; jbWait(G.el, 1300, next); } });
  G.hint = () => (busy || i >= N ? null : { tap: G.ctl.querySelector(`[data-bin="${list[i][3]}"]`) });
};

/* 用手指掃：掃馬路（會熱、要喝水）、清水溝（水會漲） */
JBG.sweep = G => {
  const dr = G.o.theme === 'drain', N = (dr ? 16 : 18) + (G.hard ? 10 : 0), KINDS = G.o.kinds || (dr ? ['🍂', '🍃', '🍁', '🌿'] : ['🍂', '🍃', '🧃', '📄', '🥤', '🍁']); let left = N, bar = 0, rest = 0, cool = 0, wind = 0, over = false;
  G.el.classList.add('swp'); G.el.innerHTML = jbBg(dr ? 'rain' : G.o.bg || 'street', { dawn: !dr }) + (dr ? '<div class="jbrain"></div><div class="jbwater"></div><div class="jbdrain"></div>' : '<div class="jbsun"></div>') + `<div class="jblit"></div><div class="jbbroom">🧹</div><div class="jbheat"><b>${dr ? '🌊' : '🌡️'}</b><span><i></i></span></div><div class="jbcount">${dr ? '🍂' : '🧹'} 還有 <b>${N}</b></div>`;
  G.ctl.innerHTML = dr ? '<p class="jbnote">👆 手指在畫面上滑來滑去，把落葉撥開</p>' : jbBtn('id="jbDrink"', '💧 Drink water <span class="zb">喝水、擦汗</span>', 'blue jbbig');
  const lit = jbQ(G.el, '.jblit'), cnt = jbQ(G.el, '.jbcount b'), hb = jbQ(G.el, '.jbheat i'), br = jbQ(G.el, '.jbbroom'), sun = jbQ(G.el, '.jbsun'), wt = jbQ(G.el, '.jbwater');
  const add = () => { const s = document.createElement('i'); s.className = 'lt'; s.textContent = KINDS[rnd(0, KINDS.length - 1)]; const a = Math.random() * 6.28, q = Math.sqrt(Math.random()); s.style.left = (dr ? 50 + Math.cos(a) * q * 24 : 5 + Math.random() * 88) + '%'; s.style.top = (dr ? 77 + Math.sin(a) * q * 15 : 64 + Math.random() * 28) + '%'; s.dataset.hp = dr || G.hard ? 2 : 1; lit.appendChild(s); };
  for (let k = 0; k < N; k++) add();
  const at = e => { const r = G.el.getBoundingClientRect(); return [(e.clientX - r.left), (e.clientY - r.top), r]; }; let px = null;
  const mv = e => {
    if (over || rest > 0) return; const [x, y, r] = at(e); br.style.left = x + 'px'; br.style.top = y + 'px'; br.style.opacity = 1; if (px == null) { px = [x, y]; return; } const dx = x - px[0]; if (Math.hypot(dx, y - px[1]) < 4) return; px = [x, y]; const R = Math.max(26, r.width * .075);
    lit.querySelectorAll('.lt:not(.go)').forEach(s => { const sx = s.offsetLeft, sy = s.offsetTop; if (Math.hypot(sx - x, sy - y) > R) return; if (s._t && Date.now() - s._t < 160) return; s._t = Date.now(); if (--s.dataset.hp > 0) { s.style.left = Math.max(3, Math.min(95, (sx + (dx >= 0 ? 22 : -22)) / r.width * 100)) + '%'; return; } s.classList.add('go'); s.style.setProperty('--dx', (dx >= 0 ? 90 : -90) + 'px'); left--; beep([[500 + Math.random() * 200, .04]]); cnt.textContent = left; setTimeout(() => s.remove(), 420); if (left <= 0) fin(); });
  };
  G.el.onpointerdown = e => { px = null; mv(e); try { G.el.setPointerCapture(e.pointerId); } catch (x) {} }; G.el.onpointermove = e => { if (e.pointerType === 'mouse' || e.pressure > 0 || e.buttons) mv(e); };
  const fin = () => { over = true; S.win(); jbWait(G.el, 700, () => G.end(dr ? { stars: bar < .6 ? 3 : bar < .95 ? 2 : 1, msg: bar < .95 ? '水嘩啦啦流下去，馬路沒有淹水！' : '水淹起來了一點，可是你沒有放棄，水又退了！', n: { '撥開的落葉': N } } : { stars: jbStars(-cool, 0, -1), msg: cool ? '好熱！真的在工作，更要記得休息和喝水' : `${G.o.what || '馬路'}亮晶晶，你也記得喝水，好棒！`, n: { '掃起來的垃圾': N } })); };
  const dk = jbQ(G.ctl, '#jbDrink'); if (dk) dk.onclick = () => { if (rest > 0) return; bar = Math.max(0, bar - .55); S.ok(); jbPop(G.el, '好涼！', 50, 40, 'ok'); };
  jbLoop(G.el, dt => {
    if (over) return false; bar = Math.min(1, bar + dt * (dr ? (G.hard ? .036 : .022) : (G.hard ? .085 : .05) * (1 + G.tired * .5))); hb.style.width = bar * 100 + '%'; hb.classList.toggle('hot', bar > .7);
    if (sun) sun.style.opacity = bar * .55; if (wt) wt.style.height = 8 + bar * 34 + '%';
    if (!dr) { if (rest > 0) { rest -= dt; if (rest <= 0) { bar = .35; G.say(G.o.do); } } else if (bar >= 1) { rest = 3; cool++; S.no(); G.say('太熱了，頭好暈！先到樹蔭下休息一下'); } }
    if (G.hard && !dr && left > 3 && (wind += dt) > 6) { wind = 0; jbPop(G.el, '💨 風又吹來落葉！', 50, 30); for (let k = 0; k < 2; k++) { add(); left++; } cnt.textContent = left; }
  });
  G.hint = () => { if (over || rest > 0) return null; if (!dr && bar > .6) return { tap: dk }; const s = lit.querySelector('.lt:not(.go)'); return s ? { drag: s } : null; };
};

/* 照順序做：洗手 7 步驟、穿消防裝備（JB_STEPS） */
JBG.steps = G => {
  const set = G.o.set || 'wash', L = JB_STEPS[set], fire = set === 'fire', lim = fire && G.o.why ? (G.hard ? 14 : 80) : 0; let i = 0, miss = 0, t = 0, over = false; const ix = shuffle(L.map((_, k) => k));
  G.el.innerHTML = jbBg(fire ? 'station' : G.o.bg || 'ward', { day: 1 }) + (fire ? `<div class="jbme mid">${jbManSvg(Object.assign({}, JB_WHO.fire, { fit: '', shirt: '#546e7a' }))}</div>` : '') + `<div class="jbwash${fire ? ' f' : ''}">${fire ? '' : `<div class="jbhand">${G.o.hand || '🧼'}</div><div class="jbbubs"></div>`}<div class="jbchant">${L.map((w, k) => `<b data-w="${k}">${G.hard ? '？' : fire ? w[3] : w[0]}</b>`).join('')}</div></div>${fire ? '<div class="jbcount">⏱️ <b>0.0</b> 秒</div>' : ''}`;
  G.ctl.innerHTML = `<div class="jbsteps n${L.length}">${ix.map(k => { const w = L[k]; return `<button data-s="${k}"><b>${w[3]}</b>${fire ? '' : `<strong>${w[0]}</strong>`}<span>${esc(w[2])}</span><span>${w[1]}</span></button>`; }).join('')}</div>`;
  if (fire) jbLoop(G.el, dt => { if (over) return false; t += dt; jbQ(G.el, '.jbcount b').textContent = t.toFixed(1); });
  G.ctl.querySelectorAll('[data-s]').forEach(b => (b.onclick = () => {
    const k = +b.dataset.s; if (b.classList.contains('done') || over) return;
    if (k !== i) { miss++; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); if (miss % 2 === 0) G.say(fire ? `想一想，下一個是 ${L[i][2]}（${L[i][1]}）` : `想一想口訣：下一個是「${L[i][0]}」`); return; }
    b.classList.add('done'); const c = G.el.querySelector(`[data-w="${k}"]`); c.textContent = fire ? L[k][3] : L[k][0]; c.classList.add('on'); jbEn(L[k][2]); if (fire) G.word(L[k][2], L[k][1], L[k][3]); else { if (set !== 'wash') G.word(L[k][2], L[k][1], L[k][3]); jbQ(G.el, '.jbhand').textContent = L[k][3]; if (set === 'wash') jbQ(G.el, '.jbbubs').innerHTML += '<i></i><i></i><i></i>'; } i++;
    if (fire && i >= 2) { const m = jbQ(G.el, '.jbme'); m.innerHTML = jbManSvg(Object.assign({}, JB_WHO.fire, i < 5 ? { nohat: 1 } : {})); }
    if (i === L.length) { over = true; jbWait(G.el, 1000, () => { const s2 = t.toFixed(0); if (lim && t > lim) return G.end({ fail: 1, msg: `用了 ${s2} 秒，要在 ${lim} 秒內穿好。多練幾次，手就會記住順序！` }); G.end({ stars: jbStars(-miss, -1, -4), msg: fire ? `${s2} 秒穿好全部裝備，出發！（每個消防隊的順序會有一點不同）` : G.o.msg || '內、外、夾、弓、大、立、腕！用肥皂好好洗，要 40 到 60 秒' }); }); }
  }));
  G.hint = () => (i < L.length ? { tap: G.ctl.querySelector(`[data-s="${i}"]`) } : null);
};

/* 數脈搏：10 秒跳幾下（挑戰：×6 算一分鐘） */
JBG.pulse = G => {
  const R = G.o.rounds || 1; let r = 0, n, bad = 0, ans = null;
  const round = () => {
    n = rnd(10, G.hard ? 17 : 13); ans = null;
    G.el.innerHTML = jbBg('ward', { day: !!G.o.start }) + `<div class="jbpulse"><div class="jbbedp">${jbManSvg(Object.assign({}, JB_CUST[(r + 1) % 4], { face: 'smile' }))}</div><div class="jbheart">❤️</div><div class="jbsec">⏱️ <b>10</b></div></div>`;
    G.ctl.innerHTML = jbBtn('id="jbSt"', '▶️ Start counting <span class="zb">開始數</span>', 'jbbig'); jbQ(G.ctl, '#jbSt').onclick = run;
  };
  const run = () => {
    G.ctl.innerHTML = '<p class="jbnote">👀 心臟每跳一下，就在心裡數一下</p>'; const gap = 10 / n; let t = 0, k = 0; const h = jbQ(G.el, '.jbheart'), s = jbQ(G.el, '.jbsec b');
    jbLoop(h, dt => { t += dt; s.textContent = Math.max(0, Math.ceil(10 - t)); if (k < n && t >= gap * (k + .5)) { k++; h.classList.remove('bt'); void h.offsetWidth; h.classList.add('bt'); beep([[130, .1], [98, .1]]); } if (t >= 10) { ask(); return false; } });
  };
  const ask = () => { const op = shuffle([n, n + rnd(2, 3), n - rnd(2, 3)]); ans = n; G.say('剛剛跳了幾下？'); opts(op, x => x + ' 下', () => { if (!G.hard) return good(); const m = n * 6; ans = m; G.say(`10 秒跳 ${n} 下，那 1 分鐘（60 秒）大約跳幾下？`); opts(shuffle([m, m + 12, m - 10]), x => x + ' 下', good); }); };
  const opts = (op, f, cb) => { G.ctl.innerHTML = `<div class="row jbmid">${op.map(x => jbBtn(`data-n="${x}"`, f(x), 'ghost')).join('')}</div>`; G.ctl.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { if (+b.dataset.n === ans) { S.ok(); cb(); } else { bad++; S.no(); b.disabled = true; } })); };
  const good = () => { ans = null; r++; if (r < R) return round(); G.end({ stars: jbStars(-bad, 0, -1), msg: '數得真仔細！護理師每天要這樣看好多位病人', n: { '量脈搏（人）': R } }); };
  round();
  G.hint = () => { const s = jbQ(G.ctl, '#jbSt'); if (s) return { tap: s }; const b = ans != null && G.ctl.querySelector(`[data-n="${ans}"]`); return b ? { tap: b } : null; };
};

/* 交班：記住每一床 */
JBG.memo = G => {
  const gs = G.o.set === 'guest' || !!G.o.L, bg = G.o.bg || (gs ? 'inn' : 'ward'), u = G.o.u || (gs ? '號' : '床'), N = G.hard ? 4 : 3, F = shuffle((G.o.L || (gs ? JB_GUEST : JB_MEMO)).slice()).slice(0, N); let q = 0, bad = 0, peek = 0, asking = false; const qs = shuffle(F.map((_, i) => i)).slice(0, 3);
  const beds = show => { G.el.innerHTML = jbBg(bg) + `<div class="jbbeds n${N}${gs ? ' seat' : ''}">${F.map((f, i) => `<button class="jbbed" data-bed="${i}"><em>${i + 1} ${u}</em>${jbManSvg(Object.assign({}, JB_CUST[i], { face: gs ? 'smile' : 'sleepy' }), 'inbed')}<span class="jbnd">${show ? `<b>${f[0]}</b>${f[1]}` : '🗒️'}</span></button>`).join('')}</div>`; G.el.querySelectorAll('[data-bed]').forEach(b => (b.onclick = () => pick(+b.dataset.bed, b))); };
  const look = first => { asking = false; beds(true); G.say(first ? `記住每一${gs ? '位客人' : '床'}的事，記好了就按按鈕` : '再看一次筆記'); G.ctl.innerHTML = jbBtn('id="jbMem"', '📝 Got it <span class="zb">記好了</span>', 'jbbig green'); jbQ(G.ctl, '#jbMem').onclick = () => { S.tap(); ask(); }; };
  const ask = () => { asking = true; beds(false); const f = F[qs[q]]; G.say(G.hard ? `聽英文，是哪一${gs ? '位' : '床'}？` : `哪一${gs ? '位' : '床'}「${f[1]}」？點${gs ? '他' : '那一床'}`); jbEn(f[2]); G.ctl.innerHTML = `<p class="jbask">${G.hard ? '' : `<b>${f[0]}</b>`} ${esc(f[2])}</p>` + jbBtn('id="jbPk"', '📒 Look at my notes <span class="zb">看筆記</span>', 'ghost small'); jbQ(G.ctl, '#jbPk').onclick = () => { peek++; S.tap(); look(); }; };
  const pick = (i, b) => { if (!asking) return; if (i !== qs[q]) { bad++; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); if (bad % 2 === 0) G.say('不確定的時候，看筆記最安全！'); return; } S.ok(); b.classList.add('ok'); asking = false; G.word(F[i][2], F[i][1], F[i][0]); q++; jbWait(G.el, 700, () => (q < qs.length ? ask() : G.end({ stars: jbStars(-bad, 0, -2), msg: peek ? `不確定就看筆記，這樣最安全，真的${JB[jbS.k].zh}也是這樣！` : `每一${gs ? '位客人' : '床'}都記得好清楚！`, n: { [G.o.lab || (gs ? '記住的客人' : '交班的病人')]: N } }))); };
  look(true);
  G.hint = () => { const m = jbQ(G.ctl, '#jbMem'); if (m) return { tap: m }; const b = asking && G.el.querySelector(`[data-bed="${qs[q]}"]`); return b ? { tap: b } : null; };
};

/* 病房鈴響：先去最急的 */
JBG.ward = G => {
  const Y = Object.assign({ bg: 'ward', u: '床', L: JB_NEED, tools: JB_TOOL, face: 'sleepy', idle: '💤', note: '👆 誰按鈴就點誰。🚨 紅色的最急，要先去！', thx: ['謝謝你', '好多了', '安心了'], full: '每個人都有人照顧，你好可靠！', so: '一個人真的忙不過來！', n: '幫忙的次數' }, G.o.y); // y：換成餐廳、飛機……（L 的格式和 JB_NEED 一樣）
  const B = 4, N = G.hard ? 11 : 7, P = (G.hard ? 10 : 15) * (1 - G.tired * .25), need = Array(B).fill(null); let made = 0, ok = 0, late = 0, steps = 0, at = -1, busy = false, tool = G.hard ? null : 'any', next = .4, over = false, urg = 0;
  G.el.innerHTML = jbBg(Y.bg) + `<div class="jbbeds n4 w${G.o.y ? ' seat' : ''}">${Array.from({ length: B }, (_, i) => `<button class="jbbed" data-bed="${i}"><em>${i + 1} ${Y.u}</em>${Y.pet ? `<b class="jbpet">${Y.pet[i]}</b>` : jbManSvg(Object.assign({}, JB_CUST[i], { face: Y.face }), 'inbed')}<span class="jbnd"></span><u><i></i></u></button>`).join('')}</div><div class="jbnurse">${jbManSvg(Object.assign({}, JB_WHO[jbS.k], { face: G.tired > .4 ? 'tired' : 'smile' }))}</div><div class="jbcount">🔔 <b>0</b> / ${N} <span>👣 <b>0</b> 步</span></div>`;
  G.ctl.innerHTML = G.hard ? `<div class="jbtools">${Y.tools.map(t => `<button data-tool="${t[0]}"><b>${t[0]}</b><small>${t[1]}</small></button>`).join('')}</div>` : `<p class="jbnote">${Y.note}</p>`;
  G.ctl.querySelectorAll('[data-tool]').forEach(b => (b.onclick = () => { S.tap(); tool = b.dataset.tool; G.ctl.querySelectorAll('[data-tool]').forEach(x => x.classList.toggle('on', x === b)); }));
  const c = G.el.querySelectorAll('.jbcount b'), nu = jbQ(G.el, '.jbnurse'), bed = i => G.el.querySelector(`[data-bed="${i}"]`);
  const paint = i => { const b = bed(i), x = need[i]; b.classList.toggle('call', !!x); b.classList.toggle('red', !!(x && x.d[3])); b.querySelector('.jbnd').innerHTML = x ? `<b>${x.d[0]}</b>${esc(x.d[2])}${G.hard ? '' : `<small>${x.d[1]}</small>`}` : Y.idle; };
  const chk = () => { c[0].textContent = ok + late; if (ok + late >= N && !over) { over = true; jbWait(G.el, 700, () => G.end({ stars: jbStars(ok / N, .9, .6), msg: late ? `你幫了 ${ok} 次，還有 ${late} 次是請同事幫忙。${Y.so}` : Y.full, n: { [Y.n]: ok, '走的步數': steps } })); } };
  for (let i = 0; i < B; i++) { paint(i); bed(i).onclick = () => {
    const x = need[i]; if (busy || over || !x) return;
    if (G.hard && tool !== x.d[4]) { S.no(); jbPop(G.el, tool ? '他需要的不是這個' : '先選要帶什麼', 50, 45); return; }
    if (!x.d[3] && need.some(y => y && y.d[3])) jbPop(G.el, '🚨 有人更急喔！', 50, 45);
    busy = true; const w = at === i ? 6 : rnd(28, 46); at = i; steps += w; c[1].textContent = steps; nu.dataset.at = i; x.hold = true;
    jbWait(G.el, G.hard ? 750 : 900, () => { S.ok(); ok++; if (x.d[3]) urg++; G.word(x.d[2], x.d[1], x.d[0]); need[i] = null; paint(i); busy = false; bed(i).classList.add('ok'); setTimeout(() => bed(i) && bed(i).classList.remove('ok'), 600); jbPop(G.el, Y.thx[ok % 3], i % 2 ? 74 : 26, i > 1 ? 70 : 30, 'ok'); chk(); });
  }; }
  jbLoop(G.el, dt => {
    if (over) return false; next -= dt; const open = need.filter(Boolean).length;
    if (made < N && next <= 0 && open < (G.hard ? 4 : 3)) { const fr = need.map((x, i) => (x ? -1 : i)).filter(i => i >= 0 && i !== at || (open === 3 && i >= 0)); if (fr.length) { const i = fr[rnd(0, fr.length - 1)], red = made === 2 || made === 5 || made === 8, L = Y.L.filter(d => !!d[3] === red); need[i] = { d: L[rnd(0, L.length - 1)], t: red ? P * .75 : P }; need[i].m = need[i].t; made++; paint(i); jbEn(need[i].d[2]); beep(red ? [[880, .1], [660, .1], [880, .1]] : [[700, .12]]); next = (G.hard ? 1.3 : 2.4) + Math.random() * 1.2; } }
    need.forEach((x, i) => { if (!x || x.hold) return; x.t -= dt; const u = bed(i).querySelector('u i'); u.style.width = Math.max(0, x.t / x.m * 100) + '%'; if (x.t <= 0) { need[i] = null; late++; S.no(); jbPop(G.el, '同事先去幫忙了', i % 2 ? 74 : 26, i > 1 ? 70 : 30); paint(i); chk(); } });
  });
  G.hint = () => { if (over || busy) return null; let i = need.findIndex(x => x && x.d[3] && !x.hold); if (i < 0) i = need.findIndex(x => x && !x.hold); if (i < 0) return null; if (G.hard && tool !== need[i].d[4]) return { tap: G.ctl.querySelector(`[data-tool="${need[i].d[4]}"]`) }; return { tap: bed(i) }; };
};

/* 起床 */
JBG.wake = G => {
  let a = 0, b = 0, zz = 0, over = false; const draw = () => {
    G.el.innerHTML = `<div class="jbnight"><span class="mo">🌙</span><span class="st">✨</span><button class="jbclock${a < 3 ? ' ring' : ''}" id="jbAl" aria-label="Alarm clock">⏰<b>${zz ? '3:25' : '3:20'}</b></button><button class="jbinbed" id="jbBd" aria-label="Blanket">${jbManSvg(Object.assign({}, JB_WHO.baker, { fit: '', shirt: '#90caf9', face: b > 3 ? 'smile' : b > 1 ? 'tired' : 'sleepy' }))}<i style="--k:${b}"></i></button>${a < 3 ? '<em>鈴鈴鈴！</em>' : b < 5 ? '<em class="z">💤 好想睡喔…</em>' : ''}</div>`;
    G.ctl.innerHTML = a < 3 ? '<p class="jbnote">👆 先按掉鬧鐘（按 3 下）</p>' : `<div class="row jbmid">${zz ? '' : jbBtn('id="jbSn"', '😴 5 more minutes <span class="zb">再睡 5 分鐘</span>', 'ghost')}${jbBtn('id="jbUp"', '💪 Get up! <span class="zb">把棉被拉開（按 5 下）</span>', '')}</div>`;
    jbQ(G.el, '#jbAl').onclick = () => { if (a < 3) { a++; beep([[900, .06], [1100, .06]]); if (a === 3) G.say('棉被好溫暖……可是大家的早餐在等你！'); draw(); } };
    const up = () => { if (over || a < 3) return; b++; S.tap(); draw(); if (b >= 5) { over = true; jbWait(G.el, 800, () => G.end({ stars: zz ? 2 : 3, msg: zz ? '多睡 5 分鐘，等一下就要用跑的了！不過你還是起來了' : '外面還是黑的，你做到了！' })); } }; jbQ(G.el, '#jbBd').onclick = up; const u = jbQ(G.ctl, '#jbUp'); if (u) u.onclick = up;
    const s = jbQ(G.ctl, '#jbSn'); if (s) s.onclick = () => { zz = 1; a = 0; b = 0; S.no(); G.say('鈴鈴鈴！鬧鐘又響了，這次真的要起床囉'); draw(); };
  }; draw();
  jbLoop(G.el, (() => { let t = 0; return dt => { if (over) return false; t += dt; if (a < 3 && t > 1.1) { t = 0; beep([[1200, .06], [1200, .06], [1200, .06]]); } }; })());
  G.hint = () => (over ? null : { tap: a < 3 ? jbQ(G.el, '#jbAl') : jbQ(G.ctl, '#jbUp') });
};

/* ===== 寫程式：機器人走迷宮 ===== */
const JB_DIR = { U: [0, -1, '⬆️'], D: [0, 1, '⬇️'], L: [-1, 0, '⬅️'], R: [1, 0, '➡️'] };
function jbMapOf(k) { const g = JB_MAPS[k], h = g.length, w = Math.max(...g.map(r => r.length)), M = { w, h, wall: new Set(), g, star: null }; g.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') M.wall.add(x + ',' + y); if (c === 'S') M.s = [x, y]; if (c === 'G') M.e = [x, y]; if (c === '*') M.star = [x, y]; })); return M; }
function jbTrace(M, prog) { // 走一次：回傳每一步的位置和結果
  let [x, y] = M.s, star = !M.star, path = [[x, y, -1]];
  for (let i = 0; i < prog.length; i++) for (let k = 0; k < prog[i][1]; k++) { const d = JB_DIR[prog[i][0]], nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= M.w || ny >= M.h || M.wall.has(nx + ',' + ny)) return { path, ok: false, why: 'wall', at: i }; x = nx; y = ny; if (M.star && x === M.star[0] && y === M.star[1]) star = true; path.push([x, y, i, star]); if (x === M.e[0] && y === M.e[1]) return { path, ok: star, why: star ? '' : 'star', at: i }; }
  return { path, ok: false, why: 'short', at: prog.length - 1 };
}
function jbSolve(M) { // 最短的走法（自動測試和「抓蟲」出題用）
  const st = [...M.s, M.star ? 0 : 1], q = [[st, '']], seen = new Set([st.join()]);
  while (q.length) { const [[x, y, s], p] = q.shift(); if (s && x === M.e[0] && y === M.e[1]) return p; for (const k in JB_DIR) { const d = JB_DIR[k], nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= M.w || ny >= M.h || M.wall.has(nx + ',' + ny)) continue; if (!s && nx === M.e[0] && ny === M.e[1]) continue; const ns = s || (M.star && nx === M.star[0] && ny === M.star[1]) ? 1 : 0, key = [nx, ny, ns].join(); if (!seen.has(key)) { seen.add(key); q.push([[nx, ny, ns], p + k]); } } }
  return null;
}
const jbPack = p => { const o = []; for (const c of p) { const l = o[o.length - 1]; if (l && l[0] === c) l[1]++; else o.push([c, 1]); } return o; };
function jbBoard(G, M) {
  G.el.classList.add('code'); G.el.innerHTML = `<div class="jbgrid" style="--w:${M.w};--h:${M.h}">${Array.from({ length: M.w * M.h }, (_, i) => { const x = i % M.w, y = Math.floor(i / M.w), k = x + ',' + y; return `<span class="${M.wall.has(k) ? 'w' : ''}">${M.wall.has(k) ? (G.o.skin ? G.o.skin[2] : '🧱') : M.e[0] === x && M.e[1] === y ? (G.o.skin ? G.o.skin[1] : '🚩') : M.star && M.star[0] === x && M.star[1] === y ? `<i id="jbStar">${G.o.skin ? G.o.skin[3] : '⭐'}</i>` : ''}</span>`; }).join('')}<b class="jbbot">${G.o.skin ? G.o.skin[0] : '🤖'}</b></div>`;
  const b = jbQ(G.el, '.jbbot'), go = (x, y) => { b.style.left = (x + .5) / M.w * 100 + '%'; b.style.top = (y + .5) / M.h * 100 + '%'; }; go(...M.s); return { go, star: on => { const s = jbQ(G.el, '#jbStar'); if (s) s.style.visibility = on ? 'visible' : 'hidden'; }, bot: b };
}
function jbPlay(G, M, V, prog, cb, mark) { const R = jbTrace(M, prog); let i = 0; V.star(true); V.go(...M.s); const tick = () => { i++; if (i < R.path.length) { V.go(R.path[i][0], R.path[i][1]); mark && mark(R.path[i][2]); if (R.path[i][3] && M.star) V.star(false); beep([[420 + i * 30, .05]]); jbWait(G.el, 330, tick); } else { if (R.why === 'wall') { V.bot.classList.add('bonk'); setTimeout(() => V.bot.classList.remove('bonk'), 500); mark && mark(R.at); } jbWait(G.el, 350, () => cb(R)); } }; jbWait(G.el, 300, tick); }
const jbWhy = (G, w) => (G.o.skin && w === 'star' ? G.o.miss : G.o.skin && w === 'short' ? '還沒到，路線好像還不夠' : G.o.skin ? '這邊不能走，看看是哪一步' : JB_WHYNOT[w]), JB_WHYNOT = { wall: '叩！撞到牆壁或走出去了，看看是哪一步', short: '還沒走到旗子，指令好像還不夠', star: '到旗子了，可是忘記拿星星！' };
JBG.robot = G => {
  const maps = G.hard ? G.o.map : G.o.map.slice(0, 1); let m = 0, runs = 0, prog, M, V, run = false;
  const start = () => { M = jbMapOf(maps[m]); prog = []; run = false; V = jbBoard(G, M); ctl(); };
  const ctl = (on = -1, bad = -1) => {
    G.ctl.innerHTML = `<div class="jbprog">${prog.length ? prog.map((p, i) => `<span class="${i === on ? 'on' : ''}${i === bad ? ' bad' : ''}">${JB_DIR[p[0]][2]}${p[1] > 1 ? `<b>×${p[1]}</b>` : ''}</span>`).join('') : '<em>按箭頭，把指令排在這裡</em>'}</div><div class="jbarrows">${Object.entries(JB_DIR).map(([k, d]) => `<button data-d="${k}" aria-label="${{ U: 'Up', D: 'Down', L: 'Left', R: 'Right' }[k]}">${d[2]}</button>`).join('')}</div><div class="row jbmid">${jbBtn('id="jbDel"', '⌫ 刪一步', 'ghost small')}${jbBtn('id="jbRun"', '▶️ Run <span class="zb">執行</span>', 'green')}</div>`;
    G.ctl.querySelectorAll('[data-d]').forEach(b => (b.onclick = () => { if (run) return; const l = prog[prog.length - 1]; if (prog.reduce((t, p) => t + p[1], 0) >= 14) return; S.tap(); if (l && l[0] === b.dataset.d) l[1]++; else prog.push([b.dataset.d, 1]); peek(); ctl(); }));
    jbQ(G.ctl, '#jbDel').onclick = () => { if (run || !prog.length) return; S.tap(); const l = prog[prog.length - 1]; if (--l[1] < 1) prog.pop(); peek(); ctl(); };
    jbQ(G.ctl, '#jbRun').onclick = () => { if (run || !prog.length) return; run = true; runs++; jbPlay(G, M, V, prog, R => { if (R.ok) { S.win(); confetti(G.o.skin || ['🤖', '⭐', '🚩']); jbWait(G.el, 900, () => { if (++m < maps.length) start(); else G.end({ stars: jbStars(-runs, -maps.length, -maps.length - 2), msg: G.o.win || (runs > maps.length ? `試了 ${runs} 次才成功。寫程式就是這樣，一次一次改！` : '一次就成功，邏輯好清楚！'), n: { [G.o.lab || '寫好的關卡']: maps.length } }); }); } else { S.no(); G.say(jbWhy(G, R.why)); run = false; ctl(-1, R.at); peek(); } }, i => { const s = G.ctl.querySelectorAll('.jbprog span'); s.forEach((x, k) => x.classList.toggle('on', k === i)); }); };
  };
  const peek = () => { V.star(true); if (G.hard) return V.go(...M.s); const R = jbTrace(M, prog), p = R.path[R.path.length - 1]; V.go(p[0], p[1]); if (p[3] && M.star) V.star(false); }; // 簡單模式：一邊排一邊看到走到哪裡
  start();
  G.hint = () => { if (run) return null; const s = jbSolve(M), cur = prog.map(p => p[0].repeat(p[1])).join(''); if (cur !== s.slice(0, cur.length)) return { tap: jbQ(G.ctl, '#jbDel') }; return { tap: cur.length < s.length ? G.ctl.querySelector(`[data-d="${s[cur.length]}"]`) : jbQ(G.ctl, '#jbRun') }; };
};
JBG.debug = G => {
  const maps = G.hard ? G.o.map : G.o.map.slice(0, 1); let m = 0, bad = 0, prog, M, V, right, bug, sel = -1, run = false;
  const start = () => { M = jbMapOf(maps[m]); right = jbPack(jbSolve(M)); V = jbBoard(G, M); sel = -1; run = false; let n = 0; do { bug = rnd(right.length > 2 ? 1 : 0, right.length - 1); prog = right.map(p => p.slice()); const ks = Object.keys(JB_DIR).filter(k => k !== right[bug][0]); prog[bug][0] = ks[rnd(0, 2)]; } while (jbTrace(M, prog).ok && n++ < 20); ctl(); };
  const ctl = () => {
    G.ctl.innerHTML = `<div class="jbprog fix">${prog.map((p, i) => `<button data-p="${i}" class="${i === sel ? 'on' : ''}"><small>${i + 1}</small>${JB_DIR[p[0]][2]}${p[1] > 1 ? `<b>×${p[1]}</b>` : ''}</button>`).join('')}</div>${sel >= 0 ? `<div class="jbarrows">${Object.entries(JB_DIR).map(([k, d]) => `<button data-d="${k}">${d[2]}</button>`).join('')}</div>` : '<p class="jbnote">🐞 按 ▶️ 看哪裡走錯，再點那一步</p>'}<div class="row jbmid">${jbBtn('id="jbRun"', '▶️ Run <span class="zb">執行看看</span>', 'green')}</div>`;
    G.ctl.querySelectorAll('[data-p]').forEach(b => (b.onclick = () => { if (run) return; S.tap(); sel = +b.dataset.p; ctl(); }));
    G.ctl.querySelectorAll('[data-d]').forEach(b => (b.onclick = () => { if (run) return; S.tap(); prog[sel][0] = b.dataset.d; sel = -1; ctl(); }));
    jbQ(G.ctl, '#jbRun').onclick = () => { if (run) return; run = true; sel = -1; ctl(); jbPlay(G, M, V, prog, R => { if (R.ok) { S.win(); confetti(['🐞', '✅', '✨']); jbWait(G.el, 900, () => { if (++m < maps.length) { G.say('抓到了！還有一隻蟲'); start(); } else G.end({ stars: jbStars(-bad, -maps.length, -maps.length - 3), msg: '抓到蟲了！找了好久終於找到，那種感覺超棒！', n: { '抓到的蟲': maps.length } }); }); } else { bad++; S.no(); G.say(JB_WHYNOT[R.why]); run = false; V.go(...M.s); V.star(true); ctl(); } }, i => { G.ctl.querySelectorAll('.jbprog button').forEach((x, k) => x.classList.toggle('on', k === i)); }); };
  };
  start();
  G.hint = () => { if (run) return null; if (!bad && !G.seen) { G.seen = 1; return { tap: jbQ(G.ctl, '#jbRun') }; } if (prog[bug][0] === right[bug][0]) return { tap: jbQ(G.ctl, '#jbRun') }; return { tap: sel === bug ? G.ctl.querySelector(`[data-d="${right[bug][0]}"]`) : G.ctl.querySelector(`[data-p="${bug}"]`) }; };
};

/* 調整遊戲：跳過洞（挑戰：要跳得夠高，又要落在平台上） */
JBG.jump = G => {
  const R = 3; let r = 0, tries = 0, d = 3, h = 3, gap, wall, fly = false;
  const reach = () => 30 + d * 24, top = () => 20 + h * 12; // 單位：畫面 360×240
  const fits = () => { const L = reach(); if (L < gap + 14) return '掉下去了！「太難了，我跳不過去」'; if (L > gap + 14 + (G.hard ? 40 : 58)) return '跳太遠，撞到刺刺了！「太容易跳過頭」'; if (G.hard) { const u = (70 + gap / 2 - 62) / L; if (4 * top() * u * (1 - u) < wall + 10) return '撞到牆了！「要再高一點」'; } return ''; };
  const start = () => { gap = [70, 118, 94][r] + (G.hard ? r * 14 : 0); wall = [34, 56, 46][r]; fly = false; draw(); };
  const draw = () => {
    const e = 70 + gap; G.el.classList.add('code');
    G.el.innerHTML = `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice"><rect width="360" height="240" fill="#b9e6ff"/><circle cx="52" cy="40" r="18" fill="#fff59d"/><path d="M200 60 q14 -20 30 0 q16 -12 26 0z M90 44 q12 -16 26 0 q12 -10 20 0z" fill="#fff"/><rect x="0" y="170" width="70" height="70" fill="#66bb6a"/><rect x="0" y="180" width="70" height="60" fill="#8d6e63"/><rect x="${e}" y="170" width="72" height="70" fill="#66bb6a"/><rect x="${e}" y="180" width="72" height="60" fill="#8d6e63"/><path d="M${e + 72} 170 ${Array.from({ length: 12 }, () => 'l8 -16 l8 16').join(' ')} V240 H${e + 72}Z" fill="#ef5350"/><rect x="70" y="222" width="${gap}" height="18" fill="#42a5f5"/>${G.hard ? `<rect x="${70 + gap / 2 - 6}" y="${170 - wall}" width="12" height="${wall + 70}" rx="3" fill="#a1887f" stroke="#6d4c41" stroke-width="2"/>` : ''}<text x="${e + 36}" y="164" text-anchor="middle" font-size="22">🚩</text><path id="jbArc" d="" fill="none" stroke="#7e57c2" stroke-width="3" stroke-dasharray="5 6" opacity=".8"/><g id="jbHop" transform="translate(62,170)"><g transform="translate(-19,-50) scale(.38)">${jbMan({ hs: r, shirt: ['#ff8a65', '#4db6ac', '#ba68c8'][r] })}</g></g></svg><div class="jbcount">🙋 試玩的小朋友 <b>${r + 1}</b> / ${R}</div><div class="jbbub small" hidden></div>`;
    G.ctl.innerHTML = `<label class="jbsl"><span>↔️ 跳多遠</span><input type="range" id="jbD" min="1" max="10" step=".5" value="${d}"></label>${G.hard ? `<label class="jbsl"><span>↕️ 跳多高</span><input type="range" id="jbH" min="1" max="10" step=".5" value="${h}"></label>` : ''}<div class="row jbmid">${jbBtn('id="jbTry"', '▶️ Let them play <span class="zb">請小朋友試玩</span>', 'green')}</div>`;
    const a = jbQ(G.ctl, '#jbD'), b = jbQ(G.ctl, '#jbH'), arc = () => { jbQ(G.el, '#jbArc').setAttribute('d', G.hard || r === 0 || tries > r ? `M62 170 Q${62 + reach() / 2} ${170 - top() * 2} ${62 + reach()} 170` : ''); }; arc();
    a.oninput = () => { d = +a.value; arc(); }; if (b) b.oninput = () => { h = +b.value; arc(); };
    jbQ(G.ctl, '#jbTry').onclick = go;
  };
  const go = () => {
    if (fly) return; fly = true; tries++; const L = reach(), H = top(), g = jbQ(G.el, '#jbHop'), why = fits(); let t = 0; beep([[420, .08], [620, .12]]);
    jbLoop(g, dt => { t += dt / .9; const u = Math.min(1, t); let x = 62 + L * u, y = 170 - 4 * H * u * (1 - u); if (why.startsWith('撞到牆') && x > 70 + gap / 2 - 16) x = 70 + gap / 2 - 16; if (why.startsWith('掉') && t > 1) y = 170 + (t - 1) * 160; g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); if (t >= (why.startsWith('掉') ? 1.4 : 1)) { land(why); return false; } });
  };
  const land = why => { const b = jbQ(G.el, '.jbbub'); b.hidden = false; if (why) { S.no(); b.innerHTML = `<div class="jbwant"><b>${why}</b></div>`; G.say('聽聽小朋友怎麼說，再調整一次'); jbWait(G.el, 1500, () => { fly = false; draw(); }); } else { S.win(); b.innerHTML = '<div class="jbwant"><b>「剛剛好，好好玩！」</b></div>'; r++; jbWait(G.el, 1300, () => (r < R ? start() : G.end({ stars: jbStars(-tries, -R - 1, -R - 5), msg: `試玩了 ${tries} 次，小朋友都說好玩！`, n: { '請人試玩（次）': tries } }))); } };
  start();
  G.hint = () => { if (fly || r >= R) return null; const a = jbQ(G.ctl, '#jbD'), b = jbQ(G.ctl, '#jbH'); if (!a) return null; const wd = Math.ceil((gap + 14 + 16 - 30) / 24 * 2) / 2; if (d !== wd) return { set: a, v: wd }; if (b && h !== 9) return { set: b, v: 9 }; return { tap: jbQ(G.ctl, '#jbTry') }; };
};
