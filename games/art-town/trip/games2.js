/* 【trip/games2.js】環遊世界：當地遊戲（巴西 3 個、冰島 3 個） */
/* ===== 巴西 1：森巴鼓隊（跟著拍子敲三種鼓） ===== */
function tpDrum(k, vol) { // 用程式合成的鼓聲
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); const t = AC.currentTime, g = AC.createGain(), v = vol || 1; g.connect(AC.destination);
    if (k === 0) { const o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(52, t + .16); g.gain.setValueAtTime(.7 * v, t); g.gain.exponentialRampToValueAtTime(.001, t + .42); o.connect(g); o.start(t); o.stop(t + .45); return; }
    if (!tpDrum.b) { const n = AC.sampleRate * .3, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; tpDrum.b = b; }
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(); s.buffer = tpDrum.b; f.type = k === 1 ? 'bandpass' : 'highpass'; f.frequency.value = k === 1 ? 1900 : 6500; g.gain.setValueAtTime((k === 1 ? .5 : .28) * v, t); g.gain.exponentialRampToValueAtTime(.001, t + (k === 1 ? .16 : .07)); s.connect(f).connect(g); s.start(t); s.stop(t + .2);
  } catch (e) {}
}
TPG.samba = G => {
  const { W, H } = G, D = tpD, bpm = G.hard ? 104 : 80, q = 60 / bpm, COL = ['#ef5350', '#ffb300', '#42a5f5'], NM = [['Big drum', '大鼓'], ['Small drum', '小鼓'], ['Shaker', '沙鈴']], LX = [W * .2, W * .5, W * .8], hy = H * .66, win = G.hard ? .17 : .24, fall = G.hard ? 1.5 : 1.9;
  // 一小節兩拍；大鼓打第二拍，小鼓和沙鈴穿插（位置用半拍）
  const bars = G.hard ? 12 : 9, notes = [], pat = G.hard ? [[[0, 1], [1, 1.5]], [[2, 0], [0, 1], [2, 1.5]], [[1, 0], [1, .5], [0, 1]], [[2, 0], [2, .5], [0, 1], [1, 1.5]]] : [[[0, 1]], [[1, 0], [0, 1]], [[2, 0], [0, 1]], [[1, 0], [0, 1]]];
  for (let b = 0; b < bars; b++) for (const [k, p] of pat[b < 2 ? b : 2 + (b % 2)]) notes.push({ k, t: 2.8 + (b * 2 + p) * q });
  let t0 = null, hit = 0, tick = -1, flash = [0, 0, 0], ended = false, sum = 0; const T = () => t0 == null ? -9 : (performance.now() - t0) / 1000; G.goal(0, 5); G.msg('samba_go'); G.later(300, () => { t0 = performance.now(); });
  G.down = (x, y) => {
    if (y < hy - 40) return; const k = x < W * .35 ? 0 : x < W * .65 ? 1 : 2; tpDrum(k); flash[k] = 1; const t = T(), n = notes.filter(n => !n.h && !n.m && n.k === k && Math.abs(n.t - t) < win).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0];
    if (n) { n.h = 1; hit++; const d = Math.abs(n.t - t), p = d < win * .45; sum += p ? 1 : .7; G.pop(LX[k], hy - 62, p ? 'Perfect!' : 'Good!', p ? '#2e7d32' : '#ef6c00'); G.goal(Math.floor(hit / notes.length * 5), 5); }
  };
  let pa = performance.now(); G.step = dt => { // 切走再回來，時間接著算
    const now = performance.now(); if (t0 != null && now - pa > 400) t0 += now - pa; pa = now; const t = T(); for (let i = 0; i < 3; i++) flash[i] = Math.max(0, flash[i] - dt * 4);
    const b = Math.floor((t - 2.8) / q); if (t0 != null && b > tick && b >= -2) { tick = b; const tw = ((b % 2) + 2) % 2; tpDrum(tw ? 0 : 2, tw ? .22 : .35); G.bt = [tw ? '2' : '1', G.t]; }
    for (const n of notes) if (!n.h && !n.m && t > n.t + win) { n.m = 1; G.miss++; }
    if (!ended && t > notes[notes.length - 1].t + 1) { ended = true; const r = sum / notes.length; S.win(); G.goal(5, 5); G.msg('great'); G.end(r > .72 ? 3 : r > .42 ? 2 : 1); }
  };
  G.bot = () => { const t = T(), n = notes.find(n => !n.h && !n.m && n.t - t < .05); return n ? { tap: [LX[n.k], hy + 50], fast: 1 } : null; }; G.wrong = () => (G._w = (G._w || 0) + 1) % 9 ? null : { tap: [LX[0], hy + 50] };
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, H, ['#2c1a5a', '#7b2d8b', '#e0567a']); c.fillRect(0, 0, W, H); const t = T(), pu = G.bt ? Math.max(0, 1 - (G.t - G.bt[1]) * 3) : 0;
    for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = ((i * 53 + G.t * (24 + i % 5 * 9)) % (H * .7)); c.save(); c.translate(x, y); c.rotate(G.t * 2 + i); D.rr(c, -4, -2, 8, 5, 1, ['#ffd23f', '#66e0a3', '#4fc3f7', '#ff8a80'][i % 4]); c.restore(); }
    for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .2), y = H * .19 - pu * 7 * (i % 2 ? 1 : .5); for (let f = -3; f <= 3; f++) D.el(c, x + f * 9, y - 22 + Math.abs(f) * 5, 6, 19, ['#ffd23f', '#26c281', '#42a5f5', '#ff5fa2', '#ff8f3d'][(i + Math.abs(f)) % 5], null, 0, f * .28); D.el(c, x, y, 14, 15, ['#8d5a3a', '#c98a5e', '#6d4429', '#e0ac82', '#a66a42'][i], TP_INK, 2); D.rr(c, x - 13, y - 14, 26, 6, 3, '#ffd23f', TP_INK, 1.6); D.el(c, x - 5, y, 1.8, 2.2, TP_INK); D.el(c, x + 5, y, 1.8, 2.2, TP_INK); c.beginPath(); c.arc(x, y + 3, 5, .2, 2.9); c.strokeStyle = TP_INK; c.lineWidth = 2; c.stroke(); }
    LX.forEach((x, k) => { c.fillStyle = `rgba(255,255,255,${.1 + flash[k] * .22})`; c.fillRect(x - W * .12, H * .3, W * .24, hy - H * .3 + 26); }); D.rr(c, W * .05, hy - 4, W * .9, 8, 4, '#fff');
    for (const n of notes) { const k = 1 - (n.t - t) / fall; if (n.h || k < 0 || k > 1.16) continue; const y = H * .3 + (hy - H * .3) * k; c.globalAlpha = n.m ? .25 : 1; D.el(c, LX[n.k], y, 19, 19, COL[n.k], '#fff', 4); D.el(c, LX[n.k] - 5, y - 6, 5, 4, 'rgba(255,255,255,.6)'); c.globalAlpha = 1; }
    if (G.bt) D.tx(c, G.bt[0], W - 26, 34, 24 + pu * 8, '#fff');
    LX.forEach((x, k) => {
      const y = hy + 62, s = 1 - flash[k] * .06; c.save(); c.translate(x, y); c.scale(s, s);
      if (k === 0) { D.rr(c, -44, -16, 88, 56, 10, '#e53935', TP_INK, 2.6); D.pl(c, [[-44, 34], [-22, -8], [0, 34], [22, -8], [44, 34]], null, '#ffd23f', 2.4, 1); D.el(c, 0, -16, 45, 16, '#fffdf2', TP_INK, 2.6); }
      if (k === 1) { D.rr(c, -34, -12, 68, 34, 8, '#ffb300', TP_INK, 2.6); D.el(c, 0, -12, 35, 12, '#fffdf2', TP_INK, 2.6); D.pl(c, [[-26, -42], [-4, -14]], null, '#a86f3c', 5, 1); D.pl(c, [[28, -42], [6, -14]], null, '#a86f3c', 5, 1); }
      if (k === 2) { c.rotate(-.35 + Math.sin(G.t * 30) * flash[k] * .3); D.rr(c, -38, -15, 76, 28, 14, '#42a5f5', TP_INK, 2.6); D.rr(c, -30, -15, 8, 28, 0, '#1565c0'); D.rr(c, 22, -15, 8, 28, 0, '#1565c0'); }
      c.restore(); D.tx(c, G.hard ? NM[k][0] : NM[k][1] + ' ' + NM[k][0], x, H - 14, W < 420 ? 12 : 15, '#fff');
    });
  };
};

/* ===== 巴西 2：亞馬遜找動物（聽提示、移動望遠鏡） ===== */
TPG.jungle = G => {
  const { W, H, D: dp } = G, D = tpD, ALL = ['sloth', 'toucan', 'jaguar', 'capybara', 'macaw', 'frog', 'monkey'], N = G.hard ? 6 : 5, sz = Math.min(92, W * .23), Rr = G.hard ? Math.min(74, W * .18) : Math.min(98, W * .25);
  const spot = shuffle([[.16, .2], [.48, .15], [.83, .22], [.86, .55], [.52, .47], [.14, .52]]), gr = shuffle([[.3, .82], [.7, .84]]);
  const A = ALL.map(k => { const p = ['jaguar', 'capybara'].includes(k) ? gr.pop() : spot.pop(); return { k, x: Math.max(sz * .55, Math.min(W - sz * .55, W * p[0])), y: H * p[1], f: Math.random() < .5 }; });
  const order = shuffle(ALL.slice()).slice(0, N); let i = 0, lens = [W / 2, H / 2], st = null, found = [], hintT = 0, lock = false; const BG = document.createElement('canvas'); BG.width = W * dp; BG.height = H * dp;
  let drawn = false; const paint = () => {
    const c = BG.getContext('2d'); c.setTransform(dp, 0, 0, dp, 0, 0); let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    c.fillStyle = D.gr(c, 0, 0, 0, H, ['#bfe8a5', '#6fbf73', '#2f7d4f']); c.fillRect(0, 0, W, H);
    for (let n = 0; n < 46; n++) D.el(c, R() * W, R() * H * .7, 24 + R() * 40, 12 + R() * 20, ['#7cc576', '#8fd184', '#63b36a'][n % 3], null, 0, R() * 3);
    for (const x of [.08, .33, .67, .93]) { const w = W * .045; c.beginPath(); c.moveTo(W * x - w * .6, 0); c.quadraticCurveTo(W * x - w * .3, H * .6, W * x - w * 1.5, H); c.lineTo(W * x + w * 1.5, H); c.quadraticCurveTo(W * x + w * .4, H * .6, W * x + w * .6, 0); c.closePath(); c.fillStyle = '#7a5236'; c.fill(); c.strokeStyle = 'rgba(40,20,10,.25)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(W * x - w * .3 + k * w * .2, 0); c.lineTo(W * x - w * .5 + k * w * .34, H); c.stroke(); } }
    c.fillStyle = '#2f6b3c'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, H * .86 + Math.sin(x / 40) * 8); c.lineTo(W, H); c.fill();
    for (const y of [.31, .635]) for (const [a, b] of [[0, .42], [.58, 1]]) D.pl(c, [[W * a, H * y + 4], [W * (a + b) / 2, H * y - 6], [W * b, H * y + 3]], null, '#6b452c', 9, 1);
    for (const a of A) D.im(c, a.k, a.x, a.y, sz, a.f);
    for (let n = 0; n < (G.hard ? 74 : 48); n++) { let x = R() * W, y = R() * H; const near = A.some(a => Math.hypot(a.x - x, a.y - y) < sz * (G.hard ? .3 : .46)); if (near) continue; c.save(); c.translate(x, y); c.rotate(R() * 6.28); const L = 24 + R() * 26, g = ['#2e8b47', '#3fa552', '#1f7440', '#57b85c'][n % 4]; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -L * .42, L, 0); c.quadraticCurveTo(L * .5, L * .42, 0, 0); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(0,50,20,.35)'; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.moveTo(2, 0); c.lineTo(L - 3, 0); c.stroke(); c.restore(); }
    for (let n = 0; n < 7; n++) { const x = W * (n + .5) / 7; c.strokeStyle = '#3d8f4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 14, H * .1, x + (n % 2 ? 6 : -6), H * (.12 + n % 3 * .05)); c.stroke(); }
  };
  const ask = () => { lock = false; hintT = 0; G.msg('c_' + order[i]); }; G.goal(0, N); G.later(400, ask); G.again = () => tpSay('c_' + order[i]);
  G.hover = (x, y) => { lens = [x, y]; }; G.move = (x, y) => { lens = [x, y - (st && st.touch ? 0 : 0)]; };
  G.down = (x, y) => { st = { x, y, t: G.t }; lens = [x, y]; };
  G.up = (x, y) => {
    if (!st || lock || Math.hypot(x - st.x, y - st.y) > 14) return; const a = A.filter(a => Math.hypot(a.x - x, a.y - y) < sz * .56).sort((p, q) => Math.hypot(p.x - x, p.y - y) - Math.hypot(q.x - x, q.y - y))[0]; if (!a) return;
    if (a.k === order[i]) { lock = true; S.win(); found.push(a.k); i++; G.goal(i, N); G.pop(a.x, a.y - 30, '📸'); G.msg(a.k, false, 'ok'); if (i >= N) G.end(G.miss < 1 ? 3 : G.miss < 3 ? 2 : 1); else G.later(1500, ask); }
    else { S.no(); if (!found.includes(a.k)) G.miss++; tpSay(a.k); G.pop(a.x, a.y - 30, tpEn(a.k), '#c62828'); G.later(1300, () => !lock && tpSay('c_' + order[i])); }
  };
  G.step = dt => { hintT += dt; };
  G.bot = () => { if (lock || i >= N) return null; const a = A.find(a => a.k === order[i]); return { tap: [a.x, a.y] }; }; G.wrong = () => { if (lock || i >= N) return null; const a = A.find(a => a.k !== order[i]); return { tap: [a.x, a.y] }; };
  G.draw = c => {
    if (!drawn) { drawn = ALL.every(k => tpImg(k).ok); paint(); } // 等動物的圖都載入好，畫一次就好
    c.save(); c.filter = 'none'; c.drawImage(BG, 0, 0, W, H); c.restore(); c.fillStyle = 'rgba(8,40,26,.72)'; c.beginPath(); c.rect(0, 0, W, H); c.moveTo(lens[0] + Rr, lens[1]); c.arc(lens[0], lens[1], Rr, 0, 7); c.closePath(); c.fill('evenodd');
    D.el(c, lens[0], lens[1], Rr, Rr, null, '#263238', 9); D.el(c, lens[0], lens[1], Rr - 6, Rr - 6, null, 'rgba(255,255,255,.5)', 2);
    if (!lock && hintT > (G.hard ? 22 : 11) && i < N) { const a = A.find(a => a.k === order[i]), k = (G.t * 1.2) % 1; D.el(c, a.x, a.y, 20 + k * 40, 20 + k * 40, null, `rgba(255,235,120,${1 - k})`, 5); }
    found.forEach((k, n) => { D.el(c, 26 + n * 42, H - 26, 19, 19, '#fffde7', TP_INK, 2); D.im(c, k, 26 + n * 42, H - 26, 31); });
  };
};

/* ===== 巴西 3：沙灘踢球（球不能落地） ===== */
TPG.ball = G => {
  const { W, H } = G, D = tpD, N = G.hard ? 12 : 10, gy = H * .84, r = Math.max(25, Math.min(40, W * .062)), gv = G.hard ? 620 : 430; let x = W / 2, y = H * .2, vx = 0, vy = 0, n = 0, rot = 0, kick = 0, rest = 1.2, best = 0, face = 0;
  G.goal(0, N); G.msg('ball_do', true);
  G.down = (X, Y) => { if (rest > 0) return; if (Math.hypot(X - x, Y - y) > r * 2) return; if (vy < -90) return; n++; best++; vy = -Math.sqrt(2 * gv * Math.max(120, y - H * .13)); vx = Math.max(-150, Math.min(150, (x - X) * 3.4 + (Math.random() - .5) * (G.hard ? 230 : 120))); kick = .3; tpDrum(1, .8); G.goal(n, N); G.pop(x, y + 10, String(n), '#1565c0'); tpSay('n' + n); face = x; if (n >= N) { S.win(); G.end(G.miss < 2 ? 3 : G.miss < 4 ? 2 : 1); } };
  G.step = dt => { kick = Math.max(0, kick - dt); if (rest > 0) { rest -= dt; if (rest <= 0) { vy = 0; vx = (Math.random() - .5) * 60; } return; } vy += gv * dt; x += vx * dt; y += vy * dt; rot += vx * dt * .03; if (x < r) { x = r; vx = Math.abs(vx); } if (x > W - r) { x = W - r; vx = -Math.abs(vx); } if (y > gy) { y = gy; G.miss++; S.no(); G.msg('drop', false, 'no'); rest = 1.3; y = H * .2; x = W / 2; vx = 0; vy = 0; } };
  G.bot = () => rest <= 0 && vy > 60 && y > H * .5 ? { tap: [x, y], fast: 1 } : null; G.wrong = () => null;
  const kid = (c, X, Y, s, skin, sh, sho, leg) => { c.save(); c.translate(X, Y); c.scale(s, s); D.el(c, 0, 46, 26, 6, 'rgba(120,80,30,.25)'); D.pl(c, [[-7, 18], [-9, 44]], null, skin, 8, 1); D.pl(c, leg ? [[7, 18], [19, 26], [25, 14]] : [[7, 18], [9, 44]], null, skin, 8, 1); D.rr(c, -14, 8, 28, 15, 5, sho, TP_INK, 2); D.pl(c, [[-13, -12], [-24, 2]], null, skin, 7, 1); D.pl(c, [[13, -12], [24, 0]], null, skin, 7, 1); D.rr(c, -14, -18, 28, 29, 8, sh, TP_INK, 2); D.el(c, 0, -31, 14, 14, skin, TP_INK, 2); c.beginPath(); c.arc(0, -34, 14, 3.3, 6.1); c.closePath(); c.fillStyle = '#3e2723'; c.fill(); D.el(c, -5, -30, 1.8, 2.2, TP_INK); D.el(c, 5, -30, 1.8, 2.2, TP_INK); c.beginPath(); c.arc(0, -27, 5, .2, 2.9); c.strokeStyle = TP_INK; c.lineWidth = 1.8; c.stroke(); c.restore(); };
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, H * .5, ['#58c4f2', '#d3f1ff']); c.fillRect(0, 0, W, H); D.el(c, W * .85, H * .13, 26, 26, '#ffe36e'); for (const [a, b] of [[.15, .12], [.55, .08]]) { const X = (W * a + G.t * 6) % (W + 80) - 40; for (const d of [-20, 0, 20]) D.el(c, X + d, H * b, 20, 12, '#fff'); }
    const sy = H * .5; c.beginPath(); c.moveTo(W * .08, sy); c.bezierCurveTo(W * .14, sy - H * .1, W * .2, sy - H * .1, W * .25, sy - H * .05); c.bezierCurveTo(W * .29, sy - H * .32, W * .4, sy - H * .32, W * .46, sy); c.closePath(); c.fillStyle = '#5d8a6a'; c.fill(); c.beginPath(); c.moveTo(W * .3, sy - H * .17); c.bezierCurveTo(W * .32, sy - H * .28, W * .38, sy - H * .27, W * .415, sy - H * .12); c.bezierCurveTo(W * .38, sy - H * .15, W * .35, sy - H * .1, W * .3, sy - H * .17); c.fillStyle = '#8b8f83'; c.fill(); hillz(c, W * .5, sy, W * .62, H * .1, '#7fae86');
    c.fillStyle = D.gr(c, 0, sy, 0, H * .66, ['#1f9ccf', '#5cc9dc']); c.fillRect(0, sy, W, H * .2); c.strokeStyle = '#fff'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); for (let X = 0; X <= W + 12; X += 12) c.lineTo(X, H * (.56 + i * .045) + Math.sin(X / 30 + G.t * (1.6 - i * .3) + i * 2) * 4); c.globalAlpha = .4 + i * .25; c.stroke(); } c.globalAlpha = 1;
    c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * .67); for (let X = 0; X <= W + 14; X += 14) c.lineTo(X, H * .67 + Math.sin(X / 42 + G.t * .7) * 5); c.lineTo(W, H); c.fillStyle = D.gr(c, 0, H * .66, 0, H, ['#f8e0a4', '#efcb7c']); c.fill(); for (let i = 0; i < 40; i++) D.el(c, (i * 71) % W, H * .72 + (i * 37) % (H * .27), 2, 1.4, 'rgba(170,120,50,.35)');
    kid(c, W * .13, H * .71, .8, '#8d5a3a', '#ffd23f', '#1e88e5'); kid(c, W * .88, H * .71, .8, '#c98a5e', '#43a047', '#fff');
    face += (x - face) * .16; D.el(c, x, gy + r + 6, r * (.5 + .5 * y / H), 6, 'rgba(110,70,20,.3)'); kid(c, Math.max(40, Math.min(W - 40, face - 22)), gy - 8, 1.15, '#e0ac82', '#ef5350', '#37474f', kick > 0);
    if (!G.hard && rest <= 0 && vy > 0 && y > H * .42) D.el(c, x, y, r + 7 + Math.sin(G.t * 14) * 2, r + 7 + Math.sin(G.t * 14) * 2, null, '#fff', 4);
    c.save(); c.translate(x, y); c.rotate(rot); D.el(c, 0, 0, r, r, '#fff', TP_INK, 2.6); D.pl(c, [0, 1, 2, 3, 4].map(i => [Math.cos(i * 1.2566 - 1.57) * r * .4, Math.sin(i * 1.2566 - 1.57) * r * .4]), '#2e7d32'); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; D.pl(c, [[Math.cos(a) * r * .4, Math.sin(a) * r * .4], [Math.cos(a) * r * .74, Math.sin(a) * r * .74]], null, TP_INK, 2, 1); D.pl(c, [[Math.cos(a - .28) * r * .92, Math.sin(a - .28) * r * .92], [Math.cos(a) * r * .74, Math.sin(a) * r * .74], [Math.cos(a + .28) * r * .92, Math.sin(a + .28) * r * .92]], '#ffd23f'); } c.restore();
  };
  function hillz(c, a, y, b, h, col) { c.beginPath(); c.moveTo(a, y); c.quadraticCurveTo((a + a + b) / 2, y - h * 2, a + b, y); c.fillStyle = col; c.fill(); }
};

/* ===== 冰島 1：間歇泉（控制溫度，讓熱水噴出來） ===== */
TPG.geyser = G => {
  const { W, H } = G, D = tpD, N = 3, gy = H * .44; let T = .15, P = 0, heat = false, er = 0, hgt = 0, n = 0, sc = [], good = 0, tot = 0, bub = [], drops = [], warn = 0; const band = () => { const m = .62 + (G.hard ? Math.sin(G.t * .7) * .12 : Math.sin(G.t * .35) * .05), w = G.hard ? .1 : .15; return [m - w, m + w]; };
  G.goal(0, N); G.msg('geyser_do', true); let press = false; G.down = () => { press = true; }; G.up = () => { press = false; };
  G.step = dt => { heat = press && !er && warn < 2.2;
    if (er > 0) { er -= dt; const k = 1 - er / 4; for (let i = 0; i < 5; i++) if (k < .7) drops.push({ x: W / 2 + (Math.random() - .5) * 16, y: gy - 6, vx: (Math.random() - .5) * 70, vy: -Math.sqrt(2 * 420 * hgt * (.55 + Math.random() * .45)), r: 4 + Math.random() * 7 }); if (er <= 0) { er = 0; T = .2; P = 0; good = tot = 0; n++; if (n >= N) { G.later(200, () => tpSay('safe')); G.end(Math.round(sc.reduce((a, b) => a + b, 0) / sc.length)); } else G.msg('geyser_do', true); } }
    else { T = Math.max(0, Math.min(1.05, T + (heat ? .34 : -.24) * dt * (G.hard ? 1.25 : 1))); const b = band(), ok = T > b[0] && T < b[1]; if (T > b[0] - .1 || P > 0) { tot += dt; if (ok) good += dt; } if (ok) P += dt / (G.hard ? 6 : 4.6); else P = Math.max(0, P - dt * .05); warn = Math.max(0, warn - dt); if (T >= 1 && !warn) { warn = 3; G.miss++; P = Math.max(0, P - .25); S.no(); G.msg('too_hot', false, 'no'); T = .8; } else if (P > .15 && T < b[0] - .22 && !warn) { warn = 4; G.msg('too_cold', false, 'no'); }
      if (P >= 1) { const q = good / Math.max(.1, tot); hgt = (H * .32) * (.6 + q * .4); G.m = Math.round(15 + q * 15); sc.push(q > .72 ? 3 : q > .45 ? 2 : 1); er = 4; S.win(); tpDrum(0, 1); G.msg('boom', false, 'ok'); G.goal(n + 1, N); G.pop(W * .74, H * .16, G.m + ' m', '#1565c0'); } }
    if (Math.random() < dt * (2 + T * 26)) bub.push({ x: W / 2 + (Math.random() - .5) * W * .34, y: H * .8, r: 2 + Math.random() * 4 * T + 1, c: 0 });
    for (const q of bub) { q.y -= (40 + T * 90) * dt; if (q.y < H * .7) q.x += (W / 2 + (q.x - W / 2) * .2 - q.x) * dt * 6; } bub = bub.filter(q => q.y > gy + 4); for (const d of drops) { d.vy += 420 * dt; d.x += d.vx * dt; d.y += d.vy * dt; } drops = drops.filter(d => d.y < gy + 4);
  };
  G.bot = () => { const b = band(), m = (b[0] + b[1]) / 2; return { hold: !er && T < m ? 1 : 0, at: [W / 2, H * .9] }; }; G.wrong = () => ({ hold: !er && !warn ? 1 : 0, at: [W / 2, H * .9] });
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, gy, ['#9cc7e8', '#eaf5fb']); c.fillRect(0, 0, W, gy); D.pl(c, [[0, gy], [W * .12, gy - H * .13], [W * .22, gy - H * .08], [W * .34, gy - H * .17], [W * .5, gy - H * .05], [W * .7, gy - H * .14], [W * .86, gy - H * .07], [W, gy - H * .12], [W, gy]], '#8ba3b5'); D.pl(c, [[W * .28, gy - H * .125], [W * .34, gy - H * .17], [W * .4, gy - H * .13], [W * .36, gy - H * .12], [W * .33, gy - H * .135]], '#fff');
    c.fillStyle = D.gr(c, 0, gy, 0, H, ['#8a6b4f', '#5c4433', '#3b2b25']); c.fillRect(0, gy, W, H); D.rr(c, 0, gy - 5, W, 12, 0, '#a5a05a'); for (let i = 0; i < 24; i++) D.el(c, (i * 89) % W, gy + 26 + (i * 41) % (H * .3), 5 + i % 5, 4, 'rgba(255,230,190,.12)');
    c.fillStyle = D.gr(c, 0, H * .84, 0, H, ['#ff8a2b', '#d32f2f']); c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * .88); for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, H * .88 + Math.sin(x / 26 + G.t * 2) * 5 - (heat ? 5 : 0)); c.lineTo(W, H); c.fill();
    const wc = T < .4 ? '#4fb3e8' : T < .8 ? '#5cc7d8' : '#ff9d6b'; c.beginPath(); c.moveTo(W / 2 - 24, gy); c.lineTo(W / 2 - 9, gy + 24); c.lineTo(W / 2 - 9, H * .62); c.bezierCurveTo(W * .2, H * .64, W * .2, H * .82, W * .32, H * .82); c.lineTo(W * .68, H * .82); c.bezierCurveTo(W * .8, H * .82, W * .8, H * .64, W / 2 + 9, H * .62); c.lineTo(W / 2 + 9, gy + 24); c.lineTo(W / 2 + 24, gy); c.closePath(); c.fillStyle = wc; c.fill(); c.strokeStyle = '#2d1f1a'; c.lineWidth = 3; c.stroke();
    for (const q of bub) D.el(c, q.x, q.y, q.r, q.r, 'rgba(255,255,255,.75)');
    const dome = er ? 0 : Math.max(0, P - .55) / .45; if (dome > 0) { c.beginPath(); c.ellipse(W / 2, gy, 24 + dome * 16, dome * 26, 0, Math.PI, 0); c.fillStyle = 'rgba(66,190,235,.9)'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.stroke(); }
    if (er > 0) { const k = 1 - er / 4, h = hgt * Math.min(1, k * 5) * (k > .65 ? Math.max(0, 1 - (k - .65) * 3) : 1); D.pl(c, [[W / 2 - 11, gy], [W / 2 - 20, gy - h], [W / 2 + 20, gy - h], [W / 2 + 11, gy]], 'rgba(235,250,255,.85)'); for (let i = 0; i < 5; i++) D.el(c, W / 2 + Math.sin(G.t * 4 + i * 2) * 26, gy - h + i * 7, 22, 17, 'rgba(255,255,255,.6)'); }
    for (const d of drops) D.el(c, d.x, d.y, d.r * .6, d.r * .6, 'rgba(255,255,255,.85)'); for (let i = 0; i < 3; i++) { const k = (G.t * .4 + i / 3) % 1; D.el(c, W / 2 + Math.sin(k * 5 + i) * 10, gy - 10 - k * 46, 8 + k * 15, 6 + k * 10, `rgba(255,255,255,${.5 * (1 - k) * (.3 + T)})`); }
    // 繩子和遊客
    for (const x of [.08, .2, .8, .92]) D.rr(c, W * x - 2, gy - 28, 5, 28, 1, '#6d4c41'); for (const [a, b] of [[.08, .2], [.8, .92]]) { c.beginPath(); c.moveTo(W * a, gy - 24); c.quadraticCurveTo(W * (a + b) / 2, gy - 12, W * b, gy - 24); c.strokeStyle = '#e53935'; c.lineWidth = 3; c.stroke(); } D.tx(c, tmAvatar(), W * .1, gy - 32, 26, '#000'); D.tx(c, '🧒', W * .9, gy - 32, 24, '#000');
    // 高度尺
    D.pl(c, [[W * .665, gy], [W * .665, gy - H * .32]], null, '#546e7a', 2, 1); for (let m = 0; m <= 30; m += 10) { const y = gy - H * .32 * (m / 30) * .98; D.pl(c, [[W * .65, y], [W * .665, y]], null, '#546e7a', 2, 1); if (m) D.tx(c, m + ' m', W * .675, y + 4, 11, '#37474f', 'left'); }
    // 溫度計
    const tx = W * .92, t0 = H * .8, t1 = gy + 26, y = v => t0 - (t0 - t1) * v, b = band(); D.rr(c, tx - 13, t1 - 8, 26, t0 - t1 + 22, 13, '#fff', TP_INK, 2.4); D.rr(c, tx - 9, y(Math.min(1, b[1])), 18, y(b[0]) - y(Math.min(1, b[1])), 4, '#81c784'); D.rr(c, tx - 4, y(Math.min(1, T)), 8, t0 - y(Math.min(1, T)) + 6, 4, T > b[1] ? '#e53935' : T > b[0] ? '#2e7d32' : '#1e88e5'); D.pl(c, [[tx - 28, y(Math.min(1, T)) - 7], [tx - 15, y(Math.min(1, T))], [tx - 28, y(Math.min(1, T)) + 7]], '#ffd23f', TP_INK, 2);
    // 壓力
    const px = W * .08; D.rr(c, px - 13, t1 - 8, 26, t0 - t1 + 22, 13, '#fff', TP_INK, 2.4); const ph = (t0 - t1 + 14) * Math.min(1, er ? er / 4 : P); D.rr(c, px - 9, t0 + 10 - ph, 18, ph, 8, '#ab47bc'); D.tx(c, '壓力', px + (W < 420 ? 6 : 0), t0 + 30, 12, '#fff'); D.tx(c, '溫度', tx, t0 + 30, 12, '#fff');
    D.rr(c, W / 2 - 92, H - 44 + (heat ? 3 : 0), 184, 36, 18, heat ? '#bf360c' : '#ff7043', '#7f1d08', 3); D.tx(c, '🔥 Heat 加熱（按住）', W / 2, H - 20 + (heat ? 3 : 0), 16, '#fff');
  };
};

/* ===== 冰島 2：拍極光（先選地點，再等雲走開、不要動） ===== */
TPG.aurora = G => {
  const { W, H } = G, D = tpD, N = 3; let ph = 0, hold = 0, press = false, shots = [], acc = 0, flash = 0, sp = G.hard ? 1.35 : 1, note = 0, sky = 0;
  const CL = Array.from({ length: G.hard ? 3 : 2 }, (_, i) => ({ x: W * (i * .62 - .1), y: H * (.17 + i * .1), v: 30 + i * 13, s: 1 + i * .12 })); const pow = () => .5 + .5 * Math.sin(G.t * .85 * sp - 1.2), clr = () => { const fx = W / 2, fw = W * .28; let k = 0; for (const q of CL) k = Math.max(k, Math.max(0, 1 - Math.max(0, Math.abs(q.x - fx) - 62 * q.s - fw * .22) / 40)); return 1 - k; };
  const ui = () => { G.ui.innerHTML = ph === 0 ? `<div class="tpask"><b>${tpT('where')}</b><div class="tpopts col">${shuffle([['w_city', '🌃'], ['w_cloud', '☁️'], ['w_dark', '🌌']]).map(o => `<button class="btn ghost" data-k="${o[0]}">${o[1]} ${esc(tpEn(o[0]))}${G.hard ? '' : `<span class="zb">${tpZh(o[0])}</span>`}</button>`).join('')}</div></div>` : ''; };
  G.ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || ph) return; e.stopPropagation(); if (b.dataset.k === 'w_dark') { S.ok(); ph = 1; ui(); G.msg('aurora_do'); } else { S.no(); G.miss++; b.disabled = true; G.msg('w_no', false, 'no'); } }; G.goal(0, N); G.msg('where'); ui();
  G.down = () => { if (ph === 1 && !press) { press = true; hold = 0; acc = 0; } };
  const done = () => { press = false; const q = acc / Math.max(.01, hold); if (hold < 1.5) { if (hold > .25) G.msg('still'); return; } if (q < .34) { S.no(); G.miss++; G.msg(clr() < .5 ? 'cloudy' : 'dim', false, 'no'); return; } flash = 1; const cv = document.createElement('canvas'), k = 150 / (W * .56); cv.width = 150; cv.height = Math.round(H * .44 * k); cv.getContext('2d').drawImage(G.cv, W * .22 * G.D, H * .1 * G.D, W * .56 * G.D, H * .44 * G.D, 0, 0, cv.width, cv.height); shots.push([cv, q]); S.win(); G.goal(shots.length, N); G.msg('nice_photo', false, 'ok'); if (shots.length >= N) { const a = shots.reduce((s, x) => s + x[1], 0) / N; G.end((a > .62 ? 3 : a > .45 ? 2 : 1) - (G.miss > 3 ? 1 : 0)); } };
  G.up = () => { if (press) done(); };
  G.step = dt => { for (const q of CL) { q.x += q.v * sp * dt; if (q.x > W + 110) { q.x = -110 - Math.random() * 60; q.y = H * (.12 + Math.random() * .28); } } flash = Math.max(0, flash - dt * 2); if (press) { hold += dt; acc += dt * pow() * clr(); if (hold >= 1.8) done(); } };
  G.bot = () => { if (!ph) return { el: '#tpUi [data-k="w_dark"]' }; if (press) return { hold: 1, at: [W / 2, H * .9] }; const nxt = .5 + .5 * Math.sin((G.t + 1) * .85 * sp - 1.2); return pow() > .6 && nxt > .75 && clr() > .9 ? { hold: 1, at: [W / 2, H * .9] } : { hold: 0 }; }; G.wrong = () => !ph ? { el: '#tpUi [data-k="w_city"]:not([disabled])' } : null;
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, H, ['#060b26', '#10224a', '#1d3a5f']); c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const a = .4 + .6 * Math.abs(Math.sin(G.t * 1.3 + i)); c.fillStyle = `rgba(255,255,255,${a * .8})`; c.fillRect((i * 137) % W, (i * 71) % (H * .62), i % 7 ? 1.6 : 2.6, i % 7 ? 1.6 : 2.6); }
    const p = .12 + pow() * .88; c.save(); c.globalCompositeOperation = 'lighter'; for (let b = 0; b < 3; b++) for (let x = -10; x < W + 10; x += 5) { const u = x / W * 6 + b * 1.9, y = H * (.4 - b * .09) + Math.sin(u + G.t * .5) * H * .055 + Math.sin(u * 2.3 - G.t * .7) * H * .025, h = H * (.22 + .1 * Math.sin(u * 1.7 + G.t)), k = p * (.5 - b * .09) * (.55 + .45 * Math.sin(u * 5 + G.t * 2.2)), g = c.createLinearGradient(0, y - h, 0, y + 10); g.addColorStop(0, `rgba(150,90,230,0)`); g.addColorStop(.4, `rgba(130,110,240,${k * .45})`); g.addColorStop(.85, `rgba(70,255,150,${k})`); g.addColorStop(1, 'rgba(70,255,150,0)'); c.fillStyle = g; c.fillRect(x, y - h, 6, h + 10); } c.restore();
    for (const q of CL) { c.globalAlpha = .93; for (const [a, b, r] of [[-44, 6, 26], [-16, -8, 34], [20, -4, 32], [48, 8, 24], [0, 12, 40]]) D.el(c, q.x + a * q.s, q.y + b, r * q.s, r * .62 * q.s, '#3b4a68'); c.globalAlpha = 1; }
    D.pl(c, [[0, H * .72], [W * .14, H * .6], [W * .26, H * .67], [W * .42, H * .53], [W * .56, H * .66], [W * .74, H * .56], [W * .88, H * .66], [W, H * .6], [W, H], [0, H]], '#0f1f38'); D.pl(c, [[W * .36, H * .575], [W * .42, H * .53], [W * .47, H * .575], [W * .43, H * .57], [W * .4, H * .585]], '#8fa9c9'); c.fillStyle = D.gr(c, 0, H * .72, 0, H, ['#1c3b52', '#0c1a2c']); c.fillRect(0, H * .72, W, H); c.globalAlpha = .25 * p; c.fillStyle = '#5dffa4'; for (let i = 0; i < 12; i++) c.fillRect(W * .1 + (i * 61) % (W * .8), H * (.75 + i * .016), 60, 2); c.globalAlpha = 1;
    D.rr(c, W * .1, H * .69, 44, 24, 2, '#7a1f2b', '#0b1322', 2); D.pl(c, [[W * .1 - 5, H * .69], [W * .1 + 22, H * .65], [W * .1 + 49, H * .69]], '#263a57', '#0b1322', 2); D.rr(c, W * .1 + 8, H * .705, 9, 9, 1, '#ffd98a'); D.tx(c, tmAvatar(), W * .82, H * .8, 28, '#000');
    if (ph) { const x = W * .22, y = H * .1, w = W * .56, h = H * .44, q = clr() * pow(), col = q > .5 ? '#69f0ae' : q > .3 ? '#ffd54f' : '#fff'; c.strokeStyle = col; c.lineWidth = 4; for (const [a, b, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { c.beginPath(); c.moveTo(a + dx * 26, b); c.lineTo(a, b); c.lineTo(a, b + dy * 26); c.stroke(); } if (press) { D.rr(c, x, y + h + 8, w, 9, 4, 'rgba(255,255,255,.25)'); D.rr(c, x, y + h + 8, w * Math.min(1, hold / 1.8), 9, 4, col); }
      const by = H - 40; D.el(c, W / 2, by, 32, 32, '#fff', '#90a4ae', 4); D.el(c, W / 2, by, press ? 20 : 25, press ? 20 : 25, '#e53935'); D.tx(c, '按住 Hold', W / 2 + 40, by + 6, 15, '#fff', 'left'); }
    shots.forEach((s, i) => { const w = Math.min(62, W * .15), h = w * s[0].height / s[0].width; D.rr(c, 10 + i * (w + 8), H - h - 18, w + 6, h + 10, 3, '#fff'); c.drawImage(s[0], 13 + i * (w + 8), H - h - 15, w, h); });
    if (flash) { c.fillStyle = `rgba(255,255,255,${flash})`; c.fillRect(0, 0, W, H); }
  };
};

/* ===== 冰島 3：救海鸚寶寶（聽位置：後面、下面、旁邊、裡面、中間、上面） ===== */
TPG.puffin = G => {
  const { W, H } = G, D = tpD, N = G.hard ? 6 : 5, u = Math.min(W / 390, 1.5), P = { p_behind: [.288, .455], p_under: [.31, .735], p_next: [.845, .435], p_in: [.80, .885], p_between: [.545, .665], p_on: [.53, .4], p_front: [.09, .665] };
  const order = shuffle(Object.keys(P)).slice(0, N); let i = 0, lock = false, lit = null, got = 0, phase = 'night', fly = [], st = null, hintT = 0, sel = null; const ask = () => { lock = false; hintT = 0; G.msg(order[i]); }; G.goal(0, N); G.later(400, ask); G.again = () => phase === 'night' && tpSay(order[i]);
  G.down = (x, y) => {
    st = [x, y]; if (phase !== 'night' || lock) return; const b = Object.keys(P).map(k => [k, Math.hypot(P[k][0] * W - x, P[k][1] * H - y)]).sort((a, b) => a[1] - b[1])[0]; lit = [x, y]; if (b[1] > 52 * u) return;
    if (b[0] === order[i]) { lock = true; S.win(); sel = b[0]; got++; G.goal(got, N); G.msg('got', false, 'ok'); G.later(1500, () => { sel = null; i++; if (i >= N) dawn(); else ask(); }); } else { S.no(); G.miss++; G.pop(x, y - 20, '✕', '#c62828'); G.later(500, () => !lock && tpSay(order[i])); }
  };
  const dawn = () => { phase = 'day'; lit = null; G.msg('cliff'); G.goal(0, 3); fly = [0, 1, 2].map(k => ({ x: W * (.28 + k * .22), y: H * .74, s: 0 })); };
  G.up = (x, y) => { if (phase !== 'day' || !st) return; if (st[1] - y > 40) { const f = fly.filter(f => !f.s).sort((a, b) => Math.abs(a.x - st[0]) - Math.abs(b.x - st[0]))[0]; if (f) { f.s = 1; f.t = 0; f.x0 = f.x; f.dx = (x - st[0]) * .4 + 30; S.ok(); const n = fly.filter(f => f.s).length; G.goal(n, 3); tpSay('n' + n); if (n >= 3) { G.later(1100, () => G.msg('bye')); G.later(2600, () => G.end(G.miss < 1 ? 3 : G.miss < 3 ? 2 : 1)); } } } st = null; };
  G.step = dt => { hintT += dt; for (const f of fly) if (f.s) f.t += dt; };
  G.bot = () => { if (phase === 'day') { const f = fly.find(f => !f.s); return f ? { swipe: [[f.x, f.y], [f.x + 6, f.y - 110]] } : null; } if (lock || i >= N) return null; return { tap: [P[order[i]][0] * W, P[order[i]][1] * H] }; }; G.wrong = () => { if (phase === 'day' || lock || i >= N) return null; const k = Object.keys(P).find(k => k !== order[i]); return { tap: [P[k][0] * W, P[k][1] * H] }; };
  const X = v => v * W, Y = v => v * H;
  const house = (c, x, y, w, h, col, ro) => { D.rr(c, x, y, w, h, 2, col, TP_INK, 2.2); c.strokeStyle = 'rgba(0,0,0,.13)'; c.lineWidth = 1.4; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(x, y + h * i / 7); c.lineTo(x + w, y + h * i / 7); c.stroke(); } D.pl(c, [[x - 7, y + 2], [x + w / 2, y - h * .6], [x + w + 7, y + 2]], ro, TP_INK, 2.2); D.rr(c, x + w * .14, y + h * .24, w * .22, h * .3, 2, '#ffe9a0', '#fff', 2.6); D.rr(c, x + w * .62, y + h * .34, w * .24, h * .66, 2, '#fff', TP_INK, 1.8); };
  const eyes = (c, k) => { const x = X(P[k][0]), y = Y(P[k][1]), b = Math.sin(G.t * 1.3 + k.length * 3) > .96; if (sel === k) return; if (b) return; for (const s of [-5, 5]) { D.el(c, x + s * u, y, 3.6 * u, 3.6 * u, '#fff'); D.el(c, x + s * u, y, 1.7 * u, 1.7 * u, '#111'); } };
  G.draw = c => {
    if (phase === 'day') {
      c.fillStyle = D.gr(c, 0, 0, 0, H * .55, ['#ffd9a8', '#cdeaff']); c.fillRect(0, 0, W, H); D.el(c, W * .8, H * .2, 26, 26, '#fff2b8'); c.fillStyle = D.gr(c, 0, H * .42, 0, H, ['#3c93c2', '#1c5f8d']); c.fillRect(0, H * .42, W, H); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2.4; for (let i = 0; i < 9; i++) { c.beginPath(); for (let x = 0; x <= W + 14; x += 14) c.lineTo(x, H * (.46 + i * .035) + Math.sin(x / 26 + G.t + i) * 3); c.stroke(); } D.pl(c, [[W * .02, H * .42], [W * .08, H * .33], [W * .17, H * .35], [W * .22, H * .42]], '#55715d');
      D.pl(c, [[0, H * .72], [W * .2, H * .69], [W * .5, H * .72], [W * .8, H * .68], [W, H * .71], [W, H], [0, H]], '#6fa04e', '#48702f', 3); c.fillStyle = '#58863c'; for (let i = 0; i < 40; i++) c.fillRect((i * 53) % W, H * .75 + (i * 29) % (H * .24), 3, 8);
      for (const f of fly) { if (!f.s) { D.rr(c, f.x - 30, f.y + 14, 60, 38, 3, '#c99257', TP_INK, 2.4); D.pl(c, [[f.x - 30, f.y + 16], [f.x - 44, f.y + 4], [f.x - 18, f.y + 12]], '#dba96f', TP_INK, 2); D.pl(c, [[f.x + 30, f.y + 16], [f.x + 44, f.y + 4], [f.x + 18, f.y + 12]], '#dba96f', TP_INK, 2); D.im(c, 'puffling', f.x, f.y + Math.sin(G.t * 5 + f.x) * 2, 56); D.rr(c, f.x - 31, f.y + 24, 62, 30, 3, '#c99257', TP_INK, 2.4); } else { const k = Math.min(1, f.t / 1.9), x = f.x0 + f.dx * k * 2, y = f.y - 190 * k * (1.5 - k * .5) * (H / 440), s = 56 * (1 - k * .62), wy = Math.sin(f.t * 26) * 10 * (1 - k * .5); D.pl(c, [[x - s * .22, y], [x - s * .72, y - wy], [x - s * .2, y + s * .2]], '#37474f', TP_INK, 1.8); D.pl(c, [[x + s * .22, y], [x + s * .72, y - wy], [x + s * .2, y + s * .2]], '#37474f', TP_INK, 1.8); D.im(c, 'puffling', x, y, s); } }
      if (fly.some(f => !f.s)) { const k = (G.t * .9) % 1; D.tx(c, '⬆️', W / 2, H * .62 - k * 40, 30, '#000'); } return;
    }
    c.fillStyle = D.gr(c, 0, 0, 0, H * .5, ['#0f1b3d', '#2d4672']); c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect((i * 131) % W, (i * 47) % (H * .24), 1.8, 1.8); } D.el(c, W * .62, H * .1, 15, 15, '#fff6d5'); D.pl(c, [[0, Y(.34)], [X(.2), Y(.2)], [X(.36), Y(.3)], [X(.6), Y(.17)], [X(.86), Y(.3)], [W, Y(.24)], [W, Y(.5)], [0, Y(.5)]], '#24395c');
    c.fillStyle = D.gr(c, 0, Y(.36), 0, H, ['#4b6b57', '#3a5748']); c.fillRect(0, Y(.38), W, H); c.fillStyle = '#5b6170'; c.fillRect(0, Y(.735), W, Y(.075)); c.setLineDash([16, 14]); D.pl(c, [[0, Y(.772)], [W, Y(.772)]], null, 'rgba(255,255,255,.5)', 2.4, 1); c.setLineDash([]); c.fillStyle = D.gr(c, 0, Y(.84), 0, H, ['#1f4a70', '#12304d']); c.fillRect(0, Y(.84), W, H); D.rr(c, 0, Y(.82), W, Y(.03), 0, '#8a8f9c');
    // 紅房子（後面）
    if (sel !== 'p_behind') { D.im(c, 'puffling', X(.288), Y(.455) + 4 * u + Math.sin(G.t * 3) * u, 38 * u); D.el(c, X(.288), Y(.455) + 4 * u, 17 * u, 20 * u, 'rgba(14,20,50,.22)'); } if (sel === 'p_behind') D.im(c, 'puffling', X(.3), Y(.445), 42 * u); house(c, X(.035), Y(.41), X(.225), Y(.12), '#d8453b', '#4a3a45');
    // 牆（上面）
    for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) D.rr(c, X(.42) + q * X(.038) + (r % 2 ? 5 : 0), Y(.44) + r * Y(.03), X(.036), Y(.028), 3, ['#8d93a1', '#7c8291', '#9aa0ad'][(q + r) % 3], '#4b5060', 1.4);
    // 教堂（旁邊）
    const cx = X(.705); D.rr(c, cx - X(.075), Y(.37), X(.15), Y(.15), 2, '#f4f6f8', TP_INK, 2.2); D.pl(c, [[cx - X(.09), Y(.375)], [cx, Y(.29)], [cx + X(.09), Y(.375)]], '#b8423a', TP_INK, 2.2); D.rr(c, cx - 11 * u, Y(.235), 22 * u, Y(.085), 2, '#f4f6f8', TP_INK, 2.2); D.pl(c, [[cx - 14 * u, Y(.24)], [cx, Y(.165)], [cx + 14 * u, Y(.24)]], '#b8423a', TP_INK, 2.2); D.pl(c, [[cx, Y(.165)], [cx, Y(.125)]], null, '#fff', 3, 1); D.pl(c, [[cx - 6, Y(.14)], [cx + 6, Y(.14)]], null, '#fff', 3, 1); D.rr(c, cx - 9 * u, Y(.445), 18 * u, Y(.075), 8, '#7a4a35', TP_INK, 2); for (const s of [-1, 1]) D.rr(c, cx + s * X(.052) - 5 * u, Y(.41), 10 * u, Y(.05), 5, '#ffe9a0', TP_INK, 1.6);
    // 黃房子（前面）
    house(c, X(.02), Y(.57), X(.2), Y(.1), '#f2b93b', '#33506b'); D.rr(c, X(.03), Y(.675), X(.16), 6 * u, 3, 'rgba(0,0,0,.25)');
    // 桶子（中間）
    for (const s of [-1, 1]) { const x = X(.545) + s * 34 * u, y = Y(.655); D.rr(c, x - 14 * u, y - 20 * u, 28 * u, 40 * u, 7, '#3f7fb5', TP_INK, 2.2); D.rr(c, x - 14 * u, y - 10 * u, 28 * u, 5, 0, '#dfe7ee'); D.rr(c, x - 14 * u, y + 7 * u, 28 * u, 5, 0, '#dfe7ee'); D.el(c, x, y - 20 * u, 14 * u, 5 * u, '#5c9ccf', TP_INK, 2.2); }
    // 路燈
    D.rr(c, X(.93), Y(.5), 5 * u, Y(.24), 1, '#2b3140'); D.el(c, X(.93) + 2, Y(.5), 9 * u, 7 * u, '#ffe9a0', TP_INK, 2); { const g = c.createRadialGradient(X(.93), Y(.51), 4, X(.93), Y(.55), W * .2); g.addColorStop(0, 'rgba(255,230,140,.5)'); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.fillRect(X(.7), Y(.3), W * .3, H * .45); }
    // 車（下面）
    const kx = X(.31), ky = Y(.735); D.rr(c, kx - 46 * u, ky - 6 * u, 92 * u, 16 * u, 6, 'rgba(8,10,20,.6)'); if (sel === 'p_under') D.im(c, 'puffling', kx, ky + 2 * u, 34 * u); eyes(c, 'p_under'); D.pl(c, [[kx - 30 * u, ky - 32 * u], [kx - 20 * u, ky - 52 * u], [kx + 18 * u, ky - 52 * u], [kx + 32 * u, ky - 32 * u]], '#e9eef2', TP_INK, 2.2); D.pl(c, [[kx - 23 * u, ky - 33 * u], [kx - 16 * u, ky - 47 * u], [kx - 2 * u, ky - 47 * u], [kx - 2 * u, ky - 33 * u]], '#7fb5d8', TP_INK, 1.6); D.pl(c, [[kx + 3 * u, ky - 33 * u], [kx + 3 * u, ky - 47 * u], [kx + 15 * u, ky - 47 * u], [kx + 25 * u, ky - 33 * u]], '#7fb5d8', TP_INK, 1.6); D.rr(c, kx - 48 * u, ky - 34 * u, 96 * u, 24 * u, 8, '#2fa38a', TP_INK, 2.2); for (const s of [-30, 30]) { D.el(c, kx + s * u, ky - 5 * u, 11 * u, 13 * u, '#22262f', TP_INK, 2); D.el(c, kx + s * u, ky - 5 * u, 4.5 * u, 5.5 * u, '#cfd8dc'); }
    // 船（裡面）
    const bx = X(.8), by = Y(.9) + Math.sin(G.t * 1.5) * 2; D.pl(c, [[bx - 12 * u, by - 12 * u], [bx - 12 * u, by - 60 * u]], null, '#6d4c41', 4, 1); if (sel === 'p_in') D.im(c, 'puffling', X(.8), Y(.875), 40 * u); eyes(c, 'p_in'); D.pl(c, [[bx - 62 * u, by - 9 * u], [bx + 62 * u, by - 9 * u], [bx + 44 * u, by + 21 * u], [bx - 42 * u, by + 21 * u]], '#c44536', TP_INK, 2.4); D.pl(c, [[bx - 58 * u, by - 1 * u], [bx + 58 * u, by - 1 * u]], null, '#fff', 4, 1);
    for (const k of ['p_next', 'p_between', 'p_on', 'p_front']) { if (sel === k) D.im(c, 'puffling', X(P[k][0]), Y(P[k][1]), 42 * u); else { D.im(c, 'puffling', X(P[k][0]), Y(P[k][1]) + 5 * u + Math.sin(G.t * 3 + k.length) * u, 38 * u); D.el(c, X(P[k][0]), Y(P[k][1]) + 5 * u, 17 * u, 20 * u, 'rgba(14,20,50,.22)'); } }
    if (sel) D.el(c, X(P[sel][0]), Y(P[sel][1]), 34 * u + Math.sin(G.t * 9) * 3, 34 * u + Math.sin(G.t * 9) * 3, null, '#ffeb8a', 5);
    if (lit && !sel) { const g = c.createRadialGradient(lit[0], lit[1], 4, lit[0], lit[1], 60); g.addColorStop(0, 'rgba(255,245,180,.55)'); g.addColorStop(1, 'rgba(255,245,180,0)'); c.fillStyle = g; c.fillRect(lit[0] - 60, lit[1] - 60, 120, 120); }
    if (!lock && hintT > (G.hard ? 24 : 13) && i < N) { const k = (G.t * 1.2) % 1, p = P[order[i]]; D.el(c, X(p[0]), Y(p[1]), 18 + k * 30, 18 + k * 30, null, `rgba(255,235,120,${1 - k})`, 5); }
    for (let k = 0; k < got; k++) D.im(c, 'puffling', 22 + k * 30, 24, 28);
  };
};
