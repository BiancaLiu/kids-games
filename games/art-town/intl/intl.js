/* 【intl/intl.js】國際館：畫面、地圖、護照章、小測驗、點擊 */
/* ===== 國際館 World Hall：世界地圖、國家清單、每國旅行 10 站（地理、首都、歷史、飲食、節日、服裝、景點、動物、神話）、護照章、台灣 22 縣市、小測驗 ===== */
TOWN.push('intl'); PLACES.intl = ['🌏', '國際館', 'World Hall', '#0097a7'];
(function () {
  const css = `.intl .tabs{gap:5px}.intl .tabs button{font-size:13px;padding:3px 10px;min-height:40px}.intl .tabs .zb{font-size:11px}
.inflag{display:inline-block;width:1.5em;height:1.125em;vertical-align:-.22em;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.15);overflow:hidden;flex:none}
.inmapw{position:relative;background:#cfeaf7;border-radius:16px;overflow:hidden;border:2px solid #b3dcef}
.inmap{display:block;width:100%;height:auto;aspect-ratio:4/3;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none}@media (min-width:700px){.inmap{aspect-ratio:2/1}}.inmap.mini{aspect-ratio:16/10}.inmap path{vector-effect:non-scaling-stroke}.inmap .o{fill:#e6e2d3;stroke:#cfc9b3;stroke-width:.6px}
.inmap .c{stroke:#fff;stroke-width:.8px;cursor:pointer}.inmap .c.l{opacity:.72}.inmap .pin.lp:not(.on) text{display:none!important}.inmap.lab2 .pin.lp text{display:block!important;font-size:11px}.inmap .c:hover,.inmap .c.on{opacity:1;filter:brightness(1.12);stroke:#2a2340;stroke-width:1.6px}
.inmap .pin{cursor:pointer}.inmap .pin circle{stroke:#fff}.inmap .pin circle.hit{stroke:none}.inmap .pin text{display:none;font:700 12px Fredoka,"Noto Sans TC",system-ui;fill:#2a2340;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round;pointer-events:none}.inmap.lab .pin text,.inmap .pin.on text{display:block}
.inmap .pin.on circle:not(.hit){stroke:#2a2340;animation:inpulse 1s ease-in-out infinite alternate}@keyframes inpulse{from{opacity:1}to{opacity:.55}}
.inzb{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px;z-index:2}.inzb button{width:44px;height:44px;min-height:44px;border-radius:12px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.18);font:800 22px system-ui;color:#2a2340;padding:0}
.inpzhint{position:absolute;left:8px;bottom:6px;font:700 12px "Noto Sans TC",system-ui;color:#2a2340;background:rgba(255,255,255,.8);border-radius:8px;padding:2px 8px;pointer-events:none}
.inconts{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.inconts button{border:2px solid #b2ebf2;background:#fff;border-radius:999px;padding:4px 11px;font:700 14px "Noto Sans TC",system-ui}.inconts button.on{background:#e0f7fa;border-color:#0097a7}
.ingrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.ingrid button{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;background:#fff;border:2px solid #d7f0f4;border-radius:16px;padding:10px 6px;font:inherit;min-height:120px}
.ingrid button .inflag{width:64px;height:48px}.ingrid button b{font-family:Fredoka,system-ui;font-size:17px}.ingrid button i{position:absolute;top:5px;right:7px;font-style:normal}
.inh3{margin:6px 0 4px;font-size:18px}
.inhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.inhead .inflag{width:72px;height:54px;font-size:0}
.inscn{position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(#e7f7ff,#fffaf2);min-height:170px;display:flex;align-items:center;justify-content:center;padding:10px}
.inscn .big{font-size:64px;line-height:1.1;display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
.inscn .big span{display:inline-block;animation:inbob 1.6s ease-in-out infinite alternate}.inscn .big span:nth-child(2){animation-delay:.3s}.inscn .big span:nth-child(3){animation-delay:.6s}
@keyframes inbob{from{transform:translateY(0)}to{transform:translateY(-8px)}}
.inscn .stampbig{font-size:22px;font-weight:900;color:#c62828;border:5px double #c62828;border-radius:50%;width:170px;height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-12deg);animation:instamp .5s ease-out}
.inscn .stampbig .inflag{width:60px;height:45px;margin-bottom:4px}@keyframes instamp{from{transform:scale(2.2) rotate(-12deg);opacity:0}to{transform:scale(1) rotate(-12deg);opacity:1}}
.inscn .inmap{border-radius:12px}
.inmyth{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.inpass{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;background:#1a3c6e;border-radius:16px;padding:12px}
.inpass button{background:#f6f1e2;border:0;border-radius:10px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;font:700 13px "Noto Sans TC",system-ui;color:#2a2340;min-height:96px}
.inpass button .inflag{width:48px;height:36px}.inpass button.no{opacity:.45;filter:grayscale(1)}.inpass button em{font-style:normal;color:#c62828;font-size:12px}
.intw{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:start}.intw .intwm{order:-1}@media (max-width:640px){.intw{grid-template-columns:1fr}.intw .intwm{order:0}}
.intwbox{position:relative;max-width:440px;margin:0 auto;border-radius:16px;overflow:hidden}.intwmap{display:block;width:100%;aspect-ratio:390/525;height:auto;background:#d6efff;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none}.intwmap path{vector-effect:non-scaling-stroke;stroke:#fff;stroke-width:1px;cursor:pointer}
.intwmap path:hover,.intwmap path.on{filter:brightness(1.15);stroke:#2a2340;stroke-width:2px}.intwmap text{font-weight:700;font-family:"Noto Sans TC",system-ui;font-size:calc(var(--k,1) * 11px);fill:#2a2340;pointer-events:none;paint-order:stroke;stroke:#fff;stroke-width:calc(var(--k,1) * 3px)}
.intwmap .box{fill:#fff;opacity:.55;stroke:#8fb8d4;stroke-dasharray:3 2}
.intwcard{background:#fff;border-radius:16px;padding:12px;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.inline{display:block;width:100%;text-align:left;background:#f4fbfd;border:0;border-radius:12px;padding:8px 10px;margin:6px 0;font:inherit;line-height:1.45}.inline.on{outline:3px solid #0097a7}
.inline b{margin-right:4px}.inwords{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.inwords button{border:2px solid #b2ebf2;background:#fff;border-radius:12px;padding:4px 10px;font:inherit;min-height:40px}.inwords button.on{background:#e0f7fa;outline:3px solid #0097a7}
.inq{background:#fff;border-radius:16px;padding:12px}.inq .qbig{text-align:center;font-size:52px;line-height:1.2}.inq .qbig .inflag{width:150px;height:112px}
.inqo{display:flex;flex-direction:column;gap:8px;margin-top:8px}.inqo .btn{justify-content:flex-start;text-align:left}.inqo .btn.ok{background:#2f9a3c;color:#fff}.inqo .btn.no{background:#e53935;color:#fff}
.inqo .btn .inflag{width:36px;height:27px}
.inmap.cmap{aspect-ratio:1/1;max-height:72vh}@media (min-width:700px){.inmap.cmap{aspect-ratio:4/3}}.inmap .land{stroke:#fff;stroke-width:1px;opacity:.85}.inmap .lk{fill:#9fd3f0;stroke:#7cbfe6;stroke-width:.6px}.inmap .rv{fill:none;stroke:#5aa9e6;stroke-width:1.4px;stroke-linecap:round}
.inmap .cpin text,.intwmap .cpin text{display:block;pointer-events:none}.cpin .ic{font-size:14px;stroke:none!important}.cpin .lb{font:700 12px Fredoka,"Noto Sans TC",system-ui;fill:#2a2340;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round}.cpin.on circle:not(.hit){stroke:#2a2340!important;stroke-width:3.5px}
.intwmap .cpin .lb{font-size:12px}.intwmap text.cn{font-weight:700;font-family:"Noto Sans TC",system-ui}
.inst{background:#fbfeff;border:2px solid #d7f0f4;border-radius:16px;padding:10px;margin-top:8px}.inhd{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.inhd h3{margin:0;flex:1 1 200px;font-size:20px}.inhd small{flex-basis:100%}
.insec{margin:12px 0 4px;font-size:16px}.incards{display:flex;flex-direction:column;gap:8px}
.incard{display:flex;gap:10px;align-items:flex-start;text-align:left;background:#fff;border:2px solid #e3f4f7;border-radius:14px;padding:8px 10px;font:inherit;line-height:1.45;width:100%}
.incard>i{font-style:normal;font-size:34px;line-height:1.15;flex:none;width:44px;text-align:center}.incard b{display:block;font-size:17px}.incard em{display:block;font-style:normal;font-size:13px;color:#00838f;font-weight:700}.incard .zb{display:block}
.incard.on{outline:3px solid #0097a7;background:#f0fbfd}.incard.hasph>i{width:112px;height:84px;border-radius:10px;overflow:hidden;background:#eef7f9;font-size:0;display:flex;align-items:center;justify-content:center}.incard.hasph>i .ine{display:none;font-size:34px}.incard.noph>i .ine{display:inline}.inpic{width:100%;height:100%;display:block;background-repeat:no-repeat;background-color:#eef7f9}.qbig .inpic.big{width:240px;max-width:90%;aspect-ratio:4/3;height:auto;border-radius:14px;margin:0 auto 6px}#inZoom{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);display:flex;flex-direction:column}#inZoom .inzst{flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;margin:8px}#inZoom .inzimg{position:relative;transform-origin:50% 50%;max-width:100%;max-height:100%}#inZoom .inzlo{position:absolute;inset:0;background-repeat:no-repeat}#inZoom img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .2s;user-select:none;-webkit-user-drag:none}#inZoom img.on{opacity:1}#inZoom .inzx{position:absolute;top:10px;right:10px;z-index:2;width:48px;height:48px;border-radius:50%;border:0;background:#fff;font-size:24px;font-weight:800;color:#333;box-shadow:0 2px 8px rgba(0,0,0,.4)}#inZoom .inzcap{color:#fff;text-align:center;font-weight:800;font-size:18px;padding:6px 12px calc(10px + env(safe-area-inset-bottom))}#inZoom .inzcap small{display:block;font-weight:400;font-size:12px;opacity:.75;margin-top:2px}.incard .inpic{cursor:zoom-in}.incred{text-align:left;font-size:13px;line-height:1.5;padding-left:22px;word-break:break-word}.incred a{color:#00838f}@media(max-width:420px){.incard.hasph>i{width:92px;height:69px}}.inpincard{margin:8px 0}.inpincard .incard{border-color:#0097a7}
.intime .incard{border-left:6px solid #0097a7}.inmini{max-width:320px;margin:10px auto 0;border-radius:12px;overflow:hidden}.inmini .inmap{aspect-ratio:16/10}
.cmapw{margin-top:4px}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
})();
let inTab = 'map', inSel = null, inStep = 0, inMax = 0, inBusy = false, inCont = 'all', inTwSel = null, inTwArea = 'all', inQ = null, inFlagsOn = false;
const inOf = id => INTL.find(c => c.id === id);
// 其他國家（簡介版）：基本資料在頁面裡，詳細內容、地圖和國旗放在 intl-lite.json，第一次用到才下載
let inLiteP = null;
function inLite() {
  if (inLiteP) return inLiteP;
  return inLiteP = fetch('intl-lite.json').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
    for (const id in j.c) { const c = inOf(id); if (c) Object.assign(c, j.c[id]); }
    document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${j.f}</svg>`);
  }).catch(e => { inLiteP = null; throw e; });
}
const inN = c => c && c.lite ? 6 : 10;
const inSteps = c => c && c.lite ? IN_STEPS_L : IN_STEPS;
const inCo = k => INTL_CONT.find(c => c[0] === k);
const inFlag = (id, cls) => { if (!inFlagsOn) { inFlagsOn = true; document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${INTL_FLAGS}</svg>`); } return `<svg class="inflag ${cls || ''}" viewBox="0 0 640 480" role="img" aria-label="flag"><use href="#fl-${id}"/></svg>`; };
const IN_COL = { asia: '#ef5350', europe: '#5c6bc0', africa: '#ffa726', namerica: '#26a69a', samerica: '#66bb6a', oceania: '#ab47bc' };
const IN_LAB = { gb: 'l', nz: 'l', kr: 'l', cn: 't', vn: 'l', th: 'l', sg: 'l', in: 't', it: 'b', gr: 'b', es: 'l', ke: 'l', pe: 'l', us: 'b', ca: 't', au: 'l' };
const IN_VB = { all: [0, 0, 1000, 470], asia: [640, 80, 300, 240], europe: [452, 58, 160, 120], africa: [430, 145, 240, 260], namerica: [20, 25, 350, 240], samerica: [250, 230, 185, 238], oceania: [785, 270, 215, 175] };
const inXY = ll => [(ll[0] + 180) / 360 * INTL_MAP.w, (INTL_MAP.lat0 - ll[1]) / (INTL_MAP.lat0 - INTL_MAP.lat1) * INTL_MAP.h];
const inStamps = () => { const s = {}; for (const e of Object.values(ledger())) if (e && e.why === 'intl' && e.ref) s[e.ref] = 1; return s; };
function inMapSvg(vb, sel, mini) {
  let s = `<svg class="inmap${mini ? ' mini' : ''}" data-pz="${mini ? 'mini' : 'world'}" viewBox="${vb.join(' ')}" role="img" aria-label="World map"><rect x="-3000" y="-3000" width="7000" height="7000" fill="#cfeaf7"/><path class="o" d="${INTL_MAP.other}"/>`;
  for (const c of INTL) if (INTL_MAP.mine[c.id]) s += `<path class="c${c.lite ? ' l' : ''}${sel === c.id ? ' on' : ''}" data-incc="${c.id}" fill="${IN_COL[c.cont]}" d="${INTL_MAP.mine[c.id]}"><title>${esc(c.en)} ${c.zh}</title></path>`;
  for (const c of INTL) {
    if (c.lite && !c.pin && sel !== c.id) continue;
    if (c.lite) { const [x, y] = inXY(c.ll), on = sel === c.id; s += `<g class="pin lp${on ? ' on' : ''}" data-incc="${c.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="ps"><circle class="hit" r="11" fill="transparent"/><circle r="${on ? 7 : 4}" fill="${IN_COL[c.cont]}" stroke-width="1.5"/><text x="7" y="4">${c.zh} ${esc(c.en)}</text></g></g>`; continue; }
    const [x, y] = inXY(c.ll), on = sel === c.id, L = IN_LAB[c.id], tx = L === 'l' ? -10 : L === 't' || L === 'b' ? 0 : 10, ty = L === 't' ? -11 : L === 'b' ? 20 : 4, an = L === 'l' ? 'end' : L ? 'middle' : 'start';
    s += `<g class="pin${on ? ' on' : ''}" data-incc="${c.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="ps"><circle class="hit" r="16" fill="transparent"/><circle r="${on ? 8 : 6}" fill="${IN_COL[c.cont]}" stroke-width="2"/><text x="${tx}" y="${ty}" text-anchor="${an}">${c.zh} ${esc(c.en)}</text></g></g>`;
  }
  return s + '</svg>';
}
const IN_ZB = '<div class="inzb"><button data-inz="in" aria-label="Zoom in">＋</button><button data-inz="out" aria-label="Zoom out">－</button><button data-inz="fit" aria-label="Whole map">🗺️</button></div>';
/* 地圖縮放：一根手指拖、兩根手指捏、滾輪、＋－；只改 viewBox，不重畫，所以很順 */
const inView = { world: null, tw: null };
const IN_PZ = { world: [[0, 0, 1000, 470], 45], mini: [[0, 0, 1000, 470], 45], tw: [[0, 0, 390, 525], 60] };
function inPZ(el) {
  const kind = el.dataset.pz, full0 = el.dataset.full ? el.dataset.full.split(' ').map(Number) : null, [full, minW] = full0 ? [full0, full0[2] / 12] : IN_PZ[kind]; let vb = el.getAttribute('viewBox').split(' ').map(Number), raf = 0;
  const W = () => Math.max(1, el.clientWidth), H = () => Math.max(1, el.clientHeight), asp = () => W() / H();
  const fit = r => { let [x, y, w, h] = r; const a = asp(); if (w / h > a) { const nh = w / a; y -= (nh - h) / 2; h = nh; } else { const nw = h * a; x -= (nw - w) / 2; w = nw; } return [x, y, w, h]; };
  const clamp = v => { const F = fit(full); let [x, y, w] = v; w = Math.max(minW, Math.min(F[2], w)); const h = w / asp(); x = Math.max(F[0], Math.min(F[0] + F[2] - w, x)); y = Math.max(F[1], Math.min(F[1] + F[3] - h, y)); return [x, y, w, h]; };
  const paint = () => { raf = 0; el.setAttribute('viewBox', vb.map(n => n.toFixed(2)).join(' ')); const k = vb[2] / W(); el.style.setProperty('--k', k.toFixed(4)); el.querySelectorAll('.ps').forEach(g => g.setAttribute('transform', `scale(${k.toFixed(4)})`)); el.classList.toggle('lab', vb[2] < full[2] * .72); el.classList.toggle('lab2', vb[2] < full[2] * .3); if (kind === 'world') inView.world = vb.slice(); };
  const set = v => { vb = clamp(v); if (!raf) raf = requestAnimationFrame(paint); };
  vb = clamp(fit(vb)); paint();
  const P = new Map(); let moved = false, start = null, base = null;
  const pt = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const mid = ps => [(ps[0][0] + ps[1][0]) / 2, (ps[0][1] + ps[1][1]) / 2], dist = ps => Math.hypot(ps[0][0] - ps[1][0], ps[0][1] - ps[1][1]);
  const snap = () => { const ps = [...P.values()]; base = { vb: vb.slice(), c: ps.length > 1 ? mid(ps) : ps[0], d: ps.length > 1 ? dist(ps) : 0, n: ps.length }; };
  const toW = (p, v) => [v[0] + p[0] * v[2] / W(), v[1] + p[1] * v[3] / H()];
  el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button !== 0) return; P.set(e.pointerId, pt(e)); if (P.size === 1) { moved = false; start = pt(e); } snap(); });
  el.addEventListener('pointermove', e => {
    if (!P.has(e.pointerId)) return; P.set(e.pointerId, pt(e)); const ps = [...P.values()];
    if (!moved) { if (ps.length > 1 || Math.hypot(ps[0][0] - start[0], ps[0][1] - start[1]) > 6) { moved = true; el.style.cursor = 'grabbing'; try { el.setPointerCapture(e.pointerId); } catch (_) {} } else return; }
    if (ps.length !== base.n) snap();
    const c = ps.length > 1 ? mid(ps) : ps[0], s = ps.length > 1 && base.d ? base.d / Math.max(1, dist(ps)) : 1, v0 = base.vb, w = v0[2] * s, h = v0[3] * s, wp = toW(base.c, v0);
    set([wp[0] - c[0] * w / W(), wp[1] - c[1] * h / H(), w, h]); e.preventDefault();
  });
  const up = e => { P.delete(e.pointerId); if (P.size) snap(); else el.style.cursor = ''; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  const zoomAt = (p, s) => { const wp = toW(p, vb), w = vb[2] * s, h = vb[3] * s; set([wp[0] - p[0] * w / W(), wp[1] - p[1] * h / H(), w, h]); };
  el.addEventListener('wheel', e => { e.preventDefault(); zoomAt(pt(e), Math.pow(1.0018, e.deltaY)); }, { passive: false });
  const anim = r => { const a = vb.slice(), b = clamp(fit(r)), t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 380), q = 1 - Math.pow(1 - k, 3); vb = a.map((x, i) => x + (b[i] - x) * q); paint(); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  el._pz = { zoom: s => { const a = vb.slice(), c = [W() / 2, H() / 2], wp = toW(c, a), w = a[2] * s, h = a[3] * s; anim([wp[0] - w / 2, wp[1] - h / 2, w, h]); }, to: anim, fit: () => anim(full) };
}
function inPZAll() { document.querySelectorAll('#placeView svg[data-pz]').forEach(el => { if (!el._pz) inPZ(el); }); }
function inFocusVb(c) { const [x, y] = inXY(c.ll), w = ['sg', 'tw', 'kr'].includes(c.id) || c.pin ? 150 : ['ru', 'kz', 'ar', 'dz', 'cd', 'sa', 'gl', 'mn', 'ly', 'sd', 'ir'].includes(c.id) ? 320 : ['ca', 'us', 'br', 'au', 'cn', 'in'].includes(c.id) ? 320 : 220, h = w * .6; return [Math.round(Math.min(1000 - w, Math.max(0, x - w / 2))), Math.round(Math.min(470 - h, Math.max(0, y - h / 2))), w, Math.round(h)]; }
const IN_SEC = { food: 'fo', fest: 'fe', wear: 'we', places: 'pl', animal: 'an', cities: 'ci' };
const inWords = c => [['in_' + c.id, inFlag(c.id), c.en, c.zh], ['in_' + c.id + '_cap', '🏛️', c.cap[0], c.cap[1] + '（首都）'], ['in_' + c.id + '_hi', '👋', c.hello[0], c.hello[2]]]
  .concat(['cities', 'places', 'food', 'fest', 'wear', 'animal'].flatMap(s => (c[s] || []).map((x, n) => [`iw_${c.id}_${s.slice(0, 2)}${n}`, x[0], x[1], x[2]])).filter(w => w[2] !== c.cap[0]));
const inWordBtn = w => `<button data-say="${w[0]}" data-en="${esc(w[2])}" data-zh="${esc(w[3])}" data-e="${esc(w[1].startsWith('<') ? '🌏' : w[1])}">${w[1]} ${esc(w[2])} <small class="zh">${esc(w[3])}</small></button>`;
const IN_STEPS = [
 ['🗺️', 'Map and where', '地圖和位置', '🏛️', 'Visit the cities', '去城市看看'],
 ['🏛️', 'Capital, cities and hello', '首都、城市和打招呼', '⛰️', 'Explore the land', '去看大自然'],
 ['⛰️', 'Land and weather', '地形和氣候', '📜', 'Travel back in time', '回到過去'],
 ['📜', 'History', '歷史', '🍽️', 'Taste the food', '嚐嚐美食'],
 ['🍽️', 'Food', '飲食', '🎉', 'Join the festivals', '參加節日'],
 ['🎉', 'Festivals', '節日', '👗', 'Try on clothes', '試穿衣服'],
 ['👗', 'Clothes', '服裝', '📸', 'See famous places', '看有名的地方'],
 ['📸', 'Famous places', '有名的地方', '🐾', 'Meet the animals', '看動物'],
 ['🐾', 'Animals and fun facts', '動物和冷知識', '📖', 'Hear a story', '聽神話故事'],
 ['📖', 'Myths and legends', '神話故事', '🛂', 'Get a passport stamp', '蓋護照章']
];
const IN_STEPS_L = [
 ['🗺️', 'Map and where', '地圖和位置', '🏛️', 'Visit the cities', '去城市看看'],
 ['🏛️', 'Capital, cities and hello', '首都、城市和打招呼', '⛰️', 'Explore the land', '去看大自然'],
 ['⛰️', 'Land and weather', '地形和氣候', '🍽️', 'Taste the food', '嚐嚐美食'],
 ['🍽️', 'Food and festivals', '飲食和節日', '📸', 'See famous places', '看有名的地方'],
 ['📸', 'Famous places', '有名的地方', '🐾', 'Meet the animals', '看動物'],
 ['🐾', 'Animals and fun facts', '動物和冷知識', '🛂', 'Get a passport stamp', '蓋護照章']
];
const IN_PT = { mountain: '⛰️', river: '💧', lake: '💧', landmark: '📸', nature: '🌿', island: '🏝️', desert: '🏜️' };
// 一張介紹卡：圖示、名字、說明（中英），點了念
const inImgK = d => d && d[5] ? (d[5].startsWith('ic_') ? d[5].slice(3) : d[5]) : '';
const inPic = (d, big) => { const k = inImgK(d), m = typeof INTL_IMG !== 'undefined' && INTL_IMG[k]; return m ? `<span class="inpic${big ? ' big' : ''}" data-inzoom="${k}" role="img" aria-label="${esc(d[2] || d[1] || '')}" style="background-image:url(intl-img/${m[1]}.jpg);background-size:100% ${m[3] * 100}%;background-position:0 ${m[3] > 1 ? (m[2] / (m[3] - 1) * 100).toFixed(3) : 0}%"></span>` : ''; };
const inCard = (d, sub) => { const p = inPic(d); return `<button class="incard${p ? ' hasph' : ''}" data-say="${d[5]}" data-en="${esc((d[1] ? d[1].replace(/[.!?]$/, '') + '. ' : '') + d[3])}"><i>${p}${p ? `<span class="ine">${d[0]}</span>` : d[0]}</i><span>${d[1] ? `<b>${esc(d[1])} <small class="zh">${esc(d[2])}</small></b>` : ''}${sub ? `<em>${sub}</em>` : ''}${esc(d[3])}<small class="zb">${esc(d[4])}</small></span></button>`; };
const inCards = (arr, sub) => `<div class="incards">${arr.map((d, n) => inCard(d, sub ? sub(d, n) : '')).join('')}</div>`;
// 國家自己的地圖：國界、鄰國、河流湖泊、首都和城市、山河景點（點了有介紹）
function inCMapSvg(c) {
  if (c.id === 'tw') return inTwMapSvg(null, c.cities.map((d, n) => ['c', n, d, inTwXY(d[6].ll)]).concat(c.places.map((d, n) => ['p', n, d, inTwXY(d[6].ll)])));
  const M = c.map, pinCol = IN_COL[c.cont];
  let s = `<svg class="inmap cmap" data-pz="c" data-full="0 0 ${M.w} ${M.h}" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Map of ${esc(c.en)}"><rect x="-2000" y="-2000" width="${M.w + 4000}" height="${M.h + 4000}" fill="#cfeaf7"/><path class="o" d="${M.nb}"/><path class="land" fill="${pinCol}" d="${M.land}"/><path class="lk" d="${M.lk}"/><path class="rv" d="${M.rv}"/>`;
  for (const [x, y, k, n] of M.pins) { const d = (k === 'c' ? c.cities : c.places)[n], cap = k === 'c' && d[6] && d[6].cap, ic = k === 'c' ? (cap ? '⭐' : '🏙️') : (IN_PT[d[6].type] || '📍');
    s += `<g class="pin cpin${cap ? ' cap' : ''}" data-inpin="${k}${n}" transform="translate(${x} ${y})"><g class="ps"><circle class="hit" r="18" fill="transparent"/><circle r="12" fill="#fff" stroke="${cap ? '#c62828' : pinCol}" stroke-width="2.5"/><text class="ic" y="4.5" text-anchor="middle">${ic}</text><text class="lb" x="15" y="4">${esc(d[1])}</text></g></g>`; }
  return s + '</svg>';
}
function inPinCard(c, key) { const d = (key[0] === 'c' ? c.cities : c.places)[+key.slice(1)]; return d ? inCard(d) : ''; }
function inStepHtml(c, i) {
  const sec = (h, zh) => `<h4 class="insec">${h} <span class="zh">${zh}</span></h4>`;
  if (i === 0) return `<div class="inmapw cmapw">${inCMapSvg(c)}${IN_ZB}<span class="inpzhint">點圖示看介紹・☝️ 拖曳　✌️ 放大</span></div><div id="inPinCard" class="inpincard"><p class="zb" style="margin:6px 2px">⭐ 首都　🏙️ 城市　⛰️ 山　💧 河和湖　📸 景點　🌿 大自然　🏝️ 島　🏜️ 沙漠</p></div>` + `<div class="incards">${inCard(['🌏', 'About ' + c.en, c.zh + '是什麼樣的地方', c.intro[0], c.intro[1], `ic_${c.id}_intro`])}${inCard(['📍', 'Where is it?', '在哪裡？', c.where[0], c.where[1], `in_${c.id}_s0`])}</div>` + `<div class="inmini">${inMapSvg(inFocusVb(c), c.id, true)}</div>`;
  if (c.lite && i >= 2) {
    if (i === 2) return sec('⛰️ Land', '地形') + inCards(c.terrain) + sec('🌦️ Weather', '氣候') + inCards(c.climate) + sec('🏞️ Nature on the map', '地圖上的大自然') + inCards(c.places.filter(d => d[6].type !== 'landmark'));
    if (i === 3) return sec('🍽️ Food', '飲食') + inCards(c.food) + sec('🎉 Festivals', '節日') + inCards(c.fest, d => `📅 ${esc(d[6].when[0])} ・ ${esc(d[6].when[1])}`);
    if (i === 4) return inCards(c.places.filter(d => d[6].type === 'landmark').concat(c.places.filter(d => d[6].type !== 'landmark')));
    return sec('🐾 Animals', '動物') + inCards(c.animal) + sec('💡 Fun facts', '冷知識') + inCards(c.fun);
  }
  if (i === 1) return inCards([['👋', 'Capital and hello', '首都和打招呼', c.capS[0], c.capS[1], `in_${c.id}_s1`]]) + `<div class="row" style="margin:4px 0 8px"><button class="btn small blue" data-insay="in_${c.id}_hi" data-en="${esc(c.hello[0])}">👋 ${esc(c.hello[0])} ${c.hello[1] !== c.hello[0] ? esc(c.hello[1]) : ''} 🔊</button></div>` + sec('🏙️ Cities', '城市') + inCards(c.cities, d => d[6] && d[6].cap ? '⭐ Capital 首都' : '');
  if (i === 2) return sec('⛰️ Land', '地形') + inCards(c.terrain) + sec('🌦️ Weather', '氣候') + inCards(c.climate) + sec('🏞️ Nature on the map', '地圖上的大自然') + inCards(c.places.filter(d => d[6].type !== 'landmark'));
  if (i === 3) return `<div class="intime">${inCards(c.hist, d => `🕰️ ${esc(d[6].era[0])} ・ ${esc(d[6].era[1])}`)}</div>`;
  if (i === 4) return inCards(c.food);
  if (i === 5) return inCards(c.fest, d => `📅 ${esc(d[6].when[0])} ・ ${esc(d[6].when[1])}`);
  if (i === 6) return inCards(c.wear);
  if (i === 7) return inCards(c.places.filter(d => d[6].type === 'landmark').concat(c.places.filter(d => d[6].type !== 'landmark')));
  if (i === 8) return sec('🐾 Animals', '動物') + inCards(c.animal) + sec('💡 Fun facts', '冷知識') + inCards(c.fun);
  const m = c.myth;
  return `<p><b>${m.e} ${esc(m.t[0])}</b> <span class="zh">${esc(m.t[1])}</span></p><div class="inmyth">${m.l.map((l, n) => `<button class="inline inml" data-say="ic_${c.id}_y${n}" data-en="${esc(l[0])}">${esc(l[0])}<span class="zb">${esc(l[1])}</span></button>`).join('')}</div>`;
}
function inCountryHtml() {
  const c = inOf(inSel), done = inStamps()[c.id], N = inN(c), ST = inSteps(c), last = inStep >= N, S2 = ST[Math.min(inStep, N - 1)];
  if (c.lite && !c.map) return `<div class="row" style="margin-bottom:8px"><button class="btn ghost small" data-inback="1">⬅️ All countries <span class="zh">回國家清單</span></button></div><div class="mkbox"><div class="inhead">${inFlag(c.id)}<h3 style="margin:0">${esc(c.en)} <span class="zh">${c.zh}</span></h3></div><p class="lead">${inLiteP === null ? '⚠️ Could not load. Check the internet and tap the country again.<span class="zb">載入失敗，請確認網路後再點一次這個國家。</span>' : '⏳ Loading… <span class="zb">載入中…</span>'}</p></div>`;
  let h = `<div class="row" style="margin-bottom:8px"><button class="btn ghost small" data-inback="1">⬅️ All countries <span class="zh">回國家清單</span></button></div>
    <div class="mkbox"><div class="inhead">${inFlag(c.id)}<h3 style="margin:0">${esc(c.en)} <span class="zh">${c.zh}</span> <button class="mksay" data-insay="in_${c.id}" data-en="${esc(c.en)}" aria-label="Listen">🔊</button></h3><span class="zh">${inCo(c.cont)[1]} ${inCo(c.cont)[2]} ${inCo(c.cont)[3]} ・ 🏛️ ${c.cap[1]}${done ? ' ・🛂 已蓋章' : ''}</span></div>
    <div class="mkdots" style="margin-top:8px">${ST.map((x, i) => `<button data-indot="${i}" class="${i === inStep ? 'on' : i <= inMax ? 'ok' : ''}" ${i > inMax ? 'disabled' : ''} aria-label="Stop ${i + 1}">${x[0]}</button>`).join('')}</div>`;
  if (last) h += `<div class="inscn"><div class="stampbig">${inFlag(c.id)}${esc(c.en)}<small>${c.zh}</small><small>✔ VISITED</small></div></div><div class="mkstep"><p style="font-weight:700;margin:6px 0">🎉 Great trip! You visited ${esc(c.en)}. <span class="zb">旅行完成！你去過${c.zh}了，護照上蓋了一個章。</span></p></div>
    <div class="row mkacts"><button class="btn ghost small" data-indot="0">🔁 Visit again <span class="zh">再玩一次</span></button><button class="btn" data-inback="1">🌏 Next country <span class="zh">去下一個國家</span></button><button class="btn ghost small" data-intab="passport">🛂 My passport <span class="zh">我的護照</span></button></div>`;
  else h += `<div class="inst"><div class="inhd"><small>Stop ${inStep + 1} of ${N} <span class="zh">第 ${inStep + 1} 站／共 ${N} 站</span></small><h3>${S2[0]} ${esc(S2[1])} <span class="zh">${S2[2]}</span></h3><button class="btn small" id="inPageRA">🔊 Read this page <small class="zb">念這一頁</small></button></div><div id="inStepBody">${inStepHtml(c, inStep)}</div></div>
    <div class="row mkacts">${inStep ? '<button class="btn ghost small" data-inprev="1">⬅️ Back <span class="zh">上一站</span></button>' : ''}<button class="btn mkgo" data-ingo="1">${S2[3]} ${esc(S2[4])}<small class="zb">${S2[5]}${inStep === N - 1 ? (done ? '（已經有章了）' : `，拿 ${c.lite ? 5 : 10} 金幣！`) : ''}</small></button></div>`;
  h += `${TRIPS[c.id] ? `<div class="row" style="margin-top:10px"><button class="btn blue" data-intrip="${c.id}">✈️ Travel to ${esc(c.en)} <span class="zh">環遊世界：去${c.zh}玩遊戲</span></button></div>` : ''}${c.id === 'tw' ? '<div class="row" style="margin-top:10px"><button class="btn blue" data-intab="tw">🗺️ Explore Taiwan’s cities and counties <span class="zh">認識台灣 22 個縣市</span></button></div>' : ''}</div>
    <div class="scbox mkvocab"><h4>📖 Words <span class="zh">單字</span></h4><div class="row"><button class="btn small" id="inRA">🔊 Read all <small class="zb">全部念</small></button></div><div class="inwords" id="inWords">${inWords(c).map(inWordBtn).join('')}</div></div>
    <div class="intk"></div>`;
  return h;
}
function inListHtml() {
  const D = inStamps(), list = INTL.filter(c => inCont === 'all' || c.cont === inCont);
  return inContHtml() + INTL_CONT.filter(k => inCont === 'all' || k[0] === inCont).map(k => {
    const cs = list.filter(c => c.cont === k[0]); if (!cs.length) return '';
    return `<h4 class="inh3">${k[1]} ${k[2]} <span class="zh">${k[3]}</span></h4><div class="ingrid">${cs.map(c => `<button data-incc="${c.id}">${inFlag(c.id)}<b>${esc(c.en)}</b><span class="zh">${c.zh}</span><small class="zh">🏛️ ${c.cap[1]}</small>${D[c.id] ? '<i>🛂</i>' : ''}</button>`).join('')}</div>`;
  }).join('');
}
const inContHtml = () => `<div class="inconts"><button data-incont="all" class="${inCont === 'all' ? 'on' : ''}">🌐 World <span class="zh">全世界</span></button>${INTL_CONT.map(k => `<button data-incont="${k[0]}" class="${inCont === k[0] ? 'on' : ''}">${k[1]} ${k[2]} <span class="zh">${k[3]}</span></button>`).join('')}</div>`;
// 台灣地圖（縣市）：經緯度換成地圖位置（金門、馬祖在左上角的小框裡）
const IN_TWK = Math.cos(23.7 * Math.PI / 180);
function inTwXY(ll, zh) { if (!ll) return null; const [lo, la] = ll; if (zh === '金門縣' || (lo < 118.6 && la < 24.7)) return [(lo - 118.13) * 150 * 1.6 * IN_TWK + 10, (24.56 - la) * 240 + 40]; if (zh === '連江縣' || la > 25.8) return [(lo - 119.88) * 165 * IN_TWK + 10, (26.40 - la) * 165 + 150]; return [(lo - 119.25) * 150 * IN_TWK, (25.35 - la) * 150]; }
const IN_ACOL = { north: '#4fc3f7', central: '#81c784', south: '#ffb74d', east: '#ba68c8', islands: '#f06292' };
function inTwMapSvg(selI, pins) {
  const R = INTL_TW;
  let svg = `<svg class="intwmap" data-pz="tw" viewBox="0 0 390 525" role="img" aria-label="Map of Taiwan"><rect x="-2000" y="-2000" width="4400" height="4600" fill="#d6efff"/><rect x="4" y="22" width="112" height="78" rx="8" class="box"/><text x="10" y="35">金門 Kinmen</text><rect x="4" y="132" width="122" height="112" rx="8" class="box"/><text x="10" y="145">馬祖 Matsu</text>`;
  R.forEach((r, i) => { const m = INTL_TWMAP[r.zh]; if (!m) return; const dim = inTwArea !== 'all' && r.area !== inTwArea && !pins; svg += `<path data-intw="${i}" class="${selI === i ? 'on' : ''}" fill="${IN_ACOL[r.area]}" opacity="${dim ? .35 : selI != null && selI !== i ? .55 : 1}" d="${m.d}"><title>${r.zh}</title></path>`; });
  R.forEach((r, i) => { const m = INTL_TWMAP[r.zh]; if (!m || ['臺北市', '新竹市', '嘉義市', '基隆市'].includes(r.zh)) return; svg += `<text class="cn" x="${m.c[0]}" y="${m.c[1]}" text-anchor="middle">${r.zh.replace(/[縣市]$/, '')}</text>`; });
  if (pins) pins.forEach(([k, n, d, xy]) => { if (!xy) return; svg += `<g class="pin cpin" data-inpin="${k}${n}" transform="translate(${xy[0].toFixed(1)} ${xy[1].toFixed(1)})"><g class="ps"><circle class="hit" r="18" fill="transparent"/><circle r="12" fill="#fff" stroke="#0097a7" stroke-width="2.5"/><text class="ic" y="4.5" text-anchor="middle">${d[0]}</text><text class="lb" x="15" y="4">${esc(d[1])}</text></g></g>`; });
  return svg + '</svg>';
}
function inTwBox(r) { // 縣市在台灣地圖上的範圍
  const m = INTL_TWMAP[r.zh]; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of m.d.matchAll(/([\d.]+),([\d.]+)/g)) { x0 = Math.min(x0, +q[1]); y0 = Math.min(y0, +q[2]); x1 = Math.max(x1, +q[1]); y1 = Math.max(y1, +q[2]); }
  r.places.forEach(p => { const xy = inTwXY(p[6].ll, r.zh); if (xy) { x0 = Math.min(x0, xy[0]); y0 = Math.min(y0, xy[1]); x1 = Math.max(x1, xy[0]); y1 = Math.max(y1, xy[1]); } });
  const pad = Math.max(12, (x1 - x0) * .25, (y1 - y0) * .25); return [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2];
}
function inTwHtml() {
  const R = INTL_TW, sel = inTwSel != null ? R[inTwSel] : null, AREA = [['all', '🇹🇼', 'All', '全部'], ['north', '⬆️', 'North', '北部'], ['central', '⏺️', 'Central', '中部'], ['south', '⬇️', 'South', '南部'], ['east', '➡️', 'East', '東部'], ['islands', '🏝️', 'Islands', '離島']];
  const V = inTwVisited(), pins = sel ? sel.places.map((d, n) => ['p', n, d, inTwXY(d[6].ll, sel.zh)]) : null;
  const map = `<div class="intwbox inmapw">${IN_ZB}${inTwMapSvg(sel ? inTwSel : null, pins)}<span class="inpzhint">${sel ? '點圖示看介紹・' : '點縣市・'}☝️ 拖曳　✌️ 放大</span></div>`;
  let card;
  if (sel) card = `<div class="intwcard"><h3 style="margin:0 0 6px">${sel.e} ${esc(sel.en)} <span class="zh">${sel.zh}</span> <button class="mksay" data-insay="tw${inTwSel}" data-en="${esc(sel.en)}" aria-label="Listen">🔊</button></h3>
      <div class="row"><button class="btn small" id="inTwRA">🔊 Read all <small class="zb">全部念</small></button><button class="btn ghost small" data-intwback="1">🇹🇼 All of Taiwan <span class="zh">回全台灣</span></button></div>
      <div id="inPinCard" class="inpincard"></div>
      <div id="inTwLines">${inCards([['🗺️', '', '', sel.about[0], sel.about[1], 'tw' + inTwSel + '_ab'], sel.geo, sel.hist])}<h4 class="insec">📸 Places to visit <span class="zh">好玩的地方</span></h4>${inCards(sel.places)}<h4 class="insec">🍽️ Local food <span class="zh">在地美食</span></h4>${inCards(sel.food)}<h4 class="insec">🎉 Festival <span class="zh">節慶</span></h4>${inCards([sel.fest])}<h4 class="insec">💡 Fun facts <span class="zh">冷知識</span></h4>${inCards(sel.fun)}</div>
      <div class="inwords">${sel.places.concat(sel.food, [sel.fest]).map((d, j) => inWordBtn([`tw${inTwSel}_w${j}`, d[0], d[1], d[2]])).join('')}</div></div>`;
  else card = `<div class="intwcard"><p style="margin:0">Tap a place on the map or in the list. The first time you visit each one, you get 2 coins!<span class="zb">點地圖或下面的名字認識每個縣市。每個縣市第一次來看拿 2 金幣！（已經看過 ${Object.keys(V).length} / 22）</span></p></div>`;
  return `<p class="lead">Taiwan has 22 cities and counties. Let's explore them!<span class="zb">台灣有 22 個縣市，一起來認識！</span></p>
    <div class="inconts">${AREA.map(a => `<button data-intwa="${a[0]}" class="${inTwArea === a[0] ? 'on' : ''}">${a[1]} ${a[2]} <span class="zh">${a[3]}</span></button>`).join('')}</div>
    <div class="intw"><div class="intwm">${map}</div><div class="intwc" id="inTwCard">${card}</div></div>
    <div class="ingrid" style="margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">${R.map((r, i) => inTwArea !== 'all' && r.area !== inTwArea ? '' : `<button data-intw="${i}" style="min-height:64px;border-color:${IN_ACOL[r.area]}">${r.e}<b style="font-size:15px">${r.zh}</b><small>${esc(r.en)}</small>${V[r.zh] ? '<i>✅</i>' : ''}</button>`).join('')}</div>`;
}
const inTwVisited = () => { const s = {}; for (const e of Object.values(ledger())) if (e && e.why === 'intl-tw' && e.ref) s[e.ref] = 1; return s; };
function inPassHtml() {
  const D = inStamps(), V = tpStamps(), n = Object.keys(D).filter(k => inOf(k)).length; // V：環遊世界的旅行章
  return `<p class="lead">🛂 My passport: ${n} / ${INTL.length} stamps. Finish all the stops in a country to get its stamp: 10 coins for a big trip (10 stops), 5 coins for a short trip (6 stops).<span class="zb">我的護照：${n} / ${INTL.length} 個章。走完一個國家的每一站就能蓋章：長途旅行（10 站）拿 10 金幣，短程旅行（6 站）拿 5 金幣。藍色的 ✈️ 是在「環遊世界」玩過的旅行章。</span></p>
    <div class="inpass">${INTL.map(c => `<button data-incc="${c.id}" class="${D[c.id] || V[c.id] ? '' : 'no'}">${inFlag(c.id)}${c.zh}<small>${esc(c.en)}</small>${D[c.id] ? '<em>✔ VISITED</em>' : ''}${V[c.id] ? '<em style="color:#0277bd">✈️ TRAVELED</em>' : ''}</button>`).join('')}</div>`;
}
/* 小測驗：國旗、首都、景點、食物、打招呼、在哪一洲、神話 */
function inQuestion() {
  const pool = INTL.filter(x => !x.lite || (x.map && (IN_PK[x.g] || typeof AUP === 'undefined' || !AUP.n))), c = pool[rnd(0, pool.length - 1)], t0 = ['flag', 'cap', 'mark', 'food', 'hello', 'cont', 'myth', 'city', 'fest'][rnd(0, 8)], t = c.lite && t0 === 'myth' ? 'food' : t0, others = shuffle(INTL.filter(x => x.id !== c.id && x.hello[0].replace(/[¡!]/g, '') !== c.hello[0].replace(/[¡!]/g, ''))).slice(0, 2), opts = shuffle([c, ...others]);
  const co = (x, ex) => `${inFlag(x.id)} ${esc(x.en)} <span class="zh">${x.zh}</span>${ex || ''}`, cOpts = opts.map(x => [x.id, co(x), 'in_' + x.id, x.en]);
  if (t === 'flag') return { t, ans: c.id, say: ['in_q_flag', 'Which country has this flag?'], zh: '這是哪一個國家的國旗？', big: inFlag(c.id), opts: cOpts };
  if (t === 'cap') return {
 t,
 ans: c.id,
 say: [`in_${c.id}_qcap`, `What is the capital of ${c.en}?`],
 zh: `${c.zh}的首都是哪裡？`,
 big: inFlag(c.id) + `<div style="font-size:20px;font-weight:800">${esc(c.en)} ${c.zh}</div>`,
 opts: opts.map(x => [x.id, `🏛️ ${esc(x.cap[0])} <span class="zh">${x.cap[1]}</span>`, `in_${x.id}_cap`, x.cap[0]])
};
  if (t === 'cont') { const ks = shuffle(INTL_CONT.filter(k => k[0] !== c.cont)).slice(0, 2).concat([inCo(c.cont)]); return {
 t,
 ans: c.cont,
 say: [`in_${c.id}_qco`, `Which continent is ${c.en} in?`],
 zh: `${c.zh}在哪一洲？`,
 big: inFlag(c.id) + `<div style="font-size:20px;font-weight:800">${esc(c.en)} ${c.zh}</div>`,
 opts: shuffle(ks).map(k => [k[0], `${k[1]} ${esc(k[2])} <span class="zh">${k[3]}</span>`, 'in_co_' + k[0], k[2]])
}; }
  if (t === 'hello') return { t, ans: c.id, say: [`in_${c.id}_qhi`, `Where do people say ${c.hello[0]}?`], zh: `在哪個國家，大家打招呼說「${c.hello[0]}」？`, big: `👋<div style="font-size:24px;font-weight:800">${esc(c.hello[0])}</div>`, opts: cOpts };
  const pick = a => a[rnd(0, a.length - 1)];
  const f = t === 'myth' ? [c.myth.e, c.myth.t[0], c.myth.t[1]] : t === 'mark' ? pick(c.places) : t === 'food' ? pick(c.food) : t === 'fest' ? pick(c.fest) : pick(c.cities.filter(d => !(d[6] && d[6].cap)).length ? c.cities.filter(d => !(d[6] && d[6].cap)) : c.places);
  const qs = {
 mark: ['in_q_mark', 'Which country is this place in?', '這個地方在哪一個國家？'],
 food: ['in_q_food', 'Which country is this food from?', '這個食物來自哪一個國家？'],
 myth: ['in_q_myth', 'Which country does this story come from?', '這個故事來自哪一個國家？'],
 city: ['in_q_city', 'Which country is this city in?', '這個城市在哪一個國家？'],
 fest: ['in_q_fest', 'Which country has this festival?', '哪一個國家有這個節日？']
}[t];
  return { t, ans: c.id, say: [qs[0], qs[1]], zh: qs[2], big: `${(t === 'mark' || t === 'city') && inPic(f, 1) || f[0]}<div style="font-size:20px;font-weight:800">${esc(f[1])} <span class="zh">${f[2]}</span></div>`, opts: cOpts };
}
function inQuizHtml() {
  if (!inQ) inQ = { n: 0, ok: 0, cur: inQuestion(), done: false };
  if (inQ.done) return `<div class="card" style="text-align:center;font-weight:700"><div style="font-size:48px">🏅</div><p>${inQ.ok} / 8 right! You got ${inQ.ok} coins!<span class="zb">答對 ${inQ.ok} / 8 題，拿到 ${inQ.ok} 個金幣！</span></p><button class="btn" id="inQAgain">Play again <span class="zh">再玩一次</span></button></div>`;
  const Q = inQ.cur;
  return `<p class="lead">Pick the answer. 1 coin for each right answer, 8 questions. (Question ${inQ.n + 1}, ${inQ.ok} right)<span class="zb">選答案，答對一題 1 金幣，一輪 8 題。（第 ${inQ.n + 1} 題，答對 ${inQ.ok} 題）</span></p>
    <div class="inq"><div class="bqask"><button class="btn blue" data-insay="${Q.say[0]}" data-en="${esc(Q.say[1])}">🔊 ${esc(Q.say[1])}</button><span class="zh">${esc(Q.zh)}</span></div><div class="qbig">${Q.big}</div>
    <div class="inqo">${Q.opts.map(o => `<button class="btn ghost" data-inans="${o[0]}">${o[1]}</button>`).join('')}</div></div>`;
}
function inCredHtml() {
  const L = [], seen = {};
  const add = (d, where) => { const k = inImgK(d), m = INTL_IMG[k]; if (!m || seen[k]) return; seen[k] = 1; L.push(`<li>${esc(where)}・${esc(d[2] || d[1])}：<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(m[0])}" target="_blank" rel="noopener">${esc(m[0].replace(/_/g, ' '))}</a></li>`); };
  INTL.forEach(c => ['cities', 'places', 'food', 'wear', 'animal'].forEach(s => (c[s] || []).forEach(d => add(d, c.zh))));
  INTL_TW.forEach(r => r.food.forEach(d => add(d, r.zh)));
  INTL_TW.forEach(r => r.places.forEach(d => add(d, r.zh)));
  return `<p class="lead">These real photos come from Wikimedia Commons. Tap a name to see who took it and its license.<span class="zb">國際館的真實照片來自維基共享資源（Wikimedia Commons），點檔名可以看拍攝者和授權方式。</span></p><ol class="incred">${L.join('')}</ol>`;
}
function inMainHtml() {
  const tabs = [['map', '🗺️ World map', '世界地圖'], ['list', '📋 Countries', '國家清單'], ['tw', '🇹🇼 Taiwan', '台灣各縣市'], ['passport', '🛂 Passport', '我的護照'], ['quiz', '🎯 Quiz', '小測驗']];
  let h = `<p class="lead" style="margin:0 0 4px">Travel the world! ${INTL.length} countries to visit. Finish all the stops in a country to get a passport stamp.<span class="zb">環遊世界！共 ${INTL.length} 個國家：26 國是 10 站的長途旅行（首都、地理、歷史、飲食、節日、服裝、神話），其他國家是 6 站的短程旅行。走完就能蓋護照章。</span></p>
    <div class="tabs" style="margin-top:4px">${tabs.map(t => `<button data-intab="${t[0]}" aria-pressed="${inTab === t[0]}">${t[1]} <span class="zb">${t[2]}</span></button>`).join('')}</div>`;
  if (inTab === 'map') h += `<div class="inmapw">${inMapSvg(inView.world || IN_VB[inCont] || IN_VB.all)}${IN_ZB}<span class="inpzhint">☝️ 拖曳移動　✌️ 兩指放大</span></div><p class="zb" style="margin:4px 0 0">點地圖上的國家或圓點就能進去。選一個洲可以放大看：</p>${inContHtml()}
    <p class="zb" style="text-align:center">${INTL_CONT.map(k => `<span style="color:${IN_COL[k[0]]}">●</span> ${k[3]}`).join('　')}</p>`;
  else if (inTab === 'list') h += inListHtml();
  else if (inTab === 'tw') h += inTwHtml();
  else if (inTab === 'passport') h += inPassHtml();
  else if (inTab === 'cred') h += inCredHtml();
  else h += inQuizHtml();
  if (inTab !== 'cred') h += `<div style="text-align:center;margin-top:12px"><button class="btn small blue" data-intrip="1">✈️ Around the World <span class="zh">環遊世界：出發去玩</span></button> <button class="btn small ghost" data-intab="cred">📷 Photo credits <span class="zh">照片來源</span></button></div>`;
  return h;
}
function openIntl(keep) {
  stopRide(); const y = scrollY;
  showPlace(`<div class="intl">${placeHead('🌏', '國際館', 'World Hall', 'in_place')}${inSel ? inCountryHtml() : inMainHtml()}</div>`, keep);
  if (keep) scrollTo(0, y);
  inPZAll();
  if (inSel && TK['in_' + inSel]) tkMount('in_' + inSel, '.intk');
  inPacksNow();
  if (!inSel && inTab !== 'tw') { const was = !!(inLiteP && INTL.find(c => c.lite && c.map)); inLite().then(() => { if (!was && inTab === 'cred' && !inSel && $('placeView').querySelector('.incred')) openIntl(true); }, () => {}); }
}
function inSay(en, key) { speak(en, key); }
const IN_PAGE_LBL = '🔊 Read this page <small class="zb">念這一頁</small>';
function inReadPage(delay) { setTimeout(() => { if (!inSel || inStep >= inN(inOf(inSel)) || raQ || !$('inPageRA')) return; const L = [...document.querySelectorAll('#inStepBody .incard, #inStepBody .inml')]; if (L.length) raStart(L, 'inPageRA', IN_PAGE_LBL); }, delay || 250); }
function inGo() {
  const c = inOf(inSel); inBusy = true; S.tap();
  setTimeout(() => {
    inBusy = false;
    const N = inN(c), K = c.lite ? 5 : 10;
    if (inStep >= N - 1) {
      if (!inStamps()[c.id]) { addLed('intl', { coin: K }, c.id); S.win(); confetti(['🛂', '🪙', '⭐', '🌏']); toast(`You got a stamp from ${c.en}! +${K} coins|蓋到${c.zh}的章了！+${K} 金幣`); }
      else { S.ok(); confetti(['🛂', '⭐']); toast(`You visited ${c.en} again!|又去了一次${c.zh}！`); }
      inStep = N; inMax = N; raStop(); openIntl(true); speak('Great trip! You got a passport stamp!', 'in_stamp'); return;
    }
    inStep++; inMax = Math.max(inMax, inStep); raStop(); openIntl(true); const n = $('inScn'); if (n) n.classList.add('pop');
    inReadPage();
  }, 350);
}
function inOpenCountry(id) { S.tap(); const c = inOf(id); inSel = id; inStep = 0; inMax = inStamps()[id] ? inN(c) : 0; raStop(); $('say').hidden = true; openIntl(); const go = () => inReadPage(400);
  if (c.lite && !c.map) { const sel = id; inLite().then(() => { if (inSel === sel) { openIntl(true); inPacksNow().then(go, go); } }, () => { if (inSel === sel) openIntl(true); }); } else inPacksNow().then(go, go); }
/* 照片放大：先放本機小圖，連得上網路就換成維基共享資源的大圖；可雙指放大、拖曳、點兩下放大 */
function inZoomOpen(k, name) {
  const m = INTL_IMG[k]; if (!m) return; inZoomClose();
  const enc = encodeURIComponent(m[0]), base = `https://upload.wikimedia.org/wikipedia/commons/thumb/${m[4]}/${enc}/`, ext = /\.tiff?$/i.test(m[0]) ? '.jpg' : '';
  const z = document.createElement('div'); z.id = 'inZoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', name || '');
  z.innerHTML = `<button class="inzx" aria-label="Close 關閉">✕</button><div class="inzst"><div class="inzimg"><span class="inzlo" style="background-image:url(intl-img/${m[1]}.jpg);background-size:100% ${m[3] * 100}%;background-position:0 ${m[3] > 1 ? (m[2] / (m[3] - 1) * 100).toFixed(3) : 0}%"></span><img alt="" draggable="false"></div></div><div class="inzcap">${esc(name || '')}<small>📷 Wikimedia Commons　✌️ 兩指放大・點兩下放大</small></div>`;
  document.body.appendChild(z);
  const st = z.querySelector('.inzst'), box = z.querySelector('.inzimg'), im = z.querySelector('img'), lo = z.querySelector('.inzlo');
  let tries = [960, 500], sc = 1, tx = 0, ty = 0, P = new Map(), g = null, lastTap = 0;
  const fit = (w, h) => { const W = st.clientWidth, H = st.clientHeight, r = Math.min(W / w, H / h); box.style.width = Math.round(w * r) + 'px'; box.style.height = Math.round(h * r) + 'px'; };
  const app = () => { const W = box.offsetWidth, H = box.offsetHeight, mx = W * (sc - 1) / 2, my = H * (sc - 1) / 2; tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty)); box.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
  fit(4, 3); app();
  const next = () => { if (!tries.length) return; im.src = base + tries.shift() + 'px-' + enc + ext; };
  im.onload = () => { if (!im.naturalWidth) return; fit(im.naturalWidth, im.naturalHeight); lo.style.display = 'none'; im.classList.add('on'); app(); };
  im.onerror = next; next();
  const pts = () => [...P.values()];
  st.addEventListener('pointerdown', e => { st.setPointerCapture && st.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); const p = pts(); g = p.length === 2 ? { d: Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), s: sc } : { x: e.clientX, y: e.clientY, tx, ty, moved: false }; });
  st.addEventListener('pointermove', e => { if (!P.has(e.pointerId) || !g) return; P.set(e.pointerId, [e.clientX, e.clientY]); const p = pts();
    if (p.length === 2 && g.d) { sc = Math.max(1, Math.min(5, g.s * Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / g.d)); app(); }
    else if (p.length === 1 && g.x != null) { const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.abs(dx) + Math.abs(dy) > 6) g.moved = true; if (sc > 1) { tx = g.tx + dx; ty = g.ty + dy; app(); } } });
  const up = e => { const was = g; P.delete(e.pointerId); if (P.size) { const p = pts()[0]; g = { x: p[0], y: p[1], tx, ty, moved: true }; return; } g = null;
    if (was && was.x != null && !was.moved) { const now = Date.now(); const br = box.getBoundingClientRect(); if (sc === 1 && (e.clientX < br.left || e.clientX > br.right || e.clientY < br.top || e.clientY > br.bottom)) { inZoomClose(); return; } if (now - lastTap < 320) { sc = sc > 1 ? 1 : 2.5; tx = ty = 0; app(); lastTap = 0; } else lastTap = now; } };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', e => { P.delete(e.pointerId); g = null; });
  st.addEventListener('wheel', e => { e.preventDefault(); sc = Math.max(1, Math.min(5, sc * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); app(); }, { passive: false });
  z.querySelector('.inzx').onclick = e => { e.stopPropagation(); inZoomClose(); };
  z.addEventListener('click', e => { if (e.target === z) inZoomClose(); });
  addEventListener('resize', inZoomFit = () => { if (im.naturalWidth) fit(im.naturalWidth, im.naturalHeight); else fit(4, 3); app(); });
}
let inZoomFit = null;
function inZoomClose() { const z = $('inZoom'); if (z) z.remove(); if (inZoomFit) { removeEventListener('resize', inZoomFit); inZoomFit = null; } }
addEventListener('keydown', e => { if (e.key === 'Escape' && $('inZoom')) inZoomClose(); });
function intlClick(e) {
  if (!$('placeView').querySelector('.intl')) return false;
  const zm = e.target.closest('[data-inzoom]'); if (zm) { e.preventDefault(); e.stopPropagation(); S.tap(); inZoomOpen(zm.dataset.inzoom, zm.getAttribute('aria-label')); return true; }
  const t = e.target.closest('[data-incc],[data-intw],[data-inpin],button'); if (!t) return false; const d = t.dataset;
  if (d.inpin) { let key = d.inpin, best = 1e9; const sv = t.closest('svg'); sv.querySelectorAll('.cpin').forEach(g => { const r = g.querySelector('circle:not(.hit)').getBoundingClientRect(), dd = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (dd < best) { best = dd; key = g.dataset.inpin; } }); sv.querySelectorAll('.cpin.on').forEach(g => g.classList.remove('on')); const g = sv.querySelector(`[data-inpin="${key}"]`); if (g) g.classList.add('on'); S.tap(); raStop();
    const card = inSel ? inPinCard(inOf(inSel), key) : (inTwSel != null ? inCard(INTL_TW[inTwSel].places[+key.slice(1)]) : ''); const box = $('inPinCard'); if (box && card) { box.innerHTML = card; const b = box.querySelector('.incard'); if (b) { b.classList.add('on'); speak(b.dataset.en, b.dataset.say); } } return true; }
  if (d.incc && !d.inans) { let id = d.incc; if (t.classList.contains('pin')) { let best = 1e9; document.querySelectorAll('#placeView .pin').forEach(g => { if (g.closest('svg') !== t.closest('svg')) return; const r = g.querySelector('circle:not(.hit)').getBoundingClientRect(), dd = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (dd < best) { best = dd; id = g.dataset.incc; } }); } inOpenCountry(id); return true; }
  if (d.intw != null) { S.tap(); raStop(); if (inSel) { inSel = null; inTab = 'tw'; } inTwSel = +d.intw; const r = INTL_TW[inTwSel]; if (!inTwVisited()[r.zh]) { addLed('intl-tw', { coin: 2 }, r.zh); toast(`+2 coins! Welcome to ${r.en}.|+2 金幣！歡迎來到${r.zh}`); } openIntl(true); const sv = document.querySelector('#placeView svg[data-pz="tw"]'); if (sv && sv._pz) sv._pz.to(inTwBox(r)); const cd = $('inTwCard'); if (cd && innerWidth < 700) cd.scrollIntoView({ block: 'start', behavior: 'smooth' }); const sel = inTwSel, sp = () => { if (inTwSel === sel) speak(r.about[0], 'tw' + sel + '_ab'); }; inPack(inTwPk(sel)).then(sp, sp); return true; }
  if (d.intwa) { S.tap(); inTwArea = d.intwa; if (inTwSel != null && inTwArea !== 'all' && INTL_TW[inTwSel].area !== inTwArea) inTwSel = null; openIntl(true); const an = { north: 'Northern Taiwan', central: 'Central Taiwan', south: 'Southern Taiwan', east: 'Eastern Taiwan', islands: 'Outlying islands' }[d.intwa]; if (an) speak(an, 'in_area_' + d.intwa); return true; }
  if (d.intrip) { S.tap(); raStop(); $('say').hidden = true; if (TRIPS[d.intrip]) { tpCard = d.intrip; tpGo('dest', d.intrip + '_go'); } else tpGo('hall', 'hall'); return true; }
  if (d.intab) { S.tap(); raStop(); inTab = d.intab; inSel = null; if (inTab === 'quiz') { inQ = null; const D = inStamps(); INTL.forEach(c => { if (c.lite && D[c.id]) inPack(c.g); }); } openIntl(); if (inTab === 'tw') speak("Let's explore the cities and counties of Taiwan!", 'in_twgo'); if (inTab === 'map') speak('Tap a country on the map.', 'in_map'); if (inTab === 'quiz') setTimeout(() => { if (inQ && !inQ.done) speak(inQ.cur.say[1], inQ.cur.say[0]); }, 300); return true; }
  if (d.incont) { S.tap(); inCont = d.incont; const mp = document.querySelector('#placeView svg[data-pz="world"]'); if (mp && mp._pz && inTab === 'map') { document.querySelectorAll('[data-incont]').forEach(x => x.classList.toggle('on', x.dataset.incont === inCont)); mp._pz.to(IN_VB[inCont] || IN_VB.all); } else openIntl(true); if (d.incont !== 'all') speak(inCo(d.incont)[2], 'in_co_' + d.incont); return true; }
  if (d.inback) { S.tap(); raStop(); inSel = null; inTab = inTab === 'map' || inTab === 'passport' ? inTab : 'list'; openIntl(); return true; }
  if (d.inz) { S.tap(); const m = t.closest('.inmapw'), sv = m && m.querySelector('svg[data-pz]'); if (sv && sv._pz) { if (d.inz === 'fit') sv._pz.fit(); else sv._pz.zoom(d.inz === 'in' ? 1 / 1.6 : 1.6); } return true; }
  if (d.insay) { S.tap(); speak(d.en, d.insay); return true; }
  if (d.ingo) { if (!inBusy) inGo(); return true; }
  if (d.inprev) { S.tap(); raStop(); inStep = Math.max(0, Math.min(inN(inOf(inSel)) - 1, inStep - 1)); openIntl(true); inReadPage(); return true; }
  if (d.indot != null) { S.tap(); raStop(); inStep = +d.indot; openIntl(true); if (inStep < inN(inOf(inSel))) inReadPage(); return true; }
  if (t.id === 'inPageRA') { if (raQ) { raStop(); return true; } raStart([...document.querySelectorAll('#inStepBody .incard, #inStepBody .inml')], 'inPageRA', IN_PAGE_LBL); return true; }
  if (t.id === 'inMythRA') { raStart([...document.querySelectorAll('.inml')], 'inMythRA', '▶️ Read the story <small class="zb">念整個故事</small>'); return true; }
  if (t.id === 'inRA') { raStart([...document.querySelectorAll('#inWords button')], 'inRA', '🔊 Read all <small class="zb">全部念</small>'); return true; }
  if (t.id === 'inTwRA') { raStart([...document.querySelectorAll('#inTwLines .incard')], 'inTwRA', '🔊 Read all <small class="zb">全部念</small>'); return true; }
  if (t.classList.contains('inml') || t.classList.contains('incard')) { S.tap(); raStop(); document.querySelectorAll('#placeView .incard.on').forEach(x => x.classList.remove('on')); speak(d.en, d.say); return true; }
  if (d.intwback) { S.tap(); raStop(); inTwSel = null; openIntl(true); return true; }
  if (t.id === 'inQAgain') { S.tap(); inQ = null; openIntl(); setTimeout(() => { if (inQ && !inQ.done) speak(inQ.cur.say[1], inQ.cur.say[0]); }, 300); return true; }
  if (d.inans && inQ && !inQ.done) {
    const Q = inQ.cur, right = d.inans === Q.ans, o = Q.opts.find(x => x[0] === d.inans), ok = Q.opts.find(x => x[0] === Q.ans);
    inQ.n++; if (right) { inQ.ok++; S.ok(); toast('Right!|答對了！'); } else { S.no(); toast(`The answer is ${ok[3]}.|答案是 ${ok[3]}`); }
    t.classList.add(right ? 'ok' : 'no'); const rb = document.querySelector(`[data-inans="${Q.ans}"]`); if (rb) rb.classList.add('ok');
    speak(ok[3], ok[2]); document.querySelectorAll('[data-inans]').forEach(x => x.disabled = true);
    if (inQ.n >= 8) { inQ.done = true; if (inQ.ok) addLed('intl-quiz', { coin: inQ.ok }); confetti(['🌏', '🛂', '⭐', '💰']); }
    else inQ.cur = inQuestion();
    setTimeout(() => { if (inTab === 'quiz' && !inSel && $('placeView').querySelector('.inq, #inQAgain')) { openIntl(); if (!inQ.done) setTimeout(() => speak(inQ.cur.say[1], inQ.cur.say[0]), 200); } }, right ? 1200 : 1900);
    return true;
  }
  if (d.say && t.closest('.inwords')) { S.tap(); teach({ e: d.e, n: d.zh, en: d.en, sor: d.say }); t.parentNode.querySelectorAll('.on').forEach(x => x.classList.remove('on')); t.classList.add('on'); return true; }
  if (d.say && t.classList.contains('inline')) { S.tap(); speak(d.en, d.say); return true; }
  return false;
}
// 對話：每個國家一組（當地小朋友和台灣來的小朋友）
INTL.forEach(c => { if (c.talk) TK['in_' + c.id] = [[c.en, c.zh], [c.talk.map((l, n) => [l[0], l[1], l[2], `in_${c.id}_t${n}`])]]; });
// 試玩版的國際館發音分成好幾包（共用、每個國家、台灣縣市），進到哪裡才下載哪一包（正式網站 AUP.n = 0，直接用 audio/*.mp3）
const IN_PK = {};
function inPack(g) {
  if (typeof AUP === 'undefined' || !AUP.n || !window.fetch || !window.TextDecoder) return Promise.resolve();
  if (IN_PK[g]) return IN_PK[g];
  // 一包 = 連在一起的 mp3（in-<g>.mp3），目錄在 in-idx.json：{包:{key:[位置,長度]}}
  if (!IN_PK._idx) IN_PK._idx = fetch('audio-pack/in-idx.json').then(r => r.ok ? r.json() : Promise.reject(r.status)).catch(e => { delete IN_PK._idx; throw e; });
  return IN_PK[g] = Promise.all([IN_PK._idx, fetch('audio-pack/in-' + g + '.mp3').then(r => r.ok ? r.arrayBuffer() : null)]).then(([idx, buf]) => {
    const j = idx[g]; if (!buf || !j) return;
    for (const k in j) { try { AUP.url[k] = URL.createObjectURL(new Blob([new Uint8Array(buf, j[k][0], j[k][1])], { type: 'audio/mpeg' })); } catch (e) {} }
  }).catch(() => { delete IN_PK[g]; });
}
setTimeout(() => inPack('com'), 4000);
const inTwPk = n => 'twa-' + INTL_TW[n].area;
function inPacksNow() { const L = [inPack('com')]; if (inSel) { const c = inOf(inSel); L.push(inPack(c.lite ? c.g : inSel)); } if (inTab === 'tw' && !inSel && inTwSel != null) L.push(inPack(inTwPk(inTwSel))); return Promise.all(L); }
