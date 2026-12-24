/* 【town/shop-page.js】商店頁：打開商店、買東西、買多少 */
function placeHead(e, zh, en, key) { return `<div class="row" style="margin-bottom:10px"><button class="btn ghost small" id="placeBack">⬅️ Town <span class="zh">回小鎮</span></button><strong style="font-size:22px">${e} ${esc(en)} <span class="zh">${zh}</span></strong><button class="btn ghost small" data-say="${key}" data-en="${esc(en)}" data-zh="${esc(zh)}" data-e="${e}" aria-label="Listen">🔊</button></div>`; }
function showPlace(html, keep) { $('townView').hidden = true; $('placeView').hidden = false; $('placeView').innerHTML = html; if (!keep) window.scrollTo(0, 0); }
// 買越多越便宜（種子和商店都一樣）：[幾個以上, 打幾 % off]
const BULK = [[50, 30], [30, 25], [20, 20], [10, 15], [5, 10]];
const bulkOff = n => (BULK.find(b => n >= b[0]) || [0, 0])[1];
const bulkTot = (p, n) => Math.max(1, Math.round(p * n * (100 - bulkOff(n)) / 100));
const zheZh = off => { const z = 100 - off; return z % 10 ? z + ' 折' : z / 10 + ' 折'; }; // 10% off = 9 折
const BULK_EN = 'Buy more, save more! 5 or more: 10% off. 10 or more: 15% off. 20 or more: 20% off. 30 or more: 25% off. 50: 30% off.';
const BULK_ZH = u => `買越多越便宜：5 ${u}以上打 9 折，10 ${u}以上 85 折，20 ${u}以上 8 折，30 ${u}以上 75 折，50 ${u} 7 折。`;
let buyQty = 1;
const stackable = it => it[5] !== 'h' && it[5] !== 'a';
function qtyBar(where) {
  return `<div class="qtybar" data-qw="${where}"><span class="ql"><b>How many?</b> <span class="zh">要買幾個？</span></span>${[1, 5, 10, 20].map(n => `<button data-bq="${n}" data-bqw="${where}" aria-pressed="${n === buyQty}">${n}${bulkOff(n) ? `<small>${bulkOff(n)}% off</small>` : ''}</button>`).join('')}<span class="qh">Buy more, save more!<span class="zb">買越多越便宜：5 個以上打 9 折，10 個以上 85 折，20 個以上 8 折</span></span></div>`;
}
const savedMsg = (n, p, tot) => (n > 1 && p * n > tot ? ` You saved ${p * n - tot} coins!|` : '|');
let curShop = null;
function ownCount(it) { const w = world(), k = it[0]; if (it[5] === 'c') return w.basket[k] || 0; if (it[5] === 'g') return w.pantry[k] || 0; if (it[5] === 'a') return w.animals.filter(a => a.k === k).length; return (w.things || {})[k] || 0; }
function openShop(id, keep) {
  if (!keep || curShop !== id) buyQty = 1; curShop = id; const S2 = shopOf(id), c = coins(), many = S2[5].some(stackable);
  const qOf = it => (stackable(it) ? buyQty : 1), tOf = it => bulkTot(it[4], qOf(it));
  showPlace(placeHead(S2[1], S2[2], S2[3], 'shop_' + id) + `<p class="lead">Buy things with coins. Tap a picture to hear the English. You have 💰 ${c} coins.<span class="zb">用金幣買東西。點商品圖或名字可以聽英文。你有 ${c} 金幣。</span></p>${many ? qtyBar('shop') : ''}<div class="goods">${S2[5].map(it => `<div class="good"><button class="pic" data-say="${it[0]}" data-en="${esc(it[3])}" data-zh="${esc(it[2])}" data-e="${it[1]}" aria-label="Listen">${it[1]}</button><strong>${esc(it[3])}</strong><span class="en">${it[2]}</span><span class="have">You have ${ownCount(it)} <span class="zh">已經有</span></span>${it[5] === 'h' && ownCount(it) ? '<button class="btn small ghost" disabled>✅ Got it <span class="zh">有了</span></button>' : `<button class="btn small" data-buy="${it[0]}" ${c >= tOf(it) ? '' : 'disabled'}>💰 ${tOf(it)} Buy${qOf(it) > 1 ? ' ×' + qOf(it) : ''} <span class="zh">買${qOf(it) > 1 ? ' ' + qOf(it) + ' 個' : ''}</span></button>`}</div>`).join('')}</div>${id === 'petshop' ? '<p style="text-align:center;margin-top:12px"><button class="btn green" id="goPetRoom">🐹 Go to the pet room <span class="zb">去寵物房看三線鼠</span></button></p>' : ''}`
    + `<p class="lead" style="margin-top:12px">${{
 cars: `Your new ride parks in your house under “🛍️ Bought”. Tap a car to hear its name, and tap a card below to learn what it does.<span class="zb">買的車會停在房子的「🛍️ 買的」裡。點車子聽名字，點下面的卡片學它是做什麼用的。</span>`,
 fruit: `Vegetables go in your farm basket for cooking or feeding animals. Fruit can go in your house or feed your pets.<span class="zb">蔬菜會放進農場的菜籃，可以做料理或餵動物；水果可以擺進房子，也可以餵寵物。</span>`,
 meat: `Meat, eggs and milk go to your kitchen for cooking.<span class="zb">買的肉、蛋、牛奶會放進廚房，可以做料理。</span>`,
 petshop: `New pets live at your ranch, and can move into your house. Hamsters, rabbits, hedgehogs, turtles and parrots play in the pet room. Their food and toys go there too.<span class="zb">買的寵物會住進牧場，也可以搬進房子。三線鼠、兔子、刺蝟、烏龜、鸚鵡會到小鎮的寵物房玩，吃的、喝的、玩的東西也會放進寵物房。</span>`,
 world: `Food from around the world! Everything you buy here goes to your kitchen for cooking.<span class="zb">世界各國的食材都在這裡！買的東西會放進廚房，可以做各國料理。</span>`,
 super: `Rice, noodles, cheese, butter and honey go to your kitchen. Juice and tea can go in your house.<span class="zb">米、麵條、起司、奶油、蜂蜜會放進廚房做料理；果汁和茶可以擺進房子。</span>`,
 bakery: `Snacks can go in your house, or feed your cats and dogs.<span class="zb">點心可以擺進房子，也可以餵貓咪狗狗。</span>`,
 icecream: `Snacks can go in your house, or feed your cats and dogs.<span class="zb">點心可以擺進房子，也可以餵貓咪狗狗。</span>`
}[id] || `Find what you bought in your house under “🛍️ Bought” and put it in a room.<span class="zb">買的東西可以在房子的「🛍️ 買的」裡找到，擺進房間。</span>`}</p>`, keep);
  if (id === 'cars') carFacts();
  if (id !== 'snack') tkMount(id);
}
async function buyShopItem(k) {
  const S2 = shopOf(curShop), it = S2[5].find(x => x[0] === k); if (!it) return;
  if (it[5] === 'a') { await buyAnimal(k); return openShop(curShop, true); }
  if (it[5] === 'h' && ownCount(it)) return toast(`You already have this.|已經有${it[2]}了`);
  const n = stackable(it) ? buyQty : 1, tot = bulkTot(it[4], n);
  if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins. Play learning games to earn coins!|還需要 ${tot - coins()} 金幣，去學習遊戲賺金幣吧`); }
  addLed('shop', { coin: -tot }, k); const w = world();
  if (it[5] === 'c') w.basket[k] = (w.basket[k] || 0) + n; else if (it[5] === 'g') w.pantry[k] = (w.pantry[k] || 0) + n; else { w.things = w.things || {}; w.things[k] = (w.things[k] || 0) + n; if (it[5] === 'h') prAddGear(w, k); }
  saveWorld(w); S.ok(); confetti([it[1], '✨']); toast(`You bought ${n > 1 ? n + ' × ' : ''}${it[3]}!${savedMsg(n, it[4], tot)}買到${n > 1 ? ' ' + n + ' 個' : ''}${it[2]}了！${n > 1 && it[4] * n > tot ? `省了 ${it[4] * n - tot} 金幣` : ''}${it[5] === 'h' ? `已經放進${ppRoomNameFor(w)}` : ''}`); if (curShop === 'snack') openFunPark(true); else openShop(curShop, true); teach({ e: it[1], n: it[2], en: it[3], sor: k });
}
