/* 【kit-particles.js】粒子：看固體、液體、氣體的小球怎麼動（真的用吸引力和排斥力算）、針筒壓壓看、墨水散開 */
{
const { $, stage, S, W, still } = CF;

/* 一箱粒子：彼此靠近會推開、稍微遠一點會吸住（Lennard-Jones），溫度越高跑越快 */
CF.Box = function (n, bw, bh, T) {
  const X = new Float64Array(n), Y = new Float64Array(n), U = new Float64Array(n), V = new Float64Array(n), A = new Float64Array(n), B = new Float64Array(n), G = .06, D = 1.12;
  const cols = Math.max(1, Math.floor(Math.sqrt(n * 1.6))); for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols; X[i] = bw / 2 - cols * D / 2 + c * D + (r % 2 ? D / 2 : 0) + .3; Y[i] = bh - .7 - r * D * .87; U[i] = (Math.random() - .5) * Math.sqrt(T) * 2; V[i] = (Math.random() - .5) * Math.sqrt(T) * 2; }
  const b = { n, X, Y, U, V, bw, bh, T, G, L: 0 };
  function force() {
    A.fill(0); B.fill(b.G);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const dx = X[i] - X[j]; if (dx > 2.6 || dx < -2.6) continue; const dy = Y[i] - Y[j]; let r2 = dx * dx + dy * dy; if (r2 > 6.76) continue; if (r2 < .64) r2 = .64; const q = 1 / (r2 * r2 * r2), f = 24 * q * (2 * q - 1) / r2; A[i] += f * dx; A[j] -= f * dx; B[i] += f * dy; B[j] -= f * dy; }
    for (let i = 0; i < n; i++) { const p = 60, m = .62; if (X[i] < b.L + m) A[i] += p * (b.L + m - X[i]); if (X[i] > b.bw - m) A[i] -= p * (X[i] - b.bw + m); if (Y[i] < m) B[i] += p * (m - Y[i]); if (Y[i] > b.bh - m) B[i] -= p * (Y[i] - b.bh + m); }
  }
  force(); b.step = k => {
    const h = .006; while (k--) {
      for (let i = 0; i < n; i++) { U[i] += A[i] * h / 2; V[i] += B[i] * h / 2; X[i] += U[i] * h; Y[i] += V[i] * h; } force(); let e = 0, mx = 0;
      for (let i = 0; i < n; i++) { U[i] += A[i] * h / 2; V[i] += B[i] * h / 2; mx += U[i]; } mx /= n; for (let i = 0; i < n; i++) { U[i] -= mx * .02; e += U[i] * U[i] + V[i] * V[i]; }
      const t = e / (2 * n), s = Math.sqrt(1 + .02 * (b.T / Math.max(t, 1e-4) - 1)); for (let i = 0; i < n; i++) { U[i] = Math.max(-9, Math.min(9, U[i] * s)); V[i] = Math.max(-9, Math.min(9, V[i] * s)); }
    }
  };
  return b;
};
/* 畫一顆球：有受光面、暗面和亮點；face = 1 會有眼睛和笑臉 */
CF.ball = (g, x, y, r, col, o = {}) => {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; g.fill(); g.clip(); g.beginPath(); g.arc(x + r * .32, y + r * .34, r * 1.12, 0, 7); g.rect(x + r * 2, y - r * 2, -r * 4, r * 4); g.fillStyle = 'rgba(10,20,40,.2)'; g.fill('evenodd'); g.restore();
  g.beginPath(); g.ellipse(x - r * .34, y - r * .42, r * .26, r * .16, -.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
  if (o.face) { g.fillStyle = o.ink || '#17202b'; const q = r * .12; g.beginPath(); g.arc(x - r * .3, y + r * .02, q, 0, 7); g.arc(x + r * .3, y + r * .02, q, 0, 7); g.fill(); g.beginPath(); g.arc(x, y + r * .18, r * .26, .25, Math.PI - .25); g.lineWidth = Math.max(1.2, r * .09); g.strokeStyle = o.ink || '#17202b'; g.lineCap = 'round'; g.stroke(); }
};
const STATE = T => T < .3 ? 0 : T < .37 ? 3 : T < .52 ? 1 : T < .74 ? 4 : 2, SN = ['固體', '液體', '氣體', '正在融化', '正在蒸發'];

/* balls：o = { goal: [0,1,2 照順序], T: 開始的溫度 0～1, face } */
W.balls = (host, o, api) => {
  let v = o.T == null ? .08 : o.T, at = 0, hold = 0, won = 0; const tz = x => .12 + x * x * 1.3, seen = [];
  host.innerHTML = `<div class="lab"></div><div class="rd"><b id="stn"></b><span>${(o.goal || []).map(k => `<i data-k="${k}">${SN[k]}</i>`).join('')}</span></div><label class="sl"><span>冷</span><input type="range" id="tmp" min="0" max="100" value="${Math.round(v * 100)}" aria-label="溫度"><span>熱</span></label>`;
  const box = CF.Box(o.n || 52, 15, 10.4, tz(v)); box.step(60);
  const st = stage($('.lab', host), .69, (g, w, h, dt) => {
    box.T += (tz(v) - box.T) * Math.min(1, dt * 1.2); box.step(still() ? 4 : 9); const k = w / box.bw, hot = Math.min(1, v * 1.15);
    g.fillStyle = `rgb(${Math.round(226 + 28 * hot)},${Math.round(240 - 14 * hot)},${Math.round(252 - 40 * hot)})`; g.fillRect(0, 0, w, h);
    for (let i = 0; i < box.n; i++) CF.ball(g, box.X[i] * k, box.Y[i] * k, k * .54, '#1c86d8', { face: o.face, ink: '#fff' });
    const s = STATE(box.T); $('#stn', host).textContent = SN[s]; if (won || !o.goal) return; if (s === o.goal[at]) { hold += dt; if (hold > 1) { const c = $(`[data-k="${s}"]`, host); if (c) c.classList.add('on'); hold = 0; at++; S.pop(); if (at >= o.goal.length) { won = 1; api.win(); } } } else hold = 0;
  }, { label: '一箱小球，拉溫度看它們怎麼動' });
  $('#tmp', host).oninput = e => { v = e.target.value / 100; }; return { stop: st.stop, solve() { let k = 0; const X = [.05, .5, .95]; const f = () => { if (won || !host.isConnected) return; const r = $('#tmp', host); r.value = X[o.goal[Math.min(at, o.goal.length - 1)]] * 100; v = r.value / 100; if (k++ < 60) setTimeout(f, 300); }; f(); } };
};

/* syringe：兩支針筒，一支裝空氣、一支裝水。推桿推推看 */
W.syringe = (host, o, api) => {
  const P = [0, 0]; let won = 0, tried = [0, 0]; const N = 26, air = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), u: (Math.random() - .5) * 1.4, v: (Math.random() - .5) * 1.4 }));
  host.innerHTML = `<div class="lab"></div><label class="sl"><span>空氣</span><input type="range" id="s0" min="0" max="100" value="0" aria-label="推空氣針筒"><span>推</span></label><label class="sl"><span>水</span><input type="range" id="s1" min="0" max="100" value="0" aria-label="推水針筒"><span>推</span></label>`;
  const st = stage($('.lab', host), .62, (g, w, h, dt) => {
    g.fillStyle = '#eaf4fc'; g.fillRect(0, 0, w, h);
    [0, 1].forEach(k => {
      const y = h * (k ? .56 : .1), H = h * .3, x0 = w * .1, L = w * .66, p = P[k] * (k ? .03 : .62), x1 = x0 + L * (1 - p);
      g.fillStyle = '#fff'; g.fillRect(x0, y, L, H); if (k) { g.fillStyle = '#bfe0f7'; g.fillRect(x0, y, x1 - x0, H); }
      const r = Math.min(H * .1, w * .02);
      if (!k) air.forEach(a => { a.x += a.u * dt; a.y += a.v * dt; const mx = (x1 - x0 - r * 2) / L; if (a.x < 0) { a.x = 0; a.u = Math.abs(a.u); } if (a.x > mx) { a.x = mx; a.u = -Math.abs(a.u); } if (a.y < 0) { a.y = 0; a.v = Math.abs(a.v); } if (a.y > 1) { a.y = 1; a.v = -Math.abs(a.v); } CF.ball(g, x0 + r + a.x * L, y + r + a.y * (H - 2 * r), r, '#f2a51b'); });
      else { const q = r * 1.02, nx = Math.floor((x1 - x0 - q) / (q * 2)), ny = Math.floor(H / (q * 1.8)); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) CF.ball(g, x0 + q + i * q * 2 + (j % 2 ? q : 0) + (still() ? 0 : Math.sin(performance.now() / 160 + i * 2.3 + j) * q * .12), y + q + j * q * 1.8, q * .95, '#1c86d8'); }
      g.fillStyle = '#17202b'; g.fillRect(x1, y, w * .025, H); g.fillStyle = '#8fa1b5'; g.fillRect(x1 + w * .025, y + H * .4, L * .24, H * .2); g.fillStyle = '#5b6b7e'; g.fillRect(x1 + w * .025 + L * .24, y + H * .12, w * .02, H * .76);
      g.lineWidth = 3; g.strokeStyle = '#17202b'; g.strokeRect(x0, y, L, H); g.fillStyle = '#17202b'; g.fillRect(x0 - w * .05, y + H * .4, w * .05, H * .2);
      g.font = `700 ${Math.max(13, w * .036)}px "Noto Sans TC",sans-serif`; g.textAlign = 'left'; g.fillText(k ? '水：小球已經擠在一起' : '空氣：小球中間有很多空位', x0, y - 6);
    });
  });
  [0, 1].forEach(k => { const e = $('#s' + k, host); e.oninput = () => { P[k] = e.value / 100; if (P[k] > .85) tried[k] = 1; if (tried[0] && tried[1] && !won) { won = 1; api.win(); } }; const back = () => { if (!k || !e.isConnected) return; e.value = 0; P[k] = 0; }; e.onchange = back; });
  return { stop: st.stop, solve() { [0, 1].forEach(k => { const e = $('#s' + k, host); e.value = 100; e.oninput(); }); } };
};

/* diffuse：冷水和熱水各滴一滴墨水，看誰散得快 */
W.diffuse = (host, o, api) => {
  let on = 0, t = 0, won = 0; const mk = () => Array.from({ length: 160 }, () => ({ x: .5 + (Math.random() - .5) * .06, y: .08 + Math.random() * .05 })), D = [mk(), mk()], sp = [.045, .13];
  host.innerHTML = `<div class="lab"></div><button type="button" class="chk" id="drop">各滴一滴墨水</button>`;
  const st = stage($('.lab', host), .66, (g, w, h, dt) => {
    g.fillStyle = '#f4f7fa'; g.fillRect(0, 0, w, h); if (on) t += dt;
    [0, 1].forEach(k => {
      const x = w * (k ? .56 : .08), W2 = w * .36, y = h * .16, H = h * .7; g.fillStyle = k ? '#fde3d3' : '#d3e9fa'; g.fillRect(x, y + H * .1, W2, H * .9);
      if (on) D[k].forEach(p => { const s = sp[k] * Math.sqrt(dt) * 1.25, a = Math.random() * 6.283; p.x = Math.max(.02, Math.min(.98, p.x + Math.cos(a) * s)); p.y = Math.max(.02, Math.min(.98, p.y + Math.sin(a) * s + dt * .012)); g.beginPath(); g.arc(x + p.x * W2, y + H * .1 + p.y * H * .9, w * .011, 0, 7); g.fillStyle = 'rgba(70,30,140,.62)'; g.fill(); });
      g.lineWidth = 4; g.strokeStyle = '#17202b'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x, y); g.lineTo(x, y + H); g.lineTo(x + W2, y + H); g.lineTo(x + W2, y); g.lineTo(x + W2 + 4, y); g.stroke();
      g.fillStyle = '#17202b'; g.textAlign = 'center'; g.font = `700 ${Math.max(14, w * .042)}px "Noto Sans TC",sans-serif`; g.fillText(k ? '熱水' : '冷水', x + W2 / 2, h * .96);
    });
    if (t > 5 && !won) { won = 1; api.win(); }
  });
  $('#drop', host).onclick = e => { S.pop(); on = 1; e.target.disabled = true; e.target.textContent = '看，正在散開'; }; return { stop: st.stop, solve() { $('#drop', host).click(); } };
};
}
