/* 【core/lists.js】共用清單：房子大小、寶藏、農作物、家具、動物、農產品、英文名字 EN */
const PUZZLE_PRICE = 0, CHEST_PRICE = 100, PER_CHEST = 10, PLOT_PRICE = 2, MAX_PLOTS = 35, MAX_HOUSES = 18;
const HOUSE = [null, { n: '小房子', en: 'Small house', price: 10, cols: 5, rows: 4, floors: 1, w: 66 }, { n: '中房子', en: 'Medium house', price: 15, cols: 7, rows: 5, floors: 2, w: 84 }, { n: '大房子', en: 'Big house', price: 20, cols: 9, rows: 6, floors: 3, w: 100 }];
const TREASURES = [['crown', '👑', '皇冠'], ['map', '🗺️', '藏寶圖'], ['vase', '🏺', '古董花瓶'], ['ring', '💍', '鑽石戒指'], ['compass', '🧭', '指南針'], ['ball', '🔮', '水晶球'], ['shell', '🐚', '珍珠貝殼'], ['key', '🗝️', '金鑰匙'], ['trophy', '🏆', '金獎盃'], ['bone', '🦴', '恐龍化石']];
// 農場用自己畫的圖（emoji 🥬 看起來像小白菜，不像高麗菜）
const CROP_ICO = {
 cabbage: "<path d='M4 27 Q0 14 11 8 Q10 20 14 32Z' fill='#558b2f'/><path d='M36 27 Q40 14 29 8 Q30 20 26 32Z' fill='#558b2f'/><circle cx='20' cy='22' r='14' fill='#8bc34a'/><path d='M6.5 25 Q6 12 19 9 Q12 18 14 35 Q8 32 6.5 25Z' fill='#9ccc65'/><path d='M33.5 25 Q34 12 21 9 Q28 18 26 35 Q32 32 33.5 25Z' fill='#9ccc65'/><path d='M11 20 Q12 11 20 10 Q28 11 29 20 Q27 27 20 27 Q13 27 11 20Z' fill='#c5e1a5'/><path d='M14 20 Q15 14 20 13 Q25 14 26 20 Q24 24 20 24 Q16 24 14 20Z' fill='#e6f2d4'/><path d='M10 28 Q12 22 15 21 M30 28 Q28 22 25 21' stroke='#dcedc8' stroke-width='1' fill='none' stroke-linecap='round'/>",
 wheat: "<g stroke='#c79a2e' stroke-width='1.6' stroke-linecap='round'><path d='M13 37 Q14 24 12 12'/><path d='M20 38 V10'/><path d='M27 37 Q26 24 28 12'/></g><g fill='#f2c14e' stroke='#c79a2e' stroke-width='.8'><ellipse cx='12' cy='11' rx='2.2' ry='3.6'/><ellipse cx='9.5' cy='15' rx='2' ry='3.2' transform='rotate(-25 9.5 15)'/><ellipse cx='14.5' cy='15' rx='2' ry='3.2' transform='rotate(25 14.5 15)'/><ellipse cx='9.8' cy='20' rx='2' ry='3.2' transform='rotate(-25 9.8 20)'/><ellipse cx='14.4' cy='20' rx='2' ry='3.2' transform='rotate(25 14.4 20)'/><ellipse cx='20' cy='8' rx='2.2' ry='3.6'/><ellipse cx='17.5' cy='12' rx='2' ry='3.2' transform='rotate(-25 17.5 12)'/><ellipse cx='22.5' cy='12' rx='2' ry='3.2' transform='rotate(25 22.5 12)'/><ellipse cx='17.5' cy='17' rx='2' ry='3.2' transform='rotate(-25 17.5 17)'/><ellipse cx='22.5' cy='17' rx='2' ry='3.2' transform='rotate(25 22.5 17)'/><ellipse cx='28' cy='11' rx='2.2' ry='3.6'/><ellipse cx='25.6' cy='15' rx='2' ry='3.2' transform='rotate(-25 25.6 15)'/><ellipse cx='30.4' cy='15' rx='2' ry='3.2' transform='rotate(25 30.4 15)'/><ellipse cx='25.6' cy='20' rx='2' ry='3.2' transform='rotate(-25 25.6 20)'/><ellipse cx='30.4' cy='20' rx='2' ry='3.2' transform='rotate(25 30.4 20)'/></g><path d='M10 36 Q20 31 30 36' stroke='#8d6e3f' stroke-width='2' fill='none' stroke-linecap='round'/>",
 soybean: "<path d='M6 26 Q8 12 22 9 Q33 8 34 14 Q30 15 26 21 Q20 30 10 31 Q6 31 6 26Z' fill='#9ccc65' stroke='#689f38' stroke-width='1.2'/><circle cx='13' cy='24' r='3.6' fill='#c5e1a5'/><circle cx='19' cy='19' r='3.6' fill='#c5e1a5'/><circle cx='25.5' cy='14.5' r='3.4' fill='#c5e1a5'/><path d='M33 13 Q36 9 35 5' stroke='#689f38' stroke-width='1.4' fill='none' stroke-linecap='round'/><ellipse cx='26' cy='32' rx='4.2' ry='3.6' fill='#f3d27a' stroke='#c9a24b' stroke-width='.8'/><ellipse cx='33' cy='30' rx='4' ry='3.4' fill='#f3d27a' stroke='#c9a24b' stroke-width='.8'/><path d='M25 31 q1 1 2 0 M32 29 q1 1 2 0' stroke='#c9a24b' stroke-width='.8' fill='none'/>",
 sweetpot: "<path d='M5 24 Q6 14 17 12 Q30 10 35 18 Q37 25 29 29 Q18 33 10 31 Q5 29 5 24Z' fill='#b4475d' stroke='#7f2a3d' stroke-width='1.2'/><path d='M3 25 L6 24 M35 18 Q38 16 38 13' stroke='#7f2a3d' stroke-width='1.3' fill='none' stroke-linecap='round'/><path d='M13 17 q2 1 4 0 M22 15 q2 1 3 0 M15 26 q2 1 4 0 M25 24 q2 1 3 0' stroke='#e57b92' stroke-width='1.1' fill='none' stroke-linecap='round'/><path d='M27 12 Q29 6 34 5 Q33 10 29 12Z' fill='#7cb342'/>",
 groundnut: "<path d='M14 6 Q24 5 25 13 Q25 17 23 19 Q21 21 23 24 Q26 29 22 33 Q17 37 12 33 Q8 29 11 24 Q13 21 11 18 Q8 13 10 9 Q11 6 14 6Z' fill='#e3c08d' stroke='#a87a43' stroke-width='1.3' transform='rotate(-20 17 20)'/><g stroke='#c79a63' stroke-width='.9' fill='none' transform='rotate(-20 17 20)'><path d='M12 11 h10 M12 14 h11 M14 27 h9 M12 30 h10'/><path d='M15 8 v8 M19 7 v9 M15 25 v8 M19 25 v9'/></g><ellipse cx='31' cy='29' rx='3.2' ry='4' fill='#d7905f' stroke='#a0613a' stroke-width='.8'/><ellipse cx='33' cy='21' rx='2.8' ry='3.6' fill='#d7905f' stroke='#a0613a' stroke-width='.8'/>",
 scane: "<g stroke-linecap='round'><path d='M12 38 V9' stroke='#a5b45a' stroke-width='5'/><path d='M21 38 V5' stroke='#c2b45a' stroke-width='5'/><path d='M29 38 V12' stroke='#a5b45a' stroke-width='5'/></g><g stroke='#6d7a2e' stroke-width='1.3'><path d='M9.5 17 h5 M9.5 26 h5 M18.5 13 h5 M18.5 22 h5 M18.5 31 h5 M26.5 20 h5 M26.5 29 h5'/></g><g fill='#7cb342'><path d='M12 9 Q4 4 2 8 Q7 8 12 11Z'/><path d='M21 5 Q27 -1 33 2 Q27 3 21 8Z'/><path d='M29 12 Q37 8 39 13 Q34 12 29 15Z'/><path d='M21 6 Q14 1 10 3 Q15 5 21 9Z'/></g>",
 teaplant: "<path d='M20 38 Q20 26 22 16' stroke='#6d4c41' stroke-width='2' fill='none' stroke-linecap='round'/><path d='M22 16 Q30 4 37 7 Q34 17 22 18Z' fill='#43a047'/><path d='M22 17 Q29 10 35 8' stroke='#a5d6a7' stroke-width='.9' fill='none'/><path d='M21 24 Q10 14 3 18 Q8 28 21 26Z' fill='#388e3c'/><path d='M21 25 Q12 20 6 19' stroke='#a5d6a7' stroke-width='.9' fill='none'/><path d='M22 17 Q20 8 23 3 Q26 9 23 17Z' fill='#9ccc65'/><path d='M20 32 Q28 28 33 31 Q27 36 20 34Z' fill='#4caf50'/>",
 shiitake: "<path d='M16 22 Q15 32 13 36 Q20 38 26 36 Q24 30 24 22Z' fill='#f3e5c8' stroke='#c9b28a' stroke-width='1'/><path d='M3 23 Q4 8 20 6 Q36 8 37 23 Q30 26 20 26 Q10 26 3 23Z' fill='#8d5a3b' stroke='#5d3a24' stroke-width='1.2'/><path d='M10 15 l3 2 M17 11 l2 3 M25 12 l-1 3 M30 17 l-3 1 M15 19 l3 0 M23 19 l2 -2' stroke='#e9d2b4' stroke-width='1.4' stroke-linecap='round'/><path d='M5 23 Q20 28 35 23' stroke='#5d3a24' stroke-width='1' fill='none'/>",
 cotton: "<path d='M20 38 V27' stroke='#6d4c41' stroke-width='2.2' stroke-linecap='round'/><path d='M20 30 L9 33 L13 27 L6 23 L14 22 Z M20 30 L31 33 L27 27 L34 23 L26 22 Z' fill='#8d6e63' stroke='#5d4037' stroke-width='.8' stroke-linejoin='round'/><g fill='#ffffff' stroke='#cfd8dc' stroke-width='1'><circle cx='13' cy='19' r='6.5'/><circle cx='27' cy='19' r='6.5'/><circle cx='20' cy='12' r='7'/><circle cx='20' cy='21' r='6.5'/></g><path d='M17 10 q2 -2 4 0 M11 18 q2 -1.5 3 0' stroke='#eceff1' stroke-width='1' fill='none'/>",
 cacao: "<path d='M20 2 Q31 8 31 20 Q31 32 20 38 Q9 32 9 20 Q9 8 20 2Z' fill='#e9902c' stroke='#a85d12' stroke-width='1.3'/><g stroke='#c0701c' stroke-width='1.3' fill='none'><path d='M20 3 V37'/><path d='M15 5 Q12 20 15 35'/><path d='M25 5 Q28 20 25 35'/></g><path d='M13 11 Q12 16 13 21' stroke='#f7c06b' stroke-width='1.6' fill='none' stroke-linecap='round'/>",
 paddy: "<path d='M14 38 Q16 22 15 10' stroke='#7cb342' stroke-width='1.8' fill='none' stroke-linecap='round'/><path d='M24 38 Q22 22 25 8' stroke='#7cb342' stroke-width='1.8' fill='none' stroke-linecap='round'/><path d='M15 11 Q24 9 30 18' stroke='#b8962e' stroke-width='1.4' fill='none'/><path d='M25 9 Q33 9 36 19' stroke='#b8962e' stroke-width='1.4' fill='none'/><g fill='#f2cb57' stroke='#b8962e' stroke-width='.6'><ellipse cx='19' cy='11' rx='1.6' ry='2.6' transform='rotate(70 19 11)'/><ellipse cx='23' cy='12' rx='1.6' ry='2.6' transform='rotate(55 23 12)'/><ellipse cx='26' cy='14' rx='1.6' ry='2.6' transform='rotate(40 26 14)'/><ellipse cx='28.5' cy='17.5' rx='1.6' ry='2.6' transform='rotate(25 28.5 17.5)'/><ellipse cx='29.5' cy='10' rx='1.6' ry='2.6' transform='rotate(70 29.5 10)'/><ellipse cx='32.5' cy='12' rx='1.6' ry='2.6' transform='rotate(45 32.5 12)'/><ellipse cx='34.5' cy='15.5' rx='1.6' ry='2.6' transform='rotate(25 34.5 15.5)'/><ellipse cx='35.5' cy='19.5' rx='1.6' ry='2.6' transform='rotate(10 35.5 19.5)'/></g><path d='M14 30 Q6 24 4 16 Q10 22 15 26Z M24 28 Q30 22 30 30 Q27 30 24 32Z' fill='#8bc34a'/>"
};
function cropE(k, e) { return CROP_ICO[k] ? `<svg class="kcico" viewBox="0 0 40 40" aria-hidden="true">${CROP_ICO[k]}</svg>` : e; }
const CROPS = [
 ['carrot', '🥕', '紅蘿蔔', 60],
 ['cabbage', '🥬', '高麗菜', 60],
 ['tomato', '🍅', '番茄', 90],
 ['berry', '🍓', '草莓', 90],
 ['corn', '🌽', '玉米', 120],
 ['eggplant', '🍆', '茄子', 120],
 ['pumpkin', '🎃', '南瓜', 180],
 ['melon', '🍉', '西瓜', 180],
 ['cucumber', '🥒', '小黃瓜', 90],
 ['onion', '🧅', '洋蔥', 90],
 ['broccoli', '🥦', '綠花椰菜', 120],
 ['potato', '🥔', '馬鈴薯', 150]
];
CROPS.push(...[['wheat', '🌾', '小麥', 120], ['soybean', '🫘', '黃豆', 120], ['sweetpot', '🍠', '地瓜', 150], ['groundnut', '🥜', '花生', 150], ['scane', '🎋', '甘蔗', 180], ['teaplant', '🍃', '茶樹', 180], ['shiitake', '🍄', '香菇', 120], ['cotton', '☁️', '棉花', 180], ['cacao', '🟤', '可可', 240], ['paddy', '🌾', '稻子', 120]]); // 新作物：以後工廠會用到的原料（代號不跟商店的東西重複，廚房才不會找錯地方）
const FURN = [
 ['bed', '🛏️', '床'],
 ['sofa', '🛋️', '沙發'],
 ['chair', '🪑', '椅子'],
 ['lamp', '💡', '檯燈'],
 ['tv', '📺', '電視'],
 ['piano', '🎹', '鋼琴'],
 ['books', '📚', '書'],
 ['plant', '🪴', '盆栽'],
 ['bear', '🧸', '小熊'],
 ['bath', '🛁', '浴缸'],
 ['clock', '🕰️', '時鐘'],
 ['mirror', '🪞', '鏡子'],
 ['table', '🍽️', '桌子'],
 ['rug', '🟥', '地毯'],
 ['fish', '🐠', '小魚'],
 ['balloon', '🎈', '氣球'],
 ['cake', '🎂', '蛋糕'],
 ['gift', '🎁', '禮物']
];
// 田地價錢：前 12 塊照舊 2 黃金；第 13 塊起 3 黃金，每 4 塊貴 1 黃金（最貴 8）
const plotPrice = n => n < 12 ? PLOT_PRICE : 3 + Math.floor((n - 12) / 4);
// 黃金、寶石換金幣：比開寶箱平均賺的少，所以不能一直換來換去賺錢（買寶箱 100 金幣，平均只拿回約 93）
const XCH = { gold: { rate: 3, ico: '🪙', en: 'gold', zh: '黃金' }, gem: { rate: 2, ico: '💎', en: 'gems', zh: '寶石' } };
let xchAsk = null; // { k, n } 等孩子按「好」
const find = (list, k) => list.find(x => x[0] === k);

const LEGACY = [['cat', '🐈', '小貓'], ['dog', '🐕', '小狗']];
const SOR_ON = false; // SOR 雙語音標圖只放在私人試玩版；蕭博士 SoR美語同意前不要公開
const JOY_MS = 180000, MAX_ANIMALS = 40, MEAT_PRICE = 30;
// [代號, 圖, 名字, 價錢, 種類, 產物, 幾分鐘, 英文]
const ANIMALS = [
 ['chick', '🐔', '雞', 1000, 'farm', 'egg', 1, 'Chicken'],
 ['duck', '🦆', '鴨', 1000, 'farm', 'duckegg', 1.5, 'Duck'],
 ['goose', '🦢', '鵝', 1200, 'farm', 'gooseegg', 2, 'Goose'],
 ['cow', '🐄', '牛', 2000, 'farm', 'milk', 2, 'Cow'],
 ['ham', '\uE0B0', '三線鼠', 1000, 'pet', '', 0, 'Hamster'],
 ['cat', '🐈', '貓咪', 1500, 'pet', '', 0, 'Cat'],
 ['dog', '🐕', '狗狗', 1500, 'pet', '', 0, 'Dog'],
 ['bee', '🐝', '蜜蜂', 1200, 'farm', 'honey', 2, 'Bee'],
 ['rabbit', '🐇', '兔子', 1200, 'pet', '', 0, 'Rabbit'],
 ['hedgehog', '🦔', '刺蝟', 1300, 'pet', '', 0, 'Hedgehog'],
 ['turtle', '🐢', '烏龜', 1000, 'pet', '', 0, 'Turtle'],
 ['parrot', '🦜', '鸚鵡', 1500, 'pet', '', 0, 'Parrot'],
 ['pony', '🐎', '小馬', 2500, 'pet', '', 0, 'Pony'],
 ['sheep', '🐑', '綿羊', 1500, 'farm', 'wool', 2, 'Sheep'],
 ['goat', '🐐', '山羊', 1500, 'farm', 'goatmilk', 2, 'Goat']
];
ANIMALS.push(['pig', '🐖', '豬', 1500, 'farm', 'meat', 3, 'Pig']); // 豬：吃蔬菜，長出肉（做漢堡、咖哩要用）
const PRODUCTS = [
 ['egg', '🥚', '雞蛋'],
 ['duckegg', '🥚', '鴨蛋'],
 ['gooseegg', '🥚', '鵝蛋'],
 ['milk', '🥛', '牛奶'],
 ['meat', '🥩', '肉'],
 ['chicken', '🍗', '雞腿'],
 ['salmon', '🐟', '鮭魚'],
 ['sausage', '🌭', '香腸'],
 ['shrimp', '🦐', '蝦子'],
 ['honey', '🍯', '蜂蜜'],
 ['rice', '🍚', '米'],
 ['noodles', '🍝', '麵條'],
 ['cheese', '🧀', '起司'],
 ['butter', '🧈', '奶油'],
 ['wool', '🧶', '羊毛'],
 ['goatmilk', '🥛', '羊奶']
];
const EN = {
 wool: 'Wool',
 goatmilk: 'Goat milk',
 bed: 'Bed',
 sofa: 'Sofa',
 chair: 'Chair',
 lamp: 'Lamp',
 tv: 'TV',
 piano: 'Piano',
 books: 'Books',
 plant: 'Plant',
 bear: 'Teddy bear',
 bath: 'Bathtub',
 clock: 'Clock',
 mirror: 'Mirror',
 fish: 'Fish',
 balloon: 'Balloon',
 cake: 'Cake',
 gift: 'Gift',
 table: 'Table',
 rug: 'Rug',
 cat: 'Cat',
 dog: 'Dog',
 crown: 'Crown',
 map: 'Treasure map',
 vase: 'Vase',
 ring: 'Ring',
 compass: 'Compass',
 ball: 'Crystal ball',
 shell: 'Shell',
 key: 'Key',
 trophy: 'Trophy',
 bone: 'Fossil',
 carrot: 'Carrot',
 cabbage: 'Cabbage',
 tomato: 'Tomato',
 berry: 'Strawberry',
 corn: 'Corn',
 eggplant: 'Eggplant',
 pumpkin: 'Pumpkin',
 melon: 'Watermelon',
 egg: 'Egg',
 duckegg: 'Duck egg',
 gooseegg: 'Goose egg',
 milk: 'Milk',
 meat: 'Meat',
 chicken: 'Chicken leg',
 salmon: 'Salmon',
 sausage: 'Sausage',
 cucumber: 'Cucumber',
 onion: 'Onion',
 broccoli: 'Broccoli',
 potato: 'Potato',
 shrimp: 'Shrimp',
 honey: 'Honey',
 rice: 'Rice',
 noodles: 'Noodles',
 cheese: 'Cheese',
 butter: 'Butter'
};
Object.assign(EN, { wheat: 'Wheat', soybean: 'Soybeans', sweetpot: 'Sweet potato', groundnut: 'Peanuts', scane: 'Sugarcane', teaplant: 'Tea leaves', shiitake: 'Shiitake mushroom', cotton: 'Cotton', cacao: 'Cacao pod', paddy: 'Rice plant' });
