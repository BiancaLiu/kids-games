/* 【astro/why.js】天文館：為什麼（月亮、日食、恐龍…） */
/* ===== 天文館「為什麼？」：月亮圓缺、日全食、水從哪裡來、人從哪裡來 ===== */
const WHY = [
  ['moon', '🌓', 'Why does the Moon change shape?', '月亮為什麼有圓缺？'],
  ['eclipse', '🌑', 'What is a total solar eclipse?', '日全食是怎麼發生的？'],
  ['water', '💧', 'Where did Earth\'s water come from?', '地球上的水是怎麼來的？'],
  ['people', '🧒', 'Where did people come from?', '人類是怎麼來的？']];
const WHYS = { // [英文, 中文, 畫面]
  moon: [['The Sun always lights up half of the Moon.', '太陽一直照亮月亮的一半。', 'm'], ['The Moon goes around the Earth. It takes about one month.', '月亮繞著地球轉，轉一圈大約一個月。', 'm'], ['From the Earth, we see different parts of the lit half. So the Moon seems to change shape!', '從地球看過去，每天看到亮的那一半多少不一樣，所以月亮好像會變形狀！', 'm']],
  eclipse: [
 ['The Moon goes around the Earth, and the Earth goes around the Sun.', '月亮繞著地球轉，地球繞著太陽轉。', 'e'],
 ['Sometimes the Moon moves right between the Sun and the Earth.', '有時候，月亮剛好跑到太陽和地球的正中間。', 'e'],
 ['The Moon covers the Sun. The sky gets dark in the daytime! This is a total solar eclipse.', '月亮把太陽整個擋住，白天天空變暗了！這就是日全食。', 'e'],
 ['Never look at the Sun with your eyes. Use special eclipse glasses!', '千萬不要用眼睛直接看太陽，要戴專用的日食眼鏡！', 'e']
],
  water: [
 ['Long, long ago, the young Earth was very hot.', '很久很久以前，剛形成的地球非常燙。', '🌍🔥🌋'],
 ['Scientists think water came from rocks inside the Earth, and from icy comets and space rocks.', '科學家認為，水來自地球內部的岩石，還有帶著冰的彗星和太空岩石。', '🪨☄️💧'],
 ['Volcanoes let out steam. The steam cooled down and made clouds.', '火山噴出水蒸氣，水蒸氣變涼，變成雲。', '🌋💨☁️'],
 ['It rained for a very, very long time. The rain filled up the oceans.', '下了好久好久的雨，雨水裝滿了大海。', '☁️🌧️🌊'],
 ['Now water goes round and round. The Sun warms the sea, water goes up, makes clouds, and falls as rain.', '現在水一直轉圈圈：太陽把海水曬熱，水往上跑變成雲，再變成雨落下來。', '☀️🌊☁️🌧️']
],
  people: [
 ['Scientists think life began in the ocean, a very, very long time ago.', '科學家認為，很久很久以前，生命從海洋開始。', '🌊🦠'],
 ['Tiny living things slowly changed over billions of years.', '小小的生物，經過幾十億年慢慢改變。', '🦠🪼🐟'],
 ['Some animals moved onto land. Later there were dinosaurs and many other animals.', '有些動物爬上陸地，後來出現了恐龍和很多其他動物。', '🐟🦎🦖'],
 ['Apes and people come from the same family long ago.', '猿猴和人類，很久以前來自同一個大家族。', '🐒🦍🧑'],
 ['Early people learned to make tools and use fire.', '早期的人類學會做工具、用火。', '🪨🔨🔥'],
 ['It took billions of years. That is the story of us!', '這花了幾十億年，這就是我們人類的故事！', '🌍🧒👧']
]};
const MPH = [['mp_new', 'New moon', '新月'], ['mp_crescent', 'Crescent moon', '眉月'], ['mp_half', 'Half moon', '上弦月'], ['mp_gibbous', 'Gibbous moon', '盈凸月'], ['mp_full', 'Full moon', '滿月'], ['mp_gibbous', 'Gibbous moon', '虧凸月'], ['mp_half', 'Half moon', '下弦月'], ['mp_crescent', 'Crescent moon', '殘月']];
let whyTopic = null, whyI = 0, moonStep = 0, eclT = 0;
function moonPath(th, r, cx, cy) { // 從地球看到的月亮亮的部分
  const c = Math.cos(th), wax = Math.sin(th) >= 0 || th === 0, rx = Math.abs(r * c);
  if (Math.abs(th) < .01) return '';
  return `M${cx} ${cy - r}A${r} ${r} 0 0 ${wax ? 1 : 0} ${cx} ${cy + r}A${rx} ${r} 0 0 ${(c > 0) === wax ? 0 : 1} ${cx} ${cy - r}Z`;
}
function moonScene() {
  const th = moonStep * Math.PI / 4, ex = 210, ey = 110, R = 72, mx = ex - R * Math.cos(th), my = ey + R * Math.sin(th), ph = MPH[moonStep];
  const rays = [30, 70, 110, 150, 190].map(y => `<line x1="40" y1="${y}" x2="120" y2="${y}" class="ray"/>`).join('');
  return `<svg viewBox="0 0 400 220" class="wsvg" aria-hidden="true"><circle cx="38" cy="110" r="32" fill="#ffd23f"/><text x="38" y="158" class="wl">Sun 太陽</text>${rays}
    <circle cx="${ex}" cy="${ey}" r="${R}" fill="none" stroke="#8fb3ff" stroke-dasharray="4 4"/><circle cx="${ex}" cy="${ey}" r="20" fill="#2d7be0"/><path d="M${ex} ${ey - 20}A20 20 0 0 0 ${ex} ${ey + 20}Z" fill="#7ec3ff"/><text x="${ex}" y="${ey + 4}" class="wl">🧒</text>
    <circle cx="${mx}" cy="${my}" r="12" fill="#3a3f55"/><path d="M${mx} ${my - 12}A12 12 0 0 0 ${mx} ${my + 12}Z" fill="#fff6c8"/>
    <rect x="300" y="40" width="96" height="130" rx="14" fill="#0b1440" stroke="#8fb3ff"/><text x="348" y="60" class="wl">We see 看到</text><circle cx="348" cy="110" r="32" fill="#2b2f45"/><path d="${moonPath(th, 32, 348, 110)}" fill="#fff6c8"/><text x="348" y="160" class="wl">${ph[1]}</text></svg>
    <div class="row wctl"><button class="btn ghost small" data-mstep="-1">◀ Back <span class="zh">前幾天</span></button><b>${ph[1]} <span class="zh">${ph[2]}</span></b><button class="btn small" data-mstep="1">Next ▶ <span class="zh">過幾天</span></button></div>`;
}
function eclScene() {
  const t = eclT, mxSky = 30 + t * 1.4, d = Math.abs(mxSky - 100), dark = Math.max(0, 1 - d / 40), full = d < 4;
  const top = `<svg viewBox="0 0 400 120" class="wsvg" aria-hidden="true"><circle cx="40" cy="60" r="34" fill="#ffd23f"/><text x="40" y="112" class="wl">Sun 太陽</text>
    <circle cx="330" cy="60" r="22" fill="#2d7be0"/><text x="330" y="112" class="wl">Earth 地球</text>
    <circle cx="250" cy="${60 + (100 - mxSky) * .45}" r="9" fill="#9aa0b5"/>${full ? '<polygon points="259,52 308,58 308,62 259,68" fill="#0008"/>' : ''}<text x="250" y="18" class="wl">Moon 月亮</text></svg>`;
  const sky = `<svg viewBox="0 0 200 120" class="wsvg sky" aria-hidden="true" style="background:rgb(${Math.round(120 - 110 * dark)},${Math.round(190 - 175 * dark)},${Math.round(255 - 200 * dark)})">
    ${full ? '<circle cx="100" cy="60" r="34" fill="#fff8" filter="url(#glow)"/><circle cx="40" cy="20" r="1.5" fill="#fff"/><circle cx="160" cy="30" r="1.5" fill="#fff"/><circle cx="150" cy="95" r="1.2" fill="#fff"/>' : ''}
    <defs><filter id="glow"><feGaussianBlur stdDeviation="5"/></filter></defs><circle cx="100" cy="60" r="26" fill="#ffd23f"/><circle cx="${mxSky}" cy="60" r="27" fill="#1d2033"/></svg>`;
  return `${top}<p class="wsee">What we see from the Earth: <span class="zh">從地球看天空：</span></p>${sky}
    <label class="wslide">🌑 Move the Moon <span class="zh">拉一拉，讓月亮移動</span><input type="range" min="0" max="100" value="${t}" id="eclR"></label>
    ${full ? '<p class="wsay">Total solar eclipse! <span class="zh">日全食！</span></p>' : ''}`;
}
// ===== 「為什麼」完整示意圖：每一題都有一張全貌圖，每一步把那一部分圈起來 =====
let dayH = 12, wSea = 1;
const WDEF = `<defs><marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#ffd23f"/></marker><marker id="wb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#8fd3ff"/></marker><marker id="ww" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#fff"/></marker><marker id="wr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#ff8a5c"/></marker></defs>`;
const wT = (x, y, s, st) => `<text x="${x}" y="${y}" class="wl"${st ? ` style="${st}"` : ''}>${s}</text>`;
const wS = (x, y, s, st) => `<text x="${x}" y="${y}" class="wl wls"${st ? ` style="${st}"` : ''}>${s}</text>`;
const wHL = (k, i, shape) => k === i ? shape.replace('/>', ' class="whl"/>') : '';
const wSvg = (h, body) => `<svg viewBox="0 0 400 ${h}" class="wsvg wfull" aria-hidden="true">${WDEF}${body}</svg>`;
const wP = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
const wF = n => n.toFixed(1);
function wDay(i) {
  const h = (dayH + 24) % 24, cx = 205, cy = 112, R = 58, a = 180 + (h - 12) * 15, [tx, ty] = wP(cx, cy, R, a), [ox, oy] = wP(cx, cy, R, a + 180), [lx, ly] = wP(cx, cy, R - 30, a), [mx, my] = wP(cx, cy, R - 30, a + 180);
  const day = h > 6 && h < 18, hh = String(h).padStart(2, '0') + ':00', sx = 312 + 76 * (h - 6) / 12, sy = 214 - 46 * Math.sin(Math.PI * (h - 6) / 12);
  let b = `<circle cx="34" cy="${cy}" r="28" fill="#ffd23f"/>${wT(34, cy + 46, 'Sun 太陽')}${[64, 88, 112, 136, 160].map(y => `<line x1="66" y1="${y}" x2="138" y2="${y}" class="ray"/>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="#0d1640"/><path d="M${cx} ${cy - R}A${R} ${R} 0 0 0 ${cx} ${cy + R}Z" fill="#4da3ff"/><path d="M${cx - 30} ${cy - 30}q12 -6 20 4q6 12 -6 18q-14 2 -14 -22zM${cx + 12} ${cy + 8}q16 -6 22 8q-6 16 -20 10z" fill="#5fbf6a" opacity=".55"/>
    <circle cx="${cx}" cy="${cy}" r="3" fill="#fff"/>${wS(cx, cy + 22, 'North Pole 北極')}
    <path d="M${wF(wP(cx, cy, R + 10, 60)[0])} ${wF(wP(cx, cy, R + 10, 60)[1])}A${R + 10} ${R + 10} 0 0 0 ${wF(wP(cx, cy, R + 10, 120)[0])} ${wF(wP(cx, cy, R + 10, 120)[1])}" fill="none" stroke="#ffd23f" stroke-width="3" marker-end="url(#wa)"/>${wT(cx, cy - R - 20, 'Spins 自轉')}
    ${wS(cx - 40, cy + R + 22, '☀️ Day 白天')}${wS(cx + 42, cy + R + 22, '🌙 Night 晚上')}
    <circle cx="${wF(tx)}" cy="${wF(ty)}" r="6" fill="#ff5a5a" stroke="#fff" stroke-width="2"/>${wS(wF(tx), wF(ty - 12), 'Taiwan 台灣', 'fill:#fff;font-weight:800')}`;
  if (i === 3) b += `<circle cx="${wF(ox)}" cy="${wF(oy)}" r="6" fill="#c38bff" stroke="#fff" stroke-width="2"/>${wS(wF(ox), wF(oy - 12), day ? 'Other side 😴' : 'Other side ☀️')}`;
  b += `<rect x="300" y="8" width="96" height="226" rx="12" fill="#0b1440" stroke="#8fb3ff"/>${wS(348, 26, 'Clock 時間')}<text x="348" y="58" class="wl" style="font-size:24px">${hh}</text>${wS(348, 80, '24 hours = 1 turn')}${wS(348, 96, '轉一圈 24 小時')}
    ${wS(348, 128, 'Taiwan sky 台灣天空')}<rect x="308" y="136" width="80" height="84" rx="8" fill="${day ? '#7ec3ff' : '#0a1030'}"/>${day ? `<circle cx="${wF(sx)}" cy="${wF(sy)}" r="9" fill="#ffd23f"/>` : '<circle cx="330" cy="160" r="1.4" fill="#fff"/><circle cx="360" cy="150" r="1.4" fill="#fff"/><circle cx="374" cy="176" r="1.2" fill="#fff"/><text x="348" y="180" style="font-size:20px" text-anchor="middle">🌙</text>'}<rect x="308" y="206" width="80" height="14" fill="#3f9b4a"/>`;
  b += wHL(0, i, `<circle cx="${cx}" cy="${cy}" r="${R + 16}"/>`) + wHL(1, i, '<rect x="303" y="11" width="90" height="100" rx="10"/>') + wHL(2, i, `<rect x="${cx - 76}" y="${cy + R + 6}" width="152" height="24" rx="10"/>`) + wHL(3, i, `<circle cx="${wF(ox)}" cy="${wF(oy)}" r="14"/>`);
  return wSvg(240, b) + `<div class="row wctl"><button class="btn ghost small" data-dh="-3">◀ Earlier <span class="zh">早一點</span></button><b>Taiwan ${hh} <span class="zh">${day ? '白天' : '晚上'}</span></b><button class="btn small" data-dh="3">Later ▶ <span class="zh">晚一點</span></button></div>`;
}
const WSEA = [['Spring', '春分', 'March', '3 月', 66.5, '12', 90], ['Summer', '夏至', 'June', '6 月', 90, '13.5', 180], ['Autumn', '秋分', 'September', '9 月', 66.5, '12', 270], ['Winter', '冬至', 'December', '12 月', 43, '10.5', 0]];
function wSeasons(i) {
  const cx = 200, cy = 86, rx = 150, ry = 52, sel = WSEA[wSea];
  let b = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#8fb3ff" stroke-dasharray="4 4"/><path d="M${cx - 60} ${cy + ry - 1}Q${cx} ${cy + ry + 6} ${cx + 60} ${cy + ry - 1}" fill="none" stroke="#ffd23f" stroke-width="2.5" marker-end="url(#wa)"/>
    <circle cx="${cx}" cy="${cy}" r="24" fill="#ffd23f"/>${wS(cx, cy + 4, 'Sun 太陽', 'fill:#5a3b00')}`;
  WSEA.forEach((s, k) => { const [x, y] = wP(cx, cy, 1, s[6]), ex = cx + rx * Math.cos(s[6] * Math.PI / 180), ey = cy - ry * Math.sin(s[6] * Math.PI / 180), d = Math.atan2(cy - ey, cx - ex) * 180 / Math.PI;
    b += `<g transform="translate(${wF(ex)} ${wF(ey)})"><circle r="15" fill="#13235e"/><path d="M0 -15A15 15 0 0 1 0 15Z" fill="#4da3ff" transform="rotate(${wF(d)})" /><line x1="-8" y1="20" x2="8" y2="-20" stroke="#fff" stroke-width="2"/><circle cx="${k === 1 ? 7 : k === 3 ? -7 : 0}" cy="-6" r="2.6" fill="#ff5a5a"/></g>${wS(wF(ex), wF(ey + (s[6] === 90 ? -24 : 30)), `${s[3]} ${s[1]}`, k === wSea ? 'fill:#ffd23f' : '')}`;
    if (k === wSea) b += `<circle cx="${wF(ex)}" cy="${wF(ey)}" r="22" class="whl"/>`; });
  b += wS(318, 18, 'Earth leans 23.5° 地球斜 23.5°') + wS(84, 18, 'Red dot = Taiwan 紅點是台灣');
  const alt = sel[4], ar = alt * Math.PI / 180, gx = 120, gy = 228, sx = gx - 60 * Math.cos(ar), sy = gy - 60 * Math.sin(ar);
  b += `<rect x="6" y="150" width="388" height="86" rx="12" fill="#0b1440" stroke="#8fb3ff"/>
    <line x1="20" y1="${gy}" x2="220" y2="${gy}" stroke="#5fbf6a" stroke-width="4"/><path d="M${gx - 22} ${gy}A22 22 0 0 1 ${wF(gx - 22 * Math.cos(ar))} ${wF(gy - 22 * Math.sin(ar))}" fill="none" stroke="#ffd23f"/>
    <line x1="${wF(sx)}" y1="${wF(sy)}" x2="${gx}" y2="${gy}" stroke="#ffd23f" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${wF(sx)}" cy="${wF(sy)}" r="9" fill="#ffd23f"/><text x="${gx}" y="${gy - 2}" text-anchor="middle" style="font-size:16px">🧒</text>
    ${wS(gx - 44, gy - 6, alt + '°', 'fill:#ffd23f')}${wS(310, 168, 'Taiwan at noon 台灣中午')}${wT(310, 188, `${sel[0]} ${sel[1]}`)}${wS(310, 207, `Sun ${alt}° high 太陽高度 ${alt} 度`)}${wS(310, 224, `Daytime 白天約 ${sel[5]} 小時`)}`;
  b += wHL(1, i, '<rect x="246" y="4" width="152" height="20" rx="8"/>') + wHL(0, i, `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 8}" ry="${ry + 8}"/>`) + (i >= 2 ? '<rect x="226" y="172" width="168" height="60" rx="10" class="whl"/>' : '');
  return wSvg(240, b) + `<div class="wseas">${WSEA.map((s, k) => `<button class="${k === wSea ? 'on' : ''}" data-wsea="${k}">${s[3]} ${s[1]}<small>${s[2]}</small></button>`).join('')}</div>`;
}
function wWater(i) {
  const hot = i === 0, sea = i >= 3, cyc = i === 4;
  let b = `<rect x="0" y="0" width="400" height="168" fill="${hot ? '#3a1410' : '#16306e'}"/><circle cx="36" cy="34" r="20" fill="#ffd23f"/>${wS(36, 66, 'Sun 太陽')}
    <path d="M0 168 L400 168 L400 240 L0 240Z" fill="${hot ? '#6b2a14' : '#6b4a2f'}"/><path d="M230 168 L290 96 L312 96 L370 168Z" fill="${hot ? '#8a3a1a' : '#5a4636'}"/><path d="M290 96 L301 84 L312 96Z" fill="#ff6a3d"/>${wS(344, 150, 'Volcano 火山')}
    <ellipse cx="300" cy="214" rx="56" ry="14" fill="#ff6a3d" opacity=".6"/>${wS(300, 234, 'Water in rocks 岩石裡的水')}`;
  if (hot) b += `<path d="M0 168 L220 168 L220 240 L0 240Z" fill="#ff6a3d" opacity=".45"/>${wT(110, 205, 'Hot! 好燙！')}${wT(200, 120, 'Young Earth 剛形成的地球')}`;
  if (!hot) b += `<path d="M0 ${sea ? 168 : 200} Q110 ${sea ? 160 : 196} 220 ${sea ? 168 : 200} L220 240 L0 240Z" fill="#2d7be0"/>${wS(100, sea ? 214 : 224, sea ? 'Ocean 海洋' : 'Little water 水還很少')}`;
  if (i === 1 || cyc) b += `<circle cx="372" cy="26" r="7" fill="#dff4ff"/><path d="M372 26 L398 6" stroke="#bfe6ff" stroke-width="6" stroke-linecap="round" opacity=".6"/><line x1="362" y1="34" x2="320" y2="66" stroke="#bfe6ff" stroke-width="2" marker-end="url(#wb)"/>${wS(352, 82, 'Icy comet 冰彗星')}`;
  if (i === 1 || cyc) b += `<line x1="300" y1="204" x2="300" y2="174" stroke="#8fd3ff" stroke-width="2" marker-end="url(#wb)"/>`;
  if (i >= 2) b += `<path d="M301 82 q-8 -14 4 -24 q12 -10 0 -24" fill="none" stroke="#eef3ff" stroke-width="3" marker-end="url(#ww)"/>${wS(250, 54, 'Steam 水蒸氣')}`;
  if (i >= 2) b += `<g fill="#e8eeff"><ellipse cx="170" cy="40" rx="40" ry="16"/><ellipse cx="200" cy="32" rx="30" ry="16"/><ellipse cx="140" cy="44" rx="24" ry="12"/></g>${wS(175, 46, 'Cloud 雲', 'fill:#233')}`;
  if (i >= 3) b += `${[130, 150, 170, 190, 210].map(x => `<line x1="${x}" y1="64" x2="${x - 8}" y2="${cyc ? 108 : 150}" stroke="#8fd3ff" stroke-width="2" stroke-dasharray="5 6"/>`).join('')}${wS(232, 100, 'Rain 下雨')}`;
  if (cyc) b += `<path d="M104 156 q-10 -30 6 -50 q14 -22 2 -40" fill="none" stroke="#8fd3ff" stroke-width="2.5" stroke-dasharray="3 5" marker-end="url(#wb)"/>${wS(156, 142, 'Evaporate 蒸發')}<path d="M232 168 q-8 10 -18 6" fill="none" stroke="#8fd3ff" stroke-width="3" marker-end="url(#wb)"/>${wS(250, 156, 'River 河流')}${[22, 36, 50].map(x => `<line x1="${x - 8}" y1="74" x2="${x + 4}" y2="150" stroke="#ffd23f" stroke-width="2" stroke-dasharray="4 5"/>`).join('')}${wS(52, 120, 'Sun warms 曬熱', 'fill:#ffd23f')}`;
  b += wHL(0, i, '<rect x="6" y="172" width="210" height="62" rx="10"/>') + wHL(1, i, '<rect x="250" y="4" width="146" height="232" rx="12"/>') + wHL(2, i, '<rect x="118" y="8" width="200" height="86" rx="12"/>') + wHL(3, i, '<rect x="6" y="56" width="236" height="178" rx="12"/>') + wHL(4, i, '<rect x="6" y="74" width="240" height="104" rx="12"/>');
  const st = [['4.5 billion years ago', '45 億年前'], ['Water arrives', '水來了'], ['Clouds form', '有了雲'], ['Oceans fill', '海洋裝滿水'], ['Today', '現在']];
  return wSvg(240, b) + `<div class="wtl">${st.map((s, k) => `<span class="${k === i ? 'on' : k < i ? 'done' : ''}">${s[0]}<small>${s[1]}</small></span>`).join('')}</div>`;
}
function wPeople(i) {
  const ST = [[30, '🦠', 'Tiny life', '小生命', '38億年前'], [85, '🐟', 'Fish', '魚', '5億年前'], [140, '🦎', 'Land', '上陸地', '3.7億年前'], [195, '🦖', 'Dinos', '恐龍', '2.3億年前'], [250, '🐒', 'Ape split', '和猿猴分家', '700萬年前'], [305, '🔥', 'Fire', '工具和火', '100萬年前'], [360, '🧒', 'Us!', '我們', '30萬年前']];
  const show = [1, 3, 4, 5, 6, 7][i];
  let b = `<rect x="0" y="0" width="400" height="44" fill="#2d7be0" opacity=".35"/>${wS(40, 16, 'Ocean 海洋')}<path d="M10 70 C120 60 220 74 392 64" fill="none" stroke="#8fb3ff" stroke-width="3" marker-end="url(#wb)"/>${wS(356, 54, 'Time 時間')}`;
  ST.forEach((s, k) => { const on = k < show; b += `<g opacity="${on ? 1 : .25}"><circle cx="${s[0]}" cy="68" r="5" fill="${on ? '#ffd23f' : '#8fb3ff'}"/><text x="${s[0]}" y="102" text-anchor="middle" style="font-size:24px">${s[1]}</text>${wS(s[0], 122, s[2])}${wS(s[0], 136, s[3])}${wS(s[0], 150, s[4], 'fill:#ffd98a')}</g>`; });
  if (i >= 3) b += `<path d="M254 112 q10 34 34 40 M254 112 q-6 34 -30 40" fill="none" stroke="#c9b6ff" stroke-width="0"/>`;
  const T = [['Life', 3.9], ['Fish', 21.4], ['Land', 22.0], ['Dinos', 22.8], ['People', 23.99]];
  b += `<rect x="6" y="160" width="388" height="76" rx="12" fill="#0b1440" stroke="#8fb3ff"/>${wS(200, 178, 'Earth\'s story as one day 如果地球的歷史是一天')}
    <rect x="24" y="190" width="352" height="12" rx="6" fill="#2a3a7a"/>${[[0, '0:00'], [12, '12:00'], [24, '24:00']].map(t => wS(Math.min(372, Math.max(28, 24 + t[0] * 352 / 24)), 230, t[1])).join('')}`;
  T.forEach((t, k) => { const x = 24 + t[1] * 352 / 24; b += `<line x1="${wF(x)}" y1="186" x2="${wF(x)}" y2="206" stroke="${['#7fd36b', '#8fd3ff', '#c9a36b', '#ff8a5c', '#ffd23f'][k]}" stroke-width="3"/>`; });
  b += wS(84, 216, '🦠 4:00 AM', 'fill:#7fd36b') + wS(250, 216, '🦖 10:47 PM', 'fill:#ff8a5c') + wS(390, 216, '🧒 最後 6 秒!', 'fill:#ffd23f;text-anchor:end');
  b += wHL(0, i, '<rect x="2" y="48" width="44" height="110" rx="10"/>') + wHL(1, i, '<rect x="2" y="48" width="104" height="110" rx="10"/>') + wHL(2, i, '<rect x="110" y="48" width="114" height="110" rx="10"/>') + wHL(3, i, '<rect x="226" y="48" width="56" height="110" rx="10"/>') + wHL(4, i, '<rect x="284" y="48" width="56" height="110" rx="10"/>') + wHL(5, i, '<rect x="8" y="182" width="384" height="52" rx="10"/>');
  return wSvg(240, b);
}
function wSky(i) {
  const ex = 300, ey = 128, R = 62, A = 88, cols = ['#ff5a5a', '#ffa53a', '#ffe14d', '#5fd36b', '#4da3ff', '#8a5cff'];
  let b = `<circle cx="${ex}" cy="${ey}" r="${A}" fill="#4da3ff" opacity=".18"/>${[...Array(34)].map((_, k) => { const r = R + 6 + (k * 7.7) % 20, t = k * 0.61; return `<circle cx="${wF(ex + r * Math.cos(t))}" cy="${wF(ey + r * Math.sin(t))}" r="1.6" fill="#cfe6ff"/>`; }).join('')}
    <circle cx="${ex}" cy="${ey}" r="${R}" fill="#2d7be0"/><path d="M${ex + 4} ${ey + 6}q16 -10 28 6q-4 20 -22 12z" fill="#5fbf6a"/>${wS(ex + 22, ey + 44, 'Earth 地球')}${wS(366, 222, 'Air 空氣', 'fill:#8fd3ff')}
    <circle cx="26" cy="${ey}" r="22" fill="#ffd23f"/>${wS(26, ey - 30, 'Sun 太陽')}
    <line x1="50" y1="${ey}" x2="${ex - R}" y2="${ey}" stroke="#fff" stroke-width="5"/>${cols.map((c, k) => `<line x1="90" y1="${ey + 8 + k * 2}" x2="170" y2="${ey + 8 + k * 2}" stroke="${c}" stroke-width="2"/>`).join('')}${wS(130, ey - 10, 'White light 白光')}${wS(130, ey + 30, '= all colors 所有顏色')}
    <line x1="50" y1="${ey - R}" x2="${ex}" y2="${ey - R}" stroke="#fff" stroke-width="3" opacity=".8"/><line x1="${ex - 62}" y1="${ey - R}" x2="${ex}" y2="${ey - R}" stroke="#ff8a5c" stroke-width="5"/>
    <text x="${ex - R - 2}" y="${ey + 7}" text-anchor="end" style="font-size:16px">🧒</text>${wS(ex - 26, ey - 4, 'Noon 中午')}${wS(ex - A + 12, ey + 24, 'Short 短', 'fill:#8fd3ff')}
    <text x="${ex}" y="${ey - R - 2}" text-anchor="middle" style="font-size:16px">🧒</text>${wS(ex + 44, ey - R - 6, 'Sunset 黃昏')}${wS(ex - 40, ey - R - 10, 'Long way 長', 'fill:#ff8a5c')}`;
  b += `<rect x="6" y="166" width="190" height="70" rx="10" fill="#0b1440" stroke="#8fb3ff"/>${wS(100, 180, 'Air bounces blue light')}${wS(100, 193, '空氣把藍光彈開')}
    <line x1="14" y1="214" x2="78" y2="214" stroke="#fff" stroke-width="3"/><circle cx="84" cy="214" r="5" fill="#cfe6ff"/><line x1="92" y1="214" x2="186" y2="214" stroke="#ff8a5c" stroke-width="2.5" marker-end="url(#wr)"/>${wS(146, 230, 'red goes on 紅光往前', 'fill:#ff8a5c')}
    ${[[-0.5, -0.9], [0.7, -0.7], [-0.8, 0.6], [0.4, 0.9]].map(([x, y]) => `<line x1="84" y1="214" x2="${wF(84 + x * 16)}" y2="${wF(214 + y * 13)}" stroke="#4da3ff" stroke-width="2" marker-end="url(#wb)"/>`).join('')}${wS(36, 231, 'blue 藍光', 'fill:#8fd3ff')}`;
  b += `<rect x="6" y="6" width="110" height="74" rx="10" fill="#0b1440" stroke="#8fb3ff"/>${wS(61, 22, 'What we see 看到')}<rect x="14" y="30" width="44" height="42" rx="6" fill="#5aaef5"/><circle cx="36" cy="44" r="6" fill="#fff6c8"/>${wS(36, 68, 'Noon', 'fill:#123')}<defs><linearGradient id="wsun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4fa0"/><stop offset=".6" stop-color="#ff8a5c"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><rect x="64" y="30" width="44" height="42" rx="6" fill="url(#wsun)"/><circle cx="86" cy="64" r="7" fill="#ff6a3d"/>${wS(86, 46, 'Sunset')}`;
  b += wHL(0, i, `<rect x="44" y="${ey - 24}" width="150" height="62" rx="10"/>`) + wHL(1, i, '<rect x="2" y="162" width="198" height="78" rx="12"/>') + wHL(2, i, '<rect x="9" y="27" width="52" height="48" rx="8"/>') + wHL(3, i, `<rect x="${ex - 84}" y="${ey - R - 30}" width="${A + 84}" height="40" rx="10"/>`);
  return wSvg(240, b);
}
function wRainbow(i) {
  const dx = 100, dy = 104, r = 52, cols = ['#ff5a5a', '#ffa53a', '#ffe14d', '#5fd36b', '#4da3ff', '#8a5cff'];
  let b = `<circle cx="${dx}" cy="${dy}" r="${r}" fill="#8fd3ff" opacity=".25" stroke="#bfe6ff" stroke-width="2"/>${wS(100, 18, 'One raindrop, made big')}${wS(100, 32, '放大的一顆雨滴')}
    <line x1="4" y1="${dy - 30}" x2="${dx - 42}" y2="${dy - 30}" stroke="#fff" stroke-width="4" marker-end="url(#ww)"/>${wS(34, dy - 40, 'Sunlight 陽光')}
    <path d="M${dx - 42} ${dy - 30} L${dx + 40} ${dy + 32}" stroke="#fff" stroke-width="3"/>${wS(dx + 24, dy - 22, 'Bends 轉彎')}`;
  cols.forEach((c, k) => { b += `<path d="M${dx + 40} ${dy + 32} L${dx - 34 + k * 4} ${dy + 48 - k * 2} L6 ${dy + 76 + k * 6}" fill="none" stroke="${c}" stroke-width="2"/>`; });
  b += wS(dx + 56, dy + 54, 'Bounces 反射') + wS(110, 232, 'Colors come out 分成七色', 'fill:#ffe14d');
  b += `<rect x="200" y="226" width="200" height="14" fill="#3f9b4a"/><line x1="200" y1="0" x2="200" y2="240" stroke="#8fb3ff" stroke-width="1" stroke-dasharray="3 4"/>
    <circle cx="218" cy="44" r="15" fill="#ffd23f"/>${wS(262, 18, 'Sun behind you 太陽在後面')}<line x1="218" y1="44" x2="244" y2="206" stroke="#ffd23f" stroke-dasharray="4 4"/><text x="246" y="222" text-anchor="middle" style="font-size:24px">🧒</text>
    ${cols.map((c, k) => `<path d="M${282 + k * 4} 226 A${58 - k * 4} ${96 - k * 4} 0 0 1 ${398 - k * 4} 226" fill="none" stroke="${c}" stroke-width="4"/>`).join('')}${wS(340, 196, 'Rainbow 彩虹')}
    <line x1="252" y1="204" x2="336" y2="136" stroke="#fff" stroke-dasharray="2 3"/>${wS(282, 188, '42°')}
    ${[300, 320, 340, 360, 380].map((x, k) => `<line x1="${x}" y1="${70 + (k % 2) * 10}" x2="${x - 6}" y2="${92 + (k % 2) * 10}" stroke="#8fd3ff" stroke-width="2"/>`).join('')}${wS(322, 62, 'Rain in front 前面在下雨')}`;
  b += wHL(0, i, '<rect x="204" y="4" width="192" height="112" rx="12"/>') + wHL(1, i, `<circle cx="${dx - 32}" cy="${dy - 24}" r="28"/>`) + wHL(2, i, `<rect x="4" y="${dy + 20}" width="190" height="116" rx="12"/>`) + wHL(3, i, '<rect x="204" y="4" width="192" height="232" rx="12"/>');
  return wSvg(240, b);
}
function wTwinkle(i) {
  let b = `<circle cx="30" cy="70" r="20" fill="#ffd23f"/><circle cx="30" cy="70" r="28" fill="#ffd23f" opacity=".25"/>${wS(58, 112, 'Star 恆星')}${wS(58, 126, 'Hot gas ball 熱氣體球')}
    <line x1="58" y1="70" x2="210" y2="70" stroke="#fff6c8" stroke-width="3" marker-end="url(#ww)"/>${wS(128, 40, 'Light travels for years')}${wS(128, 54, '光要跑很多年')}${wS(128, 90, 'Space: no air')}${wS(128, 104, '太空沒有空氣')}
    <rect x="200" y="0" width="200" height="240" fill="#13235e"/><rect x="0" y="220" width="400" height="20" fill="#3f9b4a" opacity=".8"/><rect x="210" y="96" width="190" height="116" fill="#4da3ff" opacity=".22"/>${wS(370, 112, 'Air 空氣', 'fill:#8fd3ff')}
    ${[120, 146, 172, 196].map(y => `<path d="M212 ${y} q16 -8 32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke="#8fd3ff" stroke-width="1.5" opacity=".7"/>`).join('')}
    <line x1="210" y1="70" x2="300" y2="70" stroke="#fff6c8" stroke-width="3"/><path d="M300 70 L304 96 L292 118 L308 142 L294 166 L306 190 L300 212" fill="none" stroke="#fff6c8" stroke-width="3" marker-end="url(#ww)"/>
    <text x="300" y="232" text-anchor="middle" style="font-size:20px">🧒</text>${wS(250, 214, 'Twinkle!', 'fill:#ffd23f')}${wS(250, 232, '一閃一閃', 'fill:#ffd23f')}
    <line x1="300" y1="70" x2="326" y2="70" stroke="#fff6c8" stroke-width="3" marker-end="url(#ww)"/><text x="350" y="78" text-anchor="middle" style="font-size:22px">🧑‍🚀</text>${wS(348, 36, 'No twinkle 不閃', 'fill:#ffd23f')}`;
  b += wHL(0, i, '<circle cx="30" cy="70" r="36"/>') + wHL(1, i, '<rect x="54" y="44" width="160" height="56" rx="10"/>') + wHL(2, i, '<rect x="206" y="94" width="190" height="104" rx="10"/>') + wHL(3, i, '<rect x="300" y="20" width="96" height="60" rx="10"/>');
  return wSvg(240, b);
}
function wGravity(i) {
  const cx = 160, cy = 124, R = 62;
  let b = `<ellipse cx="${cx}" cy="${cy}" rx="200" ry="110" fill="none" stroke="#8fb3ff" stroke-dasharray="4 5" opacity="${i === 4 ? 1 : .35}"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#2d7be0"/><path d="M${cx - 34} ${cy - 30}q20 -12 34 6q-6 24 -28 14zM${cx + 6} ${cy + 14}q22 -4 26 14q-12 14 -26 4z" fill="#5fbf6a"/><circle cx="${cx}" cy="${cy}" r="4" fill="#ffd23f"/>${wS(cx, cy - 8, 'Center 中心')}`;
  [90, 210, 330, 30, 150, 270].forEach((a, k) => { const [x, y] = wP(cx, cy, R + 14, a), [x2, y2] = wP(cx, cy, R - 30, a); b += `<g transform="rotate(${90 - a} ${wF(x)} ${wF(y)})"><text x="${wF(x)}" y="${wF(y + 8)}" text-anchor="middle" style="font-size:20px">🧍</text></g>${i >= 1 && k < 3 ? `<line x1="${wF(wP(cx, cy, R - 4, a)[0])}" y1="${wF(wP(cx, cy, R - 4, a)[1])}" x2="${wF(x2)}" y2="${wF(y2)}" stroke="#ffd23f" stroke-width="2.5" marker-end="url(#wa)"/>` : ''}`; });
  b += `<text x="${cx + 92}" y="${cy - 70}" style="font-size:18px">⚽</text>${i >= 2 ? `<line x1="${cx + 100}" y1="${cy - 62}" x2="${cx + 66}" y2="${cy - 30}" stroke="#ffd23f" stroke-width="2" stroke-dasharray="3 3" marker-end="url(#wa)"/>` : ''}${wS(cx + 118, cy - 80, 'Falls down 掉下去')}
    <circle cx="${cx + 200}" cy="${cy}" r="12" fill="#c9cbd6"/>${wS(cx + 200, cy + 30, 'Moon 月亮')}<line x1="${cx + 186}" y1="${cy}" x2="${cx + 120}" y2="${cy}" stroke="#ffd23f" stroke-width="2.5" marker-end="url(#wa)"/>${wS(cx + 152, cy - 8, 'Pull 拉')}
    <line x1="${cx + 200}" y1="${cy - 14}" x2="${cx + 200}" y2="${cy - 56}" stroke="#8fd3ff" stroke-width="2.5" marker-end="url(#wb)"/>${wS(cx + 196, cy - 64, 'Moves 往前跑')}${wS(110, 16, 'Feet point to the center 腳都朝中心')}`;
  b += wHL(0, i, `<circle cx="${cx}" cy="${cy}" r="${R + 32}"/>`) + wHL(1, i, `<circle cx="${cx}" cy="${cy}" r="${R + 6}"/>`) + wHL(2, i, `<rect x="${cx + 76}" y="${cy - 98}" width="100" height="74" rx="10"/>`) + wHL(3, i, `<circle cx="${cx}" cy="${cy}" r="${R + 32}"/>`) + wHL(4, i, `<rect x="${cx + 108}" y="${cy - 84}" width="132" height="124" rx="12"/>`);
  return wSvg(240, b);
}
function wThunder(i) {
  let b = `<g fill="#5a6488"><ellipse cx="80" cy="40" rx="66" ry="26"/><ellipse cx="120" cy="30" rx="40" ry="22"/><ellipse cx="44" cy="46" rx="36" ry="18"/></g>${wS(84, 18, 'Storm cloud 雷雨雲')}
    ${[50, 80, 110].map(x => wS(x, 34, '+', 'fill:#ffd23f;font-size:14px')).join('')}${[40, 70, 100, 128].map(x => wS(x, 62, '−', 'fill:#8fd3ff;font-size:14px')).join('')}
    <path d="M86 66 L70 112 L90 112 L72 168" fill="none" stroke="#fff6a0" stroke-width="4"/>${wS(240, 34, 'Lightning 閃電')}${wS(240, 48, 'A giant spark 超大電火花')}
    <rect x="0" y="168" width="400" height="72" fill="#25402c"/><text x="350" y="166" text-anchor="middle" style="font-size:34px">🏠</text><text x="320" y="164" text-anchor="middle" style="font-size:18px">🧒</text>`;
  if (i >= 1) b += [16, 30, 44].map(r => `<path d="M${72 + r * .7} ${140 - r * .7} A${r} ${r} 0 0 1 ${72 + r * .7} ${140 + r * .7}" fill="none" stroke="#ff8a5c" stroke-width="2"/>`).join('') + wS(214, 98, 'BOOM! Hot air shakes 空氣震動', 'fill:#ff8a5c');
  b += `<line x1="96" y1="132" x2="300" y2="132" stroke="#fff6a0" stroke-width="3" marker-end="url(#wa)"/>${wS(200, 126, 'Light: super fast 光超快 ⚡')}
    <line x1="96" y1="156" x2="${i >= 3 ? 300 : 180}" y2="156" stroke="#ff8a5c" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#wr)"/>${wS(210, 148, 'Sound: slow 聲音慢 🐢', 'fill:#ff8a5c')}
    <line x1="72" y1="196" x2="320" y2="196" stroke="#fff" stroke-width="2"/>${[0, 1, 2, 3].map(k => `<line x1="${72 + k * 82.7}" y1="190" x2="${72 + k * 82.7}" y2="202" stroke="#fff" stroke-width="2"/>${wS(72 + k * 82.7, 216, k + ' km')}${k ? wS(72 + k * 82.7, 232, (k * 3) + ' 秒 sec', 'fill:#ffd23f') : ''}`).join('')}`;
  b += wHL(0, i, '<rect x="4" y="4" width="316" height="68" rx="12"/>') + wHL(1, i, '<rect x="90" y="82" width="250" height="24" rx="10"/>') + wHL(2, i, '<rect x="92" y="114" width="216" height="48" rx="10"/>') + wHL(3, i, '<rect x="292" y="120" width="104" height="54" rx="10"/>') + wHL(4, i, '<rect x="60" y="184" width="270" height="54" rx="10"/>') + wHL(5, i, '<rect x="300" y="126" width="96" height="48" rx="10"/>');
  return wSvg(240, b);
}
function wDino(i) {
  const dark = i >= 2 && i <= 3, dead = i >= 3;
  let b = `<rect x="0" y="0" width="400" height="168" fill="${dark ? '#2a2a33' : '#3d79c8'}"/><circle cx="40" cy="34" r="18" fill="#ffd23f" opacity="${dark ? .25 : 1}"/>${wS(dark ? 66 : 40, 64, dark ? 'Sun blocked 陽光被擋住' : 'Sun 太陽')}
    <rect x="0" y="168" width="400" height="72" fill="${dead ? '#6b5a3a' : '#3f8a3a'}"/>${[60, 150, 250].map(x => `<text x="${x}" y="178" text-anchor="middle" style="font-size:24px">${dead ? '🥀' : '🌴'}</text>`).join('')}
    <text x="110" y="208" text-anchor="middle" style="font-size:30px">🦕</text><text x="200" y="210" text-anchor="middle" style="font-size:26px">🦖</text>`;
  if (i >= 1) b += `<circle cx="340" cy="34" r="12" fill="#a06a3a"/><path d="M350 24 L398 -6" stroke="#ff8a5c" stroke-width="10" stroke-linecap="round" opacity=".6"/>${wS(342, 64, 'Space rock 太空岩石')}<line x1="330" y1="46" x2="300" y2="150" stroke="#ff8a5c" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#wr)"/><text x="300" y="176" text-anchor="middle" style="font-size:22px">💥</text>${wS(300, 230, '66 million years ago 6600 萬年前')}`;
  if (dark) b += `<g fill="#6b6b6b" opacity=".75"><ellipse cx="120" cy="96" rx="120" ry="26"/><ellipse cx="260" cy="80" rx="140" ry="30"/></g>${wS(200, 92, 'Dust everywhere 到處都是灰塵')}<text x="370" y="120" text-anchor="middle" style="font-size:26px">🥶</text>${wS(370, 142, 'Cold 好冷')}`;
  if (i === 4) b += `<text x="300" y="210" text-anchor="middle" style="font-size:22px">🦖</text><line x1="316" y1="204" x2="350" y2="160" stroke="#ffd23f" stroke-width="2.5" marker-end="url(#wa)"/><text x="364" y="150" text-anchor="middle" style="font-size:28px">🐦</text>${wS(300, 120, 'Small dinos → birds 小恐龍 → 鳥', 'fill:#ffd23f')}`;
  b += wHL(0, i, '<rect x="70" y="176" width="170" height="44" rx="10"/>') + wHL(1, i, '<rect x="270" y="10" width="126" height="176" rx="12"/>') + wHL(2, i, '<rect x="6" y="56" width="388" height="70" rx="12"/>') + wHL(3, i, '<rect x="30" y="152" width="250" height="70" rx="12"/>') + wHL(4, i, '<rect x="264" y="104" width="134" height="114" rx="12"/>');
  const st = [['Dinosaurs live', '恐龍時代'], ['Rock hits', '岩石撞地球'], ['Dark and cold', '又暗又冷'], ['No food', '沒有食物'], ['Birds today', '現在的鳥']];
  return wSvg(240, b) + `<div class="wtl">${st.map((s, k) => `<span class="${k === i ? 'on' : k < i ? 'done' : ''}">${s[0]}<small>${s[1]}</small></span>`).join('')}</div>`;
}
function wGalaxy(i) {
  if (i === 1) return `<div class="wgal">${galaxySvg(false)}<svg viewBox="0 0 300 200" class="wsvg wover" aria-hidden="true">${WDEF}<g fill="#ff8ab4" opacity=".35"><ellipse cx="96" cy="70" rx="18" ry="8"/><ellipse cx="210" cy="134" rx="20" ry="9"/><ellipse cx="236" cy="72" rx="12" ry="6"/></g>
    <line x1="60" y1="24" x2="92" y2="64" stroke="#fff" marker-end="url(#ww)"/>${wS(74, 18, 'Gas & dust 氣體和灰塵')}<line x1="240" y1="24" x2="212" y2="60" stroke="#fff" marker-end="url(#ww)"/>${wS(250, 18, 'Stars 星星')}<line x1="150" y1="186" x2="150" y2="112" stroke="#fff" marker-end="url(#ww)"/>${wS(150, 198, 'Center 中心（很亮）')}<line x1="34" y1="150" x2="62" y2="128" stroke="#fff" marker-end="url(#ww)"/>${wS(34, 164, 'Arm 旋臂')}</svg></div>`;
  if (i === 3) return `<div class="wgal">${galaxySvg(false)}<svg viewBox="0 0 300 200" class="wsvg wover" aria-hidden="true"><rect x="66" y="6" width="168" height="40" rx="10" fill="#0b1440" opacity=".85"/>${wT(150, 24, '100,000,000,000+ stars')}${wS(150, 40, '超過一千億顆星星')}<rect x="20" y="160" width="260" height="34" rx="10" fill="#0b1440" opacity=".85"/>${wS(150, 174, 'Count 1 star a second: 3,000+ years!')}${wS(150, 188, '一秒數一顆，要數三千多年！')}</svg></div>`;
  if (i === 5) { let s = ''; for (let k = 0; k < 160; k++) { const x = 20 + (k * 53.7) % 360, w = 1 - Math.abs(x - 200) / 200; s += `<circle cx="${wF(x)}" cy="${wF(90 + Math.sin(k * 2.3) * 12 * w)}" r="${(.8 + (k % 3) * .4).toFixed(1)}" fill="#e8ecff" opacity=".8"/>`; }
    return wSvg(200, `<ellipse cx="200" cy="90" rx="180" ry="16" fill="#8fa8ff" opacity=".18"/>${s}<ellipse cx="200" cy="90" rx="36" ry="24" fill="#ffe9a8" opacity=".7"/>${wS(200, 60, 'Side view 從側面看')}<circle cx="268" cy="92" r="4" fill="#ffd23f"/><line x1="268" y1="86" x2="268" y2="40" stroke="#ffd23f" stroke-width="1.5"/>${wS(268, 34, 'Sun is here 太陽在這裡', 'fill:#ffd23f')}
      <line x1="20" y1="140" x2="380" y2="140" stroke="#fff" stroke-width="2" marker-end="url(#ww)" marker-start="url(#ww)"/>${wT(200, 162, '100,000 light-years')}${wS(200, 180, '光要跑大約 10 萬年')}<text x="34" y="132" style="font-size:16px">💡</text>${wS(200, 196, 'Light goes 300,000 km a second 光一秒跑 30 萬公里')}`); }
  if (i === 8) { const gal = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse rx="30" ry="12" fill="#c8d3ff" opacity=".35"/><ellipse rx="18" ry="7" fill="#e8ecff" opacity=".55"/><ellipse rx="6" ry="4" fill="#fff6d8"/></g>`;
    return wSvg(220, `${gal(70, 110, 1.3, -10)}${wS(70, 150, 'Milky Way 銀河系（我們）')}${gal(320, 90, 1.7, 30)}${wS(320, 140, 'Andromeda 仙女座星系')}${gal(250, 40, .7, 60)}${wS(250, 22, 'Triangulum 三角座星系')}<ellipse cx="110" cy="172" rx="9" ry="5" fill="#c8d3ff" opacity=".5"/><ellipse cx="126" cy="186" rx="6" ry="3" fill="#c8d3ff" opacity=".5"/>${wS(150, 206, 'Magellanic Clouds 麥哲倫雲（小星系）')}
      <line x1="104" y1="110" x2="270" y2="96" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#wa)" marker-start="url(#wa)"/>${wS(186, 90, '2.5 million light-years', 'fill:#ffd23f')}${wS(186, 118, '光要跑 250 萬年', 'fill:#ffd23f')}${wS(84, 22, 'Our neighbors 我們的鄰居')}`); }
  return null;
}
const WFULL = { day: wDay, seasons: wSeasons, water: wWater, people: wPeople, sky: wSky, rainbow: wRainbow, twinkle: wTwinkle, gravity: wGravity, thunder: wThunder, dino: wDino, galaxy: wGalaxy };
const whyFull = (t, i) => WFULL[t] ? WFULL[t](i) : null;
const WHYG = {
 "moon": [
  ["Look at the picture. The Sun is on the left. Its light shines on the Moon from one side.", "看圖：太陽在左邊，光從一邊照到月亮。"],
  ["The dotted circle shows the Moon's path around the Earth. Tap Next to move the Moon a few days.", "虛線圓圈是月亮繞地球走的路。按「過幾天」讓月亮往前走。"],
  ["The box on the right shows what the kid on Earth sees. Watch the shape change as the Moon moves.", "右邊的框框是地球上的小朋友看到的月亮，月亮走到不同位置，形狀就不一樣。"]
 ],
 "eclipse": [
  ["At the top, see the Sun, the Moon and the Earth. The sky below shows what we see from the Earth.", "上面是太陽、月亮和地球；下面是從地球看到的天空。"],
  ["Slide the bar to move the Moon. Watch it get closer to the line between the Sun and the Earth.", "拉一拉下面的拉桿，讓月亮移動，看它慢慢跑到太陽和地球中間。"],
  ["Now the Moon is right in the middle. In the sky picture, the dark Moon covers the bright Sun.", "現在月亮在正中間，天空圖裡，黑黑的月亮把亮亮的太陽蓋住了。"],
  ["Remember: only look with eclipse glasses. Never look at the Sun with your eyes.", "記住：要戴日食眼鏡才能看，千萬不要直接看太陽。"]
 ],
 "water": [
  ["In the picture, the young Earth is red hot, and there is very little water.", "看圖：剛形成的地球紅紅燙燙的，水還很少。"],
  ["See the water hiding in the rocks, and the icy comet flying in from space.", "看看藏在岩石裡的水，還有從太空飛來的冰彗星。"],
  ["The volcano lets out steam. The arrow shows the steam going up to make a cloud.", "火山噴出水蒸氣，箭頭表示水蒸氣往上飄，變成雲。"],
  ["Rain falls from the cloud. Little by little, the low land fills up and becomes the ocean.", "雲下起雨，低低的地方慢慢裝滿水，變成海洋。"],
  ["Follow the arrows in a circle: the Sun warms the sea, water goes up, makes a cloud, rains, and flows back in a river.", "跟著箭頭繞一圈：太陽曬熱海水，水往上跑變成雲，下雨，再從河流流回大海。"]
 ],
 "people": [
  ["The long arrow is time. It starts on the left, in the ocean.", "長長的箭頭代表時間，從左邊的海洋開始。"],
  ["Follow the arrow. Tiny living things slowly change into jellyfish and fish.", "跟著箭頭走，小小的生物慢慢變成水母和魚。"],
  ["Further along the arrow, animals climb onto land, and later come the dinosaurs.", "再往後，動物爬上陸地，後來出現恐龍。"],
  ["Near the end of the arrow, apes and early people share the same family.", "快到箭頭尾巴，猿猴和早期人類來自同一個大家族。"],
  ["Early people make stone tools and use fire.", "早期的人類做石頭工具，也會用火。"],
  ["Look at the bar at the bottom. If Earth's story were one day, people only came in the last few seconds!", "看下面那一條：如果地球的歷史是一天，人類在最後幾秒才出現！"]
 ],
 "day": [
  ["Look at the picture. We are looking down at the North Pole. The arrow shows which way the Earth spins.", "看圖：我們從北極上面往下看，箭頭表示地球轉的方向。"],
  ["The clock box on the right shows one turn takes 24 hours. Tap Earlier or Later to turn the Earth.", "右邊的時鐘表示轉一圈要 24 小時。按「早一點」「晚一點」讓地球轉。"],
  ["The bright half faces the Sun. That half has day. The dark half has night.", "亮的那一半面向太陽，是白天；暗的那一半是晚上。"],
  ["The red dot is Taiwan. The other dot is on the far side of the world, where it is night.", "紅點是台灣，另一個點在地球另一邊，那裡是晚上。"]
 ],
 "seasons": [
  ["Look at the picture. The Sun is in the middle. The arrow shows the Earth going around it. The red dot is Taiwan.", "看圖：太陽在中間，箭頭表示地球繞著太陽走，紅點是台灣。"],
  ["See the white line through each Earth. It always leans the same way, 23.5 degrees.", "每個地球上的白線，都往同一邊斜 23.5 度。"],
  ["In June, Taiwan leans toward the Sun. The little picture shows the noon Sun is high in the sky.", "6 月，台灣歪向太陽，右下的小圖表示中午太陽很高。"],
  ["In December, Taiwan leans away. The noon Sun is low, and days are short.", "12 月，台灣背著太陽歪，中午太陽很低，白天比較短。"],
  ["In March and September, the Earth is in between. Tap the season buttons to compare.", "3 月和 9 月在中間，按下面的季節按鈕比比看。"]
 ],
 "sky": [
  ["Look at the picture. White light from the Sun has all the colors inside.", "看圖：太陽的白光，裡面有所有的顏色。"],
  ["The blue ring around the Earth is air. The small box shows air bouncing blue light all around.", "地球外面藍藍的一圈是空氣，小框框表示空氣把藍光彈到四面八方。"],
  ["At noon, light takes a short way through the air. Blue light fills the sky.", "中午時，光穿過的空氣很短，天空滿滿都是藍光。"],
  ["At sunset, light takes a long way. The blue bounces away, and red and orange go on to our eyes.", "黃昏時，光要走很長的路，藍光被彈走了，紅光和橘光跑進我們的眼睛。"]
 ],
 "rainbow": [
  ["On the right, the Sun is behind the kid, and rain is falling in front.", "右邊：太陽在小朋友後面，前面在下雨。"],
  ["On the left is one raindrop, made big. The arrow shows sunlight going in and bending.", "左邊是一顆放大的雨滴，箭頭表示陽光跑進去、轉了彎。"],
  ["The light bounces inside the drop and comes out as seven colors.", "光在雨滴裡反射，跑出來就分成七種顏色。"],
  ["Stand with the Sun behind you and look at the rain. The rainbow is about 42 degrees up.", "背對太陽、看著下雨的地方，彩虹大約在 42 度高。"]
 ],
 "twinkle": [
  ["On the left is a star, a giant ball of hot gas.", "左邊是一顆恆星，是超大的熱氣體球。"],
  ["The arrow shows its light flying through space for many years. Space has no air.", "箭頭表示星光在太空跑好多年，太空沒有空氣。"],
  ["Near the Earth, the light goes through moving air. The wiggly line shows it bending.", "快到地球時，光穿過一直在動的空氣，彎彎的線表示光被弄歪了。"],
  ["So from the ground, stars twinkle. The astronaut in space sees no twinkle.", "所以從地上看，星星一閃一閃；太空人在太空看，星星不會閃。"]
 ],
 "gravity": [
  ["Look at the big Earth in the picture. Something this big pulls very hard.", "看圖裡大大的地球，這麼大的東西，拉力很強。"],
  ["Everything is pulled toward the center of the Earth.", "所有東西都被拉向地球的中心。"],
  ["The ball falls down, following the arrow.", "球順著箭頭，掉下去。"],
  ["Look at the people all around the Earth. Their feet all point to the center.", "看看地球四周的人，腳都朝著中心。"],
  ["The Moon wants to move forward, but the pull bends its path into a circle.", "月亮想往前跑，地球的拉力把它的路拉彎，變成一個圓圈。"]
 ],
 "thunder": [
  ["Look at the storm cloud. Plus and minus charges build up inside.", "看雷雨雲，裡面累積了正電和負電。"],
  ["The lightning heats the air. The air shakes and makes a boom.", "閃電把空氣加熱，空氣一震動就轟隆一聲。"],
  ["Look at the two lines. Light is super fast. Sound is slow, like a turtle.", "看這兩行：光超級快，聲音像烏龜一樣慢。"],
  ["So the flash comes first, and the boom comes later.", "所以先看到閃光，晚一點才聽到轟隆聲。"],
  ["Look at the ruler at the bottom. Every three seconds is about one kilometer.", "看下面的尺：每 3 秒大約 1 公里。"],
  ["Stay inside during a storm, and stay safe.", "打雷時待在室內，才安全。"]
 ],
 "dino": [
  ["Look at the timeline. Dinosaurs lived a long, long time ago.", "看時間線，恐龍生活在很久很久以前。"],
  ["The arrow shows a giant space rock falling toward the Earth.", "箭頭表示一顆巨大的太空岩石往地球掉下來。"],
  ["Dust covers the sky and blocks the Sun. It gets cold.", "灰塵蓋住天空、擋住太陽，地球變冷了。"],
  ["With no sunlight, plants die, and the big dinosaurs go hungry.", "沒有陽光，植物死了，大恐龍沒有東西吃。"],
  ["Follow the arrow: small dinosaurs changed into birds.", "跟著箭頭：小恐龍慢慢變成了鳥。"]
 ],
 "galaxy": [
  ["Our galaxy is a giant spiral of stars.", "我們的銀河系是一個超大的螺旋星星群。"],
  ["Look at the picture: the stars, the gas and dust, the bright center and the arms.", "看圖：有星星、氣體和灰塵、很亮的中心，還有旋臂。"],
  ["The arms curl around the center, like a pinwheel.", "旋臂繞著中心捲起來，像風車一樣。"],
  ["If you counted one star every second, it would take more than three thousand years!", "如果一秒數一顆，要數三千多年！"],
  ["Our Sun is a tiny dot on one of the arms.", "我們的太陽，是其中一條旋臂上的小小一點。"],
  ["This is the side view. It is flat like a plate. The yellow mark shows where our Sun is.", "這是從側面看，扁扁的像盤子，黃色的記號是太陽的位置。"],
  ["On a dark night, we see it from inside, as a band of stars across the sky.", "在很暗的晚上，我們從裡面看，就是天上一條星星的帶子。"],
  ["Vega, the Weaver Girl, and Altair, the Cowherd, shine on two sides of the river of stars.", "織女星和牛郎星，在星星河的兩邊發亮。"],
  ["Far, far away is the Andromeda Galaxy, our big neighbor.", "很遠很遠的地方，是我們的大鄰居：仙女座星系。"]
 ]
}; // 每一頁的看圖旁白 [英文, 中文]
const whyNar = (t, i) => { const sl = WHYS[t][i], g = (WHYG[t] || [])[i]; return [g ? sl[0] + ' ' + g[0] : sl[0], g ? 'whyn_' + t + '_' + i : 'why_' + t + '_' + i, g]; };
function whyHtml(fixed) {
  if (!whyTopic) return `<p class="lead">Pick a question. Let's find out why!<span class="zb">選一個問題，一起找答案！</span></p><div class="wmenu">${WHY.map(w => `<button data-why="${w[0]}"><b>${w[1]}</b><span>${esc(w[2])}</span><small class="zb">${w[3]}</small></button>`).join('')}</div>`;
  const W = WHY.find(w => w[0] === whyTopic) || ['galaxy', '🌌', 'Our galaxy, the Milky Way', '我們的銀河系'], L = WHYS[whyTopic], sl = L[whyI];
  const nar = whyNar(whyTopic, whyI), scene = sl[2] === 'm' ? moonScene() : sl[2] === 'e' ? eclScene() : whyFull(whyTopic, whyI) || whySceneX(sl[2]) || `<div class="wemo">${sl[2]}</div>`;
  return `<div class="row" style="margin-bottom:6px">${fixed ? '' : '<button class="btn ghost small" data-why="">⬅️ Questions <span class="zh">回問題</span></button>'}<strong>${W[1]} ${esc(W[2])} <span class="zh">${W[3]}</span></strong></div>
    <div class="asky wbox">${scene}</div>
    <div class="wtext"><button class="btn ghost small" data-asay="${nar[1]}" data-en="${esc(nar[0])}" aria-label="Listen again">🔊</button><div><b>${esc(sl[0])}</b><span class="zb">${sl[1]}</span>${nar[2] ? `<p class="wguide">🎙️ ${esc(nar[2][0])}<span class="zb">${nar[2][1]}</span></p>` : ''}</div></div>
    <div class="row wnav"><button class="btn ghost" data-wnav="-1" ${whyI ? '' : 'disabled'}>◀ Back <span class="zh">上一步</span></button><span class="wdots">${L.map((x, i) => `<i class="${i === whyI ? 'on' : ''}"></i>`).join('')}</span>${whyI < L.length - 1 ? `<button class="btn" data-wnav="1">Next ▶ <span class="zh">下一步</span></button>` : fixed ? `<button class="btn" data-wnav="-99">🔁 Again <span class="zh">再看一次</span></button>` : `<button class="btn" data-why="">✅ Done <span class="zh">學會了</span></button>`}</div>`;
}
function whyClick(b) {
  if (b.dataset.why != null) { S.tap(); whyTopic = b.dataset.why || null; whyI = 0; moonStep = 0; eclT = 0; dayH = 12; wSea = 1; openAstro(true); if (whyTopic) setTimeout(() => { const n = whyNar(whyTopic, 0); speak(n[0], n[1]); }, 200); return true; }
  if (b.dataset.wnav) { S.tap(); const L = WHYS[whyTopic]; whyI = Math.max(0, Math.min(L.length - 1, whyI + +b.dataset.wnav)); if (whyTopic === 'eclipse') eclT = whyI === 2 ? 50 : whyI === 1 ? 35 : 0; if (whyTopic === 'seasons') wSea = whyI === 3 ? 3 : whyI === 4 ? 0 : 1; if (whyTopic === 'day') dayH = 12; openAstro(true); const n = whyNar(whyTopic, whyI); speak(n[0], n[1]); return true; }
  if (b.dataset.dh) { S.tap(); dayH = (dayH + +b.dataset.dh + 24) % 24; openAstro(true); return true; }
  if (b.dataset.wsea) { S.tap(); wSea = +b.dataset.wsea; openAstro(true); const q = WSEA[wSea]; speak(q[0], 'wsea_' + wSea); return true; }
  if (b.dataset.mstep) { S.tap(); moonStep = (moonStep + +b.dataset.mstep + 8) % 8; openAstro(true); const p = MPH[moonStep]; speak(p[1], p[0]); return true; }
  return false;
}
function whyAfter() { const r = $('eclR'); if (r) r.oninput = e => { eclT = +e.target.value; const box = document.querySelector('.wbox'); if (box) { box.innerHTML = eclScene(); whyAfter(); const r2 = $('eclR'); if (r2) r2.focus(); if (Math.abs(30 + eclT * 1.4 - 100) < 4) speak('Total solar eclipse!', 'why_ecl_full'); } }; }
