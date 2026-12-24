/* 【builder/builder.js】物品建造所：畫面、動畫、點擊；各地方掛上對話 */
const mkDone = () => get('kg_make', { done: {} });
function mkLeaf(x, y, ang, len, w, col) { return `<ellipse cx="${x + len / 2}" cy="${y}" rx="${len / 2}" ry="${w}" fill="${col}" transform="rotate(${ang} ${x} ${y})"/>`; }
function mkBlade(x, h, bend, col, sw) { return `<path d="M${x} 120 Q${x + bend * .3} ${120 - h * .6} ${x + bend} ${120 - h}" stroke="${col}" stroke-width="${sw || 3}" fill="none" stroke-linecap="round"/>`; }
function mkEmo(list) { return list.map((e, i) => `<text x="${150 + (i - (list.length - 1) / 2) * 62}" y="${i % 2 ? 110 : 100}" font-size="54" text-anchor="middle">${e}</text>`).join(''); }
function cropSvg(id, s) {
  const G = '#3fa34d', g2 = '#2e7d32'; let p = '', under = '';
  const sun = s === 0 ? '' : '<circle cx="262" cy="30" r="16" fill="#ffd54f"/>';
  const hole = (x, col, rx, ry) => `<ellipse cx="${x}" cy="132" rx="14" ry="6" fill="#6d4426"/><ellipse cx="${x}" cy="131" rx="${rx || 5}" ry="${ry || 3}" fill="${col}"/>`;
  const sprout = (x, h, round) => mkBlade(x, h, 0, G, 3) + (round ? `<ellipse cx="${x - 9}" cy="${120 - h}" rx="9" ry="6" fill="${G}"/><ellipse cx="${x + 9}" cy="${120 - h}" rx="9" ry="6" fill="${G}"/>` : mkLeaf(x, 120 - h, -150, 14, 4, G) + mkLeaf(x, 120 - h, -30, 14, 4, G)) + `<path d="M${x} 120 l-4 10 M${x} 120 l3 12 M${x} 120 l0 9" stroke="#e8d7b0" stroke-width="1.5"/>`;
  const last = { rice: 6, tomato: 6, strawberry: 5, corn: 6, watermelon: 6, carrot: 5 }[id];
  if (s === last) { const H = { rice: ['🌾', '🍚', '🌾'], tomato: ['🍅', '🧺', '🍅'], strawberry: ['🍓', '🧺', '🍓'], corn: ['🌽', '🧺', '🌽'], watermelon: ['🍉', '🍉', '🍉'], carrot: ['🥕', '🐰', '🥕'] }[id]; p = mkEmo(H); }
  else if (id === 'rice') {
    if (s === 0) p = `<ellipse cx="150" cy="104" rx="56" ry="16" fill="#90caf9"/><path d="M94 104 Q150 150 206 104" fill="#8d6e63"/>${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${122 + i * 11}" cy="${104 + (i % 2) * 3}" rx="4" ry="2" fill="#e6c36a"/>`).join('')}`;
    else if (s === 1) p = `<rect x="88" y="104" width="124" height="16" rx="3" fill="#6d4c41"/>${Array.from({ length: 16 }, (_, i) => mkBlade(94 + i * 7.5, 30 + (i % 3) * 4, (i % 2 ? 3 : -3), G, 2).replace(/120/g, '104')).join('')}`;
    else { const h = [0, 0, 34, 74, 78, 80][s], col = s === 5 ? '#b8b04a' : G;
      p = [70, 150, 230].map(x => [-12, -6, 0, 6, 12].map(b => mkBlade(x + b / 3, h - Math.abs(b), b * 1.6, col, 2.5)).join('') + (s >= 3 ? [-8, 2, 10].map(b => { const tx = x + b, ty = 120 - h + 6, dr = s === 3 ? -14 : s === 4 ? 2 : 16, gc = s === 5 ? '#e2b33c' : s === 4 ? '#9ccc65' : '#c5e1a5';
        return `<path d="M${tx} ${ty} Q${tx + 10} ${ty - 12} ${tx + 16} ${ty + dr}" stroke="${gc}" stroke-width="2" fill="none"/>` + [0, 1, 2, 3].map(k => `<ellipse cx="${tx + 4 + k * 3.5}" cy="${ty - 6 + k * (dr + 8) / 4}" rx="2.6" ry="1.6" fill="${s === 3 ? '#fff' : gc}"/>`).join(''); }).join('') : '')).join('');
      under = `<rect x="0" y="112" width="300" height="12" fill="#81d4fa" opacity=".75"/>`; }
  } else if (id === 'tomato') {
    if (s === 0) p = hole(150, '#f3e1b5');
    else if (s === 1) p = sprout(150, 22, false);
    else { const pts = [[150, 92, -1], [154, 70, 1], [150, 50, -1]];
      p = `<rect x="170" y="26" width="5" height="100" rx="2" fill="#8d6e63"/><path d="M150 120 Q146 90 152 70 Q156 50 150 34" stroke="${g2}" stroke-width="4" fill="none"/>`
        + pts.map(([x, y, d]) => mkLeaf(x, y, d > 0 ? -20 : -160, 30, 7, G) + mkLeaf(x, y + 4, d > 0 ? 20 : 200, 20, 6, G)).join('') + `<path d="M151 80 l20 0 M152 56 l19 0" stroke="#fff" stroke-width="2"/>`
        + [[128, 98], [168, 78], [132, 60]].map(([x, y]) => s === 3 ? `<text x="${x}" y="${y}" font-size="16" text-anchor="middle" fill="#fdd835">✿</text>` : s >= 4 ? `<circle cx="${x}" cy="${y}" r="${s === 4 ? 8 : 12}" fill="${s === 4 ? '#9ccc65' : '#e53935'}"/><path d="M${x - 5} ${y - (s === 4 ? 8 : 12)} l5 3 l5 -3" stroke="${g2}" stroke-width="2" fill="none"/>` : '').join(''); }
  } else if (id === 'strawberry') {
    const big = [16, 22, 26, 28, 28][s] || 28;
    p = `<path d="M70 121 h160" stroke="#e7c65b" stroke-width="5" stroke-dasharray="6 4"/>` + [-60, -30, 0, 30, 60].slice(0, s ? 5 : 3).map(a => { const r = a * Math.PI / 180, x = 150 + Math.sin(r) * big, y = 118 - Math.cos(r) * big;
      return `<path d="M150 118 L${x} ${y}" stroke="${g2}" stroke-width="2"/>` + [-35, 0, 35].map(b => mkLeaf(x, y, a - 90 + b, 13, 5, G)).join(''); }).join('')
      + (s >= 2 ? [[118, 112], [182, 110], [150, 116]].map(([x, y]) => `<path d="M150 112 Q${(x + 150) / 2} ${y - 18} ${x} ${y}" stroke="${g2}" stroke-width="1.5" fill="none"/>` + (s === 2 ? `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#ddd"/><circle cx="${x}" cy="${y}" r="2.4" fill="#fdd835"/>` : `<path d="M${x - (s === 3 ? 4 : 7)} ${y} Q${x} ${y + (s === 3 ? 12 : 20)} ${x + (s === 3 ? 4 : 7)} ${y} Z" fill="${s === 3 ? '#c5e1a5' : '#e53935'}"/>` + (s === 4 ? `<circle cx="${x - 2}" cy="${y + 5}" r=".9" fill="#fff59d"/><circle cx="${x + 2}" cy="${y + 9}" r=".9" fill="#fff59d"/>` : ''))).join('') : '');
  } else if (id === 'corn') {
    if (s === 0) p = hole(150, '#fbc02d', 5, 4);
    else if (s === 1) p = mkBlade(150, 24, 0, G, 4) + mkLeaf(150, 104, -60, 14, 3, G);
    else { const h = s === 2 ? 70 : 108;
      p = `<path d="M150 120 L150 ${120 - h}" stroke="${g2}" stroke-width="6"/>` + [0.2, 0.42, 0.62, 0.8].map((f, i) => { const y = 120 - h * f, d = i % 2 ? 1 : -1; return `<path d="M150 ${y} Q${150 + d * 30} ${y - 26} ${150 + d * 52} ${y + 4}" stroke="${G}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join('')
        + (s >= 3 ? [-14, -6, 0, 6, 14].map(b => `<path d="M150 ${120 - h} q${b} -8 ${b * 1.3} -${12 - Math.abs(b) / 3}" stroke="#c8a24a" stroke-width="2" fill="none"/>`).join('') : '')
        + (s >= 4 ? (s === 4 ? `<ellipse cx="164" cy="64" rx="7" ry="16" fill="#7cb342" transform="rotate(20 164 64)"/><path d="M168 49 q6 -8 3 -14 M170 50 q9 -6 9 -12 M166 49 q2 -9 -2 -13" stroke="#f8bbd0" stroke-width="1.5" fill="none"/>`
          : `<ellipse cx="166" cy="64" rx="10" ry="22" fill="#fdd835" transform="rotate(20 166 64)"/><path d="M158 82 Q150 60 164 42 M176 80 Q182 62 170 42" stroke="#7cb342" stroke-width="5" fill="none"/><path d="M170 43 q6 -9 3 -15 M172 44 q10 -6 10 -13" stroke="#8d6e63" stroke-width="1.6" fill="none"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${163 + k * 1.5}" cy="${52 + k * 6}" r="2" fill="#f9a825"/>`).join('')}`) : ''); }
  } else if (id === 'watermelon') {
    if (s === 0) p = hole(150, '#212121', 4, 2.5);
    else if (s === 1) p = sprout(150, 18, true);
    else { p = `<path d="M150 120 Q120 108 90 116 Q66 122 52 112 M150 120 Q185 106 215 116 Q240 124 258 112" stroke="${g2}" stroke-width="3" fill="none"/>` + [[95, 112], [125, 108], [190, 108], [230, 116], [62, 112]].map(([x, y]) => `<g fill="${G}"><circle cx="${x}" cy="${y - 8}" r="8"/><circle cx="${x - 7}" cy="${y - 3}" r="6"/><circle cx="${x + 7}" cy="${y - 3}" r="6"/></g>`).join('') + `<path d="M252 112 q6 -8 0 -10 q-5 0 -2 5" stroke="${G}" stroke-width="1.5" fill="none"/>`
      + (s === 3 ? [[110, 100], [210, 100]].map(([x, y]) => `<text x="${x}" y="${y}" font-size="16" text-anchor="middle" fill="#fdd835">✿</text>`).join('') : '')
      + (s >= 4 ? (s === 4 ? `<ellipse cx="176" cy="112" rx="14" ry="10" fill="#66bb6a"/><path d="M166 106 q10 6 0 12 M176 102 q8 10 0 20 M186 106 q-10 6 0 12" stroke="#1b5e20" stroke-width="2" fill="none"/>`
        : `<path d="M120 124 h110" stroke="#e7c65b" stroke-width="6"/><ellipse cx="176" cy="96" rx="50" ry="30" fill="#43a047"/>${[-30, -12, 6, 24].map(d => `<path d="M${176 + d} 68 q${d > 0 ? 12 : -12} 28 0 56" stroke="#1b5e20" stroke-width="5" fill="none"/>`).join('')}<ellipse cx="160" cy="82" rx="14" ry="6" fill="#fff" opacity=".25"/>`) : ''); }
  } else if (id === 'carrot') {
    p = [90, 150, 210].map(x => {
      if (s === 0) return `<circle cx="${x}" cy="121" r="2" fill="#5d4037"/><circle cx="${x + 12}" cy="121" r="2" fill="#5d4037"/>`;
      if (s === 1) return mkBlade(x - 2, 16, -4, G, 2) + mkBlade(x + 2, 16, 4, G, 2);
      const L = [0, 0, 34, 46, 52][s], R = [0, 0, 16, 40, 58][s], W = [0, 0, 3, 8, 13][s];
      return [-24, -10, 4, 18].map(b => `<path d="M${x} 120 L${x + b} ${120 - L + Math.abs(b) / 2}" stroke="${G}" stroke-width="2"/>` + [0.4, 0.65, 0.9].map(f => `<circle cx="${x + b * f}" cy="${120 - (L - Math.abs(b) / 2) * f}" r="${3 + (s > 2)}" fill="${G}"/>`).join('')).join('')
        + `<path d="M${x - W} 121 Q${x} ${121 + R * 1.15} ${x + W} 121 Z" fill="#fb8c00"/><path d="M${x - W / 2} ${126} h${W / 1.5} M${x - W / 3} ${121 + R / 2} h${W / 2}" stroke="#e65100" stroke-width="1"/>`; }).join('');
  }
  return `<svg viewBox="0 0 300 200" class="mksvg" role="img" aria-label="${esc(mkOf(id).en)}"><rect width="300" height="120" fill="#e3f4ff"/>${sun}<rect y="120" width="300" height="80" fill="#a1704a"/><path d="M0 150 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0" stroke="#8a5d3b" stroke-width="2" fill="none"/>${under}<g class="mkgrow"><g transform="${s === last ? '' : `translate(150 120) scale(${{ rice: 1.3, tomato: 1.15, strawberry: 2.2, corn: 1, watermelon: 1.2, carrot: 1.25 }[id]}) translate(-150 -120)`}">${p}</g></g></svg>`;
}
function mkScene(m, i) {
  const s = m.st[i]; if (m.crop) return cropSvg(m.id, i); { const p = mkPic(m, i); if (p) return p; }
  const [es, an] = s[7].split('|'); return `<div class="mkitem">${es.split(' ').map((e, k) => `<span class="a-${an}" style="animation-delay:${k * .15}s">${mkIc(e)}</span>`).join('')}</div>`;
}
function mkHtml() {
  let h = placeHead('🏗️', '物品建造所', "How it's made", 'mk_place');
  if (!mkSel) {
    const D = mkDone().done;
    h += `<p class="lead">How are things made? Watch fruit and vegetables grow from tiny seeds, and see how bread, chocolate, milk, jeans, cars, fridges, phones, computer chips, AI servers and more are made. Tap the big button to do each step!<span class="zb">東西是怎麼做出來的？看蔬菜水果從小種子長大、廚房的食材從哪裡來，也看麵包、巧克力、牛奶、牛仔褲、汽車、冰箱、手機、晶片、AI 伺服器……怎麼做出來。按大按鈕，自己完成每一步！第一次做完一樣東西拿 10 金幣。</span></p>
      <div class="mkcats">${MK_CAT.map(c => `<button data-mkcat="${c[0]}" class="${mkCat === c[0] ? 'on' : ''}">${c[1]} ${c[2]}<small class="zb">${c[3]}</small></button>`).join('')}</div>
      <div class="mkgrid">${MK.filter(m => m.cat === mkCat).map(m => `<button data-mk="${m.id}"><b>${mkIc(m.e)}</b><span>${esc(m.en)}</span><small class="zb">${m.zh}</small>${D[m.id] ? '<i>✅</i>' : ''}<em>${m.st.length} steps</em></button>`).join('')}</div>
      <p class="zb tknote">更多東西陸續加進來喔！</p>`;
    return h;
  }
  const m = mkOf(mkSel), s = m.st[mkStep], end = mkStep === m.st.length - 1;
  h += `<div class="row" style="margin-bottom:8px"><button class="btn ghost small" data-mkback="1">⬅️ All things <span class="zh">回清單</span></button></div>
    <div class="mkbox"><h3>${mkIc(m.e)} ${esc(m.en)} <span class="zh">${m.zh}</span> <button class="mksay" data-mkname="1" aria-label="Listen">🔊</button></h3>
    <div class="mkdots">${m.st.map((x, i) => `<button data-mkdot="${i}" class="${i === mkStep ? 'on' : i <= mkMax ? 'ok' : ''}" aria-label="Step ${i + 1}">${i + 1}</button>`).join('')}<button data-mkauto="1" class="mkauto ${mkAuto ? 'on' : ''}" aria-label="${mkAuto ? 'Pause' : 'Play'}" title="${mkAuto ? 'Auto play is on. Tap to pause. 自動播放中，點一下暫停' : 'Tap to auto play 點一下自動播放'}">${mkAuto ? '⏸' : '▶️'}</button></div>
    <div class="row mkacts">${mkStep ? '<button class="btn ghost small" data-mkprev="1">⬅️ Back <span class="zh">上一步</span></button>' : ''}<button class="btn mkgo" data-mkgo="1">${s[4]} ${esc(s[5])}<small class="zb">${s[6]}${end ? '，完成！' : ''}</small></button></div>
    <div class="mkscn" id="mkScn">${mkScene(m, mkStep)}</div>
    <div class="mkstep"><small>Step ${mkStep + 1} of ${m.st.length} <span class="zb">第 ${mkStep + 1} 步／共 ${m.st.length} 步</span></small>
      <button class="mkword" data-mkw="${mkStep}">${esc(s[0])} <span class="zh">${s[1]}</span> 🔊</button>
      <button class="mksen" data-mksen="${mkStep}">${esc(s[2])}<span class="zb">${s[3]}</span></button></div>
    </div>
    <div class="scbox mkvocab"><h4>📖 Words <span class="zh">單字</span></h4><div class="row"><button class="btn small" id="mkRA">🔊 Read all <small class="zb">全部念</small></button></div>
    <div class="mkwords">${m.st.map((x, i) => `<button class="mkw" data-mkw="${i}" data-en="${esc(x[0])}" data-say="mkw_${m.id}_${i}">${esc(x[0])} <small>${x[1]}</small></button>`).join('')}</div></div>`;
  return h;
}
let mkAuto = true, mkTimer = 0; const MK_AUTO_MS = 8000;
function mkSched() { clearTimeout(mkTimer); mkTimer = 0; if (!mkSel || !mkAuto) return; const m = mkOf(mkSel), at = mkSel, st = mkStep; if (!m || st >= m.st.length - 1) return;
  mkTimer = setTimeout(() => { const v = $('placeView'); if (mkSel === at && mkStep === st && mkAuto && !mkBusy && v && v.querySelector('.mkbox')) mkNext(); }, MK_AUTO_MS); }
function openMake(keep) { stopRide(); const y = scrollY; showPlace(mkHtml(), keep); if (keep) scrollTo(0, y); if (mkSel) tkMount('mk_' + mkSel, '.mkvocab'); mkTune(); mkSched(); }
/* 動畫微調：大的零件不繞中心亂搖、一排東西不瞬間彈回、非圓形的不旋轉、整個場景不左右滑、不用大範圍光暈 */
function mkTune() {
  const sc = $('mkScn'); if (!sc) return;
  sc.querySelectorAll('.mkp [class^="a-"]').forEach(e => {
    const c = e.getAttribute('class'); let b; try { b = e.getBBox(); } catch (x) { return; } const w = b.width, h = b.height, big = Math.max(w, h);
    if (c === 'a-shake' && big > 60) e.setAttribute('class', 'a-jig');
    else if (c === 'a-spin' && (w / (h || 1) > 1.35 || w / (h || 1) < .74)) e.setAttribute('class', 'a-jig');
    else if (c === 'a-drop' && big > 50) e.setAttribute('class', 'a-float');
    else if (c === 'a-slide' && w > 120) e.setAttribute('class', 'a-nudge');
    else if (c === 'a-glow' && (w > 120 || h > 100)) e.setAttribute('class', 'a-breathe');
  });
}
function mkNext() {
  const m = mkOf(mkSel), last = m.st.length - 1, s = m.st[mkStep]; mkBusy = true; S.tap();
  const sc = $('mkScn'); if (sc) { const f = document.createElement('div'); f.className = 'mkfx'; f.textContent = s[4]; sc.appendChild(f); }
  setTimeout(() => {
    mkBusy = false;
    if (mkStep >= last) { const D = mkDone(); if (!D.done[m.id]) { D.done[m.id] = 1; put('kg_make', D); addLed('make', { coin: 10 }, m.id); S.win(); confetti([mkE0(m), '🪙', '⭐']); toast(`You made ${m.en}! +10 coins|做出${m.zh}了！+10 金幣`); } else { S.ok(); confetti([mkE0(m), '⭐']); toast(`You made ${m.en} again!|又做出${m.zh}了！`); } return; }
    mkStep++; mkMax = Math.max(mkMax, mkStep); openMake(true); const n = $('mkScn'); if (n) n.classList.add('pop'); speak(m.st[mkStep][2], `mks_${m.id}_${mkStep}`);
  }, 700);
}
function makeClick(b) {
  if (!b || !$('placeView').querySelector('.mkcats,.mkbox')) return false; const d = b.dataset;
  if (d.mkcat) { S.tap(); mkCat = d.mkcat; openMake(true); return true; }
  if (d.mk) { S.tap(); mkSel = d.mk; mkStep = 0; mkMax = 0; openMake(); const m = mkOf(mkSel); speak(m.st[0][2], `mks_${m.id}_0`); return true; }
  if (d.mkback) { S.tap(); raStop(); mkSel = null; openMake(); return true; }
  if (d.mkname) { const m = mkOf(mkSel); speak(m.en, 'mk_' + m.id); return true; }
  if (d.mkauto) { S.tap(); mkAuto = !mkAuto; toast(mkAuto ? 'Auto play on|自動播放開啟' : 'Paused. Tap ▶️ to play|已暫停，按 ▶️ 繼續'); openMake(true); return true; }
  if (d.mkgo) { if (!mkBusy) mkNext(); return true; }
  if (d.mkprev) { S.tap(); mkStep = Math.max(0, mkStep - 1); openMake(true); const m = mkOf(mkSel); speak(m.st[mkStep][2], `mks_${m.id}_${mkStep}`); return true; }
  if (d.mkdot != null) { S.tap(); mkStep = +d.mkdot; mkMax = Math.max(mkMax, mkStep); openMake(true); const m = mkOf(mkSel); speak(m.st[mkStep][2], `mks_${m.id}_${mkStep}`); return true; }
  if (d.mkw != null && !b.classList.contains('mkw')) { const m = mkOf(mkSel); speak(m.st[+d.mkw][0], `mkw_${m.id}_${d.mkw}`); return true; }
  if (d.mkw != null) { S.tap(); const m = mkOf(mkSel); speak(m.st[+d.mkw][0], `mkw_${m.id}_${d.mkw}`); return true; }
  if (d.mksen != null) { const m = mkOf(mkSel); speak(m.st[+d.mksen][2], `mks_${m.id}_${d.mksen}`); return true; }
  if (b.id === 'mkRA') { raStart([...document.querySelectorAll('.mkw')], 'mkRA', '🔊 Read all <small class="zb">全部念</small>'); return true; }
  return false;
}
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || !mkSel || !/^[1-9]$/.test(e.key) || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return; const b = $('placeView') && $('placeView').querySelector(`.mkbox [data-mkdot="${+e.key - 1}"]`); if (b) { e.preventDefault(); makeClick(b); } });
window.mkTest = () => ({ sel: mkSel, step: mkStep, max: mkMax, done: mkDone().done });
{ const o = openDeptStore; openDeptStore = function (id) { const r = o.apply(this, arguments); if (deptStore === id && TK_DEPT[id]) tkMount(TK_DEPT[id], '.dstoreview'); return r; }; }
{ const o = openHospital; openHospital = function () { const r = o.apply(this, arguments); tkMount('hospital'); return r; }; }
{ const o = openBank; openBank = function () { const r = o.apply(this, arguments); tkMount('bank'); return r; }; }
{ const o = openMarket; openMarket = function () { const r = o.apply(this, arguments); tkMount('market'); return r; }; }
{ const o = openFunPark; openFunPark = function () { const r = o.apply(this, arguments); tkMount('funpark'); return r; }; }
{ const o = openTech; openTech = function () { const r = o.apply(this, arguments); if (tcSel && TK['tc_' + tcSel]) tkMount('tc_' + tcSel, '.tcfact'); return r; }; }
