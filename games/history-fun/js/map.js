/* 【map.js】世界地圖：可以左右轉一整圈。HS.map(放的地方) → { set(記號), lines(連線), to(經度), … }
   陸地的形狀用小鎮國際館的地圖合成一整片，不畫現在的國界，因為每個時代的國界都不一樣。 */
(() => {
  const { $, $$, still } = HS, X = lon => (lon + 180) / 360 * 1000, Y = lat => (84 - lat) / 141 * 470, Y0 = 18, VH = 424;
  HS.XY = (lon, lat) => [X(lon), Y(lat) - Y0];
  HS.map = host => {
    host.classList.add('mp'); host.innerHTML = `<div class="mpw">${[0, 1, 2].map(() => `<div class="mpt"><svg class="ld" viewBox="0 ${Y0} 1000 ${VH}" preserveAspectRatio="none" aria-hidden="true"><path d="${HS.LAND}"/></svg><svg class="ln" viewBox="0 0 1000 ${VH}" preserveAspectRatio="none" aria-hidden="true"></svg><div class="mk"></div></div>`).join('')}</div>`;
    const w = $('.mpw', host), T = $$('.mpt', host); let W = 1000, H = 400, ch = 400, cw = 390, x = 0, z = 1, raf = 0, items = [], L = [], tap = null;
    const draw = () => { x = ((x % W) + W) % W; w.style.transform = `translate(${cw / 2}px,${ch / 2}px) scale(${z}) translate(${-(x + W + cw / 2)}px,${-H / 2}px)`; host.style.setProperty('--k', z < 1 ? (z ** -.55).toFixed(3) : 1); }; // x：畫面左邊在第幾個像素
    function size() { const mid = (x + cw / 2) / W, r = host.getBoundingClientRect(); if (!r.width || (r.width === cw && r.height === ch && host._p)) return; ch = r.height; cw = r.width; W = Math.max(cw, cw > 700 ? Math.min(ch / VH * 1000, cw * 1.4) : ch / VH * 1000); H = W * VH / 1000; w.style.width = W * 3 + 'px'; w.style.height = H + 'px'; T.forEach(t => (t.style.width = W + 'px')); x = mid * W - cw / 2; place(); path(); draw(); }
    /* 記號擠在一起時互相推開，用細線連回真正的位置 */
    function place() {
      const s = cw < 600 ? 54 : 64, P = items.map(i => { const [a, b] = HS.XY(i.lon, i.lat); return { ox: a / 1000 * W, oy: b / VH * H, x: a / 1000 * W, y: b / VH * H, i }; });
      for (let k = 0; k < 160; k++) { let mv = 0; for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) { let dx = P[b].x - P[a].x; if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W; let dy = P[b].y - P[a].y; const mx = s + 4, my = s + 25, ox = mx - Math.abs(dx), oy = my - Math.abs(dy); if (ox > 0 && oy > 0) { mv = 1; if (ox / mx < oy / my) { const q = (dx < 0 ? -1 : 1) * ox / 2; P[a].x -= q; P[b].x += q; } else { const q = (dy < 0 ? -1 : 1) * oy / 2; P[a].y -= q; P[b].y += q; } } } P.forEach(p => { p.y = Math.min(H - s / 2 - 20, Math.max(s / 2 + 4, p.y)); }); if (!mv) break; }
      host._p = P; const far = p => Math.hypot(p.x - p.ox, p.y - p.oy) > 12;
      T.forEach((t, n) => { $('.mk', t).innerHTML = `<svg class="lead" width="${W}" height="${H}">${P.filter(far).map(p => `<path d="M${p.ox} ${p.oy}L${p.x} ${p.y}"/><circle cx="${p.ox}" cy="${p.oy}" r="4"/>`).join('')}</svg>` + P.map(p => `<button class="mb ${p.i.cls || ''}" data-id="${p.i.id}" style="left:${p.x}px;top:${p.y}px;--s:${s}px;--c:${HS.LANE[p.i.lane][1]}" ${n === 1 ? '' : 'tabindex="-1" aria-hidden="true"'} aria-label="${p.i.label}">${p.i.html}<b>${p.i.tag}</b></button>`).join(''); });
    }
    const at = k => { if (Array.isArray(k)) { const [a, b] = HS.XY(k[1], k[2]); return [a, b]; } const p = (host._p || []).find(p => p.i.id === k); return p ? [p.x / W * 1000, p.y / H * VH] : null; };
    function path() { // 連線：走比較近的那一邊，可以越過地圖邊界
      const h = L.map(l => { const a = at(l[0]), b = at(l[1]); if (!a || !b) return ''; let bx = b[0]; if (bx - a[0] > 500) bx -= 1000; if (bx - a[0] < -500) bx += 1000; const mx = (a[0] + bx) / 2, my = Math.max(8, Math.min(a[1], b[1]) - Math.abs(bx - a[0]) * .16 - 14), d = `M${a[0]} ${a[1]}Q${mx} ${my} ${bx} ${b[1]}`; return `<path class="k-${l[2]}" d="${d}" pathLength="100"/>${still() || l[2] === 'same' ? '' : `<circle r="5" class="dot"><animateMotion dur="2.200s" repeatCount="indefinite" path="${d}"/></circle>`}`; }).join('');
      T.forEach(t => ($('.ln', t).innerHTML = h));
    }
    /* 轉到某個經度；q 是縮小幾倍（看連線的時候，兩邊才看得到） */
    function to(lon, fast, q = 1) { const want = X(lon) / 1000 * W - cw / 2, z0 = z; let d = ((want - x) % W + W) % W; if (d > W / 2) d -= W; cancelAnimationFrame(raf); if (fast || still()) { x += d; z = q; return draw(); } const x0 = x, t0 = performance.now(), ms = 420 + Math.abs(d) * .5; (function go(t) { const k = Math.min(1, Math.max(0, (t - t0) / ms)), m = 1 - (1 - k) ** 3; x = x0 + d * m; z = z0 + (q - z0) * m; const e = x; draw(); if (k < 1) { x = e; raf = requestAnimationFrame(go); } })(t0); }
    function fit(a, b) { let d = b - a; if (d > 180) d -= 360; if (d < -180) d += 360; to(a + d / 2, 0, Math.max(.4, Math.min(1, (cw - 90) / (Math.abs(d) / 360 * W + 1)))); }
    /* 用手指拖 */
    let p0 = null, v = 0;
    host.addEventListener('pointerdown', e => { cancelAnimationFrame(raf); p0 = { x: e.clientX, y: e.clientY, s: x, id: e.pointerId, m: 0, t: e.timeStamp, lx: e.clientX }; v = 0; });
    host.addEventListener('pointermove', e => { if (!p0 || e.pointerId !== p0.id) return; const d = e.clientX - p0.x; if (!p0.m && Math.abs(d) > 7) { p0.m = 1; try { host.setPointerCapture(e.pointerId); } catch (_) {} host.classList.add('drag'); } if (p0.m) { x = p0.s - d / z; const dt = Math.max(1, e.timeStamp - p0.t); v = v * .6 + (p0.lx - e.clientX) / dt * .4; p0.t = e.timeStamp; p0.lx = e.clientX; draw(); } });
    const up = e => { if (!p0) return; const m = p0.m; p0 = null; host.classList.remove('drag'); if (!m) return; host._mv = Date.now(); if (still()) return; let q = v * 16; (function go() { q *= .93; if (Math.abs(q) < .3) return; x += q; draw(); raf = requestAnimationFrame(go); })(); };
    host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
    host.addEventListener('click', e => { if (Date.now() - (host._mv || 0) < 250) return; const b = e.target.closest('.mb'); if (b && tap) tap(b.dataset.id, b); else if (!b && tap) tap(null); });
    host.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x += e.deltaX; draw(); } }, { passive: false });
    const ro = new ResizeObserver(size); ro.observe(host); x = 0; size();
    return { host, set(a) { items = a; L = []; place(); path(); }, lines(a) { L = a; path(); }, to, fit, size, on(f) { tap = f; }, cls(id, c, on) { $$(`.mb[data-id="${id}"]`, host).forEach(b => b.classList.toggle(c, on)); }, shake(id) { $$(`.mb[data-id="${id}"]`, host).forEach(b => { b.classList.remove('shk'); void b.offsetWidth; b.classList.add('shk'); }); }, off() { ro.disconnect(); cancelAnimationFrame(raf); }, turn(d) { cancelAnimationFrame(raf); to(((x + cw / 2) / W * 360 - 180) + d); } };
  };
})();
