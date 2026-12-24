/* 【town/shops.js】小鎮有哪些地方（TOWN、PLACES）、每家商店賣什麼（SHOPS）、汽車行、粉圓公仔 */
/* ===== 房子 ===== */
const WALLS = ['#ffd9a8', '#ffc4d6', '#c9e8ff', '#d4f5c9', '#e6d6ff', '#fff3a6'], FLOORS = ['#e9c48f', '#c99868', '#f4ede0', '#a7c7a0'];
const ROOF = ['#e5533d', '#3a7bd5', '#8e4ad8'];
function houseSvg(size, wall) {
  const w = [0, 120, 150, 180][size], x = (190 - w) / 2, top = [0, 120, 96, 52][size], roofH = 54, body = 230 - top - 10;
  let win = ''; const cols = size + 1;
  for (let r = 0; r < size; r++) { const wy = top + 22 + r * 50; if (r) win += `<line x1="${x}" y1="${wy - 12}" x2="${x + w}" y2="${wy - 12}" stroke="#6b3a13" stroke-width="2" opacity=".35"/>`; for (let i = 0; i < cols; i++) { const wx = x + 14 + i * (w - 28) / cols + ((w - 28) / cols - 26) / 2; if (r < size - 1 || Math.abs(wx + 13 - 95) > 26 || size === 1) if (!(r === size - 1 && Math.abs(wx + 13 - 95) <= 26)) win += `<rect x="${wx}" y="${wy}" width="26" height="24" rx="4" fill="#bfe6ff" stroke="#6b3a13" stroke-width="3"/>`; } }
  return `<svg viewBox="0 0 190 230" aria-hidden="true"><polygon points="${x - 14},${top + 4} 95,${top - roofH} ${x + w + 14},${top + 4}" fill="${ROOF[size - 1]}" stroke="#6b3a13" stroke-width="4" stroke-linejoin="round"/>`
    + `<rect x="${x}" y="${top}" width="${w}" height="${body}" fill="${wall}" stroke="#6b3a13" stroke-width="4"/>${win}`
    + `<rect x="80" y="${220 - 52}" width="30" height="52" rx="6" fill="#8a5a2b" stroke="#6b3a13" stroke-width="3"/><circle cx="104" cy="${220 - 26}" r="3" fill="#ffd23f"/>`
    + (size === 3 ? `<rect x="${x + w - 34}" y="${top - 40}" width="16" height="28" fill="#b05a3a" stroke="#6b3a13" stroke-width="3"/>` : '') + '</svg>';
}
/* ===== 小鎮大地圖：很多房子、學校、公園、商店 ===== */
// 地圖 4 欄 × 7 列；'lot' 是可以蓋房子的空地
const TOWN = [
 'school',
 'park',
 'fruit',
 'meat',
 'lot',
 'lot',
 'lot',
 'pharmacy',
 'bakery',
 'lot',
 'lot',
 'stationery',
 'lot',
 'lot',
 'toy',
 'lot',
 'flower',
 'lot',
 'lot',
 'petshop',
 'lot',
 'bookshop',
 'lot',
 'icecream',
 'clothes',
 'lot',
 'lot',
 'lot',
 'petroom',
 'lot',
 'lot',
 'lot',
 'market',
 'sports',
 'music',
 'super',
 'hospital',
 'myshop',
 'bank',
 'breakfast',
 'conv',
 'hardware',
 'electronics',
 'post',
 'camping',
 'party'
]; // 新的格子一定加在最後面，房子記的空地位置才不會亂
const PLACES = {
 school: ['🏫', '學校', 'School', '#ffd23f'],
 park: ['🌳', '公園', 'Park', '#7cc95b'],
 petroom: ['\uE0B0', '寵物房', 'Pet room', '#f6a96b'],
 market: ['🧺', '農夫市集', 'Farmers market', '#9bc53d'],
 hospital: ['🏥', '醫院', 'Hospital', '#ff8a8a'],
 myshop: ['💼', '我的店', 'My shop', '#ffb300'],
 bank: ['🏦', '銀行', 'Bank', '#7fa7d9']
};
// [代號, 招牌圖, 店名, 英文, 顏色, 商品]；商品 [代號, 圖, 名字, 英文, 價錢, 種類]
// 種類：c 放進菜籃、g 放進廚房食材、a 動物、s 東西（可擺進房子）、sf 點心（可擺、可餵貓咪狗狗）
const SHOPS = [
  [
 'fruit',
 '🥬',
 '蔬果店',
 'Fruit and vegetable shop',
 '#3cb44b',
 [
  ['carrot', '🥕', '紅蘿蔔', 'Carrot', 20, 'c'],
  ['cabbage', '🥬', '高麗菜', 'Cabbage', 20, 'c'],
  ['tomato', '🍅', '番茄', 'Tomato', 25, 'c'],
  ['corn', '🌽', '玉米', 'Corn', 25, 'c'],
  ['eggplant', '🍆', '茄子', 'Eggplant', 25, 'c'],
  ['berry', '🍓', '草莓', 'Strawberry', 30, 'c'],
  ['pumpkin', '🎃', '南瓜', 'Pumpkin', 40, 'c'],
  ['melon', '🍉', '西瓜', 'Watermelon', 50, 'c'],
  ['apple', '🍎', '蘋果', 'Apple', 20, 'sf'],
  ['banana', '🍌', '香蕉', 'Banana', 20, 'sf'],
  ['orange', '🍊', '橘子', 'Orange', 20, 'sf'],
  ['grapes', '🍇', '葡萄', 'Grapes', 30, 'sf'],
  ['broccoli', '🥦', '綠花椰菜', 'Broccoli', 25, 'c'],
  ['cucumber', '🥒', '小黃瓜', 'Cucumber', 20, 'c'],
  ['potato', '🥔', '馬鈴薯', 'Potato', 25, 'c'],
  ['onion', '🧅', '洋蔥', 'Onion', 20, 'c'],
  ['peach', '🍑', '水蜜桃', 'Peach', 30, 'sf'],
  ['pear', '🍐', '梨子', 'Pear', 25, 'sf'],
  ['kiwi', '🥝', '奇異果', 'Kiwi', 25, 'sf'],
  ['pineapple', '🍍', '鳳梨', 'Pineapple', 40, 'sf'],
  ['cherries', '🍒', '櫻桃', 'Cherries', 35, 'sf'],
  ['lemon', '🍋', '檸檬', 'Lemon', 15, 'sf'],
  ['mango', '🥭', '芒果', 'Mango', 35, 'sf'],
  ['avocado', '🥑', '酪梨', 'Avocado', 30, 'sf'],
  ['coconut', '🥥', '椰子', 'Coconut', 40, 'sf'],
  ['bellpepper', '🫑', '甜椒', 'Bell pepper', 25, 's'],
  ['chili', '🌶️', '辣椒', 'Chili pepper', 15, 's'],
  ['mushroom', '🍄', '蘑菇', 'Mushroom', 20, 's'],
  ['peas', '🫛', '豌豆', 'Peas', 20, 's'],
  ['garlic', '🧄', '大蒜', 'Garlic', 15, 's']
 ]
],
  [
 'meat',
 '🥩',
 '肉舖',
 'Butcher shop',
 '#e5533d',
 [
  ['meat', '🥩', '肉', 'Meat', 30, 'g'],
  ['egg', '🥚', '雞蛋', 'Egg', 20, 'g'],
  ['milk', '🥛', '牛奶', 'Milk', 25, 'g'],
  ['chicken', '🍗', '雞腿', 'Chicken leg', 35, 'g'],
  ['salmon', '🐟', '鮭魚', 'Salmon', 40, 'g'],
  ['sausage', '🌭', '香腸', 'Sausage', 30, 'g'],
  ['shrimp', '🦐', '蝦子', 'Shrimp', 40, 'g'],
  ['crab', '🦀', '螃蟹', 'Crab', 60, 'sf'],
  ['lobster', '🦞', '龍蝦', 'Lobster', 90, 'sf'],
  ['squid', '🦑', '魷魚', 'Squid', 45, 'sf'],
  ['oyster', '🦪', '牡蠣', 'Oyster', 40, 'sf']
 ]
],
  [
 'pharmacy',
 '🩹',
 '藥局',
 'Pharmacy',
 '#3a9bd5',
 [
  ['bandage', '🩹', 'OK 繃', 'Bandage', 20, 's'],
  ['toothbrush', '🪥', '牙刷', 'Toothbrush', 15, 's'],
  ['soap', '🧼', '肥皂', 'Soap', 15, 's'],
  ['sunscreen', '🧴', '防曬乳', 'Sunscreen', 30, 's'],
  ['thermometer', '🌡️', '體溫計', 'Thermometer', 40, 's'],
  ['tissues', '🧻', '面紙', 'Tissues', 10, 's'],
  ['mask', '😷', '口罩', 'Face mask', 15, 's'],
  ['sponge', '🧽', '海綿', 'Sponge', 10, 's'],
  ['vitamins', '💊', '維他命', 'Vitamins', 30, 's'],
  ['icepack', '🧊', '冰敷袋', 'Ice pack', 20, 's'],
  ['comb', '🪮', '梳子', 'Comb', 15, 's']
 ]
],
  [
 'bakery',
 '🍞',
 '麵包店',
 'Bakery',
 '#c98d55',
 [
  ['bread', '🍞', '吐司', 'Bread', 25, 'sf'],
  ['croissant', '🥐', '可頌', 'Croissant', 30, 'sf'],
  ['donut', '🍩', '甜甜圈', 'Donut', 30, 'sf'],
  ['cupcake', '🧁', '杯子蛋糕', 'Cupcake', 35, 'sf'],
  ['cookie', '🍪', '餅乾', 'Cookie', 15, 'sf'],
  ['pretzel', '🥨', '蝴蝶餅', 'Pretzel', 20, 'sf'],
  ['bagel', '🥯', '貝果', 'Bagel', 25, 'sf'],
  ['pie', '🥧', '派', 'Pie', 40, 'sf'],
  ['baguette', '🥖', '法國麵包', 'Baguette', 30, 'sf'],
  ['waffle', '🧇', '格子鬆餅', 'Waffle', 35, 'sf'],
  ['shortcake', '🍰', '草莓蛋糕', 'Shortcake', 45, 'sf'],
  ['mooncake', '🥮', '月餅', 'Mooncake', 35, 'sf'],
  ['flatbread', '🫓', '烤餅', 'Flatbread', 25, 'sf']
 ]
],
  [
 'stationery',
 '✏️',
 '文具店',
 'Stationery store',
 '#8e4ad8',
 [
  ['pencil', '✏️', '鉛筆', 'Pencil', 10, 's'],
  ['crayons', '🖍️', '蠟筆', 'Crayons', 15, 's'],
  ['ruler', '📏', '尺', 'Ruler', 10, 's'],
  ['backpack', '🎒', '書包', 'Backpack', 80, 's'],
  ['scissors', '✂️', '剪刀', 'Scissors', 20, 's'],
  ['paintbrush', '🖌️', '水彩筆', 'Paintbrush', 25, 's'],
  ['paperclip', '📎', '迴紋針', 'Paper clip', 5, 's'],
  ['pen', '🖊️', '原子筆', 'Pen', 10, 's'],
  ['calendar', '📅', '月曆', 'Calendar', 20, 's'],
  ['pushpin', '📌', '圖釘', 'Pushpin', 5, 's'],
  ['setsquare', '📐', '三角板', 'Triangle ruler', 15, 's'],
  ['memo', '📝', '便條紙', 'Memo pad', 10, 's'],
  ['folder', '📁', '資料夾', 'Folder', 15, 's'],
  ['bookmark', '🔖', '書籤', 'Bookmark', 10, 's'],
  ['clipboard', '📋', '寫字板', 'Clipboard', 20, 's']
 ]
],
  [
 'toy',
 '🪁',
 '玩具店',
 'Toy store',
 '#ff8fab',
 [
  ['yoyo', '🪀', '溜溜球', 'Yo-yo', 40, 's'],
  ['kite', '🪁', '風箏', 'Kite', 60, 's'],
  ['train', '🚂', '玩具火車', 'Toy train', 120, 's'],
  ['robot', '🤖', '機器人', 'Robot', 150, 's'],
  ['soccer', '⚽', '足球', 'Soccer ball', 50, 's'],
  ['puzzle', '🧩', '拼圖', 'Puzzle', 40, 's'],
  ['blocks', '🧱', '積木', 'Blocks', 60, 's'],
  ['toycar', '🚗', '玩具車', 'Toy car', 70, 's'],
  ['dice', '🎲', '骰子', 'Dice', 15, 's'],
  ['paints', '🎨', '顏料', 'Paints', 40, 's'],
  ['wand', '🪄', '魔法棒', 'Magic wand', 50, 's'],
  ['doll', '🪆', '娃娃', 'Doll', 70, 's'],
  ['gamepad', '🎮', '遊戲手把', 'Game controller', 150, 's'],
  ['teddy', '🧸', '泰迪熊', 'Teddy bear', 80, 's'],
  ['rocket', '🚀', '玩具火箭', 'Toy rocket', 90, 's'],
  ['sailboat', '⛵', '小帆船', 'Sailboat', 70, 's'],
  ['chess', '♟️', '西洋棋', 'Chess', 60, 's'],
  ['ufo', '🛸', '飛碟', 'Flying saucer', 80, 's']
 ]
],
  [
 'flower',
 '🌷',
 '花店',
 'Flower shop',
 '#ff6fa8',
 [
  ['sunflower', '🌻', '向日葵', 'Sunflower', 20, 's'],
  ['tulip', '🌷', '鬱金香', 'Tulip', 20, 's'],
  ['rose', '🌹', '玫瑰花', 'Rose', 25, 's'],
  ['bouquet', '💐', '花束', 'Bouquet', 60, 's'],
  ['cactus', '🌵', '仙人掌', 'Cactus', 30, 's'],
  ['blossom', '🌸', '櫻花', 'Cherry blossom', 25, 's'],
  ['hibiscus', '🌺', '扶桑花', 'Hibiscus', 25, 's'],
  ['daisy', '🌼', '小雛菊', 'Daisy', 20, 's'],
  ['lotus', '🪷', '蓮花', 'Lotus', 30, 's'],
  ['clover', '🍀', '幸運草', 'Clover', 15, 's'],
  ['hyacinth', '🪻', '風信子', 'Hyacinth', 25, 's'],
  ['seedling', '🌱', '小樹苗', 'Seedling', 10, 's'],
  ['mapleleaf', '🍁', '楓葉', 'Maple leaf', 10, 's'],
  ['palm', '🌴', '椰子樹', 'Palm tree', 80, 's'],
  ['pine', '🌲', '松樹', 'Pine tree', 70, 's']
 ]
],
  [
 'petshop',
 '🐾',
 '寵物店',
 'Pet shop',
 '#f0a33c',
 [
  ['ham', '\uE0B0', '三線鼠', 'Hamster', 1000, 'a'],
  ['cat', '🐈', '貓咪', 'Cat', 1500, 'a'],
  ['dog', '🐕', '狗狗', 'Dog', 1500, 'a'],
  ['yarn', '🧶', '毛線球', 'Yarn', 20, 's'],
  ['tennis', '🎾', '網球', 'Tennis ball', 20, 's'],
  ['seeds', '🌻', '葵花子', 'Sunflower seeds', 10, 'hf'],
  ['pellets', '🫘', '鼠糧', 'Hamster food', 15, 'hf'],
  ['peanut', '🥜', '花生', 'Peanut', 10, 'hf'],
  ['chew', '🪵', '磨牙棒', 'Chew stick', 15, 'hf'],
  ['bowl', '🥣', '食盆', 'Food bowl', 25, 'h'],
  ['bottle', '🍼', '水瓶', 'Water bottle', 30, 'h'],
  ['bedding', '🌾', '木屑床', 'Bedding', 20, 'h'],
  ['ladder', '🪜', '梯子', 'Ladder', 40, 'h'],
  ['tunnel', '🌀', '隧道', 'Tunnel', 60, 'h'],
  ['hamball', '🫧', '滾球', 'Hamster ball', 70, 'h'],
  ['hideout', '🛖', '小木屋', 'Hideout', 80, 'h'],
  ['wheel', '🎡', '滾輪', 'Wheel', 120, 'h'],
  ['rabbit', '🐰', '兔子', 'Rabbit', 1200, 'a'],
  ['hedgehog', '🦔', '刺蝟', 'Hedgehog', 1300, 'a'],
  ['turtle', '🐢', '烏龜', 'Turtle', 1000, 'a'],
  ['parrot', '🦜', '鸚鵡', 'Parrot', 1500, 'a'],
  ['pony', '🐴', '小馬', 'Pony', 2500, 'a'],
  ['hay', '🌾', '乾草', 'Hay', 10, 'hf'],
  ['swing', '🎠', '鞦韆', 'Swing', 45, 'h'],
  ['seesaw', '⚖️', '翹翹板', 'Seesaw', 55, 'h'],
  ['bridge', '🌉', '木橋', 'Bridge', 35, 'h'],
  ['sandbath', '🏖️', '沙浴盆', 'Sand bath', 40, 'h'],
  ['perch', '🌿', '樹枝站架', 'Perch', 30, 'h'],
  ['tent', '⛺', '小帳篷', 'Tent', 50, 'h'],
  ['pool', '🏊', '小泳池', 'Pool', 60, 'h'],
  ['castle', '🏰', '城堡', 'Castle', 150, 'h'],
  ['hambed', '🛏️', '小床', 'Little bed', 50, 'h'],
  ['hamsofa', '🛋️', '小沙發', 'Little sofa', 55, 'h'],
  ['hammock', '🪢', '小吊床', 'Hammock', 45, 'h'],
  ['hamslide', '🛝', '小溜滑梯', 'Little slide', 50, 'h'],
  ['hammaze', '🧩', '迷宮', 'Maze', 90, 'h'],
  ['hamcar', '🚗', '小車車', 'Little car', 80, 'h'],
  ['hampiano', '🎹', '小鋼琴', 'Toy piano', 70, 'h'],
  ['mealworm', '🐛', '麵包蟲', 'Mealworms', 15, 'hf'],
  ['hamcookie', '🍪', '鼠鼠餅乾', 'Hamster cookie', 12, 'hf'],
  ['driedcarrot', '🥕', '紅蘿蔔乾', 'Dried carrot', 10, 'hf'],
  ['pumpkinseed', '🎃', '南瓜子', 'Pumpkin seeds', 10, 'hf'],
  ['driedstrawberry', '🍓', '草莓乾', 'Dried strawberry', 12, 'hf']
 ]
],
  [
 'bookshop',
 '📚',
 '書店',
 'Bookstore',
 '#5b8def',
 [
  ['storybook', '📕', '故事書', 'Storybook', 50, 's'],
  ['notebook', '📒', '筆記本', 'Notebook', 20, 's'],
  ['globe', '🌍', '地球儀', 'Globe', 120, 's'],
  ['comic', '📘', '漫畫書', 'Comic book', 40, 's'],
  ['magnifier', '🔍', '放大鏡', 'Magnifying glass', 40, 's'],
  ['dictionary', '📖', '字典', 'Dictionary', 80, 's'],
  ['cookbook', '📗', '食譜', 'Cookbook', 50, 's'],
  ['sciencebook', '📙', '科學書', 'Science book', 60, 's'],
  ['diary', '📔', '日記本', 'Diary', 30, 's'],
  ['scroll', '📜', '卷軸', 'Scroll', 40, 's'],
  ['abcbook', '🔤', '英文字母書', 'ABC book', 40, 's']
 ]
],
  [
 'icecream',
 '🍦',
 '冰淇淋店',
 'Ice cream shop',
 '#5fc9c9',
 [
  ['icecream', '🍦', '冰淇淋', 'Ice cream', 30, 'sf'],
  ['shavedice', '🍧', '刨冰', 'Shaved ice', 35, 'sf'],
  ['lollipop', '🍭', '棒棒糖', 'Lollipop', 15, 'sf'],
  ['sundae', '🍨', '聖代', 'Sundae', 40, 'sf'],
  ['milkshake', '🥤', '奶昔', 'Milkshake', 40, 'sf'],
  ['bubbletea', '🧋', '珍珠奶茶', 'Bubble tea', 45, 'sf'],
  ['chocolate', '🍫', '巧克力', 'Chocolate', 25, 'sf'],
  ['candy', '🍬', '糖果', 'Candy', 10, 'sf'],
  ['popcorn', '🍿', '爆米花', 'Popcorn', 30, 'sf'],
  ['fortunecookie', '🥠', '幸運餅乾', 'Fortune cookie', 15, 'sf'],
  ['custard', '🍮', '焦糖布丁', 'Custard', 30, 'sf']
 ]
],
  [
 'clothes',
 '👕',
 '服飾店',
 'Clothing store',
 '#e57373',
 [
  ['cap', '🧢', '棒球帽', 'Cap', 50, 's'],
  ['sunhat', '👒', '遮陽帽', 'Sun hat', 60, 's'],
  ['sneakers', '👟', '球鞋', 'Sneakers', 100, 's'],
  ['dress', '👗', '洋裝', 'Dress', 120, 's'],
  ['tshirt', '👕', 'T 恤', 'T-shirt', 60, 's'],
  ['jeans', '👖', '牛仔褲', 'Jeans', 90, 's'],
  ['socks', '🧦', '襪子', 'Socks', 20, 's'],
  ['scarf', '🧣', '圍巾', 'Scarf', 50, 's'],
  ['gloves', '🧤', '手套', 'Gloves', 40, 's'],
  ['coat', '🧥', '外套', 'Coat', 120, 's'],
  ['boots', '👢', '靴子', 'Boots', 100, 's'],
  ['glasses', '👓', '眼鏡', 'Glasses', 80, 's'],
  ['shorts', '🩳', '短褲', 'Shorts', 50, 's'],
  ['swimsuit', '🩱', '泳衣', 'Swimsuit', 80, 's'],
  ['shirt', '👔', '襯衫', 'Shirt', 70, 's'],
  ['handbag', '👜', '手提包', 'Handbag', 100, 's'],
  ['flipflops', '🩴', '夾腳拖', 'Flip-flops', 30, 's'],
  ['tophat', '🎩', '高帽子', 'Top hat', 90, 's']
 ]
],
  [
 'sports',
 '🏀',
 '運動用品店',
 'Sports store',
 '#2f9e8f',
 [
  ['basketball', '🏀', '籃球', 'Basketball', 60, 's'],
  ['baseball', '⚾', '棒球', 'Baseball', 30, 's'],
  ['skateboard', '🛹', '滑板', 'Skateboard', 120, 's'],
  ['bike', '🚲', '腳踏車', 'Bike', 300, 's'],
  ['goggles', '🥽', '泳鏡', 'Goggles', 40, 's'],
  ['badminton', '🏸', '羽毛球', 'Badminton', 40, 's'],
  ['frisbee', '🥏', '飛盤', 'Frisbee', 30, 's'],
  ['jumprope', '🪢', '跳繩', 'Jump rope', 20, 's'],
  ['football', '🏈', '美式足球', 'Football', 50, 's'],
  ['volleyball', '🏐', '排球', 'Volleyball', 50, 's'],
  ['pingpong', '🏓', '桌球', 'Ping-pong', 40, 's'],
  ['bowling', '🎳', '保齡球', 'Bowling', 90, 's'],
  ['golf', '⛳', '高爾夫', 'Golf', 120, 's'],
  ['rollerskates', '🛼', '溜冰鞋', 'Roller skates', 110, 's'],
  ['medal', '🏅', '獎牌', 'Medal', 30, 's'],
  ['boxing', '🥊', '拳擊手套', 'Boxing gloves', 70, 's']
 ]
],
  [
 'music',
 '🎸',
 '樂器行',
 'Music store',
 '#7b5cd6',
 [
  ['guitar', '🎸', '吉他', 'Guitar', 200, 's'],
  ['drum', '🥁', '鼓', 'Drum', 150, 's'],
  ['trumpet', '🎺', '小喇叭', 'Trumpet', 180, 's'],
  ['violin', '🎻', '小提琴', 'Violin', 220, 's'],
  ['sax', '🎷', '薩克斯風', 'Saxophone', 250, 's'],
  ['banjo', '🪕', '斑鳩琴', 'Banjo', 160, 's'],
  ['mic', '🎤', '麥克風', 'Microphone', 80, 's'],
  ['headphones', '🎧', '耳機', 'Headphones', 100, 's'],
  ['accordion', '🪗', '手風琴', 'Accordion', 200, 's'],
  ['flute', '🪈', '笛子', 'Flute', 90, 's'],
  ['maracas', '🪇', '沙鈴', 'Maracas', 50, 's'],
  ['bell', '🔔', '鈴鐺', 'Bell', 30, 's'],
  ['sheetmusic', '🎼', '樂譜', 'Sheet music', 20, 's']
 ]
],
  [
 'super',
 '🛒',
 '超市',
 'Supermarket',
 '#e98a15',
 [
  ['rice', '🍚', '米', 'Rice', 20, 'g'],
  ['noodles', '🍝', '麵條', 'Noodles', 20, 'g'],
  ['cheese', '🧀', '起司', 'Cheese', 30, 'g'],
  ['butter', '🧈', '奶油', 'Butter', 25, 'g'],
  ['honey', '🍯', '蜂蜜', 'Honey', 40, 'g'],
  ['applejuice', '🧃', '蘋果汁', 'Apple juice', 25, 'sf'],
  ['tea', '🍵', '綠茶', 'Green tea', 20, 'sf'],
  ['cannedfood', '🥫', '罐頭', 'Canned food', 20, 's'],
  ['salt', '🧂', '鹽', 'Salt', 10, 's'],
  ['jam', '🫙', '果醬', 'Jam', 25, 's'],
  ['chopsticks', '🥢', '筷子', 'Chopsticks', 10, 's'],
  ['spoon', '🥄', '湯匙', 'Spoon', 10, 's'],
  ['fork', '🍴', '刀叉', 'Fork and knife', 15, 's']
 ]
],
  [
 'breakfast',
 '🍳',
 '早餐店',
 'Breakfast shop',
 '#f4a259',
 [
  ['toast', '🍞', '烤吐司', 'Toast', 25, 'sf'],
  ['friedegg', '🍳', '荷包蛋', 'Fried egg', 20, 'sf'],
  ['soymilk', '🥛', '豆漿', 'Soy milk', 15, 'sf'],
  ['dumplings', '🥟', '煎餃', 'Dumplings', 30, 'sf'],
  ['pancakes', '🥞', '鬆餅', 'Pancakes', 35, 'sf'],
  ['bacon', '🥓', '培根', 'Bacon', 30, 'sf'],
  ['teaegg', '🥚', '茶葉蛋', 'Tea egg', 10, 'sf'],
  ['oatmeal', '🥣', '燕麥粥', 'Oatmeal', 20, 'sf'],
  ['cocoa', '☕', '熱可可', 'Hot cocoa', 25, 'sf']
 ]
],
  [
 'conv',
 '🏪',
 '便利商店',
 'Convenience store',
 '#3d8bd9',
 [
  ['umbrella', '☂️', '雨傘', 'Umbrella', 40, 's'],
  ['battery', '🔋', '電池', 'Battery', 20, 's'],
  ['water', '💧', '礦泉水', 'Water', 10, 'sf'],
  ['ricecracker', '🍘', '仙貝', 'Rice cracker', 15, 'sf'],
  ['oden', '🍢', '關東煮', 'Oden', 30, 'sf'],
  ['sweetpotato', '🍠', '烤地瓜', 'Sweet potato', 25, 'sf'],
  ['newspaper', '📰', '報紙', 'Newspaper', 10, 's'],
  ['icecubes', '🧊', '冰塊', 'Ice cubes', 10, 's']
 ]
],
  [
 'hardware',
 '🔨',
 '五金行',
 'Hardware store',
 '#8d6e63',
 [
  ['hammer', '🔨', '鐵鎚', 'Hammer', 40, 's'],
  ['screwdriver', '🪛', '螺絲起子', 'Screwdriver', 30, 's'],
  ['wrench', '🔧', '扳手', 'Wrench', 35, 's'],
  ['saw', '🪚', '鋸子', 'Saw', 50, 's'],
  ['bolt', '🔩', '螺絲和螺帽', 'Nut and bolt', 10, 's'],
  ['toolbox', '🧰', '工具箱', 'Toolbox', 100, 's'],
  ['bucket', '🪣', '水桶', 'Bucket', 30, 's'],
  ['broom', '🧹', '掃把', 'Broom', 30, 's'],
  ['magnet', '🧲', '磁鐵', 'Magnet', 20, 's'],
  ['lightbulb', '💡', '燈泡', 'Light bulb', 25, 's']
 ]
],
  [
 'electronics',
 '🔌',
 '電器行',
 'Electronics store',
 '#5c6bc0',
 [
  ['laptop', '💻', '筆記型電腦', 'Laptop', 400, 's'],
  ['phone', '📱', '手機', 'Phone', 300, 's'],
  ['camera', '📷', '相機', 'Camera', 250, 's'],
  ['radio', '📻', '收音機', 'Radio', 120, 's'],
  ['computer', '🖥️', '桌上型電腦', 'Computer', 450, 's'],
  ['printer', '🖨️', '印表機', 'Printer', 200, 's'],
  ['keyboard', '⌨️', '鍵盤', 'Keyboard', 80, 's'],
  ['pcmouse', '🖱️', '滑鼠', 'Mouse', 40, 's'],
  ['watch', '⌚', '手錶', 'Watch', 150, 's'],
  ['speaker', '🔊', '喇叭', 'Speaker', 100, 's']
 ]
],
  [
 'post',
 '📮',
 '郵局',
 'Post office',
 '#e53935',
 [['envelope', '✉️', '信封', 'Envelope', 5, 's'], ['postcard', '🏞️', '明信片', 'Postcard', 10, 's'], ['stamp', '🏷️', '郵票', 'Stamp', 5, 's'], ['package', '📦', '包裹', 'Package', 40, 's'], ['mailbox', '📫', '信箱', 'Mailbox', 80, 's'], ['card', '💌', '卡片', 'Card', 15, 's']]
],
  [
 'camping',
 '🏕️',
 '露營用品店',
 'Camping store',
 '#43a047',
 [
  ['flashlight', '🔦', '手電筒', 'Flashlight', 40, 's'],
  ['sleepingbag', '🛌', '睡袋', 'Sleeping bag', 120, 's'],
  ['lantern', '🏮', '燈籠', 'Lantern', 50, 's'],
  ['campfire', '🔥', '營火', 'Campfire', 60, 's'],
  ['telescope', '🔭', '望遠鏡', 'Telescope', 200, 's'],
  ['canoe', '🛶', '獨木舟', 'Canoe', 300, 's'],
  ['fishingrod', '🎣', '釣竿', 'Fishing rod', 80, 's']
 ]
],
  [
 'party',
 '🎉',
 '派對用品店',
 'Party store',
 '#ec407a',
 [
  ['confetti', '🎊', '彩色紙片', 'Confetti', 20, 's'],
  ['popper', '🎉', '拉炮', 'Party popper', 15, 's'],
  ['candle', '🕯️', '蠟燭', 'Candle', 15, 's'],
  ['ribbon', '🎀', '蝴蝶結', 'Ribbon', 15, 's'],
  ['pinata', '🪅', '皮納塔', 'Pinata', 90, 's'],
  ['discoball', '🪩', '燈球', 'Disco ball', 120, 's'],
  ['bdaycake', '🎂', '生日蛋糕', 'Birthday cake', 80, 'sf'],
  ['windchime', '🎐', '風鈴', 'Wind chime', 40, 's']
 ]
]
];
// ===== 新商店：公仔店、家具店、遊樂園點心攤；文具店、電器行多一些東西 =====
SHOPS.find(s => s[0] === 'stationery')[5].push(['st_abacus', '🧮', '算盤', 'Abacus', 40, 's'], ['st_fountain', '🖋️', '鋼筆', 'Fountain pen', 30, 's'], ['st_cards', '🗂️', '索引卡', 'Index cards', 15, 's'], ['st_spiral', '🗒️', '線圈筆記本', 'Spiral notebook', 15, 's'], ['st_compnote', '📓', '作文簿', 'Composition book', 20, 's']);
SHOPS.find(s => s[0] === 'electronics')[5].push(['el_headphones', '🎧', '頭戴式耳機', 'Headphones', 120, 's'], ['el_videocam', '📹', '攝影機', 'Video camera', 220, 's'], ['el_projector', '📽️', '投影機', 'Projector', 260, 's'], ['el_telephone', '☎️', '電話', 'Telephone', 90, 's'], ['el_satellite', '📡', '衛星天線', 'Satellite dish', 200, 's'], ['el_bulb', '💡', '電燈泡', 'Light bulb', 15, 's'], ['el_plug', '🔌', '插頭', 'Plug', 10, 's'], ['el_cd', '💿', '光碟', 'CD', 20, 's']);
SHOPS.push(
  [
 'figure',
 '🦖',
 '公仔店',
 'Figure shop',
 '#ab47bc',
 [
  ['fig_dino', '🦖', '恐龍公仔', 'Dinosaur figure', 80, 's'],
  ['fig_unicorn', '🦄', '獨角獸公仔', 'Unicorn figure', 90, 's'],
  ['fig_dragon', '🐉', '龍公仔', 'Dragon figure', 120, 's'],
  ['fig_astro', '🧑‍🚀', '太空人公仔', 'Astronaut figure', 100, 's'],
  ['fig_hero', '🦸', '超級英雄公仔', 'Superhero figure', 100, 's'],
  ['fig_ninja', '🥷', '忍者公仔', 'Ninja figure', 90, 's'],
  ['fig_fairy', '🧚', '小仙子公仔', 'Fairy figure', 90, 's'],
  ['fig_mermaid', '🧜‍♀️', '美人魚公仔', 'Mermaid figure', 90, 's'],
  ['fig_wizard', '🧙', '魔法師公仔', 'Wizard figure', 100, 's'],
  ['fig_panda', '🐼', '熊貓公仔', 'Panda figure', 70, 's'],
  ['fig_penguin', '🐧', '企鵝公仔', 'Penguin figure', 60, 's'],
  ['fig_snowman', '⛄', '雪人公仔', 'Snowman figure', 60, 's'],
  ['fig_cat', '🐈', '招財貓', 'Lucky cat', 80, 's'],
  ['fig_monster', '👾', '小怪獸公仔', 'Little monster figure', 70, 's']
 ]
],
  [
 'furniture',
 '🛋️',
 '家具店',
 'Furniture store',
 '#8d6e63',
 [
  ['fu_bunkbed', '🛏️', '雙層床', 'Bunk bed', 200, 's'],
  ['fu_armchair', '🛋️', '單人沙發', 'Armchair', 150, 's'],
  ['fu_cabinet', '🗄️', '櫃子', 'Cabinet', 100, 's'],
  ['fu_window', '🪟', '窗戶', 'Window', 80, 's'],
  ['fu_door', '🚪', '門', 'Door', 80, 's'],
  ['fu_painting', '🖼️', '掛畫', 'Painting', 90, 's'],
  ['fu_toilet', '🚽', '馬桶', 'Toilet', 120, 's'],
  ['fu_shower', '🚿', '蓮蓬頭', 'Shower', 100, 's'],
  ['fu_laundry', '🧺', '洗衣籃', 'Laundry basket', 40, 's'],
  ['fu_alarm', '⏰', '鬧鐘', 'Alarm clock', 40, 's'],
  ['fu_teapot', '🫖', '茶壺', 'Teapot', 40, 's'],
  ['fu_mug', '☕', '馬克杯', 'Mug', 20, 's'],
  ['fu_bell', '🛎️', '服務鈴', 'Bell', 30, 's']
 ]
],
  [
 'snack',
 '🍿',
 '點心攤',
 'Snack stand',
 '#ff7043',
 [['fp_popcorn', '🍿', '爆米花', 'Popcorn', 20, 'sf'], ['fp_candy', '🍭', '棒棒糖', 'Lollipop', 10, 'sf'], ['fp_choco', '🍫', '巧克力棒', 'Chocolate bar', 20, 'sf'], ['fp_hotdog', '🌭', '熱狗', 'Hot dog', 30, 'sf'], ['fp_soda', '🥤', '汽水', 'Soda', 20, 'sf']],
 'hidden'
]
);
TOWN.push('figure', 'furniture', 'dept', 'funpark');
PLACES.dept = ['🏬', '百貨公司', 'Department store', '#d4a5ff'];
PLACES.funpark = ['🎢', '兒童遊樂園', 'Amusement park', '#ff6fa8'];
TOWN.push('astro'); PLACES.astro = ['🔭', '天文館', 'Planetarium', '#5c6bc0'];
/* ===== 粉圓公仔（繪本裡的三線鼠 Boba，原創圖）＋ 聖誕小舖 ===== */
const BOBA_SVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><ellipse cx='32' cy='61' rx='17' ry='2.8' fill='#000' opacity='.15'/><path d='M48 52 Q56 52 54 46' stroke='#f3a9b6' stroke-width='2.5' fill='none' stroke-linecap='round'/><ellipse cx='32' cy='46' rx='17' ry='14' fill='#cfc6b8'/><ellipse cx='32' cy='49' rx='11' ry='10' fill='#fbf7f0'/><ellipse cx='23.5' cy='58.5' rx='5.5' ry='3' fill='#f3a9b6'/><ellipse cx='40.5' cy='58.5' rx='5.5' ry='3' fill='#f3a9b6'/><ellipse cx='32' cy='44' rx='2.6' ry='4' fill='#6b5a48'/><path d='M32 40.5 V47.5' stroke='#e8dcc8' stroke-width='.8'/><ellipse cx='27.5' cy='44.5' rx='3' ry='4' fill='#f3a9b6' transform='rotate(-30 27.5 44.5)'/><ellipse cx='36.5' cy='44.5' rx='3' ry='4' fill='#f3a9b6' transform='rotate(30 36.5 44.5)'/><circle cx='18' cy='12' r='6.5' fill='#cfc6b8'/><circle cx='46' cy='12' r='6.5' fill='#cfc6b8'/><circle cx='18' cy='12' r='3.6' fill='#f3a9b6'/><circle cx='46' cy='12' r='3.6' fill='#f3a9b6'/><ellipse cx='32' cy='24' rx='18' ry='15.5' fill='#cfc6b8'/><ellipse cx='32' cy='30' rx='10' ry='7' fill='#fbf7f0'/><path d='M32 9 Q34 14 32 20' stroke='#6b6258' stroke-width='4' stroke-linecap='round' fill='none'/><circle cx='24.5' cy='23' r='3' fill='#2b2620'/><circle cx='39.5' cy='23' r='3' fill='#2b2620'/><circle cx='25.6' cy='22' r='1.1' fill='#fff'/><circle cx='40.6' cy='22' r='1.1' fill='#fff'/><ellipse cx='18' cy='29' rx='3.8' ry='2.3' fill='#f6a6b6' opacity='.75'/><ellipse cx='46' cy='29' rx='3.8' ry='2.3' fill='#f6a6b6' opacity='.75'/><ellipse cx='32' cy='28' rx='2.4' ry='1.8' fill='#e2778c'/><path d='M29.3 31.2 Q32 33.6 32 30 Q32 33.6 34.7 31.2' stroke='#6b4f45' stroke-width='1.2' fill='none' stroke-linecap='round'/><path d='M26.5 29 H18 M26.5 30.6 L19 33 M37.5 29 H46 M37.5 30.6 L45 33' stroke='#8a8073' stroke-width='.8' opacity='.7'/>";
const BOBA_HAT = "<path d='M16 15 Q28 -4 52 1.5 Q45 8 49 15 Z' fill='#d62828'/><rect x='14' y='12' width='36' height='6' rx='3' fill='#fff'/><circle cx='52' cy='3.5' r='4' fill='#fff'/>";
const BOBA_URL = { '\uE0B0': 'data:image/svg+xml,' + encodeURIComponent(BOBA_SVG + '</svg>'), '\uE0B1': 'data:image/svg+xml,' + encodeURIComponent(BOBA_SVG + BOBA_HAT + '</svg>') };
const BOBA_RE = /[\uE0B0\uE0B1]/;
// 有粉圓記號的字，自動換成粉圓的圖（網頁裡用 <img>，立體房間的 SVG 裡用 <image>）
function bobaFix(root) {
  if (!root || !document.createTreeWalker) return;
  if (root.nodeType === 3) root = root.parentNode; if (!root || !BOBA_RE.test(root.textContent || '')) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => BOBA_RE.test(n.nodeValue) ? 1 : 3 }), list = []; let n;
  while ((n = tw.nextNode())) list.push(n);
  for (const t of list) {
    const p = t.parentNode; if (!p) continue;
    if (p.namespaceURI === 'http://www.w3.org/2000/svg') {
      const tx = p.closest('text'); if (!tx) continue; const m = t.nodeValue.match(BOBA_RE)[0];
      const fs = parseFloat(tx.getAttribute('font-size')) || 30, x = parseFloat(tx.getAttribute('x')) || 0, y = parseFloat(tx.getAttribute('y')) || 0, sz = fs * 1.15;
      const im = document.createElementNS('http://www.w3.org/2000/svg', 'image');
      im.setAttribute('href', BOBA_URL[m]); im.setAttribute('width', sz.toFixed(1)); im.setAttribute('height', sz.toFixed(1));
      im.setAttribute('x', (tx.getAttribute('text-anchor') === 'middle' ? x - sz / 2 : x).toFixed(1)); im.setAttribute('y', (y - sz * .82).toFixed(1));
      for (const a of ['class', 'style', 'transform']) if (tx.getAttribute(a)) im.setAttribute(a, tx.getAttribute(a));
      tx.replaceWith(im);
    } else {
      const f = document.createDocumentFragment();
      for (const part of t.nodeValue.split(/([\uE0B0\uE0B1])/)) { if (!part) continue; if (BOBA_URL[part]) { const im = document.createElement('img'); im.src = BOBA_URL[part]; im.className = 'bobaim'; im.alt = 'Boba'; f.appendChild(im); } else f.appendChild(document.createTextNode(part)); }
      p.replaceChild(f, t);
    }
  }
}
new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') bobaFix(m.target); else for (const n of m.addedNodes) bobaFix(n); } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

SHOPS.find(s => s[0] === 'figure')[5].unshift(['fig_boba', '\uE0B0', '粉圓公仔', 'Boba figure', 150, 's'], ['fig_bobaxmas', '\uE0B1', '聖誕粉圓公仔', 'Christmas Boba figure', 180, 's']);
SHOPS.find(s => s[0] === 'figure')[5].push(['fig_santa', '🎅', '聖誕老公公公仔', 'Santa figure', 100, 's'], ['fig_reindeer', '🦌', '麋鹿公仔', 'Reindeer figure', 90, 's']);
SHOPS.push(['xmas', '🎄', '聖誕小舖', 'Christmas shop', '#d62828', [
  ['xtree', '🎄', '聖誕樹', 'Christmas tree', 150, 's'], ['xstar', '🌟', '聖誕星星', 'Christmas star', 40, 's'], ['jbell', '🔔', '聖誕鈴鐺', 'Jingle bells', 30, 's'],
  ['stocking', '🧦', '聖誕襪', 'Christmas stocking', 30, 's'], ['present', '🎁', '聖誕禮物', 'Present', 40, 's'], ['snowman', '⛄', '雪人', 'Snowman', 60, 's'],
  ['xbow', '🎀', '緞帶蝴蝶結', 'Ribbon bow', 20, 's'], ['xcandle', '🕯️', '聖誕蠟燭', 'Christmas candle', 25, 's'], ['snowflake', '❄️', '雪花吊飾', 'Snowflake ornament', 20, 's'],
  ['mittens', '🧤', '手套', 'Mittens', 35, 's'], ['sled', '🛷', '雪橇', 'Sled', 120, 's'], ['santadoll', '🎅', '聖誕老公公娃娃', 'Santa doll', 90, 's'], ['reindeer', '🦌', '麋鹿娃娃', 'Reindeer doll', 90, 's'],
  ['gingerbread', '🍪', '薑餅人', 'Gingerbread man', 20, 'sf'], ['xcake', '🍰', '聖誕蛋糕', 'Christmas cake', 50, 'sf'], ['xcandy', '🍬', '聖誕糖果', 'Christmas candy', 15, 'sf'], ['hotcocoa', '☕', '熱可可', 'Hot cocoa', 25, 'sf'],
  ['fireplace', '🔥', '壁爐', 'Fireplace', 200, 's'], ['poinsettia', '🌺', '聖誕紅', 'Poinsettia', 40, 's'], ['xwreath', '💚', '聖誕花圈', 'Christmas wreath', 45, 's'], ['ginghouse', '🏠', '薑餅屋', 'Gingerbread house', 60, 's'],
  ['xtrain', '🚂', '玩具火車', 'Toy train', 80, 's'], ['xcookies', '🍪', '給聖誕老公公的牛奶餅乾', 'Milk and cookies for Santa', 20, 's'], ['xfeast', '🍗', '聖誕大餐桌', 'Christmas dinner table', 120, 's']]]);
TOWN.push('xmas');
/* ===== 汽車行 ===== */
SHOPS.push([
 'cars',
 '🚘',
 '汽車行',
 'Car shop',
 '#1e88e5',
 [
  ["v_kick", "🛴", "滑板車", "Kick scooter", 100, "s"],
  ["v_bike", "🚲", "腳踏車", "Bicycle", 150, "s"],
  ["v_scooter", "🛵", "機車", "Scooter", 400, "s"],
  ["v_moto", "🏍️", "重型機車", "Motorcycle", 600, "s"],
  ["v_car", "🚗", "家庭房車", "Family car", 900, "s"],
  ["v_ecar", "🚘", "電動車", "Electric car", 1000, "s"],
  ["v_suv", "🚙", "休旅車", "SUV", 1100, "s"],
  ["v_van", "🚐", "廂型車", "Van", 1000, "s"],
  ["v_pickup", "🛻", "小貨卡", "Pickup truck", 1000, "s"],
  ["v_taxi", "🚕", "計程車", "Taxi", 900, "s"],
  ["v_sport", "🏎️", "賽車", "Race car", 1500, "s"],
  ["v_police", "🚓", "警車", "Police car", 1200, "s"],
  ["v_ambulance", "🚑", "救護車", "Ambulance", 1200, "s"],
  ["v_fire", "🚒", "消防車", "Fire truck", 1400, "s"],
  ["v_bus", "🚌", "公車", "Bus", 1300, "s"],
  ["v_trolley", "🚎", "無軌電車", "Trolleybus", 1300, "s"],
  ["v_truck", "🚚", "貨車", "Delivery truck", 1100, "s"],
  ["v_semi", "🚛", "聯結車", "Semi-truck", 1400, "s"],
  ["v_tractor", "🚜", "曳引機", "Tractor", 1000, "s"]
 ]
]);
const CAR_FACT = {
 "v_kick": ["You push it with one foot. Wear a helmet!", "用一隻腳踩地推著走。記得戴安全帽！"],
 "v_bike": ["It has two wheels and pedals. It uses no gas.", "有兩個輪子和踏板，不用加油。"],
 "v_scooter": ["Many people in Taiwan ride scooters to work.", "台灣很多人騎機車上班。"],
 "v_moto": ["A motorcycle is big, fast and loud.", "重型機車又大、又快、又大聲。"],
 "v_car": ["A family car has five seats and a trunk for bags.", "家庭房車有五個座位，還有放行李的後車廂。"],
 "v_ecar": ["An electric car runs on a battery. You charge it with a plug.", "電動車用電池跑，要插插頭充電。"],
 "v_suv": ["An SUV is tall and strong. It is good for trips to the mountains.", "休旅車高高的、很耐操，適合開去山上玩。"],
 "v_van": ["A van has many seats. A big family or a team can ride together.", "廂型車座位很多，大家庭或整隊人都坐得下。"],
 "v_pickup": ["A pickup truck has an open back for carrying things.", "小貨卡後面是開放的車斗，可以載東西。"],
 "v_taxi": ["A taxi takes people where they want to go. You pay the driver.", "計程車載客人去想去的地方，下車時付錢給司機。"],
 "v_sport": ["A race car is low and very fast. It races on a track.", "賽車很低、跑超快，在賽道上比賽。"],
 "v_police": ["A police car has lights and a siren to help keep people safe.", "警車有警示燈和警笛，幫忙保護大家的安全。"],
 "v_ambulance": ["An ambulance takes sick or hurt people to the hospital fast.", "救護車很快把生病或受傷的人送到醫院。"],
 "v_fire": ["A fire truck carries water, hoses and ladders to fight fires.", "消防車載著水、水帶和梯子去救火。"],
 "v_bus": ["A bus stops at many bus stops. Lots of people ride it.", "公車會停很多站，很多人一起搭。"],
 "v_trolley": ["A trolleybus gets electricity from wires above the road.", "無軌電車從路上方的電線拿電來跑。"],
 "v_truck": ["A delivery truck brings boxes to stores and homes.", "貨車把一箱一箱的東西送到商店和家裡。"],
 "v_semi": ["A semi-truck pulls a long trailer full of goods.", "聯結車拖著裝滿貨物的長拖車。"],
 "v_tractor": ["A tractor helps farmers plow the fields.", "曳引機幫農夫翻土耕田。"]
};
