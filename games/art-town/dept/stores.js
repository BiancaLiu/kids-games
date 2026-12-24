/* 【dept/stores.js】百貨公司：每層樓的店和商品（DEPT）、公園設施 */
// 百貨公司：每層樓不一樣。店：[代號, 招牌, 英文, 中文, 種類, 商品或借用的店]
// 種類：food 餐廳（買了就吃）、shelf 架子、rack 衣架、ref 借用小鎮上的店
const DEPT = [
  ['b1', 'B1', 'Food court', '美食街', '#f4a259', [
    ['burger', '🍔', 'Burger stand', '漢堡店', 'food', [['dp_burger', '🍔', '漢堡', 'Burger', 35], ['dp_fries', '🍟', '薯條', 'French fries', 20], ['dp_friedchicken', '🍗', '炸雞', 'Fried chicken', 35], ['fp_soda', '🥤', '汽水', 'Soda', 20]]],
    ['noodle', '🍜', 'Noodle shop', '麵店', 'food', [['dp_ramen', '🍜', '拉麵', 'Ramen', 40], ['dp_beefnoodle', '🍲', '牛肉麵', 'Beef noodle soup', 50], ['dumplings', '🥟', '煎餃', 'Dumplings', 30], ['dp_xlb', '🥟', '小籠包', 'Soup dumplings', 45]]],
    ['mexican', '🌮', 'Taco stand', '墨西哥餅店', 'food', [['dp_taco', '🌮', '塔可餅', 'Taco', 35], ['dp_burrito', '🌯', '捲餅', 'Burrito', 40], ['dp_tamale', '🫔', '玉米粽', 'Tamale', 35]]],
    ['bento', '🍱', 'Bento shop', '便當店', 'food', [['dp_bento', '🍱', '便當', 'Bento box', 50], ['dp_onigiri', '🍙', '飯糰', 'Rice ball', 25], ['dp_curry', '🍛', '咖哩飯', 'Curry rice', 45], ['dp_friedrice', '🍚', '炒飯', 'Fried rice', 40]]],
    ['drinks', '🧋', 'Drink stand', '飲料店', 'food', [['bubbletea', '🧋', '珍珠奶茶', 'Bubble tea', 45], ['milkshake', '🥤', '奶昔', 'Milkshake', 40], ['applejuice', '🧃', '蘋果汁', 'Apple juice', 25], ['soymilk', '🥛', '豆漿', 'Soy milk', 15]]],
    ['bakeryk', '🥐', 'Bakery', '麵包店', 'food', [['croissant', '🥐', '可頌', 'Croissant', 30], ['donut', '🍩', '甜甜圈', 'Donut', 30], ['bagel', '🥯', '貝果', 'Bagel', 25], ['pretzel', '🥨', '蝴蝶餅', 'Pretzel', 20]]]]],
  ['f1', '1F', 'Beauty and brands', '化妝品和名牌', '#ff8fab', [
    ['beauty', '💄', 'Beauty counter', '化妝品專櫃', 'shelf', [['dp_lipstick', '💄', '口紅', 'Lipstick', 120, 's'], ['dp_nailpolish', '💅', '指甲油', 'Nail polish', 90, 's'], ['dp_lotion', '🧴', '乳液', 'Lotion', 80, 's'], ['dp_handmirror', '🪞', '小鏡子', 'Hand mirror', 60, 's']]],
    [
 'jewel',
 '💎',
 'Jewelry store',
 '珠寶店',
 'shelf',
 [['dp_diamond', '💎', '鑽石', 'Diamond', 800, 's'], ['dp_goldring', '💍', '金戒指', 'Gold ring', 500, 's'], ['dp_necklace', '📿', '項鍊', 'Necklace', 400, 's'], ['dp_tiara', '👑', '皇冠', 'Crown', 600, 's'], ['dp_goldwatch', '⌚', '金手錶', 'Gold watch', 700, 's']]
],
    ['bags', '👜', 'Brand bags', '名牌包', 'shelf', [['dp_handbag', '👜', '名牌包', 'Designer bag', 650, 's'], ['dp_purse', '👛', '零錢包', 'Purse', 350, 's'], ['dp_briefcase', '💼', '公事包', 'Briefcase', 500, 's'], ['dp_suitcase', '🧳', '行李箱', 'Suitcase', 450, 's']]],
    ['hats', '🎩', 'Hat shop', '帽子店', 'ref', ['cap', 'sunhat', 'tophat']],
    ['kflower', '💐', 'Flower shop', '花店', 'ref', 'flower']]],
  ['f2', '2F', "Women's clothes", '女生服飾', '#e57373', [
    ['dresses', '👗', 'Dress boutique', '洋裝店', 'rack', [['dp_partydress', '👗', '派對洋裝', 'Party dress', 180, 's'], ['dp_blouse', '👚', '女生上衣', 'Blouse', 120, 's'], ['dp_kimono', '👘', '和服', 'Kimono', 250, 's'], ['dp_sari', '🥻', '紗麗', 'Sari', 250, 's'], ['dp_coatw', '🧥', '大衣', 'Long coat', 200, 's']]],
    ['wshoes', '👠', 'Shoe store', '女鞋店', 'shelf', [['dp_heels', '👠', '高跟鞋', 'High heels', 220, 's'], ['dp_sandals', '👡', '涼鞋', 'Sandals', 150, 's'], ['dp_boots', '👢', '長靴', 'Tall boots', 240, 's'], ['dp_flats', '🩰', '芭蕾舞鞋', 'Ballet shoes', 160, 's']]],
    ['acc', '🕶️', 'Accessories', '配件店', 'shelf', [['dp_scarf', '🧣', '絲巾', 'Silk scarf', 90, 's'], ['dp_gloves', '🧤', '皮手套', 'Leather gloves', 80, 's'], ['dp_sunglasses', '🕶️', '太陽眼鏡', 'Sunglasses', 150, 's'], ['dp_glasses', '👓', '時髦眼鏡', 'Fancy glasses', 180, 's']]],
    ['swim', '🩱', 'Swim shop', '泳裝店', 'ref', ['swimsuit', 'flipflops', 'goggles', 'sunscreen']],
    ['bags2', '👛', 'Bag shop', '包包店', 'ref', ['handbag', 'backpack', 'umbrella']]]],
  ['f3', '3F', "Men's clothes", '男生服飾', '#5c8ddb', [
    ['suits', '👔', 'Suit shop', '西裝店', 'rack', [['dp_shirttie', '👔', '襯衫和領帶', 'Shirt and tie', 200, 's'], ['dp_tuxedo', '🤵', '西裝禮服', 'Tuxedo', 450, 's'], ['dp_jacket', '🧥', '夾克', 'Jacket', 220, 's'], ['dp_polo', '👕', 'POLO 衫', 'Polo shirt', 120, 's']]],
    ['mshoes', '👞', "Men's shoes", '男鞋店', 'shelf', [['dp_leathershoes', '👞', '皮鞋', 'Leather shoes', 260, 's'], ['dp_hikingboots', '🥾', '登山鞋', 'Hiking boots', 280, 's'], ['dp_runners', '👟', '慢跑鞋', 'Running shoes', 200, 's']]],
    ['sportwear', '🎽', 'Sportswear', '運動服飾', 'rack', [['dp_shorts', '🩳', '運動短褲', 'Gym shorts', 90, 's'], ['dp_jersey', '🎽', '運動背心', 'Running shirt', 100, 's'], ['dp_iceskates', '⛸️', '冰刀鞋', 'Ice skates', 200, 's'], ['dp_rollerskates', '🛼', '四輪溜冰鞋', 'Roller skates', 220, 's']]],
    ['ksport', '🏀', 'Sports store', '運動用品店', 'ref', 'sports'],
    ['mbasic', '👕', 'Casual wear', '休閒服飾', 'ref', ['tshirt', 'jeans', 'shirt', 'socks', 'coat']]]],
  ['f4', '4F', 'Kids', '兒童', '#7cc95b', [
    ['kclothes', '👕', "Kids' clothes", '童裝', 'ref', 'clothes'],
    ['ktoy', '🪁', 'Toy land', '玩具王國', 'ref', 'toy'],
    ['kfig', '🦖', 'Figure shop', '公仔店', 'ref', 'figure'],
    [
 'games',
 '🕹️',
 'Game corner',
 '遊戲角落',
 'shelf',
 [
  ['dp_joystick', '🕹️', '搖桿', 'Joystick', 150, 's'],
  ['dp_bowling', '🎳', '保齡球組', 'Bowling set', 120, 's'],
  ['dp_dartboard', '🎯', '飛鏢靶', 'Dartboard', 90, 's'],
  ['dp_bubbles', '🫧', '泡泡水', 'Bubbles', 20, 's'],
  ['dp_masks', '🎭', '面具', 'Masks', 60, 's'],
  ['dp_magichat', '🎩', '魔術帽', 'Magic hat', 90, 's']
 ]
]]],
  ['f5', '5F', 'Books, school things and music', '書、文具和樂器', '#8e4ad8', [
    ['kbooks', '📚', 'Bookstore', '書店', 'ref', 'bookshop'],
    ['kstat', '✏️', 'Stationery store', '文具店', 'ref', 'stationery'],
    ['kmusic', '🎸', 'Music store', '樂器行', 'ref', 'music'],
    ['kparty', '🎉', 'Party store', '派對用品店', 'ref', 'party'],
    ['kcamp', '🏕️', 'Camping store', '露營用品店', 'ref', 'camping']]],
  ['f6', '6F', 'Home and electronics', '家具和電器', '#8d6e63', [
    ['kfurn', '🛋️', 'Furniture store', '家具店', 'ref', 'furniture'],
    ['kelec', '🔌', 'Electronics store', '電器行', 'ref', 'electronics'],
    ['kitchen', '🫖', 'Kitchenware', '廚房用品', 'ref', ['fu_teapot', 'fu_mug', 'fork', 'spoon', 'chopsticks']],
    ['khard', '🔨', 'Tool shop', '五金行', 'ref', 'hardware']]],
  ['f7', '7F', 'Restaurants', '餐廳', '#ffb300', [
    ['steak', '🥩', 'Steak house', '牛排館', 'food', [['dp_steak', '🥩', '牛排', 'Steak', 60], ['dp_salad', '🥗', '沙拉', 'Salad', 30], ['dp_soup', '🥣', '濃湯', 'Soup', 25], ['bread', '🍞', '麵包', 'Bread', 25]]],
    ['sushi', '🍣', 'Sushi bar', '壽司店', 'food', [['dp_sushi', '🍣', '壽司', 'Sushi', 45], ['dp_tempura', '🍤', '炸蝦天婦羅', 'Tempura', 45], ['dp_onigiri', '🍙', '飯糰', 'Rice ball', 25]]],
    ['italian', '🍝', 'Italian restaurant', '義大利餐廳', 'food', [['dp_spaghetti', '🍝', '義大利麵', 'Spaghetti', 45], ['dp_pizza', '🍕', '披薩', 'Pizza', 45], ['dp_salad', '🥗', '沙拉', 'Salad', 30]]],
    ['hotpot', '🍲', 'Hot pot', '火鍋店', 'food', [['dp_hotpot', '🍲', '火鍋', 'Hot pot', 60], ['corn', '🌽', '玉米', 'Corn', 15], ['mushroom', '🍄', '蘑菇', 'Mushroom', 15]]],
    ['dessert', '🍰', 'Dessert café', '甜點咖啡館', 'food', [['dp_cake', '🍰', '蛋糕', 'Cake', 35], ['dp_pudding', '🍮', '布丁', 'Pudding', 25], ['dp_waffle', '🧇', '格子鬆餅', 'Waffle', 30], ['dp_pie', '🥧', '派', 'Pie', 30], ['dp_cocoa', '☕', '熱可可', 'Hot cocoa', 25]]],
    ['icecr', '🍨', 'Ice cream parlor', '冰淇淋店', 'food', [['icecream', '🍦', '冰淇淋', 'Ice cream', 30], ['sundae', '🍨', '聖代', 'Sundae', 40], ['shavedice', '🍧', '刨冰', 'Shaved ice', 35]]]]]
];
/* 百貨公司加商品、8 樓寵物樂園（三線鼠用品） */
(() => {
  const F = k => DEPT.find(f => f[0] === k)[5];
  F('b1').push([
 'taiwan',
 '🍢',
 'Taiwanese snacks',
 '台灣小吃',
 'food',
 [['dp_chickencutlet', '🍗', '雞排', 'Fried chicken cutlet', 40], ['dp_scallionpancake', '🫓', '蔥油餅', 'Scallion pancake', 25], ['dp_braisedrice', '🍚', '滷肉飯', 'Braised pork rice', 35], ['dp_tofupudding', '🍮', '豆花', 'Tofu pudding', 25], ['dp_tea', '🍵', '綠茶', 'Green tea', 15]]
]);
  F('f1').push([
 'candy',
 '🍭',
 'Candy shop',
 '糖果店',
 'shelf',
 [['dp_lollipop', '🍭', '棒棒糖', 'Lollipop', 15, 'sf'], ['dp_chocolate', '🍫', '巧克力', 'Chocolate', 25, 'sf'], ['dp_candy', '🍬', '水果糖', 'Fruit candy', 10, 'sf'], ['dp_cookiebox', '🍪', '餅乾禮盒', 'Cookie box', 40, 'sf'], ['dp_giftbox', '🎁', '禮物盒', 'Gift box', 50, 's']]
],
    ['umbrella', '☂️', 'Rain shop', '雨具店', 'shelf', [['dp_umbrella', '☂️', '雨傘', 'Umbrella', 60, 's'], ['dp_parasol', '⛱️', '海灘傘', 'Beach umbrella', 90, 's'], ['dp_raincoat', '🧥', '雨衣', 'Raincoat', 70, 's'], ['dp_rainboots', '👢', '雨靴', 'Rain boots', 80, 's']]]);
  F('f2').push(['hair', '🎀', 'Hair shop', '髮飾店', 'shelf', [['dp_hairbow', '🎀', '蝴蝶結髮夾', 'Hair bow', 30, 's'], ['dp_flowerclip', '🌺', '花朵髮夾', 'Flower hair clip', 35, 's'], ['dp_comb', '🪮', '梳子', 'Comb', 25, 's'], ['dp_hairdryer', '💨', '吹風機', 'Hair dryer', 150, 's']]]);
  F('f3').push([
 'clocks',
 '⏰',
 'Clock shop',
 '鐘錶店',
 'shelf',
 [['dp_sportwatch', '⌚', '運動錶', 'Sports watch', 200, 's'], ['dp_alarmclock', '⏰', '鬧鐘', 'Alarm clock', 80, 's'], ['dp_stopwatch', '⏱️', '碼錶', 'Stopwatch', 90, 's'], ['dp_hourglass', '⏳', '沙漏', 'Hourglass', 60, 's'], ['dp_wallclock', '🕰️', '座鐘', 'Mantel clock', 180, 's']]
]);
  F('f4').push([
 'plush',
 '🧸',
 'Plush toys',
 '絨毛娃娃',
 'shelf',
 [
  ['dp_teddy', '🧸', '泰迪熊', 'Teddy bear', 90, 's'],
  ['dp_plushbunny', '🐰', '兔子娃娃', 'Bunny plush', 80, 's'],
  ['dp_plushdino', '🦕', '恐龍娃娃', 'Dinosaur plush', 90, 's'],
  ['dp_plushwhale', '🐳', '鯨魚娃娃', 'Whale plush', 90, 's'],
  ['dp_plushpanda', '🐼', '熊貓娃娃', 'Panda plush', 90, 's'],
  ['dp_plushfox', '🦊', '狐狸娃娃', 'Fox plush', 85, 's']
 ]
],
    [
 'blocks',
 '🧱',
 'Games and blocks',
 '積木桌遊',
 'shelf',
 [['dp_blocks', '🧱', '積木', 'Building blocks', 100, 's'], ['dp_puzzlebox', '🧩', '拼圖盒', 'Puzzle box', 80, 's'], ['dp_chess', '♟️', '西洋棋', 'Chess set', 120, 's'], ['dp_dice', '🎲', '骰子遊戲', 'Dice game', 40, 's'], ['dp_cards', '🃏', '紙牌', 'Playing cards', 30, 's']]
]);
  F('f5').push([
 'art',
 '🎨',
 'Art supplies',
 '美術用品店',
 'shelf',
 [['dp_paintset', '🎨', '顏料盒', 'Paint set', 80, 's'], ['dp_brush', '🖌️', '畫筆', 'Paintbrush', 30, 's'], ['dp_crayons', '🖍️', '蠟筆', 'Crayons', 40, 's'], ['dp_frame', '🖼️', '畫框', 'Picture frame', 60, 's'], ['dp_clay', '🏺', '黏土', 'Clay', 50, 's'], ['dp_scissors', '✂️', '剪刀', 'Scissors', 25, 's']]
]);
  F('f6').push([
 'garden',
 '🪴',
 'Garden shop',
 '園藝店',
 'shelf',
 [['dp_pottedplant', '🪴', '盆栽', 'Potted plant', 60, 's'], ['dp_cactus', '🌵', '仙人掌', 'Cactus', 40, 's'], ['dp_sunflowerpot', '🌻', '向日葵盆栽', 'Sunflower pot', 50, 's'], ['dp_bamboo', '🎋', '竹子盆栽', 'Bamboo plant', 60, 's'], ['dp_bucket', '🪣', '水桶', 'Bucket', 30, 's']]
],
    [
 'lamps',
 '💡',
 'Lamp shop',
 '燈具店',
 'shelf',
 [['dp_bulb', '💡', '燈泡', 'Light bulb', 20, 's'], ['dp_lantern', '🏮', '燈籠', 'Lantern', 60, 's'], ['dp_candlelamp', '🕯️', '蠟燭燈', 'Candle lamp', 40, 's'], ['dp_flashlight', '🔦', '手電筒', 'Flashlight', 50, 's'], ['dp_discoball', '🪩', '迪斯可球', 'Disco ball', 120, 's']]
]);
  F('f7').push(['skewer', '🍡', 'Skewer shop', '串燒店', 'food', [['dp_skewer', '🍢', '串燒', 'Skewers', 30], ['dp_dango', '🍡', '糰子', 'Dango', 25], ['dp_shrimp', '🦐', '烤蝦', 'Grilled shrimp', 45], ['corn', '🌽', '玉米', 'Corn', 15]]]);
  DEPT.push(['f8', '8F', 'Pets', '寵物樂園', '#f0a33c', [
    [
 'hamworld',
 '\uE0B0',
 'Hamster world',
 '三線鼠樂園',
 'shelf',
 [
  ['dp_hamplush', '\uE0B0', '三線鼠娃娃', 'Hamster plush', 80, 's'],
  ['dp_bobaplush', '\uE0B0', '粉圓娃娃', 'Boba plush', 120, 's'],
  ['dp_hammug', '☕', '三線鼠馬克杯', 'Hamster mug', 50, 's'],
  ['dp_hampillow', '☁️', '三線鼠抱枕', 'Hamster pillow', 70, 's'],
  ['dp_hamkeychain', '🔑', '三線鼠鑰匙圈', 'Hamster keychain', 30, 's'],
  ['dp_hamstickers', '🏷️', '三線鼠貼紙', 'Hamster stickers', 15, 's'],
  ['dp_hambag', '🎒', '三線鼠背包', 'Hamster backpack', 120, 's'],
  ['dp_hampajamas', '👕', '三線鼠睡衣', 'Hamster pajamas', 110, 's'],
  ['dp_hamslippers', '🩴', '三線鼠拖鞋', 'Hamster slippers', 60, 's'],
  ['dp_hamcap', '🧢', '三線鼠帽子', 'Hamster cap', 70, 's'],
  ['dp_hambook', '📘', '三線鼠繪本', 'Hamster picture book', 60, 's'],
  ['dp_hamclock', '⏰', '三線鼠鬧鐘', 'Hamster alarm clock', 90, 's']
 ]
],
    ['hamhome', '🏡', 'Hamster home store', '三線鼠居家', 'ref', ['wheel', 'hamball', 'tunnel', 'hideout', 'ladder', 'castle', 'hambed', 'hamsofa', 'hammock', 'hamslide', 'hammaze', 'hamcar', 'hampiano', 'bowl', 'bottle', 'bedding']],
    ['hamsnack', '🌰', 'Hamster snacks', '三線鼠零食', 'ref', ['seeds', 'pellets', 'peanut', 'chew', 'hay', 'mealworm', 'hamcookie', 'driedcarrot', 'pumpkinseed', 'driedstrawberry']],
    ['hamcafe', '🧁', 'Hamster café', '三線鼠咖啡館', 'food', [['dp_hamlatte', '☕', '三線鼠拿鐵', 'Hamster latte', 35], ['dp_hamcupcake', '🧁', '三線鼠杯子蛋糕', 'Hamster cupcake', 30], ['dp_hampancake', '🥞', '三線鼠鬆餅', 'Hamster pancakes', 35], ['dp_hamsundae', '🍨', '三線鼠聖代', 'Hamster sundae', 35]]],
    [
 'pettoys',
 '🎾',
 'Pet toys',
 '寵物玩具',
 'shelf',
 [['dp_catteaser', '🪶', '逗貓棒', 'Cat teaser', 30, 's'], ['dp_dogbone', '🦴', '狗骨頭玩具', 'Dog bone toy', 25, 's'], ['dp_collar', '📿', '寵物項圈', 'Pet collar', 40, 's'], ['dp_fishtank', '🐠', '魚缸', 'Fish tank', 120, 's'], ['dp_birdcage', '🪺', '鳥巢', 'Bird nest', 60, 's']]
]]]);
})();

for (const F of DEPT) for (const s of F[5]) if (s[4] === 'shelf' || s[4] === 'rack') SHOPS.push(['d_' + s[0], s[1], s[3], s[2], F[4], s[5], 'hidden']);
const PARK = [['slide', '🛝', '溜滑梯', 'Slide'], ['fountain', '⛲', '噴水池', 'Fountain'], ['tree', '🌳', '大樹', 'Tree']];
const THINGS = SHOPS.flatMap(s => s[5].filter(i => i[5] === 's' || i[5] === 'sf'));
const shopOf = k => SHOPS.find(s => s[0] === k);
