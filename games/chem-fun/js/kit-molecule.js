/* 【kit-molecule.js】拼分子：拖原子靠近就會牽手；點一下手可以多牽一隻，不能再多就放開。每種原子有固定幾隻手（H 1、O 2、N 3、C 4…） */
{
const { $, $$, S, W, stage, fmt, chem } = CF, { MOL, HANDS, BY, col } = window.CFD;

/* 兩個分子的接法一樣嗎（原子種類和手都對得上） */
function same(a, b) {
  if (a.a.length !== b.a.length || a.b.length !== b.b.length) return false; const n = a.a.length, adj = m => { const g = Array.from({ length: n }, () => ({})); m.b.forEach(([i, j, k]) => { g[i][j] = k; g[j][i] = k; }); return g; }, A = adj(a), B = adj(b), sig = (m, g, i) => m.a[i] + Object.entries(g[i]).map(([j, k]) => m.a[j] + k).sort().join(''), sa = a.a.map((_, i) => sig(a, A, i)), sb = b.a.map((_, i) => sig(b, B, i));
  if (sa.slice().sort().join() !== sb.slice().sort().join()) return false; const to = Array(n).fill(-1), used = Array(n).fill(0); let cnt = 0;
  const go = i => { if (i === n) return true; if (cnt++ > 60000) return false; for (let j = 0; j < n; j++) { if (used[j] || sa[i] !== sb[j]) continue; let ok = 1; for (const k in A[i]) if (+k < i && B[j][to[k]] !== A[i][k]) { ok = 0; break; } if (!ok) continue; to[i] = j; used[j] = 1; if (go(i + 1)) return true; used[j] = 0; } return false; }; return go(0);
}
const hill = a => { const c = {}; a.forEach(e => { c[e] = (c[e] || 0) + 1; }); const k = Object.keys(c).sort((x, y) => (c.C ? (x === 'C' ? -1 : y === 'C' ? 1 : x === 'H' ? -1 : y === 'H' ? 1 : 0) : 0) || (x < y ? -1 : 1)); return k.map(e => e + (c[e] > 1 ? c[e] : '')).join(''); };
CF.sameMol = same;

/* mol：o = { tray: ['H','O'] 或 { H: 4, C: 1 }, goal: [分子名字], face, fillH: 1 有「補滿氫」, free: 找到幾種就過關, start: 分子名字 } */
W.mol = (host, o, api) => {
  const lim = Array.isArray(o.tray) ? null : o.tray, els = lim ? Object.keys(lim) : o.tray, goal = (o.goal || []).slice(), got = new Set(), P = [], B = []; let drag = null, won = 0, tag = [], uid = 0, near = null;
  host.innerHTML = `${goal.length ? `<div class="goals">${goal.map(n => `<span data-n="${n}">${fmt(n)}</span>`).join('')}</div>` : o.free ? `<div class="goals"><span id="fnd">找到 0 種，目標 ${o.free} 種</span></div>` : ''}<div class="lab board"></div><div class="tray">${els.map(e => `<button type="button" class="atm" data-e="${e}" style="--c:${col(e)[0]};--t:${col(e)[1]}" aria-label="拿一個${BY[e].n}"><b>${e}</b><small>${BY[e].n}${lim ? ` <i>${lim[e]}</i>` : ''}</small></button>`).join('')}</div><div class="tools">${o.fillH ? '<button type="button" id="fh">空的手都補上氫</button>' : ''}<button type="button" id="clr">全部收回來</button></div>`;
  const r = p => (p.e === 'H' ? .052 : .07) * st.w, free = p => HANDS[p.e] - B.reduce((t, b) => t + (b.i === p || b.j === p ? b.n : 0), 0), bond = (p, q) => B.find(b => (b.i === p && b.j === q) || (b.i === q && b.j === p));
  const comp = p => { const s = new Set([p]), q = [p]; while (q.length) { const x = q.pop(); B.forEach(b => { const y = b.i === x ? b.j : b.j === x ? b.i : null; if (y && !s.has(y)) { s.add(y); q.push(y); } }); } return [...s]; };
  const left = e => lim ? lim[e] - P.filter(p => p.e === e).length : 99;
  function tray() { $$('.atm', host).forEach(b => { const n = left(b.dataset.e); b.disabled = n <= 0; const i = $('i', b); if (i) i.textContent = n; }); }
  function look() { // 看看拼出了什麼
    tag = []; const seen = new Set(); for (const p of P) { if (seen.has(p)) continue; const c = comp(p); c.forEach(x => seen.add(x)); if (c.length < 2 || c.some(x => free(x))) continue; const g = { a: c.map(x => x.e), b: B.filter(b => c.includes(b.i)).map(b => [c.indexOf(b.i), c.indexOf(b.j), b.n]) }, m = MOL.find(x => same(g, x)); tag.push({ c, n: m ? m.n : '這樣也接得起來', f: m ? m.f : hill(g.a) }); if (m && !got.has(m.n)) { got.add(m.n); S.ok(); const k = $(`.goals [data-n="${m.n}"]`, host); if (k) k.classList.add('on'); if (m.t && !won) api.tip(`**${m.n}** {${m.f}}：${m.t}`, 0, `${m.n}：${m.t}`); } }
    if (o.free) { const f = $('#fnd', host); f.textContent = `找到 ${got.size} 種，目標 ${o.free} 種`; }
    if (!won && (goal.length ? goal.every(n => got.has(n)) : o.free && got.size >= o.free)) { won = 1; setTimeout(() => api.win(), 500); } tray();
  }
  const link = (p, q, n = 1) => { B.push({ i: p, j: q, n }); look(); }, add = (e, x, y) => { const p = { e, x, y, u: 0, v: 0, id: uid++, s: 0 }; P.push(p); return p; };
  const st = stage($('.lab', host), o.ratio || .8, (g, w, h, dt) => {
    const L = w * .165, sub = 3, k = dt / sub;
    for (let s = 0; s < sub; s++) {
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], bd = bond(a, b); let dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || .1; dx /= d; dy /= d; let f = 0; if (bd) f = -(d - L * (bd.n > 1 ? .95 : 1)) * 220; else if (d < L * 1.75) f = (L * 1.75 - d) * ((drag && (drag.p === a || drag.p === b)) && free(a) && free(b) ? 1.5 : 16); a.u += dx * f * k; a.v += dy * f * k; b.u -= dx * f * k; b.v -= dy * f * k; }
      for (const p of P) { if (drag && drag.p === p) { p.x = drag.x; p.y = drag.y; p.u = p.v = 0; continue; } const q = r(p) + 4; p.u += (w / 2 - p.x) * .7 * k; p.v += (h / 2 - p.y) * .7 * k; p.u *= .965; p.v *= .965; p.x += p.u * k; p.y += p.v * k; if (p.x < q) { p.x = q; p.u = 0; } if (p.x > w - q) { p.x = w - q; p.u = 0; } if (p.y < q) { p.y = q; p.v = 0; } if (p.y > h - q) { p.y = h - q; p.v = 0; } }
    }
    g.clearRect(0, 0, w, h); near = null;
    if (drag && free(drag.p)) { const me = comp(drag.p); let bd = L * 1.35; P.forEach(q => { if (q === drag.p || !free(q) || me.includes(q)) return; const d = Math.hypot(q.x - drag.p.x, q.y - drag.p.y); if (d < bd) { bd = d; near = q; } }); if (near) { g.lineWidth = w * .03; g.strokeStyle = 'rgba(224,37,127,.35)'; g.lineCap = 'round'; g.beginPath(); g.moveTo(drag.p.x, drag.p.y); g.lineTo(near.x, near.y); g.stroke(); } }
    g.lineCap = 'butt'; B.forEach(b => { const dx = b.j.x - b.i.x, dy = b.j.y - b.i.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, gp = w * .022; for (let i = 0; i < b.n; i++) { const o2 = (i - (b.n - 1) / 2) * gp; g.beginPath(); g.moveTo(b.i.x + nx * o2, b.i.y + ny * o2); g.lineTo(b.j.x + nx * o2, b.j.y + ny * o2); g.lineWidth = b.n > 1 ? w * .012 : w * .02; g.strokeStyle = '#5b6b7e'; g.stroke(); } });
    P.forEach(p => {
      p.s = Math.min(1, p.s + dt * 6); const R = r(p) * (.5 + .5 * p.s), f = free(p); if (f > 0) { const as = B.filter(b => b.i === p || b.j === p).map(b => { const q = b.i === p ? b.j : b.i; return Math.atan2(q.y - p.y, q.x - p.x); }), tot = as.length + f; let best = 0, bs = 1e9; for (let t = 0; t < 24; t++) { const a0 = t / 24 * 6.283; let s = 0; for (let i = 0; i < f; i++) { const a = a0 + i * 6.283 / tot; as.forEach(z => { s += 1 / (.15 + 1 - Math.cos(a - z)); }); } if (s < bs - 1e-6) { bs = s; best = a0; } } if (!as.length) best = -Math.PI / 2; for (let i = 0; i < f; i++) { const a = best + i * 6.283 / tot; g.beginPath(); g.moveTo(p.x + Math.cos(a) * R, p.y + Math.sin(a) * R); g.lineTo(p.x + Math.cos(a) * R * 1.5, p.y + Math.sin(a) * R * 1.5); g.lineWidth = w * .016; g.lineCap = 'round'; g.strokeStyle = '#5b6b7e'; g.stroke(); g.beginPath(); g.arc(p.x + Math.cos(a) * R * 1.55, p.y + Math.sin(a) * R * 1.55, w * .014, 0, 7); g.fillStyle = '#e0257f'; g.fill(); } }
      const [c, t] = col(p.e); CF.ball(g, p.x, p.y, R, c, { face: o.face && p.e !== 'H', ink: t }); if (p.e === 'H') { g.lineWidth = 1.5; g.strokeStyle = '#8fa1b5'; g.beginPath(); g.arc(p.x, p.y, R, 0, 7); g.stroke(); }
      g.fillStyle = t; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${R * (o.face && p.e !== 'H' ? .62 : .95)}px "Barlow Semi Condensed","Noto Sans TC",sans-serif`; g.fillText(p.e, p.x, p.y + (o.face && p.e !== 'H' ? -R * .42 : R * .06));
    });
    tag.forEach(t => { const x = t.c.reduce((s, p) => s + p.x, 0) / t.c.length, y = Math.max(...t.c.map(p => p.y + r(p))) + w * .045; g.font = `700 ${Math.max(14, w * .045)}px "Noto Sans TC",sans-serif`; const tw = g.measureText(t.n).width + 18, yy = Math.min(h - w * .035, y); g.fillStyle = '#17202b'; g.beginPath(); if (g.roundRect) g.roundRect(x - tw / 2, yy - w * .034, tw, w * .068, w * .034); else g.rect(x - tw / 2, yy - w * .034, tw, w * .068); g.fill(); g.fillStyle = '#fff'; g.fillText(t.n, x, yy + 1); });
  }, { max: 460, label: '拼分子的桌子' });
  const at = e => { const b = st.c.getBoundingClientRect(); return [(e.clientX - b.left), (e.clientY - b.top)]; };
  st.c.style.touchAction = 'none';
  st.c.onpointerdown = e => { const [x, y] = at(e); let p = null, bd = 1e9; P.forEach(q => { const d = Math.hypot(q.x - x, q.y - y); if (d < Math.max(r(q) * 1.35, 24) && d < bd) { bd = d; p = q; } }); if (p && !(bd > r(p) && tapBond(x, y, 1))) { drag = { p, x: p.x, y: p.y, ox: p.x - x, oy: p.y - y }; try { st.c.setPointerCapture(e.pointerId); } catch (z) {} S.tap(); } else tapBond(x, y); };
  function tapBond(x, y, dry) { let b = null, bd = st.w * .05; B.forEach(q => { const ax = q.i.x, ay = q.i.y, dx = q.j.x - ax, dy = q.j.y - ay, t = Math.max(.25, Math.min(.75, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))), d = Math.hypot(ax + dx * t - x, ay + dy * t - y); if (d < bd) { bd = d; b = q; } }); if (!b) return false; if (dry) return true; if (free(b.i) && free(b.j) && b.n < 3) { b.n++; S.put(); } else { B.splice(B.indexOf(b), 1); S.take(); } look(); return true; }
  st.c.onpointermove = e => { if (!drag) return; const [x, y] = at(e); drag.x = Math.max(10, Math.min(st.w - 10, x + drag.ox)); drag.y = Math.max(10, Math.min(st.h - 10, y + drag.oy)); };
  st.c.onpointerup = st.c.onpointercancel = () => { if (!drag) return; const p = drag.p; if (near && free(p) && free(near)) { S.put(); link(p, near); } drag = null; };
  $('.tray', host).onclick = e => { const b = e.target.closest('.atm'); if (!b || left(b.dataset.e) <= 0) return; if (P.length > 22) return api.tip('桌子滿了，先收一些回來。'); S.pop(); const a = uid * 2.4; add(b.dataset.e, st.w * (.5 + .3 * Math.cos(a)), st.h * (.5 + .3 * Math.sin(a))); look(); };
  $('#clr', host).onclick = () => { S.take(); P.length = B.length = 0; look(); };
  if (o.fillH) $('#fh', host).onclick = () => { let c = 0; P.slice().forEach(p => { while (p.e !== 'H' && free(p) > 0 && left('H') > 0 && P.length < 40) { const a = c++ * 2.4; const q = add('H', p.x + Math.cos(a) * 40, p.y + Math.sin(a) * 40); B.push({ i: p, j: q, n: 1 }); } }); if (c) S.put(); look(); };
  const put = m => { const L = m.a.map((e, i) => add(e, st.w / 2 + Math.cos(i * 2.4) * 50, st.h / 2 + Math.sin(i * 2.4) * 50)); m.b.forEach(([i, j, n]) => B.push({ i: L[i], j: L[j], n })); look(); };
  if (o.start) put(MOL.find(m => m.n === o.start));
  return { stop: st.stop, P, B, st, solve() { const L = goal.length ? goal : MOL.filter(m => m.a.every(e => els.includes(e))).slice(0, o.free).map(m => m.n); let i = 0; const f = () => { if (i >= L.length || !host.isConnected) return; P.length = B.length = 0; const nm = L[i++]; put(MOL.find(m => m.n === nm)); setTimeout(f, 250); }; f(); } };
};

/* 小小的分子圖（SVG），平衡反應式和題目用 */
const PIC = { H2: [['H', -9, 0], ['H', 9, 0]], O2: [['O', -10, 0], ['O', 10, 0]], N2: [['N', -10, 0], ['N', 10, 0]], Cl2: [['Cl', -10, 0], ['Cl', 10, 0]], H2O: [['H', -13, 9], ['H', 13, 9], ['O', 0, 0]], CO2: [['O', -18, 0], ['O', 18, 0], ['C', 0, 0]], CO: [['O', 10, 0], ['C', -9, 0]], NH3: [['H', -14, 8], ['H', 14, 8], ['H', 0, -14], ['N', 0, 0]], CH4: [['H', -14, -8], ['H', 14, -8], ['H', -10, 13], ['H', 10, 13], ['C', 0, 0]], H2O2: [['H', -19, -9], ['H', 19, 9], ['O', -9, 0], ['O', 9, 0]], HCl: [['Cl', 5, 0], ['H', -12, 0]], C2H5OH: [['H', -25, -8], ['H', -19, 14], ['H', -17, -15], ['H', 2, 16], ['H', -1, -16], ['H', 28, 9], ['C', -15, 0], ['C', 0, 0], ['O', 16, 0]], C3H8: [['H', -27, -6], ['H', -20, 14], ['H', -19, -15], ['H', 0, 16], ['H', 0, -16], ['H', 27, -6], ['H', 20, 14], ['H', 19, -15], ['C', -16, 0], ['C', 16, 0], ['C', 0, 0]], P4: [['P', -9, 8], ['P', 9, 8], ['P', 0, -8], ['P', 0, 3]] };
CF.molPic = (f, s = 1) => {
  let a = PIC[f]; if (!a) { const t = window.CFD.atoms(f), L = Object.entries(t).flatMap(([e, n]) => Array(n).fill(e)); if (L.length > 12) return ''; const c = Math.ceil(Math.sqrt(L.length)); a = L.map((e, i) => [e, (i % c - (c - 1) / 2) * 15, (Math.floor(i / c) - (Math.ceil(L.length / c) - 1) / 2) * 15]); }
  const x0 = Math.min(...a.map(q => q[1])) - 12, x1 = Math.max(...a.map(q => q[1])) + 12, y0 = Math.min(...a.map(q => q[2])) - 12, y1 = Math.max(...a.map(q => q[2])) + 12, w = x1 - x0, h = y1 - y0;
  return `<svg class="mp" viewBox="${x0} ${y0} ${w} ${h}" width="${w * s}" height="${h * s}" aria-hidden="true">${a.map(([e, x, y]) => { const q = e === 'H' ? 7.5 : 10.5; return `<circle cx="${x}" cy="${y}" r="${q}" fill="${col(e)[0]}" stroke="#17202b" stroke-opacity=".35"/><circle cx="${x - q * .32}" cy="${y - q * .36}" r="${q * .22}" fill="#fff" opacity=".7"/>`; }).join('')}</svg>`;
};
}
