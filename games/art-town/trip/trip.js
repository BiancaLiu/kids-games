/* 【trip/trip.js】環遊世界：選國家、打包、登機、當地地圖、紀念品、明信片、回家蓋章；和國際館共用地圖、照片、護照 */
TOWN.push('trip'); PLACES.trip = ['✈️', '環遊世界', 'Around the World', '#29b6f6']; TSLOT.push([1080, 1950, 13]);
/* 存檔：kg_world.trip = { cur: 正在走的旅行, d: { 國家: { n 去過幾次, s 每個活動最好幾顆星, sou 買過的紀念品, pc 明信片 } } }；旅行章記在帳本（why 'trip'），和國際館的章放在同一本護照 */
let tpView = 'hall', tpCard = null, tpPick = [], tpPay = [], tpBusy = false;
const tpS = () => { const t = world().trip || {}; t.d = t.d || {}; return t; };
const tpSave = f => { const w = world(), t = w.trip = w.trip || {}; t.d = t.d || {}; f(t); saveWorld(w); };
const tpStamps = () => { const s = {}; for (const e of Object.values(ledger())) if (e && e.why === 'trip' && e.ref) s[e.ref] = 1; return s; };
const tpCur = () => { const c = tpS().cur; return c && TRIPS[c.c] ? c : null; };
const tpT = k => `<span class="tpsy" data-tsay="${k}">${esc(tpEn(k))}<span class="zb">${esc(tpZh(k))}</span></span>`; // 英文句子：點了就念
const tpE = k => `<span class="tpsy" data-tsay="${k}">${esc(tpEn(k))}</span>`;
const tpZ = s => (tpHard() ? '' : `<span class="zb">${esc(s)}</span>`);
const tpSp = (k, cls) => `<button class="mksay ${cls || ''}" data-tsay="${k}" aria-label="Listen">🔊</button>`;
const tpStar = n => '⭐'.repeat(n) + '<span class="off">' + '⭐'.repeat(3 - n) + '</span>';
const tpC = id => inOf(id);
/* 真實照片：先用國際館的小圖，連得上網路就換成維基共享資源比較清楚的版本 */
const TP_ZOOM = {tw_pl2: 1.8, tw1_p0: 2.02, au_pl4: 1.75, jp_we1: 1.81, eg_pl0: 1.33, br_pl2: 2.05, is_pl2: 1.83, is_an0: 1.39, id_pl4: 1.72, it_pl4: 1.84, gb_pl4: 2.42, nz_an0: 1.73, nz_pl4: 1.35, nz_pl3: 2.1, us_pl3: 2.05, de_pl4: 2.12, es_pl3: 2}; // 小圖上下或左右有留白的，放大裁掉
const TP_TOP = {us_pl3: 'transform-origin:50% 4%;', de_pl4: 'transform-origin:50% 4%;'}; // 放大時要留住的位置（自由女神的頭和火把）
function tpPhoto(key, cls) {
  const m = INTL_IMG[key]; if (!m) return ''; const enc = encodeURIComponent(m[0]), ext = /\.tiff?$/i.test(m[0]) ? '.jpg' : '';
  return `<span class="tpph ${cls || ''}"><span style="${TP_ZOOM[key] ? `transform:scale(${TP_ZOOM[key]});${TP_TOP[key] || ''}` : ''}background-image:url(intl-img/${m[1]}.jpg);background-size:100% ${m[3] * 100}%;background-position:0 ${m[3] > 1 ? (m[2] / (m[3] - 1) * 100).toFixed(3) : 0}%"></span><img alt="" loading="lazy" draggable="false" src="https://upload.wikimedia.org/wikipedia/commons/thumb/${m[4]}/${enc}/500px-${enc}${ext}" onerror="this.remove()"></span>`;
}
function tpKm(a, b) { const r = Math.PI / 180, h = Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2; return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) / 100) * 100; }
function tpClock(tz) { const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', day: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()), g = t => +p.find(x => x.type === t).value; return { h: g('hour'), m: g('minute'), d: g('day') }; }
function tpDiff(tz) { const o = z => { const p = new Intl.DateTimeFormat('en-US', { timeZone: z, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()), g = t => +p.find(x => x.type === t).value; return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')); }; return Math.round((o(tz) - o('Asia/Taipei')) / 36e5 * 2) / 2; }
const TP_TW = [121.56, 25.04];

/* ---- 世界地圖（和國際館同一張） ---- */
function tpWorld(route) {
  if (route && TRIPS[route].rail) return tpIsland(route);
  const M = INTL_MAP; let s = `<svg class="inmap lab tpworld" ${route ? '' : 'data-pz="mini"'} viewBox="${route ? tpRouteBox(route) : '0 0 1000 470'}" role="img" aria-label="World map"><rect x="-3000" y="-3000" width="7000" height="7000" fill="#cfeaf7"/><g id="tpMapG"><path class="o" d="${M.other}"/>`;
  for (const c of INTL) if (M.mine[c.id]) { const on = TRIPS[c.id]; s += `<path class="c" data-tpcc="${c.id}" fill="${on ? on.col : '#d9d5c4'}" d="${M.mine[c.id]}"><title>${esc(c.en)} ${c.zh}</title></path>`; }
  s += '</g>'; if (route && TRIPS[route].pac) s += `<use href="#tpMapG" x="${M.w}"/>`; // 飛越太平洋：地圖右邊再接一張
  if (route) { const [a, b, q] = tpRoute(route); s += `<path id="tpPath" d="M${a[0]} ${a[1]}Q${q[0]} ${q[1]} ${b[0]} ${b[1]}" fill="none" stroke="#ff7043" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round" style="vector-effect:non-scaling-stroke"/>`; }
  const st = tpStamps(), tw = inXY(TP_TW), sm = !route && innerWidth < 560 ? .7 : 1, pin = (id, x, y, col, t, on) => `<g class="pin on tppin" data-tpcc="${id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="ps"><circle class="hit" r="${sm < 1 ? 17 : 26}" cy="${sm < 1 ? -11 : 0}" fill="transparent"/><g transform="scale(${sm})"><path d="M0 0C-5-8-13-13-13-22a13 13 0 0 1 26 0C13-13 5-8 0 0z" fill="${col}" stroke="#fff" stroke-width="2.4"/><circle cy="-22" r="6.5" fill="#fff"/></g><text x="0" y="16" text-anchor="middle">${on ? '🛂 ' : ''}${t}</text></g></g>`;
  const LB = 'x="0" y="16" text-anchor="middle"', lab = (id, h) => h.replace(LB, { fr: 'x="-13" y="-10" text-anchor="end"', is: 'x="-14" y="-16" text-anchor="end"', eg: 'x="14" y="-20"', ke: 'x="13" y="4"', jp: 'x="6" y="15"' }[id] || LB); // 歐洲和非洲的大頭針很近，名字放旁邊才不會疊在一起
  if (!route) for (const id of TRIP_ORDER) { if (id === 'tw') continue; const [x, y] = inXY(TRIPS[id].at); s += lab(id, pin(id, x, y, TRIPS[id].col, tpC(id).zh, st[id])); }
  else { const [x, y] = tpAt(route); s += pin(route, x, y, TRIPS[route].col, TRIPS[route].city[1]); }
  s += route ? `<g class="pin on" transform="translate(${tw[0].toFixed(1)} ${tw[1].toFixed(1)})"><g class="ps"><circle r="6" fill="#ffd23f" stroke="#3a2f4d" stroke-width="2"/><text x="-9" y="5" text-anchor="end">台灣</text></g></g>` : pin('tw', tw[0], tw[1], TRIPS.tw.col, tpC('tw').zh, st.tw).replace(LB, 'x="-9" y="8" text-anchor="end"');
  if (route) s += `<g id="tpPlane"><g class="ps"><path d="M22 0C22-3 18-4 12-4L4-4-6-19h-5l5 15h-9l-5-6h-4l3 10-3 10h4l5-6h9l-5 15h5L4 4h8c6 0 10-1 10-4z" fill="#fff" stroke="#3a2f4d" stroke-width="2.2" stroke-linejoin="round"/></g></g>`;
  return s + '</svg>';
}
/* 大頭針的名字：換位置閃開別人，真的放不下就先藏起來，放大地圖再出現 */
function tpLabels(sv) {
  const pins = [...sv.querySelectorAll('.tppin')].map(g => ({ t: g.querySelector('text'), h: g.querySelector('path').getBoundingClientRect(), tw: g.dataset.tpcc === 'tw' })).map(p => ({ ...p, x: p.h.left + p.h.width / 2, y: p.h.bottom - 8 })).sort((a, b) => b.tw - a.tw), used = [], bx = sv.getBoundingClientRect(), hit = (a, b, p) => a.left < b.right - p && a.right > b.left + p && a.top < b.bottom - p && a.bottom > b.top + p;
  for (const q of pins) { const t = q.t, s = q.h.width / 26, all = [[0, 15, 'middle'], [15 * s + 2, -16 * s, 'start'], [-15 * s - 2, -16 * s, 'end'], [13 * s, 4, 'start'], [-13 * s, 4, 'end'], [0, -40 * s, 'middle'], [-11 * s, 15, 'middle'], [11 * s, 15, 'end']]; if (q.tw) all.unshift(all.splice(4, 1)[0]); t.style.display = ''; let ok = false; for (const [x, y, a] of all) { t.setAttribute('x', x.toFixed(1)); t.setAttribute('y', y.toFixed(1)); t.setAttribute('text-anchor', a); const b = t.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2, d = p => Math.hypot((p.x - cx) * .8, p.y - cy); if ((q.tw || pins.every(p => p === q || d(p) > d(q) * 1.15)) && !(q.x < bx.right && b.right > bx.right + 4) && !(q.x > bx.left && b.left < bx.left - 1) && !used.some(u => hit(b, u, 1)) && !pins.some(p => p !== q && hit(b, p.h, 2))) { ok = true; used.push(b); break; } } if (!ok) t.style.setProperty('display', 'none', 'important'); }
}
const tpAt = id => { const p = inXY(TRIPS[id].at); return TRIPS[id].pac ? [p[0] + INTL_MAP.w, p[1]] : p; };
const tpRoute = id => { const a = inXY(TP_TW), b = tpAt(id), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a, b, [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - d * .2]]; };
const tpRouteBox = id => { const [a, b, q] = tpRoute(id), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1], q[1] * .5 + a[1] * .25 + b[1] * .25), y1 = Math.max(a[1], b[1]); let w = Math.max(150, (x1 - x0) * 1.35), h = Math.max(w * .56, (y1 - y0) * 1.5); w = Math.max(w, h / .56); h = w * .56; return [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h].map(n => n.toFixed(1)).join(' '); };

/* 環島：火車繞台灣一圈（沿途的站用經緯度算在地圖上的位置） */
const TP_LOOP = [[121.52, 25.05, '台北', 'Taipei', 1], [121.31, 24.99], [120.97, 24.8], [120.69, 24.14, '台中', 'Taichung', -1], [120.54, 24.08], [120.44, 23.48], [120.21, 23.0, '台南', 'Tainan', -1], [120.3, 22.64, '高雄', 'Kaohsiung', -1], [120.59, 22.37], [120.87, 22.36], [121.12, 22.79, '台東', 'Taitung', 1], [121.37, 23.32], [121.6, 23.99, '花蓮', 'Hualien', 1], [121.86, 24.59], [121.76, 24.75, '宜蘭', 'Yilan', 1], [121.94, 25.02], [121.52, 25.05]];
function tpIsland(id) {
  const c = tpC(id), M = c.map, pt = TP_LOOP.map(p => tpFit(c, p)), d = 'M' + pt.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
  let s = `<svg class="inmap lab tpworld tpisl" viewBox="-190 0 ${M.w + 380} ${M.h}" role="img" aria-label="Map of Taiwan"><rect x="-3000" y="-3000" width="7000" height="7000" fill="#cfeaf7"/><path fill="${TRIPS[id].col}" fill-opacity=".5" stroke="#fff" stroke-width="3" d="${M.land}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/><path id="tpPath" d="${d}" fill="none" stroke="#ff7043" stroke-width="6" stroke-dasharray="10 6" stroke-linejoin="round"/>`;
  TP_LOOP.forEach((p, i) => { if (!p[2]) return; const [x, y] = pt[i]; s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="ps"><circle r="6" fill="#fff" stroke="#3a2f4d" stroke-width="2.4"/><text x="${p[4] * 11}" y="5" text-anchor="${p[4] > 0 ? 'start' : 'end'}" class="tpst">${p[2]} ${p[3]}</text></g></g>`; });
  return s + `<g id="tpPlane" data-up="1"><g class="ps"><rect x="-17" y="-11" width="34" height="20" rx="7" fill="#fff" stroke="#3a2f4d" stroke-width="2.4"/><rect x="-17" y="0" width="34" height="5" fill="#1e88e5"/><rect x="-11" y="-7" width="7" height="6" rx="1" fill="#90caf9"/><rect x="0" y="-7" width="7" height="6" rx="1" fill="#90caf9"/><circle cx="-9" cy="10" r="3" fill="#3a2f4d"/><circle cx="9" cy="10" r="3" fill="#3a2f4d"/></g></g></svg>`;
}

/* ---- 出發大廳 ---- */
function tpHall() {
  const st = tpStamps(), t = tpS(), cur = tpCur(), n = TRIP_ORDER.filter(k => st[k]).length;
  return `<div class="tphead"><p class="lead" style="margin:0">${tpT('hall')}</p>${tpSp('hall')}<div class="tplv" role="group" aria-label="Level">${[['easy', '🙂 Easy', '輕鬆'], ['hard', '🚀 Challenge', '挑戰']].map(l => `<button data-tp="lv:${l[0]}" aria-pressed="${(tpHard() ? 'hard' : 'easy') === l[0]}">${l[1]} <span class="zh">${l[2]}</span></button>`).join('')}</div></div>
    ${cur ? `<button class="tpgo" data-tp="resume">${inFlag(cur.c)}<span><b>Continue your trip</b><span class="zb">你還在${tpC(cur.c).zh}旅行，回去接著玩</span></span><em>▶️</em></button>` : ''}
    <div class="inmapw">${tpWorld()}${IN_ZB}<span class="inpzhint">點有大頭針的國家出發</span></div>
    <div class="tpdests">${TRIP_ORDER.map(k => { const c = tpC(k), T = TRIPS[k], d = t.d[k]; return `<button data-tp="go:${k}" style="--c:${T.col}">${tpPhoto(T.pc[0])}<span class="tpdt">${inFlag(k)}<b>${esc(c.en)}</b><span class="zh">${c.zh}</span>${st[k] ? '<i>🛂</i>' : ''}</span><small>${T.act.map(a => tpZh(a[0])).join('、')}</small>${d && d.s ? `<small class="st">⭐ ${Object.values(d.s).reduce((a, b) => a + b, 0)} / 9</small>` : ''}</button>`; }).join('')}</div>
    <div class="row tplinks"><button class="btn small" data-tp="album">📔 Travel album <span class="zb">旅行相簿（${n} / ${TRIP_ORDER.length} 個旅行章）</span></button><button class="btn small ghost" data-tp="intl">🌏 World Hall <span class="zb">國際館：查 ${INTL.length} 個國家</span></button><button class="btn small ghost" data-tp="adult">ℹ️ <span class="zh">大人說明</span></button></div>`;
}
/* ---- 目的地：飛過去以前看一眼 ---- */
function tpDest() {
  const k = tpCard, T = TRIPS[k], c = tpC(k), d = tpS().d[k];
  return `<div class="tpcardx" style="--c:${T.col}">${tpPhoto(T.pc[0], 'wide')}<div class="tphead"><h3 data-tsay2="in_${k}" data-en="${esc(c.en)}">${inFlag(k)} ${esc(c.en)} <span class="zh">${c.zh}</span></h3>${`<button class="mksay" data-tsay2="in_${k}" data-en="${esc(c.en)}" aria-label="Listen">🔊</button>`}<button class="btn small blue" data-tsay2="in_${k}_hi" data-en="${esc(c.hello[0])}">👋 ${esc(c.hello[0])}${c.hello[1] !== c.hello[0] ? ' ' + esc(c.hello[1]) : ''} <span class="zb">${esc(c.hello[2])}</span></button></div>
    <p class="tpwx">🗓️ ${tpT(k + '_wx')} ${tpSp(k + '_wx')}</p>
    <div class="tpacts3">${T.act.map(a => `<div data-tsay="${a[0]}">${tpPhoto(a[2])}<b>${esc(tpEn(a[0]))}</b><span class="zb">${tpZh(a[0])}</span>${d && d.s && d.s[a[0]] ? `<small>${tpStar(d.s[a[0]])}</small>` : ''}</div>`).join('')}</div>
    <div class="row mkacts"><button class="btn ghost small" data-tp="hall">⬅️ Back <span class="zh">再選一個</span></button><button class="btn" data-tp="start:${k}">🧳 Let's pack! <span class="zb">開始打包</span></button></div>
    <p class="tplook"><button class="btn small ghost" data-tp="look:${k}">📖 Read about ${esc(c.en)} <span class="zh">先到國際館認識${c.zh}</span></button></p></div>`;
}
/* ---- 打包 ---- */
function tpPack() {
  const cu = tpCur(), T = TRIPS[cu.c], it = tpPack.o && tpPack.k === cu.c ? tpPack.o : (tpPack.k = cu.c, tpPack.o = shuffle(T.pack.concat(T.no.map(n => n[0])))), all = tpPick.length >= T.pack.length;
  return `${tpTop(0)}<p class="tpwx">🗓️ ${tpT(cu.c + '_wx')} ${tpSp(cu.c + '_wx')}</p>
    <div class="tpcase">${T.pack.map((_, i) => tpPick[i] ? `<div class="on">${tpPic(tpPick[i])}</div>` : '<div></div>').join('')}<b>${tpPick.length} / ${T.pack.length}</b></div>
    <div class="tpitems">${it.map(k => `<button data-tp="put:${k}" class="${tpPick.includes(k) ? 'used' : ''}" ${tpPick.includes(k) ? 'disabled' : ''}>${tpPic(k)}<b>${esc(tpEn(k))}</b>${tpZ(tpZh(k))}</button>`).join('')}</div>
    <div class="tpmsg" id="tpMsg">${tpT(all ? 'packed' : 'pack')}</div>${all ? `<div class="row mkacts"><button class="btn" data-tp="air">${T.rail ? '🚉 Go to the station <span class="zb">去火車站</span>' : '🛫 Go to the airport <span class="zb">去機場</span>'}</button></div>` : ''}`;
}
/* 旅行走到哪裡了 */
function tpTop(i) { const cu = tpCur(), c = tpC(cu.c), S = [['🧳', '打包'], TRIPS[cu.c].rail ? ['🚆', '搭火車'] : ['✈️', '搭飛機'], ['🎪', '去玩'], ['🎁', '紀念品'], ['✉️', '明信片']]; return `<div class="tptop">${inFlag(cu.c)}<b>${esc(c.en)} <span class="zh">${c.zh}</span></b><ol>${S.map((s, n) => `<li class="${n < i ? 'ok' : n === i ? 'on' : ''}">${s[0]}<small>${s[1]}</small></li>`).join('')}</ol></div>`; }
/* ---- 登機門 ＋ 飛行 ---- */
function tpGate() {
  const cu = tpCur(), T = TRIPS[cu.c], c = tpC(cu.c), g = tpGate.k === cu.c && tpGate.o ? tpGate.o : (tpGate.k = cu.c, tpGate.o = T.rail ? [1, 2, 3, 4] : shuffle([T.gate].concat(shuffle([3, 5, 7, 9, 12, 15, 2, 11].filter(n => n !== T.gate)).slice(0, 3))));
  return `${tpTop(1)}<div class="tppass"><div><small>PASSENGER 旅客</small><b>${esc(tmAvatar())} Me</b></div><div><small>FROM 從</small><b>Taipei <span class="zh">台北</span></b></div><div><small>TO 到</small><b>${T.rail ? 'Round Taiwan <span class="zh">環島</span>' : `${esc(T.city[0])} <span class="zh">${T.city[1]}</span>`}</b></div><div><small>${T.rail ? 'PLATFORM 月台' : 'GATE 登機門'}</small><b>${tpGate.done ? T.gate : '?'}</b></div><i>${inFlag(cu.c)}</i></div>
    <p class="tpwx">📢 ${tpHard() ? `Listen!<span class="zb">仔細聽是${T.rail ? '第幾月台' : '幾號登機門'}</span>` : tpT(cu.c + '_gate')} ${tpSp(cu.c + '_gate')}</p>
    <div class="tpgates">${g.map(n => `<button data-tp="gate:${n}"><small>${T.rail ? '月台' : 'GATE'}</small>${n}</button>`).join('')}</div><div class="tpmsg" id="tpMsg">${tpT(T.rail ? 'tw_find' : 'gate')}</div>`;
}
function tpFace(t, n, zh) { const a = t.h % 12 * 30 + t.m / 2, b = t.m * 6, day = t.h >= 6 && t.h < 18; return `<div class="tpclk ${day ? 'day' : 'night'}"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="${day ? '#fffdf4' : '#25315a'}" stroke="${day ? '#ffb300' : '#9fa8da'}" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => `<path d="M40 9v5" stroke="${day ? '#3a2f4d' : '#dfe4ff'}" stroke-width="2.4" transform="rotate(${i * 30} 40 40)"/>`).join('')}<path d="M40 40V22" stroke="${day ? '#3a2f4d' : '#fff'}" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 40 40)"/><path d="M40 40V13" stroke="${day ? '#e53935' : '#ff8a80'}" stroke-width="3" stroke-linecap="round" transform="rotate(${b} 40 40)"/></svg><b>${n} <span class="zh">${zh}</span></b><span>${day ? '☀️' : '🌙'} ${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}</span></div>`; }
function tpFly() {
  const cu = tpCur(), T = TRIPS[cu.c], d = tpDiff(T.tz), h = Math.abs(d);
  if (T.rail) return `${tpTop(1)}<div class="inmapw tpflyw isl">${tpWorld(cu.c)}</div><p class="tpwx">🚆 ${tpT('tw_loop')} ${tpSp('tw_loop')}</p><p class="tpmsg" id="tpMsg">${tpT('tw_same')}</p>
    <div class="row mkacts"><button class="btn" data-tp="land" id="tpLand">🚉 Get off and explore! <span class="zb">下車去玩</span></button></div>`;
  return `${tpTop(1)}<div class="inmapw tpflyw">${tpWorld(cu.c)}</div><p class="tpwx">✈️ ${tpT(cu.c + '_km')} ${tpSp(cu.c + '_km')}</p>
    <div class="tpclks">${tpFace(tpClock('Asia/Taipei'), 'Taipei', '台北')}${tpFace(tpClock(T.tz), esc(T.city[0]), T.city[1])}</div>
    <p class="tpmsg" id="tpMsg">${tpT('clocks')}</p><p class="tpdiff">${d === 0 ? '兩邊時間一樣' : `${T.city[1]}比台北${d > 0 ? '快' : '慢'} ${h} 小時`}</p>
    <div class="row mkacts"><button class="btn" data-tp="land" id="tpLand">🛬 We are here! <span class="zb">到了，下飛機</span></button></div>`;
}
function tpFlyGo() {
  const p = $('tpPath'), g = $('tpPlane'); if (!p || !g) return; const L = p.getTotalLength(), sv = g.closest('svg'), k = sv.viewBox.baseVal.width / Math.max(1, sv.clientWidth); sv.querySelectorAll('.ps').forEach(x => x.setAttribute('transform', `scale(${k.toFixed(4)})`)); let t0 = null;
  const f = t => { if (!g.isConnected) return; if (t0 == null) t0 = t; const u = Math.min(1, (t - t0) / (g.dataset.up ? 9000 : 6500)), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, a = p.getPointAtLength(L * e), b = p.getPointAtLength(Math.min(L, L * e + 1)), c = p.getPointAtLength(Math.max(0, L * e - 1)); g.setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${g.dataset.up ? 0 : (Math.atan2(b.y - c.y, b.x - c.x) * 57.296).toFixed(1)})`); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
/* ---- 當地地圖：三個好玩的地方 ---- */
function tpFit(c, ll) { // 國際館的國家地圖：用已經有的城市、景點推算其他地方在哪裡
  const M = c.map, P = M.pins.map(p => { const d = (p[2] === 'c' ? c.cities : c.places)[p[3]]; return d && d[6] && d[6].ll ? [d[6].ll, p[0], p[1]] : null; }).filter(Boolean);
  const ls = (f, g) => { const n = P.length, sx = P.reduce((a, p) => a + f(p), 0), sy = P.reduce((a, p) => a + g(p), 0), sxx = P.reduce((a, p) => a + f(p) ** 2, 0), sxy = P.reduce((a, p) => a + f(p) * g(p), 0), m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return [m, (sy - m * sx) / n]; };
  const a = ls(p => p[0][0], p => p[1]), b = ls(p => p[0][1], p => p[2]); return [a[0] * ll[0] + a[1], b[0] * ll[1] + b[1]];
}
function tpHub() {
  const cu = tpCur(), T = TRIPS[cu.c], c = tpC(cu.c), M = c.map, a = cu.a || {}, left = T.act.filter(x => !a[x[0]]).length, IC = { train: '🚄', sushi: '🍣', fish: '🐟', dig: '🏺', glyph: '📜', boat: '⛵', samba: '🥁', jungle: '🌳', ball: '⚽', geyser: '♨️', aurora: '🌌', puffin: '🐧', toss: '⭕', tea: '🧋', zig: '🚂', crepe: '🥞', paint: '🎨', balloon: '🎈', tracks: '🐾', cross: '🐃', beads: '📿', picado: '✂️', maya: '🔢', pinata: '🪅', roo: '🦘', reef: '🐢', opera: '🎭', dive: '🤿', hangul: '🔤', yut: '🎲', puppet: '🐉', lantern: '🏮', basket: '🛶', angk: '🎋', batik: '🖌️', orang: '🦧', dabba: '🍱', tiger: '🐅', rangoli: '🪔', gears: '⚙️', maze: '🧵', hopi: '⛴️', pizza: '🍕', aqua: '⛲', tower: '🏗️', bell: '🕰️', ness: '📷', sheep: '🐑', maple: '🍁', hockey: '🏒', beaver: '🦫', quipu: '🪢', nazca: '✈️', llama: '🦙', kiwi: '🪱', gworm: '✨', kea: '🦜', subway: '🚇', lander: '🚀', baseball: '⚾', press: '🖨️', sortt: '♻️', gsave: '🧤', mosaic: '🦎', windmill: '🌾', paella: '🥘', beacon: '🔥', pandap: '🐼', warrior: '🗿', jeep: '🚌', tinik: '💃', tarsg: '👀', hawker: '🍜', stree: '🌳', merl: '⛲', fmarket: '🥭', tuktuk: '🛺', songk: '💦', pengp: '🐧', meerk: '🔭', ndeb: '🎨' }, u = M.w / 390;
  let s = `<svg class="tphub" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Map of ${esc(c.en)}"><rect width="${M.w}" height="${M.h}" fill="#cfeaf7"/><path fill="#e6e2d3" stroke="#cfc9b3" d="${M.nb}"/><path fill="${T.col}" fill-opacity=".72" stroke="#fff" stroke-width="1.5" d="${M.land}"/><path fill="#9fd3f0" d="${M.lk}"/><path fill="none" stroke="#5aa9e6" stroke-width="1.6" d="${M.rv}"/>`;
  for (const x of T.act) { const [px, py] = tpFit(c, x[1]), R = 27 * u, qx = Math.max(R + 4, Math.min(M.w - R - 4, px + x[4][0] * u * 1.35)), qy = Math.max(R + 4, Math.min(M.h - R - 18 * u, py + x[4][1] * u * 1.35)); s += `<g data-tp="act:${x[0]}" class="tpspot${a[x[0]] ? ' ok' : ''}"><path d="M${px} ${py}L${qx} ${qy}" stroke="#3a2f4d" stroke-width="${3 * u}"/><circle cx="${px}" cy="${py}" r="${5 * u}" fill="#ffd23f" stroke="#3a2f4d" stroke-width="${2 * u}"/><circle cx="${qx}" cy="${qy}" r="${R}" fill="#fff" stroke="${a[x[0]] ? '#2f9a3c' : '#3a2f4d'}" stroke-width="${3.4 * u}"/>${x[0] === 'puffin' || x[0] === 'kiwi' ? `<svg x="${qx - 19 * u}" y="${qy - 19 * u}" width="${38 * u}" height="${38 * u}" viewBox="0 0 64 64">${x[0] === 'kiwi' ? TP_PIC.kiwi : TP_PIC.puffling}</svg>` : `<text x="${qx}" y="${qy + 11 * u}" text-anchor="middle" font-size="${31 * u}">${IC[x[0]]}</text>`}${a[x[0]] ? `<circle cx="${qx + 20 * u}" cy="${qy - 20 * u}" r="${10 * u}" fill="#2f9a3c" stroke="#fff" stroke-width="${2 * u}"/><text x="${qx + 20 * u}" y="${qy - 15 * u}" text-anchor="middle" font-size="${14 * u}" font-weight="900" fill="#fff">✓</text>` : ''}</g>`; }
  return `${tpTop(2)}<div class="tpmsg" id="tpMsg">${left ? tpT('hub') : tpT('hub_done')}</div>
    <div class="tphubw"><div class="tphubm">${s}</svg></div><div class="tplist">${T.act.map(x => `<button data-tp="act:${x[0]}" class="${a[x[0]] ? 'ok' : ''}">${tpPhoto(x[2])}<span><b>${esc(tpEn(x[0]))}</b><span class="zb">${tpZh(x[0])}</span><small>${a[x[0]] ? tpStar(a[x[0]]) : '▶️ 去玩'}</small></span></button>`).join('')}
    <div class="tptip">💡 ${tpT(cu.c + '_tip')} ${tpSp(cu.c + '_tip')}</div></div></div>
    <div class="row mkacts"><button class="btn ghost small" data-tp="hall">🏠 Rest <span class="zh">先休息，進度會留著</span></button><button class="btn ${left ? 'ghost' : ''}" data-tp="shop" ${left ? 'disabled' : ''}>🎁 Gift shop <span class="zb">${left ? `還有 ${left} 個地方沒去` : '去買紀念品'}</span></button></div>`;
}
/* ---- 玩一個活動 ---- */
const TP_PRE = { toss: ['pz_bear', 'pz_duck', 'pz_car', 'pz_dino', 'pz_robot'], tracks: ['lion', 'giraffe', 'zebra', 'rhino', 'flamingo'], cross: ['wildebeest', 'zebra', 'croc'], roo: ['kangaroo'], reef: ['turtle', 'clown', 'ray', 'tang', 'reefshark'], dig: ['f_pot', 'f_cat', 'f_scarab', 'f_necklace'], glyph: Object.keys(TP_GL).map(k => 'g_' + k), jungle: ['sloth', 'toucan', 'jaguar', 'capybara', 'macaw', 'frog', 'monkey'], puffin: ['puffling'], puppet: ['dragon', 'buffalo', 'duck', 'carp'], orang: ['orang'], bell: ['s_bus'], ness: ['n_log', 'n_otter', 'n_swan', 'n_deer', 'n_kayak', 'n_toy'], sheep: ['sheep', 'collie'], maple: ['s_syrup'], beaver: ['beaver'], llama: ['llama'], kiwi: ['kiwi'], kea: ['kea', 'camera', 'sunhat', 'water', 'umbrella', 'gloves', 'binoculars', 'flashlight', 'sandals', 'beanie', 'boots', 'passport'], sortt: ['t_news', 't_box', 't_banana', 't_apple', 't_yog', 't_bag', 't_bottle', 't_can'], pandap: ['panda'], tarsg: ['tarsier', 'tarsleep'], hawker: ['d_chicken', 'd_laksa', 'd_satay', 'd_prata', 'd_ice', 'd_toast'], merl: ['merlion'], fmarket: ['f_mango', 'f_coco', 'f_pine', 'f_dragon', 'f_bana', 'f_melon'], pengp: ['penguin'], meerk: ['meerkat', 'eagle', 'jackal', 'cobra', 'tortoise', 'butterfly'] };
function tpAct() {
  const cu = tpCur(), a = tpCard, x = TRIPS[cu.c].act.find(x => x[0] === a); (TP_PRE[a] || []).forEach(tpImg); // 先把遊戲要用的小圖載好
  return `<div class="tpcardx" style="--c:${TRIPS[cu.c].col}">${tpPhoto(x[2], 'wide')}<h3>${tpE(a)} <span class="zh">${tpZh(a)}</span> ${tpSp(a)}</h3><p class="tpdo">👉 ${tpT(a + '_do')} ${tpSp(a + '_do')}</p>${x[3].length ? `<div class="tpwords">${x[3].map(w => `<button data-tsay="${w}"><b>${esc(tpEn(w))}</b>${tpZ(tpZh(w))}</button>`).join('')}</div>` : ''}
    <div class="row mkacts"><button class="btn ghost small" data-tp="hub">⬅️ Map <span class="zh">回地圖</span></button><button class="btn" data-tp="play:${a}">▶️ Start! <span class="zb">開始</span></button></div></div>`;
}
const tpGameHtml = a => `<div class="tpg"><div class="tpbar"><button data-tp="quit" aria-label="Quit 離開">✕</button><b>${tpT(a)}</b><div id="tpGoal"></div><button data-tp="again" aria-label="Listen again">🔊</button></div><div class="tpmsg" id="tpMsg">${tpT(a + '_do')}</div><div class="tpstage" id="tpStage"></div></div>`;
function tpRes(a, n) {
  const cu = tpCur(), x = TRIPS[cu.c].act.find(x => x[0] === a);
  return `<div class="tpcardx tpres" style="--c:${TRIPS[cu.c].col}"><div class="tpstars">${tpStar(n)}</div><h3>${tpT('great')}</h3><div class="tpfact"><b>💡 ${tpE('know')}</b>${tpT(a + '_f')} ${tpSp(a + '_f')}</div><div class="tpwords">${x[3].map(w => `<button data-tsay="${w}"><b>${esc(tpEn(w))}</b><span class="zb">${tpZh(w)}</span></button>`).join('')}</div>
    <div class="row mkacts"><button class="btn ghost small" data-tp="play:${a}">🔁 Again <span class="zh">再玩一次</span></button><button class="btn" data-tp="hub">🗺️ Back to the map <span class="zb">回地圖</span></button></div></div>`;
}
/* ---- 紀念品店：問價錢、用當地的錢付 ---- */
const tpMoney = (T, m, i, cls) => `<button data-tp="${cls}:${i}" class="tpm ${m[1]}" style="--c:${m[2]}"><b>${m[0].toLocaleString('en-US')}</b><small>${T.money.s}</small></button>`;
function tpShop() {
  const cu = tpCur(), T = TRIPS[cu.c], st = tpShop.st || 'pick', S = T.sou.find(s => s[0] === tpShop.k);
  let h = `${tpTop(3)}`;
  if (st === 'pick') h += `<div class="tpmsg" id="tpMsg">${tpT('shop')}</div><div class="tpsou">${T.sou.map(s => `<button data-tp="want:${s[0]}">${tpPic(s[0], 'big')}<b>${esc(tpEn(s[0]))}</b><span class="zb">${tpZh(s[0])}</span></button>`).join('')}</div>`;
  else if (st === 'ask') h += `<div class="tpkeep">${tpPic(S[0], 'big')}<div class="tpmsg" id="tpMsg">${tpT('ask')}</div></div><div class="tpopts col">${(tpShop.o = tpShop.o || shuffle(['ask_ok', 'ask_a', 'ask_b'])).map(k => `<button class="btn ghost" data-tp="ask:${k}">💬 ${esc(tpEn(k))}${tpZ(tpZh(k))}</button>`).join('')}</div>`;
  else {
    const sum = tpPay.reduce((a, i) => a + T.money.t[i][0], 0), ok = sum === S[1];
    h += `<div class="tpkeep">${tpPic(S[0], 'big')}<div><b class="tpprice">${T.money.s} ${S[1].toLocaleString('en-US')}</b><span class="zb">${tpZh(S[0])}，${S[1].toLocaleString('en-US')} ${T.money.n[1]}（遊戲裡的價錢）</span></div></div>
      <div class="tptray ${ok ? 'ok' : ''}">${tpPay.map((i, n) => tpMoney(T, T.money.t[i], n, 'back')).join('') || '<span class="zh">點下面的錢放到這裡，點錯可以點回去</span>'}</div><p class="tpsum">${T.money.s} ${sum.toLocaleString('en-US')} / ${S[1].toLocaleString('en-US')}</p>
      <div class="tpwal">${T.money.t.map((m, i) => tpMoney(T, m, i, 'coin')).join('')}</div><div class="tpmsg" id="tpMsg">${tpT(ok ? 'pay_ok' : 'pay')}</div>${ok ? `<div class="row mkacts"><button class="btn" data-tp="card">✉️ Write a postcard <span class="zb">去寫明信片</span></button></div>` : ''}`;
  }
  return h;
}
/* ---- 明信片 ---- */
const tpPc = (k, p) => { const T = TRIPS[k]; return `<div class="tppc"><div class="f">${tpPhoto(p.p, 'wide')}<b>Hello from ${{ gb: 'the UK', us: 'the USA', ph: 'the Philippines' }[k] || esc(tpC(k).en)}!</b></div><div class="b"><div class="tx"><p>${tpE('dear')}</p><p>${tpE(k + '_in')}</p>${p.a ? `<p>${tpE(p.a + '_me')}</p>` : '<p>……</p>'}${p.f ? `<p>${tpE(p.f)}</p>` : ''}</div><div class="ad"><span class="stp" style="--c:${T.col}">${inFlag(k)}<small>${esc(tpC(k).en)}</small></span><i></i><i></i><i></i></div></div></div>`; };
function tpPost() {
  const cu = tpCur(), T = TRIPS[cu.c], p = cu.pc || { p: T.pc[0] };
  return `${tpTop(4)}<div class="tpmsg" id="tpMsg">${tpT('card')}</div>${tpPc(cu.c, p)}
    <div class="tpch"><h4>1. ${tpE('pc1')} <span class="zh">選一張照片</span></h4><div class="tpphs">${T.pc.map(k => `<button data-tp="pc:p:${k}" aria-pressed="${p.p === k}">${tpPhoto(k)}</button>`).join('')}</div>
    <h4>2. ${tpE('pc2')} <span class="zh">你做了什麼？</span></h4><div class="tpopts col">${T.act.map(x => `<button class="btn small ${p.a === x[0] ? 'blue' : 'ghost'}" data-tp="pc:a:${x[0]}">${esc(tpEn(x[0] + '_me'))}<span class="zb">${tpZh(x[0] + '_me')}</span></button>`).join('')}</div>
    <h4>3. ${tpE('pc3')} <span class="zh">覺得怎麼樣？</span></h4><div class="tpopts">${['f1', 'f2', 'f3'].map(x => `<button class="btn small ${p.f === x ? 'blue' : 'ghost'}" data-tp="pc:f:${x}">${esc(tpEn(x))}<span class="zb">${tpZh(x)}</span></button>`).join('')}</div></div>
    <div class="row mkacts"><button class="btn" data-tp="send" ${p.a && p.f ? '' : 'disabled'}>📮 Send and ${T.rail ? 'go' : 'fly'} home <span class="zb">寄出去，回家囉</span></button></div>`;
}
/* ---- 回家 ---- */
function tpHome() {
  const k = tpHome.k, T = TRIPS[k], c = tpC(k), d = tpS().d[k] || {}, ws = [...new Set(T.act.flatMap(a => a[3]))];
  return `<div class="tpcardx tpres" style="--c:${T.col}"><h3>${tpT('home')}</h3><div class="tpback"><div class="stampbig tpstamp">✈️<b>${esc(c.en)}</b><small>${c.zh}</small><small>✔ TRAVELED</small></div>${tpPic(d.sou && d.sou[d.sou.length - 1] || T.sou[0][0], 'big')}</div><p class="tpgain">${tpHome.coin ? `🪙 +${tpHome.coin} 金幣` : '今天來過了，金幣明天再拿'}</p>
    <h4>📖 ${tpT('words')}</h4><div class="tpwords">${ws.map(w => `<button data-tsay="${w}"><b>${esc(tpEn(w))}</b><span class="zb">${tpZh(w)}</span></button>`).join('')}</div>
    <div class="row mkacts"><button class="btn ghost small" data-tp="album">📔 Album <span class="zh">看旅行相簿</span></button><button class="btn" data-tp="hall">🌍 Next trip <span class="zb">再去下一個國家</span></button></div></div>`;
}
/* ---- 旅行相簿：旅行章、明信片、紀念品、真的去玩要知道的事 ---- */
function tpAlbum() {
  const st = tpStamps(), t = tpS(), is = inStamps();
  return `<div class="row" style="margin-bottom:6px"><button class="btn ghost small" data-tp="hall">⬅️ Back <span class="zh">回出發大廳</span></button><button class="btn ghost small" data-tp="pass">🛂 Passport <span class="zh">看整本護照</span></button></div><h3 class="tpah">📔 Travel album <span class="zh">旅行相簿</span></h3>${TRIP_ORDER.map(k => { const T = TRIPS[k], c = tpC(k), d = t.d[k]; if (!d || !st[k]) return `<div class="tpal no">${inFlag(k)}<b>${esc(c.en)} <span class="zh">${c.zh}</span></b><button class="btn small ghost" data-tp="go:${k}">✈️ Go <span class="zh">還沒去過，出發</span></button></div>`;
    return `<div class="tpal"><div class="tphead"><h4>${inFlag(k)} ${esc(c.en)} <span class="zh">${c.zh}</span></h4><small>去過 ${d.n || 1} 次・⭐ ${Object.values(d.s || {}).reduce((a, b) => a + b, 0)} / 9${is[k] ? '・📖 國際館也蓋章了' : ''}</small></div>${d.pc ? tpPc(k, d.pc) : ''}<div class="tpgot">${(d.sou || []).map(s => `<button data-tsay="${s}">${tpPic(s)}<small>${tpZh(s)}</small></button>`).join('')}</div>
      <details class="tpreal"><summary>👨‍👩‍👧 真的和家人去玩，先知道這些</summary><ul>${T.real.map(r => `<li>${r[0]} ${esc(r[1])}</li>`).join('')}</ul></details></div>`; }).join('')}`;
}
/* ---- 畫面切換 ---- */
function openTrip(keep) {
  stopRide(); tpStop(); const V = { hall: tpHall, dest: tpDest, pack: tpPack, gate: tpGate, fly: tpFly, hub: tpHub, act: tpAct, shop: tpShop, post: tpPost, home: tpHome, album: tpAlbum }, cu = tpCur();
  if (['pack', 'gate', 'fly', 'hub', 'act', 'shop', 'post'].includes(tpView) && !cu) tpView = 'hall';
  const lite = cu && tpC(cu.c).lite && !tpC(cu.c).map, y = scrollY; // 簡介版國家的地圖要先下載
  const html = lite && ['hub', 'act'].includes(tpView) ? '<p class="lead">⏳ Loading the map… <span class="zb">地圖下載中…</span></p>' : V[tpView]();
  showPlace(`<div class="trip" id="tps">${placeHead('✈️', '環遊世界', 'Around the World', 'tp_place')}<div id="tpBody">${html}</div></div>`, keep); if (keep) scrollTo(0, y);
  $('tps').onclick = e => { const s = e.target.closest('[data-tsay],[data-tsay2]'); if (s) { e.stopPropagation(); S.tap(); return s.dataset.tsay ? tpSay(s.dataset.tsay) : speak(s.dataset.en, s.dataset.tsay2); } const bx = e.target.closest('.tpmsg,.tpwx,.tpdo,.tptip,.tpfact'); if (bx) { e.stopPropagation(); S.tap(); const q = bx.querySelector('[data-tsay]'); return q ? tpSay(q.dataset.tsay) : tpG && tpG.again ? tpG.again() : undefined; } const z = e.target.closest('[data-inz]'); if (z) { e.stopPropagation(); S.tap(); const sv = z.closest('.inmapw').querySelector('svg[data-pz]'); if (sv && sv._pz) z.dataset.inz === 'fit' ? sv._pz.fit() : sv._pz.zoom(z.dataset.inz === 'in' ? 1 / 1.6 : 1.6); return; } const m = e.target.closest('[data-tpcc]'); if (m && tpView === 'hall') { e.stopPropagation(); return tpMap(m, e); } const b = e.target.closest('[data-tp]'); if (b && !b.disabled) { e.stopPropagation(); tpDo(b.dataset.tp, b); } };
  $('tps').addEventListener('dragstart', e => e.preventDefault()); inPZAll(); if (tpView === 'fly') tpFlyGo();
  const wm = tpView === 'hall' && $('tps').querySelector('.tpworld'); if (wm) { let q = 0; const f = () => { cancelAnimationFrame(q); q = requestAnimationFrame(() => { if (wm.isConnected && wm.clientWidth) tpLabels(wm); }); }; new MutationObserver(m => { if (m.some(x => x.target === wm)) f(); }).observe(wm, { attributes: true, attributeFilter: ['viewBox'] }); new ResizeObserver(f).observe(wm); f(); setTimeout(f, 400); if (document.fonts) document.fonts.ready.then(f); }
  if (lite || (!inLiteP && INTL.some(c => c.lite && !c.map))) { const v = tpView; inLite().then(() => { if ($('tps') && tpView === v && (lite || v === 'hall' || v === 'dest')) openTrip(true); }, () => { if (lite && $('tpBody')) $('tpBody').innerHTML = `<p class="lead">⚠️ Could not load the map. <span class="zb">地圖載入失敗，請確認網路後再試一次。</span></p><button class="btn" data-tp="hub">🔁 Try again <span class="zh">再試一次</span></button>`; }); }
}
const tpGo = (v, say) => { tpView = v; openTrip(); if (say) tpSay(say); };
function tpMap(m, e) { // 點地圖：離手指最近的大頭針優先
  let id = m.dataset.tpcc, best = 34; m.closest('svg').querySelectorAll('.tppin').forEach(g => { const r = g.querySelector('path').getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (d < best) { best = d; id = g.dataset.tpcc; } });
  S.tap(); if (TRIPS[id]) { tpCard = id; return tpGo('dest', id + '_go'); } const c = tpC(id);
  dialog(`<div class="big">${inFlag(id)}</div><p>${esc(c.en)} <span class="zh">${c.zh}</span><span class="zb">這一國的旅行還沒開放，先到國際館認識${c.zh}好嗎？</span></p>`, [['📖 World Hall <span class="zh">去國際館看看</span>', 'blue'], ['Not now <span class="zh">先不要</span>', 'ghost']]).then(r => { if (r === 0) tpLook(id); });
}
function tpLook(id) { inTab = 'map'; inOpenCountry(id); }
async function tpDo(s, b) {
  const [k, v, w] = s.split(':'), cu = tpCur(), T = cu && TRIPS[cu.c]; if (k !== 'again') S.tap();
  if (k === 'hall') { tpView = 'hall'; return openTrip(); }
  if (k === 'lv') { put('kg_trip_lv', v); return openTrip(true); }
  if (k === 'album') return tpGo('album');
  if (k === 'intl') { inSel = null; inTab = 'map'; return openIntl(); }
  if (k === 'pass') { inSel = null; inTab = 'passport'; return openIntl(); }
  if (k === 'look') return tpLook(v);
  if (k === 'adult') return tpAdult();
  if (k === 'go') { tpCard = v; return tpGo('dest', v + '_go'); }
  if (k === 'resume') { tpPick = []; tpShop.st = 'pick'; return tpGo(cu.st, cu.st === 'hub' ? 'hub' : ''); }
  if (k === 'start') {
    if (cu && cu.c !== v && (cu.st !== 'pack')) { const r = await dialog(`<div class="big">🧳</div><p>You are still in ${esc(tpC(cu.c).en)}. Start a new trip?<span class="zb">你還在${tpC(cu.c).zh}旅行，要放下那一趟，改去${tpC(v).zh}嗎？</span></p>`, [['Go back to the trip <span class="zh">回去接著玩</span>', 'blue'], ['New trip <span class="zh">去新的國家</span>', 'ghost']]); if (r === 0) return tpDo('resume'); }
    tpSave(t => { t.cur = { c: v, st: 'pack', a: {} }; }); tpPick = []; tpPack.o = null; tpGate.o = null; tpGate.done = false; tpShop.st = 'pick'; tpPay = []; return tpGo('pack', 'pack');
  }
  if (k === 'put') { const no = T.no.find(n => n[0] === v); if (no) { S.no(); b.classList.add('bad'); b.disabled = true; $('tpMsg').innerHTML = `${tpE(v)}? ${tpT(no[1])}`; $('tpMsg').className = 'tpmsg no'; return tpSay(no[1]); } S.ok(); tpPick.push(v); openTrip(true); if (tpPick.length >= T.pack.length) { S.win(); tpSay('packed'); } else { tpSay(v); $('tpMsg').innerHTML = tpT(v); } return; }
  if (k === 'air') return tpGo('gate', cu.c + '_gate');
  if (k === 'gate') { if (+v === T.gate) { if (tpBusy) return; tpBusy = true; S.win(); b.classList.add('ok'); tpGate.done = true; const w = T.rail ? 'tw_air' : 'board'; $('tpMsg').innerHTML = tpT(w); tpSay(w); setTimeout(() => { tpBusy = false; if ($('tps') && tpView === 'gate') tpGo('fly', T.rail ? 'tw_same' : 'clocks'); }, 1500); } else { S.no(); b.classList.add('bad'); b.disabled = true; const w = T.rail ? 'tw_no' : 'gate_no'; $('tpMsg').innerHTML = tpT(w); tpSay(w); setTimeout(() => tpView === 'gate' && !tpBusy && tpSay(cu.c + '_gate'), 2600); } return; }
  if (k === 'land') { tpSave(t => { t.cur.st = 'hub'; }); tpGo('hub'); const c = tpC(cu.c); confetti([...'✈️🌍⭐'].slice(0, 4)); speak(c.hello[0], 'in_' + cu.c + '_hi'); setTimeout(() => { if (tpView === 'hub' && $('tps')) tpSay('hub'); }, 1700); return; }
  if (k === 'hub') return tpGo('hub');
  if (k === 'act') { tpCard = v; return tpGo('act', v + '_do'); }
  if (k === 'play') { $('tps').classList.add('playing'); $('tpBody').innerHTML = tpGameHtml(v); scrollTo(0, 0); const st = $('tpStage'); tpStart(v, st, n => { tpSave(t => { t.cur.a = t.cur.a || {}; t.cur.a[v] = Math.max(n, t.cur.a[v] || 0); const d = t.d[t.cur.c] = t.d[t.cur.c] || {}; d.s = d.s || {}; d.s[v] = Math.max(n, d.s[v] || 0); }); S.win(); confetti(['⭐', '🎉', '✨']); $('tps').classList.remove('playing'); $('tpBody').innerHTML = tpRes(v, n); scrollTo(0, 0); tpSay(v + '_f'); }); return; }
  if (k === 'again') { if (tpG && tpG.again) tpG.again(); else if (tpCard) tpSay(tpCard + '_do'); return; }
  if (k === 'quit') { tpStop(); return tpGo('hub'); }
  if (k === 'shop') { tpSave(t => { t.cur.st = 'shop'; }); tpShop.st = 'pick'; tpPay = []; return tpGo('shop', 'shop'); }
  if (k === 'want') { tpShop.k = v; tpShop.o = null; tpShop.st = 'ask'; openTrip(true); tpSay(v); setTimeout(() => tpView === 'shop' && tpShop.st === 'ask' && tpSay('ask'), 1500); return; }
  if (k === 'ask') { tpSay(v); if (v === 'ask_ok') { S.ok(); tpPay = []; tpShop.st = 'pay'; return openTrip(true); } S.no(); b.disabled = true; $('tpMsg').innerHTML = tpT('ask_no'); setTimeout(() => tpView === 'shop' && tpShop.st === 'ask' && tpSay('ask_no'), 1800); return; }
  if (k === 'coin' || k === 'back') { const P = T.sou.find(x => x[0] === tpShop.k)[1], sum = tpPay.reduce((a, i) => a + T.money.t[i][0], 0); if (k === 'coin') { if (sum === P) return; if (sum + T.money.t[+v][0] > P) { S.no(); $('tpMsg').innerHTML = tpT('pay_over'); $('tpMsg').className = 'tpmsg no'; return tpSay('pay_over'); } tpPay.push(+v); } else { if (sum === P) return; tpPay.splice(+v, 1); } const n = tpPay.reduce((a, i) => a + T.money.t[i][0], 0); openTrip(true); if (n === P) { S.win(); tpSay('pay_ok'); tpSave(t => { t.cur.sou = tpShop.k; t.cur.st = 'post'; }); } return; }
  if (k === 'card') return tpGo('post', 'card');
  if (k === 'pc') { const [, f, x] = s.split(':'); tpSave(t => { t.cur.pc = Object.assign({ p: T.pc[0] }, t.cur.pc, { [f]: x }); }); openTrip(true); if (f === 'a') tpSay(x + '_me'); if (f === 'f') tpSay(x); return; }
  if (k === 'send') {
    const c = cu.c, st = tpStamps(), day = new Date().toLocaleDateString('en-CA'), star = Object.values(cu.a || {}).reduce((a, n) => a + n, 0); let coin = 0; if (!cu.pc || !cu.pc.a || !cu.pc.f) return;
    if (!st[c]) { coin = 20 + star; addLed('trip', { coin }, c); } else if (!Object.values(ledger()).some(e => e && e.why === 'trip-re' && e.ref === c + day)) { coin = 5; addLed('trip-re', { coin }, c + day); }
    tpSave(t => { const d = t.d[c] = t.d[c] || {}; d.n = (d.n || 0) + 1; d.pc = t.cur.pc; d.sou = [...new Set((d.sou || []).filter(x => x !== t.cur.sou).concat(t.cur.sou || []))]; t.cur = null; }); tpHome.k = c; tpHome.coin = coin; tpGo('home', 'home'); S.win(); confetti(['✈️', '🪙', '⭐', '🌍']);
  }
}
function tpAdult() {
  dialog(`<div class="adultbox"><h2 style="font-size:22px">環遊世界：大人說明</h2><h3>怎麼玩</h3><ul><li>一趟旅行：選國家、打包、登機（台灣是搭火車環島）、玩 3 個當地遊戲、買紀念品、寫明信片、回家蓋旅行章。大約 10 分鐘，中途離開會記住走到哪裡。</li><li>第一次去一個國家拿 20 金幣，加上遊戲的星星數（最多 9）。之後同一國一天可以再拿 5 金幣。</li><li>「挑戰」會少看中文、多聽英文，遊戲也快一點。</li><li>紀念品的價錢是遊戲用的，不是真的行情；鈔票和硬幣的面額是真的。</li><li>旅行章和國際館的章在同一本護照。</li></ul>
    <h3>資料來源</h3><ul>${TP_SRC.map(s => `<li>${esc(s[0])}：<a href="${s[2]}" target="_blank" rel="noopener">${esc(s[1])}</a></li>`).join('')}</ul><h3>照片</h3><ul>${[...new Set(TRIP_ORDER.flatMap(k => TRIPS[k].pc.concat(TRIPS[k].act.map(a => a[2]))))].map(k => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(INTL_IMG[k][0])}" target="_blank" rel="noopener">${esc(INTL_IMG[k][0].replace(/_/g, ' '))}</a></li>`).join('')}</ul><p style="font-size:14px">照片來自維基共享資源（Wikimedia Commons），點檔名看拍攝者和授權。遊戲裡的圖是自己畫的。</p></div>`, [['Close <span class="zh">關閉</span>', 'ghost']]);
}
/* 自動測試和錄音清單用 */
window.tpTest = { G: () => tpG, TPS, TRIPS, say: () => Object.assign({ tp_place: 'Around the World' }, Object.fromEntries(Object.entries(TPS).map(([k, v]) => ['tp_' + k, v[0]]))), check: () => { const bad = [], pic = k => TP_PIC[k] || bad.push('少圖 ' + k), say = k => TPS[k] || bad.push('少句子 ' + k); for (const k of TRIP_ORDER) { const T = TRIPS[k]; if (!inOf(k)) bad.push('國際館沒有 ' + k); T.pack.concat(T.no.map(n => n[0])).forEach(x => { pic(x); say(x); }); T.no.forEach(n => say(n[1])); T.sou.forEach(s => { pic(s[0]); say(s[0]); }); T.act.forEach(a => { if (!TPG[a[0]]) bad.push('少遊戲 ' + a[0]); ['', '_do', '_f', '_me'].forEach(x => say(a[0] + x)); a[3].forEach(say); if (!INTL_IMG[a[2]]) bad.push('少照片 ' + a[2]); }); T.pc.forEach(p => { if (!INTL_IMG[p]) bad.push('少照片 ' + p); }); ['_go', '_wx', '_gate', '_tip', '_in'].forEach(x => say(k + x)); if (!T.rail && (tpEn(k + '_km').match(/[\d,]+/) || [])[0] !== tpKm(TP_TW, T.at).toLocaleString('en-US')) bad.push('公里數不對 ' + k); } if (TOWN.indexOf('trip') < 0 || TOWN.length > TSLOT.length) bad.push('環遊世界：小鎮地圖上沒有位置'); return bad; } };
