/* 【trip/games.js】環遊世界：遊戲的共用部分，和日本、埃及的當地遊戲（每國 3 個，玩法都不一樣） */
/* 一個遊戲 = TPG[代號](G)：設定 G.draw(畫面)、G.step(每一格)、G.down/move/up(手指)、G.bot(自動測試用：下一步要做什麼)。
   G.W、G.H 是畫面大小；G.hard 是挑戰模式；G.goal(完成, 全部) 更新進度；G.end(星星) 結束。 */
const TPG = {};
let tpG = null;
const tpEn = k => (TPS[k] || ['', ''])[0], tpZh = k => (TPS[k] || ['', ''])[1];
const tpSay = k => { if (TPS[k]) speak(TPS[k][0], 'tp_' + k); };
const tpHard = () => get('kg_trip_lv', 'easy') === 'hard';
function tpStop() { if (tpG) { tpG.dead = true; cancelAnimationFrame(tpG.raf); tpG = null; } }
function tpStart(id, box, onEnd) {
  tpStop(); // 畫面大小：手機上剛好放在上面的標題和下面的分頁中間，不用捲動
  const W0 = Math.min(box.clientWidth, 820), room = Math.max(190, innerHeight - (box.getBoundingClientRect().top + scrollY) - $('nav').offsetHeight - 16), low = room < 330, // 手機橫放很矮：照 330 高來畫，再整個縮小
    W = Math.round(low ? W0 * 330 / room : W0), H = low ? 330 : Math.round(Math.max(330, Math.min(room, W < 560 ? W * 1.35 : W * .68, 560))), D = Math.min(2, window.devicePixelRatio || 1);
  box.innerHTML = `<canvas id="tpCv" width="${W * D}" height="${H * D}" style="aspect-ratio:${W}/${H}"></canvas><div id="tpUi"></div>`;
  const cv = $('tpCv'), c = cv.getContext('2d'); c.scale(D, D);
  const G = tpG = { id, W, H, c, cv, D, ui: $('tpUi'), hard: tpHard(), t: 0, miss: 0, dead: false, over: false };
  G.msg = (k, quiet, cls) => { const m = $('tpMsg'); if (m) { m.innerHTML = `${esc(tpEn(k))}<span class="zb">${esc(tpZh(k))}</span>`; m.className = 'tpmsg ' + (cls || ''); } if (!quiet) tpSay(k); };
  G.goal = (n, all) => { const g = $('tpGoal'); if (g) g.innerHTML = Array.from({ length: all }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); };
  G.end = s => { if (G.over) return; G.over = true; setTimeout(() => { if (!G.dead) { tpStop(); onEnd(Math.max(1, Math.min(3, s))); } }, 900); };
  G.later = (ms, f) => setTimeout(() => { if (!G.dead) f(); }, ms);
  G.pops = []; G.pop = (x, y, s, col) => G.pops.push({ x, y, s, col: col || '#2f9a3c', t: 0 });
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  let held = null;
  cv.addEventListener('pointerdown', e => { if ((held != null && held !== e.pointerId) || G.over) return; held = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); if (G.down) G.down(...pt(e)); });
  cv.addEventListener('pointermove', e => { if (held === e.pointerId) { if (G.move) G.move(...pt(e)); } else if (held == null && G.hover) G.hover(...pt(e)); });
  const up = e => { if (held !== e.pointerId) return; held = null; if (G.up && !G.over) G.up(...pt(e)); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture', up);
  TPG[id](G);
  let last = performance.now();
  const loop = now => {
    if (G.dead) return; if (!cv.isConnected) { G.dead = true; return; }
    G.raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (cv.offsetParent === null) { tpStop(); const r = $('tps'); if (r) r.classList.remove('playing'); tpView = 'hub'; return; } // 換到別的分頁：這一局不算，回來從地圖再玩
    if (document.hidden) return; // 切到別的 App 就暫停
    G.t += dt; if (G.step && !G.over) G.step(dt);
    c.save(); c.clearRect(0, 0, W, H); G.draw(c); c.restore();
    G.pops = G.pops.filter(p => (p.t += dt) < 1.1);
    for (const p of G.pops) { c.save(); c.globalAlpha = Math.min(1, 2.2 - p.t * 2); c.font = '800 24px Fredoka,"Noto Sans TC",sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = '#fff'; c.fillStyle = p.col; const y = p.y - p.t * 40; c.strokeText(p.s, p.x, y); c.fillText(p.s, p.x, y); c.restore(); }
  };
  G.raf = requestAnimationFrame(loop); return G;
}
/* ---- 畫圖小工具 ---- */
const tpD = {
  rr(c, x, y, w, h, r, f, s, lw) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } },
  el(c, x, y, a, b, f, s, lw, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot || 0, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } },
  pl(c, p, f, s, lw, open) { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (!open) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.lineJoin = c.lineCap = 'round'; c.stroke(); } },
  gr(c, x0, y0, x1, y1, st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; },
  tx(c, s, x, y, z, f, al, st) { c.font = `800 ${z}px Fredoka,"Noto Sans TC",sans-serif`; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; if (st) { c.lineWidth = z / 5; c.strokeStyle = st; c.lineJoin = 'round'; c.strokeText(s, x, y); } c.fillStyle = f; c.fillText(s, x, y); },
  im(c, k, x, y, s, flip, rot) { const m = tpImg(k); if (!m.ok) return; c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (flip) c.scale(-1, 1); c.drawImage(m.c, -s / 2, -s / 2, s, s); c.restore(); }
};
const TP_INK = '#3a2f4d';

/* ===== 日本 1：迴轉壽司（聽點菜，拿對的盤子） ===== */
function tpSushi(c, k, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s); const D = tpD;
  if (k === 'cucumber') { for (const [a, b] of [[-14, 1], [13, 1], [0, -9]]) { D.el(c, a, b + 4, 12, 9, '#1b3b2a'); D.el(c, a, b, 12, 8, '#234d37', TP_INK, 1.2); D.el(c, a, b, 9, 6, '#fff'); D.el(c, a, b, 4, 2.8, '#7cb342', '#33691e', 1); } c.restore(); return; }
  const rice = (a) => { D.rr(c, a - 17, -4, 34, 14, 7, '#fff', '#cfc7b8', 1.4); };
  const top = (a) => {
    if (k === 'salmon') { D.rr(c, a - 20, -14, 40, 14, 7, '#ff8a50', TP_INK, 1.4); c.strokeStyle = '#ffd9c2'; c.lineWidth = 2; for (let i = -12; i < 16; i += 8) { c.beginPath(); c.moveTo(a + i, -13); c.quadraticCurveTo(a + i + 5, -7, a + i - 1, -1); c.stroke(); } }
    if (k === 'tuna') { D.rr(c, a - 20, -14, 40, 14, 7, '#c62839', TP_INK, 1.4); D.rr(c, a - 14, -11, 20, 3, 2, '#e86a76'); }
    if (k === 'egg') { D.rr(c, a - 20, -16, 40, 15, 3, '#ffd54f', TP_INK, 1.4); D.rr(c, a - 16, -13, 30, 3, 2, '#ffe899'); D.rr(c, a - 5, -17, 10, 27, 1, '#1b3b2a'); }
    if (k === 'shrimp') { D.pl(c, [[a - 18, -2], [a - 14, -13], [a + 6, -14], [a + 17, -7], [a + 27, -13], [a + 25, -4], [a + 27, 3], [a + 16, -1]], '#ffb59a', TP_INK, 1.4); c.strokeStyle = '#f4511e'; c.lineWidth = 2.6; for (const i of [-10, -3, 4, 11]) { c.beginPath(); c.moveTo(a + i, -12); c.lineTo(a + i - 2, -2); c.stroke(); } }
  };
  rice(0); top(0); c.restore();
}
TPG.sushi = G => {
  const { W, H } = G, K = ['salmon', 'tuna', 'egg', 'shrimp', 'cucumber'], N = G.hard ? 7 : 5, by = H * .56, gap = Math.max(96, W / 5), sp = G.hard ? 92 : 58, PC = ['#ef5350', '#42a5f5', '#66bb6a', '#ffca28', '#ab47bc'];
  let plates = [], want = null, got = [], fly = [], bag = [], lock = 0, seen = 0;
  const nextK = () => { if (!bag.length) bag = shuffle(K.slice()); let k = bag.pop(); seen = k === want ? 0 : seen + 1; if (seen > 3 && want) { k = want; seen = 0; } return k; };
  for (let x = -gap; x < W + gap; x += gap) plates.push({ x, k: nextK(), c: PC[plates.length % 5] });
  const ask = () => { const pool = K.filter(k => k !== want); want = pool[rnd(0, pool.length - 1)]; lock = 0; G.msg('o_' + want); if (G.hard) $('tpMsg').innerHTML = '👂 Listen!<span class="zb">仔細聽要點什麼</span>'; };
  G.goal(0, N); G.later(500, ask); G.again = () => want && tpSay('o_' + want);
  G.step = dt => {
    for (const p of plates) { p.x -= sp * dt; if (p.sh) p.sh = Math.max(0, p.sh - dt); }
    if (plates[0].x < -gap) { plates.shift(); plates.push({ x: plates[plates.length - 1].x + gap, k: nextK(), c: PC[rnd(0, 4)] }); }
    for (const f of fly) f.t = Math.min(1, f.t + dt * 2);
  };
  G.down = (x, y) => {
    if (lock || !want || Math.abs(y - by) > 62) return; let b = null; for (const p of plates) if (!p.gone && Math.abs(p.x - x) < 46 && (!b || Math.abs(p.x - x) < Math.abs(b.x - x))) b = p; if (!b) return;
    if (b.k === want) { S.ok(); lock = 1; b.gone = 1; fly.push({ x: b.x, k: b.k, c: b.c, t: 0, n: got.length }); got.push(b.k); G.pop(b.x, by - 40, '⭐'); G.goal(got.length, N); if (got.length >= N) { G.msg('sushi_end'); G.end(G.miss < 2 ? 3 : G.miss < 4 ? 2 : 1); } else { tpSay(b.k); G.later(1100, ask); } }
    else { S.no(); G.miss++; b.sh = .4; G.msg(b.k, false, 'no'); G.later(1200, () => { if (!lock) { G.msg('o_' + want, false); } }); }
  };
  G.bot = () => { if (lock || !want) return null; const p = plates.find(p => !p.gone && p.k === want && p.x > 50 && p.x < W - 50); return p ? { tap: [p.x, by] } : null; };
  G.wrong = () => { const p = plates.find(p => !p.gone && p.k !== want && p.x > 50 && p.x < W - 50); return want && !lock && p ? { tap: [p.x, by] } : null; };
  G.draw = c => {
    const D = tpD; D.rr(c, 0, 0, W, H, 0, D.gr(c, 0, 0, 0, H, ['#f7dfb6', '#efcf9a']));
    for (let x = 0; x < W; x += 46) { c.fillStyle = 'rgba(160,110,50,.16)'; c.fillRect(x, 0, 3, H * .4); }
    // 廚師
    const cx = W / 2, cy = H * .27; D.rr(c, cx - 46, cy + 6, 92, 90, 26, '#fff', TP_INK, 2.4); D.pl(c, [[cx - 14, cy + 8], [cx, cy + 34], [cx + 14, cy + 8]], '#ffe0c2', TP_INK, 2); D.el(c, cx, cy - 12, 28, 27, '#ffe0c2', TP_INK, 2.4); D.rr(c, cx - 31, cy - 46, 62, 24, 8, '#fff', TP_INK, 2.4); D.rr(c, cx - 31, cy - 28, 62, 9, 3, '#e53935', TP_INK, 2);
    const bl = G.t % 3.4 < .12; for (const s of [-1, 1]) bl ? D.pl(c, [[cx + s * 10 - 4, cy - 10], [cx + s * 10 + 4, cy - 10]], null, TP_INK, 2.4, 1) : D.el(c, cx + s * 10, cy - 10, 2.8, 3.6, TP_INK); c.beginPath(); c.arc(cx, cy - 2, 7, .2, 2.9); c.strokeStyle = TP_INK; c.lineWidth = 2.4; c.stroke();
    // 暖簾
    const n = Math.ceil(W / 92); for (let i = 0; i < n; i++) { const w = W / n, x = i * w, k = Math.sin(G.t * 1.6 + i) * 3; D.pl(c, [[x + 2, 0], [x + w - 2, 0], [x + w - 4 + k, H * .115], [x + 4 + k, H * .115]], '#2a4d8f', '#1c3567', 2); D.tx(c, '寿し'[i % 2], x + w / 2 + k / 2, H * .085, Math.min(26, H * .066), '#fff'); }
    // 檯面和輸送帶
    c.fillStyle = '#b98149'; c.fillRect(0, by - 50, W, H); D.rr(c, -10, by - 42, W + 20, 90, 0, '#5d6b78'); c.fillStyle = '#75848f'; const o = (G.t * sp) % 34; for (let x = -34; x < W + 34; x += 34) c.fillRect(x - o, by - 36, 28, 78); c.fillStyle = '#cfd8dc'; c.fillRect(0, by - 48, W, 7); c.fillRect(0, by + 44, W, 7);
    for (const p of plates) if (!p.gone) { const x = p.x + (p.sh ? Math.sin(p.sh * 50) * 5 : 0); D.el(c, x, by + 14, 42, 17, 'rgba(0,0,0,.2)'); D.el(c, x, by + 9, 42, 17, p.c, TP_INK, 2); D.el(c, x, by + 7, 31, 11, '#fff'); tpSushi(c, p.k, x, by - 2, 1.22); }
    // 我的盤子
    c.fillStyle = '#c99257'; c.fillRect(0, by + 51, W, H); D.rr(c, 14, by + 66, W - 28, H - by - 80, 14, '#a86f3c', '#7a4c25', 3);
    const ty = Math.min(H - 34, by + 66 + (H - by - 80) * .62), s0 = Math.min(74, (W - 60) / N);
    fly.forEach(f => { const tx = 30 + s0 * (f.n + .5), k = f.t, x = f.x + (tx - f.x) * k, y = by + (ty - by) * k - Math.sin(k * Math.PI) * 60, s = 1 + (s0 / 92 - 1) * k; D.el(c, x, y + 9 * s, 42 * s, 17 * s, f.c, TP_INK, 2); D.el(c, x, y + 7 * s, 31 * s, 11 * s, '#fff'); tpSushi(c, f.k, x, y - 2, 1.22 * s); });
    if (!fly.length) D.tx(c, '點到的盤子會放在這裡', W / 2, ty + 6, 15, '#f3d9b5');
  };
};

/* ===== 日本 2：新幹線（按住煞車，停在黃線） ===== */
TPG.train = G => {
  const { W, H } = G, D = tpD, VM = G.hard ? 620 : 480, BR = G.hard ? 200 : 170, tx = W * .5, gy = H * .74, ST = [['Shin-Yokohama', '新橫濱', 'st1'], ['Nagoya', '名古屋', 'st2'], ['Kyoto', '京都', 'st3']];
  const need = VM * VM / (2 * BR); let leg = 0, x = 0, v = 0, brake = false, used = false, stop = 0, mark = 0, sc = [], phase = 'go', told = false, wait = 0;
  const begin = () => { x = 0; v = 60; used = false; told = false; mark = need + VM * (G.hard ? 5 : 5.5); phase = 'go'; G.msg(ST[leg][2]); }; begin(); G.goal(0, 3);
  G.down = () => { brake = true; if (phase === 'go' && v > 100) used = true; }; G.up = () => { brake = false; };
  G.step = dt => {
    if (phase === 'go') {
      if (brake) v = Math.max(0, v - BR * dt); else if (!used) v = Math.min(VM, v + 260 * dt); else v = Math.max(v > 46 ? 46 : v, v - 14 * dt) < 46 && x < mark - 26 ? Math.min(46, v + 40 * dt) : Math.max(0, v - 14 * dt);
      x += v * dt; const left = mark - x;
      if (!told && left < need * 1.12) { told = true; if (!G.hard) G.msg('slow'); }
      const d = Math.abs(left);
      if ((v < 1 && used && left < 90) || left < -170) { phase = 'stop'; v = 0; wait = 0; const q = d < 16 ? 3 : d < 55 ? 2 : 1; sc.push(q); q === 3 ? S.win() : S.ok(); G.msg(q === 3 ? 'perfect' : q === 2 ? 'good_stop' : 'far_stop'); G.pop(tx, H * .3, '⭐'.repeat(q)); G.goal(leg + 1, 3); if (left < -170) x = mark + 60; }
    } else if ((wait += dt) > 2.6) { if (++leg >= 3) { phase = 'end'; leg = 2; G.end(Math.round(sc.reduce((a, b) => a + b, 0) / 3)); } else { S.tap(); begin(); } }
  };
  G.bot = () => { if (phase !== 'go') return { hold: 0 }; const left = mark - x; if (!used) return { hold: left <= need + 4 ? 1 : 0, at: [W * .5, H * .9] }; const nd = v * v / (2 * BR); return { hold: nd >= left - 2 ? 1 : 0, at: [W * .5, H * .9] }; };
  G.wrong = () => ({ hold: phase === 'go' && x > mark * .8 && v > 0 ? 1 : 0, at: [W * .5, H * .9] });
  const hill = (c, off, y, a, w, col) => { c.beginPath(); c.moveTo(0, gy); for (let i = 0; i <= W; i += 12) c.lineTo(i, y - a * (Math.sin((i + off) / w) + Math.sin((i + off) / w * 2.3) * .4)); c.lineTo(W, gy); c.fillStyle = col; c.fill(); };
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, gy, leg === 2 ? ['#ffb08a', '#ffe9c9'] : ['#7fc8f5', '#e8f7ff']); c.fillRect(0, 0, W, H);
    if (leg === 1) { const fx = W * .62 - x * .025; D.pl(c, [[fx - 190, gy], [fx - 40, gy - H * .47], [fx - 16, gy - H * .49], [fx + 14, gy - H * .488], [fx + 38, gy - H * .465], [fx + 200, gy]], '#6f8fc9'); D.pl(c, [[fx - 77, gy - H * .36], [fx - 40, gy - H * .47], [fx - 16, gy - H * .49], [fx + 14, gy - H * .488], [fx + 38, gy - H * .465], [fx + 80, gy - H * .35], [fx + 52, gy - H * .38], [fx + 30, gy - H * .33], [fx + 4, gy - H * .385], [fx - 26, gy - H * .33], [fx - 48, gy - H * .385]], '#fff'); }
    if (leg === 2) D.el(c, W * .22, H * .2, 26, 26, '#fff3c4');
    hill(c, x * .1, gy - 34, 16, 90, leg === 2 ? '#c98d6a' : '#9ccc8f');
    const m = (v, n) => ((v % n) + n) % n;
    if (leg === 0) for (let i = 0; i < 12; i++) { const h = 46 + (i * 37 % 90), w = 40 + i * 13 % 22, bx = W + 60 - m(x * .28 + i * 97, W + 160); D.rr(c, bx, gy - h, w, h, 3, ['#90a4c4', '#b0bec5', '#8fa7b8'][i % 3]); c.fillStyle = '#fff6c4'; for (let a = 0; a < 3; a++) for (let b = 0; b < h / 16 - 1; b++) c.fillRect(bx + 7 + a * 11, gy - h + 8 + b * 16, 5, 7); }
    if (leg === 1) for (let i = 0; i < 9; i++) { const bx = W + 90 - m(x * .3 + i * 140, W + 200); for (let r = 0; r < 3; r++) D.el(c, bx + r * 9, gy - 4 - r * 11, 60 - r * 9, 7, ['#4c9a4a', '#5cad57', '#6cbd65'][r]); }
    if (leg === 2) for (let i = 0; i < 5; i++) { const bx = W + 80 - m(x * .3 + i * 230, W + 260), hh = 104; if (i % 2) { for (let r = 0; r < 4; r++) { const y = gy - 22 - r * 21, w = 42 - r * 6; D.rr(c, bx - 9, y, 18, 22, 0, '#8d4f3a'); D.pl(c, [[bx - w, y + 4], [bx - w * .6, y - 6], [bx + w * .6, y - 6], [bx + w, y + 4]], '#4e3b3a'); } D.pl(c, [[bx, gy - hh], [bx, gy - hh - 18]], null, '#4e3b3a', 3, 1); } else { D.rr(c, bx - 26, gy - 46, 7, 46, 1, '#e64a19'); D.rr(c, bx + 19, gy - 46, 7, 46, 1, '#e64a19'); D.rr(c, bx - 34, gy - 54, 68, 9, 3, '#d84315'); D.rr(c, bx - 26, gy - 38, 52, 5, 1, '#e64a19'); } }
    // 月台
    const px = tx + (mark - x), pw = W * 1.5; c.fillStyle = '#b9b3a6'; c.fillRect(0, gy, W, H);
    if (px - pw < W && px + pw * .5 > 0) { const a = px - pw * .72, b = px + pw * .42; D.rr(c, a, gy - 122, b - a, 9, 3, '#546e7a'); for (let i = a + 40; i < b; i += 170) D.rr(c, i, gy - 116, 8, 116, 0, '#78909c'); D.rr(c, a, gy - 16, b - a, 18, 0, '#e0dccf'); const sx = px + Math.min(150, W * .36); D.rr(c, sx - 66, gy - 104, 132, 38, 5, '#fff', '#1e5fa8', 3); D.tx(c, ST[leg][1], sx, gy - 86, 16, '#1b2a4a'); D.tx(c, ST[leg][0], sx, gy - 71, 12, '#1b2a4a'); }
    c.fillStyle = '#8b8377'; c.fillRect(0, gy + 46, W, 7); c.fillStyle = '#6f675c'; for (let i = -40; i < W + 40; i += 40) c.fillRect(i - m(x, 40), gy + 53, 24, 6);
    // 列車
    const L = Math.min(W * .86, 520), hx = tx + L * .5, tY = gy - 44; c.beginPath(); c.moveTo(tx - L, tY); c.lineTo(hx - 120, tY); c.quadraticCurveTo(hx - 50, tY, hx - 6, tY + 66); c.quadraticCurveTo(hx + 6, tY + 86, hx - 22, tY + 90); c.lineTo(tx - L, tY + 90); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = TP_INK; c.lineWidth = 2.6; c.stroke();
    c.save(); c.clip(); c.fillStyle = '#1e5fbf'; c.fillRect(0, tY + 52, W, 11); c.fillRect(0, tY + 66, W, 4); c.fillStyle = '#dfe5ea'; c.fillRect(0, tY + 78, W, 14); c.restore();
    D.pl(c, [[hx - 104, tY + 14], [hx - 76, tY + 14], [hx - 46, tY + 38], [hx - 104, tY + 34]], '#37474f', TP_INK, 2);
    const op = phase === 'go' ? 0 : Math.min(1, wait * 2); D.rr(c, tx - 17, tY + 10, 34, 70, 4, op ? '#ffe9b0' : '#eef3f6', TP_INK, 2); if (op) { D.tx(c, '😊', tx, tY + 58, 24, '#000'); } D.rr(c, tx - 17 - op * 18, tY + 10, 17, 70, 3, '#eef3f6', TP_INK, 2); D.rr(c, tx + op * 18, tY + 10, 17, 70, 3, '#eef3f6', TP_INK, 2);
    for (let i = tx - 62; i > -30; i -= 38) D.rr(c, i, tY + 16, 24, 24, 5, '#90caf9', TP_INK, 2); for (let i = tx + 36; i < hx - 120; i += 38) D.rr(c, i, tY + 16, 24, 24, 5, '#90caf9', TP_INK, 2);
    // 黃線（停車的地方）
    if (px > -40 && px < W + 40) { D.rr(c, px - 5, tY + 92, 10, 40, 3, '#ffd23f', '#7a5b00', 2); D.pl(c, [[px - 14, tY + 134], [px + 14, tY + 134], [px, tY + 118]], '#ffd23f', '#7a5b00', 2); }
    if (!G.hard) { const bx = px - need * .98; if (bx > -60 && bx < W + 60 && phase === 'go') { D.rr(c, bx - 3, gy - 96, 6, 96, 2, '#fff', '#c62828', 2); D.pl(c, [[bx + 3, gy - 96], [bx + 62, gy - 80], [bx + 3, gy - 64]], '#e53935', '#8e1b1b', 2); D.tx(c, 'Brake', bx + 25, gy - 75, 14, '#fff'); } }
    // 儀表
    const q = Math.max(0, Math.min(1, x / mark)); D.rr(c, 14, 14, W - 28, 13, 6, 'rgba(255,255,255,.75)', TP_INK, 1.6); D.rr(c, 14, 14, 20 + (W - 48) * q, 13, 6, '#1e5fbf'); D.tx(c, '🚉', W - 26, 28, 20, '#000'); D.tx(c, Math.round(v / VM * 285) + ' km/h', 16, 48, 16, TP_INK, 'left', '#fff');
    const by = H - 34; D.rr(c, W / 2 - 100, by - 19 + (brake ? 3 : 0), 200, 40, 20, brake ? '#b71c1c' : '#e53935', '#7f1010', 3); D.tx(c, '🛑 Brake 煞車（按住）', W / 2, by + 7 + (brake ? 3 : 0), 16, '#fff');
  };
};

/* ===== 日本 3：撈金魚（慢慢移、紙網濕了會破） ===== */
TPG.fish = G => {
  const { W, H } = G, D = tpD, N = G.hard ? 7 : 5, pads = G.hard ? 2 : 3; let left = pads, wet = 0, got = 0, poi = null, down = false, broke = 0, drip = [], bowl = [], calm = 0;
  const top = 58, bot = H - 74, COL = ['#ff5a36', '#ff7a3d', '#fff', '#2f2a33', '#ff9d2e'];
  const F = Array.from({ length: G.hard ? 9 : 10 }, (_, i) => ({ x: rnd(40, W - 40), y: rnd(top + 30, bot - 30), a: Math.random() * 6.28, v: (26 + Math.random() * 22) * (G.hard ? 1.5 : 1), c: COL[i % 5], s: .85 + Math.random() * .4, w: Math.random() * 6 }));
  G.goal(0, N); G.msg('fish_do', true);
  G.down = (x, y) => { if (broke) return; down = true; poi = { x, y, tx: x, ty: y, t: 0 }; for (const f of F) if (!f.out && Math.hypot(f.x - x, f.y - y) < 48) { f.a = Math.atan2(f.y - y, f.x - x) || 0; f.fast = .55; } }; /* 紙網一下水，太近的魚會游開 */ G.move = (x, y) => { if (poi && down) { poi.tx = x; poi.ty = y; } else if (!broke && !down && got < N) G.down(x, y); };
  G.up = () => {
    if (!down || !poi) return; down = false; const f = poi.t < .8 ? null : F.filter(f => !f.out && Math.hypot(f.x - poi.x, f.y - poi.y) < (G.hard ? 36 : 44)).sort((a, b) => Math.hypot(a.x - poi.x, a.y - poi.y) - Math.hypot(b.x - poi.x, b.y - poi.y))[0];
    if (f) { f.out = 1; got++; bowl.push({ c: f.c, t: 0, x: f.x, y: f.y }); wet += .1; S.ok(); G.goal(got, N); G.msg('n' + got); G.pop(poi.x, poi.y - 30, '+1'); if (got >= N) { G.later(900, () => tpSay('fish_back')); G.over = false; G.end(left === pads ? 3 : left === pads - 1 ? 2 : 1); } } else wet += .05;
    chk();
  };
  const chk = () => { if (wet >= 1 && !broke && got < N) { broke = 1.6; down = false; left--; S.no(); if (left > 0) G.msg('torn', false, 'no'); else { left = 1; G.miss++; G.msg('torn', false, 'no'); } } };
  G.step = dt => {
    if (broke) { broke = Math.max(0, broke - dt); if (!broke) { wet = 0; poi = null; } }
    let sp = 0; if (poi && down) { poi.t += dt; const dx = poi.tx - poi.x, dy = poi.ty - poi.y, k = Math.min(1, dt * 9); poi.x += dx * k; poi.y += dy * k; sp = Math.hypot(dx, dy) * 9; wet += dt * (.035 + Math.max(0, sp - 130) / (G.hard ? 1500 : 2300)); if (sp > 520 && G.t - calm > 4) { calm = G.t; G.msg('soft'); } chk(); }
    for (const f of F) { if (f.out) continue; f.w += dt * 9; if (poi && down && sp > (G.hard ? 230 : 300) && Math.hypot(f.x - poi.x, f.y - poi.y) < 100) { f.a = Math.atan2(f.y - poi.y, f.x - poi.x); f.fast = .7; } f.fast = Math.max(0, (f.fast || 0) - dt); f.a += (Math.random() - .5) * dt * 3; const v = f.v * (f.fast ? 3 : 1); f.x += Math.cos(f.a) * v * dt; f.y += Math.sin(f.a) * v * dt; if (f.x < 34 || f.x > W - 34) { f.a = Math.PI - f.a; f.x = Math.max(34, Math.min(W - 34, f.x)); } if (f.y < top + 18 || f.y > bot - 18) { f.a = -f.a; f.y = Math.max(top + 18, Math.min(bot - 18, f.y)); } }
    for (const b of bowl) b.t = Math.min(1, b.t + dt * 1.8);
  };
  G.bot = () => { if (broke) return { hold: 0 }; if (!down) { const f = F.filter(f => !f.out && !f.fast).sort((a, b) => Math.hypot(a.x - W / 2, a.y - H / 2) - Math.hypot(b.x - W / 2, b.y - H / 2))[0]; if (!f) return null; G._f = f; return { hold: 1, at: [f.x + (f.x > W / 2 ? -60 : 60), f.y] }; } const dx = G._f.x - poi.tx, dy = G._f.y - poi.ty, d = Math.hypot(dx, dy), k = Math.min(1, 1.7 / (d || 1)); return poi.t > .85 && Math.hypot(G._f.x - poi.x, G._f.y - poi.y) < 24 ? { hold: 0 } : { hold: 1, at: [poi.tx + dx * k, poi.ty + dy * k] }; };
  G.wrong = () => ({ hold: 1, at: [W / 2 + Math.cos(G.t * 6) * W * .35, H / 2 + Math.sin(G.t * 7) * H * .25] });
  const fishy = (c, f, x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); const w = Math.sin(f.w || G.t * 8) * 4; D.pl(c, [[-12, 0], [-28, -9 + w], [-23, w * .5], [-28, 9 + w]], f.c, TP_INK, 1.4); D.el(c, 0, 0, 16, 8.5, f.c, TP_INK, 1.6); if (f.c === '#fff') D.el(c, 2, -2, 7, 4, '#ff5a36'); D.pl(c, [[2, -7], [-4, -13], [-6, -6]], f.c, TP_INK, 1.2); D.el(c, 10, -3, 2, 2, f.c === '#2f2a33' ? '#fff' : '#111'); c.restore(); };
  G.draw = c => {
    c.fillStyle = '#4a2b5c'; c.fillRect(0, 0, W, H); for (let i = 0; i < W / 62; i++) { const x = 30 + i * 62, k = Math.sin(G.t * 1.4 + i) * 2; D.el(c, x + k, 25, 16, 19, i % 2 ? '#ffca28' : '#ff5252', TP_INK, 2); D.rr(c, x - 7 + k, 4, 14, 5, 1, '#333'); D.rr(c, x - 7 + k, 41, 14, 5, 1, '#333'); D.tx(c, '祭', x + k, 31, 15, '#5b1a1a'); }
    D.rr(c, 8, top - 8, W - 16, bot - top + 16, 16, '#2b7fc4', '#dfe9f0', 6); c.save(); c.beginPath(); c.rect(12, top - 4, W - 24, bot - top + 8); c.clip(); c.fillStyle = D.gr(c, 0, top, 0, bot, ['#6fd0f7', '#3aa5e0']); c.fillRect(0, top - 6, W, bot); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = top + 16 + i * (bot - top) / 9; c.beginPath(); for (let x = 0; x < W; x += 18) c.lineTo(x, y + Math.sin(x / 34 + G.t * 1.6 + i) * 4); c.stroke(); }
    if (poi && down) { D.el(c, poi.x, poi.y + 6, 37, 37, 'rgba(0,40,80,.18)'); poiDraw(c, poi.x, poi.y, .62); }
    for (const f of F) if (!f.out) { D.el(c, f.x + 4, f.y + 12, 14 * f.s, 5 * f.s, 'rgba(0,50,90,.2)'); fishy(c, f, f.x, f.y, f.s, f.a); } c.restore();
    if (broke) poiDraw(c, poi ? poi.x : W / 2, (poi ? poi.y : H / 2) - 12, 1, true);
    const bx = W - 62, byy = H - 34; for (const b of bowl) if (b.t < 1) fishy(c, b, b.x + (bx - b.x) * b.t, b.y + (byy - b.y) * b.t - Math.sin(b.t * 3.14) * 60, .8, b.t * 5);
    D.pl(c, [[bx - 46, byy - 18], [bx + 46, byy - 18], [bx + 32, byy + 22], [bx - 32, byy + 22]], '#e3f4ff', TP_INK, 2.4); D.el(c, bx, byy - 18, 46, 10, '#8fd6f7', TP_INK, 2.4); bowl.forEach((b, i) => b.t >= 1 && fishy(c, b, bx - 27 + (i % 4) * 18, byy - 18 + (i > 3 ? 6 : -1), .5, Math.sin(G.t + i) * .4));
    for (let i = 0; i < pads; i++) { c.globalAlpha = i < left ? 1 : .25; poiDraw(c, 34 + i * 40, H - 38, .4); } c.globalAlpha = 1;
    const w = Math.max(0, 1 - wet), mx = 34 + pads * 40; D.rr(c, mx - 8, H - 46, Math.max(40, W - mx - 128), 14, 7, '#fff', TP_INK, 1.8); D.rr(c, mx - 8, H - 46, Math.max(8, (Math.max(40, W - mx - 128)) * w), 14, 7, w > .5 ? '#66bb6a' : w > .25 ? '#ffb300' : '#e53935'); D.tx(c, '紙網', mx - 6, H - 16, 13, '#fff', 'left');
  };
  function poiDraw(c, x, y, k, tear) { c.save(); c.translate(x, y); c.scale(k < .5 ? k : 1, k < .5 ? k : 1); D.pl(c, [[22, 22], [54, 54]], null, '#1e88e5', 9, 1); D.el(c, 0, 0, 34, 34, tear ? 'rgba(255,255,255,.12)' : `rgba(255,255,255,${k < .5 ? .95 : .62})`, '#1e88e5', 6); if (tear) { D.pl(c, [[-33, -6], [-14, -9], [-4, -26], [-20, -28]], '#fff'); D.pl(c, [[31, 10], [12, 12], [4, 30], [20, 26]], '#fff'); } else if (wet > .55 && k > .5) { D.pl(c, [[-8, -12], [2, -2], [-4, 8]], null, 'rgba(80,120,150,.8)', 2, 1); if (wet > .78) D.pl(c, [[6, 4], [14, 12], [10, 20]], null, 'rgba(80,120,150,.8)', 2, 1); } c.restore(); }
};

/* ===== 埃及 1：考古（用手指刷開沙子，認出挖到的東西） ===== */
TPG.dig = G => {
  const { W, H, D: dp } = G, D = tpD, K = G.hard ? ['f_pot', 'f_cat', 'f_scarab', 'f_necklace'] : shuffle(['f_pot', 'f_cat', 'f_scarab', 'f_necklace']).slice(0, 3), sz = Math.min(116, W * .29, H * .3);
  const cells = shuffle([[.2, .26], [.52, .34], [.82, .24], [.24, .72], [.55, .76], [.83, .66]]), it = K.map((k, i) => ({ k, x: Math.max(sz * .6, Math.min(W - sz * .6, W * cells[i][0])), y: Math.max(sz * .55, Math.min(H - sz * .55, H * cells[i][1])), r: (Math.random() - .5) * .5, done: 0, hit: new Set() }));
  const sand = document.createElement('canvas'); sand.width = W * dp; sand.height = H * dp; const s = sand.getContext('2d'); s.scale(dp, dp); s.fillStyle = D.gr(s, 0, 0, W, H, ['#f1d296', '#e2b973', '#edca8b']); s.fillRect(0, 0, W, H);
  for (let i = 0; i < 1500; i++) { s.fillStyle = ['rgba(140,95,40,.28)', 'rgba(255,245,215,.5)', 'rgba(180,130,60,.3)'][i % 3]; s.fillRect(Math.random() * W, Math.random() * H, 2, 2); } s.strokeStyle = 'rgba(150,105,50,.25)'; s.lineWidth = 3; for (let i = 0; i < 9; i++) { s.beginPath(); for (let x = 0; x <= W; x += 14) s.lineTo(x, H * (i + .5) / 9 + Math.sin(x / 50 + i * 2) * 7); s.stroke(); }
  if (!G.hard) for (const t of it) { const g = s.createRadialGradient(t.x - 8, t.y - 10, 4, t.x, t.y, sz * .55); g.addColorStop(0, 'rgba(255,243,208,.85)'); g.addColorStop(.7, 'rgba(190,140,70,.28)'); g.addColorStop(1, 'rgba(190,140,70,0)'); s.fillStyle = g; s.fillRect(t.x - sz, t.y - sz, sz * 2, sz * 2); }
  const Rr = Math.max(22, W * .055); let last = null, cur = null, puff = [], found = 0; G.goal(0, K.length); G.msg('dig_do', true);
  const rub = (x, y) => {
    const a = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 8)); s.globalCompositeOperation = 'destination-out';
    for (let i = 1; i <= n; i++) { const px = a[0] + (x - a[0]) * i / n, py = a[1] + (y - a[1]) * i / n, g = s.createRadialGradient(px, py, Rr * .4, px, py, Rr); g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); s.fillStyle = g; s.fillRect(px - Rr, py - Rr, Rr * 2, Rr * 2);
      for (const t of it) if (!t.done) for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) if (u * u + v * v < 11 && Math.hypot(t.x + u * sz / 8 - px, t.y + v * sz / 8 - py) < Rr * .72) t.hit.add(u * 10 + v); }
    s.globalCompositeOperation = 'source-over'; last = [x, y]; if (puff.length < 40) puff.push({ x, y, vx: (Math.random() - .5) * 90, vy: -30 - Math.random() * 50, t: 0 });
    const t = it.find(t => !t.done && t.hit.size >= 30); if (t && !cur) { t.done = 1; cur = t; last = null; S.ok(); ask(); }
  };
  const ask = () => { G.msg('what'); const op = shuffle([cur.k].concat(shuffle(['f_pot', 'f_cat', 'f_scarab', 'f_necklace'].filter(k => k !== cur.k)).slice(0, 2))); G.ui.innerHTML = `<div class="tpask">${tpPic(cur.k, 'big')}<div class="tpopts">${op.map(k => `<button class="btn ghost small" data-k="${k}">${esc(tpEn(k))}${G.hard ? '' : `<span class="zb">${tpZh(k)}</span>`}</button>`).join('')}</div></div>`; };
  G.ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || !cur) return; e.stopPropagation(); const k = b.dataset.k; if (k === cur.k) { S.win(); G.msg(k, false, 'ok'); cur = null; found++; G.goal(found, K.length); G.ui.innerHTML = ''; if (found >= K.length) { G.later(1300, () => G.msg('dig_end')); G.later(2600, () => G.end(G.miss < 1 ? 3 : G.miss < 3 ? 2 : 1)); } } else { S.no(); G.miss++; b.disabled = true; tpSay(k); } };
  G.down = (x, y) => { last = null; if (!cur) rub(x, y); }; G.move = (x, y) => { G.br = [x, y]; if (!cur) rub(x, y); }; G.up = () => { last = null; G.br = null; };
  G.step = dt => { puff = puff.filter(p => (p.t += dt) < .6); for (const p of puff) { p.x += p.vx * dt; p.y += p.vy * dt; } };
  G.bot = () => { if (cur) return { el: `#tpUi [data-k="${cur.k}"]` }; const t = it.find(t => !t.done); if (!t) return null; const u = G.t * 9; return { hold: 1, at: [t.x + Math.cos(u) * sz * .34 * Math.abs(Math.sin(u * .23)), t.y + Math.sin(u) * sz * .34 * Math.abs(Math.sin(u * .23))] }; };
  G.wrong = () => cur && G.ui.querySelector(`[data-k]:not([data-k="${cur.k}"]):not([disabled])`) ? { el: `#tpUi [data-k]:not([data-k="${cur.k}"]):not([disabled])` } : null;
  G.draw = c => {
    c.fillStyle = D.gr(c, 0, 0, 0, H, ['#a8733d', '#8a5a2c']); c.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) D.el(c, (i * 83) % W, (i * 47) % H, 2 + i % 3, 2, ['#7a4d23', '#c08a4e'][i % 2]);
    for (const t of it) { c.save(); c.shadowColor = 'rgba(40,20,0,.45)'; c.shadowBlur = 10; c.shadowOffsetY = 5; D.im(c, t.k, t.x, t.y, sz, 0, t.r); c.restore(); }
    c.drawImage(sand, 0, 0, W, H);
    for (const t of it) if (t.done && t !== cur) { D.el(c, t.x + sz * .36, t.y - sz * .36, 14, 14, '#2f9a3c', '#fff', 3); D.tx(c, '✓', t.x + sz * .36, t.y - sz * .36 + 7, 18, '#fff'); }
    c.setLineDash([10, 7]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.4; for (const f of [1 / 3, 2 / 3]) { c.beginPath(); c.moveTo(W * f, 0); c.lineTo(W * f, H); c.stroke(); } c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); c.setLineDash([]);
    for (const p of puff) D.el(c, p.x, p.y, 4 + p.t * 9, 4 + p.t * 9, `rgba(245,220,165,${.8 - p.t * 1.3})`);
    if (G.br && !cur) { const [x, y] = G.br; c.save(); c.translate(x, y); c.rotate(.6 + Math.sin(G.t * 20) * .1); D.rr(c, -14, -18, 28, 24, 4, '#f7e3b5', TP_INK, 2); for (let i = -10; i < 13; i += 5) D.pl(c, [[i, -15], [i, 4]], null, '#b98d4b', 1.6, 1); D.rr(c, -16, -34, 32, 17, 3, '#c0392b', TP_INK, 2); D.rr(c, -6, -74, 12, 42, 5, '#8d5a2b', TP_INK, 2); c.restore(); }
  };
};

/* ===== 埃及 2：象形文字（看圖找字母，拼出英文字） ===== */
const TP_GL = { S: '布', U: '小鵪鶉', N: '水波', B: '腿', I: '蘆葦', R: '嘴巴', D: '手', F: '角蛇', H: '小屋', K: '籃子', G: '罐子架', M: '貓頭鷹', Y: '兩根蘆葦', T: '麵包', P: '坐墊', L: '獅子' };
TPG.glyph = G => {
  const { W, H } = G, D = tpD, L = G.hard ? ['FISH', 'KING', 'BIRD', 'MUMMY'] : ['SUN', 'BIRD', 'KING']; let n = 0, at = 0, w = L[0], done = 0, chart = [], lock = false;
  const build = () => { w = L[n]; at = 0; lock = false; const need = [...new Set(w)], ex = shuffle(Object.keys(TP_GL).filter(k => !need.includes(k))).slice(0, 8 - need.length); chart = need.concat(ex).sort(); ui(); if (n) G.msg('glyph_do', true); };
  const ui = () => { G.ui.innerHTML = `<div class="tpgl"><div class="tpcart">${[...w].map((ch, i) => `<div class="${i < at ? 'ok' : i === at ? 'on' : ''}">${tpPic('g_' + ch)}<b>${i < at ? ch : i === at ? '?' : '&nbsp;'}</b></div>`).join('')}</div><p>${lock ? `⭐ ${esc(tpEn('w_' + w))}!<span class="zb">拼出「${tpZh('w_' + w)}」了</span>` : G.hard ? '🔎 Key 對照表：找到一樣的圖' : `🔎 Which letter is this? <span class="zb">這個圖是「${TP_GL[w[at]] || ''}」，在下面找一樣的</span>`}</p><div class="tpkeys">${chart.map(k => `<button data-k="${k}" ${lock ? 'disabled' : ''}>${tpPic('g_' + k)}<b>${k}</b></button>`).join('')}</div></div>`; };
  G.ui.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || lock) return; e.stopPropagation(); if (b.dataset.k === w[at]) { S.ok(); at++; if (at >= w.length) { lock = true; done++; G.goal(done, L.length); ui(); S.win(); G.msg('w_' + w, false, 'ok'); if (done >= L.length) G.end(G.miss < 2 ? 3 : G.miss < 5 ? 2 : 1); else { n++; G.later(1700, build); } } else ui(); } else { S.no(); G.miss++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); } };
  G.cv.style.pointerEvents = 'none'; G.goal(0, L.length); G.msg('glyph_do', true); build();
  G.bot = () => lock ? null : { el: `#tpUi [data-k="${w[at]}"]` }; G.wrong = () => lock ? null : { el: `#tpUi [data-k]:not([data-k="${w[at]}"])` };
  G.draw = c => { c.fillStyle = D.gr(c, 0, 0, 0, H, ['#e9c98d', '#d3a761']); c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(120,80,30,.28)'; c.lineWidth = 2; const bh = 58; for (let r = 0, y = 0; y < H; r++, y += bh) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = r % 2 ? 60 : 0; x < W; x += 120) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + bh); c.stroke(); } } c.globalAlpha = .13; Object.keys(TP_GL).forEach((k, i) => { D.im(c, 'g_' + k, (i % 2 ? W - 24 : 24), 34 + (i >> 1) * 56, 34); }); c.globalAlpha = 1; const f = .5 + Math.sin(G.t * 9) * .06; for (const x of [0, W]) { const g = c.createRadialGradient(x, H * .3, 5, x, H * .3, W * .5); g.addColorStop(0, `rgba(255,190,80,${f * .6})`); g.addColorStop(1, 'rgba(255,190,80,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } };
};

/* ===== 埃及 3：尼羅河帆船（往南升帆、往北收帆；上面是北方） ===== */
TPG.boat = G => {
  const { W, H } = G, D = tpD, LEN = G.hard ? 2700 : 1900, N = G.hard ? 8 : 6; let leg = 0, y = 0, x = W / 2, tx = W / 2, sail = false, v = 0, got = 0, hurt = 0, obj = [], turn = 0, tip = 0;
  const bank = q => { const w = W * .15 + Math.sin(q / 190) * W * .045; return [w, W - W * .15 - Math.sin(q / 230 + 2) * W * .045]; };
  const lay = () => { obj = []; const n = N / 2, st = LEN / (n * 2 + 1); let lastX = .5; for (let i = 0; i < n * 2 + (G.hard ? 4 : 0); i++) { const q = 260 + (LEN - 420) * i / (n * 2 + (G.hard ? 4 : 0)); let fx; do fx = .28 + Math.random() * .44; while (Math.abs(fx - lastX) < .14); lastX = fx; obj.push({ q, x: W * fx, k: i % 2 ? 'b' : 'r', r: 20 + Math.random() * 8 }); } };
  // q = 從出發點走了多遠；畫面上：往南（leg 0）是往下走、往北（leg 1）是往上走
  const begin = () => { y = 0; v = 0; lay(); tip = 0; G.msg(leg ? 'sail_down' : 'sail_up'); }; begin(); G.goal(0, N);
  G.ui.innerHTML = `<button class="btn small tpsail" id="tpSail"></button>`; const paintS = () => { $('tpSail').innerHTML = sail ? '⬇️ Sail down <span class="zb">把帆收下來</span>' : '⬆️ Sail up <span class="zb">把帆升起來</span>'; }; paintS();
  G.ui.onclick = e => { if (!e.target.closest('#tpSail')) return; e.stopPropagation(); S.tap(); sail = !sail; paintS(); };
  G.down = G.move = X => { tx = X; };
  const by = () => (leg ? H * .74 : H * .3), sy = q => (leg ? by() - (q - y) : by() + (q - y));
  G.step = dt => {
    if (turn > 0) { turn -= dt; if (turn <= 0) { leg = 1; begin(); } return; }
    const good = leg ? !sail : sail, max = good ? (G.hard ? 190 : 140) : 14; v += ((hurt > 0 ? max * .35 : max) - v) * dt * 2; y += v * dt; hurt = Math.max(0, hurt - dt); if (!good && (tip += dt) > 7) { tip = 0; G.msg(leg ? 'sail_down' : 'sail_up'); }
    const b = bank(leg ? LEN - y : y); tx = Math.max(b[0] + 24, Math.min(b[1] - 24, tx)); x += Math.max(-230 * dt, Math.min(230 * dt, tx - x));
    for (const o of obj) if (!o.off && Math.abs(o.q - y) < 26 && Math.abs(o.x - x) < (o.k === 'r' ? o.r + 14 : 34)) { if (o.k === 'r') { if (!o.b) { o.b = 1; hurt = 1; G.miss++; S.no(); G.msg('bump', false, 'no'); } } else { o.off = 1; got++; S.ok(); G.goal(got, N); G.pop(x, by() - 30, '♻️ +1'); if (got <= 12) tpSay('n' + got); } }
    if (y > LEN) { if (!leg) { turn = 1.6; S.win(); G.msg('great'); } else { S.win(); G.end(Math.max(1, (got >= N - 1 ? 3 : got >= N / 2 ? 2 : 1) - (G.miss > 3 ? 1 : 0))); } }
  };
  G.bot = () => { if (turn > 0) return null; const good = leg ? !sail : sail; if (!good) return { el: '#tpSail' }; const o = obj.find(o => !o.off && o.q > y - 10 && o.q < y + 300); if (!o) return { tap: [W / 2, H * .5] }; let X = o.x; if (o.k === 'r') { X = o.x + (o.x > W / 2 ? -1 : 1) * (o.r + 40); } return { tap: [X, H * .5] }; };
  G.wrong = () => { const good = leg ? !sail : sail; if (!good) return { el: '#tpSail' }; const o = obj.find(o => !o.b && o.k === 'r' && o.q > y); return { tap: [o ? o.x : W / 2, H * .5] }; };
  G.draw = c => {
    c.fillStyle = '#e8c887'; c.fillRect(0, 0, W, H); const w = s => leg ? LEN - (y + (by() - s)) : y + (s - by()); // 螢幕 y → 河的位置
    const Lp = [], Rp = []; for (let s = -10; s <= H + 10; s += 14) { const b = bank(w(s)); Lp.push([b[0], s]); Rp.push([b[1], s]); }
    const poly = (d, col) => D.pl(c, Lp.map(p => [p[0] - d, p[1]]).concat(Rp.map(p => [p[0] + d, p[1]]).reverse()), col); poly(30, '#8fbf5a'); poly(12, '#6fa544'); poly(0, D.gr(c, 0, 0, W, 0, ['#2f8fc0', '#4db5dd', '#2f8fc0']));
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2.4; for (let i = 0; i < 16; i++) { const s = ((i * 61 - (leg ? -1 : 1) * y - G.t * 26) % (H + 40) + H + 40) % (H + 40) - 20, X = W * .24 + (i * 73) % (W * .52); c.beginPath(); c.moveTo(X, s); c.quadraticCurveTo(X + 9, s - 6, X + 18, s); c.stroke(); }
    const w0 = w(0), w1 = w(H), a = Math.min(w0, w1) - 80, z = Math.max(w0, w1) + 80; for (let q = Math.floor(a / 120) * 120; q < z; q += 120) { const s = leg ? by() + (q - (LEN - y)) : by() + (q - y), k = Math.abs(Math.round(q / 120)), b = bank(q); const side = k % 2, X = side ? b[1] + 26 : b[0] - 26; if (k % 5 === 3) { const px = side ? W - 18 : 18; D.pl(c, [[px - 36, s + 20], [px, s - 26], [px + 36, s + 20]], '#d9a441', '#a87420', 2); D.pl(c, [[px, s - 26], [px + 36, s + 20], [px + 8, s + 20]], '#bf8a30'); } else { D.pl(c, [[X, s + 22], [X + 3, s - 8]], null, '#8d6238', 5, 1); for (let u = 0; u < 7; u++) { const g = u / 7 * 6.28; D.pl(c, [[X + 3, s - 8], [X + 3 + Math.cos(g) * 20, s - 8 + Math.sin(g) * 11 + 4]], null, '#3f8f3a', 4, 1); } } }
    for (const o of obj) { if (o.off) continue; const s = sy(o.q); if (s < -50 || s > H + 50) continue; if (o.k === 'r') { D.el(c, o.x, s + 6, o.r + 7, o.r * .62 + 5, 'rgba(255,255,255,.5)'); D.el(c, o.x, s, o.r, o.r * .7, '#a1887f', '#5d4037', 2.4); D.el(c, o.x - o.r * .25, s - o.r * .2, o.r * .45, o.r * .25, '#bcaaa4'); } else { const k = Math.sin(G.t * 3 + o.q) * .3; c.save(); c.translate(o.x, s); c.rotate(k + .8); D.el(c, 0, 0, 21, 21, 'rgba(255,255,255,.28)'); D.rr(c, -7, -10, 14, 24, 5, '#b2ebf2', '#00838f', 2.2); D.rr(c, -4, -18, 8, 9, 2, '#00acc1', '#00838f', 2); c.restore(); } }
    // 帆船（從上面看，尖尖的船頭朝前進方向）
    const B = by(), dir = leg ? -1 : 1; c.save(); c.translate(x + (hurt > 0 ? Math.sin(G.t * 50) * 3 : 0), B); c.rotate(Math.max(-.35, Math.min(.35, (x - tx) / 200)) * dir); c.scale(1, dir); if (v > 40) D.pl(c, [[-12, -30], [-24, -66], [0, -40], [24, -66], [12, -30]], 'rgba(255,255,255,.4)'); c.beginPath(); c.moveTo(0, 40); c.quadraticCurveTo(22, 14, 15, -30); c.lineTo(-15, -30); c.quadraticCurveTo(-22, 14, 0, 40); c.closePath(); c.fillStyle = '#a5672f'; c.fill(); c.strokeStyle = TP_INK; c.lineWidth = 2.6; c.stroke(); D.rr(c, -10, -24, 20, 34, 5, '#d79a5b'); c.restore();
    c.save(); c.translate(x, B); if (sail) { const p = Math.sin(G.t * 3) * 3; D.pl(c, [[-34, -30], [30, 0], [4, 30 + p], [-10, 18]], '#fffdf5', TP_INK, 2.4); D.pl(c, [[-34, -30], [30, 0]], null, '#6d4c41', 4, 1); } else D.pl(c, [[-30, -9], [30, 5]], null, '#efe6d0', 9, 1), D.pl(c, [[-30, -9], [30, 5]], null, '#6d4c41', 3, 1); D.tx(c, tmAvatar(), 0, 2 - dir * 14, 22, '#000'); c.restore();
    // 指北針、風、水流
    D.el(c, 36, 40, 25, 25, 'rgba(255,255,255,.92)', TP_INK, 2); D.pl(c, [[36, 20], [43, 40], [29, 40]], '#e53935'); D.pl(c, [[36, 60], [43, 40], [29, 40]], '#90a4ae'); D.tx(c, 'N 北', 36, 82, 13, TP_INK, 'center', '#fff');
    const ax = W - 40; D.rr(c, ax - 32, 14, 64, 74, 12, 'rgba(255,255,255,.92)', TP_INK, 2); D.tx(c, '💨', ax - 15, 40, 17, '#000'); D.pl(c, [[ax + 13, 24], [ax + 13, 42], [ax + 7, 35], [ax + 13, 43], [ax + 19, 35]], null, '#78909c', 3, 1); D.tx(c, '🌊', ax - 15, 74, 17, '#000'); D.pl(c, [[ax + 13, 78], [ax + 13, 58], [ax + 7, 65], [ax + 13, 57], [ax + 19, 65]], null, '#1e88e5', 3, 1);
    const q = Math.min(1, y / LEN); D.rr(c, W / 2 - 70, 14, 140, 24, 12, 'rgba(255,255,255,.92)', TP_INK, 2); D.rr(c, W / 2 - 66, 18, 132 * q, 16, 8, '#4db5dd'); D.tx(c, leg ? 'North 往北' : 'South 往南', W / 2, 31, 13, TP_INK);
  };
};
