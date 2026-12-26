/* 【farm/ranch.js】牧場：餵動物 */
/* --- 牧場 --- */
const prodName = k => (find(PRODUCTS, k) || [])[2] || '';
const eatsVeg = A => A[4] === 'farm' || PRPETS.includes(A[0]) || A[0] === 'pony';
const prodVerb = A => (RN_VERB[A[5]] || [])[1] || ({ milk: '產牛奶', goatmilk: '產羊奶', honey: '做蜂蜜', wool: '長羊毛', meat: '長出肉' })[A[5]] || '生' + prodName(A[5]);
const prodEn = k => EN[k] || prodName(k), prodVerbEn = A => (RN_VERB[A[5]] || [])[0] || ({ milk: 'give milk', goatmilk: 'give goat milk', honey: 'make honey', wool: 'grow wool', meat: 'make meat' })[A[5]] || 'lay ' + prodEn(A[5]).toLowerCase() + 's';
const enName = f => { const id = (f.k || '').slice(2), t = (f.k || '')[0]; if (f.en) return f.en; if (t === 'd') return (find(RECIPES, id) || [])[3] || f.n; if (t === 's') return (THINGS.find(x => x[0] === id) || [])[3] || f.n; if (t === 'p') { const a = world().animals.find(x => x.id === id), A = a && find(ANIMALS, a.k); return A ? A[7] : f.n; } if (t === 'a') return 'My picture'; return EN[id] || f.n; };
function foodsFor(A, w) {
  if (eatsVeg(A)) return CROPS.filter(c => w.basket[c[0]] > 0).map(c => ({ k: 'c:' + c[0], e: c[1], n: c[2], left: w.basket[c[0]] }))
    .concat(A[4] === 'pet' ? HAMS.filter(x => x[5] === 'hf').concat(THINGS.filter(x => HAMFRUIT.includes(x[0]))).filter(x => w.things[x[0]] > 0).map(x => ({ k: 's:' + x[0], e: x[1], n: x[2], left: w.things[x[0]] })) : []);
  return PRODUCTS.filter(p => w.pantry[p[0]] > 0 && !RN_NOFOOD.has(p[0])).map(p => ({ k: 'g:' + p[0], e: p[1], n: p[2], left: w.pantry[p[0]] }))
    .concat(RECIPES.filter(r => w.dishes[r[0]] > 0).map(r => ({ k: 'd:' + r[0], e: r[1], n: r[2], left: w.dishes[r[0]] })))
    .concat(THINGS.filter(x => x[5] === 'sf' && w.things[x[0]] > 0).map(x => ({ k: 's:' + x[0], e: x[1], n: x[2], left: w.things[x[0]] })));
}
function renderRanch() {
  const w = world(), now = Date.now(), c = coins();
  let html = w.animals.map((a, i) => {
    const A = find(ANIMALS, a.k); if (!A) return '';
    if (A[4] === 'farm') {
      const dur = A[6] * 60000; let st, bar = '', btn = '';
      if (a.q && a.q.left > 0) { st = `Making ${esc(prodEn(A[5]).toLowerCase())}… ${a.q.left} to go. <span class="zb">正在${prodVerb(A)}，還有 ${a.q.left} 個</span>`; bar = `<div class="meter"><i style="width:${(1 - a.q.left / a.q.total) * 100}%"></i></div>`; btn = `<button class="btn small green" data-feed="${i}">🥕 Feed more <span class="zh">再餵</span></button>`; }
      else if (!a.fedAt) { st = 'Hungry! Wants vegetables. <span class="zb">肚子餓了，想吃蔬菜</span>'; btn = `<button class="btn small green" data-feed="${i}">🥕 Feed <span class="zh">餵食</span></button>`; }
      else {
        const k = Math.min(1, (now - a.fedAt) / dur);
        if (k >= 1) { st = `${esc(prodEn(A[5]))} is ready! <span class="zb">${prodName(A[5])}好了！</span>`; btn = `<button class="btn small" data-get="${i}">${rnP(A[5])} Collect <span class="zh">拿${prodName(A[5])}</span></button>`; }
        else { st = `Full! Will ${prodVerbEn(A)} in ${fmtLeft(dur - (now - a.fedAt))}. <span class="zb">吃飽了，等一下${prodVerb(A)}</span>`; bar = `<div class="meter"><i style="width:${k * 100}%"></i></div>`; }
      }
      return `<div class="pen" data-i="${i}"><button class="ani" data-pet="${i}" aria-label="${A[7]}">${rnE(A)}</button><span class="st">${A[7]} <span class="zh">${A[2]}</span></span><span style="font-size:14px;font-weight:700">${st}</span>${bar}${btn}</div>`;
    }
    const happy = a.joy && now - a.joy < JOY_MS, home = w.houses.findIndex(h => h.items.some(it => it.k === 'p:' + a.id));
    return `<div class="pen pet" data-i="${i}"><button class="ani" data-pet="${i}" aria-label="${A[7]}">${A[1]}</button><span class="st">${A[7]} <span class="zh">${A[2]}</span>${happy ? ' 💕' : ''}</span><span style="font-size:14px;font-weight:700">${happy ? 'So happy! <span class="zh">好開心！</span>' : 'Wants a snack <span class="zh">想吃點心</span>'}${home >= 0 ? ' ・ Lives in the ' + HOUSE[w.houses[home].size].en.toLowerCase() : ''}</span><button class="btn small green" data-feed="${i}">${eatsVeg(A) ? '🥕' : '🍖'} Give a snack <span class="zh">給點心</span></button></div>`;
  }).join('');
  if (!w.animals.length) html = '<div class="card" style="grid-column:1/-1;font-weight:700;text-align:center">No animals yet. Buy your first one at the animal shop below!<span class="zb">還沒有動物。到下面的動物商店買第一隻吧！</span></div>';
  setHTML('pens', html); renderFeedAll(w); renderProc();
  const full = w.animals.length >= MAX_ANIMALS;
  const acard = A => `<div class="acard"><button class="hear" type="button" data-heara="${A[0]}" aria-label="Listen: ${A[7]}"><b>${rnE(A)}</b>${A[7]} 🔊<span class="aen">${A[2]}</span></button><small>${A[4] === 'farm' ? 'Eats vegetables, will ' + prodVerbEn(A) : eatsVeg(A) ? 'Pet. Eats vegetables and fruit' : 'Pet. Eats meat, eggs, milk or dishes'}<span class="zb">${A[4] === 'farm' ? '吃蔬菜，會' + prodVerb(A) : eatsVeg(A) ? '寵物，吃蔬菜和水果' : '寵物，吃肉、蛋、牛奶或料理'}</span></small><button class="buy" type="button" data-buya="${A[0]}" ${c >= A[3] && !full ? '' : 'disabled'}>💰 ${A[3]} Buy</button></div>`;
  setHTML('shop', `<div class="shopgrp">🥚 Farm animals make things for you <span class="zb">牧場動物：餵飽就會生產東西</span></div>${ANIMALS.filter(A => A[4] === 'farm').map(acard).join('')}<div class="shopgrp">💕 Pets keep you company <span class="zb">寵物：陪你玩，可以住進房子</span></div>${ANIMALS.filter(A => A[4] !== 'farm').map(acard).join('')}` + (full ? `<div style="grid-column:1/-1;font-weight:700">The ranch holds up to ${MAX_ANIMALS} animals.<span class="zb">牧場最多 ${MAX_ANIMALS} 隻動物喔</span></div>` : ''));
}
function hearts(i, e = '💕') { const pen = $('pens').querySelector(`.pen[data-i="${i}"]`); if (!pen) return; const h = document.createElement('span'); h.className = 'heart'; h.textContent = e; pen.appendChild(h); setTimeout(() => h.remove(), 1000); const a = pen.querySelector('.ani'); if (a) { a.classList.remove('bounce'); void a.offsetWidth; a.classList.add('bounce'); } }
$('pens').onclick = e => {
  const t = e.target.closest('button'); if (!t) return; const w = world();
  if (t.dataset.pet != null) { const i = +t.dataset.pet, A = find(ANIMALS, w.animals[i].k); S.tap(); hearts(i); rnTeach(A); return; }
  if (t.dataset.get != null) {
    const i = +t.dataset.get, a = w.animals[i], A = find(ANIMALS, a.k), n = A[5] === 'milk' ? 2 : 1;
    w.pantry[A[5]] = (w.pantry[A[5]] || 0) + n; a.fedAt = null; saveWorld(w); S.win(); confetti([find(PRODUCTS, A[5])[1]]); toast(`You got ${n} ${prodEn(A[5]).toLowerCase()}! It is in the kitchen.|拿到 ${n} 份${prodName(A[5])}！放進廚房了`); renderRanch(); rnSayP(A[5]); return;
  }
  if (t.dataset.feed != null) {
    const i = +t.dataset.feed, A = find(ANIMALS, w.animals[i].k), list = foodsFor(A, w);
    feedFor = i; $('feedTitle').innerHTML = `What will the ${A[7].toLowerCase()} eat? <span class="zb">要給${A[2]}吃什麼呢？</span>`;
    $('foods').innerHTML = list.length ? list.map(f => `<button data-food="${esc(f.k)}"><b>${f.e}</b>${esc(enName(f))} ×${f.left}<small class="zb">${f.n}</small></button>`).join('') : `<span style="font-weight:700;color:var(--soft)">${eatsVeg(A) ? (A[4] === 'pet' ? 'No food yet. Grow vegetables, or buy seeds and hay at the pet shop.<span class="zb">還沒有牠吃的東西，去田地種菜，或去小鎮寵物店買葵花子、乾草</span>' : 'No vegetables in your basket. Grow some first!<span class="zb">菜籃沒有蔬菜，先去田地種一些吧</span>') : 'No snacks yet. Cook a dish, or buy some at the butcher or bakery.<span class="zb">還沒有點心。去廚房做料理，或去小鎮的肉舖、麵包店買</span>'}</span>`;
    $('feedBox').hidden = false; $('feedBox').scrollIntoView({ behavior: 'smooth', block: 'center' }); S.tap();
  }
};
/* --- 一直餵：一次選 1～50 個食材，每生產一個等 1 秒，在背景進行、離開也繼續、每個都存檔 --- */
let feedPick = null; // { k, max, n }
const ranchPer = A => A[5] === 'milk' ? 2 : 1; // 每個食材做出幾個產品（跟以前一樣：牛奶 2，其他 1）
function ranchPick(k, have) {
  const max = Math.min(50, have), t = k[0], id = k.slice(2), f = t === 'c' ? find(CROPS, id) : null;
  feedPick = { k, max, n: Math.min(max, feedPick && feedPick.k === k ? feedPick.n : 1) };
  const w = world(), A = find(ANIMALS, w.animals[feedFor].k), e = f ? f[1] : '🍽️';
  $('foods').innerHTML = `<div style="width:100%"><div style="font-weight:800">${e} How many will the ${esc(A[7].toLowerCase())} eat? <span class="zb">要餵幾個？你有 ${have} 個，一次最多 50</span></div>
    <div style="display:flex;align-items:center;gap:8px;margin:8px 0"><button type="button" class="btn small ghost" data-fp="-1" aria-label="Less">−</button><input type="range" id="fpR" min="1" max="${max}" value="${feedPick.n}" style="flex:1" aria-label="How many"><button type="button" class="btn small ghost" data-fp="1" aria-label="More">+</button><input type="number" id="fpN" min="1" max="${max}" step="1" inputmode="numeric" value="${feedPick.n}" style="width:76px;font:inherit;font-weight:800;padding:6px;border:2px solid #cfd8dc;border-radius:10px"></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${[1, 10, 25, 50].filter(n => n <= max).map(n => `<button type="button" class="btn small ghost" data-fp="=${n}">${n}</button>`).join('')}<button type="button" class="btn small ghost" data-fp="=${max}">Max ${max}</button></div>
    <p class="zb" id="fpInfo" style="margin:8px 0"></p>
    <div style="display:flex;gap:8px"><button type="button" class="btn green" data-fp="go">🥕 Feed <span id="fpGo"></span> <span class="zh">餵食</span></button><button type="button" class="btn ghost" data-fp="back">Back <span class="zh">回上一步</span></button></div></div>`;
  fpSync();
}
function fpSync() {
  if (!feedPick || !$('fpR')) return; const n = feedPick.n, w = world(), A = find(ANIMALS, (w.animals[feedFor] || {}).k || ''); if (!A) return;
  $('fpR').value = n; if (+$('fpN').value !== n) $('fpN').value = n; $('fpGo').textContent = '×' + n;
  const prod = n * ranchPer(A); $('fpInfo').textContent = `${n} 個食材會做出 ${prod} 個${prodName(A[5])}，每個等 1 秒，大約 ${prod} 秒（可以離開，在背景做）`;
}
function fpSet(n) { if (!feedPick) return; n = Math.round(+n); if (!(n >= 1)) n = 1; feedPick.n = Math.min(feedPick.max, n); fpSync(); }
function ranchStart(i, k, n) {
  const w = world(), a = w.animals[i], A = a && find(ANIMALS, a.k); if (!A) return;
  const t = k[0], id = k.slice(2), store = t === 'c' ? w.basket : t === 'g' ? w.pantry : t === 's' ? w.things : w.dishes;
  n = Math.min(n, 50, store[id] || 0); if (!(n >= 1)) { S.no(); return toast('Not enough food.|食材不夠了'); }
  store[id] -= n; const add = n * ranchPer(A);
  if (a.q && a.q.left > 0) { a.q.left += add; a.q.total += add; } else a.q = { left: add, total: add, at: Date.now() };
  saveWorld(w); S.ok(); feedPick = null; feedFor = null; $('feedBox').hidden = true; renderRanch(); hearts(i, '😋');
  toast(`The ${A[7].toLowerCase()} ate ${n}! It will make ${add} ${prodEn(A[5]).toLowerCase()}.|${A[2]}吃了 ${n} 個！會做出 ${add} 個${prodName(A[5])}，每個 1 秒`);
}
function ranchTick() { // 每秒檢查：每隻動物、釣魚池每 1 秒做出 1 個產品，馬上存檔（關掉頁面再回來也會補上）
  const now = Date.now(), w = world(); let fin = [], any = false;
  for (const a of w.animals) {
    if (!a.q || !(a.q.left > 0)) continue;
    const A = find(ANIMALS, a.k); if (!A) { delete a.q; any = true; continue; }
    const n = Math.min(a.q.left, Math.floor((now - a.q.at) / 1000)); if (n < 1) continue;
    w.pantry[A[5]] = (w.pantry[A[5]] || 0) + n; a.q.left -= n; a.q.at += n * 1000; any = true;
    if (a.q.left <= 0) { fin.push([A, a.q.total]); delete a.q; }
  }
  let pondFin = null;
  const P = w.pond;
  if (P && P.q && P.q.left > 0) {
    const n = Math.min(P.q.left, Math.floor((now - P.q.at) / 1000));
    if (n >= 1) { for (let i = 0; i < n; i++) { const x = pondRoll(); w.pantry[x[0]] = (w.pantry[x[0]] || 0) + 1; P.q.got[x[0]] = (P.q.got[x[0]] || 0) + 1; P.seen = P.seen || {}; P.seen[x[0]] = (P.seen[x[0]] || 0) + 1; }
      P.q.left -= n; P.q.at += n * 1000; any = true; if (P.q.left <= 0) { pondFin = P.q; delete P.q; } }
  }
  if (!any) return; saveWorld(w);
  if (fin.length > 1) { const got = {}; fin.forEach(([A, tot]) => (got[A[5]] = (got[A[5]] || 0) + tot)); const L = Object.entries(got); S.win(); confetti(L.slice(0, 6).map(([k]) => find(PRODUCTS, k)[1]).concat('✨')); toast(`Your animals finished! ${L.slice(0, 4).map(([k, n]) => n + ' ' + prodEn(k).toLowerCase()).join(', ')}${L.length > 4 ? ' and more' : ''}.|動物們做好了！${L.slice(0, 5).map(([k, n]) => n + ' 個' + prodName(k)).join('、')}${L.length > 5 ? `，一共 ${L.length} 種` : ''}，都放進廚房了`); }
  else fin.forEach(([A, tot]) => { S.win(); confetti([find(PRODUCTS, A[5])[1], '✨']); toast(`The ${A[7].toLowerCase()} made ${tot} ${prodEn(A[5]).toLowerCase()}! It is in the kitchen.|${A[2]}做好 ${tot} 個${prodName(A[5])}了！放進廚房了`); });
  if (pondFin) { const top = Object.entries(pondFin.got).map(([k, n]) => [SEA.find(x => x[0] === k), n]).sort((a, b) => b[0][4] - a[0][4]).slice(0, 4); S.win(); confetti(top.map(t => t[0][1]).concat('✨')); toast(`You caught ${pondFin.total} seafood! ${top.map(t => t[0][3] + ' ×' + t[1]).join(', ')}|釣到 ${pondFin.total} 個海鮮！${top.map(t => t[0][2] + ' ×' + t[1]).join('、')}`); pondDirty = true; }
  if (!$('f-ranch').hidden && $('f-ranch').offsetParent !== null) renderRanch();
  if (!$('f-pond').hidden && $('f-pond').offsetParent !== null) renderPond();
}
