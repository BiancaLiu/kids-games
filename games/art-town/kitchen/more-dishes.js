/* 【kitchen/more-dishes.js】廚房：海鮮料理、新果汁、田裡能種的食材；把食材放進商店 */
PRODUCTS.push(...KC.newP.map(p => [p[0], p[1], p[2]]));
KC.newP.concat(KC.oldPShop).forEach(p => { if (!EN[p[0]]) EN[p[0]] = p[3]; if (!SELLP[p[0]]) SELLP[p[0]] = Math.max(5, Math.round(p[4] / 2)); });
RECIPES.push(...KC.newR);
// 釣魚池新海鮮：4 種新魚＋已經在商店賣的蝦、蛤蜊、魷魚、章魚、牡蠣、螃蟹、鱈魚、鮭魚、龍蝦（釣到的跟買到的是同一種食材）
{
  const NEWSEA = [['saury', '🐟', '秋刀魚', 'Pacific saury', 50, 0], ['whitebait', '🐟', '吻仔魚', 'Whitebait', 45, 0], ['pomfret', '🐟', '白鯧', 'Pomfret', 95, 1], ['grouper', '🐟', '石斑魚', 'Grouper', 150, 2]];
  NEWSEA.forEach(x => { SEA.push(x); PRODUCTS.push([x[0], x[1], x[2]]); EN[x[0]] = x[3]; SELLP[x[0]] = x[4]; });
  [['shrimp', 0], ['clam', 0], ['squid', 1], ['octopus', 1], ['oyster', 1], ['crab', 1], ['cod', 1], ['salmon', 1], ['lobster', 2]].forEach(([k, t]) => { const P = find(PRODUCTS, k); if (P && !find(SEA, k)) SEA.push([k, P[1], P[2], EN[k] || k, (find(SHOPS.flatMap(S2 => S2[5]), k) || [])[4] || SELLP[k] * 2 || 40, t]); });
  // 海鮮料理：用釣魚池釣到的海鮮做（小鎮的商店沒有賣的，農夫市集的海鮮攤也買得到）
  const SR = [
    ['sea_saury', '🐟', '鹽烤秋刀魚', 'Grilled saury', { saury: 1, salt: 1, rice: 1 }, 'jp'],
    ['sea_tunasushi', '🍣', '鮪魚壽司', 'Tuna sushi', { tuna: 1, rice: 1, seaweed: 1 }, 'jp'],
    ['sea_eelrice', '🍱', '鰻魚飯', 'Eel rice bowl', { eel: 1, rice: 1, soysauce: 1 }, 'jp'],
    ['sea_octoball', '🐙', '章魚燒', 'Octopus balls', { octopus: 1, flour: 1, egg: 1, greenonion: 1 }, 'jp'],
    ['sea_salmonbowl', '🍣', '鮭魚海苔飯', 'Salmon rice bowl', { salmon: 1, rice: 1, seaweed: 1 }, 'jp'],
    ['sea_milkfishcongee', '🥣', '虱目魚粥', 'Milkfish congee', { milkfish: 1, rice: 1, ginger: 1, greenonion: 1 }, 'tw'],
    ['sea_whitebaitegg', '🍳', '吻仔魚煎蛋', 'Whitebait omelet', { whitebait: 1, egg: 2, greenonion: 1 }, 'tw'],
    ['sea_pomfretfry', '🐟', '香煎白鯧', 'Pan-fried pomfret', { pomfret: 1, flour: 1, garlic: 1 }, 'tw'],
    ['sea_groupersoup', '🍲', '石斑魚豆腐湯', 'Grouper tofu soup', { grouper: 1, tofu: 1, ginger: 1, greenonion: 1 }, 'tw'],
    ['sea_mackerel', '🐟', '香煎鯖魚', 'Pan-fried mackerel', { mackerel: 1, flour: 1, ginger: 1 }, 'tw'],
    ['sea_seabass', '🐟', '清蒸鱸魚', 'Steamed sea bass', { seabass: 1, ginger: 1, greenonion: 1, soysauce: 1 }, 'cn'],
    ['sea_scallopfried', '🍚', '干貝炒飯', 'Scallop fried rice', { scallop: 1, rice: 1, egg: 1, greenonion: 1 }, 'cn'],
    ['sea_snapper', '🐠', '紅燒紅鯛魚', 'Braised red snapper', { snapper: 1, ginger: 1, soysauce: 1, tofu: 1 }, 'cn'],
    ['sea_abalonecongee', '🥣', '鮑魚粥', 'Abalone congee', { abalone: 1, rice: 1, greenonion: 1 }, 'cn'],
    ['sea_sardinenoodle', '🍝', '沙丁魚番茄麵', 'Sardine tomato noodles', { sardine: 1, tomato: 1, noodles: 1, garlic: 1 }, 'it'],
    ['sea_mussel', '🥘', '奶油白酒淡菜', 'Creamy mussels', { mussel: 1, butter: 1, garlic: 1, milk: 1 }, 'fr'],
    ['sea_lobster', '🦞', '奶油焗龍蝦', 'Baked buttery lobster', { lobster: 1, butter: 1, garlic: 1, cheese: 1 }, 'fr'],
    ['sea_fishchips', '🍟', '炸魚薯條', 'Fish and chips', { flounder: 1, potato: 2, flour: 1 }, 'gb'],
    ['sea_clamchowder', '🥣', '蛤蜊濃湯', 'Clam chowder', { clam: 1, potato: 1, milk: 1, butter: 1 }, 'us'],
    ['sea_hotpot', '🍲', '海鮮大鍋', 'Seafood pot', { shrimp: 1, clam: 1, squid: 1, cabbage: 1 }, 'home']
  ];
  SR.forEach(r => { RECIPES.push([r[0], r[1], r[2], r[3], r[4]]); KC.recCuis[r[0]] = r[5]; });
  // 每種海鮮的圖在 kitchen/sea-pics.js，其他新海鮮、分類和料理在 kitchen/seafood.js
}
// 新果汁：用比較貴、比較難種的作物，賺得比西瓜汁多
// 廚房食材田裡也能種：代號用 g_ 開頭（不跟商店的東西重複）；收成時直接放進廚房的食材櫃，料理馬上能用
// [廚房食材代號, 長大秒數, 一顆種子金幣, 賣價]
const HARV = {}, KC_FIELD = [
 ['greenonion', 60, 1, 8],
 ['bokchoy', 60, 1, 8],
 ['lettuce', 60, 1, 8],
 ['spinach', 60, 1, 8],
 ['garlic', 90, 1, 10],
 ['chili', 90, 2, 10],
 ['ginger', 90, 2, 10],
 ['basil', 60, 1, 8],
 ['mint', 60, 1, 8],
 ['lemongrass', 90, 2, 10],
 ['peas', 90, 1, 10],
 ['beans', 90, 1, 10],
 ['chickpea', 120, 2, 12],
 ['peanut', 120, 2, 12],
 ['mushroom', 90, 2, 12],
 ['bellpepper', 120, 2, 12],
 ['wintermelon', 180, 3, 14],
 ['cassava', 150, 2, 12],
 ['rice', 120, 2, 12],
 ['stickyrice', 120, 2, 12],
 ['oats', 120, 2, 12],
 ['barley', 120, 2, 12],
 ['sugarcane', 180, 3, 16],
 ['tealeaf', 180, 3, 18],
 ['olive', 180, 3, 16],
 ['apple', 180, 3, 16],
 ['orange', 180, 3, 16],
 ['lemon', 180, 3, 16],
 ['lime', 180, 3, 16],
 ['cherries', 180, 3, 18],
 ['banana', 210, 4, 18],
 ['mango', 210, 4, 20],
 ['pineapple', 210, 4, 20],
 ['papaya', 210, 4, 20],
 ['avocado', 240, 4, 22],
 ['coconut', 240, 4, 22],
 ['dates', 240, 4, 22]
];
// 收成：廚房食材（雞蛋類放食材櫃、水果香料放「東西」）直接進廚房，一般作物進菜籃
function harvest(w, id, n) {
  const k = HARV[id]; if (!k) { w.basket[id] = (w.basket[id] || 0) + n; return; }
  if (find(PRODUCTS, k)) w.pantry[k] = (w.pantry[k] || 0) + n; else { w.things = w.things || {}; w.things[k] = (w.things[k] || 0) + n; }
}
RECIPES.push(['juice_strawberry', '🍓', '草莓汁', 'Strawberry juice', {berry: 3}], ['juice_pumpkin', '🎃', '南瓜奶昔', 'Pumpkin milkshake', {pumpkin: 2, milk: 1}], ['juice_fruitmix', '🍹', '綜合果汁', 'Fruit mix juice', {melon: 1, berry: 2}], ['juice_melonberry', '🍉', '西瓜草莓冰沙', 'Watermelon strawberry smoothie', {melon: 2, berry: 2}], ['juice_rainbow', '🌈', '彩虹蔬果汁', 'Rainbow fruit and veggie juice', {carrot: 1, tomato: 1, berry: 1, melon: 1, pumpkin: 1}]);
KC.drinks.push('juice_strawberry', 'juice_pumpkin', 'juice_fruitmix', 'juice_melonberry', 'juice_rainbow');
KC.ico.juice_strawberry = "<path d='M11 9 L29 9 L26 35 Q26 37 24 37 L16 37 Q14 37 14 35Z' fill='#fff5f5' stroke='#8a6d6d' stroke-width='1.5' stroke-linejoin='round'/><path d='M11.6 14.0 L28.4 14.0 L27.2 25.0 L12.8 25.0 Z' fill='#ff8fa3'/><path d='M12.8 25.0 L27.2 25.0 L25.9 36.0 L14.1 36.0 Z' fill='#ff5c7c'/><path d='M12 14 Q16 12 20 14 T28 14' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.2'/><path d='M30 3 L25 13' stroke='#4caf50' stroke-width='2.5' stroke-linecap='round'/><circle cx='9' cy='11' r='4.5' fill='#e53935'/><path d='M6 8.5 L9 7 L12 8.5 L9 10Z' fill='#43a047'/><circle cx='8' cy='11' r='.7' fill='#ffe082'/><circle cx='10.5' cy='12.5' r='.7' fill='#ffe082'/>";
KC.ico.juice_pumpkin = "<path d='M11 9 L29 9 L26 35 Q26 37 24 37 L16 37 Q14 37 14 35Z' fill='#fff5f5' stroke='#8a6d6d' stroke-width='1.5' stroke-linejoin='round'/><path d='M11.6 14.0 L28.4 14.0 L27.6 21.3 L12.4 21.3 Z' fill='#ffe0b2'/><path d='M12.4 21.3 L27.6 21.3 L26.7 28.7 L13.3 28.7 Z' fill='#ffa726'/><path d='M13.3 28.7 L26.7 28.7 L25.9 36.0 L14.1 36.0 Z' fill='#fb8c00'/><path d='M12 14 Q16 12 20 14 T28 14' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.2'/><path d='M30 3 L25 13' stroke='#8d6e63' stroke-width='2.5' stroke-linecap='round'/><circle cx='9' cy='11' r='4.6' fill='#ef6c00'/><path d='M7.2 7 Q6.5 11 7.5 15 M10.8 7 Q11.5 11 10.5 15' stroke='#bf360c' stroke-width='.8' fill='none'/><rect x='8.4' y='5' width='1.4' height='3' rx='.7' fill='#558b2f'/>";
KC.ico.juice_fruitmix = "<path d='M11 9 L29 9 L26 35 Q26 37 24 37 L16 37 Q14 37 14 35Z' fill='#fff5f5' stroke='#8a6d6d' stroke-width='1.5' stroke-linejoin='round'/><path d='M11.6 14.0 L28.4 14.0 L27.6 21.3 L12.4 21.3 Z' fill='#ffe066'/><path d='M12.4 21.3 L27.6 21.3 L26.7 28.7 L13.3 28.7 Z' fill='#ff9e5e'/><path d='M13.3 28.7 L26.7 28.7 L25.9 36.0 L14.1 36.0 Z' fill='#ff4d5e'/><path d='M12 14 Q16 12 20 14 T28 14' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.2'/><path d='M30 3 L25 13' stroke='#4caf50' stroke-width='2.5' stroke-linecap='round'/><circle cx='9' cy='11' r='4.5' fill='#e53935'/><path d='M6 8.5 L9 7 L12 8.5 L9 10Z' fill='#43a047'/><circle cx='8' cy='11' r='.7' fill='#ffe082'/><circle cx='10.5' cy='12.5' r='.7' fill='#ffe082'/><circle cx='5' cy='17' r='3' fill='#ffd54f'/>";
KC.ico.juice_melonberry = "<path d='M11 9 L29 9 L26 35 Q26 37 24 37 L16 37 Q14 37 14 35Z' fill='#fff5f5' stroke='#8a6d6d' stroke-width='1.5' stroke-linejoin='round'/><path d='M11.6 14.0 L28.4 14.0 L27.2 25.0 L12.8 25.0 Z' fill='#ffb3c1'/><path d='M12.8 25.0 L27.2 25.0 L25.9 36.0 L14.1 36.0 Z' fill='#ff6b81'/><path d='M12 14 Q16 12 20 14 T28 14' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.2'/><path d='M30 3 L25 13' stroke='#4caf50' stroke-width='2.5' stroke-linecap='round'/><path d='M2 8 A8 8 0 0 0 18 8Z' fill='#ff4d5e' stroke='#43a047' stroke-width='2' stroke-linejoin='round'/><circle cx='7' cy='10.5' r='.8' fill='#3e2723'/><circle cx='10' cy='12.5' r='.8' fill='#3e2723'/><circle cx='13' cy='10.5' r='.8' fill='#3e2723'/>";
KC.ico.juice_rainbow = "<path d='M11 9 L29 9 L26 35 Q26 37 24 37 L16 37 Q14 37 14 35Z' fill='#fff5f5' stroke='#8a6d6d' stroke-width='1.5' stroke-linejoin='round'/><path d='M11.6 14.0 L28.4 14.0 L27.9 18.4 L12.1 18.4 Z' fill='#ab7bd6'/><path d='M12.1 18.4 L27.9 18.4 L27.4 22.8 L12.6 22.8 Z' fill='#66bb6a'/><path d='M12.6 22.8 L27.4 22.8 L26.9 27.2 L13.1 27.2 Z' fill='#ffd54f'/><path d='M13.1 27.2 L26.9 27.2 L26.4 31.6 L13.6 31.6 Z' fill='#ff9800'/><path d='M13.6 31.6 L26.4 31.6 L25.9 36.0 L14.1 36.0 Z' fill='#ff4d5e'/><path d='M12 14 Q16 12 20 14 T28 14' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.2'/><path d='M30 3 L25 13' stroke='#4caf50' stroke-width='2.5' stroke-linecap='round'/><path d='M3 12 A7 7 0 0 1 17 12' fill='none' stroke='#ff4d5e' stroke-width='1.6'/><path d='M5 12 A5 5 0 0 1 15 12' fill='none' stroke='#ffd54f' stroke-width='1.6'/><path d='M7 12 A3 3 0 0 1 13 12' fill='none' stroke='#66bb6a' stroke-width='1.6'/>";
SHOPS.push(['world', '🌍', '世界食材行', 'World food market', '#00897b', KC.newP.concat(KC.oldPShop).map(p => [p[0], p[1], p[2], p[3], p[4], 'g'])]);
TOWN.push('world');
MK.push(...KC.mk); MK_CAT.push(['ingr', '🧂', 'Ingredients', '食材']);
Object.assign(MKI, KC.ico); // 沒有合適表情符號的食材和料理（臭豆腐、高麗菜、雞排…）用自己畫的小圖
