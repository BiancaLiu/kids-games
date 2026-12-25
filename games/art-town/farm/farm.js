/* 【farm/farm.js】農場：田地、種子、收成、黃金寶石換金幣 */
/* ===== 農場：田地、牧場、廚房 ===== */
let seedFor = null, farmTab = 'field', feedFor = null, pondDirty = true;
function renderFarmTab() {
  $('farmTabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ft === farmTab));
  ['field', 'ranch', 'wild', 'pond', 'kitchen'].forEach(t => ($('f-' + t).hidden = t !== farmTab));
  if (farmTab === 'field') renderFarm(); if (farmTab === 'ranch') renderRanch(); if (farmTab === 'wild') renderWild(); if (farmTab === 'pond') renderPond(); if (farmTab === 'kitchen') renderKitchen();
}
$('farmTabs').onclick = e => { const b = e.target.closest('[data-ft]'); if (!b) return; S.tap(); farmTab = b.dataset.ft; pondDirty = true; feedFor = null; $('feedBox').hidden = true; $('say').hidden = true; renderFarmTab(); };
const setHTML = (id, html) => { const el = $(id); if (el.innerHTML === html || (el.__h === html && el.__o === el.innerHTML)) return; el.innerHTML = html; el.__h = html; el.__o = el.innerHTML; }; // 內容一樣就不重畫（瀏覽器會改寫 SVG 的寫法，所以記住上次給的字）
const fmtLeft = ms => { const s = Math.ceil(ms / 1000); if (s >= 3600) { const h = Math.floor(s / 3600), m = Math.ceil((s % 3600) / 60); return h + ' h' + (m ? ' ' + m + ' min' : ''); } return s >= 60 ? Math.ceil(s / 60) + ' min' : s + ' sec'; };
// 種幾顆就等幾倍：一顆的時間 × 顆數（以前種的田沒有 dur，照舊用一顆的時間）
const growMs = (c, n) => c[3] * 1000 * Math.max(1, n || 1);
const plotMs = (p, c) => p.dur || c[3] * 1000;
const fmtZh = ms => { const s = Math.ceil(ms / 1000); if (s >= 3600) { const h = Math.floor(s / 3600), m = Math.ceil((s % 3600) / 60); return h + ' 小時' + (m ? ' ' + m + ' 分鐘' : ''); } return s >= 60 ? Math.ceil(s / 60) + ' 分鐘' : s + ' 秒'; };
function renderFarm() {
  const w = world(), b = bag(), now = Date.now();
  { let fix = false; w.plots.forEach(p => { if (p.crop && !p.at) { const c0 = find(CROPS, p.crop); p.at = now; p.dur = growMs(c0, p.n); fix = true; } }); if (fix) saveWorld(w); } // 不用澆水：種下去就開始長
  let html = w.plots.map((p, i) => {
    if (!p.crop) return `<button class="plot" data-p="${i}" aria-label="Empty field">🟫<span class="tag">Tap to plant</span></button>`;
    const c = find(CROPS, p.crop), dur = plotMs(p, c);
    const k = Math.min(1, (now - p.at) / dur);
    if (k >= 1) return `<button class="plot ready" data-p="${i}" aria-label="Ready to pick">${cropE(c[0], c[1])}${p.n ? `<span class="pn">×${p.n}</span>` : ''}<span class="tag">Ready to pick!</span></button>`;
    return `<button class="plot" data-p="${i}" aria-label="Growing">${k < .5 ? '🌿' : '🪴'}${p.n ? `<span class="pn">×${p.n}</span>` : ''}<span class="ring"><i style="width:${k * 100}%"></i></span><span class="tag">${esc(EN[c[0]] || c[2])} ${fmtLeft(dur - (now - p.at))}</span></button>`;
  }).join('');
  const nextP = plotPrice(w.plots.length);
  if (w.plots.length < MAX_PLOTS) html += `<button class="plot buy" data-buy="1" ${b.gold >= nextP ? '' : 'style="opacity:.6"'}>➕ New field<br>${nextP} gold <span class="zb">蓋一塊田，要 ${nextP} 塊黃金</span></button>`;
  else html += `<div class="plotmax">🎉 35 fields! <span class="zb">田地蓋滿 35 塊了！</span></div>`;
  if (!w.plots.length && b.gold < nextP) html += `<div style="grid-column:1/-1;font-weight:700;text-align:center">No gold yet. Open chests to get gold!<span class="zb">還沒有黃金喔。打開寶箱就能拿到黃金！</span></div>`;
  setHTML('farm', html); renderAllPlant(w); renderXchg(b);
  setHTML('basket', CROPS.filter(c => w.basket[c[0]]).map(c => `<span>${cropE(c[0], c[1])} ${esc(EN[c[0]] || c[2])} ×${w.basket[c[0]]} <span class="zh">${c[2]}</span></span>`).join('') || '<span>Empty <span class="zh">還是空的</span></span>');
}
function renderXchg(b) {
  b = b || bag();
  const row = k => { const x = XCH[k], have = b[k]; return `<div class="xrow"><b class="xi">${x.ico}</b><div class="xt"><strong>${x.en === 'gold' ? 'Gold' : 'Gems'} <span class="zh">${x.zh}</span>: ${have}</strong><br><small>1 ${x.en === 'gold' ? 'gold' : 'gem'} = 💰 ${x.rate} coins <span class="zh">換 ${x.rate} 金幣</span></small></div><div class="xb">${[1, 5].map(n => `<button class="btn small" data-xk="${k}" data-xn="${n}" ${have >= n ? '' : 'disabled'}>${n}</button>`).join('')}<button class="btn small" data-xk="${k}" data-xn="all" ${have >= 1 ? '' : 'disabled'}>All <span class="zh">全部</span></button></div></div>`; };
  let ask = '';
  if (xchAsk) { const n = xchAsk.n === 'all' ? b[xchAsk.k] : xchAsk.n, x = XCH[xchAsk.k]; if (n >= 1 && b[xchAsk.k] >= n) ask = `<div class="xask">Trade ${n} ${x.en} for 💰 ${n * x.rate} coins? <span class="zh">用 ${n} 個${x.zh}換 ${n * x.rate} 金幣，好嗎？</span><div><button class="btn small" data-xok="1">✅ Yes <span class="zh">好</span></button> <button class="btn ghost small" data-xno="1">Not now <span class="zh">先不要</span></button></div></div>`; else xchAsk = null; }
  setHTML('xchg', `<strong>💱 Trade for coins <span class="zh">換金幣</span></strong><p class="zb" style="margin:2px 0 6px">多的黃金、寶石可以換成金幣。換了就換不回來喔！Trades cannot be undone.</p>${row('gold')}${row('gem')}${ask}`);
}
$('xchg').onclick = e => {
  const t = e.target.closest('button'); if (!t || t.disabled) return;
  if (t.dataset.xk) { S.tap(); xchAsk = { k: t.dataset.xk, n: t.dataset.xn === 'all' ? 'all' : +t.dataset.xn }; return renderXchg(); }
  if (t.dataset.xno) { S.tap(); xchAsk = null; return renderXchg(); }
  if (t.dataset.xok && xchAsk) {
    const b = bag(), k = xchAsk.k, x = XCH[k], n = xchAsk.n === 'all' ? b[k] : xchAsk.n; xchAsk = null;
    if (!(n >= 1) || b[k] < n) { S.no(); return renderXchg(); }
    addLed('xchg', { [k]: -n, coin: n * x.rate }); S.ok(); confetti(['💰']);
    toast(`You got ${n * x.rate} coins!|換到 ${n * x.rate} 金幣了`); renderXchg(); return;
  }
};
// 一次把所有空田都種同一種作物（預設西瓜 50 顆）：先問一次，錢不夠就提醒，不會扣成負數
let allAsk = false, allCrop = 'melon', allN = 50, allMix = false, allOff = 0;
// 平均種：空田照順序輪流種不同作物（每種分到差不多多塊田）；單一種就全部種同一種
const allPlan = (list, n) => list.map((p, i) => allMix ? CROPS[(allOff + i) % CROPS.length] : find(CROPS, allCrop));
const allCost = (list, n) => allPlan(list).reduce((t, c) => t + bulkTot(SEEDP[c[0]] || 1, n), 0);
const readyPlots = w => w.plots.filter(p => p.crop && p.at && Date.now() - p.at >= plotMs(p, find(CROPS, p.crop)));
function renderAllPlant(w) {
  w = w || world();
  const c = find(CROPS, allCrop), nm = EN[c[0]] || c[2], empty = w.plots.filter(p => !p.crop).length, tot = allCost(w.plots.filter(p => !p.crop), allN), have = coins();
  let h;
  if (!w.plots.length) h = '';
  else if (!empty) h = `<strong>🌱 Plant every field <span class="zh">全部田一起種</span></strong><p class="zb" style="margin:4px 0 0">沒有空的田了。先採收，再來種吧！No empty fields right now.</p>`;
  else if (!allAsk) h = `<strong>🌱 Plant every field <span class="zh">全部田一起種</span></strong><div class="row" style="margin-top:8px"><button class="btn" data-allp="ask">🌱 ${empty} empty fields <span class="zh">${empty} 塊空田，一次全種</span></button></div>`;
  else h = `<strong>🌱 Plant all ${empty} empty fields <span class="zh">${empty} 塊空田，全部種同一種</span></strong>
    <div class="snquick" style="margin:8px 0"><button data-allmix="0" class="${allMix ? '' : 'on'}">🌱 One kind <span class="zh">全部種同一種</span></button><button data-allmix="1" class="${allMix ? 'on' : ''}">🌈 Mix all crops <span class="zh">每種作物輪流平均種</span></button></div>
    ${allMix ? `<p class="zb" style="margin:4px 0 8px">Every field gets a different crop, one after another: ${allPlan(w.plots.filter(p => !p.crop)).slice(0, 14).map(x => x[1]).join(' ')}<span class="zb">每塊田輪流種不同的作物，每一種都分到差不多多塊田（總共 ${CROPS.length} 種）</span></p>` : `<div class="seeds" style="margin:8px 0">${CROPS.map(x => `<button data-allc="${x[0]}" style="${x[0] === allCrop ? 'outline:3px solid var(--ink)' : ''}"><b>${cropE(x[0], x[1])}</b>${esc(EN[x[0]] || x[2])}<br><small>${x[2]}</small><em class="sp">💰 ${SEEDP[x[0]] || 1} / seed</em></button>`).join('')}</div>`}
    <p><b>Seeds in each field:</b> <span class="zh">每塊田種幾顆？</span></p>
    <div class="snquick">${[1, 5, 10, 20, 30, 50].map(n => `<button data-alln="${n}" class="${n === allN ? 'on' : ''}">${n}</button>`).join('')}<input type="number" id="allNin" min="1" max="50" value="${allN}" aria-label="Seeds per field" style="width:70px;font-size:18px;padding:4px 8px"></div>
    <p class="sntot">${empty} fields × ${allN} seeds = <b>💰 ${tot}</b> <span class="zh">${allMix ? '每種作物輪流種' : esc(c[2])}，每塊 ${allN} 顆${bulkOff(allN) ? '（打 ' + zheZh(bulkOff(allN)) + '）' : ''}，共 ${tot} 金幣（你有 ${have}）。每塊田要等的時間依作物不同</span></p>
    ${have >= tot ? '' : `<p class="zb" style="font-weight:700;color:#c62828">金幣不夠，還差 ${tot - have} 金幣。You need ${tot - have} more coins.</p>`}
    <div class="row" style="justify-content:center"><button class="btn ghost" data-allp="no">Not now <span class="zh">先不要</span></button><button class="btn" data-allp="yes" ${have >= tot ? '' : 'disabled'}>✅ Buy and plant all <span class="zh">全部買、全部種</span></button></div>`;
  const rd = readyPlots(w).length;
  if (rd) h += `<div class="row" style="margin-top:10px"><button class="btn green" data-allp="pick">🧺 Pick all ready <span class="zh">全部收成（${rd} 塊田長好了）</span></button></div>`;
  setHTML('allPlant', h); $('allPlant').hidden = !h;
}
$('allPlant').onchange = e => { const t = e.target; if (t.id !== 'allNin') return; allN = Math.min(50, Math.max(1, Math.trunc(+t.value) || 1)); renderAllPlant(world()); };
$('allPlant').onclick = e => {
  const t = e.target.closest('button'); if (!t || t.disabled) return; const w = world(), d = t.dataset;
  if (d.allc) { S.tap(); allCrop = d.allc; return renderAllPlant(w); }
  if (d.alln) { S.tap(); allN = +d.alln; return renderAllPlant(w); }
  if (d.allmix) { S.tap(); allMix = d.allmix === '1'; return renderAllPlant(w); }
  const k = d.allp; if (!k) return;
  if (k === 'ask') { S.tap(); allAsk = true; return renderAllPlant(w); }
  if (k === 'no') { S.tap(); allAsk = false; return renderAllPlant(w); }
  if (k === 'pick') {
    const list = readyPlots(w); if (!list.length) { S.no(); return renderFarm(); }
    const got = {}; list.forEach(p => { const n = p.n ? p.n : rnd(1, 3); harvest(w, p.crop, n); got[p.crop] = (got[p.crop] || 0) + n; p.crop = null; p.at = null; delete p.dur; });
    saveWorld(w); S.win(); confetti(Object.keys(got).map(x => find(CROPS, x)[1]));
    const en = Object.keys(got).map(x => `${got[x]} ${(EN[x] || '').toLowerCase()}`).join(', '), zh = Object.keys(got).map(x => `${got[x]} 個${find(CROPS, x)[2]}`).join('、');
    toast(`You picked ${en}! They are in your basket or kitchen.|一次採收了 ${zh}！放進菜籃或廚房了`); renderFarm(); return;
  }
  if (k === 'yes') {
    allAsk = false; const list = w.plots.filter(p => !p.crop), plan = allPlan(list), tot = allCost(list, allN), c = plan[0];
    if (!list.length) { S.no(); return renderFarm(); }
    if (coins() < tot) { S.no(); toast(`You need ${tot - coins()} more coins.|還需要 ${tot - coins()} 金幣`); return renderFarm(); }
    addLed('seed', { coin: -tot }, allMix ? 'mix' : allCrop); list.forEach((p, i) => { const x = plan[i]; p.crop = x[0]; p.n = allN; p.at = Date.now(); p.dur = growMs(x, allN); }); if (allMix) allOff = (allOff + list.length) % CROPS.length; saveWorld(w); S.ok(); confetti(allMix ? plan.slice(0, 8).map(x => x[1]) : [c[1]]);
    toast(allMix ? `You planted ${allN} seeds in each of ${list.length} fields, a different crop each! They are growing.|${list.length} 塊田輪流種了不同作物，每塊 ${allN} 顆！開始長大了` : `You planted ${allN} ${(EN[c[0]] || '').toLowerCase()} seeds in ${list.length} fields! They are growing.|${list.length} 塊田各種了 ${allN} 顆${c[2]}！開始長大了`); renderFarm();
  }
};
// 種子要用金幣買，一次可以種 1～50 顆，一顆種子長出一個
const SEEDP = { carrot: 1, cabbage: 1, tomato: 2, berry: 2, corn: 2, eggplant: 2, pumpkin: 3, melon: 4, cucumber: 1, onion: 1, broccoli: 2, potato: 2, wheat: 2, soybean: 2, sweetpot: 2, groundnut: 2, scane: 3, teaplant: 3, shiitake: 2, cotton: 3, cacao: 4, paddy: 2 }, SEED_MAX = 50;
let seedPick = null, seedN = 10;
function renderSeeds() {
  if (!seedPick) { $('seeds').className = 'seeds'; $('seeds').innerHTML = CROPS.map(c => `<button data-seed="${c[0]}"><b>${cropE(c[0], c[1])}</b>${esc(EN[c[0]] || c[2])}<br><small>${c[2]} ・ ${fmtLeft(c[3] * 1000)} / seed</small><em class="sp">💰 ${SEEDP[c[0]] || 1} / seed</em></button>`).join('') + `<p class="bulkhint">${BULK_EN}<span class="zb">${BULK_ZH('顆')}</span></p>`; return; }
  const c = find(CROPS, seedPick), pr = SEEDP[c[0]] || 1, full = pr * seedN, off = bulkOff(seedN), tot = bulkTot(pr, seedN), have = coins();
  $('seeds').className = 'seedn'; $('seeds').innerHTML = `<div class="snhead"><b>${c[1]}</b><div><strong>${esc(EN[c[0]] || c[2])} seeds</strong> <span class="zh">${c[2]}種子</span><br><small>💰 ${pr} coins for 1 seed. 1 seed grows 1 ${esc((EN[c[0]] || c[2]).toLowerCase())}.<span class="zb">一顆種子 ${pr} 金幣，一顆種子長出一個${c[2]}。</span></small></div></div>
    <p><b>How many seeds?</b> <span class="zh">要種幾顆？（最多 ${SEED_MAX} 顆）</span></p>
    <div class="snrow"><button data-sn="-1" aria-label="One less">➖</button><output>${seedN}</output><button data-sn="1" aria-label="One more">➕</button></div>
    <input type="range" min="1" max="${SEED_MAX}" value="${seedN}" id="snRange" aria-label="How many seeds">
    <div class="snquick">${[1, 5, 10, 20, 30, 50].map(n => `<button data-snset="${n}" class="${n === seedN ? 'on' : ''}">${n}</button>`).join('')}</div>
    <p class="sntot">${seedN} × 💰${pr} = ${off ? `<s>💰 ${full}</s> ${off}% off → ` : ''}<b>💰 ${tot}</b> <span class="zh">${off ? `打 ${zheZh(off)}，省 ${full - tot} 金幣，` : ''}共 ${tot} 金幣（你有 ${have}）</span></p>
    <p class="bulkhint">${BULK_EN}<span class="zb">${BULK_ZH('顆')}</span></p>
    <p class="sntot">⏱️ ${seedN} × ${fmtLeft(c[3] * 1000)} = <b>${fmtLeft(growMs(c, seedN))}</b> <span class="zh">種越多顆，要等越久：一顆 ${fmtZh(c[3] * 1000)}，${seedN} 顆要等 ${fmtZh(growMs(c, seedN))}</span></p>
    <div class="row" style="justify-content:center"><button class="btn ghost" data-snback="1">⬅️ Back <span class="zh">換別的</span></button><button class="btn" data-snplant="1" ${have >= tot ? '' : 'disabled'}>🌱 Buy and plant <span class="zh">買種子、種下去</span></button></div>
    ${have >= tot ? '' : `<p class="zb" style="text-align:center">金幣不夠，少種幾顆，或去學習遊戲賺金幣</p>`}`;
  $('snRange').oninput = e => { seedN = +e.target.value; renderSeeds(); };
}
renderSeeds();
$('farm').onclick = async e => {
  const t = e.target.closest('button'); if (!t) return; const w = world();
  if (t.dataset.buy) {
    if (w.plots.length >= MAX_PLOTS) { S.no(); return toast('You have 35 fields already!|田地已經是最多 35 塊了'); }
    const pr = plotPrice(w.plots.length);
    if (bag().gold < pr) { S.no(); return toast(`You need ${pr} gold. Open chests to get it!|需要 ${pr} 塊黃金，去開寶箱拿吧`); }
    addLed('plot', { gold: -pr }); w.plots.push({ id: uid('p'), crop: null, at: null }); saveWorld(w); S.ok(); renderFarm(); return;
  }
  const i = +t.dataset.p, p = w.plots[i]; if (!p) return;
  if (!p.crop) { seedFor = i; seedPick = null; renderSeeds(); $('seedBox').hidden = false; $('seedBox').scrollIntoView({ behavior: 'smooth', block: 'center' }); S.tap(); return; }
  const c = find(CROPS, p.crop);
  if (Date.now() - p.at >= plotMs(p, c)) {
    const n = p.n ? p.n : rnd(1, 3); harvest(w, p.crop, n); p.crop = null; p.at = null; delete p.dur; saveWorld(w); S.win(); confetti([c[1]]); toast(`You picked ${n} ${(EN[c[0]] || '').toLowerCase()}${n > 1 && !/s$/.test(EN[c[0]] || '') ? 's' : ''}! They are in your ${HARV[c[0]] ? 'kitchen' : 'basket'}.|採收了 ${n} 個${c[2]}！放進${HARV[c[0]] ? '廚房食材櫃' : '菜籃'}了`); renderFarm();
    teach(itemInfo('c:' + c[0]));
  } else toast('Still growing. Wait a little longer.|還在長大，再等一下下');
};
$('seeds').onclick = e => {
  const b = e.target.closest('button'); if (!b || seedFor == null) return;
  if (b.dataset.seed) { S.tap(); seedPick = b.dataset.seed; renderSeeds(); const c = find(CROPS, seedPick); speak((EN[c[0]] || c[2]) + ' seeds', null); return; }
  if (b.dataset.sn) { S.tap(); seedN = Math.max(1, Math.min(SEED_MAX, seedN + +b.dataset.sn)); return renderSeeds(); }
  if (b.dataset.snset) { S.tap(); seedN = +b.dataset.snset; return renderSeeds(); }
  if (b.dataset.snback) { S.tap(); seedPick = null; return renderSeeds(); }
  if (b.dataset.snplant) {
    const w = world(), p = w.plots[seedFor], c = find(CROPS, seedPick), tot = bulkTot(SEEDP[seedPick] || 1, seedN);
    if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins.|還需要 ${tot - coins()} 金幣`); }
    if (p && !p.crop) { addLed('seed', { coin: -tot }, seedPick); p.crop = seedPick; p.n = seedN; p.at = Date.now(); p.dur = growMs(c, seedN); saveWorld(w); S.ok(); toast(`You planted ${seedN} ${(EN[c[0]] || '').toLowerCase()} seeds! They are growing.|種了 ${seedN} 顆${c[2]}種子！開始長大了`); }
    seedFor = null; seedPick = null; $('seedBox').hidden = true; renderFarm();
  }
};
