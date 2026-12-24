/* 【petpark/gear.js】寵物專用用品和飼料（在寵物店賣） */
/*PETPARK*//* ===== 寵物公園 patch（早）：各種寵物專用的用品和飼料，放在寵物店賣 ===== */
// [代號, 圖, 中文, 英文, 價錢, 住哪一間, 動作代號, 動作圖, 動作中文, 動作英文, 寵物站的位置 [dx, dy, 高度], 預設格子 [x, y]]
const PP_GEAR = [
  ['pg_hayrack', '🌾', '乾草架', 'Hay rack', 40, 'rabbit', 'pa_munch', '🌾', '吃乾草', 'Munch the hay', [.5, .9, 0], [0, 2]],
  ['pg_hurdle', '🚧', '跳跳欄', 'Hurdles', 45, 'rabbit', 'pa_hop', '🐇', '跳欄杆', 'Hop over', [.02, .5, 0], [3, 3]],
  ['pg_leafpile', '🍂', '落葉堆', 'Leaf pile', 30, 'hedgehog', 'pa_burrow', '🍂', '鑽落葉', 'Burrow in the leaves', [.5, .95, 0], [5, 3]],
  ['pg_snuffle', '🧶', '嗅聞墊', 'Snuffle mat', 35, 'hedgehog', 'pa_sniff', '👃', '聞點心', 'Sniff for treats', [.15, .5, 0], [2, 3]],
  ['pg_baskrock', '🪨', '曬背石', 'Basking rock', 40, 'turtle', 'pa_bask', '☀️', '曬太陽', 'Bask on the rock', [.5, .95, 0], [4, 1]],
  ['pg_heatlamp', '💡', '保暖燈', 'Heat lamp', 60, 'turtle', 'pa_warm', '🔆', '取暖', 'Warm up', [.6, .7, 0], [3, 1]],
  ['pg_waterplant', '🌿', '水草', 'Water plants', 25, 'turtle', 'pa_nibble', '🌿', '咬水草', 'Nibble the plants', [.5, .95, 0], [1, 4]],
  ['pg_bell', '🔔', '小鈴鐺', 'Bell toy', 25, 'parrot', 'pa_ring', '🔔', '搖鈴鐺', 'Ring the bell', [.5, .85, 0], [6, 1]],
  ['pg_forage', '🎁', '覓食盒', 'Foraging box', 35, 'parrot', 'pa_forage', '🔍', '找種子', 'Find the seeds', [.5, .95, 0], [2, 1]],
  ['pg_cattree', '🗼', '貓跳台', 'Cat tree', 120, 'cat', 'pa_climbhigh', '🧗', '爬高高', 'Climb up high', [.5, .95, 0], [6, 0]],
  ['pg_scratcher', '🪵', '貓抓柱', 'Scratching post', 40, 'cat', 'pa_scratch', '🐾', '抓抓柱', 'Scratch the post', [.5, .9, 0], [0, 2]],
  ['pg_catbox', '📦', '紙箱', 'Cardboard box', 15, 'cat', 'pa_boxhide', '📦', '鑽紙箱', 'Hide in the box', [.5, .95, 0], [3, 3]],
  ['pg_doghouse', '🏠', '狗屋', 'Dog house', 150, 'dog', 'pa_kennel', '🏠', '回狗屋', 'Go to the dog house', [.5, .97, 0], [5, 0]],
  ['pg_hoop', '⭕', '跳圈', 'Jump hoop', 45, 'dog', 'pa_hoopjump', '⭕', '跳圈圈', 'Jump through the hoop', [.02, .5, 0], [3, 2]],
  ['pg_tugrope', '🪢', '拔河繩', 'Tug rope', 30, 'dog', 'pa_tug', '💪', '玩拔河', 'Play tug', [.95, .5, 0], [2, 4]]
];
const PP_FOODS = [['pf_dogbiscuit', '🦴', '狗狗餅乾', 'Dog biscuit', 12, 'hf'], ['pf_catfood', '🥫', '貓罐頭', 'Cat food', 15, 'hf'], ['pf_fishsnack', '🐟', '小魚乾', 'Fish snack', 12, 'hf'], ['pf_birdseed', '🌰', '鳥飼料', 'Bird seed', 10, 'hf'], ['pf_turtlefood', '🍃', '烏龜飼料', 'Turtle food', 12, 'hf']];
shopOf('petshop')[5].push(...PP_GEAR.map(g => [g[0], g[1], g[2], g[3], g[4], 'h']), ...PP_FOODS);
const HAMS = shopOf('petshop')[5].filter(i => i[5] === 'h' || i[5] === 'hf'), HAMGEAR = HAMS.filter(i => i[5] === 'h');
const HAMFRUIT = ['apple', 'banana', 'orange', 'grapes'];
