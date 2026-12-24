/* 【biz/biz.js】我的店：學做生意；銀行 */
/* ===== 我的店：學做生意（進貨、訂價、客人、天氣、利潤、廣告、幫手、評價、借錢、開分店） ===== */
// 商品：[代號, 圖, 中文, 英文, 成本, 客人覺得合理的價錢, 放久會怎樣（p 當天壞掉、h 壞一半、k 不會壞）, 自己的哪裡有（basket / pantry）]
const BIZ = {
  juice: [
 '🧃',
 '果汁攤',
 'Juice stand',
 150,
 10,
 [['orangejuice', '🍊', '柳橙汁', 'Orange juice', 3, 7, 'p'], ['lemonade', '🍋', '檸檬汁', 'Lemonade', 2, 6, 'p'], ['applejuice', '🧃', '蘋果汁', 'Apple juice', 3, 7, 'p'], ['watermelonjuice', '🍉', '西瓜汁', 'Watermelon juice', 4, 9, 'p']],
 { hot: 1.7, sunny: 1.2, cloudy: 1, rainy: .5, cold: .4 },
 '熱天很好賣，冷天和下雨天客人少。賣不完的會留在店裡，下次再賣。'
],
  snack: [
 '🍪',
 '點心攤',
 'Snack stall',
 150,
 10,
 [['cookie', '🍪', '餅乾', 'Cookie', 2, 5, 'h'], ['donut', '🍩', '甜甜圈', 'Donut', 3, 7, 'h'], ['cupcake', '🧁', '杯子蛋糕', 'Cupcake', 4, 9, 'h'], ['pretzel', '🥨', '蝴蝶餅', 'Pretzel', 2, 5, 'h']],
 { hot: .9, sunny: 1.1, cloudy: 1, rainy: .8, cold: 1.2 },
 '什麼天氣都有人買。賣不完的會留在店裡，下次再賣。'
],
  ice: ['🍦', '冰品車', 'Ice cream truck', 200, 10, [['icecream', '🍦', '冰淇淋', 'Ice cream', 3, 8, 'p'], ['shavedice', '🍧', '刨冰', 'Shaved ice', 3, 8, 'p'], ['sundae', '🍨', '聖代', 'Sundae', 5, 12, 'p']], { hot: 2, sunny: 1.3, cloudy: .8, rainy: .3, cold: .2 }, '越熱越好賣，冷天幾乎沒人買。賣不完的會留在店裡，下次再賣。'],
  rain: ['☂️', '雨具小舖', 'Rain gear shop', 200, 10, [['umbrella', '☂️', '雨傘', 'Umbrella', 12, 25, 'k'], ['raincoat', '🧥', '雨衣', 'Raincoat', 10, 22, 'k'], ['boots', '👢', '雨鞋', 'Boots', 15, 30, 'k']], { hot: .2, sunny: .3, cloudy: .8, rainy: 2.4, cold: .7 }, '下雨天大賣，晴天幾乎沒人買。賣不完的會留在店裡，下次再賣。'],
  veg: [
 '🥕',
 '蔬菜攤',
 'Vegetable stand',
 150,
 10,
 [['carrot', '🥕', '紅蘿蔔', 'Carrot', 2, 5, 'h', 'basket'], ['cabbage', '🥬', '高麗菜', 'Cabbage', 2, 5, 'h', 'basket'], ['tomato', '🍅', '番茄', 'Tomato', 3, 6, 'h', 'basket'], ['corn', '🌽', '玉米', 'Corn', 3, 6, 'h', 'basket']],
 { hot: 1, sunny: 1, cloudy: 1, rainy: .8, cold: 1 },
 '可以把自己田裡種的菜拿來賣，不用花錢進貨；不夠再向批發商買。賣不完的會留在店裡，下次再賣。'
],
  farm: [
 '🥚',
 '農產品攤',
 'Farm stand',
 200,
 10,
 [
  ['egg', '🥚', '雞蛋', 'Egg', 4, 9, 'h', 'pantry'],
  ['duckegg', '🥚', '鴨蛋', 'Duck egg', 5, 11, 'h', 'pantry'],
  ['milk', '🥛', '牛奶', 'Milk', 5, 11, 'p', 'pantry'],
  ['goatmilk', '🥛', '羊奶', 'Goat milk', 6, 13, 'p', 'pantry'],
  ['wool', '🧶', '羊毛', 'Wool', 8, 18, 'k', 'pantry'],
  ['honey', '🍯', '蜂蜜', 'Honey', 8, 18, 'k', 'pantry']
 ],
 { hot: 1, sunny: 1.1, cloudy: 1, rainy: .8, cold: 1.1 },
 '把牧場的雞、鴨、牛、羊、蜜蜂生產的東西拿來賣，自己生產的不用成本。賣不完的會留在店裡，下次再賣。'
]
};
const BIZ_TYPES = Object.keys(BIZ);
const WEATHER = { hot: ['🥵', '很熱', 'Hot'], sunny: ['☀️', '晴天', 'Sunny'], cloudy: ['☁️', '陰天', 'Cloudy'], rainy: ['🌧️', '下雨', 'Rainy'], cold: ['🥶', '很冷', 'Cold'] };
const BIZ_WORDS = [
 ['biz_price', '💲', '價錢', 'Price'],
 ['biz_cost', '📦', '成本', 'Cost'],
 ['biz_revenue', '💵', '營收', 'Revenue'],
 ['biz_profit', '📈', '利潤', 'Profit'],
 ['biz_customer', '🙋', '客人', 'Customer'],
 ['biz_rent', '🏠', '租金', 'Rent'],
 ['biz_inventory', '🗃️', '庫存', 'Inventory'],
 ['biz_supplier', '🚚', '批發商', 'Supplier'],
 ['biz_soldout', '🚫', '賣完了', 'Sold out'],
 ['biz_ad', '📣', '廣告', 'Advertisement'],
 ['biz_helper', '🧑‍🍳', '幫手', 'Helper'],
 ['biz_wage', '💰', '薪水', 'Wage'],
 ['biz_review', '⭐', '評價', 'Review'],
 ['biz_competitor', '🦊', '對手', 'Competitor'],
 ['biz_bank', '🏦', '銀行', 'Bank'],
 ['biz_loan', '🤝', '借款', 'Loan'],
 ['biz_interest', '💹', '利息', 'Interest'],
 ['biz_boss', '🧑‍💼', '老闆', 'Boss'],
 ['biz_open', '🟢', '營業中', 'Open'],
 ['biz_closed', '🔴', '休息中', 'Closed'],
 ['biz_discount', '🏷️', '打折', 'Discount'],
 ['biz_deposit', '📥', '存錢', 'Deposit'],
 ['biz_withdraw', '📤', '領錢', 'Withdraw'],
 ['biz_savings', '🐷', '存款', 'Savings'],
 ['biz_balance', '⚖️', '餘額', 'Balance'],
 ['biz_passbook', '📒', '存摺', 'Passbook']
];
const BIZ_MAXSHOP = 10, bizFee = (B, n, pro) => pro ? B[3] * (n + 1) : (n < 3 ? 0 : 100 * (n - 2)), // 開店費：進階版第 n+1 家 = 基本費×(n+1)；簡單版前 3 家免費，第 4 家起 100、200、300…
   BIZ_SIGN = [0, 100, 200], AD_COST = 20, HELPER_WAGE = 15, LOAN_RATE = .1, LOAN_DAYS = 3;
const BIZ_CUST = ['🐶', '🐱', '🐰', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐹', '🦉'];
const BIZ_GOALS = [
 ['open', '開第一家店', s => s.shops.length >= 1, 'Open your first shop'],
 ['sold10', '賣出 10 個東西', s => (s.sold || 0) >= 10, 'Sell 10 things'],
 ['profit', '第一次賺錢（利潤比 0 多）', s => (s.best || 0) > 0, 'Make a profit for the first time'],
 ['p200', '總利潤到 200', s => (s.profit || 0) >= 200, 'Reach 200 total profit'],
 ['star4', '有一家店評價到 4 顆星', s => s.shops.some(x => x.rep >= 4), 'Get a 4-star review'],
 ['two', '開第二家店', s => s.shops.length >= 2, 'Open a second shop'],
 ['loan', '跟銀行借錢，而且還清', s => (s.repaid || 0) >= 1, 'Take a loan and pay it back'],
 ['save100', '銀行存款到 100 金幣', () => bankBal() >= 100, 'Save 100 coins in the bank'],
 ['three', '開第三家店', s => s.shops.length >= 3, 'Open a third shop'],
 ['p1000', '總利潤到 1000', s => (s.profit || 0) >= 1000, 'Reach 1000 total profit']
];
const BIZ_TITLES = [[0, '🧒', '小老闆', 'Little boss'], [2, '🧑‍🍳', '店長', 'Shop manager'], [5, '🧑‍💼', '大老闆', 'Big boss'], [8, '🏆', '企業家', 'Entrepreneur']];
const bizOf = w => (w.biz = w.biz || { mode: null, shops: [], days: 0, sold: 0, profit: 0, best: 0, repaid: 0, loan: null });
const bizItem = (type, k) => BIZ[type][5].find(i => i[0] === k);
const todayKey = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
// 營業次數：每讀完一本英文繪本（pb_books）換一次，不限總數。第一次打開時只記下目前讀過幾本，之前讀的不算。
const bookReads = () => Object.values(get('pb_books', {}) || {}).reduce((a, r) => a + ((r && r.n) || 0), 0);
// 營業券的基準和已用張數存在孩子的小鎮存檔（kg_world.biz）裡，跟著孩子帳號走，不是跟著裝置
const bizBk = () => { const w = world(), s = bizOf(w); if (typeof s.bk0 !== 'number') { s.bk0 = bookReads(); s.bkUsed = 0; saveWorld(w); } return s; };
const bizCredits = () => { const b = bizBk(); return Math.max(0, bookReads() - b.bk0 - (b.bkUsed || 0)); };
const goBooks = () => { try { window.top.location.href = '/phonics-word-game/books/'; } catch (e) { location.href = '/phonics-word-game/books/'; } };
const bizRunsToday = () => Object.values(ledger()).filter(e => e.why === 'bizday' && e.t && new Date(e.t).toDateString() === new Date().toDateString()).length;
const goalsDone = () => new Set(Object.values(ledger()).filter(e => e.why === 'bizgoal').map(e => e.ref));
const bizTitle = n => BIZ_TITLES.filter(t => n >= t[0]).pop();
const stars = r => '⭐'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const easyPrice = (it, lv) => Math.max(1, Math.round(it[5] * .4) + lv - 1); // 簡單版：便宜、剛好、貴差 1 金幣
let bizView = 'home', bizShop = 0, bizPlan = null, bizRun = null;
function wordBtn(x, cls) { return `<button${cls ? ` class="${cls}"` : ''} data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${x[1]}">${x[1]} ${esc(x[3])} <small>${x[2]}</small></button>`; }
const BW = k => BIZ_WORDS.find(x => x[0] === 'biz_' + k);
function checkGoals(s) {
  const done = goalsDone(); let got = 0;
  for (const g of BIZ_GOALS) if (!done.has(g[0]) && g[2](s)) { addLed('bizgoal', { gem: 2 }, g[0]); got++; toast(`🏅 Goal done: ${g[3]}! You get 2 gems.|完成目標：${g[1]}！送你 2 顆寶石`); }
  if (got) confetti(['🏅', '💎', '✨']);
}
function forecast() { const r = Math.random(); return r < .2 ? 'hot' : r < .45 ? 'sunny' : r < .65 ? 'cloudy' : r < .85 ? 'rainy' : 'cold'; }
function openBiz(keep) {
  const w = world(), s = bizOf(w);
  if (!s.mode) {
    showPlace(placeHead('💼', '我的店', 'My shop', 'myshop') + `<p class="lead">Open your own shop and learn business! Pick a way to play (you can change it later):<span class="zb">在這裡可以開自己的店，學怎麼做生意！先選一種玩法（之後可以換）：</span></p><div class="bizpick"><button class="btn green" data-bizmode="easy">🌱 Easy <span class="zh">簡單版</span><small>Just pick a price and open. No costs to count. Good for younger kids.<span class="zb">只要選價錢、開門賣東西，不用算成本。適合年紀小的小朋友。</span></small></button><button class="btn blue" data-bizmode="pro">🚀 Pro <span class="zh">進階版</span><small>Buy stock, pay rent, set prices, and count revenue, cost and profit. Plus ads, helpers, reviews, a rival and bank loans.<span class="zb">要進貨、付租金、自己訂價錢，算營收、成本和利潤；還有廣告、幫手、評價、對手和銀行借錢。</span></small></button></div>`, keep);
    return;
  }
  if (bizView === 'shop' && s.shops[bizShop]) return openBizShop(keep);
  if (bizView === 'bank') return openBank(keep);
  const n = goalsDone().size, T = bizTitle(n), runs = bizCredits(), pro = s.mode === 'pro';
  const loan = s.loan ? `<div class="bizwarn">🏦 You borrowed ${s.loan.amt} coins and owe ${s.loan.owe}.${s.days >= s.loan.due ? ' It is due now! Each day you open, 5% more is added. Pay it back soon.' : ` Pay it back in ${s.loan.due - s.days} more days.`}<span class="zb">你跟銀行借了 ${s.loan.amt} 金幣，要還 ${s.loan.owe} 金幣${s.days >= s.loan.due ? '，已經到期了！到期後每營業一次多 5% 罰款，快去還錢吧' : `，再營業 ${s.loan.due - s.days} 次要還`}。</span></div>` : '';
  const shops = s.shops.map((x, i) => { const B = BIZ[x.type]; return `<div class="bizcard"><b>${B[0]}</b><div><strong>${esc(B[2])}</strong> <small>${B[1]}</small><br><span>${stars(x.rep)} ・ Sign level ${x.sign} ・ Open ${x.days || 0} days</span><br><span>${pro ? `Total profit ${x.profit || 0}` : `Earned ${x.profit || 0} coins`}</span></div><button class="btn small" data-bizgo="${i}">Go in ➡️ <span class="zh">走進去</span></button></div>`; }).join('');
  const canOpen = s.shops.length < BIZ_MAXSHOP, fee = bizFee(BIZ[BIZ_TYPES[0]], s.shops.length, pro);
  showPlace(placeHead('💼', '我的店', 'My shop', 'myshop') + `<div class="bizhead"><span class="ttl">${T[1]} You are a <strong>${T[3]}</strong> <span class="zh">${T[2]}</span> <button class="btn small ghost" data-say="bt_${T[3].replace(/ /g, '').toLowerCase()}" data-en="${esc(T[3])}" data-zh="${T[2]}" data-e="${T[1]}">🔊 ${T[3]}</button></span><span>📖 Book passes <strong>${runs}</strong> <span class="zh">繪本營業券（讀完一本繪本得 1 張）</span> <button class="btn small ghost" id="bizBooks">Read a book <span class="zh">去讀繪本</span></button></span><span>${pro ? '🚀 Pro <span class="zh">進階版</span>' : '🌱 Easy <span class="zh">簡單版</span>'} <button class="btn small ghost" id="bizMode">Change <span class="zh">換玩法</span></button></span></div>${loan}
    ${shops ? `<div class="bizlist">${shops}</div>` : '<p class="lead">No shops yet. Open one!<span class="zb">還沒有店。開一家吧！</span></p>'}
    ${canOpen ? `<h3>Open a new shop <span class="zh">開一家新的店</span></h3><div class="bizopen">${BIZ_TYPES.map(t => { const B = BIZ[t], f = bizFee(B, s.shops.length, pro); return `<button class="good" data-bizopen="${t}"><span class="pic" style="display:grid;place-items:center">${B[0]}</span><strong>${esc(B[2])}</strong><span class="en">${B[1]}</span><small>${TXT_EN['bz_' + t]}<span class="zb">${B[7]}</span></small><span class="btn small">${f ? `💰 ${f} Open <span class="zh">開店</span>` : 'Open free <span class="zh">免費開店</span>'}</span></button>`; }).join('')}</div>` : `<p class="lead">You have ${BIZ_MAXSHOP} shops. Amazing!<span class="zb">已經有 ${BIZ_MAXSHOP} 家店了，好厲害！</span></p>`}
    <p style="text-align:center"><button class="btn ghost" id="bizBank">🏦 Go to the bank <span class="zb">去銀行（${pro ? '存錢、借錢' : '存錢'}）</span></button></p>
    <h3>🏅 Boss goals <span class="zb">老闆的目標（每完成一個送 2 顆寶石）</span></h3><div class="goals">${BIZ_GOALS.filter(g => pro || !['loan'].includes(g[0])).map(g => `<span class="${goalsDone().has(g[0]) ? 'ok' : ''}">${goalsDone().has(g[0]) ? '✅' : '⬜'} ${g[3]} <span class="zh">${g[1]}</span></span>`).join('')}</div>
    <h3>📖 Business words <span class="zh">做生意的英文</span></h3><div class="words">${BIZ_WORDS.filter(x => pro || ['biz_price', 'biz_customer', 'biz_soldout', 'biz_open', 'biz_closed', 'biz_boss', 'biz_review', 'biz_profit'].includes(x[0])).map(x => `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${x[1]}"><b>${x[1]}</b>${esc(x[3])}<small>${x[2]}</small></button>`).join('')}</div>
    <details class="bizhelp"><summary>❓ How to run a shop <span class="zh">怎麼做生意</span></summary><ul>${pro ? '<li><b>Revenue 營收</b>: the money customers pay you.<span class="zb">客人付給你的錢。</span></li><li><b>Cost 成本</b>: stock, rent, ads and helper wages. This is money you spend.<span class="zb">進貨、租金、廣告、幫手薪水，這些是你花掉的錢。</span></li><li><b>Profit 利潤</b> = Revenue − Cost. Above 0 means you made money.<span class="zb">利潤 = 營收 − 成本。利潤比 0 多才是賺錢。</span></li><li>Too high a price and customers leave. Too low and you earn little. Find the right price!<span class="zb">價錢太高，客人會嫌貴走掉；太低，賣很多卻賺很少。找到剛好的價錢！</span></li><li>Check the weather forecast to decide how much to buy. It is not always right.<span class="zb">看天氣預報決定進多少貨。預報不一定準喔。</span></li><li>Better reviews bring more customers.<span class="zb">評價越好，下次來的客人越多。</span></li><li>You can borrow from the bank, but you pay back a bit more (interest).<span class="zb">錢不夠可以跟銀行借，但要多還一點利息。</span></li>' : '<li>Pick a price: Cheap, Just right or Pricey.<span class="zb">選價錢：便宜、剛好、貴。</span></li><li>Tap “Open” and see how many customers come.<span class="zb">按「開門營業」，看看有多少客人來買。</span></li><li>Too pricey and customers leave. Too cheap and you earn less. Find the best price!<span class="zb">太貴客人會走掉，太便宜賺得少。試試看哪一個價錢最好！</span></li>'}<li>Read one picture book to get 1 book pass. Each opening uses 1 pass. There is no daily limit!<span class="zb">讀完一本英文繪本，得到 1 張營業券；每次開門用 1 張，一天開幾次都可以！</span></li><li>Answer one English word before you open.<span class="zb">每次開門前還要先答對一個英文字。</span></li></ul></details>`, keep);
}
function newShop(type) { return { id: uid('b'), type, sign: 1, rep: 3, inv: {}, price: Object.fromEntries(BIZ[type][5].map(i => [i[0], i[5]])), easy: 1, days: 0, profit: 0, sold: 0, last: null }; }
function planFor(x, pro) {
  const p = { weather: forecast(), ad: false, helper: false, qty: {}, comp: null };
  p.real = Math.random() < .8 ? p.weather : forecast();
  if (Math.random() < .35) { const it = BIZ[x.type][5][Math.floor(Math.random() * BIZ[x.type][5].length)]; p.comp = { k: it[0], p: Math.max(1, Math.round(it[5] * (.75 + Math.random() * .3))) }; }
  for (const it of BIZ[x.type][5]) p.qty[it[0]] = pro ? 0 : 6;
  return p;
}
function ownStock(it) { const w = world(); return it[7] ? ((it[7] === 'basket' ? w.basket : w.pantry)[it[0]] || 0) : 0; }
function payNow(x, p) {
  let stock = 0, own = 0;
  for (const it of BIZ[x.type][5]) { const q = p.qty[it[0]] || 0, o = Math.min(q, ownStock(it)); own += o; stock += (q - o) * it[4]; }
  const rent = BIZ[x.type][4], ad = p.ad ? AD_COST : 0, wage = p.helper ? HELPER_WAGE : 0;
  return { stock, own, rent, ad, wage, total: stock + rent + ad + wage };
}
function openBizShop(keep) {
  const w = world(), s = bizOf(w), x = s.shops[bizShop], B = BIZ[x.type], pro = s.mode === 'pro';
  if (!bizPlan || bizPlan.id !== x.id) bizPlan = Object.assign(planFor(x, pro), { id: x.id });
  const p = bizPlan, W = WEATHER[p.weather], pay = payNow(x, p), runs = bizCredits();
  let html = `<div class="row" style="margin-bottom:10px"><button class="btn ghost small" id="bizBack">⬅️ My shop <span class="zh">我的店</span></button><strong style="font-size:22px">${B[0]} ${esc(B[2])} <span class="zh">${B[1]}</span></strong><button class="btn ghost small" data-say="bz_${x.type}" data-en="${esc(B[2])}" data-zh="${B[1]}" data-e="${B[0]}">🔊 ${esc(B[2])}</button></div>`;
  html += `<div class="bizbar"><span>${stars(x.rep)} Review <span class="zh">評價</span></span><span>Sign level ${x.sign} <span class="zh">招牌</span>${pro && x.sign < 3 ? ` <button class="btn small ghost" id="bizSign">⬆️ Upgrade 💰${BIZ_SIGN[x.sign]}</button>` : ''}</span><span>💰 ${coins()} coins</span></div>`;
  html += `<div class="fc"><button class="wbtn" data-say="w_${p.weather}" data-en="${W[2]}" data-zh="${W[1]}" data-e="${W[0]}"><b>${W[0]}</b></button><div><strong>Forecast: ${W[2]} <span class="zh">天氣預報：${W[1]}</span></strong><br><small>${TXT_EN['bz_' + x.type]}<span class="zb">${B[7]}</span></small>${p.comp ? `<br><span class="comp">🦊 The fox nearby sells ${esc(bizItem(x.type, p.comp.k)[3].toLowerCase())} for ${p.comp.p} coins.<span class="zb">附近的狐狸也在賣${bizItem(x.type, p.comp.k)[2]}，一個 ${p.comp.p} 金幣。</span></span>` : ''}</div></div>`;
  if (pro) {
    html += `<div class="stock">${B[5].map(it => { const q = p.qty[it[0]] || 0, inv = x.inv[it[0]] || 0, own = ownStock(it), pr = x.price[it[0]], earn = pr - it[4]; return `<div class="srow"><button class="pic" data-say="${it[0]}" data-en="${esc(it[3])}" data-zh="${esc(it[2])}" data-e="${it[1]}">${it[1]}</button><div class="sinfo"><strong>${esc(it[3])}</strong> <small>${it[2]}</small><br><small>Cost ${it[4]} ・ Fair price about ${it[5]} ・ In stock ${inv}${it[7] ? ` ・ Your own ${it[7] === 'basket' ? 'basket' : 'ranch'}: ${own} (free)` : ''}</small><small class="zb">成本・客人覺得合理的價錢・庫存${it[7] ? `・自己${it[7] === 'basket' ? '菜籃' : '牧場'}有的不用錢` : ''}</small></div><div class="ctl"><span>Buy <span class="zh">進貨</span></span><button class="st" data-q="${it[0]}" data-d="-5">−5</button><button class="st" data-q="${it[0]}" data-d="-1">−</button><b>${q}</b><button class="st" data-q="${it[0]}" data-d="1">+</button><button class="st" data-q="${it[0]}" data-d="5">+5</button></div><div class="ctl"><span>Price <span class="zh">價錢</span></span><button class="st" data-pr="${it[0]}" data-d="-1">−</button><b>${pr}</b><button class="st" data-pr="${it[0]}" data-d="1">+</button><small class="${earn > 0 ? 'up' : 'dn'}">${earn >= 0 ? 'Earn' : 'Lose'} ${Math.abs(earn)} each <span class="zh">每個${earn >= 0 ? '賺' : '虧'}</span></small></div></div>`; }).join('')}</div>`;
    html += `<div class="extras"><label><input type="checkbox" id="bizAd" ${p.ad ? 'checked' : ''}> 📣 Hand out ads (${AD_COST} coins, more customers today)<span class="zb">發廣告傳單（今天客人多一些）</span></label><label><input type="checkbox" id="bizHelper" ${p.helper ? 'checked' : ''}> 🧑‍🍳 Hire a helper (wage ${HELPER_WAGE} coins, serve more customers, shorter lines)<span class="zb">請幫手（同時招呼更多客人，不會排太久）</span></label></div>`;
    html += `<div class="paybox">Pay before you open: stock ${pay.stock}${pay.own ? ` (${pay.own} of your own are free)` : ''} + rent ${pay.rent}${pay.ad ? ` + ads ${pay.ad}` : ''}${pay.wage ? ` + helper ${pay.wage}` : ''} = <strong>${pay.total} coins</strong><span class="zb">開門要先付：進貨＋租金${pay.ad ? '＋廣告' : ''}${pay.wage ? '＋幫手' : ''}</span>${pay.total > coins() ? '<br><span class="dn">Not enough coins. Buy less stock, or borrow from the bank.<span class="zb">金幣不夠，可以少進一點貨，或去銀行借錢。</span></span>' : ''}</div>`;
  } else {
    html += `<div class="stock">${B[5].map(it => `<div class="srow easy"><button class="pic" data-say="${it[0]}" data-en="${esc(it[3])}" data-zh="${esc(it[2])}" data-e="${it[1]}">${it[1]}</button><div class="sinfo"><strong>${esc(it[3])}</strong> <small>${it[2]}</small></div><div class="ctl">${['Cheap <span class="zh">便宜</span>', 'Just right <span class="zh">剛好</span>', 'Pricey <span class="zh">貴</span>'].map((n, lv) => `<button class="st${(x.easy ?? 1) === lv ? ' on' : ''}" data-easy="${lv}">${n} ${easyPrice(it, lv)}</button>`).join('')}</div></div>`).join('')}</div><p class="lead">You have 6 of each thing ready. Pick a price and open!<span class="zb">每樣東西都準備好 6 個，選一個價錢就可以開門了。</span></p>`;
  }
  html += `<p style="text-align:center"><button class="btn green" id="bizGo" ${runs > 0 ? '' : 'disabled'}>🟢 Open <span class="zh">開門營業</span></button></p>${runs > 0 ? '' : '<p class="lead" style="text-align:center">You need a book pass. Read a picture book first!<span class="zb">要有營業券才能開門。先去讀一本英文繪本吧！</span><br><button class="btn" id="bizBooks">📖 Read a book <span class="zh">去讀繪本</span></button></p>'}`;
  if (x.last) html += `<details class="bizhelp"><summary>📋 Last report <span class="zh">上一次的報表</span></summary>${reportHtml(x.last, pro)}</details>`;
  showPlace(html, keep);
}
// 模擬一天：先全部算好、存好，再播動畫
function simulate(x, p, pro) {
  const B = BIZ[x.type], items = B[5], wm = B[6][p.real], stock = {}, price = {};
  for (const it of items) { stock[it[0]] = (pro ? x.inv[it[0]] || 0 : 0) + (p.qty[it[0]] || 0); price[it[0]] = pro ? x.price[it[0]] : easyPrice(it, x.easy ?? 1); }
  let n = (10 + (x.sign - 1) * 3 + (x.rep - 3) * 3) * wm * (p.ad ? 1.4 : 1) * (.85 + Math.random() * .3);
  n = Math.max(2, Math.min(40, Math.round(n)));
  const cap = 12 + (p.helper ? 14 : 0), log = []; let served = 0, revenue = 0, sold = 0;
  for (let i = 0; i < n; i++) {
    const who = BIZ_CUST[Math.floor(Math.random() * BIZ_CUST.length)];
    if (served >= cap) { log.push({ who, r: 'wait' }); continue; }
    let it = items[Math.floor(Math.random() * items.length)];
    if (!stock[it[0]]) { const alt = items.filter(j => stock[j[0]] > 0); if (alt.length && Math.random() < .5) it = alt[Math.floor(Math.random() * alt.length)]; else { log.push({ who, k: it[0], r: 'soldout' }); continue; } }
    const pr = price[it[0]], base = pro ? it[5] : easyPrice(it, 1), will = base * (pro ? .85 + Math.random() * .55 : .8 + Math.random()) * (1 + (x.rep - 3) * .05);
    if (pr > will) { log.push({ who, k: it[0], r: 'pricey' }); continue; }
    if (p.comp && p.comp.k === it[0] && pro && p.comp.p < pr && Math.random() < .6) { log.push({ who, k: it[0], r: 'comp' }); continue; }
    served++; const q = Math.min(stock[it[0]], pr <= base * .75 && Math.random() < .4 ? 2 : 1);
    stock[it[0]] -= q; revenue += q * pr; sold += q; log.push({ who, k: it[0], r: 'buy', q, pr, happy: pr <= base ? 5 : pr <= base * 1.25 ? 4 : 3 });
  }
  const sat = log.filter(l => l.r !== 'comp').map(l => l.r === 'buy' ? l.happy : l.r === 'wait' ? 1 : 2), dayStar = sat.length ? sat.reduce((a, b) => a + b, 0) / sat.length : 3;
  const spoil = {}, keep = {};
  for (const it of items) { const left = stock[it[0]]; if (!left) continue; const bad = 0; /* 先簡單一點：賣不完的都留著，不會壞掉 */ if (bad) spoil[it[0]] = bad; if (left - bad) keep[it[0]] = left - bad; }
  return { log, n, revenue, sold, dayStar, spoil, keep, weather: p.real, fore: p.weather, comp: p.comp, cnt: ['buy', 'pricey', 'soldout', 'wait', 'comp'].reduce((o, r) => (o[r] = log.filter(l => l.r === r).length, o), {}) };
}
async function startDay() {
  const w = world(), s = bizOf(w), x = s.shops[bizShop], p = bizPlan, pro = s.mode === 'pro';
  if (bizCredits() < 1) { S.no(); return toast('Read a picture book first to get a book pass!|先讀完一本英文繪本，才能開門營業喔'); }
  const pay = pro ? payNow(x, p) : { total: 0, stock: 0, own: 0, rent: 0, ad: 0, wage: 0 };
  if (pro && !Object.values(p.qty).some(q => q > 0) && !Object.values(x.inv).some(q => q > 0)) { S.no(); return toast('Nothing to sell. Buy some stock first!|店裡沒有東西可以賣，先進貨吧'); }
  if (pay.total > coins()) { S.no(); return toast(`You need ${pay.total - coins()} more coins. Buy less, or borrow from the bank.|還差 ${pay.total - coins()} 金幣。少進一點貨，或去銀行借錢`); }
  if (!(await bizQuiz())) return;
  if (bizCredits() < 1) return; // 答題中途不能多開
  // 從自己的菜籃、牧場拿貨
  if (pro) for (const it of BIZ[x.type][5]) if (it[7] && p.qty[it[0]]) { const st = it[7] === 'basket' ? w.basket : w.pantry, o = Math.min(p.qty[it[0]], st[it[0]] || 0); if (o) st[it[0]] -= o; }
  if (pay.total) addLed('bizpay', { coin: -pay.total }, x.id);
  const r = simulate(x, p, pro); r.pay = pay; r.profit = r.revenue - pay.total;
  const w2 = world(); bizOf(w2).bkUsed = (bizOf(w2).bkUsed || 0) + 1; Object.assign(w2.basket, w.basket); Object.assign(w2.pantry, w.pantry);
  const s2 = bizOf(w2), x2 = s2.shops.find(y => y.id === x.id);
  x2.inv = pro ? r.keep : {}; x2.rep = Math.round((x2.rep * .7 + r.dayStar * .3) * 10) / 10; x2.days = (x2.days || 0) + 1; x2.sold = (x2.sold || 0) + r.sold; x2.profit = (x2.profit || 0) + (pro ? r.profit : r.revenue);
  s2.days = (s2.days || 0) + 1; s2.sold = (s2.sold || 0) + r.sold; s2.profit = (s2.profit || 0) + (pro ? r.profit : r.revenue); s2.best = Math.max(s2.best || 0, pro ? r.profit : r.revenue);
  if (s2.loan && s2.days > s2.loan.due) s2.loan.owe = Math.min(Math.round(s2.loan.amt * 1.3), Math.ceil(s2.loan.owe + s2.loan.amt * .05)); // 罰款有上限，最多還 1.3 倍
  x2.last = { n: r.n, revenue: r.revenue, sold: r.sold, dayStar: Math.round(r.dayStar * 10) / 10, spoil: r.spoil, keep: r.keep, weather: r.weather, fore: r.fore, comp: r.comp, cnt: r.cnt, pay, profit: r.profit, type: x.type };
  saveWorld(w2); addLed('bizday', { coin: r.revenue }, x.id); bizPlan = null;
  bizRun = { r, x: x2, pro, i: 0 }; playDay();
}
function bizQuiz() {
  const pool = BIZ_WORDS.concat(Object.entries(WEATHER).map(([k, v]) => ['w_' + k, v[0], v[1], v[2]])), q = pool[Math.floor(Math.random() * pool.length)];
  const opts = [q]; while (opts.length < 3) { const o = pool[Math.floor(Math.random() * pool.length)]; if (!opts.includes(o)) opts.push(o); }
  opts.sort(() => Math.random() - .5);
  setTimeout(() => speak(q[3], q[0]), 250);
  return dialog(`<div class="big">${q[1]}</div><p>Quiz before you open! What does<br><b style="font:700 28px Fredoka,system-ui">${esc(q[3])}</b> mean?<span class="zb">開門前先答一題：這是什麼意思？</span></p><p><button class="btn small ghost" onclick="speak(${esc(JSON.stringify(q[3]))}, '${q[0]}')">🔊 Listen again <span class="zh">再聽一次</span></button></p>`, opts.map(o => [o[2], 'ghost']).concat([['Not now <span class="zh">先不要</span>', 'ghost']])).then(i => {
    if (i >= 3) return false;
    if (opts[i] === q) { S.ok(); return true; }
    S.no(); toast(`Not quite. ${q[3]} means “${q[2]}”. Try another!|不對喔，${q[3]} 是「${q[2]}」。再試一題！`); return new Promise(res => setTimeout(() => res(bizQuiz()), 900));
  });
}
const BIZ_SAY = { buy: '💰', pricey: '😠 Too pricey', soldout: '😢 Sold out', wait: '⌛ Too long', comp: '🦊 Went to the fox' };
function playDay() {
  const R = bizRun; if (!R) return; const { r, x, pro } = R, B = BIZ[x.type], W = WEATHER[r.weather];
  showPlace(`<div class="row" style="margin-bottom:10px"><strong style="font-size:22px">${B[0]} ${esc(B[2])} 🟢 Open <span class="zh">營業中</span></strong></div><div class="fc"><b style="font-size:40px">${W[0]}</b><div><strong>Today's weather: ${W[2]} <span class="zh">今天真的天氣：${W[1]}</span></strong>${r.weather !== r.fore ? '<br><small>The forecast was wrong! <span class="zh">天氣預報不準！</span></small>' : ''}</div></div><div class="stall"><div class="booth">${B[0]}<span>${esc(B[2])}</span></div><div class="line" id="bizLine"></div></div><div class="bizbar"><span>Customers <b id="bzN">0</b></span><span>Sold <b id="bzS">0</b></span><span>Got <b id="bzR">0</b> coins</span></div><p style="text-align:center"><button class="btn ghost" id="bizSkip">⏩ Skip to results <span class="zh">直接看結果</span></button></p>`);
  let n = 0, sold = 0, rev = 0;
  const step = () => {
    if (bizRun !== R || $('placeView').hidden || !$('bizLine')) return;
    if (R.i >= r.log.length) return setTimeout(() => bizRun === R && showReport(), 500);
    const l = r.log[R.i++], it = l.k && bizItem(x.type, l.k); n++;
    if (l.r === 'buy') { sold += l.q; rev += l.q * l.pr; S.tap(); }
    const d = document.createElement('div'); d.className = 'cust ' + l.r; d.innerHTML = `<b>${l.who}</b><span>${l.r === 'buy' ? `${it[1]}${l.q > 1 ? '×2' : ''} +${l.q * l.pr}` : BIZ_SAY[l.r]}</span>`;
    $('bizLine').prepend(d); while ($('bizLine').children.length > 12) $('bizLine').lastChild.remove();
    $('bzN').textContent = n; $('bzS').textContent = sold; $('bzR').textContent = rev;
    setTimeout(step, 320);
  };
  setTimeout(step, 400);
}
function reportHtml(L, pro) {
  const P = L.pay || {}, nm = k => (bizItem(L.type, k) || [])[3] || k, lst = o => Object.entries(o || {}).map(([k, v]) => `${nm(k)} ${v}`).join(', ');
  const tips = [];
  if (L.cnt.pricey >= 3) tips.push(`${L.cnt.pricey} customers left because it was too pricey. Try a lower price.|有 ${L.cnt.pricey} 位客人嫌太貴走掉了，可以把價錢降一點。`);
  if (L.cnt.soldout >= 2) tips.push(`You sold out, and ${L.cnt.soldout} customers could not buy. Buy more stock next time.|東西賣完了，${L.cnt.soldout} 位客人買不到。下次可以多進一點貨。`);
  if (L.cnt.wait >= 1) tips.push(`${L.cnt.wait} customers waited too long and left. A helper can serve more people.|${L.cnt.wait} 位客人排太久走掉了，請個幫手就能招呼更多人。`);
  if (L.cnt.comp >= 1) tips.push(`The fox was cheaper and got ${L.cnt.comp} of your customers.|狐狸比較便宜，搶走 ${L.cnt.comp} 位客人。`);
  // 東西不會壞掉了（先簡單一點），所以不再提醒「剩太多壞掉」
  if (pro && L.profit < 0) tips.push('You lost money today (profit below 0). Too much stock, too low a price, or bad weather?|今天虧錢了（利潤是負的）。想想看：是進太多貨、價錢太低，還是天氣不好？');
  if (!tips.length) tips.push(L.cnt.buy > 0 ? 'Great job! Your customers are happy.|做得很好！客人都很滿意。' : 'Few customers today. Try another price, or open on a nicer day.|今天沒什麼客人，試試別的價錢或天氣好的時候再開。');
  const rows = pro ? `<tr><td>${wordBtn(BW('revenue'))}</td><td class="up">+${L.revenue}</td></tr><tr><td>${wordBtn(BW('cost'))} stock</td><td class="dn">−${P.stock || 0}</td></tr><tr><td>${wordBtn(BW('rent'))}</td><td class="dn">−${P.rent || 0}</td></tr>${P.ad ? `<tr><td>${wordBtn(BW('ad'))}</td><td class="dn">−${P.ad}</td></tr>` : ''}${P.wage ? `<tr><td>${wordBtn(BW('wage'))}</td><td class="dn">−${P.wage}</td></tr>` : ''}<tr class="tot"><td>${wordBtn(BW('profit'))} = revenue − all costs <span class="zb">營收 − 全部花費</span></td><td class="${L.profit >= 0 ? 'up' : 'dn'}">${L.profit >= 0 ? '+' : ''}${L.profit}</td></tr>`
    : `<tr class="tot"><td>Coins earned <span class="zh">賺到的金幣</span></td><td class="up">+${L.revenue}</td></tr>`;
  return `<div class="report"><p>${WEATHER[L.weather][0]} ${L.n} customers came, and you sold ${L.sold}.<span class="zb">來了 ${L.n} 位客人，賣出 ${L.sold} 個。</span></p><table>${rows}</table>${pro && lst(L.keep) ? `<p>${wordBtn(BW('inventory'))} kept for next time: ${lst(L.keep)}</p>` : ''}<p>${wordBtn(BW('review'))} today ${stars(L.dayStar)}</p><div class="revs">${reviewLines(L).map(t => `<span>${t}</span>`).join('')}</div><div class="tips">${tips.map(t => { const [e, z] = t.split('|'); return `<p>💡 ${e}${z ? `<span class="zb">${z}</span>` : ''}</p>`; }).join('')}</div></div>`;
}
function reviewLines(L) {
  const out = [], c = L.cnt;
  if (c.buy) out.push('🐶 “Yummy! I will come back!”'); if (c.pricey) out.push('🐷 “Too pricey…”'); if (c.soldout) out.push('🐰 “What I wanted was sold out.”'); if (c.wait) out.push('🐻 “The line was so long.”'); if (c.comp) out.push('🐱 “The fox is cheaper.”');
  return out.slice(0, 3);
}
function showReport() {
  const R = bizRun; if (!R) return; bizRun = null; const { r, x, pro } = R, B = BIZ[x.type];
  S.win(); if ((pro ? r.profit : r.revenue) > 0) confetti(['💰', '🪙', '✨']);
  showPlace(`<div class="row" style="margin-bottom:10px"><strong style="font-size:22px">${B[0]} ${esc(B[2])} 🔴 Closed <span class="zh">休息中</span></strong></div><h3>📋 Today's report <span class="zh">今天的報表</span></h3>${reportHtml(x.last, pro)}<p style="text-align:center"><button class="btn green" id="bizAgain">Open again <span class="zh">再營業一次</span></button> <button class="btn ghost" id="bizBack">⬅️ My shop <span class="zh">我的店</span></button></p>`);
  checkGoals(bizOf(world()));
}
const bankBal = () => Math.max(0, Object.values(ledger()).reduce((t, e) => t + (((e || {}).d || {}).bank || 0), 0));
const BANK_RATE = .01, BANK_CAP = 20;
const dayStr = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
function creditInterest() { // 存款每天多 1% 利息（每天最多 20），回來銀行時一次算，最多補算 7 天
  const L = Object.values(ledger()), bal = bankBal(); if (bal < 10) return 0;
  const ints = L.filter(e => e.why === 'bankint').sort((a, b) => b.t - a.t), deps = L.filter(e => e.why === 'bankdep').sort((a, b) => a.t - b.t);
  const from = ints.length ? ints[0].t : deps.length ? deps[0].t : 0; if (!from || dayStr(from) === dayStr(Date.now())) return 0;
  const d0 = new Date(from); d0.setHours(0, 0, 0, 0); const n = Math.min(7, Math.round((new Date().setHours(0, 0, 0, 0) - d0) / 864e5)); if (n < 1) return 0;
  let b = bal, add = 0; for (let k = 0; k < n; k++) { const x = Math.min(BANK_CAP, Math.floor(b * BANK_RATE)); add += x; b += x; }
  if (add > 0) { addLed('bankint', { bank: add }, dayStr(Date.now())); return add; }
  rawLed('bankint', {}, dayStr(Date.now())); return 0;
}
const BANK_WHY = { bankdep: ['📥', '存錢', 'Deposit'], bankwd: ['📤', '領錢', 'Withdraw'], bankint: ['💹', '利息', 'Interest'], bizloan: ['🤝', '借錢', 'Loan'], bizrepay: ['✅', '還錢', 'Repay'] };
function passbook() {
  const L = Object.values(ledger()).filter(e => BANK_WHY[e.why] && !(e.why === 'bankint' && !(e.d || {}).bank)).sort((a, b) => a.t - b.t); let bal = 0;
  const rows = L.map(e => { const d = e.d || {}; bal += d.bank || 0; const amt = e.why.startsWith('biz') ? (d.coin || 0) : (d.bank || 0), W2 = BANK_WHY[e.why], dt = new Date(e.t); return `<tr><td>${dt.getMonth() + 1}/${dt.getDate()}</td><td>${W2[0]} ${W2[2]} <span class="zh">${W2[1]}</span></td><td class="${amt >= 0 ? 'up' : 'dn'}">${amt >= 0 ? '+' : ''}${amt}${e.why.startsWith('biz') ? '<small> (coins)</small>' : ''}</td><td>${bal}</td></tr>`; });
  return rows.length ? `<table class="pbook"><tr><th>Date<br><span class="zh">日期</span></th><th>What<br><span class="zh">做了什麼</span></th><th>Amount<br><span class="zh">多少</span></th><th>Balance<br><span class="zh">存款餘額</span></th></tr>${rows.slice(-12).reverse().join('')}</table>` : '<p class="lead">No records yet.<span class="zb">還沒有紀錄。</span></p>';
}
function openBank(keep) {
  const got = creditInterest(); if (got) setTimeout(() => toast(`The bank paid you ${got} coins of interest!|銀行付你 ${got} 金幣利息，存進存款了！`), 300);
  const w = world(), s = bizOf(w), L = s.loan, bal = bankBal(), c = coins(), pro = s.mode === 'pro';
  const wb = k => { const x = BW(k); return `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${x[1]}"><b>${x[1]}</b>${esc(x[3])}<small>${x[2]}</small></button>`; };
  showPlace(placeHead('🏦', '銀行', 'Bank', 'biz_bank') + `<div class="words">${['bank', 'deposit', 'withdraw', 'savings', 'balance', 'interest', 'loan', 'passbook'].map(wb).join('')}</div>
    <div class="bankbox"><h3>🐷 Savings <span class="zh">存錢</span></h3><p class="lead">Keep coins in the bank and get 1% interest every day (up to 20 a day). Interest is a little extra money the bank gives you for saving. To spend savings, take them out first.<span class="zb">把金幣存在銀行，每天會多 1% 的利息，一天最多 20 金幣。利息就是銀行謝謝你把錢放在這裡，多給你的一點點錢。存款不能拿來買東西，要先領出來。</span></p>
      <div class="bankbig"><span>Savings <b>${bal}</b> <span class="zh">存款</span></span><span>💰 Wallet <b>${c}</b> <span class="zh">身上</span></span></div>
      <div class="row" style="justify-content:center">${[10, 50, 100].map(a => `<button class="btn small green" data-dep="${a}" ${c >= a ? '' : 'disabled'}>📥 Deposit ${a} <span class="zb">存</span></button>`).join('')}<button class="btn small green" data-dep="all" ${c > 0 ? '' : 'disabled'}>📥 Deposit all <span class="zb">全部存</span></button></div>
      <div class="row" style="justify-content:center;margin-top:8px;align-items:center"><label for="bankAmt" style="font-weight:800">How many? <span class="zh">填數字</span></label><input type="number" id="bankAmt" min="1" step="1" inputmode="numeric" placeholder="1, 2, 3…" style="width:110px;font:inherit;font-weight:800;padding:6px 8px;border:2px solid #cfd8dc;border-radius:10px"><button class="btn small green" data-depn="1">📥 Deposit <span class="zb">存</span></button><button class="btn small" data-wdn="1">📤 Take <span class="zb">領</span></button></div>
      <div class="row" style="justify-content:center;margin-top:8px">${[10, 50, 100].map(a => `<button class="btn small" data-wd="${a}" ${bal >= a ? '' : 'disabled'}>📤 Take ${a} <span class="zb">領</span></button>`).join('')}<button class="btn small" data-wd="all" ${bal > 0 ? '' : 'disabled'}>📤 Take all <span class="zb">全部領出來</span></button></div>
      <p style="font-weight:700;text-align:center">💡 Save 100 coins, and in about 10 days you will have 110.<span class="zb">存 100 金幣，大約 10 天後會變成 110 金幣。</span></p></div>
    <div class="bankbox"><h3>🤝 Loan <span class="zh">借錢</span></h3>${!pro ? '<p class="lead">Loans are only in Pro mode in My shop.<span class="zb">借錢要在「我的店」選進階版才能用。</span></p>' : `<p class="lead">Short on coins for your shop? Borrow from the bank. You pay interest: borrow 100, pay back 110. Pay back within ${LOAN_DAYS} days. If you are late, a little more is added, but never more than 1.3 times. One loan at a time, up to 300.<span class="zb">開店或進貨錢不夠，可以跟銀行借。借錢要付利息：借 100 要還 110，多的 10 就是利息。要在營業 ${LOAN_DAYS} 次之內還；太晚還會多罰一點，但最多只會還到借的 1.3 倍。一次只能借一筆，最多 300。</span></p>
    ${L ? `<div class="paybox">You borrowed <b>${L.amt}</b> coins. Now you owe <b>${L.owe}</b> (the extra ${L.owe - L.amt} is interest${s.days > L.due ? ' and a late fee' : ''}).${s.days >= L.due ? '<br><span class="dn">It is due now. Each day you open adds 5%.</span>' : `<br>Pay back in ${L.due - s.days} more days.`}<span class="zb">你借了 ${L.amt} 金幣，現在要還 ${L.owe} 金幣。</span></div><p style="text-align:center"><button class="btn green" id="bankRepay" ${c >= L.owe ? '' : 'disabled'}>Pay back 💰 ${L.owe} <span class="zh">還錢</span></button></p>${c >= L.owe ? '' : '<p class="lead" style="text-align:center">Not enough coins yet. Open your shop more, take out savings, or earn coins by learning.<span class="zb">金幣還不夠，多營業、從存款領出來，或去學習賺金幣吧。</span></p>'}`
      : `<div class="bankopts">${[100, 300].map(a => `<button class="good" data-borrow="${a}"><span class="pic" style="display:grid;place-items:center">🤝</span><strong>Borrow ${a}</strong><span class="en">借 ${a} 金幣</span><small>Pay back ${Math.round(a * (1 + LOAN_RATE))} (interest ${Math.round(a * LOAN_RATE)})</small><span class="btn small">Borrow <span class="zh">借錢</span></span></button>`).join('')}</div>`}`}</div>
    <div class="bankbox"><h3>📒 Passbook <span class="zh">存摺</span></h3>${passbook()}</div>
    <p style="text-align:center"><button class="btn ghost" id="bizBack">⬅️ My shop <span class="zh">我的店</span></button></p>`, keep);
}
async function bizClick(b) {
  const w = world(), s = bizOf(w);
  if (b.dataset.bizmode) { S.tap(); s.mode = b.dataset.bizmode; saveWorld(w); bizView = 'home'; openBiz(); return true; }
  if (b.id === 'bizBooks') { S.tap(); goBooks(); return true; }
  if (b.id === 'bizMode') { const r = await dialog('<p>Which way to play? Your shops and coins stay.<span class="zb">要換成哪一種玩法？店和金幣都會留著。</span></p>', [['🌱 Easy <span class="zh">簡單版</span>', s.mode === 'easy' ? 'green' : 'ghost'], ['🚀 Pro <span class="zh">進階版</span>', s.mode === 'pro' ? 'blue' : 'ghost'], ['No change <span class="zh">不換</span>', 'ghost']]); if (r < 2) { const w2 = world(); bizOf(w2).mode = r ? 'pro' : 'easy'; saveWorld(w2); bizPlan = null; openBiz(true); } return true; }
  if (b.id === 'bizBack') { S.tap(); bizView = 'home'; bizRun = null; openBiz(); return true; }
  if (b.id === 'bizBank') { S.tap(); bizView = 'bank'; openBank(); return true; }
  if (b.dataset.bizgo != null) { S.tap(); bizView = 'shop'; bizShop = +b.dataset.bizgo; bizPlan = null; openBiz(); return true; }
  if (b.dataset.bizopen) {
    const t = b.dataset.bizopen, B = BIZ[t], pro = s.mode === 'pro', fee = bizFee(B, s.shops.length, pro);
    if (s.shops.length >= BIZ_MAXSHOP) return toast(`You can have up to ${BIZ_MAXSHOP} shops.|最多開 ${BIZ_MAXSHOP} 家店`), true;
    if (pro && s.loan && s.days >= s.loan.due) { S.no(); toast('Pay back your loan first, then open a new shop.|先把到期的借款還清，才可以開新的店'); return true; }
    const r = await dialog(`<div class="big">${B[0]}</div><p>Open a <b>${esc(B[2].toLowerCase())}</b>?<span class="zb">要開一家${B[1]}嗎？</span>${fee ? `<br>Opening fee ${fee} coins (you have ${coins()})` : ''}<br><small>${TXT_EN['bz_' + t]}</small></p>`, [['Open it! <span class="zh">開店</span>', 'green'], ['Think again <span class="zh">再想想</span>', 'ghost']]);
    if (r) return true;
    if (fee > coins()) { S.no(); toast(`You need ${fee - coins()} more coins.|還差 ${fee - coins()} 金幣`); return true; }
    if (fee) addLed('bizopen', { coin: -fee }, t);
    const w2 = world(), s2 = bizOf(w2); s2.shops.push(newShop(t)); saveWorld(w2); S.win(); confetti([B[0], '🎉', '✨']);
    bizView = 'shop'; bizShop = s2.shops.length - 1; bizPlan = null; openBiz(); teach({ e: B[0], n: B[1], en: B[2], sor: 'bz_' + t }); checkGoals(s2); return true;
  }
  if (b.dataset.q || b.dataset.pr) {
    const x = s.shops[bizShop], k = b.dataset.q || b.dataset.pr, d = +b.dataset.d, it = bizItem(x.type, k); S.tap();
    if (b.dataset.q) bizPlan.qty[k] = Math.max(0, Math.min(60, (bizPlan.qty[k] || 0) + d));
    else { x.price[k] = Math.max(1, Math.min(it[5] * 4, x.price[k] + d)); saveWorld(w); }
    openBizShop(true); return true;
  }
  if (b.dataset.easy != null) { S.tap(); s.shops[bizShop].easy = +b.dataset.easy; saveWorld(w); openBizShop(true); return true; }
  if (b.id === 'bizSign') {
    const x = s.shops[bizShop], c = BIZ_SIGN[x.sign]; if (coins() < c) { S.no(); toast(`You need ${c - coins()} more coins.|還差 ${c - coins()} 金幣`); return true; }
    const r = await dialog(`<div class="big">🪧</div><p>Spend ${c} coins for a level ${x.sign + 1} sign?<br>A bigger sign brings 3 more customers.<span class="zb">花 ${c} 金幣把招牌升到 ${x.sign + 1} 級？招牌越大，每次多 3 位客人。</span></p>`, [['Upgrade <span class="zh">升級</span>', 'green'], ['Not now <span class="zh">先不要</span>', 'ghost']]); if (r) return true;
    addLed('bizsign', { coin: -c }, x.id); const w2 = world(); bizOf(w2).shops[bizShop].sign++; saveWorld(w2); S.win(); openBizShop(true); return true;
  }
  if (b.id === 'bizGo') { S.tap(); startDay(); return true; }
  if (b.id === 'bizAgain') { S.tap(); bizView = 'shop'; bizPlan = null; openBiz(); return true; }
  if (b.id === 'bizSkip') { S.tap(); const R = bizRun; if (R) { R.i = R.r.log.length; showReport(); } return true; }
  if (b.dataset.borrow) {
    const a = +b.dataset.borrow, r = await dialog(`<div class="big">🏦</div><p>Borrow ${a} coins from the bank?<br>Pay back ${Math.round(a * (1 + LOAN_RATE))} within ${LOAN_DAYS} days.<span class="zb">跟銀行借 ${a} 金幣？營業 ${LOAN_DAYS} 次之內要還 ${Math.round(a * (1 + LOAN_RATE))} 金幣。</span></p>`, [['Borrow <span class="zh">借錢</span>', 'green'], ['No <span class="zh">不要</span>', 'ghost']]); if (r) return true;
    addLed('bizloan', { coin: a }); const w2 = world(), s2 = bizOf(w2); s2.loan = { amt: a, owe: Math.round(a * (1 + LOAN_RATE)), due: (s2.days || 0) + LOAN_DAYS }; saveWorld(w2); S.ok(); toast(`You borrowed ${a} coins. Remember to pay it back!|借到 ${a} 金幣了，記得要還喔`); openBank(true); return true;
  }
  if (b.dataset.depn || b.dataset.wdn) { // 自己填數字：只能是 1 以上的整數，不能超過身上的錢（存）或存款（領）
    const inp = $('bankAmt'), raw = inp ? inp.value.trim() : '', a = Number(raw), dep = !!b.dataset.depn, max = dep ? coins() : bankBal();
    if (!raw || !Number.isInteger(a) || a < 1) { S.no(); toast('Type a whole number, like 25.|請填整數，例如 25（不能是 0、負數或小數）'); if (inp) inp.focus(); return true; }
    if (a > max) { S.no(); toast(dep ? `You only have ${max} coins with you.|身上只有 ${max} 金幣` : `You only have ${max} coins saved.|存款只有 ${max} 金幣`); if (inp) { inp.value = max || ''; inp.focus(); } return true; }
    if (dep) { addLed('bankdep', { coin: -a, bank: a }); toast(`You saved ${a} coins.|存了 ${a} 金幣`); checkGoals(bizOf(world())); } else { addLed('bankwd', { coin: a, bank: -a }); toast(`You took out ${a} coins.|領出 ${a} 金幣`); }
    S.ok(); openBank(true); return true;
  }
  if (b.dataset.dep) { const a = b.dataset.dep === 'all' ? coins() : +b.dataset.dep; if (!(a > 0) || coins() < a) return true; addLed('bankdep', { coin: -a, bank: a }); S.ok(); toast(`You saved ${a} coins.|存了 ${a} 金幣`); openBank(true); checkGoals(bizOf(world())); return true; }
  if (b.dataset.wd) { const bal = bankBal(), a = b.dataset.wd === 'all' ? bal : Math.min(bal, +b.dataset.wd); if (a <= 0) return true; addLed('bankwd', { coin: a, bank: -a }); S.ok(); toast(`You took out ${a} coins.|領出 ${a} 金幣`); openBank(true); return true; }
  if (b.id === 'bankRepay') {
    const L = s.loan; if (!L || coins() < L.owe) return true;
    addLed('bizrepay', { coin: -L.owe }); const w2 = world(), s2 = bizOf(w2); s2.loan = null; s2.repaid = (s2.repaid || 0) + 1; saveWorld(w2); S.win(); confetti(['🏦', '✅']); toast('All paid back! Great job.|還清了！信用很好喔'); openBank(true); checkGoals(s2); return true;
  }
  return false;
}
function bizChange(e) {
  if (e.target.id === 'bizAd' && bizPlan) { bizPlan.ad = e.target.checked; openBizShop(true); }
  if (e.target.id === 'bizHelper' && bizPlan) { bizPlan.helper = e.target.checked; openBizShop(true); }
}
const BIZ_IDS = new Set(['bizBooks', 'bizMode', 'bizBack', 'bizBank', 'bizSign', 'bizGo', 'bizAgain', 'bizSkip', 'bankRepay']);
const isBizBtn = b => BIZ_IDS.has(b.id) || ['bizmode', 'bizgo', 'bizopen', 'q', 'pr', 'easy', 'borrow', 'dep', 'wd', 'depn', 'wdn'].some(k => b.dataset[k] != null);
window.__town = { credits: () => bizCredits(), bank: () => bankBal(), coins: () => coins(), bodyQ: () => bodyQ, biz: () => bizOf(world()), goals: () => [...goalsDone()], runs: () => bizRunsToday(), gem: () => bag().gem, data: { SHOPS, DEPTS, HWORDS, ORGANS, BODYP, BIZ, BIZ_WORDS, WEATHER, BIZ_TITLES, ANIMALS } }; // 給自動測試用
