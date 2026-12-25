/* 【market/market.js】農夫市集：賣價、海鮮清單、買賣 */
/* ===== 農夫市集：農場的東西可以賣、可以買 ===== */
const SELLP = {
 wheat: 12,
 soybean: 12,
 sweetpot: 12,
 groundnut: 14,
 scane: 16,
 teaplant: 18,
 shiitake: 14,
 cotton: 18,
 cacao: 25,
 paddy: 12,
 carrot: 10,
 cabbage: 10,
 tomato: 12,
 berry: 15,
 corn: 12,
 eggplant: 12,
 pumpkin: 20,
 melon: 25,
 cucumber: 10,
 onion: 10,
 broccoli: 12,
 potato: 12,
 egg: 10,
 duckegg: 12,
 gooseegg: 15,
 milk: 12,
 honey: 20,
 meat: 15,
 chicken: 17,
 salmon: 20,
 sausage: 15,
 shrimp: 20,
 rice: 10,
 noodles: 10,
 cheese: 15,
 butter: 12,
 wool: 18,
 goatmilk: 14
};
// 海鮮：這裡是最早的 13 種，其他的在 kitchen/more-dishes.js、kitchen/seafood.js。釣魚池釣得到（3 個蔬菜換 1 個，隨機），市集的海鮮攤也有賣。常見 50 左右、少見 90～110、稀有 150～200，都比西瓜汁（40）貴
const SEA = [['mackerel', '🐟', '鯖魚', 'Mackerel', 50, 0], ['milkfish', '🐟', '虱目魚', 'Milkfish', 50, 0], ['sardine', '🐟', '沙丁魚', 'Sardine', 50, 0], ['mussel', '🦪', '淡菜', 'Mussel', 55, 0],
  ['seabass', '🐟', '鱸魚', 'Sea bass', 90, 1], ['bluecrab', '🦀', '花蟹', 'Blue crab', 100, 1], ['scallop', '🐚', '干貝', 'Scallop', 95, 1], ['eel', '🐟', '鰻魚', 'Eel', 110, 1], ['flounder', '🐟', '比目魚', 'Flounder', 100, 1],
  ['snapper', '🐠', '紅鯛魚', 'Red snapper', 150, 2], ['abalone', '🐚', '鮑魚', 'Abalone', 160, 2], ['rocklobster', '🦞', '岩龍蝦', 'Rock lobster', 180, 2], ['tuna', '🐟', '黑鮪魚', 'Bluefin tuna', 200, 2]];
const SEA_TIER = ['Common 常見', 'Uncommon 少見', 'Rare 稀有'], POND_COST = 500, POND_FOOD = 3;
PRODUCTS.push(...SEA.map(x => [x[0], x[1], x[2]])); SEA.forEach(x => { EN[x[0]] = x[3]; SELLP[x[0]] = x[4]; });
const dishPrice = r => Math.round(Object.entries(r[4]).reduce((t, [k, n]) => t + (SELLP[k] || 10) * n, 0) * 1.5 / 5) * 5;
const MARKET_BUY = CROPS.map(c => c[0]).concat(['egg', 'duckegg', 'gooseegg', 'milk', 'goatmilk', 'honey', 'rice', 'noodles', 'cheese', 'butter', 'wool']); // 料理要用的食材：蔬果蛋奶米麵在市集，肉和海鮮在肉舖
let mktTab = 'sell';
function openMarket(keep) {
  if (!keep) buyQty = 1; const w = world(), c = coins();
  const sell = CROPS.filter(x => w.basket[x[0]] > 0).map(x => ({ k: 'c:' + x[0], e: x[1], n: x[2], en: EN[x[0]], left: w.basket[x[0]], p: SELLP[x[0]] || 10 }))
    .concat(PRODUCTS.filter(x => w.pantry[x[0]] > 0).map(x => ({ k: 'g:' + x[0], e: x[1], n: x[2], en: EN[x[0]], left: w.pantry[x[0]], p: SELLP[x[0]] || 10 })))
    .concat(RECIPES.filter(r => w.dishes[r[0]] > 0).map(r => ({ k: 'd:' + r[0], e: r[1], n: r[2], en: r[3], left: w.dishes[r[0]], p: dishPrice(r) })));
  const buy = MARKET_BUY.map(k => { const C = find(CROPS, k), x = C || find(PRODUCTS, k); return { k: (C ? 'c:' : 'g:') + k, e: x[1], n: x[2], en: EN[k], p: (SELLP[k] || 10) * 2, left: (C ? w.basket[k] : w.pantry[k]) || 0 }; });
  const seaBuy = mktTab === 'sea' ? seaList().map(x => ({ k: 'g:' + x[0], e: x[1], n: x[2], en: EN[x[0]], p: SELLP[x[0]] * 2, left: (w.pantry[x[0]] || 0) + (SEA_THING.includes(x[0]) ? (w.things || {})[x[0]] || 0 : 0) })) : [];
  const card = (it, sl) => `<div class="good"><button class="pic" data-say="${it.k.slice(2)}" data-en="${esc(it.en)}" data-zh="${esc(it.n)}" data-e="${it.e}" aria-label="Listen">${it.k[0] === 'c' ? cropE(it.k.slice(2), it.e) : kcE(it.k.slice(2), it.e)}</button><strong>${esc(it.en)}</strong><span class="en">${it.n}</span><span class="have">You have ${it.left} <span class="zh">有</span></span>`
    + (sl ? `<button class="btn small green" data-sell="${it.k}">Sell 1 +${it.p} 💰 <span class="zh">賣</span></button>${it.left > 1 ? `<button class="btn small ghost" data-sellall="${it.k}">Sell all +${it.p * it.left} 💰 <span class="zh">全部賣</span></button>` : ''}` : `<button class="btn small" data-mbuy="${it.k}" ${c >= bulkTot(it.p, buyQty) ? '' : 'disabled'}>💰 ${bulkTot(it.p, buyQty)} Buy${buyQty > 1 ? ' ×' + buyQty : ''} <span class="zh">買${buyQty > 1 ? ' ' + buyQty + ' 個' : ''}</span></button>`) + '</div>';
  showPlace(placeHead('🧺', '農夫市集', 'Farmers market', 'market') + `<p class="lead">Sell vegetables, eggs, milk and dishes for coins! You can buy ingredients too. You have 💰 ${c} coins.<span class="zb">把田地種的菜、牧場的蛋和牛奶、廚房做的料理拿來賣，換金幣！也可以用金幣買食材。</span></p>`
    + `<div class="tabs mtabs"><button data-mtab="sell" aria-pressed="${mktTab === 'sell'}">💰 Sell <span class="zh">賣東西</span></button><button data-mtab="buy" aria-pressed="${mktTab === 'buy'}">🛒 Buy <span class="zh">買東西</span></button><button data-mtab="sea" aria-pressed="${mktTab === 'sea'}">🐟 Seafood <span class="zh">海鮮攤</span></button></div>`
    + (mktTab === 'sell' ? (sell.length ? `<div class="goods">${sell.map(x => card(x, 1)).join('')}</div>` : '<div class="card" style="font-weight:700;text-align:center">Nothing to sell yet. Grow vegetables, get eggs and milk, or cook a dish!<span class="zb">還沒有東西可以賣。去田地種菜、到牧場拿蛋和牛奶，或在廚房做料理吧！</span></div>') : mktTab === 'sea' ? `<p class="lead">Pick any seafood you like. You can also catch them in your fishing pond!<span class="zb">想吃哪一種海鮮都買得到，也可以去農場的釣魚池自己釣。買了會放進廚房。</span></p>` + seaTabs() + qtyBar('mkt') + `<div class="goods seagoods${seaCat === 'fish' ? ' seafish' : ''}">${seaBuy.map(x => card(x, 0)).join('')}</div>` : qtyBar('mkt') + `<div class="goods">${buy.map(x => card(x, 0)).join('')}</div>`)
    + '<p class="lead" style="margin-top:12px">You sell for half the buying price. Dishes sell for more than ingredients, so cook first!<span class="zb">賣的價錢是買的一半。料理賣得比食材貴，做成料理再賣最划算！</span></p>', keep);
}
function marketDo(b) {
  if (b.dataset.mtab) { S.tap(); mktTab = b.dataset.mtab; openMarket(true); const s2 = mktTab === 'sell'; if (mktTab === 'sea') return teach({ e: '🐟', n: '海鮮攤', en: 'Seafood', sor: 'seafood' }); return teach({ e: s2 ? '💰' : '🛒', n: s2 ? '賣' : '買', en: s2 ? 'Sell' : 'Buy', sor: mktTab }); }
  const w = world();
  if (b.dataset.sell || b.dataset.sellall) {
    const k = b.dataset.sell || b.dataset.sellall, t = k[0], id = k.slice(2), store = t === 'c' ? w.basket : t === 'g' ? w.pantry : w.dishes, have = store[id] || 0; if (!have) return;
    const r = t === 'd' && find(RECIPES, id), p = r ? dishPrice(r) : (SELLP[id] || 10), n = b.dataset.sellall ? have : 1;
    store[id] = have - n; saveWorld(w); addLed('sell', { coin: p * n }, id); S.win(); confetti(['💰', '🪙', '✨']); toast(`Sold ${n}! You got ${p * n} coins!|賣了 ${n} 個，拿到 ${p * n} 金幣！`); openMarket(true);
    return teach({ e: '💰', n: '賣', en: 'Sell', sor: 'sell' });
  }
  if (b.dataset.mbuy) {
    const k = b.dataset.mbuy, t = k[0], id = k.slice(2), p = (SELLP[id] || 10) * 2, n = buyQty, tot = bulkTot(p, n);
    if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins.|還需要 ${tot - coins()} 金幣`); }
    addLed('market', { coin: -tot }, id); const store = t === 'c' ? w.basket : w.pantry; store[id] = (store[id] || 0) + n; saveWorld(w); S.ok(); toast(`You got ${n > 1 ? n + ' of them' : 'it'}!${savedMsg(n, p, tot)}買到${n > 1 ? ' ' + n + ' 個' : ''}了！${n > 1 && p * n > tot ? `省了 ${p * n - tot} 金幣` : ''}`); openMarket(true); return teach(itemInfo(k));
  }
}
