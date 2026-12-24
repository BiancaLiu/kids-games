/* 【dept/dept.js】百貨公司：樓層、逛街、買東西、吃東西 */
/* ===== 百貨公司：搭電梯選樓層、在樓層裡走著逛、進店從架子上挑、餐廳點菜吃 ===== */
let deptFloor = 'f1', deptStore = null, deptPick = null, deptEat = null;
const DFLOOR = k => DEPT.find(f => f[0] === k) || DEPT[1];
const DSEE = [
 ['dp_escalator', '🛗', '電梯', 'Elevator'],
 ['dp_info', '💁', '服務台', 'Information desk'],
 ['dp_cart', '🛒', '購物車', 'Shopping cart'],
 ['dp_bag', '🛍️', '購物袋', 'Shopping bag'],
 ['dp_plant', '🪴', '盆栽', 'Plant'],
 ['dp_atm', '🏧', '提款機', 'ATM'],
 ['dp_restroom', '🚻', '廁所', 'Restroom'],
 ['dp_fountain', '⛲', '噴水池', 'Fountain']
];
function dStoreOf(id) { for (const F of DEPT) for (const s of F[5]) if (s[0] === id) return [s, F]; return [null, null]; }
function dItems(s) { if (s[4] !== 'ref') return s[5]; if (Array.isArray(s[5])) return s[5].map(k => SHOPS.filter(x => !x[6]).flatMap(x => x[5]).find(it => it[0] === k)).filter(Boolean); return shopOf(s[5])[5].filter(it => it[5] === 's' || it[5] === 'sf'); }
function dShopId(s) { return s[4] === 'ref' ? s[5] : 'd_' + s[0]; }
const elevator = cur => `<div class="dlift" role="group" aria-label="Elevator"><b>🛗 Elevator <span class="zh">電梯</span></b>${DEPT.slice().reverse().map(f => `<button class="dfl${f[0] === cur ? ' on' : ''}" data-dfloor="${f[0]}" aria-label="${esc(f[1] + ' ' + f[2])}"><b>${f[1]}</b><small>${esc(f[2])}</small><span class="zb">${f[3]}</span></button>`).join('')}</div>`;
/* 樓層地圖：一圈走道，店面圍在走道兩邊，小朋友沿著走道走 */
const DRING = { L: 14, R: 86, T: 27, B: 73 }, DP = 236, DSTART = 213;
// [left, top, width, height, 門在走道上的位置, 門在店的哪一邊]
const DSLOT = [[2, 2, 31, 19, 3.5, 'b'], [34.5, 2, 31, 19, 36, 'b'], [67, 2, 31, 19, 68.5, 'b'], [56, 36, 22, 28, 95, 'r'], [67, 79, 31, 19, 121.5, 't'], [34.5, 79, 31, 19, 154, 't'], [2, 79, 31, 19, 186.5, 't']];
let deptKidS = DSTART, dWalkTok = 0;
function ringPt(s) {
  s = ((s % DP) + DP) % DP; const { L, R, T, B } = DRING;
  if (s < 72) return [L + s, T]; if (s < 118) return [R, T + s - 72]; if (s < 190) return [R - (s - 118), B]; return [L, B - (s - 190)];
}
function nearestS(x, y) {
  const { L, R, T, B } = DRING, cl = (v, a, b) => Math.max(a, Math.min(b, v)); const c = [];
  let t = cl(x, L, R); c.push([t - L, t, T]); c.push([118 + R - t, t, B]);
  t = cl(y, T, B); c.push([72 + t - T, R, t]); c.push([190 + B - t, L, t]);
  c.sort((a, b) => Math.hypot(a[1] - x, a[2] - y) - Math.hypot(b[1] - x, b[2] - y)); return c[0][0];
}
function placeKid(kid, s, left) { const [x, y] = ringPt(s); kid.style.left = x + '%'; kid.style.top = y + '%'; if (left != null) kid.classList.toggle('flip', left); }
function walkRing(target, done) {
  const kid = $('dmkid'); if (!kid) return; const tok = ++dWalkTok;
  let d = (((target - deptKidS) % DP) + DP) % DP; if (d > DP / 2) d -= DP;
  const dir = Math.sign(d) || 1, dist = Math.abs(d), s0 = deptKidS; let t0 = null, lx = ringPt(s0)[0];
  if (dist < .5) { deptKidS = ((target % DP) + DP) % DP; if (done) done(); return; }
  kid.classList.add('walk');
  const step = ts => {
    if (tok !== dWalkTok || !kid.isConnected) return; if (t0 == null) t0 = ts;
    const g = Math.min(dist, (ts - t0) / 1000 * 85); deptKidS = s0 + dir * g; const x = ringPt(deptKidS)[0];
    placeKid(kid, deptKidS, Math.abs(x - lx) > .01 ? x < lx : null); lx = x;
    if (g < dist) requestAnimationFrame(step); else { deptKidS = ((target % DP) + DP) % DP; kid.classList.remove('walk'); if (done) done(); }
  };
  requestAnimationFrame(step);
}
function openDept(keep) {
  stopRide(); dWalkTok++; deptStore = null; deptPick = null; const F = DFLOOR(deptFloor); deptFloor = F[0]; const st = F[5], fi = DEPT.indexOf(F);
  const see = (p, l, t, cls) => `<button class="dsee2 ${cls || ''}" style="left:${l}%;top:${t}%" data-say="${p[0]}" data-en="${esc(p[3])}" data-zh="${esc(p[2])}" data-e="${p[1]}" aria-label="${esc(p[3])}">${p[1]}<small>${esc(p[3])}</small></button>`;
  const shops = DSLOT.map((sl, i) => {
    const s = st[i], pos = `left:${sl[0]}%;top:${sl[1]}%;width:${sl[2]}%;height:${sl[3]}%`;
    if (!s) return `<div class="dshop empty" style="${pos}">${see(DSEE[(i + fi) % DSEE.length], 50, 50, 'mid')}</div>`;
    return `<button class="dshop ds${sl[5]}" data-dstore="${s[0]}" style="${pos}"><i class="awn"></i><em class="dno">${i + 1}</em><b>${s[1]}</b><span>${esc(s[2])}</span><small class="zb">${s[3]}</small><i class="ddoor"></i></button>`;
  }).join('');
  const deco = [DSEE[(fi + 4) % 8], DSEE[(fi + 6) % 8], DSEE[(fi + 7) % 8]];
  showPlace(placeHead('🏬', '百貨公司', 'Department store', 'dept') + `<p class="lead">Pick a floor. Tap the floor to walk around. Tap a store to walk there and go in! You have 💰 ${coins()} coins.<span class="zb">選樓層，點走道可以走來走去，點一家店就會走過去進店。你有 ${coins()} 金幣。</span></p>
    <div class="dwrap">${elevator(F[0])}<div class="dfloor" style="--c:${F[4]}"><div class="dsign"><button class="btn ghost small" data-say="fl_${F[0]}" data-en="${esc(F[1] + ', ' + F[2])}" data-zh="${esc(F[1] + ' ' + F[3])}" data-e="🏬">🔊</button><b>${F[1]}</b> ${esc(F[2])} <span class="zh">${F[3]}</span></div>
    <div class="dmap" id="dmap" style="--c:${F[4]}"><div class="dring"></div><div class="dinner"></div>${shops}
      <button class="dlobby" data-say="dp_escalator" data-en="Elevator" data-zh="電梯" data-e="🛗"><b>🛗</b><span>Elevator</span><small class="zb">電梯</small></button>
      <span class="dhere" style="left:${DRING.L}%;top:50%">📍 You are here<small class="zb">你在這裡</small></span>
      ${see(deco[0], 50, 50, 'mid')}${see(deco[1], 4.75, 50, 'side')}${see(deco[2], 95.25, 50, 'side')}
      <span class="dmkid" id="dmkid"><i>🧒</i></span></div>
    <div class="ddir"><b>📋 Floor guide <span class="zh">樓層導覽</span></b>${st.map((s, i) => `<button data-dstore="${s[0]}"><em>${i + 1}</em>${s[1]} ${esc(s[2])} <small class="zb">${s[3]}</small></button>`).join('')}</div></div></div>`, keep);
  const kid = $('dmkid'); placeKid(kid, deptKidS, false);
  $('dmap').addEventListener('click', e => {
    if (e.target.closest('button')) return; const R = $('dmap').getBoundingClientRect();
    walkRing(nearestS((e.clientX - R.left) / R.width * 100, (e.clientY - R.top) / R.height * 100));
  });
}
function deptGo(id) { // 走到店門口再進去
  const F = DFLOOR(deptFloor), i = F[5].findIndex(s => s[0] === id);
  document.querySelectorAll('.dshop').forEach(b => b.classList.toggle('go', b.dataset.dstore === id));
  if (i < 0 || !$('dmkid')) return openDeptStore(id);
  walkRing(DSLOT[i][4], () => setTimeout(() => { if ($('dmap')) openDeptStore(id); }, 250));
}
function walkTo(kid, box, x, y) { // 小朋友走到 x,y（相對 box）
  if (!kid || !box) return; const cur = parseFloat(kid.style.left || '50'); const nx = Math.max(4, Math.min(96, x / box.clientWidth * 100));
  kid.style.transform = nx < cur ? 'translateX(-50%) scaleX(-1)' : 'translateX(-50%)'; kid.classList.add('walk'); kid.style.left = nx + '%'; if (y != null) kid.style.top = y + 'px';
  clearTimeout(kid._t); kid._t = setTimeout(() => kid.classList.remove('walk'), 700);
}
function openDeptStore(id, keep) {
  const [s, F] = dStoreOf(id); if (!s) return openDept(); if (!keep || deptStore !== id) buyQty = 1; deptStore = id; const c = coins(), items = dItems(s), food = s[4] === 'food', rack = s[4] === 'rack';
  const rows = []; const per = rack ? 5 : 4; for (let i = 0; i < items.length; i += per) rows.push(items.slice(i, i + per));
  const itemBtn = it => `<button class="ditem${deptPick === it[0] ? ' sel' : ''}" data-ditem="${it[0]}" aria-label="${esc(it[3])}">${rack ? '<i class="hanger"></i>' : ''}<span class="de">${it[1]}</span><small>${esc(it[3])}</small><em>💰${it[4]}</em></button>`;
  const shelves = food ? `<div class="dmenu"><b>📋 Menu <span class="zh">菜單</span></b>${items.map(itemBtn).join('')}</div>` : rows.map(r => `<div class="${rack ? 'drack' : 'dshelf'}">${r.map(itemBtn).join('')}</div>`).join('');
  showPlace(`<div class="row" style="margin-bottom:8px"><button class="btn ghost small" id="deptBack">⬅️ ${F[1]} <span class="zh">回樓層</span></button><strong style="font-size:21px">${s[1]} ${esc(s[2])} <span class="zh">${s[3]}</span></strong><button class="btn ghost small" data-say="ds_${s[0]}" data-en="${esc(s[2])}" data-zh="${esc(s[3])}" data-e="${s[1]}" aria-label="Listen">🔊</button></div>
    <p class="lead">${food ? `Tap a dish to hear it. Then eat it! You have 💰 ${c} coins.<span class="zb">點菜聽英文，再點「吃」。你有 ${c} 金幣。</span>` : `Walk to a thing and tap it to hear the English. You have 💰 ${c} coins.<span class="zb">走到東西旁邊點一下，聽英文，喜歡就買。你有 ${c} 金幣。</span>`}</p>
    <div class="dstoreview ${food ? 'dfood' : ''}" id="dsv" style="--c:${F[4]}">${shelves}<div class="dfloorline"><span class="dkid" id="dkid">🧒</span>${food ? '<span class="dtable">🍽️</span>' : ''}</div></div><div class="dpick" id="dpick"></div>`, keep);
  if (deptPick) showPick(deptPick, true);
}
function showPick(k, quiet) {
  const [s] = dStoreOf(deptStore); if (!s) return; const it = find(dItems(s), k); if (!it) return; deptPick = k;
  document.querySelectorAll('.ditem').forEach(b => b.classList.toggle('sel', b.dataset.ditem === k));
  const b = document.querySelector(`.ditem[data-ditem="${k}"]`), box = $('dsv'), kid = $('dkid');
  if (b && box && kid) { const r = b.getBoundingClientRect(), R = box.getBoundingClientRect(); walkTo(kid, box, r.left + r.width / 2 - R.left); }
  const food = s[4] === 'food', have = food ? '' : `<span class="have">You have ${ownCount(it)} <span class="zh">已經有</span></span>`;
  $('dpick').innerHTML = `<button class="pic" data-say="${it[0]}" data-en="${esc(it[3])}" data-zh="${esc(it[2])}" data-e="${it[1]}" aria-label="Listen">${it[1]}</button><div><strong>${esc(it[3])}</strong> <span class="zh">${it[2]}</span><br>${have}</div>`
    + (food ? `<button class="btn" data-deat="${it[0]}" ${coins() >= it[4] ? '' : 'disabled'}>💰 ${it[4]} Eat <span class="zh">吃</span></button>` : (() => { const n = stackable(it) ? buyQty : 1, tot = bulkTot(it[4], n); return `<button class="btn" data-dbuy="${it[0]}" ${coins() >= tot ? '' : 'disabled'}>💰 ${tot} Buy${n > 1 ? ' ×' + n : ''} <span class="zh">買${n > 1 ? ' ' + n + ' 個' : ''}</span></button>` + (stackable(it) ? qtyBar('dept') : ''); })());
  if (!quiet) teach({ e: it[1], n: it[2], en: it[3], sor: it[0] });
}
function deptBuy(k) {
  const [s] = dStoreOf(deptStore); if (!s) return; const it = find(dItems(s), k); if (!it) return;
  const n = stackable(it) ? buyQty : 1, tot = bulkTot(it[4], n);
  if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins. Play learning games to earn coins!|還需要 ${tot - coins()} 金幣，去學習遊戲賺金幣吧`); }
  if (it[5] === 'h' && ownCount(it)) return toast(`You already have this.|已經有${it[2]}了`);
  addLed('shop', { coin: -tot }, k); const w = world(); w.things = w.things || {}; w.things[k] = (w.things[k] || 0) + n; if (it[5] === 'h') prAddGear(w, k); saveWorld(w);
  const nn = n > 1 ? n + ' × ' : '', nz = n > 1 ? ' ' + n + ' 個' : '', sv = n > 1 && it[4] * n > tot ? `，省了 ${it[4] * n - tot} 金幣` : '';
  S.ok(); confetti([it[1], '🛍️', '✨']); if (it[5] === 'h' || it[5] === 'hf') { openDeptStore(deptStore, true); speak(it[3], it[0]); return toast(`You bought ${nn}${it[3]}! It went to the pet room.${savedMsg(n, it[4], tot)}買到${nz}${it[2]}了${sv}！已經放進${it[5] === 'h' ? ppRoomNameFor(w) : '寵物房'}`); } toast(`You bought ${nn}${it[3]}! Find it in your house under “🛍️ Bought”.${savedMsg(n, it[4], tot)}買到${nz}${it[2]}了${sv}！在房子的「🛍️ 買的」裡可以擺出來`);
  openDeptStore(deptStore, true); speak(it[3], it[0]);
}
function deptEatStart(k) {
  const [s] = dStoreOf(deptStore); if (!s) return; const it = find(dItems(s), k); if (!it) return;
  if (coins() < it[4]) { S.no(); return toast(`You need ${it[4] - coins()} more coins.|還需要 ${it[4] - coins()} 金幣`); }
  addLed('eat', { coin: -it[4] }, k); S.ok(); deptEat = { k, bites: 0 };
  const box = $('dsv'); const d = document.createElement('div'); d.className = 'deat'; d.id = 'deat';
  d.innerHTML = `<p><b>Tap to eat!</b><span class="zb">點盤子一口一口吃</span></p><button class="dplate" data-bite="1"><span id="dfood">${it[1]}</span><i>🍽️</i></button><p id="dyum"></p>`;
  box.appendChild(d); speak('Tap to eat!', 'eat_tap');
}
function deptBite() {
  if (!deptEat) return; const [s] = dStoreOf(deptStore), it = find(dItems(s), deptEat.k); deptEat.bites++; const n = deptEat.bites, f = $('dfood');
  if (f) f.style.transform = `scale(${1 - n * .28})`; S.tap();
  if (n < 3) { $('dyum').innerHTML = `<b>Yummy!</b> <span class="zh">好好吃！</span>`; speak('Yummy!', 'eat_yum'); return; }
  deptEat = null; if (f) f.style.opacity = 0; $('dyum').innerHTML = `<b>Delicious! I'm full.</b><span class="zb">太好吃了！吃飽了。</span><br><button class="btn" id="deatDone">😋 OK</button>`;
  S.win(); confetti([it[1], '😋', '✨']); speak("Delicious! I'm full.", 'eat_done');
}
function deptClick(b) {
  if (b.dataset.dfloor) { S.tap(); deptFloor = b.dataset.dfloor; deptKidS = DSTART; const F = DFLOOR(deptFloor); openDept(true); speak(F[1] + ', ' + F[2], 'fl_' + F[0]); return true; }
  if (b.dataset.dstore) {
    S.tap(); const id = b.dataset.dstore; const [s] = dStoreOf(id);
    speak(s[2], 'ds_' + id); deptPick = null; deptGo(id); return true;
  }
  if (b.id === 'deptBack') { S.tap(); $('say').hidden = true; openDept(); return true; }
  if (b.dataset.ditem) { S.tap(); showPick(b.dataset.ditem); return true; }
  if (b.dataset.dbuy) { deptBuy(b.dataset.dbuy); return true; }
  if (b.dataset.deat) { deptEatStart(b.dataset.deat); return true; }
  if (b.dataset.bite) { deptBite(); return true; }
  if (b.id === 'deatDone') { S.tap(); const d = $('deat'); if (d) d.remove(); openDeptStore(deptStore, true); return true; }
  return false;
}
