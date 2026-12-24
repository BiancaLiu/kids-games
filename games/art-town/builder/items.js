/* 【builder/items.js】物品建造所：每樣東西和步驟的文字（MK）、分類 */
const MK = [
 {
  "id": "rice",
  "e": "🌾",
  "en": "Rice",
  "zh": "稻米",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seed", "種子", "Rice starts as a tiny seed. Farmers soak the seeds to wake them up.", "稻米是從小小的種子開始的。農夫先把種子泡水，叫醒它們。", "💧", "Soak", "泡水"],
   ["Seedling", "秧苗", "The seeds grow into green seedlings in a tray.", "種子在育苗盤裡長成綠色的秧苗。", "🌱", "Grow", "長大"],
   ["Paddy", "水田", "Farmers plant the seedlings in a paddy full of water.", "農夫把秧苗插進灌滿水的水田裡。", "👐", "Plant", "插秧"],
   ["Flower", "花", "The rice plants grow tall and make tiny flowers.", "稻子長高了，開出小小的花。", "☀️", "Sunshine", "曬太陽"],
   ["Grain", "穀粒", "The flowers turn into green grains of rice.", "小花變成一顆顆綠色的穀粒。", "💧", "Water", "灌水"],
   ["Golden", "金黃色", "The grains get heavy and golden. The plants bend down.", "穀粒變重、變成金黃色，稻子彎下腰來。", "☀️", "Sunshine", "曬太陽"],
   ["Harvest", "收成", "Harvest the rice, dry it, and take off the husk. Now we can cook rice!", "收割稻子、曬乾、去掉稻殼，就可以煮飯了！", "🧺", "Harvest", "收成"]
  ]
 },
 {
  "id": "tomato",
  "e": "🍅",
  "en": "Tomato",
  "zh": "番茄",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seed", "種子", "Put a small tomato seed in the soil.", "把一顆小小的番茄種子放進土裡。", "👐", "Plant", "種下"],
   ["Sprout", "嫩芽", "A little sprout pops out of the soil.", "一個小嫩芽從土裡冒出來。", "💧", "Water", "澆水"],
   ["Stem", "莖", "The stem grows tall. Tie it to a stick so it stands up.", "莖長高了，把它綁在支架上才不會倒。", "🪵", "Add a stick", "插支架"],
   ["Flower", "花", "Small yellow flowers open. Bees help the flowers.", "開出小小的黃花，蜜蜂會來幫忙授粉。", "🐝", "Bees", "蜜蜂來"],
   ["Green tomato", "青番茄", "The flowers turn into small green tomatoes.", "花變成小小的綠色番茄。", "💧", "Water", "澆水"],
   ["Ripe", "成熟", "Day by day, the tomatoes turn red and juicy.", "過了幾天，番茄變得又紅又多汁。", "☀️", "Sunshine", "曬太陽"],
   ["Harvest", "收成", "Pick the red tomatoes. They are ready to eat!", "摘下紅番茄，可以吃囉！", "🧺", "Pick", "採收"]
  ]
 },
 {
  "id": "strawberry",
  "e": "🍓",
  "en": "Strawberry",
  "zh": "草莓",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seedling", "幼苗", "Plant a small strawberry plant in soft soil.", "把一株小草莓苗種在鬆鬆的土裡。", "👐", "Plant", "種下"],
   ["Leaves", "葉子", "New leaves grow. Each leaf has three parts.", "長出新葉子，每片葉子分成三小片。", "💧", "Water", "澆水"],
   ["Flower", "花", "White flowers open. Bees visit them.", "開出白色的花，蜜蜂飛來拜訪。", "🐝", "Bees", "蜜蜂來"],
   ["Green berry", "青草莓", "The flowers turn into little green berries.", "花變成小小的綠色草莓。", "☀️", "Sunshine", "曬太陽"],
   ["Ripe", "成熟", "The berries grow big and turn red and sweet.", "草莓長大，變得又紅又甜。", "☀️", "Sunshine", "曬太陽"],
   ["Harvest", "收成", "Pick the red strawberries gently. Yummy!", "輕輕摘下紅草莓，好好吃！", "🧺", "Pick", "採收"]
  ]
 },
 {
  "id": "corn",
  "e": "🌽",
  "en": "Corn",
  "zh": "玉米",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seed", "種子", "A corn seed is a dry yellow kernel. Plant it in the soil.", "玉米種子就是一顆乾乾的黃色玉米粒，把它種進土裡。", "👐", "Plant", "種下"],
   ["Sprout", "嫩芽", "A green sprout comes up like a little spear.", "綠色的嫩芽像一支小矛一樣冒出來。", "💧", "Water", "澆水"],
   ["Stalk", "莖稈", "The stalk grows taller than a grown-up.", "莖稈長得比大人還高。", "☀️", "Sunshine", "曬太陽"],
   ["Tassel", "雄花穗", "A tassel grows on top. It drops pollen down.", "頂端長出雄花穗，把花粉撒下來。", "🌬️", "Wind", "吹風"],
   ["Silk", "玉米鬚", "An ear of corn grows on the side, with long silk.", "側邊長出玉米穗，上面有長長的玉米鬚。", "💧", "Water", "澆水"],
   ["Ear", "玉米穗", "The silk turns brown. The kernels are full and sweet.", "玉米鬚變成咖啡色，玉米粒飽滿又甜。", "☀️", "Sunshine", "曬太陽"],
   ["Harvest", "收成", "Pull off the ears and peel the husk. Time for corn!", "把玉米折下來、剝開外皮，吃玉米囉！", "🧺", "Pick", "採收"]
  ]
 },
 {
  "id": "watermelon",
  "e": "🍉",
  "en": "Watermelon",
  "zh": "西瓜",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seed", "種子", "Plant a black watermelon seed in warm soil.", "把一顆黑色西瓜籽種在溫暖的土裡。", "👐", "Plant", "種下"],
   ["Sprout", "嫩芽", "Two round baby leaves come out.", "長出兩片圓圓的小葉子。", "💧", "Water", "澆水"],
   ["Vine", "藤蔓", "A long vine crawls on the ground.", "長長的藤蔓在地上爬。", "☀️", "Sunshine", "曬太陽"],
   ["Flower", "花", "Yellow flowers open on the vine. Bees help them.", "藤蔓上開出黃色的花，蜜蜂來幫忙。", "🐝", "Bees", "蜜蜂來"],
   ["Baby melon", "小西瓜", "A tiny striped melon grows behind a flower.", "花的後面長出一顆有條紋的小西瓜。", "💧", "Water", "澆水"],
   ["Big melon", "大西瓜", "The melon grows big and heavy. Knock on it. Does it sound hollow?", "西瓜長得又大又重。敲敲看，聲音是不是空空的？", "✊", "Knock", "敲一敲"],
   ["Harvest", "收成", "Cut the stem and carry the melon home. So sweet!", "剪斷瓜梗，把西瓜抱回家，好甜！", "🧺", "Harvest", "收成"]
  ]
 },
 {
  "id": "carrot",
  "e": "🥕",
  "en": "Carrot",
  "zh": "紅蘿蔔",
  "cat": "farm",
  "crop": 1,
  "st": [
   ["Seed", "種子", "Carrot seeds are very tiny. Sow them in a row.", "紅蘿蔔種子非常小，排成一排撒下去。", "👐", "Sow", "撒種"],
   ["Sprout", "嫩芽", "Thin green sprouts come up.", "細細的綠色嫩芽冒出來。", "💧", "Water", "澆水"],
   ["Leaves", "葉子", "Feathery leaves grow on top.", "上面長出像羽毛一樣的葉子。", "☀️", "Sunshine", "曬太陽"],
   ["Root", "根", "Under the soil, the root grows long and orange.", "在土底下，根長得又長又橘。", "💧", "Water", "澆水"],
   ["Big carrot", "大紅蘿蔔", "The carrot root is thick and crunchy now.", "紅蘿蔔的根變得又粗又脆。", "☀️", "Sunshine", "曬太陽"],
   ["Harvest", "收成", "Hold the leaves and pull the carrot out. Pop!", "抓住葉子把紅蘿蔔拔出來，啵！", "🧺", "Pull", "拔起來"]
  ]
 },
 {
  "id": "bread",
  "e": "🍞",
  "en": "Bread",
  "zh": "麵包",
  "cat": "food",
  "st": [
   ["Wheat", "小麥", "Farmers grow wheat in big fields.", "農夫在大大的田裡種小麥。", "🚜", "Harvest", "收割", "🌾 🌾 🌾|grow"],
   ["Flour", "麵粉", "A mill grinds the wheat seeds into soft flour.", "磨坊把小麥的種子磨成細細的麵粉。", "⚙️", "Grind", "磨粉", "🌾 ⚙️|spin"],
   ["Dough", "麵團", "Mix flour, water, salt and yeast to make dough.", "把麵粉、水、鹽和酵母混在一起，做成麵團。", "🥄", "Mix", "攪拌", "🥣 💧 🧂|shake"],
   ["Knead", "揉", "Knead the dough with your hands until it is smooth.", "用手揉麵團，揉到光滑。", "👐", "Knead", "揉麵團", "👐 🫓|squish"],
   ["Yeast", "酵母", "Yeast makes tiny bubbles, so the dough gets big and fluffy.", "酵母會做出小小的氣泡，麵團就變得又大又蓬鬆。", "⏰", "Wait", "等一等", "⏰ 🫓|grow"],
   ["Oven", "烤箱", "Bake it in a hot oven until it is golden brown.", "放進熱熱的烤箱，烤到金黃色。", "🔥", "Bake", "烘烤", "🔥 🍞|glow"],
   ["Slice", "一片", "Let it cool, then slice it. Time to eat!", "放涼以後切成一片一片，開動囉！", "🔪", "Slice", "切片", "🍞 🔪|slide"]
  ]
 },
 {
  "id": "bubbletea",
  "e": "🧋",
  "en": "Bubble tea",
  "zh": "珍珠奶茶",
  "cat": "drink",
  "st": [
   ["Tea leaves", "茶葉", "Tea grows on bushes on the hills. Workers pick the new leaves.", "茶樹長在山坡上，工人採下嫩嫩的葉子。", "✋", "Pick", "採茶", "⛰️ 🍃 🍃|grow"],
   ["Dry", "乾燥", "Workers roll and dry the leaves to make tea.", "工人把葉子揉捻、烘乾，做成茶葉。", "🔥", "Dry", "烘乾", "🍃 🔥|shake"],
   ["Brew", "泡", "Pour hot water on the tea leaves to brew the tea.", "把熱水倒在茶葉上，泡出一壺茶。", "🫖", "Brew", "泡茶", "🫖 💧|glow"],
   ["Tapioca pearls", "粉圓", "Pearls are made from cassava starch. Roll them into little balls.", "珍珠是用樹薯粉做的，搓成一顆顆小圓球。", "👐", "Roll", "搓圓", "🍠 ⚪ ⚪|squish"],
   ["Brown sugar", "黑糖", "Cook the pearls, then soak them in brown sugar syrup.", "把珍珠煮熟，再泡在黑糖漿裡。", "🍯", "Cook", "煮珍珠", "🍯 ⚫ ⚫|bubble"],
   ["Shake", "搖", "Put tea, milk and ice in a shaker and shake it.", "把茶、牛奶和冰塊放進搖杯，用力搖一搖。", "💪", "Shake", "搖一搖", "🥛 🧊 🍵|shake"],
   ["Straw", "吸管", "Seal the cup and add a big straw. Less sugar is better for your teeth!", "封好杯口、插上粗吸管。少糖對牙齒比較好喔！", "🥤", "Seal", "封口", "🧋|bounce"]
  ]
 },
 {
  "id": "tshirt",
  "e": "👕",
  "en": "T-shirt",
  "zh": "T恤",
  "cat": "clothes",
  "st": [
   ["Cotton", "棉花", "Cotton grows on plants. The soft white balls are cotton.", "棉花長在植物上，白白軟軟的球就是棉花。", "✋", "Pick", "採棉花", "🌱 ☁️ ☁️|grow"],
   ["Clean", "清潔", "Machines take out the seeds and clean the cotton.", "機器把棉花裡的籽拿掉，把棉花弄乾淨。", "🧺", "Clean", "清潔", "☁️ 🧺|shake"],
   ["Thread", "線", "Spinning machines twist the cotton into long thread.", "紡紗機把棉花捻成長長的線。", "🌀", "Spin", "紡紗", "☁️ 🧵|spin"],
   ["Fabric", "布", "Knitting machines turn the thread into soft fabric.", "針織機把線織成軟軟的布。", "🧶", "Knit", "織布", "🧵 🧶|slide"],
   ["Dye", "染色", "Dip the fabric in dye to give it a color.", "把布泡進染料裡，染上顏色。", "🎨", "Dye", "染色", "🎨 🧶|glow"],
   ["Sew", "縫", "Cut the fabric into pieces and sew them together.", "把布剪成一片片，再縫起來。", "🪡", "Sew", "縫衣服", "✂️ 🪡|squish"],
   ["Print", "印", "Print a picture on it, fold it and send it to the store.", "印上圖案、摺好，送到商店。", "🖨️", "Print", "印圖案", "👕 🏷️|bounce"]
  ]
 },
 {
  "id": "brick",
  "e": "🧱",
  "en": "Brick",
  "zh": "磚頭",
  "cat": "home",
  "st": [
   ["Clay", "黏土", "Workers dig clay from the ground.", "工人從地下挖出黏土。", "⛏️", "Dig", "挖黏土", "⛏️ 🟫|shake"],
   ["Mix", "混合", "Mix the clay with sand and water.", "把黏土和沙、水混在一起。", "🥄", "Mix", "攪拌", "🟫 💧|shake"],
   ["Mold", "模具", "Press the wet clay into a mold to make a brick shape.", "把濕黏土壓進模具，做成磚頭的形狀。", "✋", "Press", "壓模", "🟫 ➡️ 🧱|squish"],
   ["Dry", "曬乾", "Let the bricks dry in the sun for many days.", "讓磚頭在太陽下曬好多天。", "☀️", "Dry", "曬乾", "☀️ 🧱|glow"],
   ["Kiln", "窯", "Bake the bricks in a very hot kiln. Now they are hard and strong.", "把磚頭放進很熱的窯裡燒，就變得又硬又堅固。", "🔥", "Fire", "燒窯", "🔥 🧱|glow"],
   ["Wall", "牆", "Builders stack the bricks with cement to make walls and houses.", "工人用水泥把磚頭疊起來，蓋成牆和房子。", "👷", "Build", "蓋房子", "🧱 🧱 🏠|grow"]
  ]
 },
 {
  "id": "bike",
  "e": "🚲",
  "en": "Bicycle",
  "zh": "腳踏車",
  "cat": "go",
  "st": [
   ["Metal", "金屬", "Melt steel or aluminum and make strong tubes.", "把鋼或鋁熔化，做成堅固的管子。", "🔥", "Melt", "熔化", "🔥 🔩|glow"],
   ["Frame", "車架", "Weld the tubes together to make the frame.", "把管子焊在一起，做成車架。", "✨", "Weld", "焊接", "🔩 ✨|shake"],
   ["Paint", "烤漆", "Paint the frame a bright color.", "把車架漆上漂亮的顏色。", "🖌️", "Paint", "上漆", "🎨 🖌️|glow"],
   ["Wheel", "輪子", "A wheel has a rim, spokes and a rubber tire.", "輪子有輪框、輻條和橡膠輪胎。", "🔧", "Build", "組裝", "🛞 🛞|spin"],
   ["Chain", "鏈條", "The pedals turn the chain, and the chain turns the back wheel.", "踩踏板會轉動鏈條，鏈條再帶動後輪。", "🔧", "Add", "裝上", "⛓️ ⚙️|spin"],
   ["Brake", "煞車", "Workers check the brakes. Then the bike goes to the shop.", "工人檢查煞車，腳踏車就可以送到店裡了。", "✅", "Test", "測試", "🚲 ✅|slide"]
  ]
 },
 {
  "id": "crayon",
  "e": "🖍️",
  "en": "Crayons",
  "zh": "蠟筆",
  "cat": "play",
  "st": [
   ["Wax", "蠟", "Crayons are made of wax. First, melt the wax.", "蠟筆是用蠟做的，先把蠟熔化。", "🔥", "Melt", "熔化", "🕯️ 🔥|glow"],
   ["Pigment", "色粉", "Mix in colorful powder called pigment.", "加進叫做色粉的彩色粉末，攪一攪。", "🥄", "Mix", "攪拌", "🎨 🫗|shake"],
   ["Mold", "模具", "Pour the colored wax into crayon molds.", "把有顏色的蠟倒進蠟筆模具裡。", "🫗", "Pour", "倒進去", "🫗 ⬇️|drop"],
   ["Cool", "冷卻", "Cool the wax until it is hard.", "讓蠟冷卻，變得硬硬的。", "❄️", "Cool", "冷卻", "🧊 🖍️|glow"],
   ["Label", "標籤", "A machine wraps each crayon in a paper label.", "機器幫每支蠟筆包上紙標籤。", "🏷️", "Wrap", "包標籤", "🏷️ 🖍️|slide"],
   ["Box", "盒子", "Put many colors in a box. Now you can draw!", "把很多顏色裝進盒子，可以畫畫了！", "📦", "Pack", "裝盒", "📦 🖍️ 🖍️|bounce"]
  ]
 },
 {
  "id": "banana",
  "e": "🍌",
  "en": "Banana",
  "zh": "香蕉",
  "cat": "farm",
  "st": [
   ["Shoot", "芽", "A new banana plant grows from a small shoot next to the old plant.", "新的香蕉樹是從老樹旁邊冒出來的小芽長大的。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Leaf", "葉子", "The plant grows giant leaves. It looks like a tree, but it is a very big plant.", "它長出好大的葉子，看起來像樹，其實是很大的草本植物。", "💧", "Water", "澆水", "🌿 🌿|grow"],
   ["Flower", "花", "A big purple flower bud hangs down from the top.", "頂端垂下一個大大的紫色花苞。", "☀️", "Sunshine", "曬太陽", "🌺|bounce"],
   ["Bunch", "一串", "Little green bananas grow in rows. Together they make a bunch.", "小小的綠香蕉一排排長出來，合起來就是一大串。", "⏰", "Wait", "等一等", "🍌 🍌 🍌|grow"],
   ["Cut", "砍", "Farmers cut the bunch while the bananas are still green.", "香蕉還綠綠的時候，農夫就把整串砍下來。", "🔪", "Cut", "砍下來", "🌿 🍌|slide"],
   ["Ripe", "熟", "The bananas turn yellow and sweet. Now they are ripe!", "香蕉變黃、變甜，熟了！", "🍌", "Peel", "剝來吃", "🍌 😋|bounce"]
  ]
 },
 {
  "id": "apple",
  "e": "🍎",
  "en": "Apple",
  "zh": "蘋果",
  "cat": "farm",
  "st": [
   ["Tree", "樹", "Apples grow on trees. It takes a few years for a young tree to make apples.", "蘋果長在樹上，小樹要長好幾年才會結蘋果。", "💧", "Water", "澆水", "🌳|grow"],
   ["Blossom", "花", "In spring, the tree is covered with pretty pink and white blossoms.", "春天，樹上開滿粉紅色和白色的花。", "🌸", "Bloom", "開花", "🌸 🌸 🌸|bounce"],
   ["Bee", "蜜蜂", "Bees carry pollen from flower to flower. This helps apples start to grow.", "蜜蜂把花粉從一朵花帶到另一朵花，蘋果才能開始長。", "🐝", "Fly", "飛呀飛", "🐝 🌸|slide"],
   ["Fruit", "果實", "Tiny green apples grow where the flowers were.", "花謝了的地方，長出小小的綠蘋果。", "☀️", "Sunshine", "曬太陽", "🍏|grow"],
   ["Red", "紅色", "All summer, the sun helps the apples get big, red and sweet.", "整個夏天，太陽讓蘋果長大、變紅、變甜。", "☀️", "Sunshine", "曬太陽", "🍏 ➡️ 🍎|glow"],
   ["Pick", "採", "In autumn, farmers climb ladders and pick the apples by hand.", "秋天，農夫爬上梯子，用手一顆顆採蘋果。", "🧺", "Pick", "採收", "🪜 🍎 🧺|bounce"]
  ]
 },
 {
  "id": "pineapple",
  "e": "🍍",
  "en": "Pineapple",
  "zh": "鳳梨",
  "cat": "farm",
  "st": [
   ["Crown", "頂芽", "Cut off the leafy top of a pineapple and plant it in the ground.", "把鳳梨頭上那叢葉子切下來，種進土裡。", "👐", "Plant", "種下去", "🍍 ⬇️|drop"],
   ["Root", "根", "The crown grows roots and new spiky leaves.", "頂芽長出根，也長出新的尖尖葉子。", "💧", "Water", "澆水", "🌱|grow"],
   ["Spiky", "尖尖的", "The leaves are long and spiky. Farmers wear gloves.", "葉子又長又尖，農夫要戴手套。", "🧤", "Gloves", "戴手套", "🌿 🧤|shake"],
   ["Flower", "花", "After more than a year, a red cone with little purple flowers grows in the middle.", "過了一年多，中間長出紅紅的一團，上面開著小小的紫花。", "☀️", "Sunshine", "曬太陽", "🌺|bounce"],
   ["Fruit", "果實", "The flowers join together and become one big pineapple.", "這些小花連在一起，變成一顆大鳳梨。", "⏰", "Wait", "等一等", "🍍|grow"],
   ["Harvest", "收成", "The pineapple turns golden and smells sweet. Cut it off!", "鳳梨變成金黃色，聞起來甜甜的，可以割下來了！", "🔪", "Harvest", "收成", "🍍 🧺|bounce"]
  ]
 },
 {
  "id": "potato",
  "e": "🥔",
  "en": "Potato",
  "zh": "馬鈴薯",
  "cat": "farm",
  "st": [
   ["Seed potato", "種薯", "Farmers plant small potatoes with little eyes on them.", "農夫把有小芽眼的小馬鈴薯種進土裡。", "👐", "Plant", "種下去", "🥔 ⬇️|drop"],
   ["Sprout", "發芽", "Green sprouts grow out of the eyes and push up through the soil.", "芽眼長出綠芽，從土裡鑽出來。", "💧", "Water", "澆水", "🌱|grow"],
   ["Leaf", "葉子", "The plant grows many green leaves to catch the sunlight.", "植物長出很多綠葉，好接住陽光。", "☀️", "Sunshine", "曬太陽", "🌿 🌿|grow"],
   ["Flower", "花", "Little white or purple flowers open on top.", "上面開出小小的白花或紫花。", "🌼", "Bloom", "開花", "🌼 🌼|bounce"],
   ["Underground", "地底下", "New potatoes grow under the ground, where we cannot see them.", "新的馬鈴薯長在地底下，我們看不到。", "⏰", "Wait", "等一等", "🟫 🥔 🥔|squish"],
   ["Dig", "挖", "When the leaves turn yellow, dig up the potatoes!", "葉子變黃了，就可以把馬鈴薯挖出來！", "⛏️", "Dig", "挖出來", "⛏️ 🥔 🧺|bounce"]
  ]
 },
 {
  "id": "honey",
  "e": "🍯",
  "en": "Honey",
  "zh": "蜂蜜",
  "cat": "farm",
  "st": [
   ["Nectar", "花蜜", "Bees fly to flowers and drink the sweet nectar.", "蜜蜂飛到花上，吸甜甜的花蜜。", "🐝", "Fly", "飛呀飛", "🐝 🌼|slide"],
   ["Hive", "蜂巢", "The bees carry the nectar back home to the hive.", "蜜蜂把花蜜帶回家，帶回蜂巢。", "🏠", "Go home", "回家", "🐝 🏠|slide"],
   ["Honeycomb", "蜂巢格子", "They put the nectar into little six-sided rooms made of wax.", "牠們把花蜜放進用蠟做的六角形小格子裡。", "⬡", "Fill", "裝進去", "🍯 🐝|squish"],
   ["Fan", "搧風", "Bees fan their wings to dry the nectar. It turns into thick honey.", "蜜蜂拍翅膀搧風，把花蜜弄乾，變成濃濃的蜂蜜。", "💨", "Fan", "搧風", "🐝 💨|shake"],
   ["Beekeeper", "養蜂人", "The beekeeper wears a special suit and takes out the honeycomb frames.", "養蜂人穿上防護衣，拿出一片片蜂巢框。", "👨‍🌾", "Collect", "取蜂巢", "🧑‍🌾 🍯|bounce"],
   ["Spin", "轉", "A machine spins the frames, and the honey flows out into jars.", "機器轉動蜂巢框，蜂蜜就流出來，裝進罐子。", "🌀", "Spin", "轉一轉", "🌀 🍯|spin"]
  ]
 },
 {
  "id": "noodles",
  "e": "🍜",
  "en": "Noodles",
  "zh": "麵條",
  "cat": "food",
  "st": [
   ["Flour", "麵粉", "Noodles start with wheat flour.", "麵條是從小麥麵粉開始的。", "🌾", "Pour", "倒麵粉", "🌾 🫙|drop"],
   ["Water", "水", "Add water and a little salt.", "加水和一點點鹽。", "💧", "Add", "加進去", "💧 🧂|drop"],
   ["Dough", "麵團", "Mix it all into a firm dough.", "把全部拌成一團硬硬的麵團。", "👐", "Mix", "拌一拌", "🥣 👐|squish"],
   ["Roll", "擀", "Roll the dough flat and thin with a rolling pin.", "用擀麵棍把麵團擀得又平又薄。", "🪵", "Roll", "擀平", "🫓 🪵|slide"],
   ["Cut", "切", "Fold it and cut it into long, thin strips.", "把麵皮摺起來，切成細細長長的條。", "🔪", "Cut", "切麵條", "🔪 〰️ 〰️|slide"],
   ["Boil", "煮", "Cook the noodles in boiling water. Slurp!", "把麵條放進滾水裡煮熟，吸溜！", "🔥", "Boil", "煮麵", "🍲 🔥|bubble"]
  ]
 },
 {
  "id": "chocolate",
  "e": "🍫",
  "en": "Chocolate",
  "zh": "巧克力",
  "cat": "food",
  "st": [
   ["Cacao pod", "可可果", "Chocolate comes from big pods that grow on cacao trees.", "巧克力來自可可樹上長的大大的可可果。", "🔪", "Open", "打開", "🌳 🥥|grow"],
   ["Bean", "豆子", "Inside each pod are white seeds called cacao beans.", "每個果子裡有白白的種子，叫做可可豆。", "👐", "Scoop", "挖出來", "🫘 🫘|bounce"],
   ["Dry", "曬乾", "Farmers let the beans sit for a few days, then dry them in the sun.", "農夫讓豆子放幾天，再拿去曬太陽曬乾。", "☀️", "Dry", "曬乾", "☀️ 🫘|glow"],
   ["Roast", "烘焙", "A factory roasts the beans. They start to smell like chocolate!", "工廠把豆子烘烤，開始聞到巧克力的香味了！", "🔥", "Roast", "烘豆子", "🔥 🫘|shake"],
   ["Grind", "磨", "Machines grind the beans into a thick brown paste.", "機器把豆子磨成濃濃的咖啡色可可漿。", "⚙️", "Grind", "磨碎", "⚙️ 🟤|spin"],
   ["Mix", "混合", "Mix in sugar and milk, and stir for a long time.", "加入糖和牛奶，攪拌很久很久。", "🥄", "Mix", "攪拌", "🥛 🍬 🟤|shake"],
   ["Mold", "模具", "Pour it into molds and let it cool. Now it is a chocolate bar!", "倒進模具放涼，就變成巧克力片了！", "❄️", "Cool", "冷卻", "🫗 🍫|drop"]
  ]
 },
 {
  "id": "tofu",
  "e": "🥢",
  "en": "Tofu",
  "zh": "豆腐",
  "cat": "food",
  "st": [
   ["Soybean", "黃豆", "Tofu is made from soybeans.", "豆腐是用黃豆做的。", "🫘", "Pour", "倒黃豆", "🫘 🫘|bounce"],
   ["Soak", "泡水", "Soak the beans in water all night. They get soft and big.", "把黃豆泡水一整晚，變得又軟又大。", "💧", "Soak", "泡水", "🫘 💧|grow"],
   ["Grind", "磨", "Grind the beans with water to make a white mix.", "把黃豆加水磨碎，變成白白的豆漿糊。", "⚙️", "Grind", "磨碎", "⚙️ 🥛|spin"],
   ["Boil", "煮", "Boil it, then strain it through a cloth. Now it is soy milk.", "煮滾後用布過濾，就是豆漿了。", "🔥", "Boil", "煮滾", "🍲 🔥|bubble"],
   ["Curd", "凝固", "Add a little salt-like powder called a coagulant. The soy milk turns into soft curds.", "加入一點點叫做凝固劑的粉，豆漿就變成軟軟的豆花。", "🥄", "Stir", "攪一攪", "🥛 ➡️ ⚪|squish"],
   ["Press", "壓", "Put the curds in a box and press out the water. It is tofu!", "把豆花放進盒子，壓出水，就是豆腐了！", "✋", "Press", "壓一壓", "📦 ✋ ⬜|squish"]
  ]
 },
 {
  "id": "cheese",
  "e": "🧀",
  "en": "Cheese",
  "zh": "起司",
  "cat": "food",
  "st": [
   ["Milk", "牛奶", "Cheese starts with fresh milk from cows, goats or sheep.", "起司是用牛、山羊或綿羊的新鮮奶做的。", "🥛", "Pour", "倒牛奶", "🐄 🥛|drop"],
   ["Warm", "加熱", "Warm the milk and add good bacteria to it.", "把牛奶加熱，再加入好的細菌。", "🔥", "Warm", "加熱", "🥛 🔥|glow"],
   ["Curd", "凝乳", "Add a special helper called rennet. The milk becomes soft curds.", "加入叫做凝乳酶的幫手，牛奶就變成軟軟的凝乳。", "🥄", "Stir", "攪一攪", "🥛 ➡️ ⚪|squish"],
   ["Whey", "乳清", "Cut the curds and drain away the watery whey.", "把凝乳切開，把水水的乳清瀝掉。", "🔪", "Cut", "切開", "⚪ 💧|slide"],
   ["Press", "壓", "Press the curds into a round mold.", "把凝乳壓進圓圓的模具裡。", "✋", "Press", "壓一壓", "⚪ ✋|squish"],
   ["Age", "熟成", "Keep it in a cool room for weeks or months. Then the cheese is ready!", "放在涼涼的房間好幾個星期到好幾個月，起司就好了！", "⏰", "Wait", "等一等", "🧀 ⏰|grow"]
  ]
 },
 {
  "id": "milk",
  "e": "🥛",
  "en": "Milk",
  "zh": "牛奶",
  "cat": "drink",
  "st": [
   ["Cow", "乳牛", "Dairy cows eat grass and drink lots of water every day.", "乳牛每天吃草、喝很多水。", "🌿", "Feed", "餵草", "🐄 🌿|bounce"],
   ["Milking", "擠奶", "Farmers use a milking machine two times a day.", "農夫每天用擠奶機擠兩次奶。", "🥛", "Milk", "擠奶", "🐄 🥛|squish"],
   ["Tank", "儲存槽", "The milk goes into a big cold tank to stay fresh.", "牛奶流進大大的冷藏槽，保持新鮮。", "❄️", "Cool", "冷藏", "🛢️ ❄️|glow"],
   ["Truck", "卡車", "A truck carries the milk to the factory.", "卡車把牛奶載到工廠。", "🚚", "Drive", "開車", "🚚 💨|slide"],
   ["Heat", "加熱", "The factory heats the milk quickly to kill germs. Then it cools it again.", "工廠把牛奶快速加熱，殺掉細菌，再讓它變涼。", "🔥", "Heat", "殺菌", "🥛 🔥|glow"],
   ["Bottle", "瓶子", "Machines fill bottles and boxes. Keep milk in the fridge!", "機器把牛奶裝進瓶子和盒子。牛奶要放冰箱喔！", "🍼", "Fill", "裝瓶", "🥛 🥛 🥛|drop"]
  ]
 },
 {
  "id": "orangejuice",
  "e": "🧃",
  "en": "Orange juice",
  "zh": "柳橙汁",
  "cat": "drink",
  "st": [
   ["Orange tree", "柳橙樹", "Oranges grow on trees in warm, sunny places.", "柳橙長在溫暖、陽光多的地方的樹上。", "☀️", "Sunshine", "曬太陽", "🌳 🍊|grow"],
   ["Pick", "採", "Workers pick the ripe orange oranges.", "工人採下熟透的橘色柳橙。", "🧺", "Pick", "採收", "🍊 🧺|bounce"],
   ["Wash", "洗", "Wash the oranges with clean water.", "用乾淨的水把柳橙洗乾淨。", "💧", "Wash", "洗乾淨", "🍊 💧|shake"],
   ["Squeeze", "榨", "A machine squeezes out the juice.", "機器把果汁榨出來。", "✊", "Squeeze", "榨汁", "🍊 ➡️ 🧃|squish"],
   ["Strain", "過濾", "Strain out the seeds and some of the pulp.", "把籽和一些果肉渣濾掉。", "🫗", "Strain", "過濾", "🫗 💧|drop"],
   ["Cold", "冰", "Pour it into bottles and keep it cold. Cheers!", "倒進瓶子裡冰起來，乾杯！", "❄️", "Chill", "冰起來", "🧃 🧊|glow"]
  ]
 },
 {
  "id": "soymilk",
  "e": "🫘",
  "en": "Soy milk",
  "zh": "豆漿",
  "cat": "drink",
  "st": [
   ["Soybean", "黃豆", "Soy milk is made from yellow soybeans.", "豆漿是用黃色的黃豆做的。", "🫘", "Pour", "倒黃豆", "🫘 🫘|bounce"],
   ["Soak", "泡水", "Soak the soybeans in water overnight.", "把黃豆泡水一整晚。", "💧", "Soak", "泡水", "🫘 💧|grow"],
   ["Grind", "磨", "Grind the soft beans with fresh water.", "把泡軟的黃豆加清水磨碎。", "⚙️", "Grind", "磨碎", "⚙️ 🫘|spin"],
   ["Strain", "過濾", "Strain it through a cloth bag. The leftover is called okara.", "用布袋過濾，剩下來的渣叫做豆渣。", "🫗", "Strain", "過濾", "🫗 🥛|drop"],
   ["Boil", "煮", "Boil the soy milk well. Raw soy milk is not good to drink.", "把豆漿煮滾煮透，生豆漿不能喝喔。", "🔥", "Boil", "煮滾", "🍲 🔥|bubble"],
   ["Breakfast", "早餐", "Add a little sugar, or none. Enjoy it with breakfast!", "加一點點糖或不加糖，配早餐一起喝！", "🥢", "Drink", "喝豆漿", "🥛 🍳|bounce"]
  ]
 },
 {
  "id": "jeans",
  "e": "👖",
  "en": "Jeans",
  "zh": "牛仔褲",
  "cat": "clothes",
  "st": [
   ["Cotton", "棉花", "Jeans are made from cotton, just like T-shirts.", "牛仔褲和T恤一樣，是棉花做的。", "✋", "Pick", "採棉花", "☁️ ☁️|grow"],
   ["Thread", "線", "Spin the cotton into strong thread.", "把棉花紡成結實的線。", "🌀", "Spin", "紡紗", "☁️ 🧵|spin"],
   ["Blue dye", "藍色染料", "Dye the thread with blue indigo dye.", "用靛藍色的染料把線染成藍色。", "🎨", "Dye", "染藍色", "🧵 💙|glow"],
   ["Denim", "丹寧布", "Weave the threads into thick, strong fabric called denim.", "把線織成厚厚、很耐穿的布，叫做丹寧布。", "🧶", "Weave", "織布", "🧵 🟦|slide"],
   ["Sew", "縫", "Cut the pieces and sew them with strong thread.", "把布剪好，用很粗的線縫起來。", "🪡", "Sew", "縫起來", "✂️ 🪡|squish"],
   ["Rivet", "鉚釘", "Add metal buttons and little rivets to make the pockets strong.", "裝上金屬釦子和小鉚釘，口袋就不容易破。", "🔨", "Add", "裝上去", "🔩 👖|bounce"]
  ]
 },
 {
  "id": "sneakers",
  "e": "👟",
  "en": "Sneakers",
  "zh": "球鞋",
  "cat": "clothes",
  "st": [
   ["Design", "設計", "Designers draw the shoe and pick the colors.", "設計師畫出鞋子，選好顏色。", "✏️", "Draw", "畫設計圖", "✏️ 👟|glow"],
   ["Sole", "鞋底", "Rubber is pressed into a mold to make the bottom of the shoe.", "把橡膠壓進模具，做成鞋子的底。", "✋", "Press", "壓模", "⚫ ➡️ 🩴|squish"],
   ["Upper", "鞋面", "Cut the top part of the shoe from fabric or leather.", "用布或皮革剪出鞋子上面的部分。", "✂️", "Cut", "剪鞋面", "✂️ 🧶|slide"],
   ["Sew", "縫", "Sew the pieces of the top together.", "把鞋面的小片縫在一起。", "🪡", "Sew", "縫起來", "🪡 👟|squish"],
   ["Glue", "黏", "Glue the top onto the rubber sole and press it hard.", "把鞋面黏到橡膠鞋底上，用力壓緊。", "🧴", "Glue", "黏起來", "🧴 👟|squish"],
   ["Laces", "鞋帶", "Add the shoelaces and put them in a box. Let us run!", "穿上鞋帶，裝進鞋盒。去跑步吧！", "📦", "Pack", "裝盒", "👟 📦|bounce"]
  ]
 },
 {
  "id": "glass",
  "e": "🪟",
  "en": "Glass",
  "zh": "玻璃",
  "cat": "home",
  "st": [
   ["Sand", "沙子", "Glass is made mostly from sand!", "玻璃大部分是用沙子做的！", "🏖️", "Scoop", "鏟沙子", "🏖️ 🪣|bounce"],
   ["Mix", "混合", "Mix the sand with soda ash and limestone.", "把沙子和蘇打灰、石灰石混在一起。", "🥄", "Mix", "攪拌", "🪣 🧂|shake"],
   ["Furnace", "熔爐", "Melt it in a super hot furnace. It becomes a glowing liquid.", "放進超熱的熔爐裡熔化，變成發亮的液體。", "🔥", "Melt", "熔化", "🔥 🟠|glow"],
   ["Shape", "塑形", "Blow it or press it into the shape of a cup, bottle or window.", "用吹的或壓的，做成杯子、瓶子或窗戶的形狀。", "💨", "Blow", "吹玻璃", "🟠 ➡️ 🫙|grow"],
   ["Cool", "冷卻", "Cool it down very slowly, so it does not crack.", "讓它慢慢冷卻，才不會裂開。", "❄️", "Cool", "冷卻", "🫙 ❄️|glow"],
   ["Recycle", "回收", "Old glass can be melted and made into new glass again and again.", "舊玻璃可以再熔化，一次又一次做成新玻璃。", "♻️", "Recycle", "回收", "🍾 ♻️ 🫙|spin"]
  ]
 },
 {
  "id": "paper",
  "e": "📄",
  "en": "Paper",
  "zh": "紙",
  "cat": "home",
  "st": [
   ["Wood", "木頭", "Most paper is made from wood.", "大部分的紙是用木頭做的。", "🪓", "Chop", "切木頭", "🌲 🪵|shake"],
   ["Chips", "木屑", "Machines cut the logs into tiny wood chips.", "機器把木頭切成小小的木屑。", "⚙️", "Chip", "切碎", "🪵 ⚙️|spin"],
   ["Pulp", "紙漿", "Cook the chips with water into a wet, mushy pulp.", "把木屑加水煮成濕濕糊糊的紙漿。", "🔥", "Cook", "煮紙漿", "🍲 🔥|bubble"],
   ["Screen", "網子", "Spread the pulp thin on a big screen. The water drips out.", "把紙漿薄薄地鋪在大網子上，水會滴下去。", "💧", "Spread", "鋪平", "🟫 💧|slide"],
   ["Press", "壓", "Big rollers press and dry the paper.", "大大的滾輪把紙壓平、烘乾。", "🌀", "Roll", "滾一滾", "🌀 📄|spin"],
   ["Recycle", "回收", "Cut it into sheets. Old paper can be recycled into new paper!", "裁成一張張。舊紙可以回收做成新紙！", "♻️", "Recycle", "回收", "📄 ♻️ 📄|bounce"]
  ]
 },
 {
  "id": "car",
  "e": "🚗",
  "en": "Car",
  "zh": "汽車",
  "cat": "go",
  "st": [
   ["Design", "設計", "Engineers design the car on a computer.", "工程師在電腦上設計汽車。", "💻", "Design", "設計", "💻 🚗|glow"],
   ["Steel", "鋼板", "Big machines press flat steel into doors, a roof and other parts.", "大機器把平平的鋼板壓成車門、車頂和其他零件。", "🔨", "Press", "壓鋼板", "🔩 ⬜|squish"],
   ["Robot", "機器人", "Robots weld the parts together to make the body.", "機器人把零件焊在一起，做成車身。", "🤖", "Weld", "焊接", "🤖 ✨|shake"],
   ["Paint", "烤漆", "The body gets clean and then painted in a bright color.", "車身洗乾淨後，噴上漂亮的顏色。", "🎨", "Paint", "噴漆", "🎨 🚙|glow"],
   ["Engine", "引擎", "Workers put in the engine or electric motor, seats and wheels.", "工人裝上引擎或電動馬達、座椅和輪子。", "🔧", "Build", "組裝", "⚙️ 🛞 💺|bounce"],
   ["Test drive", "試車", "Each car is tested: lights, brakes and no leaks. Drive safely!", "每台車都要測試：燈、煞車、會不會漏水。安全駕駛！", "✅", "Test", "試車", "🚗 ✅|slide"]
  ]
 },
 {
  "id": "airplane",
  "e": "✈️",
  "en": "Airplane",
  "zh": "飛機",
  "cat": "go",
  "st": [
   ["Design", "設計", "Engineers design the airplane and test models in a wind tunnel.", "工程師設計飛機，再把模型放進風洞測試。", "💨", "Test", "測試", "💻 ✈️|glow"],
   ["Body", "機身", "Workers build the long body from light metal and strong materials.", "工人用很輕的金屬和堅固的材料做出長長的機身。", "🔩", "Build", "組裝", "🔩 ⬜ ⬜|slide"],
   ["Wing", "機翼", "Attach the big wings. The wings help the plane lift up into the air.", "裝上大大的機翼，機翼幫飛機升到空中。", "🔧", "Attach", "裝機翼", "✈️ 🔧|bounce"],
   ["Engine", "引擎", "Add the jet engines. They push the plane forward very fast.", "裝上噴射引擎，推著飛機快快往前衝。", "⚙️", "Add", "裝引擎", "⚙️ 🔥|spin"],
   ["Cockpit", "駕駛艙", "Put in the cockpit for the pilots and seats for the passengers.", "裝好駕駛員坐的駕駛艙和乘客坐的椅子。", "💺", "Add", "裝座椅", "👨‍✈️ 💺 💺|bounce"],
   ["Test flight", "試飛", "Test pilots fly it many times to make sure it is safe. Take off!", "試飛員飛很多次，確認安全。起飛囉！", "🛫", "Fly", "起飛", "🛫 ☁️|slide"]
  ]
 },
 {
  "id": "teddybear",
  "e": "🧸",
  "en": "Teddy bear",
  "zh": "泰迪熊",
  "cat": "play",
  "st": [
   ["Pattern", "紙型", "Draw the bear pieces on paper to make a pattern.", "在紙上畫出小熊每一片的形狀，做成紙型。", "✏️", "Draw", "畫紙型", "✏️ 📄|glow"],
   ["Fabric", "布", "Cut the pieces out of soft, fluffy fabric.", "用軟軟、毛毛的布剪出每一片。", "✂️", "Cut", "剪布", "✂️ 🟫|slide"],
   ["Sew", "縫", "Sew the pieces together inside out, then turn it the right way.", "把布反過來縫好，再翻回正面。", "🪡", "Sew", "縫起來", "🪡 🟫|squish"],
   ["Stuffing", "棉花", "Fill the bear with soft stuffing until it is round and huggable.", "把軟綿綿的填充棉塞進去，塞到圓圓的、好抱。", "☁️", "Stuff", "塞棉花", "☁️ 🧸|grow"],
   ["Face", "臉", "Sew on the eyes and a nose very tightly, so they never fall off.", "把眼睛和鼻子縫得很牢，才不會掉下來。", "👀", "Sew", "縫臉", "👀 🧸|bounce"],
   ["Hug", "抱", "Check it is safe, add a ribbon, and give it a big hug!", "檢查安全、綁上緞帶，給它一個大大的擁抱！", "🤗", "Hug", "抱一抱", "🧸 🎀 💖|bounce"]
  ]
 },
 {
  "id": "soccerball",
  "e": "⚽",
  "en": "Soccer ball",
  "zh": "足球",
  "cat": "play",
  "st": [
   ["Panel", "外皮片", "A soccer ball is made of many pieces called panels.", "足球是用很多叫做外皮片的小片組成的。", "✂️", "Cut", "切片", "⬡ ⬢ ⬡|bounce"],
   ["Print", "印", "Print the colors and the logo on each panel.", "在每一片印上顏色和圖案。", "🖨️", "Print", "印圖案", "🖨️ ⬡|slide"],
   ["Bladder", "內膽", "Inside the ball is a rubber bladder that holds the air.", "球裡面有一個橡膠內膽，用來裝空氣。", "🎈", "Add", "放內膽", "🎈|grow"],
   ["Stitch", "縫", "Stitch or glue the panels around the bladder.", "把外皮片縫起來或黏起來，包住內膽。", "🪡", "Stitch", "縫起來", "🪡 ⚽|squish"],
   ["Pump", "打氣", "Pump air into the ball until it is firm.", "把球打氣，打到硬硬的。", "💨", "Pump", "打氣", "💨 ⚽|grow"],
   ["Test", "測試", "Check that it is round and bounces well. Kick!", "檢查它圓不圓、彈得好不好。踢球囉！", "🦶", "Kick", "踢球", "⚽ 🥅|slide"]
  ]
 },
 {
  "id": "grape",
  "e": "🍇",
  "en": "Grapes",
  "zh": "葡萄",
  "cat": "farm",
  "st": [
   ["Vine", "藤", "Grapes grow on a woody vine. Farmers plant a small cutting from an old vine.", "葡萄長在木質的藤上。農夫從老藤剪一小段下來種。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Trellis", "棚架", "The vine climbs up a trellis, a frame made of wire and posts.", "葡萄藤沿著用鐵線和柱子搭成的棚架往上爬。", "🪜", "Climb", "爬上去", "🌿 🪜|grow"],
   ["Prune", "修剪", "In winter, farmers prune the vine. Cutting old branches helps new ones grow.", "冬天農夫修剪葡萄藤，剪掉老枝，新枝才長得好。", "✂️", "Prune", "修剪", "✂️ 🌿|shake"],
   ["Flower", "花", "In spring, tiny green flowers grow in bunches.", "春天開出一串串小小的綠色花。", "☀️", "Sunshine", "曬太陽", "🌼 🌼|bounce"],
   ["Bag", "套袋", "The flowers turn into small, hard, green grapes. Farmers cover them with paper bags.", "花變成小小硬硬的綠葡萄，農夫幫它們套上紙袋。", "🛍️", "Bag", "套袋", "🍇 🛍️|bounce"],
   ["Ripe", "熟", "The grapes turn purple and sweet. Snip the bunch off carefully!", "葡萄變紫、變甜了。小心把整串剪下來！", "🧺", "Pick", "採收", "🍇 🧺 😋|bounce"]
  ]
 },
 {
  "id": "mango",
  "e": "🥭",
  "en": "Mango",
  "zh": "芒果",
  "cat": "farm",
  "st": [
   ["Seed", "種子", "A mango tree can grow from the big, flat seed inside a mango.", "芒果樹可以從芒果裡面那顆又大又扁的種子長出來。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Tree", "樹", "It grows into a big tree. It takes a few years before it gives fruit.", "它長成大樹，要好幾年才會結果。", "💧", "Water", "澆水", "🌳|grow"],
   ["Flower", "花", "In spring, the tree is covered with tiny flowers. Bees and flies visit them.", "春天樹上開滿小小的花，蜜蜂和蒼蠅會來拜訪。", "🐝", "Pollinate", "授粉", "🌼 🐝 🌼|bounce"],
   ["Bag", "套袋", "Little green mangoes grow. Farmers put paper bags on them to keep bugs away.", "長出小小的綠芒果，農夫套上紙袋防蟲。", "🛍️", "Bag", "套袋", "🥭 🛍️|bounce"],
   ["Summer", "夏天", "In the hot summer, the mangoes grow big and turn yellow and red.", "炎熱的夏天，芒果長大，變得黃黃紅紅的。", "☀️", "Sunshine", "曬太陽", "☀️ 🥭|glow"],
   ["Pick", "採收", "Pick the mangoes carefully. Then make mango shaved ice!", "小心採下芒果，來做芒果冰！", "🧺", "Pick", "採收", "🥭 🍧 😋|bounce"]
  ]
 },
 {
  "id": "orange",
  "e": "🍊",
  "en": "Orange",
  "zh": "橘子",
  "cat": "farm",
  "st": [
   ["Young tree", "小樹", "Farmers plant a young orange tree in a sunny field.", "農夫把小橘子樹種在陽光充足的田裡。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Blossom", "花", "In spring, the tree has white flowers that smell very sweet.", "春天開出白色的花，聞起來好香。", "👃", "Smell", "聞一聞", "🌼 👃|bounce"],
   ["Fruit", "果實", "Tiny green oranges grow where the flowers were.", "花謝的地方長出小小的綠色橘子。", "💧", "Water", "澆水", "🟢 🟢|grow"],
   ["Juicy", "多汁", "All summer, the oranges grow bigger and juicier.", "整個夏天，橘子越長越大、越多汁。", "☀️", "Sunshine", "曬太陽", "☀️ 🟢|grow"],
   ["Color", "顏色", "When the weather gets cool, the oranges turn orange.", "天氣變涼時，橘子就變成橘色了。", "⏰", "Wait", "等一等", "🍊 🍊|glow"],
   ["Pick", "採收", "Snip each orange off with scissors. Peel it or squeeze some juice!", "用剪刀一顆顆剪下來，剝來吃或榨果汁！", "✂️", "Pick", "採收", "🍊 🧃 😋|bounce"]
  ]
 },
 {
  "id": "pumpkin",
  "e": "🎃",
  "en": "Pumpkin",
  "zh": "南瓜",
  "cat": "farm",
  "st": [
   ["Seed", "種子", "Push a flat pumpkin seed into warm soil.", "把扁扁的南瓜種子壓進溫暖的土裡。", "👆", "Plant", "種下去", "🌱|grow"],
   ["Vine", "藤", "The plant grows long vines that spread across the ground.", "長出長長的藤，在地上到處爬。", "💧", "Water", "澆水", "🌿 🌿 🌿|slide"],
   ["Flower", "花", "Big yellow flowers open in the morning.", "早上開出大大的黃花。", "🐝", "Pollinate", "授粉", "🌼 🐝|bounce"],
   ["Little pumpkin", "小南瓜", "Bees help, and the tiny pumpkin under the flower starts to grow.", "蜜蜂幫忙授粉後，花下面的小南瓜就開始長大。", "☀️", "Sunshine", "曬太陽", "🟢|grow"],
   ["Big", "大", "The pumpkin grows bigger and bigger and turns orange.", "南瓜越長越大，變成橘色。", "⏰", "Wait", "等一等", "🎃|grow"],
   ["Harvest", "收成", "Cut the stem and let the pumpkin dry in the sun. Pumpkin soup!", "剪斷莖，讓南瓜在太陽下曬一曬。來煮南瓜湯！", "✂️", "Cut", "剪下來", "🎃 🍲 😋|bounce"]
  ]
 },
 {
  "id": "sweetpotato",
  "e": "🍠",
  "en": "Sweet potato",
  "zh": "地瓜",
  "cat": "farm",
  "st": [
   ["Slip", "藤苗", "Sweet potatoes grow from pieces of vine called slips.", "地瓜是用剪下來的一段藤來種的，叫做藤苗。", "✂️", "Cut", "剪藤", "🌿|slide"],
   ["Plant", "種", "Push the slips into soft soil in a row.", "把藤苗一排排插進鬆鬆的土裡。", "👐", "Plant", "種下去", "🌱 🌱 🌱|grow"],
   ["Leaf", "葉子", "Green leaves cover the field. Sweet potato leaves are good to eat too.", "綠綠的葉子蓋滿整片田，地瓜葉也可以吃喔。", "💧", "Water", "澆水", "🌿 🌿|grow"],
   ["Root", "根", "Under the ground, the roots grow fat. These fat roots are sweet potatoes!", "在土裡，根越長越胖，胖胖的根就是地瓜！", "⏰", "Wait", "等一等", "🟫 🍠|grow"],
   ["Dig", "挖", "After about four months, dig them up carefully.", "大約四個月後，小心把地瓜挖出來。", "⛏️", "Dig", "挖地瓜", "⛏️ 🍠|shake"],
   ["Roast", "烤", "Let them rest a few days to get sweeter. Then roast them. Yum!", "放幾天會更甜，再拿去烤，好好吃！", "🔥", "Roast", "烤地瓜", "🍠 🔥 😋|bounce"]
  ]
 },
 {
  "id": "peanut",
  "e": "🥜",
  "en": "Peanut",
  "zh": "花生",
  "cat": "farm",
  "st": [
   ["Seed", "種子", "A peanut seed is the peanut itself! Plant it without the shell.", "花生的種子就是花生仁！去殼後種下去。", "🥜", "Plant", "種下去", "🥜 🌱|grow"],
   ["Sprout", "芽", "A little plant with round leaves pops up.", "冒出一棵有圓圓葉子的小苗。", "💧", "Water", "澆水", "🌱 🌱|grow"],
   ["Flower", "花", "Small yellow flowers bloom near the ground.", "靠近地面開出小小的黃花。", "☀️", "Sunshine", "曬太陽", "🌼 🌼|bounce"],
   ["Peg", "果針", "After the flower, a stem called a peg grows down and pushes into the soil.", "花謝後，長出一根叫果針的莖，往下鑽進土裡。", "👇", "Dig in", "鑽進土", "⬇️ 🟫|drop"],
   ["Pod", "莢", "Under the ground, the peg grows into a peanut pod!", "在土裡，果針長成花生莢！", "⏰", "Wait", "等一等", "🟫 🥜|grow"],
   ["Pull", "拔", "Pull up the whole plant. The peanuts hang from the roots. Dry them and roast them!", "把整棵拔起來，花生掛在根上。曬乾再烤！", "🙌", "Pull", "拔起來", "🌿 🥜 🥜|bounce"]
  ]
 },
 {
  "id": "cabbage",
  "e": "🥬",
  "en": "Cabbage",
  "zh": "高麗菜",
  "cat": "farm",
  "st": [
   ["Seed", "種子", "Tiny cabbage seeds are planted in a tray first.", "先把小小的高麗菜種子種在育苗盤裡。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Seedling", "菜苗", "Move the seedlings to the field when they have a few leaves.", "菜苗長出幾片葉子後，移到田裡。", "👐", "Move", "移到田裡", "🌱 🌱 🌱|slide"],
   ["Leaf", "葉子", "Big outer leaves open wide to catch the sunlight.", "外面大大的葉子張開，接收陽光。", "☀️", "Sunshine", "曬太陽", "🌿 ☀️|grow"],
   ["Head", "菜球", "In the middle, new leaves curl up tight into a round head.", "中間新長的葉子緊緊捲起來，變成圓圓的菜球。", "💧", "Water", "澆水", "🥬|grow"],
   ["Caterpillar", "毛毛蟲", "Farmers check for caterpillars that like to munch the leaves.", "農夫檢查有沒有愛吃葉子的毛毛蟲。", "🔍", "Check", "檢查", "🐛 🔍|shake"],
   ["Harvest", "收成", "When the head is firm, cut it at the bottom. Ready to cook!", "菜球摸起來硬硬的，就從底部切下來，可以煮囉！", "🔪", "Cut", "切下來", "🥬 🧺 😋|bounce"]
  ]
 },
 {
  "id": "cucumber",
  "e": "🥒",
  "en": "Cucumber",
  "zh": "小黃瓜",
  "cat": "farm",
  "st": [
   ["Seed", "種子", "Plant cucumber seeds in warm soil.", "把小黃瓜種子種在溫暖的土裡。", "🌱", "Plant", "種下去", "🌱|grow"],
   ["Tendril", "捲鬚", "The vine grows curly tendrils that grab onto a net and climb up.", "藤長出捲捲的捲鬚，抓住網子往上爬。", "🌀", "Climb", "爬網子", "🌿 🌀|grow"],
   ["Flower", "花", "Yellow flowers bloom all along the vine.", "整條藤開滿黃色的花。", "🐝", "Pollinate", "授粉", "🌼 🐝 🌼|bounce"],
   ["Bumpy", "凹凸不平", "A tiny, bumpy cucumber grows behind the flower.", "花後面長出一條小小、凹凸不平的黃瓜。", "💧", "Water", "澆水", "🥒|grow"],
   ["Fast", "快", "Cucumbers grow fast! They get longer every day.", "小黃瓜長得好快！每天都變長一點。", "☀️", "Sunshine", "曬太陽", "🥒 🥒|grow"],
   ["Pick", "採收", "Pick them while they are green and crunchy.", "趁綠綠脆脆的時候採下來。", "✂️", "Pick", "採收", "🥒 🧺 😋|bounce"]
  ]
 },
 {
  "id": "tea",
  "e": "🍵",
  "en": "Tea",
  "zh": "茶",
  "cat": "farm",
  "st": [
   ["Tea bush", "茶樹", "Tea comes from the leaves of a tea bush. Many grow on cool, misty hills.", "茶是茶樹的葉子做的，很多種在涼涼、有霧的山上。", "🌱", "Plant", "種下去", "⛰️ 🌿|grow"],
   ["Bud", "嫩芽", "New leaves grow at the top. Pickers take one bud and two young leaves.", "頂端長出嫩嫩的新葉，採茶的人摘一心二葉。", "🤏", "Pick", "採茶", "🌿 🤏|bounce"],
   ["Wither", "萎凋", "Spread the leaves out, so they get soft and lose some water.", "把茶葉攤開，讓它變軟、少一點水分。", "🍃", "Spread", "攤開", "🍃 🍃 🍃|slide"],
   ["Roll", "揉捻", "Roll and twist the leaves. This helps the smell and taste come out.", "揉一揉、捲一捲，讓香味和味道跑出來。", "👐", "Roll", "揉茶", "🍃 🌀|spin"],
   ["Dry", "乾燥", "Heat the leaves to dry them. Now they can keep for a long time.", "加熱把茶葉烘乾，就可以放很久。", "🔥", "Dry", "烘乾", "🍃 🔥|glow"],
   ["Tea time", "喝茶", "Pour hot water on the leaves and wait. Tea time!", "用熱水泡茶葉，等一等，喝茶囉！", "💧", "Pour", "泡茶", "🍵 😊|bounce"]
  ]
 },
 {
  "id": "mushroom",
  "e": "🍄",
  "en": "Mushroom",
  "zh": "香菇",
  "cat": "farm",
  "st": [
   ["Spore", "孢子", "Mushrooms do not grow from seeds. They grow from tiny spores, too small to see.", "菇不是從種子長的，是從小到看不見的孢子長出來的。", "🔬", "Look", "看一看", "🔬 ✨|glow"],
   ["Wood chips", "木屑", "Farmers fill bags with wood chips. This is the mushroom food.", "農夫把木屑裝進袋子裡，這是菇的食物。", "🪵", "Fill", "裝袋", "🪵 🛍️|bounce"],
   ["Mycelium", "菌絲", "White threads called mycelium grow all through the bag.", "叫做菌絲的白色細絲長滿整個袋子。", "⏰", "Wait", "等一等", "⚪ 🕸️|grow"],
   ["Dark room", "暗房", "Keep the bags in a cool, dark and wet room.", "把袋子放在涼涼、暗暗、濕濕的房間。", "💧", "Mist", "噴水霧", "🌫️ 💧|drop"],
   ["Pin", "小菇", "Tiny mushrooms pop out. They look like little pins.", "冒出小小的菇，像一根根小針。", "🌱", "Grow", "長出來", "🍄|grow"],
   ["Pick", "採收", "In a few days they are big. Twist them off. Mushroom soup!", "幾天後就長大了，轉一轉摘下來。煮香菇湯！", "🧺", "Pick", "採收", "🍄 🍄 🍲|bounce"]
  ]
 },
 {
  "id": "lightbulb",
  "e": "💡",
  "en": "LED light bulb",
  "zh": "LED 燈泡",
  "cat": "appliance",
  "st": [
   ["LED", "LED", "An LED light bulb starts with tiny LED chips that glow.", "LED 燈泡是從會發光的小小 LED 晶片開始的。", "💡", "Glow", "發亮", "✨|glow"],
   ["Circuit board", "電路板", "Put the LED chips on a small, round circuit board.", "把 LED 晶片裝在一片圓圓的小電路板上。", "🔧", "Place", "裝上去", "⚪ ✨|bounce"],
   ["Driver", "驅動電路", "Add a little driver circuit. It changes power from the wall into power for the LEDs.", "加上小小的驅動電路，把插座的電變成 LED 要用的電。", "🔌", "Connect", "接上", "🔌 ⚡|shake"],
   ["Cover", "燈罩", "Put on a white cover, so the light is soft, not too bright.", "蓋上白色燈罩，光就變柔和，不會太刺眼。", "⚪", "Cover", "蓋上", "💡|grow"],
   ["Base", "燈頭", "Add the metal base that screws into the lamp.", "裝上可以轉進燈座的金屬燈頭。", "🔩", "Screw", "轉上去", "🔩 💡|spin"],
   ["Switch on", "開燈", "Turn it on to test it. LEDs use much less power than old bulbs!", "開燈測試。LED 比舊燈泡省很多電！", "✅", "Switch on", "開燈", "💡 ✨ 😊|glow"]
  ]
 },
 {
  "id": "fan",
  "e": "S:fan",
  "en": "Electric fan",
  "zh": "電風扇",
  "cat": "appliance",
  "st": [
   ["Plastic", "塑膠", "Melt plastic pellets and shape them into the fan blades and body.", "把塑膠粒熔化，做成扇葉和外殼。", "🔥", "Melt", "熔化", "⚪ 🔥|glow"],
   ["Motor", "馬達", "The motor has copper wire coiled around and around. Electricity makes it spin.", "馬達裡有一圈一圈的銅線，通電就會轉。", "🧲", "Coil", "繞線", "🧲 🌀|spin"],
   ["Blade", "扇葉", "Put the blades on the motor. They are curved to push air forward.", "把扇葉裝上馬達，彎彎的扇葉會把風往前推。", "🔧", "Attach", "裝扇葉", "🌀|spin"],
   ["Guard", "護網", "Cover the blades with a guard, so fingers stay safe.", "用護網罩住扇葉，手指才不會受傷。", "🛡️", "Cover", "罩起來", "🛡️ 🌀|bounce"],
   ["Button", "按鈕", "Add buttons for slow, medium and fast.", "裝上慢速、中速、快速的按鈕。", "🔘", "Add", "裝按鈕", "1️⃣ 2️⃣ 3️⃣|bounce"],
   ["Breeze", "微風", "Plug it in and test it. Ahh, a cool breeze!", "插上電測試，啊～好涼的風！", "🔌", "Turn on", "打開", "S:fan 💨 😌|slide"]
  ]
 },
 {
  "id": "fridge",
  "e": "S:fridge",
  "en": "Refrigerator",
  "zh": "冰箱",
  "cat": "appliance",
  "st": [
   ["Steel", "鋼板", "Bend steel sheets into the box of the fridge.", "把鋼板彎成冰箱的箱子。", "🔨", "Bend", "彎鋼板", "⬜ 🔨|squish"],
   ["Foam", "泡棉", "Fill the walls with foam. It keeps the cold inside, like a cooler box.", "牆壁裡灌進泡棉，像保冷箱一樣把冷留在裡面。", "🧽", "Fill", "灌泡棉", "⬜ ☁️|grow"],
   ["Refrigerant", "冷媒", "Add pipes filled with refrigerant, a special liquid that carries heat away.", "裝上裝著冷媒的管子，冷媒會把熱帶走。", "🔧", "Connect", "接管子", "〰️ ❄️|slide"],
   ["Compressor", "壓縮機", "The compressor pumps the refrigerant around. It moves heat from inside to the back.", "壓縮機推著冷媒跑，把裡面的熱搬到冰箱後面。", "⚙️", "Pump", "打冷媒", "⚙️ ❄️|spin"],
   ["Shelf", "層架", "Put in shelves, drawers, a light and the door seal.", "裝上層架、抽屜、燈和門邊的密封條。", "🗄️", "Add", "裝層架", "🥛 🥚 🥕|bounce"],
   ["Cold", "冷", "Turn it on and check that it gets cold. It keeps food fresh!", "開機檢查會不會變冷，讓食物保持新鮮！", "❄️", "Cool", "變冷", "S:fridge ❄️ 😊|glow"]
  ]
 },
 {
  "id": "washer",
  "e": "S:washer",
  "en": "Washing machine",
  "zh": "洗衣機",
  "cat": "appliance",
  "st": [
   ["Drum", "洗衣槽", "Roll stainless steel into a drum with lots of small holes.", "把不鏽鋼捲成一個有很多小洞的洗衣槽。", "🔨", "Roll", "捲鋼板", "⚪ 🔘|spin"],
   ["Tub", "外桶", "Put the drum inside a tub that holds the water.", "把洗衣槽放進裝水的外桶裡。", "🪣", "Fit", "放進去", "🪣 ⚪|bounce"],
   ["Motor", "馬達", "Add a motor to spin the drum fast and slow.", "裝上馬達，讓洗衣槽快轉、慢轉。", "⚙️", "Add", "裝馬達", "⚙️ 🌀|spin"],
   ["Pump", "幫浦", "Connect a pipe to bring clean water in, and a pump to drain dirty water out.", "接上進乾淨水的水管，還有把髒水排掉的幫浦。", "💧", "Connect", "接水管", "💧 ➡️ 🪣|slide"],
   ["Control board", "控制板", "A control board is the brain. It knows when to wash, rinse and spin.", "控制板是大腦，知道什麼時候洗、沖、脫水。", "🧠", "Program", "寫程式", "🧠 🔘|glow"],
   ["Wash", "洗", "Test it with water. No leaks? Now the clothes come out clean!", "加水測試，沒有漏水嗎？衣服洗得乾乾淨淨！", "👕", "Wash", "洗衣服", "👕 💦 😊|bubble"]
  ]
 },
 {
  "id": "ricecooker",
  "e": "S:cooker",
  "en": "Rice cooker",
  "zh": "電鍋",
  "cat": "appliance",
  "st": [
   ["Pot", "內鍋", "Press stainless steel into a round inner pot.", "把不鏽鋼壓成圓圓的內鍋。", "🔨", "Press", "壓鍋子", "🥣|squish"],
   ["Lid", "鍋蓋", "Make the outer pot and the lid.", "做出外鍋和鍋蓋。", "🔧", "Build", "組裝", "⚪ 🍲|bounce"],
   ["Heating plate", "電熱盤", "Put a heating plate at the bottom. Electricity makes it hot.", "在底部裝上電熱盤，通電就會變熱。", "🔥", "Add", "裝電熱盤", "🔥 ⚡|glow"],
   ["Switch", "開關", "Add a switch that pops up by itself when the water is gone and it gets hotter.", "裝上開關，水煮乾、溫度變高時會自己跳起來。", "🔘", "Add", "裝開關", "🔘 ⬆️|bounce"],
   ["Safe", "安全", "Test it to make sure it is safe and does not leak electricity.", "測試它安不安全、會不會漏電。", "✅", "Test", "測試", "🌡️ ✅|glow"],
   ["Cook", "煮", "Add rice and water, then press the switch. Click! The rice is ready.", "放米和水，按下開關。喀！飯煮好了。", "🍚", "Cook", "煮飯", "S:cooker 🍚 😋|bounce"]
  ]
 },
 {
  "id": "tv",
  "e": "📺",
  "en": "TV",
  "zh": "電視",
  "cat": "appliance",
  "st": [
   ["Glass", "玻璃", "A TV screen starts with two thin sheets of glass.", "電視螢幕是從兩片薄薄的玻璃開始的。", "🧽", "Clean", "擦乾淨", "⬜ ⬜|slide"],
   ["Pixel", "像素", "Make millions of tiny pixels. Each pixel has red, green and blue dots.", "做出好幾百萬個小小的像素，每個像素有紅、綠、藍三個小點。", "🔴", "Make", "做像素", "🔴 🟢 🔵|bounce"],
   ["Backlight", "背光", "Put lights behind the screen, so the picture can shine.", "在螢幕後面裝燈，畫面才會亮。", "💡", "Light", "打光", "💡 📺|glow"],
   ["Main board", "主機板", "A board with chips turns the TV signal into pictures and sound.", "有晶片的電路板，把電視訊號變成畫面和聲音。", "🔧", "Connect", "接電路板", "🟩 ⚡|shake"],
   ["Speaker", "喇叭", "Add speakers, buttons and a strong back cover.", "裝上喇叭、按鈕和堅固的後蓋。", "🔊", "Add", "裝喇叭", "🔊 📺|bounce"],
   ["Color test", "顏色測試", "Turn it on and check every color. Not too much screen time!", "開機檢查每一種顏色。看電視別太久喔！", "✅", "Turn on", "開機", "📺 🌈 😊|glow"]
  ]
 },
 {
  "id": "phone",
  "e": "📱",
  "en": "Smartphone",
  "zh": "智慧型手機",
  "cat": "tech",
  "st": [
   ["Chip", "晶片", "The brain of the phone is a tiny chip made in a chip factory.", "手機的大腦是晶圓廠做的小小晶片。", "🧠", "Make", "做晶片", "S:chip ✨|glow"],
   ["Circuit board", "電路板", "Machines place the chip, memory and hundreds of tiny parts on a small board.", "機器把晶片、記憶體和好幾百個小零件放到一片小電路板上。", "🤖", "Place", "放零件", "🤖 🟩|bounce"],
   ["Touch screen", "觸控螢幕", "Add a bright touch screen. It can feel where your finger taps.", "裝上又亮又會感應的觸控螢幕，知道手指點哪裡。", "👆", "Touch", "摸螢幕", "📱 👆|bounce"],
   ["Battery", "電池", "Put in the battery and the cameras.", "裝上電池和相機鏡頭。", "🔋", "Add", "裝電池", "🔋 📷|bounce"],
   ["Case", "外殼", "Close it in a strong metal and glass case.", "用堅固的金屬和玻璃外殼封起來。", "🔧", "Close", "封起來", "📱|squish"],
   ["Test", "測試", "Test the calls, Wi-Fi, cameras and screen. Hello!", "測試打電話、無線網路、相機和螢幕。哈囉！", "📞", "Call", "打電話", "📱 📶 😊|glow"]
  ]
 },
 {
  "id": "laptop",
  "e": "💻",
  "en": "Laptop",
  "zh": "筆記型電腦",
  "cat": "tech",
  "st": [
   ["Design", "設計", "Engineers design the laptop to be thin, light and cool.", "工程師設計筆電，要又薄、又輕、又不會太熱。", "✏️", "Design", "設計", "💻 ✏️|glow"],
   ["Motherboard", "主機板", "Place the CPU, memory and many chips on the motherboard.", "把 CPU、記憶體和很多晶片放到主機板上。", "🤖", "Place", "放零件", "🟩 S:chip|bounce"],
   ["Fan", "風扇", "Add a heat pipe and a small fan to carry the heat away.", "裝上導熱管和小風扇，把熱帶走。", "🌀", "Cool", "散熱", "🌀 💨|spin"],
   ["Keyboard", "鍵盤", "Put in the keyboard, the touchpad and the battery.", "裝上鍵盤、觸控板和電池。", "⌨️", "Add", "裝鍵盤", "⌨️ 🔋|bounce"],
   ["Hinge", "轉軸", "Attach the screen with strong hinges, so it opens and closes.", "用堅固的轉軸裝上螢幕，可以打開、合起來。", "🔧", "Attach", "裝螢幕", "💻|bounce"],
   ["Test", "測試", "Install the software and test it for hours. Ready for homework!", "安裝軟體、測試好幾個小時，可以寫功課了！", "✅", "Test", "測試", "💻 ✅ 📚|glow"]
  ]
 },
 {
  "id": "headphones",
  "e": "🎧",
  "en": "Headphones",
  "zh": "耳機",
  "cat": "tech",
  "st": [
   ["Magnet", "磁鐵", "Each ear cup has a small speaker with a magnet.", "每個耳罩裡有一個裝著磁鐵的小喇叭。", "🧲", "Add", "放磁鐵", "🧲|bounce"],
   ["Coil", "線圈", "A thin coil of wire sits next to the magnet.", "細細的線圈放在磁鐵旁邊。", "🌀", "Wind", "繞線圈", "🌀 🧲|spin"],
   ["Cone", "振膜", "Glue a very thin cone to the coil. When it shakes, it makes sound.", "把很薄的振膜黏在線圈上，振膜一振動就會發出聲音。", "〰️", "Glue", "黏上去", "〰️ 🎵|shake"],
   ["Cushion", "耳墊", "Add soft cushions, so they feel comfy on your ears.", "加上軟軟的耳墊，戴起來很舒服。", "☁️", "Add", "裝耳墊", "☁️ 🎧|squish"],
   ["Headband", "頭帶", "Join the two ear cups with a bendy headband and wires.", "用可以彎的頭帶和電線把兩個耳罩連起來。", "🔧", "Connect", "連起來", "🎧|bounce"],
   ["Volume", "音量", "Test the left and right sound. Keep the volume low to protect your ears!", "測試左右聲音。音量開小聲，保護耳朵！", "🎵", "Listen", "聽音樂", "🎧 🎵 😊|bounce"]
  ]
 },
 {
  "id": "chip",
  "e": "S:chip",
  "en": "Computer chip",
  "zh": "晶片",
  "cat": "tech",
  "st": [
   ["Sand", "沙子", "Chips start with sand! It is cleaned into super pure silicon.", "晶片是從沙子開始的！沙子提煉成超純的矽。", "🏖️", "Clean", "提煉", "🏖️ ✨|glow"],
   ["Wafer", "晶圓", "The silicon grows into a big crystal. It is sliced into thin, round wafers.", "矽長成大大的晶棒，再切成薄薄圓圓的晶圓。", "🔪", "Slice", "切晶圓", "⚪ ⚪ ⚪|slide"],
   ["Clean room", "無塵室", "Workers wear bunny suits in a clean room. One speck of dust can ruin a chip.", "工程師穿著兔寶寶裝在無塵室工作，一粒灰塵都會讓晶片壞掉。", "🥼", "Suit up", "穿無塵衣", "🥼 ✨|bounce"],
   ["Light", "曝光", "Machines shine light through a pattern to draw tiny circuits on the wafer.", "機器讓光穿過圖案，在晶圓上畫出超小的電路。", "💡", "Shine", "曝光", "💡 ⚪|glow"],
   ["Layer", "層", "Add, etch and wash again and again. A chip can have dozens of layers.", "一次又一次加材料、蝕刻、清洗，晶片可以有好幾十層。", "🔁", "Repeat", "重複", "🟦 🟩 🟪|grow"],
   ["Cut", "切割", "Test every chip on the wafer, then cut it into many small chips.", "測試晶圓上的每一顆晶片，再切成很多小晶片。", "✂️", "Cut", "切割", "⚪ ✂️ S:chip|slide"],
   ["Package", "封裝", "Put each chip in a package with tiny legs or balls, so it can join a board.", "把每顆晶片封裝起來，加上小小的腳或錫球，才能裝到電路板上。", "📦", "Package", "封裝", "S:chip ✅|bounce"]
  ]
 },
 {
  "id": "aiserver",
  "e": "S:server",
  "en": "AI server",
  "zh": "AI 伺服器",
  "cat": "tech",
  "st": [
   ["Design", "設計", "Engineers plan the AI server. They follow the chip company reference design, like the NVIDIA one.", "工程師規劃 AI 伺服器，照著晶片公司的公版設計，像 NVIDIA 的公版。", "📋", "Plan", "規劃", "📋 💻|glow"],
   ["Circuit diagram", "電路圖", "Draw the circuit diagram first. Then lay out the wires on a big circuit board.", "先畫電路圖，再把線路排到一大片電路板上。", "✏️", "Draw", "畫電路", "✏️ 🟩|slide"],
   ["AI chip", "AI 晶片", "The AI chips and CPUs are made in chip factories. Fast HBM memory is packed right beside each AI chip.", "AI 晶片和 CPU 在晶圓廠做好，每顆 AI 晶片旁邊緊緊封裝著超快的 HBM 記憶體。", "✨", "Make", "做晶片", "S:chip S:chip ✨|glow"],
   ["Board", "主機板", "Machines put the CPUs, AI chips and thousands of small parts on the board.", "機器把 CPU、AI 晶片和好幾千個小零件裝到主機板上。", "🤖", "Place", "放零件", "🤖 🟩 S:chip|bounce"],
   ["Tray", "托盤", "Put the boards in a tray, a metal box that slides into the rack like a drawer. Add network cards, fans and water pipes.", "把板子放進托盤，托盤是像抽屜一樣推進機櫃的金屬機箱；再裝上網路卡、風扇和水管。", "🗄️", "Build", "組托盤", "🟩 🗄️ 💧|slide"],
   ["Rack", "機櫃", "Slide the compute trays, switch trays and power shelves into a tall rack. Connect power, water and cables at the back.", "把運算托盤、交換托盤和電源架推進高高的機櫃，背面接好電、水和線。", "🔗", "Connect", "接起來", "S:server 🔗 ⚡|bounce"],
   ["Test", "測試", "Turn it on and run AI work for many hours. Check the heat, the power and every chip.", "開機跑 AI 工作好多個小時，檢查溫度、電和每一顆晶片。", "🧪", "Test", "測試", "🌡️ ✅|glow"],
   ["Data center", "資料中心", "Ship the whole rack to a data center. Now it helps AI answer questions!", "把整個機櫃運到資料中心，就能幫 AI 回答問題了！", "🚚", "Ship", "出貨", "🚚 🏢 🤖|slide"]
  ]
 },
 {
  "id":"pencil",
  "e":"S:pencil",
  "en":"Pencil",
  "zh":"鉛筆",
  "cat":"school",
  "st":[
   ["Wood","木頭","Workers saw soft wood into thin boards.","工人把軟軟的木頭鋸成薄薄的木板。","🪚","Saw","鋸開","🪵 🪚|shake"],
   ["Lead","筆芯","Soft black graphite and clay are mixed and baked into thin sticks.","軟軟的黑色石墨和黏土混在一起，烤成細細的筆芯。","🔥","Bake","烘烤","⚫ 🔥|glow"],
   ["Groove","溝槽","A machine cuts a groove in each board. The lead sticks go inside.","機器在每塊木板上刻出溝槽，再把筆芯放進去。","🔧","Press","壓合","🪵 ⚫|slide"],
   ["Glue","黏合","Two boards are glued like a sandwich, then cut into single pencils.","兩塊木板像三明治一樣黏在一起，再切成一枝一枝的鉛筆。","🧴","Glue","黏起來","🪵 🪵|squish"],
   ["Paint","上漆","The pencils get bright paint. Then a pink eraser goes on the end.","鉛筆漆上漂亮的顏色，最後在尾端裝上粉紅色的橡皮擦。","🖌️","Paint","上漆","✏️ 🎨|glow"]
  ]
 },
 {
  "id":"eraser",
  "e":"S:eraser",
  "en":"Eraser",
  "zh":"橡皮擦",
  "cat":"school",
  "st":[
   ["Mix","混合","Soft rubber and a little fine sand are mixed in a big mixer.","軟軟的橡膠和一點細沙，在大攪拌機裡混在一起。","🥣","Mix","攪拌","⚫ 🟨|spin"],
   ["Heat","加熱","The mix is heated until it is soft like dough.","把混好的東西加熱，變得像麵糰一樣軟。","🔥","Heat","加熱","⚫ 🔥|glow"],
   ["Press","壓平","A roller presses it flat into a thick pink sheet.","滾輪把它壓平，變成一大片粉紅色的厚片。","🔧","Roll","壓平","🟫 🔧|slide"],
   ["Cut","切開","A cutter slices the sheet into small blocks.","切刀把厚片切成一小塊一小塊。","✂️","Cut","切開","🟫 ✂️|drop"],
   ["Wrap","包裝","Each eraser gets a paper sleeve. Then it goes in a box.","每塊橡皮擦套上紙套，再裝進盒子。","📦","Wrap","包起來","🧽 📦|bounce"]
  ]
 },
 {
  "id":"notebook",
  "e":"S:notebook",
  "en":"Notebook",
  "zh":"筆記本",
  "cat":"school",
  "st":[
   ["Pulp","紙漿","Wood is chopped small and cooked with water into soft pulp.","木頭切成小塊，加水煮成軟軟的紙漿。","🥣","Cook","煮漿","🪵 💧|bubble"],
   ["Paper","紙張","The pulp is rolled flat and dried into big sheets of paper.","紙漿被滾平、烘乾，變成一大張一大張的紙。","🔧","Roll","壓成紙","🧻 🔧|slide"],
   ["Cut","裁切","A big blade cuts the paper into pages.","大刀把紙裁成一頁一頁。","✂️","Cut","裁切","🧻 ✂️|drop"],
   ["Bind","裝訂","The pages are stacked and bound together with a metal spiral.","把紙疊整齊，再用金屬螺旋圈裝訂起來。","🌀","Bind","裝訂","📄 🌀|spin"],
   ["Cover","封面","A colorful cover goes on. Now it is ready for notes!","加上彩色的封面，可以拿來寫筆記了！","📘","Cover","加封面","📘 ✅|bounce"]
  ]
 },
 {
  "id":"ruler",
  "e":"S:ruler",
  "en":"Ruler",
  "zh":"尺",
  "cat":"school",
  "st":[
   ["Plastic","塑膠","Tiny plastic pellets are melted until they flow like honey.","小小的塑膠粒被加熱融化，變得像蜂蜜一樣會流。","🔥","Melt","融化","🧴 🔥|glow"],
   ["Mold","模具","The hot plastic is pushed into a long flat mold.","熱熱的塑膠被擠進長長扁扁的模具裡。","🔧","Fill","灌進去","🧴 🔧|squish"],
   ["Cool","冷卻","Cool air makes the plastic hard.","冷風吹一吹，塑膠就變硬了。","❄️","Cool","吹涼","❄️ 🧴|bubble"],
   ["Print","印刷","A machine prints the numbers and lines on it.","機器把數字和刻度線印在上面。","🖨️","Print","印刻度","📏 🖨️|shake"],
   ["Check","檢查","Workers measure every ruler to make sure the lines are right.","工人把每一把尺量一量，確定刻度是對的。","✅","Check","檢查","📏 ✅|bounce"]
  ]
 },
 {
  "id":"scissors",
  "e":"S:scissors",
  "en":"Scissors",
  "zh":"剪刀",
  "cat":"school",
  "st":[
   ["Steel","鋼","Steel is heated until it glows red.","鋼被加熱到紅紅發亮。","🔥","Heat","加熱","🔩 🔥|glow"],
   ["Stamp","沖壓","A big press stamps the steel into blade shapes.","大機器把鋼板壓成刀片的形狀。","🔧","Stamp","沖壓","🔩 🔧|squish"],
   ["Sharpen","磨利","A grinding wheel sharpens each blade. Sparks fly!","磨輪把每片刀刃磨利，火花四射！","✨","Grind","磨利","⚙️ ✨|glow"],
   ["Handle","握把","Soft plastic handles are molded around the steel.","軟軟的塑膠握把，包在鋼片的尾端。","🧴","Mold","包握把","🧴 🔩|squish"],
   ["Join","組裝","Two blades are joined with a screw, so they can open and close.","兩片刀用一顆螺絲連起來，就能開合。","🔧","Screw","鎖螺絲","✂️ 🔧|shake"]
  ]
 },
 {
  "id":"basketball",
  "e":"S:basketball",
  "en":"Basketball",
  "zh":"籃球",
  "cat":"play",
  "st":[
   ["Rubber","橡膠","Soft rubber is heated and pressed into a round shell.","軟軟的橡膠加熱後，壓成圓圓的球殼。","🔥","Press","壓成球殼","⚫ 🔧|squish"],
   ["Inflate","充氣","A tube blows air inside, so the ball can bounce.","管子把空氣吹進去，球才會彈跳。","💨","Blow","充氣","🏀 💨|bubble"],
   ["Wind","纏線","Thin threads are wound around the ball to make it strong.","細細的線一圈一圈纏在球上，讓球變堅固。","🧵","Wind","纏線","🧵 🏀|spin"],
   ["Skin","外皮","An orange rubber skin is glued on.","橘色的橡膠外皮被黏上去。","🧴","Glue","貼外皮","🏀 🧴|squish"],
   ["Lines","刻線","A press cuts the black lines and bumps for a good grip.","機器壓出黑色的線和小凸點，讓手抓得穩。","🏀","Press","壓線","🏀 🔧|squish"],
   ["Test","測試","A machine drops the ball. A good ball bounces back high!","機器把球丟下去，好的球會高高彈回來！","✅","Drop","彈跳測試","🏀 ✅|bounce"]
  ]
 },
 {
  "id":"baseball",
  "e":"S:baseball",
  "en":"Baseball",
  "zh":"棒球",
  "cat":"play",
  "st":[
   ["Core","球心","A small round core is made from cork and rubber.","用軟木和橡膠，做出小小圓圓的球心。","⚫","Make","做球心","⚫ 🔧|squish"],
   ["Wind","纏線","A machine winds lots of cotton thread around the core.","機器把好多棉線，一圈一圈纏在球心上。","🧵","Wind","纏線","🧵 ⚫|spin"],
   ["Cover","外皮","Two white covers are cut in a shape like the number eight.","兩片白色的外皮，剪成像數字 8 的形狀。","✂️","Cut","剪外皮","⚪ ✂️|drop"],
   ["Stitch","縫線","Workers sew the cover with red thread, 108 stitches by hand.","工人用紅線把外皮縫起來，用手縫 108 針。","🪡","Sew","縫線","⚾ 🪡|shake"],
   ["Check","檢查","Each ball is weighed and measured before it goes out.","每一顆球出廠前，都要秤重量、量大小。","✅","Check","檢查","⚾ ✅|bounce"]
  ]
 },
 {
  "id":"jumprope",
  "e":"S:jumprope",
  "en":"Jump rope",
  "zh":"跳繩",
  "cat":"play",
  "st":[
   ["Cotton","棉花","Cotton is cleaned and pulled into soft thin threads.","棉花先洗乾淨，再抽成軟軟細細的線。","🌿","Spin","紡線","🌿 🧵|spin"],
   ["Twist","搓繩","Machines twist many threads together into a strong rope.","機器把好多條線搓在一起，變成堅固的繩子。","🌀","Twist","搓繩","🧵 🌀|spin"],
   ["Cut","剪斷","The rope is cut to the right length.","把繩子剪成剛剛好的長度。","✂️","Cut","剪斷","🧵 ✂️|drop"],
   ["Handle","握把","Plastic handles are molded and put on each end.","塑膠握把做好，裝在繩子的兩端。","🧴","Mold","裝握把","🧴 🧵|squish"],
   ["Test","測試","A worker jumps to test it. One, two, three!","工人跳一跳來試試看。一、二、三！","✅","Jump","跳跳看","🤸 ✅|bounce"]
  ]
 },
 {
  "id":"racket",
  "e":"S:racket",
  "en":"Badminton racket",
  "zh":"羽球拍",
  "cat":"play",
  "st":[
   ["Frame","拍框","A light metal tube is bent into an oval frame.","輕輕的金屬管，被彎成橢圓形的拍框。","🔧","Bend","彎管子","🔩 🔧|shake"],
   ["Paint","烤漆","The frame is painted red and baked until shiny.","拍框漆成紅色，再烤到亮亮的。","🖌️","Paint","烤漆","🎨 🔥|glow"],
   ["String","穿線","A machine pulls thin strings across the frame, up and down, left and right.","機器把細線穿過拍框，上下、左右一條一條拉過去。","🧵","String","穿線","🧵 🏸|slide"],
   ["Grip","握柄","A soft grip tape is wrapped around the handle.","握柄纏上軟軟的握把布，手握起來才舒服。","🧻","Wrap","纏握把","🏸 🧻|spin"],
   ["Test","測試","The strings are pulled tight and checked. Ready to hit the shuttlecock!","把線拉緊再檢查一遍，可以去打羽毛球了！","✅","Check","檢查","🏸 ✅|bounce"]
  ]
 },
 {
  "id":"helmet",
  "e":"S:helmet",
  "en":"Helmet",
  "zh":"安全帽",
  "cat":"play",
  "st":[
   ["Shell","硬殼","Plastic is melted and pressed into a hard round shell.","塑膠融化後，壓成硬硬的圓殼。","🧴","Press","壓殼","🧴 🔧|squish"],
   ["Foam","泡棉","Soft foam is shaped to fit inside and protect the head.","軟軟的泡棉放在裡面，保護頭不會痛。","🧽","Fit","放泡棉","🧽 🪖|squish"],
   ["Pads","軟墊","Rubber pads make it fit snugly.","橡膠軟墊讓安全帽戴起來剛剛好、不會晃。","⚫","Add","裝軟墊","⚫ 🪖|slide"],
   ["Strap","帶子","Straps and a buckle are added. Click!","裝上帶子和扣環，喀一聲扣好。","🔧","Click","扣起來","🪖 🔧|shake"],
   ["Test","測試","A heavy weight is dropped on it to make sure it is safe.","把重重的東西丟在上面，確定它夠安全。","✅","Drop","撞擊測試","🪖 ✅|drop"]
  ]
 },
 {
  "id":"socks",
  "e":"S:socks",
  "en":"Socks",
  "zh":"襪子",
  "cat":"clothes",
  "st":[
   ["Cotton","棉花","Cotton from the farm is cleaned and spun into thread.","農場的棉花洗乾淨，紡成一條一條的線。","🌿","Spin","紡線","🌿 🧵|spin"],
   ["Dye","染色","The thread is dyed bright colors.","線被染成鮮豔的顏色。","🎨","Dye","染色","🧵 🎨|bubble"],
   ["Knit","編織","A knitting machine makes a tube with stripes.","編織機把線織成有條紋的長筒。","🧶","Knit","編織","🧶 ⚙️|slide"],
   ["Toe","縫合","The toe end is sewn closed.","腳尖的地方縫起來。","🪡","Sew","縫腳尖","🧦 🪡|shake"],
   ["Pair","配對","The socks are matched into pairs and tied together.","襪子兩隻配成一雙，綁在一起。","🧦","Pair","配成雙","🧦 🧦|bounce"]
  ]
 },
 {
  "id":"cap",
  "e":"S:cap",
  "en":"Cap",
  "zh":"帽子",
  "cat":"clothes",
  "st":[
   ["Cloth","布料","Cotton thread is woven into strong cloth.","棉線織成堅固的布。","🧵","Weave","織布","🧵 🧶|slide"],
   ["Cut","裁剪","A cutter cuts the cloth into pieces.","裁刀把布剪成一片一片。","✂️","Cut","裁剪","🧵 ✂️|drop"],
   ["Sew","縫紉","A sewing machine sews the pieces into a round dome.","縫紉機把布片縫成圓圓的帽頂。","🪡","Sew","縫起來","🧢 🪡|shake"],
   ["Brim","帽簷","A stiff brim is sewn on the front to block the sun.","前面縫上硬硬的帽簷，可以擋太陽。","🧢","Add","縫帽簷","🧢 ☀️|slide"],
   ["Logo","圖案","A machine sews a little star on the front.","機器在前面縫上一顆小星星。","⭐","Stitch","縫星星","🧢 ⭐|glow"]
  ]
 },
 {
  "id":"towel",
  "e":"S:towel",
  "en":"Towel",
  "zh":"毛巾",
  "cat":"clothes",
  "st":[
   ["Spin","紡紗","Cotton is spun into thick, soft yarn.","棉花紡成粗粗軟軟的紗。","🌿","Spin","紡紗","🌿 🧶|spin"],
   ["Weave","織布","A loom weaves the yarn into fluffy loops.","織布機把紗織成毛茸茸的小圈圈。","🧶","Weave","織布","🧶 ⚙️|slide"],
   ["Wash","洗淨","The cloth is washed and dried until it is clean and soft.","把布洗乾淨、烘乾，變得又乾淨又軟。","🫧","Wash","洗一洗","🫧 🧺|bubble"],
   ["Cut","裁切","It is cut into towel-size pieces.","裁成一條一條毛巾的大小。","✂️","Cut","裁切","🧻 ✂️|drop"],
   ["Hem","縫邊","The edges are sewn so they do not come apart.","把邊縫起來，毛巾才不會鬆開。","🪡","Sew","縫邊","🪡 🧻|shake"]
  ]
 },
 {
  "id":"sweater",
  "e":"S:sweater",
  "en":"Sweater",
  "zh":"毛衣",
  "cat":"clothes",
  "st":[
   ["Spin","紡紗","Cotton is spun into thick, warm yarn.","棉花紡成粗粗暖暖的紗。","🌿","Spin","紡紗","🌿 🧶|spin"],
   ["Dye","染色","The yarn is dyed a warm orange.","紗被染成暖暖的橘色。","🎨","Dye","染色","🧶 🎨|bubble"],
   ["Knit","編織","A knitting machine makes the front, the back and two sleeves.","編織機織出前片、後片，還有兩隻袖子。","🧶","Knit","編織","🧶 ⚙️|slide"],
   ["Sew","縫合","Workers sew the pieces together into a sweater.","工人把這幾片縫在一起，變成毛衣。","🪡","Sew","縫起來","🪡 🧥|shake"],
   ["Fold","摺好","The sweater is pressed with steam and folded neatly. So warm!","毛衣用蒸氣燙平、摺整齊。好暖和！","🧺","Fold","摺好","🧥 ✅|bounce"]
  ]
 },
 {
  "id":"backpack",
  "e":"S:backpack",
  "en":"Backpack",
  "zh":"書包",
  "cat":"clothes",
  "st":[
   ["Cloth","布料","Strong cloth is woven from cotton thread.","用棉線織出堅固的布。","🧵","Weave","織布","🧵 🧶|slide"],
   ["Cut","裁剪","The cloth is cut into a front, a back, pockets and straps.","把布剪成前片、後片、口袋和背帶。","✂️","Cut","裁剪","🧵 ✂️|drop"],
   ["Sew","縫紉","A sewing machine joins all the pieces.","縫紉機把所有的布片縫在一起。","🪡","Sew","縫起來","🎒 🪡|shake"],
   ["Zipper","拉鍊","Plastic zippers and buckles are added.","裝上塑膠拉鍊和扣環。","🧴","Add","裝拉鍊","🎒 🧴|slide"],
   ["Check","檢查","Workers pull on every strap to see if it is strong.","工人用力拉每一條背帶，看看夠不夠牢。","✅","Pull","拉拉看","🎒 ✅|shake"]
  ]
 },
 {
  "id":"skateboard",
  "e":"S:skateboard",
  "en":"Skateboard",
  "zh":"滑板",
  "cat":"go",
  "st":[
   ["Wood","木板","Thin sheets of wood are glued in layers.","一層一層薄木片，用膠黏在一起。","🪵","Glue","黏木片","🪵 🧴|squish"],
   ["Press","壓製","A press bends the layers into a curved board.","壓製機把木板壓出彎彎的形狀。","🔧","Press","壓彎","🪵 🔧|squish"],
   ["Print","圖案","A cool picture is printed on the bottom.","在板子底下印上酷酷的圖案。","🖨️","Print","印圖案","🛹 🎨|glow"],
   ["Wheels","輪子","Rubber wheels and metal axles are bolted on.","把橡膠輪子和金屬的輪軸鎖上去。","🛞","Bolt","裝輪子","🛹 🔧|spin"],
   ["Test","測試","A tester rides it to check that it rolls smoothly.","測試員騎上去，看看滾起來順不順。","✅","Ride","騎看看","🛹 ✅|slide"]
  ]
 },
 {
  "id":"scooter",
  "e":"S:scooter",
  "en":"Scooter",
  "zh":"滑板車",
  "cat":"go",
  "st":[
   ["Steel","鋼管","Steel tubes are cut and bent into shape.","鋼管被切開、彎成需要的形狀。","🔩","Bend","彎鋼管","🔩 🔧|shake"],
   ["Weld","焊接","Workers weld the tubes into a stem and a deck.","工人把鋼管焊起來，做成把手桿和踏板。","🔥","Weld","焊接","🔩 🔥|glow"],
   ["Paint","烤漆","The frame is painted purple and baked.","車架漆成紫色，再烤乾。","🖌️","Paint","烤漆","🎨 🔥|glow"],
   ["Wheels","輪子","Rubber wheels and plastic handle grips are added.","裝上橡膠輪子和塑膠握把。","🛞","Add","裝輪子","🛴 🔧|spin"],
   ["Test","測試","The handle folds down so it is easy to carry. Then it is tested.","把手桿可以折起來，方便帶著走。最後測試一下。","✅","Test","測試","🛴 ✅|bounce"]
  ]
 },
 {
  "id":"sailboat",
  "e":"S:sailboat",
  "en":"Sailboat",
  "zh":"帆船",
  "cat":"go",
  "st":[
   ["Wood","木頭","Wood is cut into long curved pieces.","木頭被鋸成長長彎彎的木條。","🪚","Saw","鋸木頭","🪵 🪚|shake"],
   ["Hull","船身","The pieces are joined into a boat-shaped hull.","木條接在一起，做成船的形狀。","🔧","Build","做船身","🪵 🔧|squish"],
   ["Sail","帆","Cotton cloth is sewn into big triangle sails.","棉布被縫成大大的三角形帆。","🪡","Sew","縫帆","🧵 🪡|shake"],
   ["Mast","桅杆","A tall mast goes in, and the sails go up.","立起高高的桅杆，把帆升上去。","⛵","Raise","升帆","⛵ 🔧|slide"],
   ["Float","試航","The boat floats on the water. The wind fills the sails!","船浮在水上，風把帆吹得鼓鼓的！","✅","Sail","出航","⛵ 💨|slide"]
  ]
 }
];
const MK_CAT = [
 ["farm", "🌱", "Farm", "農場"],
 ["food", "🍞", "Eat", "吃"],
 ["drink", "🧋", "Drink", "喝"],
 ["clothes", "👕", "Wear", "穿"],
 ["home", "🏠", "Live", "住"],
 ["go", "🚲", "Go", "行"],
 ["play", "🖍️", "Play", "玩"],
 ["school", "✏️", "School", "文具"],
 ["appliance", "🔌", "Appliances", "電器"],
 ["tech", "📱", "3C and AI", "3C 與 AI"]
];
