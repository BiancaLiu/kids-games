/* 【kit-count.js】莫耳天平：放幾莫耳，秤上就是幾克；顆數也跟著變 */
{
const { $, $$, S, W, stage, fmt, chem } = CF, { mass, col } = window.CFD;
/* mole：o = { goal: [{ f: 'H2O', g: 36, q: 題目 } 或 { f, n: 2, q }], show: 0 不顯示莫耳數 } */
const LOOK = { H2O: ['#9fd3f5', 1], C: ['#2f3640', 0], NaCl: ['#eef2f6', 0], Fe: ['#8b929c', 0], Cu: ['#b9713a', 0], C6H12O6: ['#fbfbf7', 0], CO2: ['#dfe6ee', 0], S: ['#f2c31b', 0], Al: ['#c3cad3', 0], CaCO3: ['#f4f4f0', 0] };
W.mole = (host, o, api) => {
  let at = 0, n = 0, won = 0, shown = 0; const f = () => o.goal[at].f, M = () => mass(f(), 1);
  host.innerHTML = `<p class="cnt" id="mq"></p><div class="lab"></div><label class="sl"><span id="mf"></span><input type="range" id="mr" min="0" max="${(o.max || 5) * 4}" step="1" value="0" aria-label="放幾莫耳"><output id="mn" class="mo"></output></label><button type="button" class="chk" id="mk">就是這樣</button>`;
  const show = () => { $('#mq', host).innerHTML = `<b>${at + 1}／${o.goal.length}</b> ${fmt(o.goal[at].q)}`; $('#mf', host).innerHTML = chem(f()); $('#mn', host).textContent = `${n} mol`; };
  const st = stage($('.lab', host), .62, (g, w, h, dt) => {
    shown += (n - shown) * Math.min(1, dt * 9); const [c, liq] = LOOK[f()] || ['#dfe6ee', 0], cx = w / 2, by = h * .66; g.fillStyle = '#f3f5f8'; g.fillRect(0, 0, w, h);
    const V = Math.min(1, shown * M() / 330); if (liq) { const W2 = w * .3, H = h * .46; g.fillStyle = '#fff'; g.fillRect(cx - W2 / 2, by - H, W2, H); g.fillStyle = c; g.fillRect(cx - W2 / 2, by - H * V * 1.6, W2, H * V * 1.6); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(cx - W2 / 2 + 8, by - H + 8, 7, H - 20); g.lineWidth = 3; g.strokeStyle = '#17202b'; g.beginPath(); g.moveTo(cx - W2 / 2 - 5, by - H); g.lineTo(cx - W2 / 2, by - H); g.lineTo(cx - W2 / 2, by); g.lineTo(cx + W2 / 2, by); g.lineTo(cx + W2 / 2, by - H); g.lineTo(cx + W2 / 2 + 5, by - H); g.stroke(); }
    else if (V > .002) { const R = w * .34 * Math.cbrt(V), H = R * .95; g.beginPath(); g.moveTo(cx - R, by); g.quadraticCurveTo(cx - R * .35, by - H * 1.05, cx, by - H); g.quadraticCurveTo(cx + R * .35, by - H * 1.05, cx + R, by); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(23,32,43,.45)'; g.stroke(); g.save(); g.clip(); g.beginPath(); g.moveTo(cx + R * .1, by - H * 1.1); g.lineTo(cx + R, by - H); g.lineTo(cx + R, by); g.lineTo(cx + R * .35, by); g.fillStyle = 'rgba(10,20,40,.13)'; g.fill(); g.restore(); }
    g.fillStyle = '#8fa1b5'; g.fillRect(cx - w * .27, by, w * .54, h * .035); g.fillStyle = '#17202b'; g.beginPath(); g.moveTo(cx - w * .3, h * .95); g.lineTo(cx - w * .24, by + h * .035); g.lineTo(cx + w * .24, by + h * .035); g.lineTo(cx + w * .3, h * .95); g.fill(); g.fillStyle = '#c9f2d3'; g.fillRect(cx - w * .16, h * .755, w * .32, h * .14); g.fillStyle = '#17202b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${w * .062}px "Barlow Semi Condensed",sans-serif`; g.fillText((n * M()).toFixed(1).replace(/\.0$/, '') + ' g', cx, h * .83);
  });
  $('#mr', host).oninput = e => { n = e.target.value / 4; show(); };
  $('#mk', host).onclick = () => { if (won) return; const q = o.goal[at], want = q.n != null ? q.n : q.g / M(); if (Math.abs(n - want) > .01) return api.no(n > want ? '放太多了，再少一點。' : '還不夠，再多放一點。'); S.ok(); const r = `${n} mol 的 {${q.f}} 是 ${+(n * M()).toFixed(1)} g。`; if (at + 1 >= o.goal.length) { won = 1; $('#mk', host).disabled = $('#mr', host).disabled = true; return api.win(); } at++; n = 0; $('#mr', host).value = 0; show(); api.tip(r, 0, '對了，換下一個。'); api.say(o.goal[at].q); };
  show(); setTimeout(() => api.say(o.goal[0].q), 0); return { stop: st.stop, solve() { const go = () => { if (won || !host.isConnected) return; const q = o.goal[at]; n = q.n != null ? q.n : q.g / M(); $('#mr', host).value = n * 4; show(); $('#mk', host).click(); setTimeout(go, 700); }; go(); } };
};
}
