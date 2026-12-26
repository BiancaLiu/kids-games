/* 【kitchen/seafood.js】海鮮：新的海鮮（名字、價錢、常見度）、分類、海鮮料理和料理的圖 */
// 圖只放一份在頁面裡，其他地方用 <use> 拿來用，所以圖鑑、市集、廚房同時出現很多張也不會變慢
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(SEA_PIC).map(([k, p]) => `<symbol id="sea-${k}" viewBox="0 0 40 40">${p}</symbol>`).join('')}</svg>`);
const seaUse = (k, x = 0, y = 0, w = 40) => `<use href='#sea-${k}' x='${x}' y='${y}' width='${w}' height='${w}'/>`;
Object.keys(SEA_PIC).forEach(k => { KC.ico[k] = seaUse(k); });
// 肉舖賣的螃蟹、龍蝦、魷魚、牡蠣，買了是放在「買的」（things），釣到的放食材櫃（pantry），煮的時候兩邊都算
const SEA_THING = ['crab', 'lobster', 'squid', 'oyster'];
{
  // [代號, 圖示, 中文, 英文, 賣價, 0 常見／1 少見／2 稀有]；價錢和常見度參考：常見 45～60、少見 85～120、稀有 150～210
  // 名單參考《臺灣海鮮選擇指南》，不放建議避免食用的（黃魚、土魠、鸚哥魚、野生石斑、鯊魚…），也不放保育類和有毒的（河魨）
  const NEW = [
    ['hairtail', '🐟', '白帶魚', 'Hairtail', 55, 0], ['mahi', '🐟', '鬼頭刀', 'Mahi-mahi', 60, 0], ['threadfin', '🐟', '午仔魚', 'Threadfin', 90, 1], ['mullet', '🐟', '烏魚', 'Gray mullet', 95, 1],
    ['tilapia', '🐟', '台灣鯛（吳郭魚）', 'Tilapia', 45, 0], ['cobia', '🐟', '海鱺', 'Cobia', 100, 1], ['barramundi', '🐟', '金目鱸', 'Barramundi', 90, 1], ['swordfish', '🐟', '旗魚', 'Swordfish', 170, 2],
    ['amberjack', '🐟', '紅魽', 'Amberjack', 110, 1], ['skipjack', '🐟', '鰹魚', 'Skipjack tuna', 60, 0], ['yellowfin', '🐟', '黃鰭鮪', 'Yellowfin tuna', 180, 2], ['horsemackerel', '🐟', '竹筴魚', 'Horse mackerel', 50, 0],
    ['anchovy', '🐟', '鯷魚', 'Anchovy', 45, 0], ['blackporgy', '🐟', '黑鯛', 'Black porgy', 100, 1], ['goldenthread', '🐠', '金線魚', 'Golden threadfin bream', 85, 1], ['tilefish', '🐠', '馬頭魚', 'Tilefish', 110, 1],
    ['rabbitfish', '🐟', '臭肚魚', 'Rabbitfish', 55, 0], ['filefish', '🐟', '剝皮魚', 'Filefish', 55, 0], ['flyingfish', '🐟', '飛魚', 'Flying fish', 60, 0], ['moonfish', '🐟', '皮刀魚', 'Moonfish', 50, 0],
    ['bigeye', '🐠', '紅目鰱', 'Red bigeye', 85, 1], ['sillago', '🐟', '沙鮻', 'Sillago', 55, 0], ['butterfish', '🐟', '肉魚', 'Butterfish', 55, 0], ['pompano', '🐠', '金鯧', 'Golden pompano', 90, 1],
    ['fusilier', '🐠', '烏尾冬', 'Fusilier', 55, 0], ['rockfish', '🐠', '石狗公', 'Rockfish', 95, 1], ['grunt', '🐟', '黃雞魚', 'Chicken grunt', 90, 1], ['yellowbackbream', '🐠', '赤鯮', 'Yellowback sea bream', 110, 1],
    ['ayu', '🐟', '香魚', 'Sweetfish', 85, 1], ['rainbowtrout', '🐟', '虹鱒', 'Rainbow trout', 85, 1], ['halibut', '🐟', '大比目魚', 'Halibut', 160, 2], ['monkfish', '🐟', '鮟鱇魚', 'Monkfish', 170, 2],
    ['herring', '🐟', '鯡魚', 'Herring', 50, 0], ['capelin', '🐟', '柳葉魚', 'Capelin', 50, 0],
    ['tigerprawn', '🦐', '草蝦', 'Tiger prawn', 90, 1], ['sakurashrimp', '🦐', '櫻花蝦', 'Sakura shrimp', 100, 1], ['sweetshrimp', '🦐', '甜蝦', 'Sweet shrimp', 95, 1], ['riverprawn', '🦐', '泰國蝦', 'Giant river prawn', 100, 1], ['mantisshrimp', '🦐', '蝦蛄', 'Mantis shrimp', 95, 1],
    ['slipperlobster', '🦞', '蝦蛄頭（扇蝦）', 'Slipper lobster', 160, 2], ['threespotcrab', '🦀', '三點蟹', 'Three-spot crab', 90, 1], ['mudcrab', '🦀', '紅蟳', 'Mud crab', 160, 2], ['frogcrab', '🦀', '旭蟹', 'Frog crab', 170, 2], ['kingcrab', '🦀', '帝王蟹', 'King crab', 210, 2], ['snowcrab', '🦀', '松葉蟹', 'Snow crab', 190, 2],
    ['freshclam', '🐚', '蜆仔', 'Freshwater clam', 45, 0], ['bloodclam', '🐚', '血蛤', 'Blood clam', 85, 1], ['razorclam', '🐚', '竹蟶', 'Razor clam', 85, 1], ['smallabalone', '🐚', '九孔', 'Small abalone', 110, 1], ['babylonsnail', '🐚', '鳳螺', 'Babylon snail', 85, 1], ['turbansnail', '🐚', '蠑螺', 'Turban snail', 95, 1], ['penshell', '🐚', '牛角貝', 'Pen shell', 95, 1], ['surfclam', '🐚', '北寄貝', 'Surf clam', 95, 1], ['geoduck', '🐚', '象拔蚌', 'Geoduck', 180, 2],
    ['swordtipsquid', '🦑', '透抽', 'Swordtip squid', 90, 1], ['reefsquid', '🦑', '軟絲', 'Reef squid', 110, 1], ['fireflysquid', '🦑', '螢火魷', 'Firefly squid', 150, 2], ['cuttlefish', '🦑', '花枝', 'Cuttlefish', 85, 1],
    ['jellyfish', '🪼', '海蜇', 'Jellyfish', 50, 0], ['seacucumber', '🐚', '海參', 'Sea cucumber', 160, 2],
    ['kelp', '🌿', '海帶', 'Kelp', 45, 0], ['wakame', '🌿', '裙帶菜（海帶芽）', 'Wakame', 45, 0], ['seagrapes', '🌿', '海葡萄', 'Sea grapes', 85, 1], ['agarweed', '🌿', '石花菜', 'Agar weed', 50, 0]
  ];
  NEW.forEach(x => { SEA.push(x); PRODUCTS.push([x[0], x[1], x[2]]); EN[x[0]] = x[3]; SELLP[x[0]] = x[4]; });
  [['crab', 55, 1], ['lobster', 90, 2], ['squid', 45, 1], ['oyster', 40, 1]].forEach(([k, p, t]) => { const x = THINGS.find(y => y[0] === k); SEA.push([k, x[1], x[2], x[3], p, t]); PRODUCTS.push([k, x[1], x[2]]); EN[k] = EN[k] || x[3]; SELLP[k] = Math.round(x[4] / 2); });

  // 海鮮料理：[代號, 圖示, 中文, 英文, 食材, 哪一國, 盛在什麼裡]
  const R = [
    ['hairtail', '🐟', '香煎白帶魚', 'Pan-fried hairtail', { hairtail: 1, salt: 1, ginger: 1 }, 'tw', 'plate'],
    ['mahi', '🐟', '炸鬼頭刀魚排', 'Fried mahi-mahi', { mahi: 1, flour: 1, egg: 1 }, 'tw', 'plate'],
    ['threadfin', '🐟', '蒜蒸午仔魚', 'Steamed threadfin with garlic', { threadfin: 1, garlic: 1, greenonion: 1 }, 'tw', 'plate'],
    ['mullet', '🍲', '薑絲烏魚湯', 'Mullet ginger soup', { mullet: 1, ginger: 1, greenonion: 1 }, 'tw', 'soup'],
    ['tilapia', '🐟', '糖醋鯛魚片', 'Sweet and sour tilapia', { tilapia: 1, ketchup: 1, onion: 1, pineapple: 1 }, 'tw', 'plate'],
    ['cobia', '🍚', '海鱺蓋飯', 'Cobia rice bowl', { cobia: 1, rice: 1, seaweed: 1, soysauce: 1 }, 'jp', 'rice'],
    ['barramundi', '🍲', '金目鱸魚湯', 'Barramundi soup', { barramundi: 1, ginger: 1, greenonion: 1 }, 'tw', 'soup'],
    ['swordfish', '🍢', '旗魚黑輪', 'Swordfish fish cakes', { swordfish: 1, starch: 1, egg: 1 }, 'tw', 'plate'],
    ['amberjack', '🍲', '紅魽味噌湯', 'Amberjack miso soup', { amberjack: 1, miso: 1, tofu: 1, greenonion: 1 }, 'tw', 'soup'],
    ['skipjack', '🍙', '鰹魚飯糰', 'Skipjack rice ball', { skipjack: 1, rice: 1, seaweed: 1, soysauce: 1 }, 'jp', 'rice'],
    ['yellowfin', '🥗', '黃鰭鮪沙拉', 'Yellowfin tuna salad', { yellowfin: 1, lettuce: 1, tomato: 1, olive: 1 }, 'us', 'salad'],
    ['horsemackerel', '🐟', '炸竹筴魚', 'Fried horse mackerel', { horsemackerel: 1, flour: 1, egg: 1, cabbage: 1 }, 'jp', 'plate'],
    ['anchovy', '🍕', '鯷魚披薩', 'Anchovy pizza', { anchovy: 1, flour: 1, tomato: 1, cheese: 1 }, 'it', 'pizza'],
    ['blackporgy', '🐟', '清蒸黑鯛', 'Steamed black porgy', { blackporgy: 1, ginger: 1, greenonion: 1, soysauce: 1 }, 'cn', 'plate'],
    ['goldenthread', '🐠', '香煎金線魚', 'Pan-fried golden threadfin', { goldenthread: 1, salt: 1, lemon: 1 }, 'tw', 'plate'],
    ['tilefish', '🐠', '酥煎馬頭魚', 'Crispy tilefish', { tilefish: 1, salt: 1, ginger: 1 }, 'jp', 'plate'],
    ['rabbitfish', '🍲', '臭肚魚湯', 'Rabbitfish soup', { rabbitfish: 1, ginger: 1, greenonion: 1 }, 'tw', 'soup'],
    ['filefish', '🍲', '剝皮魚豆腐湯', 'Filefish tofu soup', { filefish: 1, tofu: 1, ginger: 1 }, 'tw', 'soup'],
    ['flyingfish', '🐟', '烤飛魚', 'Grilled flying fish', { flyingfish: 1, salt: 1, lime: 1 }, 'tw', 'grill'],
    ['moonfish', '🐟', '香煎皮刀魚', 'Pan-fried moonfish', { moonfish: 1, salt: 1, flour: 1 }, 'tw', 'plate'],
    ['bigeye', '🐠', '紅燒紅目鰱', 'Braised red bigeye', { bigeye: 1, soysauce: 1, ginger: 1, garlic: 1 }, 'tw', 'plate'],
    ['sillago', '🍤', '沙鮻天婦羅', 'Sillago tempura', { sillago: 1, flour: 1, egg: 1 }, 'jp', 'plate'],
    ['butterfish', '🐟', '乾煎肉魚', 'Pan-fried butterfish', { butterfish: 1, salt: 1, ginger: 1 }, 'tw', 'plate'],
    ['pompano', '🐠', '清蒸金鯧', 'Steamed golden pompano', { pompano: 1, ginger: 1, greenonion: 1, soysauce: 1 }, 'cn', 'plate'],
    ['fusilier', '🐠', '酥炸烏尾冬', 'Fried fusilier', { fusilier: 1, flour: 1, salt: 1 }, 'tw', 'plate'],
    ['rockfish', '🍲', '石狗公味噌湯', 'Rockfish miso soup', { rockfish: 1, miso: 1, greenonion: 1 }, 'tw', 'soup'],
    ['grunt', '🥣', '黃雞魚粥', 'Chicken grunt congee', { grunt: 1, rice: 1, ginger: 1 }, 'tw', 'soup'],
    ['yellowbackbream', '🍜', '赤鯮湯麵', 'Sea bream noodle soup', { yellowbackbream: 1, noodles: 1, ginger: 1, greenonion: 1 }, 'tw', 'noodle'],
    ['ayu', '🐟', '鹽烤香魚', 'Salt-grilled sweetfish', { ayu: 1, salt: 1, lemon: 1 }, 'jp', 'grill'],
    ['rainbowtrout', '🐟', '奶油煎鱒魚', 'Buttery trout', { rainbowtrout: 1, butter: 1, lemon: 1 }, 'fr', 'plate'],
    ['halibut', '🐟', '香草烤大比目魚', 'Baked halibut with herbs', { halibut: 1, olive: 1, basil: 1, lemon: 1 }, 'us', 'plate'],
    ['monkfish', '🍲', '鮟鱇魚鍋', 'Monkfish hot pot', { monkfish: 1, cabbage: 1, tofu: 1, mushroom: 1 }, 'jp', 'pot'],
    ['herring', '🥗', '鯡魚馬鈴薯沙拉', 'Herring potato salad', { herring: 1, potato: 1, onion: 1 }, 'de', 'salad'],
    ['capelin', '🐟', '烤柳葉魚', 'Grilled capelin', { capelin: 2, salt: 1, lemon: 1 }, 'jp', 'grill'],
    ['tigerprawn', '🍤', '鹽烤草蝦', 'Salt-grilled tiger prawns', { tigerprawn: 2, salt: 1, lemon: 1 }, 'tw', 'grill'],
    ['sakurashrimp', '🍚', '櫻花蝦炒飯', 'Sakura shrimp fried rice', { sakurashrimp: 1, rice: 1, egg: 1, greenonion: 1 }, 'tw', 'rice'],
    ['sweetshrimp', '🍣', '甜蝦壽司', 'Sweet shrimp sushi', { sweetshrimp: 1, rice: 1, seaweed: 1 }, 'jp', 'sushi'],
    ['riverprawn', '🦐', '泰式烤大頭蝦', 'Thai grilled river prawns', { riverprawn: 2, garlic: 1, chili: 1, lime: 1 }, 'th', 'grill'],
    ['mantisshrimp', '🦐', '椒鹽蝦蛄', 'Salt and pepper mantis shrimp', { mantisshrimp: 1, garlic: 1, chili: 1, salt: 1 }, 'cn', 'plate'],
    ['slipperlobster', '🦞', '蒜蒸蝦蛄頭', 'Garlic slipper lobster', { slipperlobster: 1, garlic: 1, greenonion: 1 }, 'tw', 'plate'],
    ['rocklobster', '🥗', '龍蝦沙拉', 'Rock lobster salad', { rocklobster: 1, lettuce: 1, tomato: 1, egg: 1 }, 'tw', 'salad'],
    ['bluecrab', '🦀', '蔥薑炒花蟹', 'Ginger blue crab', { bluecrab: 1, ginger: 1, greenonion: 1 }, 'tw', 'plate'],
    ['threespotcrab', '🍲', '三點蟹味噌湯', 'Crab miso soup', { threespotcrab: 1, miso: 1, tofu: 1 }, 'tw', 'soup'],
    ['mudcrab', '🍚', '紅蟳米糕', 'Mud crab sticky rice', { mudcrab: 1, stickyrice: 1, mushroom: 1, soysauce: 1 }, 'tw', 'rice'],
    ['frogcrab', '🦀', '清蒸旭蟹', 'Steamed frog crab', { frogcrab: 1, ginger: 1 }, 'tw', 'plate'],
    ['kingcrab', '🦀', '奶油烤帝王蟹', 'Buttery king crab', { kingcrab: 1, butter: 1, lemon: 1 }, 'us', 'plate'],
    ['snowcrab', '🍲', '松葉蟹火鍋', 'Snow crab hot pot', { snowcrab: 1, cabbage: 1, tofu: 1, mushroom: 1 }, 'jp', 'pot'],
    ['freshclam', '🍲', '薑絲蜆湯', 'Freshwater clam soup', { freshclam: 2, ginger: 1 }, 'tw', 'soup'],
    ['bloodclam', '🐚', '蒜味血蛤', 'Garlic blood clams', { bloodclam: 1, garlic: 1, soysauce: 1 }, 'tw', 'plate'],
    ['razorclam', '🐚', '塔香炒竹蟶', 'Razor clams with basil', { razorclam: 1, basil: 1, garlic: 1, chili: 1 }, 'tw', 'plate'],
    ['smallabalone', '🐚', '蒜蒸九孔', 'Steamed small abalone', { smallabalone: 2, garlic: 1, greenonion: 1 }, 'tw', 'plate'],
    ['babylonsnail', '🐚', '塔香炒鳳螺', 'Babylon snails with basil', { babylonsnail: 1, basil: 1, garlic: 1, chili: 1 }, 'tw', 'plate'],
    ['turbansnail', '🐚', '壺燒蠑螺', 'Grilled turban snail', { turbansnail: 1, soysauce: 1, butter: 1 }, 'jp', 'grill'],
    ['penshell', '🐚', '奶油牛角貝', 'Buttery pen shell', { penshell: 1, butter: 1, garlic: 1 }, 'fr', 'plate'],
    ['surfclam', '🍣', '北寄貝壽司', 'Surf clam sushi', { surfclam: 1, rice: 1, seaweed: 1 }, 'jp', 'sushi'],
    ['geoduck', '🍲', '象拔蚌火鍋', 'Geoduck hot pot', { geoduck: 1, ginger: 1, greenonion: 1, bokchoy: 1 }, 'cn', 'pot'],
    ['swordtipsquid', '🦑', '鹽烤透抽', 'Grilled swordtip squid', { swordtipsquid: 1, salt: 1, lemon: 1 }, 'tw', 'grill'],
    ['reefsquid', '🥗', '涼拌軟絲', 'Chilled reef squid', { reefsquid: 1, cucumber: 1, lemon: 1 }, 'tw', 'salad'],
    ['fireflysquid', '🍝', '螢火魷義大利麵', 'Firefly squid pasta', { fireflysquid: 1, noodles: 1, garlic: 1, olive: 1 }, 'jp', 'noodle'],
    ['cuttlefish', '🍡', '花枝丸', 'Cuttlefish balls', { cuttlefish: 1, starch: 1, egg: 1 }, 'tw', 'plate'],
    ['jellyfish', '🥗', '涼拌海蜇皮', 'Jellyfish salad', { jellyfish: 1, cucumber: 1, carrot: 1 }, 'tw', 'salad'],
    ['seacucumber', '🥘', '紅燒海參', 'Braised sea cucumber', { seacucumber: 1, mushroom: 1, soysauce: 1, bokchoy: 1 }, 'cn', 'plate'],
    ['kelp', '🍲', '海帶排骨湯', 'Kelp and meat soup', { kelp: 1, meat: 1, ginger: 1 }, 'tw', 'soup'],
    ['wakame', '🍲', '海帶芽蛋花湯', 'Wakame egg soup', { wakame: 1, egg: 1, greenonion: 1 }, 'tw', 'soup'],
    ['seagrapes', '🥗', '海葡萄沙拉', 'Sea grape salad', { seagrapes: 1, lettuce: 1, tomato: 1 }, 'jp', 'salad'],
    ['agarweed', '🍮', '石花凍', 'Agar jelly', { agarweed: 1, honey: 1, lemon: 1 }, 'tw', 'soup']
  ];
  R.forEach(r => { const id = 'sd_' + r[0]; RECIPES.push([id, r[1], r[2], r[3], r[4]]); KC.recCuis[id] = r[5]; KC.ico[id] = seaDish(r[6], [r[0]]); });
  // 原本的海鮮料理沒有圖，也用同一套畫：盤子、碗、鍋子＋那一種海鮮
  Object.entries({ saury: ['grill', 'saury'], tunasushi: ['sushi', 'tuna'], eelrice: ['rice', 'eel'], salmonbowl: ['rice', 'salmon'], milkfishcongee: ['soup', 'milkfish'], pomfretfry: ['plate', 'pomfret'], groupersoup: ['soup', 'grouper'], mackerel: ['plate', 'mackerel'], seabass: ['plate', 'seabass'], scallopfried: ['rice', 'scallop'], snapper: ['plate', 'snapper'], abalonecongee: ['soup', 'abalone'], sardinenoodle: ['noodle', 'sardine'], mussel: ['pot', 'mussel'], lobster: ['plate', 'lobster'], clamchowder: ['soup', 'clam'], hotpot: ['pot', 'shrimp', 'clam'], octoball: ['plate', 'octopus'], whitebaitegg: ['plate', 'whitebait'], fishchips: ['plate', 'flounder'] })
    .forEach(([id, [v, ...f]]) => { KC.ico['sea_' + id] = seaDish(v, f); });
}
function seaDish(kind, f) { // 料理的圖：先畫容器，再放上那一種海鮮
  const O = "stroke='#8b9aa3' stroke-width='.8' stroke-linejoin='round'", put = (x, y, w) => (f.length > 1 ? seaUse(f[0], x - w * .12, y + 1, w * .66) + seaUse(f[1], x + w * .5, y + w * .22, w * .56) : seaUse(f[0], x, y, w));
  const leaf = (x, y) => `<path d='M${x} ${y}q2.6-3 5-1.6q-1 2.8-5 1.6Z' fill='#4caf50' stroke='#2e7d32' stroke-width='.4'/>`, lemon = (x, y) => `<circle cx='${x}' cy='${y}' r='2.6' fill='#fff3b0' stroke='#e0a800' stroke-width='.9'/><path d='M${x} ${y - 2}v4M${x - 2} ${y}h4' stroke='#f3c742' stroke-width='.5'/>`;
  const steam = "<path d='M13 7q-2-2 0-4M20 6q-2-2 0-4M27 7q-2-2 0-4' fill='none' stroke='#b0bec5' stroke-width='1.1' stroke-linecap='round'/>";
  const bowl = (c, in_) => `<path d='M2.5 19H37.5Q36.6 33 26 37H14Q3.4 33 2.5 19Z' fill='${c}' ${O}/><ellipse cx='20' cy='19' rx='17.5' ry='6.6' fill='#fff' ${O}/><ellipse cx='20' cy='19.4' rx='15' ry='5' fill='${in_}'/>`;
  if (kind === 'soup') return steam + bowl('#e8f1f5', '#f3dfae') + put(8.5, 6.5, 23) + leaf(6, 21.5) + leaf(28, 22.5);
  if (kind === 'pot') return steam + `<path d='M1 20h4M35 20h4' stroke='#5d4037' stroke-width='3' stroke-linecap='round'/><path d='M4 18H36L34 32Q33 36.5 28 36.5H12Q7 36.5 6 32Z' fill='#8d5a3b' stroke='#4e2f1c' stroke-width='.9' stroke-linejoin='round'/><ellipse cx='20' cy='18.5' rx='16' ry='6' fill='#6d4329' stroke='#4e2f1c' stroke-width='.8'/><ellipse cx='20' cy='19' rx='13.6' ry='4.6' fill='#f0d9a4'/>` + put(8, 5.5, 24) + leaf(6.6, 21.6);
  if (kind === 'noodle') return bowl('#d7ecf7', '#f6d488') + "<path d='M8 20q3-3 6 0t6 0 6 0 6 0M9 22.4q3-3 6 0t6 0 6 0 5-1' fill='none' stroke='#e0a93a' stroke-width='1.2'/>" + put(8.5, 5.5, 23) + leaf(28, 22.5);
  if (kind === 'rice') return `<path d='M3 20H37Q36 33.6 26 37H14Q4 33.6 3 20Z' fill='#c0504d' stroke='#7b2d2b' stroke-width='.9' stroke-linejoin='round'/><path d='M3.6 20Q5 9.6 20 9Q35 9.6 36.4 20Q28 24 20 24Q12 24 3.6 20Z' fill='#fffdf6' stroke='#cfc6b2' stroke-width='.8'/><path d='M8 18l1 .8M12 13l1 .7M31 17l-1 .8M27 12.6l-1 .8' stroke='#d8cfba' stroke-width='.7' stroke-linecap='round'/>` + put(8, 3.4, 24) + leaf(7, 21);
  if (kind === 'sushi') return `<ellipse cx='20' cy='33' rx='17.5' ry='3.6' fill='#a1764a' stroke='#6b4a28' stroke-width='.8'/><path d='M7 24Q7 18.6 12 18.6H28Q33 18.6 33 24V28Q33 32 28 32H12Q7 32 7 28Z' fill='#fffdf6' stroke='#cfc6b2' stroke-width='.9'/><path d='M10 27l1 .7M15 29l1-.6M25 28.6l1 .6M29 26l1-.6' stroke='#d8cfba' stroke-width='.7' stroke-linecap='round'/>` + put(7, 2.4, 26) + "<path d='M17.6 23.4H22.4V32H17.6Z' fill='#24402f' stroke='#14261b' stroke-width='.5'/>";
  if (kind === 'pizza') return "<circle cx='20' cy='20' r='17.6' fill='#e0a458' stroke='#a5662a' stroke-width='.9'/><circle cx='20' cy='20' r='14.6' fill='#e4573d'/><path d='M8 15Q14 9 20 9T32 15Q34 22 30 28Q24 33 18 32Q9 30 7.4 22Z' fill='#ffd873'/><circle cx='13' cy='26' r='2.4' fill='#e4573d'/><circle cx='28' cy='13.6' r='2.2' fill='#e4573d'/>" + seaUse(f[0], 8, 4, 18) + seaUse(f[0], 15, 14, 18) + leaf(12, 13) + leaf(26, 28);
  if (kind === 'grill') return "<rect x='2' y='24' width='36' height='11' rx='3' fill='#4a4a4a' stroke='#222' stroke-width='.8'/><path d='M4 27.4H36M4 31.4H36' stroke='#8a8a8a' stroke-width='.9'/><path d='M8 35v3M32 35v3' stroke='#222' stroke-width='1.6' stroke-linecap='round'/>" + put(5, 1.6, 30) + lemon(32.6, 26.6);
  if (kind === 'salad') return `<path d='M3 21H37Q35.6 33 26 36H14Q4.4 33 3 21Z' fill='#e3f2e1' ${O}/><path d='M3.6 21q1-5 5-4.4q1-4.6 5.6-3.4q2.6-4 6.4-1.6q4-2.4 6.6 1.4q4.6-1 5 3.6q3.6.4 4.2 4.4Q28 24.4 20 24.4T3.6 21Z' fill='#8bc34a' stroke='#558b2f' stroke-width='.8' stroke-linejoin='round'/>` + put(8, 3.6, 24) + "<circle cx='9' cy='20.4' r='2.2' fill='#ef5350' stroke='#b71c1c' stroke-width='.5'/><circle cx='31.4' cy='20.4' r='2.2' fill='#ef5350' stroke='#b71c1c' stroke-width='.5'/>";
  return `<ellipse cx='20' cy='27' rx='18.4' ry='9' fill='#fff' ${O}/><ellipse cx='20' cy='26.4' rx='14' ry='6.2' fill='#eef3f5'/>` + put(5, 4.4, 30) + leaf(4.6, 28.6) + lemon(32.6, 29.4);
}
// 分類：釣魚池的海鮮圖鑑和市集的海鮮攤都用這份順序
const SEA_CAT = [
  ['fish', '🐟', '魚', 'Fish', 'mackerel milkfish sardine saury whitebait hairtail mahi tilapia horsemackerel skipjack anchovy moonfish rabbitfish filefish flyingfish sillago butterfish fusilier herring capelin seabass barramundi threadfin mullet pomfret pompano cobia amberjack blackporgy goldenthread tilefish bigeye rockfish grunt yellowbackbream eel flounder cod salmon rainbowtrout ayu snapper grouper swordfish yellowfin tuna halibut monkfish'],
  ['crus', '🦐', '蝦和蟹', 'Shrimp and crabs', 'shrimp tigerprawn sakurashrimp sweetshrimp riverprawn mantisshrimp crab bluecrab threespotcrab mudcrab frogcrab snowcrab kingcrab slipperlobster rocklobster lobster'],
  ['shell', '🐚', '貝類', 'Shellfish', 'clam freshclam mussel oyster scallop razorclam bloodclam surfclam penshell babylonsnail turbansnail smallabalone abalone geoduck'],
  ['ceph', '🦑', '花枝和章魚', 'Squid and octopus', 'squid swordtipsquid reefsquid cuttlefish fireflysquid octopus'],
  ['weed', '🌿', '海藻和其他', 'Seaweed and more', 'kelp wakame seagrapes agarweed jellyfish seacucumber']
].map(c => [...c.slice(0, 4), c[4].split(' ').map(k => find(SEA, k))]);
let seaCat = 'fish'; // 圖鑑和市集現在看哪一類
const seaTabs = badge => `<div class="tabs seatabs">${SEA_CAT.map(c => `<button type="button" data-seacat="${c[0]}" aria-pressed="${seaCat === c[0]}">${c[1]} ${c[3]} <span class="zh">${c[2]}</span>${badge ? `<small>${badge(c)}</small>` : ''}</button>`).join('')}</div>`;
const seaList = () => SEA_CAT.find(c => c[0] === seaCat)[4];
const seaIco = k => (SEA_PIC[k] ? KC.ico[k] : undefined);
const seaPick = b => { S.tap(); seaCat = b.dataset.seacat; const c = SEA_CAT.find(x => x[0] === seaCat); teach({ e: c[1], n: c[2], en: c[3], sor: 'seacat_' + c[0] }); };
Object.assign(MKI, KC.ico);
document.head.insertAdjacentHTML('beforeend', `<style>
.seatabs{flex-wrap:wrap;margin:8px 0;gap:6px}.seatabs button{padding:6px 10px;font-size:15px}.seatabs small{display:block;font-size:12px;font-weight:700;opacity:.8}
.seagoods .pic{width:112px;height:112px;padding:0;line-height:0}.goods.seagoods .pic .kcico{width:104px;height:104px;vertical-align:middle}
.seagoods.seafish .pic{width:136px;max-width:100%;overflow:hidden}.goods.seagoods.seafish .pic .kcico{width:132px;height:132px;margin:-10px 0}
#say .e .kcico:has(use[href^="#sea-"]){width:72px;height:72px}
</style>`);
