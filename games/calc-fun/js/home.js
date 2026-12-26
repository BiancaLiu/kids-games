/* 【home.js】首頁：上面是可以拖的雲霄飛車，下面是一條軌道串起來的課程表 */
{
const { $, $$, S, hush, cfg, best, coins, buddy, ic, anim, clamp, num, slope } = CF; const app = () => $('#app');
const town = /[?&]from=town\b/.test(location.search), inHub = () => { try { return window.parent !== window; } catch (e) { return true; } };
const out = () => { if (town) return void (location.href = '../art-town/'); if (inHub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
/* 軌道就是這個函數，坡度是真的算出來的 */
const f = x => 2.2 + 1.45 * Math.sin(x * .95 + .4) + .55 * Math.sin(x * 2.1 + 2.2); let raf = 0, X = 1.1;
function hero(el) {
  cancelAnimationFrame(raf); let hold = 0, dir = 1, last = 0, W = 0, H = 0; const x1 = 10, px = x => x / x1 * W, py = y => H - 46 - y / 4.4 * (H * .42);
  function bg() {
    W = el.clientWidth; H = el.clientHeight; let d = '', posts = ''; for (let i = 0; i <= 160; i++) { const x = i / 160 * x1; d += `${i ? 'L' : 'M'}${px(x).toFixed(1)} ${py(f(x)).toFixed(1)}`; } const n = Math.max(9, Math.round(W / 46)); for (let i = 0; i <= n; i++) { const x = i / n * x1, a = px(x), b = py(f(x)); posts += `<path d="M${a.toFixed(1)} ${b.toFixed(1)}V${H}"/>`; if (i < n) posts += `<path d="M${a.toFixed(1)} ${(b + (H - b) * .5).toFixed(1)}L${px((i + 1) / n * x1).toFixed(1)} ${H}" opacity=".5"/>`; }
    const hill = (y, a, k, c) => { let p = `M0 ${H}`; for (let i = 0; i <= 40; i++) { const t = i / 40; p += `L${(t * W).toFixed(1)} ${(H - y - a * Math.sin(t * k + y)).toFixed(1)}`; } return `<path d="${p}L${W} ${H}Z" fill="${c}"/>`; };
    const cl = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 22A13 13 0 0 1 14 9A18 18 0 0 1 48 6A14 14 0 0 1 70 22Z" fill="#fff" opacity=".92"/>`;
    el.querySelector('.bgs').innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc3dd"/><stop offset="1" stop-color="#d6f3ec"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/><circle cx="${W * .9}" cy="98" r="25" fill="#ffd95e"/>${cl(W * .4, 14, .8)}${cl(W * .05, H * .47, .7)}${cl(W * .74, H * .36, 1.1)}${hill(76, 16, 7, '#a9dcb6')}${hill(44, 12, 9, '#6fc08a')}<g stroke="#fff" stroke-width="2.500" fill="none" opacity=".85">${posts}</g><path d="${d}" fill="none" stroke="#a42a18" stroke-width="12" stroke-linejoin="round" transform="translate(0 4)"/><path d="${d}" fill="none" stroke="#e2452f" stroke-width="8" stroke-linejoin="round"/>${hill(16, 5, 14, '#2f8f5b')}</svg>`;
  }
  function car() { const m = slope(f, X), a = Math.atan2(py(f(X) + m) - py(f(X)), px(X + 1) - px(X)) * 180 / Math.PI; el.querySelector('.car').innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><g transform="translate(${px(X).toFixed(1)} ${(py(f(X)) - 4).toFixed(1)}) rotate(${a.toFixed(1)}) scale(1.25)"><path d="M-78 0H78" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="1 8"/>${CF.cartArt}</g></svg>`; const w = Math.abs(m) < .12 ? '平平的' : m > 0 ? '往上爬' : '往下衝'; $('#sl').innerHTML = `坡度 <b>${num(m, 1)}</b> ${w}`; }
  const mv = e => { const r = el.getBoundingClientRect(); X = clamp((e.clientX - r.left) / W * x1, .55, 9.45); car(); };
  const zone = el.querySelector('.zone'); zone.onpointerdown = e => { hold = 1; try { zone.setPointerCapture(e.pointerId); } catch (x) {} mv(e); }; zone.onpointermove = e => { if (hold) mv(e); }; zone.onpointerup = zone.onpointercancel = () => { hold = 0; }; zone.onkeydown = e => { const k = { ArrowLeft: -.15, ArrowRight: .15 }[e.key]; if (k) { e.preventDefault(); hold = 1; X = clamp(X + k, .55, 9.45); car(); } }; zone.onblur = () => { hold = 0; };
  bg(); car(); const ro = new ResizeObserver(() => { if (!el.isConnected) return ro.disconnect(); if (el.clientWidth !== W) { bg(); car(); } }); ro.observe(el);
  const step = t => { if (!el.isConnected) return; if (!hold && last && !document.hidden) { const m = slope(f, X); X += dir * Math.min(50, t - last) / 1000 * (.75 - .3 * clamp(m * dir, -1, 1)); if (X > 9.3) dir = -1; if (X < .7) dir = 1; car(); } last = t; raf = requestAnimationFrame(step); }; if (!CF.still()) raf = requestAnimationFrame(step);
}
const RH = 88;
CF.home = to => {
  hush(); CF.play = null; document.body.className = 'home'; const LS = CF.LESSONS, live = l => !!l.pages, lastL = LS.find(l => l.id === cfg().last && live(l)), nextL = lastL && !best(lastL.id) ? lastL : LS.find(l => live(l) && !best(l.id)) || lastL || LS[0], n = LS.filter(l => best(l.id)).length;
  const px = i => 40 + 20 * Math.sin(i * 1.35 + .5);
  app().innerHTML = `<section class="top"><div class="bgs"></div><div class="car"></div><div class="zone" tabindex="0" role="slider" aria-label="拖著車子走，看坡度怎麼變" aria-valuetext="坡度"></div><header><button type="button" class="ib" id="bk" ${window.CFPV ? 'hidden' : ''} aria-label="${town ? '回小鎮' : '回樂園'}">${ic.home}</button><span class="coin">${ic.coin}<b>${coins()}</b></span><span id="kg-cloud-slot"></span></header><div class="ti"><h1>微積分好好玩</h1><p>從零開始，用玩的學會微積分。</p></div><output id="sl"></output></section>
  <main class="wrap"><div class="cta"><button type="button" class="b1" id="go">${n || (cfg().at || {})[nextL.id] ? '接著學' : '從第一課開始'}：${nextL.n}</button><p>${n ? `學完 ${n} 課，一共 ${LS.length} 課。` : `一共 ${LS.length} 課，不用先會高中數學。`}</p></div>
  ${CF.STAGES.map((s, k) => { const A = LS.filter(l => l.st === k + 1), h = A.length * RH; let d = ''; for (let j = 0; j <= A.length * 12; j++) { const i = j / 12 - .5; d += `${j ? 'L' : 'M'}${px(i).toFixed(1)} ${((i + .5) * RH).toFixed(1)}`; } return `<section class="st ${s.who === 'di' ? 'acc' : 'chg'}"><div class="sh"><span>${buddy(s.who)}</span><div><h2>${s.n}</h2><p>${s.d}</p></div></div><div class="ls"><svg class="trk" width="84" height="${h}" aria-hidden="true"><path class="t1" d="${d}"/><path class="t2" d="${d}"/></svg>${A.map((l, i) => { const b = best(l.id), c = l === nextL; return `<div class="row${c ? ' now' : ''}${b ? ' got' : ''}" id="r-${l.id}"><i class="stn" style="left:${px(i).toFixed(1)}px">${b ? ic.ok : LS.indexOf(l) + 1}</i><button type="button" class="les" data-l="${l.id}" ${live(l) ? '' : 'disabled'}><b>${l.n}</b><small>${live(l) ? l.d : l.d + '（準備中）'}</small></button>${l.gen && live(l) ? `<button type="button" class="dr" data-p="${l.id}" aria-label="練習${l.n}">練習${b > 1 ? `<span>${'★'.repeat(b - 1)}</span>` : ''}</button>` : ''}</div>`; }).join('')}</div></section>`; }).join('')}</main>`;
  hero($('.top')); $('#bk').onclick = () => { S.tap(); out(); }; $('#go').onclick = () => { S.tap(); CF.open(nextL.id); };
  $('.wrap').onclick = e => { const a = e.target.closest('[data-l]'), p = e.target.closest('[data-p]'); if (a && !a.disabled) { S.tap(); CF.open(a.dataset.l); } else if (p) { S.tap(); CF.drill(p.dataset.p); } };
  const r = to && $('#r-' + to); if (r) r.scrollIntoView({ block: 'center' }); else scrollTo(0, 0);
};
/* 網址後面加 #課的代號，可以直接打開那一課（國中高中數學會連過來） */
const jump = () => { const l = CF.LESSONS.find(x => x.id === location.hash.slice(1) && x.pages); if (l) CF.open(l.id, 0); return !!l; };
CF.boot = () => { if (!jump()) CF.home(); addEventListener('hashchange', jump); };
}
/* 雲端登入牌子只放一次，換頁會重畫標頭，所以記住它，回首頁再放回去；上課時收起來 */
(() => {
  let host, seated;
  new MutationObserver(() => {
    const h = document.getElementById('kg-cloud'), s = document.getElementById('kg-cloud-slot'); if (h && h !== host) { host = h; seated = h.parentNode !== document.body; } if (!host) return;
    if (!seated) { const d = s ? '' : 'none'; if (host.style.display !== d) host.style.display = d; } else if (s && !s.contains(host)) s.appendChild(host);
  }).observe(document.body, { childList: true, subtree: true });
})();
