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
 },
 {
  "id":"chair",
  "e":"S:chair",
  "en":"Chair",
  "zh":"椅子",
  "pl":"chairs",
  "cat":"home",
  "st":[
   ["Logs","原木","Big logs come from trees that people planted.","大大的原木，來自人們種的樹。","🪵","Bring","搬原木","🪵|bounce"],
   ["Saw","鋸子","A saw cuts the logs into legs and flat boards.","鋸子把原木鋸成椅腳和平平的木板。","🪚","Saw","鋸木頭","🪚|bounce"],
   ["Sand","磨光","Rough wood is rubbed with sandpaper until it is smooth.","粗粗的木頭用砂紙磨，磨到滑滑的。","🧽","Rub","磨一磨","🧽|bounce"],
   ["Join","組裝","Glue and pegs hold the legs, seat and back together.","用膠和木釘，把椅腳、座墊和椅背接起來。","🔧","Join","接起來","🔧|bounce"],
   ["Sit test","試坐","A tester sits on it. It does not wobble!","測試員坐坐看，一點都不會搖！","✅","Sit","坐坐看","✅|bounce"]
  ]
 },
 {
  "id":"desk",
  "e":"S:desk",
  "en":"Desk",
  "zh":"書桌",
  "pl":"desks",
  "cat":"home",
  "st":[
   ["Boards","木板","Wood is cut into one big board and small boards.","木頭切成一片大木板，和幾片小木板。","🪚","Cut","切木板","🪚|bounce"],
   ["Legs","桌腳","Steel tubes are bent and welded to make strong legs.","鋼管彎好、焊起來，變成堅固的桌腳。","🔥","Weld","焊桌腳","🔥|bounce"],
   ["Drawers","抽屜","Workers build a box with three drawers.","工人做一個櫃子，裡面有三個抽屜。","🗄️","Slide","裝抽屜","🗄️|bounce"],
   ["Put together","組合","The big top is screwed onto the legs and drawers.","把大桌面用螺絲鎖在桌腳和抽屜上。","🔧","Screw","鎖螺絲","🔧|bounce"],
   ["Ready","完成","Now there is a place to read, draw and do homework.","現在有地方看書、畫畫、寫功課了。","📚","Try","用用看","📚|bounce"]
  ]
 },
 {
  "id":"bookshelf",
  "e":"S:bookshelf",
  "en":"Bookshelf",
  "zh":"書櫃",
  "pl":"bookshelves",
  "cat":"home",
  "st":[
   ["Measure","量尺寸","A worker measures the wood and marks it with a pencil.","工人先量木頭，用鉛筆做記號。","📏","Measure","量一量","📏|bounce"],
   ["Cut","裁切","The saw makes two tall sides and four shelves.","鋸出兩片高高的側板，和四片層板。","🪚","Cut","鋸開","🪚|bounce"],
   ["Shelves","層板","The shelves slide into slots in the sides.","把層板推進側板的溝槽裡。","👐","Slide in","推進去","👐|bounce"],
   ["Paint","上漆","Clear paint keeps the wood clean and shiny.","塗上透明漆，木頭就會乾淨又亮亮的。","🖌️","Paint","刷漆","🖌️|bounce"],
   ["Books","放書","It is tall and strong, and full of books!","又高又穩，可以放滿書！","📚","Fill","放書","📚|bounce"]
  ]
 },
 {
  "id":"bed",
  "e":"S:bed",
  "en":"Bed",
  "zh":"床",
  "pl":"beds",
  "cat":"home",
  "st":[
   ["Frame","床架","Workers cut wood and build a strong frame.","工人鋸木頭，做出堅固的床架。","🪵","Build","做床架","🪵|bounce"],
   ["Slats","床板","Flat boards go across to hold the mattress.","一片一片的木板橫著放，用來撐住床墊。","👐","Lay","鋪床板","👐|bounce"],
   ["Mattress","床墊","Soft cotton is stuffed inside a big cloth cover.","軟軟的棉花塞進大大的布套裡。","☁️","Stuff","塞棉花","☁️|bounce"],
   ["Quilt","棉被","A machine sews stars on a thick, warm quilt.","機器在厚厚暖暖的棉被上縫星星。","🪡","Sew","縫棉被","🪡|bounce"],
   ["Good night","晚安","The bed is ready. Sweet dreams!","床做好了，祝你有個好夢！","🌙","Sleep","睡覺","🌙|bounce"]
  ]
 },
 {
  "id":"sofa",
  "e":"S:sofa",
  "en":"Sofa",
  "zh":"沙發",
  "pl":"sofas",
  "cat":"home",
  "st":[
   ["Skeleton","骨架","Every sofa has a wooden frame inside, like bones.","每張沙發裡面都有木頭架子，就像骨頭一樣。","🪵","Build","做骨架","🪵|bounce"],
   ["Bands","彈力帶","Rubber bands go across, so the seat feels bouncy.","裝上橡膠彈力帶，坐起來就會彈彈的。","⚫","Stretch","拉緊","⚫|bounce"],
   ["Cushions","坐墊","Soft cotton fills the cushions.","坐墊裡塞滿軟軟的棉花。","☁️","Fill","塞坐墊","☁️|bounce"],
   ["Cover","布套","Pink cloth is sewn into a cover that fits just right.","粉紅色的布縫成剛剛好的布套。","🪡","Sew","縫布套","🪡|bounce"],
   ["Sit down","坐下","Pull the cover on, add feet, and sit down. So soft!","套上布套、裝上腳，坐下來。好軟喔！","🛋️","Sit","坐下","🛋️|bounce"]
  ]
 },
 {
  "id":"windowpane",
  "e":"S:windowpane",
  "en":"Window",
  "zh":"窗戶",
  "pl":"windows",
  "cat":"home",
  "st":[
   ["Sand","沙子","Glass is made from clean, white sand.","玻璃是用乾淨的白沙做的。","🟨","Pour","倒沙子","🟨|bounce"],
   ["Melt","融化","A very hot fire melts the sand into glowing glass.","很熱很熱的火，把沙子融成會發亮的玻璃。","🔥","Heat","加熱","🔥|bounce"],
   ["Flat glass","平板玻璃","The glass floats on hot metal, so it becomes flat.","玻璃漂在熱熱的金屬上，就會變得平平的。","🫧","Float","攤平","🫧|bounce"],
   ["Frame","窗框","A metal frame holds the glass, with a handle to open it.","金屬窗框把玻璃固定住，再裝上可以打開的把手。","🔧","Fit","裝窗框","🔧|bounce"],
   ["Clear view","看出去","Now we can see the sun and stay warm inside.","現在看得到太陽，屋子裡也暖暖的。","☀️","Look","看窗外","☀️|bounce"]
  ]
 },
 {
  "id":"floortile",
  "e":"S:floortile",
  "en":"Tile",
  "zh":"磁磚",
  "pl":"tiles",
  "cat":"home",
  "st":[
   ["Clay","黏土","Clay and sand are mixed with a little water.","黏土和沙子，加一點水拌在一起。","💧","Mix","攪拌","💧|bounce"],
   ["Press","壓平","A strong press makes flat, square tiles.","很有力的壓床，壓出方方平平的磁磚。","🔧","Press","壓下去","🔧|bounce"],
   ["Paint","畫花紋","A machine paints a pretty pattern on each tile.","機器在每片磁磚上畫漂亮的花紋。","🎨","Print","印花紋","🎨|bounce"],
   ["Bake","燒製","A hot kiln bakes the tiles hard and shiny.","很熱的窯把磁磚燒得又硬又亮。","🔥","Bake","燒一燒","🔥|bounce"],
   ["Wall","貼牆壁","Tiles are easy to wash. Great for a bathroom wall!","磁磚很好清洗，貼在浴室牆上最棒了！","🧽","Stick on","貼上去","🧽|bounce"]
  ]
 },
 {
  "id":"guitar",
  "e":"S:guitar",
  "en":"Guitar",
  "zh":"吉他",
  "pl":"guitars",
  "cat":"music",
  "st":[
   ["Thin wood","薄木板","Special wood is cut very thin, so it can sing.","特別的木頭切得很薄，才會發出好聽的聲音。","🪚","Slice","切薄片","🪚|bounce"],
   ["Bend","彎木板","The sides are made wet and hot, then bent into curves.","側板弄濕、加熱，再彎成彎彎的形狀。","🔥","Bend","彎一彎","🔥|bounce"],
   ["Hollow body","空心琴身","Glue the top and back on. The hollow body makes the sound loud.","黏上面板和背板。空空的琴身會讓聲音變大。","🧴","Glue","黏起來","🧴|bounce"],
   ["Neck","琴頸","A long neck is added, with thin metal lines called frets.","裝上長長的琴頸，上面有一條一條的金屬線，叫做琴格。","🔧","Fix","裝琴頸","🔧|bounce"],
   ["Strings","琴弦","Six strings go on. Pluck them and play a song!","裝上六條弦，撥一撥，彈首歌吧！","🎵","Play","彈彈看","🎵|bounce"]
  ]
 },
 {
  "id":"piano",
  "e":"S:piano",
  "en":"Piano",
  "zh":"鋼琴",
  "pl":"pianos",
  "cat":"music",
  "st":[
   ["Iron frame","鐵架","Inside a piano is a heavy metal frame that looks like a harp.","鋼琴裡面有一個很重的金屬架，長得像豎琴。","🔩","Place","放鐵架","🔩|bounce"],
   ["Strings","琴弦","More than two hundred steel strings are pulled very tight.","兩百多條鋼弦，每一條都拉得很緊。","🧵","Pull","拉緊","🧵|bounce"],
   ["Hammers","琴槌","Little soft hammers will hit the strings.","小小軟軟的琴槌，會去敲琴弦。","🔨","Tap","敲一下","🔨|bounce"],
   ["Keys","琴鍵","There are 88 keys: 52 white and 36 black.","一共有 88 個琴鍵：52 個白鍵、36 個黑鍵。","🎹","Press","按琴鍵","🎹|bounce"],
   ["Tune","調音","A tuner listens and turns the pins. Now it sounds beautiful.","調音師仔細聽，轉一轉弦軸，聲音就變好聽了。","👂","Listen","聽聲音","👂|bounce"]
  ]
 },
 {
  "id":"drum",
  "e":"S:drum",
  "en":"Drum",
  "zh":"鼓",
  "pl":"drums",
  "cat":"music",
  "st":[
   ["Shell","鼓身","Thin wood is rolled into a round shell.","薄薄的木板捲成圓圓的鼓身。","🪵","Roll","捲起來","🪵|bounce"],
   ["Color","上色","The shell is painted bright red.","把鼓身漆成鮮紅色。","🖌️","Paint","漆紅色","🖌️|bounce"],
   ["Drumhead","鼓皮","A strong plastic sheet is stretched over the top.","把堅固的塑膠鼓皮，緊緊繃在上面。","👐","Stretch","繃鼓皮","👐|bounce"],
   ["Hoops","鼓圈","Metal hoops and cords hold it tight.","用金屬圈和繩子把它拉緊。","🔧","Tighten","轉緊","🔧|bounce"],
   ["Boom","咚咚咚","Hit it with two sticks. Boom, boom, boom!","拿兩根鼓棒敲一敲，咚！咚！咚！","🥁","Hit","打鼓","🥁|bounce"]
  ]
 },
 {
  "id":"violin",
  "e":"S:violin",
  "en":"Violin",
  "zh":"小提琴",
  "pl":"violins",
  "cat":"music",
  "st":[
   ["Carve","雕刻","A maker carves the wood by hand into a curved shape.","製琴師用手把木頭刻成彎彎的形狀。","🪚","Carve","刻木頭","🪚|bounce"],
   ["Holes","音孔","Two holes shaped like the letter F let the sound out.","兩個像字母 F 的洞，讓聲音跑出來。","🔎","Cut","挖音孔","🔎|bounce"],
   ["Varnish","上漆","Many thin layers of varnish make it shine.","塗上一層又一層薄薄的漆，讓它亮起來。","🖌️","Brush","刷漆","🖌️|bounce"],
   ["Strings","琴弦","A black neck and four strings go on.","裝上黑色的指板和四條琴弦。","🧵","String","裝琴弦","🧵|bounce"],
   ["Bow","琴弓","Slide the bow across the strings to make music.","用琴弓在弦上拉一拉，就有音樂了。","🎻","Play","拉琴","🎻|bounce"]
  ]
 },
 {
  "id":"recorder",
  "e":"S:recorder",
  "en":"Recorder",
  "zh":"直笛",
  "pl":"recorders",
  "cat":"music",
  "st":[
   ["Pellets","塑膠粒","Little plastic pellets are poured into a machine.","把小小的塑膠粒倒進機器裡。","🧴","Pour","倒進去","🧴|bounce"],
   ["Mold","模具","Hot plastic fills a mold shaped like a long tube.","熱熱的塑膠灌進長管子形狀的模具。","🔥","Fill","灌模具","🔥|bounce"],
   ["Three parts","三個部分","The recorder has three parts: head, body and foot.","直笛有三個部分：笛頭、笛身、笛尾。","👐","Join","接起來","👐|bounce"],
   ["Holes","笛孔","A drill makes finger holes in just the right places.","鑽頭在剛剛好的位置鑽出笛孔。","🔧","Drill","鑽洞","🔧|bounce"],
   ["Play","吹奏","Cover the holes, blow softly and play a tune.","按住笛孔，輕輕吹，就能吹出曲子。","🎵","Blow","吹吹看","🎵|bounce"]
  ]
 },
 {
  "id":"xylophone",
  "e":"S:xylophone",
  "en":"Xylophone",
  "zh":"木琴",
  "pl":"xylophones",
  "cat":"music",
  "st":[
   ["Bars","琴鍵","Hard wood is cut into bars, from long to short.","硬硬的木頭切成一片一片，從長到短。","🪚","Cut","切琴鍵","🪚|bounce"],
   ["Tune","調音","Long bars sound low. Short bars sound high.","長的琴鍵聲音低，短的琴鍵聲音高。","👂","Listen","聽聲音","👂|bounce"],
   ["Colors","上色","Each bar is painted a different color.","每一片都漆上不同的顏色。","🎨","Paint","塗顏色","🎨|bounce"],
   ["Frame","琴架","Bars sit on a frame with soft rubber, so they can ring.","琴鍵放在有軟橡膠的架子上，聲音才會響。","🔧","Set","放上去","🔧|bounce"],
   ["Ding","叮咚","Tap with two mallets. Ding, dong, ding!","拿兩支小槌敲一敲，叮、咚、叮！","🎶","Tap","敲敲看","🎶|bounce"]
  ]
 },
 {
  "id":"birthdaycake",
  "e":"S:birthdaycake",
  "en":"Cake",
  "zh":"蛋糕",
  "pl":"cakes",
  "cat":"food",
  "st":[
   ["Batter","麵糊","Mix flour, eggs, milk and sugar into a smooth batter.","把麵粉、蛋、牛奶和糖，拌成滑滑的麵糊。","🥣","Mix","攪拌","🥣|bounce"],
   ["Bake","烘烤","In the hot oven, the cake rises up tall and fluffy.","在熱熱的烤箱裡，蛋糕長得又高又蓬。","🔥","Bake","烤一烤","🔥|bounce"],
   ["Layers","夾層","Cut the cake in half and add strawberries in the middle.","把蛋糕切成兩層，中間夾草莓。","🍓","Fill","夾草莓","🍓|bounce"],
   ["Cream","鮮奶油","Spread soft white cream all over the cake.","把軟軟白白的鮮奶油塗滿整個蛋糕。","🍦","Spread","塗奶油","🍦|bounce"],
   ["Decorate","裝飾","Put berries and a candle on top. Time for a party!","放上草莓和蠟燭，可以開派對了！","🎂","Decorate","裝飾","🎂|bounce"]
  ]
 },
 {
  "id":"choccookie",
  "e":"S:choccookie",
  "en":"Cookie",
  "zh":"餅乾",
  "pl":"cookies",
  "cat":"food",
  "st":[
   ["Dough","麵團","Flour, egg and sugar turn into sweet dough.","麵粉、蛋和糖，變成甜甜的麵團。","🥣","Mix","揉麵團","🥣|bounce"],
   ["Chips","巧克力豆","Drop in lots of chocolate chips.","放進好多巧克力豆。","🍫","Drop","放巧克力","🍫|bounce"],
   ["Shape","壓形狀","Press the dough into little round circles.","把麵團壓成一個個小圓形。","⚪","Press","壓圓形","⚪|bounce"],
   ["Bake","烘烤","Bake until the edges are brown. It smells so good!","烤到邊邊變成咖啡色，好香喔！","🔥","Bake","烤一烤","🔥|bounce"],
   ["Pack","裝罐","Cool the cookies and put them in a jar.","餅乾放涼，裝進罐子裡。","🫙","Pack","裝起來","🫙|bounce"]
  ]
 },
 {
  "id":"glazedonut",
  "e":"S:glazedonut",
  "en":"Donut",
  "zh":"甜甜圈",
  "pl":"donuts",
  "cat":"food",
  "st":[
   ["Dough","麵團","Yeast makes the dough grow soft and puffy.","酵母讓麵團長得又軟又蓬。","🫧","Wait","等它長大","🫧|bounce"],
   ["Cut rings","切圈圈","A round cutter makes rings with a hole in the middle.","圓形的切模，切出中間有洞的圈圈。","⭕","Cut","切圈圈","⭕|bounce"],
   ["Fry","油炸","They float in hot oil and turn golden brown.","甜甜圈浮在熱油上，變成金黃色。","🔥","Fry","炸一炸","🔥|bounce"],
   ["Glaze","淋糖霜","Dip the top in pink strawberry icing.","把上面沾滿粉紅色的草莓糖霜。","🍓","Dip","沾糖霜","🍓|bounce"],
   ["Sprinkles","彩色糖粒","Shake on colorful sprinkles. Yum!","撒上彩色的糖粒，好好吃！","🌈","Shake","撒糖粒","🌈|bounce"]
  ]
 },
 {
  "id":"eggtart",
  "e":"S:eggtart",
  "en":"Egg tart",
  "zh":"蛋塔",
  "pl":"egg tarts",
  "cat":"food",
  "st":[
   ["Pastry","酥皮","Fold butter into the dough again and again for thin layers.","把奶油包進麵團，一次又一次摺，摺出一層層酥皮。","🧈","Fold","摺一摺","🧈|bounce"],
   ["Cups","塔皮","Press the pastry into little metal cups.","把酥皮壓進小小的金屬模裡。","👐","Press","壓進去","👐|bounce"],
   ["Custard","蛋液","Mix eggs, milk and sugar, then pour it in.","蛋、牛奶和糖拌勻，倒進塔皮裡。","🥚","Pour","倒蛋液","🥚|bounce"],
   ["Bake","烘烤","Bake them hot. Little brown spots mean they are done.","用高溫烤，出現咖啡色小點就好了。","🔥","Bake","烤一烤","🔥|bounce"],
   ["Warm","熱熱吃","Eat them warm. The crust is crispy and the middle is soft.","趁熱吃，外皮酥脆，中間軟嫩。","😋","Eat","吃一口","😋|bounce"]
  ]
 },
 {
  "id":"pineapplecake",
  "e":"S:pineapplecake",
  "en":"Pineapple cake",
  "zh":"鳳梨酥",
  "pl":"pineapple cakes",
  "cat":"food",
  "st":[
   ["Pineapple","鳳梨","Taiwan grows sweet and sour pineapples.","台灣種的鳳梨酸酸甜甜。","🍍","Pick","採鳳梨","🍍|bounce"],
   ["Jam","鳳梨餡","Cook the pineapple slowly until it is thick and sticky.","鳳梨慢慢煮，煮到又濃又黏。","🍯","Cook","慢慢煮","🍯|bounce"],
   ["Wrap","包餡","Wrap buttery dough around a ball of jam.","用奶油麵皮把鳳梨餡包起來。","👐","Wrap","包起來","👐|bounce"],
   ["Square","壓方形","Press it into a square mold and bake both sides.","放進方形模子壓好，兩面都要烤。","🔲","Press","壓成方塊","🔲|bounce"],
   ["Gift box","禮盒","Cut one open. Golden jam! It is a famous gift from Taiwan.","切開來看，金黃色的餡！這是台灣有名的伴手禮。","🎁","Pack","裝禮盒","🎁|bounce"]
  ]
 },
 {
  "id":"applejuice2",
  "e":"S:applejuice2",
  "en":"Apple juice",
  "zh":"蘋果汁",
  "pl":"bottles of apple juice",
  "cat":"drink",
  "st":[
   ["Wash","清洗","Red apples roll into a bath of clean water.","紅紅的蘋果滾進乾淨的水裡洗澡。","💧","Wash","洗蘋果","💧|bounce"],
   ["Crush","壓碎","A machine cuts the apples into tiny pieces.","機器把蘋果切成碎碎的。","⚙️","Crush","切碎","⚙️|bounce"],
   ["Squeeze","榨汁","Press hard, and sweet juice comes out.","用力一壓，甜甜的果汁就流出來。","🔧","Press","壓一壓","🔧|bounce"],
   ["Heat","殺菌","Heat the juice quickly to kill germs.","把果汁快速加熱，殺死細菌。","🌡️","Heat","加熱","🌡️|bounce"],
   ["Bottle","裝瓶","Fill the bottles and put on green caps. Cheers!","裝進瓶子、蓋上綠色瓶蓋。乾杯！","🧃","Fill","裝瓶子","🧃|bounce"]
  ]
 },
 {
  "id":"strawberrymilk",
  "e":"S:strawberrymilk",
  "en":"Strawberry milk",
  "zh":"草莓牛奶",
  "pl":"cups of strawberry milk",
  "cat":"drink",
  "st":[
   ["Berries","草莓","Pick fresh red strawberries from the farm.","從農場採下新鮮的紅草莓。","🍓","Pick","採草莓","🍓|bounce"],
   ["Mash","壓成泥","Mash the berries with sugar to make a red sauce.","草莓加糖壓成紅紅的果泥。","🥄","Mash","壓一壓","🥄|bounce"],
   ["Milk","倒牛奶","Pour in cold, fresh milk.","倒進冰冰的新鮮牛奶。","🥛","Pour","倒牛奶","🥛|bounce"],
   ["Shake","搖一搖","Shake it until everything turns pink.","搖一搖，全部變成粉紅色。","🌀","Shake","搖一搖","🌀|bounce"],
   ["Drink","喝喝看","Put on a lid and a straw. So cool and sweet!","蓋上杯蓋、插上吸管，又冰又甜！","🥤","Sip","喝一口","🥤|bounce"]
  ]
 },
 {
  "id":"spacerocket",
  "e":"S:spacerocket",
  "en":"Rocket",
  "zh":"火箭",
  "pl":"rockets",
  "cat":"space",
  "st":[
   ["Tanks","燃料槽","Workers roll big metal sheets into tall fuel tanks.","工人把大金屬板捲成高高的燃料槽。","🔩","Roll","捲金屬","🔩|bounce"],
   ["Engine","引擎","The engine burns fuel very fast to push the rocket up.","引擎很快地燃燒燃料，把火箭往上推。","🔥","Fire","點火試試","🔥|bounce"],
   ["Computer","電腦","A computer inside keeps the rocket flying straight.","裡面的電腦讓火箭飛得直直的。","🧠","Plug in","裝電腦","🧠|bounce"],
   ["Stack","組合","Cranes stack the parts: engine, body, fins and nose.","起重機把引擎、箭身、尾翼和鼻錐一節一節疊起來。","🏗️","Lift","吊起來","🏗️|bounce"],
   ["Lift off","發射","Three, two, one, lift off! Up to the stars!","三、二、一，發射！飛向星星！","🚀","Launch","發射","🚀|bounce"]
  ]
 },
 {
  "id":"satellite2",
  "e":"S:satellite2",
  "en":"Satellite",
  "zh":"衛星",
  "pl":"satellites",
  "cat":"space",
  "st":[
   ["Clean room","無塵室","Workers wear white suits, because dust can break a satellite.","工人穿著白色衣服，因為灰塵會弄壞衛星。","🥼","Suit up","穿上衣服","🥼|bounce"],
   ["Gold wrap","金色外衣","Shiny gold sheets keep it from getting too hot or too cold.","亮亮的金色隔熱膜，讓它不會太熱或太冷。","✨","Wrap","包起來","✨|bounce"],
   ["Solar wings","太陽能翅膀","Blue wings turn sunlight into electricity.","藍色的翅膀把陽光變成電。","☀️","Open","打開翅膀","☀️|bounce"],
   ["Dish","天線","The dish sends pictures and messages back to Earth.","圓盤天線把照片和訊息傳回地球。","📡","Point","對準地球","📡|bounce"],
   ["Orbit","繞地球","It flies around the Earth and helps with maps and weather.","它繞著地球飛，幫忙做地圖、看天氣。","🌍","Orbit","繞一圈","🌍|bounce"]
  ]
 },
 {
  "id":"solarpanel",
  "e":"S:solarpanel",
  "en":"Solar panel",
  "zh":"太陽能板",
  "pl":"solar panels",
  "cat":"space",
  "st":[
   ["Silicon","矽","Silicon comes from sand. It is melted into a shiny block.","矽是從沙子來的，融化後變成亮亮的矽塊。","💎","Melt","融化","💎|bounce"],
   ["Slices","切薄片","A wire cuts the block into very thin slices.","用細線把矽塊切成很薄很薄的薄片。","🔪","Slice","切薄片","🔪|bounce"],
   ["Blue cells","藍色電池片","The slices turn blue so they can catch more light.","薄片變成藍色，可以抓住更多光。","🔵","Coat","變藍色","🔵|bounce"],
   ["Glass cover","玻璃蓋","Many cells sit under strong glass in a metal frame.","很多片電池片放在堅固的玻璃下，再加上金屬框。","🪟","Cover","蓋上玻璃","🪟|bounce"],
   ["Sun power","太陽發電","When the sun shines, the light turns on. No smoke at all!","太陽一照，燈就亮了，完全沒有煙！","☀️","Shine","曬太陽","☀️|bounce"]
  ]
 },
 {
  "id":"windturbine",
  "e":"S:windturbine",
  "en":"Wind turbine",
  "zh":"風力發電機",
  "pl":"wind turbines",
  "cat":"space",
  "st":[
   ["Tower","塔架","Steel tubes are joined to make a very tall tower.","鋼管一節一節接起來，變成很高的塔。","🔩","Weld","焊塔架","🔩|bounce"],
   ["Blades","葉片","Three long blades are light but strong.","三片長長的葉片，又輕又堅固。","🪶","Make","做葉片","🪶|bounce"],
   ["Generator","發電機","Inside, copper wire and magnets make electricity.","裡面的銅線和磁鐵會產生電。","🧲","Spin","轉一轉","🧲|bounce"],
   ["Build","安裝","A big crane lifts the blades to the top.","大吊車把葉片吊到最上面。","🏗️","Lift","吊上去","🏗️|bounce"],
   ["Wind","風來了","The wind turns the blades and makes clean power by the sea.","海邊的風轉動葉片，做出乾淨的電。","🌬️","Blow","吹風","🌬️|bounce"]
  ]
 },
 {
  "id":"spacesuit",
  "e":"S:spacesuit",
  "en":"Spacesuit",
  "zh":"太空衣",
  "pl":"spacesuits",
  "cat":"space",
  "st":[
   ["Layers","很多層","A spacesuit has many layers of cloth to keep you safe.","太空衣有好多層布，保護你的安全。","🧵","Stack","疊起來","🧵|bounce"],
   ["Sew","縫製","Workers sew it slowly by hand and machine. No holes allowed!","工人用手和機器慢慢縫，一個洞都不能有！","🪡","Sew","縫起來","🪡|bounce"],
   ["Helmet","頭盔","The gold window on the helmet blocks strong sunlight.","頭盔上的金色面罩，可以擋住很強的陽光。","🪖","Fit","裝頭盔","🪖|bounce"],
   ["Backpack","背包","The backpack gives air to breathe and cool water.","背包會供應呼吸的空氣，還有涼涼的水。","💨","Attach","裝背包","💨|bounce"],
   ["Space walk","太空漫步","Now an astronaut can float outside in space.","現在太空人可以飄在外太空了。","👩‍🚀","Float","飄起來","👩‍🚀|bounce"]
  ]
 },
 {
  "id":"marsrover",
  "e":"S:marsrover",
  "en":"Rover",
  "zh":"探測車",
  "pl":"rovers",
  "cat":"space",
  "st":[
   ["Wheels","輪子","Six metal wheels can climb over rocks.","六個金屬輪子，可以爬過石頭。","🛞","Roll","裝輪子","🛞|bounce"],
   ["Brain","電腦","A computer helps it drive, because Mars is too far for a remote.","火星太遠，沒辦法遙控，所以要靠電腦自己開。","🧠","Install","裝電腦","🧠|bounce"],
   ["Eyes","眼睛","Two cameras on top work like eyes.","上面兩台相機，就像眼睛一樣。","📷","Look","裝相機","📷|bounce"],
   ["Arm","機械手臂","A robot arm can pick up stones and look at them.","機械手臂可以撿起石頭，仔細看一看。","🦾","Grab","抓石頭","🦾|bounce"],
   ["On Mars","在火星上","Beep, beep! It drives on red Mars and sends photos home.","嗶嗶！它開在紅色的火星上，把照片傳回家。","🔴","Drive","開出去","🔴|bounce"]
  ]
 },
 {
  "id":"bigbattery",
  "e":"S:bigbattery",
  "en":"Battery",
  "zh":"蓄電池",
  "pl":"batteries",
  "cat":"space",
  "st":[
   ["Metal foil","金屬箔","Metals are rolled as thin as paper.","把金屬壓得跟紙一樣薄。","🔩","Roll","壓薄","🔩|bounce"],
   ["Layers","捲起來","Two metals and a thin sheet are rolled up like sushi.","兩種金屬和一層薄膜，像壽司一樣捲起來。","🍣","Roll up","捲一捲","🍣|bounce"],
   ["Case","外殼","Put the rolls into a strong green case.","把電池捲放進堅固的綠色外殼。","📦","Insert","放進去","📦|bounce"],
   ["Charge","充電","Fill it with electricity and check it.","把電充滿，再檢查一次。","🔌","Charge","充電","🔌|bounce"],
   ["Save power","存電","It saves sun and wind power, so we have light at night.","把太陽和風的電存起來，晚上就有燈。","💡","Light up","開燈","💡|bounce"]
  ]
 },
 {
  "id":"berryjam",
  "e":"S:berryjam",
  "en":"Strawberry jam",
  "zh":"草莓果醬",
  "pl":"jars of jam",
  "cat":"food",
  "st":[
   ["Pick","採草莓","Pick ripe strawberries and pull off the green tops.","採下成熟的草莓，把綠色的蒂頭拔掉。","🍓","Pick","採草莓","🍓|bounce"],
   ["Cook","熬煮","Cook the berries with sugar. Stir, stir, stir!","草莓加糖一起煮，攪呀攪，不要停！","🥄","Stir","攪一攪","🥄|bounce"],
   ["Jars","玻璃罐","Glass jars are washed with very hot water.","玻璃罐用很燙的水洗乾淨。","💧","Wash","洗罐子","💧|bounce"],
   ["Fill","裝罐","A machine fills each jar with hot jam.","機器把熱熱的果醬裝進每個罐子。","🫙","Fill","裝果醬","🫙|bounce"],
   ["Seal","封蓋","Close the lid tight. Spread it on bread!","把蓋子蓋緊，可以塗在麵包上囉！","🍞","Spread","塗麵包","🍞|bounce"]
  ]
 },
 {
  "id":"popcornbox",
  "e":"S:popcornbox",
  "en":"Popcorn",
  "zh":"爆米花",
  "pl":"boxes of popcorn",
  "cat":"food",
  "st":[
   ["Corn","玉米粒","Popcorn starts as small, dry, hard corn seeds.","爆米花一開始是又小又乾又硬的玉米粒。","🌽","Dry","曬乾","🌽|bounce"],
   ["Heat","加熱","Heat the seeds. The water inside turns to steam.","加熱玉米粒，裡面的水會變成蒸氣。","🔥","Heat","加熱","🔥|bounce"],
   ["Pop","爆開","Pop! Pop! Pop! They burst open, white and fluffy.","啵！啵！啵！爆開來，變得又白又蓬。","💥","Pop","爆開","💥|bounce"],
   ["Flavor","調味","Add a little butter and salt, then shake.","加一點奶油和鹽，再搖一搖。","🧈","Shake","加奶油","🧈|bounce"],
   ["Movie time","看電影","Fill the red box. It is time for a movie!","裝進紅色盒子，一起看電影吧！","🎬","Fill","裝盒子","🎬|bounce"]
  ]
 },
 {
  "id":"potatochips",
  "e":"S:potatochips",
  "en":"Potato chips",
  "zh":"洋芋片",
  "pl":"bags of chips",
  "cat":"food",
  "st":[
   ["Wash","清洗","Dig up potatoes and wash off all the dirt.","挖出馬鈴薯，把泥土洗乾淨。","💧","Wash","洗一洗","💧|bounce"],
   ["Peel","削皮","A machine peels off the brown skin.","機器把咖啡色的皮削掉。","🥔","Peel","削皮","🥔|bounce"],
   ["Slice","切薄片","Spinning blades cut very thin slices.","轉動的刀片切出很薄的薄片。","🔪","Slice","切薄片","🔪|bounce"],
   ["Fry","油炸","Fry them until they are golden and crunchy.","炸到金黃酥脆。","🔥","Fry","炸一炸","🔥|bounce"],
   ["Bag","裝袋","Add salt and seal the bag with air to protect the chips.","撒鹽、裝袋，灌進空氣保護洋芋片不會碎。","🛍️","Seal","封起來","🛍️|bounce"]
  ]
 },
 {
  "id":"icecreamcone",
  "e":"S:icecreamcone",
  "en":"Ice cream",
  "zh":"冰淇淋",
  "pl":"ice cream cones",
  "cat":"food",
  "st":[
   ["Mix","混合","Mix milk, cream and sugar together.","把牛奶、鮮奶油和糖混在一起。","🥛","Mix","拌一拌","🥛|bounce"],
   ["Flavors","口味","Add strawberry, vanilla or mint. Which one do you like?","加草莓、香草或薄荷，你喜歡哪一種？","🌈","Choose","選口味","🌈|bounce"],
   ["Freeze","冷凍","A cold machine freezes and stirs it, so it stays soft.","冰冰的機器一邊冷凍一邊攪，才會軟綿綿。","❄️","Freeze","冷凍","❄️|bounce"],
   ["Cone","甜筒","Thin waffles are rolled into cones while they are hot.","薄薄的鬆餅趁熱捲成甜筒。","🧇","Roll","捲甜筒","🧇|bounce"],
   ["Scoop","挖冰","One, two, three scoops! Lick it fast before it melts.","一球、兩球、三球！快舔，不然要融化了。","🍦","Scoop","挖一球","🍦|bounce"]
  ]
 },
 {
  "id":"peanutbutter",
  "e":"S:peanutbutter",
  "en":"Peanut butter",
  "zh":"花生醬",
  "pl":"jars of peanut butter",
  "cat":"food",
  "st":[
   ["Peanuts","花生","Peanuts grow under the ground. Dig them up!","花生長在土裡，把它們挖出來！","⛏️","Dig","挖花生","⛏️|bounce"],
   ["Shell","剝殼","Take off the shells and the thin red skin.","剝掉外殼，還有薄薄的紅色皮。","🥜","Crack","剝殼","🥜|bounce"],
   ["Roast","烘烤","Roast the peanuts until they smell wonderful.","把花生烤到香噴噴。","🔥","Roast","烤一烤","🔥|bounce"],
   ["Grind","磨成醬","Grind them again and again until they turn into a paste.","一直磨、一直磨，就變成滑滑的醬。","⚙️","Grind","磨一磨","⚙️|bounce"],
   ["Jar","裝罐","Put it in jars. Some people are allergic, so always ask first!","裝進罐子裡。有些人會過敏，請人吃之前要先問喔！","🫙","Fill","裝罐子","🫙|bounce"]
  ]
 },
 {
  "id":"waxcandle",
  "e":"S:waxcandle",
  "en":"Candle",
  "zh":"蠟燭",
  "pl":"candles",
  "cat":"home",
  "st":[
   ["Melt wax","融蠟","Hard wax melts into liquid when it gets warm.","硬硬的蠟，加熱以後會融成液體。","🔥","Melt","融化","🔥|bounce"],
   ["Color","加顏色","Add purple color and a nice flower smell.","加進紫色和香香的花香。","💜","Color","加紫色","💜|bounce"],
   ["Wick","燭芯","A cotton string goes in the middle. It is called a wick.","棉線放在正中間，叫做燭芯。","🧵","Hang","掛棉線","🧵|bounce"],
   ["Pour","倒模","Pour the wax into molds and wait until it is hard.","把蠟倒進模子，等它變硬。","⏳","Pour","倒進去","⏳|bounce"],
   ["Light","點亮","A grown-up lights it. What a warm, soft glow!","請大人點火，暖暖的光好漂亮！","🕯️","Glow","亮起來","🕯️|bounce"]
  ]
 },
 {
  "id":"rainumbrella",
  "e":"S:rainumbrella",
  "en":"Umbrella",
  "zh":"雨傘",
  "pl":"umbrellas",
  "cat":"home",
  "st":[
   ["Ribs","傘骨","Thin steel ribs open and close like a spider.","細細的鋼骨會打開、收起來，像蜘蛛一樣。","🕷️","Open","打開傘骨","🕷️|bounce"],
   ["Fabric","傘布","Plastic cloth is cut into triangles. Water cannot get in.","塑膠防水布剪成三角形，水進不來。","✂️","Cut","剪傘布","✂️|bounce"],
   ["Sew","縫合","Sew the triangles together to make a round top.","把三角形縫在一起，變成圓圓的傘面。","🪡","Sew","縫傘面","🪡|bounce"],
   ["Handle","把手","Tie the cloth to the ribs and add a curved handle.","把傘布綁在傘骨上，再裝上彎彎的把手。","🔧","Attach","裝把手","🔧|bounce"],
   ["Rain test","淋雨測試","Spray water on it. Nice and dry under here!","用水噴噴看，傘下面都是乾的！","🌧️","Rain","下雨了","🌧️|bounce"]
  ]
 },
 {
  "id":"ricebowl",
  "e":"S:ricebowl",
  "en":"Bowl",
  "zh":"瓷碗",
  "pl":"bowls",
  "cat":"home",
  "st":[
   ["Soft clay","軟黏土","Push and fold the clay to take out the air.","把黏土壓一壓、摺一摺，擠出空氣。","👐","Push","揉黏土","👐|bounce"],
   ["Wheel","轉盤","The wheel spins. Wet hands shape a bowl.","轉盤一直轉，濕濕的手把黏土拉成碗。","🌀","Spin","轉一轉","🌀|bounce"],
   ["First fire","第一次燒","Dry it, then bake it in a very hot kiln.","先晾乾，再放進很熱的窯裡燒。","🔥","Fire","燒一燒","🔥|bounce"],
   ["Paint","畫圖案","Paint blue flowers and waves on the side.","在碗邊畫上藍色的花和波浪。","🖌️","Paint","畫花","🖌️|bounce"],
   ["Glaze","上釉","Shiny glaze is baked on. Now it can hold hot rice!","塗上亮亮的釉再燒一次，可以裝熱熱的飯了！","🍚","Serve","裝飯","🍚|bounce"]
  ]
 },
 {
  "id":"mytoothbrush",
  "e":"S:mytoothbrush",
  "en":"Toothbrush",
  "zh":"牙刷",
  "pl":"toothbrushes",
  "cat":"home",
  "st":[
   ["Mold","灌模","Melted plastic fills a mold to make the handles.","融化的塑膠灌進模具，變成刷柄。","🧴","Fill","灌模具","🧴|bounce"],
   ["Tiny holes","小洞","A drill makes tiny holes in the head of the brush.","鑽頭在刷頭上鑽出一排小洞。","🔧","Drill","鑽小洞","🔧|bounce"],
   ["Bristles","刷毛","Soft bristles are pushed into the holes.","把軟軟的刷毛塞進洞裡。","👐","Push in","塞刷毛","👐|bounce"],
   ["Trim","修毛","Cut the bristles even and round, so they do not hurt.","把刷毛修得又齊又圓，才不會刺刺的。","✂️","Trim","修一修","✂️|bounce"],
   ["Brush","刷牙","Brush your teeth every morning and every night!","每天早上和晚上，都要刷牙喔！","😁","Brush","刷刷牙","😁|bounce"]
  ]
 },
 {
  "id":"metalscrew",
  "e":"S:metalscrew",
  "en":"Screw",
  "zh":"螺絲",
  "pl":"screws",
  "cat":"home",
  "st":[
   ["Steel wire","鋼線","A long steel wire comes off a big roll.","長長的鋼線從大捲筒拉出來。","🔩","Pull","拉鋼線","🔩|bounce"],
   ["Head","螺絲頭","Bang! A machine hits the end to make a round head.","碰！機器敲一下，尾端變成圓圓的頭。","💥","Hit","敲一下","💥|bounce"],
   ["Thread","螺紋","Rollers press a twisting line around it.","滾輪壓出一圈一圈的螺紋。","🌀","Roll","滾螺紋","🌀|bounce"],
   ["Coat","鍍鋅","A bath of zinc keeps it from rusting.","泡一泡鋅，就不會生鏽。","✨","Dip","泡一泡","✨|bounce"],
   ["Turn","轉緊","Turn it right to make it tight, left to make it loose.","往右轉會變緊，往左轉會變鬆。","🪛","Turn","轉一轉","🪛|bounce"]
  ]
 },
 {
  "id":"buildblocks",
  "e":"S:buildblocks",
  "en":"Building blocks",
  "zh":"積木",
  "pl":"building blocks",
  "cat":"play",
  "st":[
   ["Colors","顏色","Plastic pellets are mixed with bright colors.","塑膠粒加進鮮豔的顏色。","🎨","Mix","加顏色","🎨|bounce"],
   ["Mold","模具","Hot plastic is pushed into a steel mold.","熱熱的塑膠擠進鋼模裡。","🔧","Push","擠進去","🔧|bounce"],
   ["Pop out","掉出來","Cool blocks pop out of the machine.","冷卻好的積木，咚咚咚掉出來。","📦","Drop","掉下來","📦|bounce"],
   ["Click test","扣扣看","Every block must click together just right.","每塊積木都要能剛剛好扣在一起。","🧲","Click","扣起來","🧲|bounce"],
   ["Build","蓋房子","What will you build? A house? A castle?","你要蓋什麼呢？房子？還是城堡？","🏰","Build","蓋城堡","🏰|bounce"]
  ]
 },
 {
  "id":"toyrobot",
  "e":"S:toyrobot",
  "en":"Toy robot",
  "zh":"玩具機器人",
  "pl":"toy robots",
  "cat":"play",
  "st":[
   ["Design","設計","First, draw the robot on paper. What can it do?","先在紙上畫出機器人，它會做什麼呢？","✏️","Draw","畫設計圖","✏️|bounce"],
   ["Shell","外殼","Plastic arms, legs and a body come out of the mold.","塑膠的手、腳和身體從模具做出來。","🧴","Mold","灌模具","🧴|bounce"],
   ["Motor","馬達","A little motor and battery go inside to make it move.","裡面裝進小馬達和電池，它就會動。","🔋","Put in","裝馬達","🔋|bounce"],
   ["Put together","組裝","Screw all the parts together, from feet to head.","從腳到頭，把零件一個個鎖起來。","🔧","Screw","鎖起來","🔧|bounce"],
   ["Walk","走走看","Turn it on. Beep! Hello! It can walk and light up.","打開開關，嗶！哈囉！它會走路，還會發光。","🤖","Turn on","打開","🤖|bounce"]
  ]
 },
 {
  "id":"flykite",
  "e":"S:flykite",
  "en":"Kite",
  "zh":"風箏",
  "pl":"kites",
  "cat":"play",
  "st":[
   ["Sticks","骨架","Two light sticks are tied together like a cross.","兩根輕輕的木棒，綁成十字形。","🪵","Tie","綁起來","🪵|bounce"],
   ["Cut","剪裁","Thin plastic is cut into a diamond shape.","薄薄的塑膠布剪成菱形。","✂️","Cut","剪菱形","✂️|bounce"],
   ["Decorate","畫圖案","Paint bright colors and a smiling face.","塗上鮮豔的顏色，再畫一個笑臉。","🎨","Paint","畫笑臉","🎨|bounce"],
   ["Tail","尾巴","A long tail helps the kite stay steady.","長長的尾巴，讓風箏飛得穩穩的。","🎀","Tie on","綁尾巴","🎀|bounce"],
   ["Fly","放風箏","Run with the wind and let it fly high!","迎著風跑，讓它飛得高高的！","🌬️","Run","跑起來","🌬️|bounce"]
  ]
 },
 {
  "id":"jigsawset",
  "e":"S:jigsawset",
  "en":"Jigsaw puzzle",
  "zh":"拼圖",
  "pl":"jigsaw puzzles",
  "cat":"play",
  "st":[
   ["Picture","圖片","Choose a pretty picture and print it on paper.","選一張漂亮的圖，印在紙上。","🖼️","Print","印圖片","🖼️|bounce"],
   ["Glue","貼上","Glue the picture onto a thin wood board.","把圖片貼在薄木板上。","🧴","Glue","貼起來","🧴|bounce"],
   ["Cut","切割","A sharp cutter cuts it into funny shapes.","銳利的刀模，切出彎彎的形狀。","✂️","Press","切下去","✂️|bounce"],
   ["Mix","打散","Mix up the pieces and put them in a box.","把拼圖片打散，裝進盒子裡。","📦","Shake","打散","📦|bounce"],
   ["Solve","拼好","Find the last piece. You did it!","找到最後一片，拼好了！","🧩","Finish","放最後一片","🧩|bounce"]
  ]
 },
 {
  "id":"woodtrain",
  "e":"S:woodtrain",
  "en":"Toy train",
  "zh":"玩具火車",
  "pl":"toy trains",
  "cat":"play",
  "st":[
   ["Shapes","木塊","Wood is cut into blocks, tubes and circles.","木頭切成方塊、圓柱和圓片。","🪚","Cut","切木塊","🪚|bounce"],
   ["Smooth","磨圓","Every corner is made round, so it is safe for small hands.","每個角都磨得圓圓的，小手摸才安全。","🧽","Sand","磨一磨","🧽|bounce"],
   ["Paint","上色","Safe, bright paint: red, green and yellow.","塗上安全又鮮豔的漆：紅色、綠色、黃色。","🎨","Paint","塗顏色","🎨|bounce"],
   ["Wheels","輪子","Steel pins hold the wheels so they can turn.","用鋼針固定輪子，輪子就能轉。","🔧","Add","裝輪子","🔧|bounce"],
   ["Choo choo","嘟嘟","Choo choo! Push it along the track.","嘟嘟！在軌道上推著跑。","🚂","Push","推火車","🚂|bounce"]
  ]
 },
 {
  "id":"spinyoyo",
  "e":"S:spinyoyo",
  "en":"Yo-yo",
  "zh":"溜溜球",
  "pl":"yo-yos",
  "cat":"play",
  "st":[
   ["Two halves","兩個半邊","Plastic is molded into two round halves.","塑膠做成兩個圓圓的半邊。","🧴","Mold","灌模具","🧴|bounce"],
   ["Axle","中軸","A small pin joins them, with a gap for the string.","用小軸把它們接起來，中間留縫繞線。","🔧","Join","接起來","🔧|bounce"],
   ["Star","星星","Print a gold star on the side.","在側面印上金色的星星。","⭐","Print","印星星","⭐|bounce"],
   ["String","繩子","Tie on a cotton string and wind it up.","綁上棉繩，再一圈一圈繞好。","🧵","Wind","繞線","🧵|bounce"],
   ["Play","玩一玩","Down and up, down and up! Can you do a trick?","下去、上來，下去、上來！你會玩花式嗎？","🪀","Throw","丟下去","🪀|bounce"]
  ]
 },
 {
  "id":"microwaveoven",
  "e":"S:microwaveoven",
  "en":"Microwave",
  "zh":"微波爐",
  "pl":"microwaves",
  "cat":"appliance",
  "st":[
   ["Metal box","金屬箱","Steel sheets are bent into a strong box.","鋼板折成堅固的箱子。","🔩","Bend","折鋼板","🔩|bounce"],
   ["Heater","磁控管","A special part makes waves that heat up food.","特別的零件會發出微波，把食物變熱。","📡","Add","裝磁控管","📡|bounce"],
   ["Turning plate","轉盤","The glass plate turns, so the food gets hot all around.","玻璃盤會轉，食物每一面都會熱。","🌀","Turn","轉一轉","🌀|bounce"],
   ["Buttons","按鈕","A door, a clock and buttons go on the front.","前面裝上門、時鐘和按鈕。","🔘","Press","按一下","🔘|bounce"],
   ["Ding","叮","Ding! Your food is hot. Never put metal inside!","叮！食物熱好了。記得不能放金屬進去喔！","🔔","Ding","叮一聲","🔔|bounce"]
  ]
 },
 {
  "id":"toastermachine",
  "e":"S:toastermachine",
  "en":"Toaster",
  "zh":"烤麵包機",
  "pl":"toasters",
  "cat":"appliance",
  "st":[
   ["Hot wires","電熱線","Thin wires glow red and give off heat.","細細的電熱線會變紅、發熱。","🔥","Heat","變熱","🔥|bounce"],
   ["Spring","彈簧","A spring pushes the bread up when it is ready.","烤好的時候，彈簧會把麵包推上來。","🌀","Push","壓彈簧","🌀|bounce"],
   ["Red cover","紅色外殼","A shiny red cover keeps the heat inside.","亮亮的紅色外殼，把熱留在裡面。","🟥","Cover","裝外殼","🟥|bounce"],
   ["Knob","旋鈕","Turn the knob: light, golden or dark toast.","轉一轉旋鈕，可以選淺色、金黃色或深色。","🎛️","Turn","轉旋鈕","🎛️|bounce"],
   ["Pop","跳起來","Pop! Two slices of warm toast for breakfast.","啵！兩片熱熱的吐司，早餐好了。","🍞","Pop","跳起來","🍞|bounce"]
  ]
 },
 {
  "id":"vacuumcleaner",
  "e":"S:vacuumcleaner",
  "en":"Vacuum cleaner",
  "zh":"吸塵器",
  "pl":"vacuum cleaners",
  "cat":"appliance",
  "st":[
   ["Fan","風扇","A fast fan sucks in air, like drinking with a straw.","很快的風扇把空氣吸進去，就像用吸管喝水。","🌀","Spin","轉風扇","🌀|bounce"],
   ["Motor","馬達","Copper wire goes around the motor again and again.","銅線在馬達上繞一圈又一圈。","🧲","Wind","繞銅線","🧲|bounce"],
   ["Dust cup","集塵盒","A clear cup catches the dust, so you can see it.","透明的盒子接住灰塵，看得一清二楚。","👀","Attach","裝盒子","👀|bounce"],
   ["Hose","軟管","Join the long hose, the head and the wheels.","接上長長的軟管、吸頭和輪子。","🔧","Join","接軟管","🔧|bounce"],
   ["Clean","吸地板","Whoosh! The crumbs are gone. Who wants to help?","咻！餅乾屑不見了。誰要來幫忙？","🧹","Clean","吸一吸","🧹|bounce"]
  ]
 },
 {
  "id":"handhairdryer",
  "e":"S:handhairdryer",
  "en":"Hair dryer",
  "zh":"吹風機",
  "pl":"hair dryers",
  "cat":"appliance",
  "st":[
   ["Fan","小風扇","A small motor turns a fan to push the air.","小馬達轉動風扇，把空氣往前推。","🌀","Spin","轉一轉","🌀|bounce"],
   ["Hot wire","電熱線","Curly wires make the air warm, not too hot.","捲捲的電熱線讓空氣變暖，但不會太燙。","🔥","Warm","變暖","🔥|bounce"],
   ["Shell","外殼","Two pink plastic halves close around the parts.","兩片粉紅色塑膠外殼，把零件包起來。","🧴","Close","合起來","🧴|bounce"],
   ["Switch","開關","Test the switch: off, low and high.","試試開關：關、弱風、強風。","🎚️","Switch","切換","🎚️|bounce"],
   ["Dry hair","吹頭髮","Wet hair is dry in minutes. Keep it away from water!","濕濕的頭髮很快就乾了。要離水遠一點喔！","💨","Blow","吹一吹","💨|bounce"]
  ]
 },
 {
  "id":"airconditioner",
  "e":"S:airconditioner",
  "en":"Air conditioner",
  "zh":"冷氣機",
  "pl":"air conditioners",
  "cat":"appliance",
  "st":[
   ["Copper pipes","銅管","Copper pipes are bent like a long snake.","銅管彎成像一條長長的蛇。","🟠","Bend","彎銅管","🟠|bounce"],
   ["Fins","散熱片","Many thin metal fins help move the heat.","很多薄薄的金屬片，幫忙把熱帶走。","📏","Slide on","套上去","📏|bounce"],
   ["Two parts","兩台機器","One part stays inside. The other part goes outside.","一台放在屋子裡，另一台放在外面。","🏠","Connect","接起來","🏠|bounce"],
   ["Check gas","檢查","Workers check for leaks and test the cold air.","工人檢查有沒有漏氣，再試試冷風。","🔎","Check","檢查","🔎|bounce"],
   ["Cool","好涼","Ahh, so cool! Close the windows to save power.","啊，好涼！記得關窗戶，省電喔。","❄️","Cool","吹涼風","❄️|bounce"]
  ]
 },
 {
  "id":"smartwatch",
  "e":"S:smartwatch",
  "en":"Smartwatch",
  "zh":"智慧手錶",
  "pl":"smartwatches",
  "cat":"tech",
  "st":[
   ["Tiny board","小電路板","All the parts must fit on a board as small as a coin.","所有零件都要放在像硬幣一樣小的板子上。","🔬","Place","放零件","🔬|bounce"],
   ["Sensor","感測器","A green light on the back feels your heartbeat.","背面的綠光可以感覺你的心跳。","💚","Beat","量心跳","💚|bounce"],
   ["Screen","螢幕","A small touch screen covers the front.","前面蓋上小小的觸控螢幕。","👆","Cover","裝螢幕","👆|bounce"],
   ["Strap","錶帶","Soft rubber straps are made to fit your wrist.","軟軟的橡膠錶帶，剛好貼合手腕。","⌚","Attach","裝錶帶","⌚|bounce"],
   ["Go","動起來","It counts your steps and tells you to stand up and move!","它會數你走幾步，還會提醒你站起來動一動！","🏃","Move","動一動","🏃|bounce"]
  ]
 },
 {
  "id":"tabletpad",
  "e":"S:tabletpad",
  "en":"Tablet",
  "zh":"平板電腦",
  "pl":"tablets",
  "cat":"tech",
  "st":[
   ["Glass","玻璃","A big sheet of strong glass is cut and polished.","一大片堅固的玻璃，切好、磨亮。","🪟","Polish","磨亮","🪟|bounce"],
   ["Touch layer","觸控層","A thin, clear layer feels where your finger is.","薄薄透明的一層，可以感覺手指在哪裡。","👆","Touch","摸一摸","👆|bounce"],
   ["Battery","電池","A flat battery takes up most of the space inside.","裡面大部分的空間，都是扁扁的電池。","🔋","Put in","裝電池","🔋|bounce"],
   ["Close","組合","Glue the screen onto the metal back.","把螢幕黏在金屬背蓋上。","🧴","Close","黏起來","🧴|bounce"],
   ["Learn","學習","Read, draw and learn. Rest your eyes every 30 minutes!","可以看書、畫畫、學習。每 30 分鐘要讓眼睛休息喔！","👀","Learn","學習","👀|bounce"]
  ]
 },
 {
  "id":"gameconsole",
  "e":"S:gameconsole",
  "en":"Game console",
  "zh":"掌上遊戲機",
  "pl":"game consoles",
  "cat":"tech",
  "st":[
   ["Idea","想點子","Designers draw the shape so it feels good in your hands.","設計師先畫外形，握起來要舒服。","✏️","Draw","畫設計圖","✏️|bounce"],
   ["Chip","晶片","A fast chip draws the pictures and plays the music.","很快的晶片負責畫畫面、放音樂。","🧠","Place","裝晶片","🧠|bounce"],
   ["Buttons","按鈕","Rubber pads under the buttons make them bouncy.","按鈕下面有橡膠墊，按起來彈彈的。","🔴","Press","按按看","🔴|bounce"],
   ["Put together","組裝","The screen, battery and buttons go into a green case.","把螢幕、電池和按鈕裝進綠色外殼。","🔧","Screw","組裝","🔧|bounce"],
   ["Play","玩遊戲","Play for a little while, then go outside and run!","玩一下下就好，然後去外面跑一跑！","🎮","Play","玩一下","🎮|bounce"]
  ]
 },
 {
  "id":"digicamera",
  "e":"S:digicamera",
  "en":"Camera",
  "zh":"數位相機",
  "pl":"cameras",
  "cat":"tech",
  "st":[
   ["Lens","鏡頭","Glass is polished into round lenses, smooth as water.","玻璃磨成圓圓的鏡片，像水一樣滑。","🔍","Polish","磨鏡片","🔍|bounce"],
   ["Sensor","感光元件","Light hits a small chip that works like an eye.","光線照到小小的感光晶片，它就像眼睛一樣。","👁️","Shine","照光","👁️|bounce"],
   ["Body","機身","The strong body keeps out light and dust.","堅固的機身，擋住光線和灰塵。","📦","Build","裝機身","📦|bounce"],
   ["Click in","裝鏡頭","Turn the lens until it clicks.","把鏡頭轉一轉，喀一聲就裝好了。","🔄","Twist","轉緊","🔄|bounce"],
   ["Smile","笑一個","Three, two, one, smile! What a great photo!","三、二、一，笑一個！拍得真好看！","📸","Snap","拍照","📸|bounce"]
  ]
 },
 {
  "id":"dronecam",
  "e":"S:dronecam",
  "en":"Drone",
  "zh":"空拍機",
  "pl":"drones",
  "cat":"tech",
  "st":[
   ["Light frame","輕機身","Everything must be very light, or it cannot fly.","每樣東西都要很輕，不然飛不起來。","🪶","Weigh","秤一秤","🪶|bounce"],
   ["Motors","馬達","Four small motors go on the four arms.","四個小馬達，裝在四支手臂上。","🔧","Screw on","裝馬達","🔧|bounce"],
   ["Propellers","螺旋槳","Two turn left and two turn right to stay steady.","兩個往左轉、兩個往右轉，才會穩。","🌀","Spin","轉起來","🌀|bounce"],
   ["Camera","相機","A camera hangs below and stays level.","下面掛一台相機，會自己保持平平的。","📷","Hang","裝相機","📷|bounce"],
   ["Fly","飛起來","Up it goes! Fly it in an open field with a grown-up.","飛上去囉！要跟大人一起，在空曠的地方飛。","🛸","Fly","飛起來","🛸|bounce"]
  ]
 },
 {
  "id":"ballpen",
  "e":"S:ballpen",
  "en":"Pen",
  "zh":"原子筆",
  "pl":"pens",
  "cat":"school",
  "st":[
   ["Tiny ball","小鋼珠","A tiny steel ball sits at the tip and rolls the ink.","筆尖有一顆小鋼珠，會把墨水滾出來。","⚪","Roll","滾一滾","⚪|bounce"],
   ["Ink","墨水","A thin tube is filled with blue ink.","細細的管子裡，裝進藍色墨水。","💧","Fill","灌墨水","💧|bounce"],
   ["Barrel","筆管","Clear plastic makes the body of the pen.","用透明塑膠做成筆身。","🧴","Mold","做筆管","🧴|bounce"],
   ["Spring","彈簧","A small spring makes the tip pop in and out. Click!","小彈簧讓筆尖跑出來、縮回去。喀！","🌀","Click","按一下","🌀|bounce"],
   ["Write","寫寫看","Write your name to test it.","寫自己的名字試試看。","✍️","Write","寫名字","✍️|bounce"]
  ]
 },
 {
  "id":"gluestick2",
  "e":"S:gluestick2",
  "en":"Glue stick",
  "zh":"口紅膠",
  "pl":"glue sticks",
  "cat":"school",
  "st":[
   ["Cook glue","煮膠","Mix safe glue with a little soap and water.","把安全的膠和一點點肥皂、水混在一起。","🥄","Mix","拌一拌","🥄|bounce"],
   ["Tubes","管子","Yellow tubes stand in a long row.","黃色的管子排成長長一排。","🟡","Line up","排好","🟡|bounce"],
   ["Pour","倒進去","Pour in the warm glue and let it get hard.","倒進溫溫的膠，等它變硬。","⏳","Pour","倒膠","⏳|bounce"],
   ["Twist","轉一轉","Twist the bottom and the glue goes up.","轉一轉底部，膠就會升上來。","🔄","Twist","轉上來","🔄|bounce"],
   ["Stick","貼一貼","Rub it on paper and stick your picture. No mess!","塗在紙上，把圖貼好。不會黏黏髒髒！","🖼️","Stick","貼起來","🖼️|bounce"]
  ]
 },
 {
  "id":"colormarker",
  "e":"S:colormarker",
  "en":"Marker",
  "zh":"彩色筆",
  "pl":"markers",
  "cat":"school",
  "st":[
   ["Soft core","吸水棉芯","A soft cotton core can hold a lot of ink.","軟軟的棉芯，可以吸很多墨水。","☁️","Roll","捲棉芯","☁️|bounce"],
   ["Ink bath","吸墨水","The core drinks up the color like a sponge.","棉芯像海綿一樣，把顏色喝進去。","💧","Soak","泡一泡","💧|bounce"],
   ["Tip","筆頭","A felt tip is pushed into the end.","把毛氈筆頭塞進前端。","🖊️","Push in","裝筆頭","🖊️|bounce"],
   ["Caps","筆蓋","Put caps on, or the ink will dry out.","要蓋上筆蓋，不然墨水會乾掉。","🔴","Cap","蓋筆蓋","🔴|bounce"],
   ["Color","畫畫","Draw a rainbow with your new markers!","用新的彩色筆，畫一道彩虹！","🌈","Draw","畫彩虹","🌈|bounce"]
  ]
 },
 {
  "id":"deskstapler",
  "e":"S:deskstapler",
  "en":"Stapler",
  "zh":"釘書機",
  "pl":"staplers",
  "cat":"school",
  "st":[
   ["Stamp","沖壓","A heavy press shapes the steel parts.","很重的機器，壓出鋼的零件。","🔩","Stamp","壓一壓","🔩|bounce"],
   ["Staples","釘書針","Thin wire is bent into tiny bridges called staples.","細鐵線折成小小的ㄇ字形，叫做釘書針。","📎","Bend","折鐵線","📎|bounce"],
   ["Spring","彈簧","A spring pushes the staples to the front.","彈簧會把釘書針往前推。","🌀","Slide","裝彈簧","🌀|bounce"],
   ["Cover","外殼","A green plastic cover makes it easy to push.","綠色的塑膠外殼，按起來很輕鬆。","🟢","Cover","裝外殼","🟢|bounce"],
   ["Click","喀嚓","Click! The papers stay together. Watch your fingers!","喀嚓！紙釘在一起了。小心手指喔！","📄","Click","釘起來","📄|bounce"]
  ]
 },
 {
  "id":"picturebook",
  "e":"S:picturebook",
  "en":"Picture book",
  "zh":"繪本",
  "pl":"picture books",
  "cat":"school",
  "st":[
   ["Story","寫故事","An author writes a story. An artist draws the pictures.","作者寫故事，插畫家畫圖。","✍️","Write","寫故事","✍️|bounce"],
   ["Print","印刷","Big rollers print four colors: blue, pink, yellow and black.","大滾筒印上四種顏色：藍、粉紅、黃、黑。","🖨️","Print","印一印","🖨️|bounce"],
   ["Fold","摺頁","Big sheets are folded and put in order.","大張的紙摺好，照順序排整齊。","📄","Fold","摺一摺","📄|bounce"],
   ["Cover","封面","Glue the pages into a hard purple cover.","把書頁黏進硬硬的紫色封面。","📕","Glue","黏封面","📕|bounce"],
   ["Read","說故事","Once upon a time... Open it and read together!","很久很久以前……打開來，一起讀吧！","📖","Read","讀故事","📖|bounce"]
  ]
 },
 {
  "id":"tennisball",
  "e":"S:tennisball",
  "en":"Tennis ball",
  "zh":"網球",
  "pl":"tennis balls",
  "cat":"play",
  "st":[
   ["Half balls","半球","Hot rubber is pressed into half balls.","熱熱的橡膠壓成半顆球。","⚫","Press","壓半球","⚫|bounce"],
   ["Join","黏起來","Two halves are glued with air inside, so it bounces.","兩個半球黏在一起，裡面有空氣才會彈。","🧴","Join","合起來","🧴|bounce"],
   ["Fuzzy cloth","毛氈布","Two pieces of fuzzy yellow cloth wrap around it.","兩片毛茸茸的黃布，把球包起來。","🟡","Wrap","包起來","🟡|bounce"],
   ["White line","白線","Glue fills the gap. That is the white curvy line!","膠把縫填滿，就是那條彎彎的白線！","〰️","Fill","填白線","〰️|bounce"],
   ["Bounce","彈一彈","Drop it. It must bounce as high as your tummy.","讓它掉下來，要彈到肚子那麼高才合格。","🎾","Drop","丟下去","🎾|bounce"]
  ]
 },
 {
  "id":"tabletennisbat",
  "e":"S:tabletennisbat",
  "en":"Table tennis paddle",
  "zh":"桌球拍",
  "pl":"table tennis paddles",
  "cat":"play",
  "st":[
   ["Wood layers","木片","Five thin layers of wood are glued together.","五層薄薄的木片黏在一起。","🪵","Glue","黏木片","🪵|bounce"],
   ["Cut","切形狀","Cut a round shape with a handle.","切出圓圓的、有把手的形狀。","🪚","Cut","切出來","🪚|bounce"],
   ["Rubber","膠皮","Red rubber goes on one side and black on the other.","一面貼紅色膠皮，另一面貼黑色。","🔴","Stick","貼膠皮","🔴|bounce"],
   ["Grip","握柄","Wrap the handle so it does not slip.","把握柄包好，手才不會滑。","🧻","Wrap","包握柄","🧻|bounce"],
   ["Ping pong","乒乓","Ping, pong, ping, pong! Can you hit it back?","乒、乓、乒、乓！你接得到嗎？","🏓","Hit","打回去","🏓|bounce"]
  ]
 },
 {
  "id":"divegoggles",
  "e":"S:divegoggles",
  "en":"Swim goggles",
  "zh":"泳鏡",
  "pl":"swim goggles",
  "cat":"play",
  "st":[
   ["Lenses","鏡片","Clear, strong plastic makes two lenses.","透明又堅固的塑膠，做成兩片鏡片。","🧴","Mold","做鏡片","🧴|bounce"],
   ["No fog","防霧","A special coat keeps the lenses clear, not cloudy.","特別的塗層，讓鏡片不會霧霧的。","🌫️","Spray","噴一噴","🌫️|bounce"],
   ["Soft edge","軟墊圈","Soft rubber around the edge keeps water out.","邊邊軟軟的橡膠，把水擋在外面。","💧","Fit","裝軟墊","💧|bounce"],
   ["Strap","頭帶","A stretchy strap fits big and small heads.","有彈性的頭帶，大頭小頭都能戴。","🔵","Pull","拉一拉","🔵|bounce"],
   ["Dive","跳水","Splash! Now you can see fish under the water.","撲通！現在在水裡也看得到魚了。","🏊","Swim","游泳","🏊|bounce"]
  ]
 },
 {
  "id":"swimmingring",
  "e":"S:swimmingring",
  "en":"Swim ring",
  "zh":"游泳圈",
  "pl":"swim rings",
  "cat":"play",
  "st":[
   ["Plastic sheet","塑膠布","Soft plastic is rolled into a thin, strong sheet.","軟塑膠滾成又薄又堅固的布。","🧴","Roll","滾平","🧴|bounce"],
   ["Print","印條紋","Pink stripes are printed on the white plastic.","在白色塑膠上印粉紅色條紋。","🎀","Print","印條紋","🎀|bounce"],
   ["Seal","熱封","Heat joins two circles so no air can get out.","用熱把兩個圓圈黏緊，空氣才不會跑掉。","🔥","Seal","黏緊","🔥|bounce"],
   ["Blow up","充氣","Open the valve and blow. It gets bigger and bigger!","打開氣嘴吹氣，越來越大！","💨","Blow","吹氣","💨|bounce"],
   ["Float","浮起來","It helps you float. A grown-up must always watch!","它能幫你浮起來，但一定要有大人看著喔！","🏖️","Float","浮起來","🏖️|bounce"]
  ]
 },
 {
  "id":"inlineskates",
  "e":"S:inlineskates",
  "en":"Inline skates",
  "zh":"直排輪",
  "pl":"pairs of inline skates",
  "cat":"play",
  "st":[
   ["Boot","鞋身","A hard plastic boot keeps your ankle safe.","硬硬的塑膠鞋身，保護你的腳踝。","🥾","Mold","做鞋身","🥾|bounce"],
   ["Soft inside","內靴","Soft padding goes inside so your foot feels good.","裡面放軟墊，腳才舒服。","☁️","Pad","放軟墊","☁️|bounce"],
   ["Wheels","輪子","Four wheels stand in one straight line.","四個輪子排成一直線，所以叫直排輪。","🟡","Line up","排輪子","🟡|bounce"],
   ["Buckles","扣帶","Add the wheels, two buckles and a brake.","裝上輪子、兩個扣帶和煞車。","🔧","Add","裝起來","🔧|bounce"],
   ["Roll","溜一溜","Put on a helmet and pads. Ready, steady, roll!","戴好安全帽和護具，預備，開始溜！","🛼","Roll","溜起來","🛼|bounce"]
  ]
 },
 {
  "id":"knitscarf",
  "e":"S:knitscarf",
  "en":"Scarf",
  "zh":"圍巾",
  "pl":"scarves",
  "cat":"clothes",
  "st":[
   ["Yarn","毛線","Cotton is spun into long, soft yarn.","棉花紡成又長又軟的線。","☁️","Spin","紡線","☁️|bounce"],
   ["Dye","染色","Red dye makes the yarn bright and warm.","紅色染料讓毛線又亮又暖。","🎨","Dye","染紅色","🎨|bounce"],
   ["Knit","編織","Two needles go in and out, row after row.","兩根棒針進進出出，織完一排又一排。","🧶","Knit","打毛線","🧶|bounce"],
   ["Tassels","流蘇","Little tassels hang at both ends.","兩端綁上小小的流蘇。","✂️","Tie","綁流蘇","✂️|bounce"],
   ["Warm","好暖和","Wrap it around your neck. Hello, winter!","圍在脖子上，冬天來吧！","⛄","Wrap","圍起來","⛄|bounce"]
  ]
 },
 {
  "id":"knitgloves",
  "e":"S:knitgloves",
  "en":"Gloves",
  "zh":"手套",
  "pl":"pairs of gloves",
  "cat":"clothes",
  "st":[
   ["Yarn","毛線","Soft yarn is dyed blue and yellow.","軟軟的毛線染成藍色和黃色。","🎨","Dye","染色","🎨|bounce"],
   ["Hand shape","手的形狀","The machine knits a shape with five fingers.","機器織出有五根手指的形狀。","🖐️","Knit","織手套","🖐️|bounce"],
   ["Fingers","指尖","Close each fingertip so no cold air gets in.","把每個指尖縫起來，冷風才進不去。","🪡","Close","縫指尖","🪡|bounce"],
   ["Cuff","袖口","A tight yellow cuff keeps your wrist warm.","緊緊的黃色袖口，讓手腕也暖暖的。","🟡","Add","縫袖口","🟡|bounce"],
   ["Snow day","下雪天","Ten warm fingers! Let us make a snowball.","十根手指都暖暖的！來做雪球吧。","❄️","Wear","戴手套","❄️|bounce"]
  ]
 },
 {
  "id":"prettydress",
  "e":"S:prettydress",
  "en":"Dress",
  "zh":"洋裝",
  "pl":"dresses",
  "cat":"clothes",
  "st":[
   ["Draw","畫設計圖","A designer draws the dress and picks the colors.","設計師畫出洋裝，再選顏色。","✏️","Draw","畫一畫","✏️|bounce"],
   ["Print cloth","印花布","Little flowers are printed on yellow cloth.","在黃色布上印小花。","🌼","Print","印小花","🌼|bounce"],
   ["Cut","剪裁","Cut the top, the skirt and the belt from paper patterns.","照著紙型，剪出上衣、裙子和腰帶。","✂️","Cut","剪布","✂️|bounce"],
   ["Sew","縫紉","Sew the pieces together with tiny, neat stitches.","用小小整齊的針腳，把布片縫起來。","🪡","Sew","縫起來","🪡|bounce"],
   ["Twirl","轉圈圈","Put it on and twirl! The skirt opens like a flower.","穿上它轉一圈！裙子像花一樣打開。","💃","Twirl","轉圈圈","💃|bounce"]
  ]
 },
 {
  "id":"kidraincoat",
  "e":"S:kidraincoat",
  "en":"Raincoat",
  "zh":"雨衣",
  "pl":"raincoats",
  "cat":"clothes",
  "st":[
   ["Waterproof","防水布","Cloth gets a thin plastic coat. Water rolls right off!","布上面有薄薄的塑膠膜，水會滾下來！","💧","Coat","加塑膠膜","💧|bounce"],
   ["Cut","剪裁","Cut out the body, two sleeves and a hood.","剪出身體、兩隻袖子和帽子。","✂️","Cut","剪開","✂️|bounce"],
   ["Seal","熱壓","Hot tape covers the holes from the needle.","用熱熱的膠帶，把針孔都蓋住。","🔥","Press","壓膠帶","🔥|bounce"],
   ["Buttons","釦子","Add blue snaps and a pocket.","裝上藍色釦子和口袋。","🔵","Snap","扣釦子","🔵|bounce"],
   ["Puddle","踩水坑","Rain, rain, come and play! Jump in a puddle!","雨呀雨呀，一起來玩！跳進水坑裡！","🌧️","Jump","跳一跳","🌧️|bounce"]
  ]
 },
 {
  "id":"patchblanket",
  "e":"S:patchblanket",
  "en":"Blanket",
  "zh":"毯子",
  "pl":"blankets",
  "cat":"clothes",
  "st":[
   ["Weave","織布","A loom weaves cotton into soft cloth.","織布機把棉線織成軟軟的布。","🧵","Weave","織布","🧵|bounce"],
   ["Squares","方塊布","Cut squares in many colors.","剪出很多顏色的方塊布。","🟪","Cut","剪方塊","🟪|bounce"],
   ["Puzzle","拼起來","Put the squares together like a puzzle.","像拼圖一樣，把方塊拼在一起。","🧩","Place","拼一拼","🧩|bounce"],
   ["Fluffy","鋪棉","Sew fluffy cotton between two layers.","在兩層布中間，縫進蓬蓬的棉花。","☁️","Sew","縫棉花","☁️|bounce"],
   ["Cuddle","抱抱","Wrap up in it and listen to a story.","裹在毯子裡，聽一個故事。","🧸","Cuddle","裹起來","🧸|bounce"]
  ]
 },
 {
  "id":"motorbike",
  "e":"S:motorbike",
  "en":"Motorcycle",
  "zh":"機車",
  "pl":"motorcycles",
  "cat":"go",
  "st":[
   ["Engine","引擎","A small engine makes the power to go fast.","小小的引擎產生力量，讓車子跑得快。","⚙️","Start","發動","⚙️|bounce"],
   ["Frame","車架","Robots weld steel tubes into a frame.","機器人把鋼管焊成車架。","🔥","Weld","焊車架","🔥|bounce"],
   ["Wheels","輪子","Two fat rubber tires grip the road.","兩個胖胖的橡膠輪胎，緊緊抓住地面。","🛞","Roll","裝輪子","🛞|bounce"],
   ["Body","車殼","Red covers, a seat and a light go on.","裝上紅色車殼、座墊和車燈。","🔴","Add","裝車殼","🔴|bounce"],
   ["Ride safe","騎車","Grown-ups drive it. Everyone wears a helmet!","大人才能騎，每個人都要戴安全帽！","🏍️","Ride","出發","🏍️|bounce"]
  ]
 },
 {
  "id":"citybus",
  "e":"S:citybus",
  "en":"Bus",
  "zh":"公車",
  "pl":"buses",
  "cat":"go",
  "st":[
   ["Big frame","大骨架","A bus starts as a big metal cage.","公車一開始是一個大大的金屬框架。","🔩","Weld","焊框架","🔩|bounce"],
   ["Panels","車身","Robot arms put on the walls and the roof.","機械手臂裝上車身和車頂。","🦾","Attach","裝車身","🦾|bounce"],
   ["Windows","車窗","Big glass windows, so everyone can look outside.","大大的玻璃窗，大家都能看外面。","🪟","Fit","裝窗戶","🪟|bounce"],
   ["Seats","座位","Put in seats, bars to hold and a stop bell.","裝上座位、扶手和下車鈴。","💺","Bolt","裝座位","💺|bounce"],
   ["Next stop","下一站","Beep the card and say thank you to the driver!","刷卡上車，記得跟司機說謝謝！","🚌","Ride","上車","🚌|bounce"]
  ]
 },
 {
  "id":"fireengine",
  "e":"S:fireengine",
  "en":"Fire truck",
  "zh":"消防車",
  "pl":"fire trucks",
  "cat":"go",
  "st":[
   ["Strong truck","堅固底盤","It starts with a strong truck, because water is heavy.","水很重，所以要先有堅固的底盤。","🔩","Build","做底盤","🔩|bounce"],
   ["Water tank","水箱","A big tank carries water to the fire.","大大的水箱，把水載到火場。","💧","Fill","裝水","💧|bounce"],
   ["Red paint","紅色烤漆","Bright red paint, so everyone can see it coming.","漆成鮮豔的紅色，大家遠遠就看得到。","🔴","Paint","漆紅色","🔴|bounce"],
   ["Ladder","雲梯","The ladder goes up and up to high windows.","雲梯一直往上升，升到很高的窗戶。","🪜","Raise","升雲梯","🪜|bounce"],
   ["To the rescue","出動","Woo-woo! Let it pass, it is going to help someone.","喔咿喔咿！快讓路，它要去救人了。","🚒","Go","出動","🚒|bounce"]
  ]
 },
 {
  "id":"railtrain",
  "e":"S:railtrain",
  "en":"Train",
  "zh":"火車",
  "pl":"trains",
  "cat":"go",
  "st":[
   ["Long body","車身","Long metal sheets are joined to make a smooth body.","長長的金屬板接起來，做成滑順的車身。","🔩","Weld","焊車身","🔩|bounce"],
   ["Nose","車頭","A long, smooth nose cuts through the wind.","長長滑滑的車頭，可以切開風。","💨","Test wind","吹風測試","💨|bounce"],
   ["Electric power","電力","It takes power from a wire above the track.","它從軌道上面的電線取得電力。","⚡","Connect","接電","⚡|bounce"],
   ["Seats","座位","Rows of seats, tables and big windows go in.","裝上一排排座位、小桌子和大窗戶。","💺","Place","裝座位","💺|bounce"],
   ["All aboard","出發","All aboard! It goes from Taipei to the south in no time.","上車囉！從台北到南部，一下子就到了。","🚄","Go","開車","🚄|bounce"]
  ]
 },
 {
  "id":"helicopter2",
  "e":"S:helicopter2",
  "en":"Helicopter",
  "zh":"直升機",
  "pl":"helicopters",
  "cat":"go",
  "st":[
   ["Light body","輕機身","The body is made of light metal and strong plastic.","機身用輕輕的金屬和堅固的塑膠做成。","🪶","Build","做機身","🪶|bounce"],
   ["Tail","尾翼","A small tail rotor stops it from spinning around.","小小的尾旋翼，讓機身不會一直打轉。","🌀","Spin","裝尾翼","🌀|bounce"],
   ["Cockpit","駕駛艙","The pilot needs a big window and many screens.","飛行員需要大窗戶和很多螢幕。","👩‍✈️","Fit","裝螢幕","👩‍✈️|bounce"],
   ["Rotor","旋翼","Long blades on top push the air down to lift it up.","上面長長的旋翼把空氣往下推，就能飛起來。","🚁","Lift","裝旋翼","🚁|bounce"],
   ["Hover","停在空中","It can stop in the air and help people in the mountains.","它可以停在空中，到山上去救人。","⛰️","Fly","起飛","⛰️|bounce"]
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
 ["music", "🎵", "Music", "樂器"],
 ["appliance", "🔌", "Appliances", "電器"],
 ["tech", "📱", "3C and AI", "3C 與 AI"],
 ["space", "🚀", "Space and energy", "太空綠能"]
];
