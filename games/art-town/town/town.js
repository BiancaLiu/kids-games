/* 【town/town.js】小鎮首頁：畫地圖格子、點地方打開哪裡（townAct）、空地蓋房子 */
function lotOf(w) {
  const used = new Set(w.houses.map(h => h.lot).filter(l => l != null)); let moved = false;
  for (const h of w.houses) if (h.lot == null) { const l = TOWN.findIndex((t, i) => t === 'lot' && !used.has(i)); if (l >= 0) { h.lot = l; used.add(l); moved = true; } }
  if (moved) saveWorld(w); return used;
}
function renderTown() {
  buyQty = 1;
  stopRide(); const w = world(), b = bag(); lotOf(w);
  $('townView').hidden = false; $('placeView').hidden = true;
  const pos = i => { const [x, y] = tmSlot(i); return `left:${x}px;top:${y}px;`; };
  const grid = get('kg_town_mode', 'city') === 'grid'; $('tmode').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.tmode === (grid ? 'grid' : 'city'))));
  $('tgrid').hidden = !grid; $('tbox').hidden = grid; $('tpad').hidden = grid;
  const cellsHtml = TOWN.map((t, i) => {
    if (t === 'lot') {
      const hi = w.houses.findIndex(h => h.lot === i), h = w.houses[hi];
      if (h) { const RD = h.ready && READY[h.ready]; return `<button class="cell home${RD ? ' ready' : ''}" style="${pos(i)}" data-house="${hi}" aria-label="${RD ? RD.en : HOUSE[h.size].en}">${houseSvg(h.size, h.wall || WALLS[0])}${RD ? `<i class="rdy">${RD.e}</i>` : ''}<span class="tag">${RD ? RD.en : HOUSE[h.size].en}<small class="zb">${RD ? RD.n : HOUSE[h.size].n}</small></span></button>`; }
      return `<button class="cell lot" style="${pos(i)}" data-lot="${i}" aria-label="Empty lot"><b>🏗️</b><span class="tag">Empty lot<small class="zb">空地</small></span></button>`;
    }
    const P = PLACES[t]; if (P) return `<button class="cell place" data-place="${t}" style="${pos(i)}--c:${P[3]}"><b>${P[0]}</b><span class="tag">${P[2]}<small class="zb">${P[1]}</small></span></button>`;
    const S2 = shopOf(t); return `<button class="cell shopb" data-shop="${t}" style="${pos(i)}--c:${S2[4]}"><i class="awn"></i><b>${S2[1]}</b><span class="tag">${esc(S2[3])}<small class="zb">${S2[2]}</small></span></button>`;
  }).join('');
  $('townCount').innerHTML = `${w.houses.length} / ${MAX_HOUSES} houses <span class="zh">間房子</span>`;
  if (grid) { $('tgrid').innerHTML = cellsHtml.replace(/ style="left:[^;"]*;top:[^;"]*;/g, ' style="'); $('town').innerHTML = ''; return; }
  $('tgrid').innerHTML = ''; $('town').innerHTML = cellsHtml;
  tmAfter();
}
$('tmode').onclick = e => { const b = e.target.closest('[data-tmode]'); if (!b) return; S.tap(); put('kg_town_mode', b.dataset.tmode); renderTown(); };
$('tgrid').onclick = e => { const t = e.target.closest('button.cell'); if (!t) return; S.tap(); const key = tmCellKey(t), [en] = tmCellName(t); if (key && (t.dataset.shop || t.dataset.place)) speak(en, key); townAct(t); };
$('town').onclick = e => {
  const t = e.target.closest('button.cell');
  if (!t) { if (e.target.closest('#town')) { const r = $('tmapwrap').getBoundingClientRect(); tmGoPoint((e.clientX - r.left) / tmZ, (e.clientY - r.top) / tmZ); } return; }
  S.tap(); tmGoCell(t);
};
async function townAct(t) {
  const w = world(), b = bag();
  if (t.dataset.lot != null) {
    const lot = +t.dataset.lot;
    const r = await dialog(`<div class="big">🏗️</div><p>What house do you want to build?<span class="zb">這塊空地要蓋哪一種房子？</span></p><p style="font-size:15px">You have ${b.gem} gems <span class="zh">你有 ${b.gem} 顆寶石</span></p>`, [
 [`Small house ${HOUSE[1].price}💎 (1 floor) <span class="zb">小房子 1 層</span>`, b.gem >= HOUSE[1].price ? 'blue' : 'ghost'],
 [`Medium house ${HOUSE[2].price}💎 (2 floors) <span class="zb">中房子 2 層</span>`, b.gem >= HOUSE[2].price ? 'blue' : 'ghost'],
 [`Big house ${HOUSE[3].price}💎 (3 floors) <span class="zb">大房子 3 層</span>`, b.gem >= HOUSE[3].price ? 'blue' : 'ghost'],
 [`${READY.cozy.e} ${READY.cozy.en}, furnished ${READY.cozy.price}💎 <span class="zb">${READY.cozy.n}，家具都擺好了</span>`, b.gem >= READY.cozy.price ? 'blue' : 'ghost']
].concat(isXmas() ? [[`${READY.xmas.e} ${READY.xmas.en}, decorated ${READY.xmas.price}💎 <span class="zb">${READY.xmas.n}，聖誕樹和禮物都擺好了</span>`, b.gem >= READY.xmas.price ? 'blue' : 'ghost']] : []).concat([['Not now <span class="zh">先不要</span>', 'ghost']]));
    if (r === 3) return buildReady(lot, 'cozy');
    if (r === 4 && isXmas()) return buildReady(lot, 'xmas');
    if (r > 2) return; const s = r + 1, H = HOUSE[s];
    if (b.gem < H.price) { S.no(); return toast(`You need ${H.price - b.gem} more gems. Open chests to get gems!|還需要 ${H.price - b.gem} 顆寶石，去畫畫開寶箱吧`); }
    const id = uid('h'); addLed('house', { gem: -H.price }, id); const w2 = world();
    w2.houses.push({ id, lot, size: s, wall: WALLS[w2.houses.length % WALLS.length], floor: FLOORS[0], items: [] }); saveWorld(w2); S.win(); confetti(['🏠', '✨', '💎']); renderTown(); toast(`Your ${H.en.toLowerCase()} is ready! Tap it to go in.|${H.n}蓋好了！點它進去看看`);
    return;
  }
  if (t.dataset.house != null) {
    const i = +t.dataset.house, h = w.houses[i], up = h.size < 3 ? HOUSE[h.size + 1].price - HOUSE[h.size].price : 0, RD = h.ready && READY[h.ready];
    const acts = [['go', '🚪 Go in <span class="zh">進去</span>', 'blue']];
    if (up) acts.push(['up', `⬆️ Upgrade to ${HOUSE[h.size + 1].en} ${up}💎 <span class="zb">升級成${HOUSE[h.size + 1].n}</span>`, b.gem >= up ? '' : 'ghost']);
    for (const [k, cost] of furnishOpts(h)) acts.push(['f:' + k + ':' + cost, k === 'xmas' ? `🎄 Christmas makeover ${cost}💎 <span class="zb">變成聖誕大房子，佈置都擺好</span>` : `🛋️ Add furniture ${cost}💎 <span class="zb">變成溫馨大房子，家具都擺好</span>`, b.gem >= cost ? '' : 'ghost']);
    acts.push(['x', 'Close <span class="zh">關閉</span>', 'ghost']);
    const tip = h.size < 3 ? '<p style="font-size:14px">Big houses can get furniture all set up.<span class="zb">升級成大房子以後，還可以花寶石把家具一次擺好。</span></p>' : '';
    const r = await dialog(`<div class="big">${RD ? RD.e : '🏠'}</div><p>My ${(RD ? RD.en : HOUSE[h.size].en).toLowerCase()} (${HOUSE[h.size].floors} floor${HOUSE[h.size].floors > 1 ? 's' : ''})<span class="zb">我的${RD ? RD.n : HOUSE[h.size].n}（${HOUSE[h.size].floors} 層樓）</span></p>${tip}`, acts.map(a => [a[1], a[2]]));
    const a = acts[r] && acts[r][0];
    if (a === 'go') return enterHouse(i);
    if (a === 'up') {
      if (b.gem < up) { S.no(); return toast(`You need ${up - b.gem} more gems.|還需要 ${up - b.gem} 顆寶石`); }
      addLed('house-up', { gem: -up }, h.id); h.size++; saveWorld(w); S.win(); confetti(['🏡', '✨']); renderTown(); toast(`Upgraded! Now it has ${HOUSE[h.size].floors} floors.|升級好了！現在是${HOUSE[h.size].n}，有 ${HOUSE[h.size].floors} 層樓`);
    }
    if (a && a.startsWith('f:')) { const [, k, c] = a.split(':'); return furnishHouse(i, k, +c); }
    return;
  }
  if (t.dataset.shop) return openShop(t.dataset.shop);
  if (t.dataset.place === 'school') return openSchool();
  if (t.dataset.place === 'park') return openPark();
  if (t.dataset.place === 'petroom') return openPetRoom();
  if (t.dataset.place === 'market') { mktTab = 'sell'; return openMarket(); }
  if (t.dataset.place === 'hospital') { hospTab = 'dept'; return openHospital(); }
  if (t.dataset.place === 'myshop') { bizView = 'home'; return openBiz(); }
  if (t.dataset.place === 'bank') { bizView = 'bank'; return openBank(); }
  if (t.dataset.place === 'funpark') return openFunPark();
  if (t.dataset.place === 'dept') { deptFloor = 'f1'; deptKidS = DSTART; return openDept(); }
  if (t.dataset.place === 'tech') { tcSel = null; tcOrd = null; return openTech(); }
  if (t.dataset.place === 'make') { mkSel = null; return openMake(); }
  if (t.dataset.place === 'intl') { inSel = null; return openIntl(); }
  if (t.dataset.place === 'petpark') return openPetPark();
  if (t.dataset.place === 'petkitchen') return openPetKitchen();
  if (t.dataset.place === 'factory') return openFactory();
  if (t.dataset.place === 'jobs') return openJobs();
  if (t.dataset.place === 'fate') return openFate();
  if (t.dataset.place === 'math') return openMath();
  if (t.dataset.place === 'sci') return openSci();
  if (t.dataset.place === 'chem') return openChem();
  if (t.dataset.place === 'phys') return openPhys();
  if (t.dataset.place === 'history') return openHistory();
  if (t.dataset.place === 'eng') return openEng();
  if (t.dataset.place === 'qifun') return openChess();
  if (t.dataset.place === 'calc') return openCalc();
  if (t.dataset.place === 'trip') { tpView = 'hall'; return openTrip(); }
  if (t.dataset.place === 'guwen') return openGuwen();
  if (t.dataset.place === 'psy') return openPsy();
  if (t.dataset.place === 'astro') { astroTab = 'solar'; astroSel = null; astroOrd = null; return openAstro(); }
};
