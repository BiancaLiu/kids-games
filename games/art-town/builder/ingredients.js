/* 【builder/ingredients.js】物品建造所：廚房食材是怎麼來的（KC.mk，會接到 MK 後面） */
KC.mk = [
 {
  "id":"eggplant",
  "e":"🍆",
  "en":"Eggplant",
  "zh":"茄子",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Eggplants grow from tiny seeds. Farmers plant them in warm soil.","茄子是從小小的種子長出來的。農夫把種子種在溫暖的土裡。","🌱","Plant","種下去","🌱|grow"],
   ["Plant","茄子苗","The plant grows tall with big green leaves. It loves hot, sunny days.","茄子苗越長越高，長出大大的綠葉子。它最喜歡又熱又晴的天氣。","☀️","Sunshine","曬太陽","🌿 ☀️|grow"],
   ["Flower","花","Pretty purple flowers open. Bees come to visit them.","開出漂亮的紫色小花，蜜蜂飛來拜訪。","🐝","Buzz","傳花粉","🌸 🐝|bounce"],
   ["Grow","長大","Each flower turns into a small eggplant. It grows long, shiny and purple.","花謝了以後，長出小小的茄子，慢慢變長，變成亮亮的紫色。","💧","Water","澆水","🍆|grow"],
   ["Pick","採收","Farmers cut the eggplants from the plant with scissors.","農夫用剪刀把茄子一條一條剪下來。","✂️","Cut","剪下來","✂️ 🍆|slide"],
   ["Store","商店","Trucks take them to the store. Now cook eggplant with basil or in curry!","卡車把茄子載到商店。現在可以做塔香茄子或咖哩囉！","🛒","Buy","買回家","🚚 🍆 🛒|slide"]
  ]
 },
 {
  "id":"onion",
  "e":"🧅",
  "en":"Onion",
  "zh":"洋蔥",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Farmers plant tiny black onion seeds in the field.","農夫把小小的黑色洋蔥種子種在田裡。","🌱","Plant","種下去","🌱|grow"],
   ["Leaves","葉子","Thin green leaves grow up like straws.","長出細細長長的綠葉子，像吸管一樣。","💧","Water","澆水","🌱 🌱|grow"],
   ["Bulb","洋蔥頭","Under the ground, the bottom gets round and fat. This is the onion.","在土裡，底部慢慢變得又圓又胖，那就是洋蔥。","☀️","Sunshine","曬太陽","🌱 🧅|grow"],
   ["Fall Over","倒下","When the onion is ready, the leaves fall over and turn brown.","洋蔥長好了，葉子就會倒下來，變成咖啡色。","⏰","Wait","等一等","🍂 🧅|drop"],
   ["Pull","拔","Farmers pull the onions out. They dry them in the sun for days.","農夫把洋蔥拔出來，放在太陽下曬好幾天。","✋","Pull","拔出來","✋ 🧅 ☀️|bounce"],
   ["Store","商店","Use onions in curry or soup. Cutting them may make you cry!","曬乾的洋蔥送到商店。可以煮咖哩或湯，切的時候小心會流眼淚喔！","🔪","Chop","切一切","🧅 🔪 😢|shake"]
  ]
 },
 {
  "id":"broccoli",
  "e":"🥦",
  "en":"Broccoli",
  "zh":"綠花椰菜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Broccoli grows from small round seeds. It likes cool weather.","綠花椰菜是從小圓種子長出來的，它喜歡涼涼的天氣。","🌱","Plant","種下去","🌱|grow"],
   ["Seedling","小苗","Farmers move the baby plants into the field and water them.","農夫把小苗移到田裡種好，再澆澆水。","💧","Water","澆水","🌱 🌱 🌱|grow"],
   ["Leaves","葉子","Big blue-green leaves grow all around.","四周長出大大的藍綠色葉子。","☀️","Sunshine","曬太陽","🌿 🌿|grow"],
   ["Head","花球","A green head grows in the middle. It is made of many tiny flower buds!","正中間長出一顆綠色花球，它是由好多好多小花苞組成的！","🔍","Look","看一看","🥦|grow"],
   ["Cut","採收","Farmers cut the head before the little yellow flowers open.","在黃色小花還沒開之前，農夫就把花球切下來。","🔪","Cut","切下來","🔪 🥦|slide"],
   ["Cold","冰涼","It is kept cold and sent to stores. Boil it or stir-fry it!","把它冰得涼涼的送到商店。可以拿來燙或炒喔！","❄️","Cool","冰起來","🥦 ❄️ 🛒|glow"]
  ]
 },
 {
  "id":"greenonion",
  "e":"🌱",
  "en":"Green onion",
  "zh":"蔥",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Green onions grow from tiny black seeds or from small roots.","蔥可以用小小的黑色種子種，也可以用帶根的蔥頭種。","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","發芽","Thin green shoots come up from the soil.","細細的綠色嫩芽從土裡冒出來。","💧","Water","澆水","🌱 💧|grow"],
   ["Grow","長高","The leaves grow long and hollow, like little green tubes.","葉子長得又長又空心，像一根根綠色小管子。","☀️","Sunshine","曬太陽","🌱 🌱 🌱|grow"],
   ["Pull","拔","After a few months, farmers pull them out with the white roots.","過了幾個月，農夫把蔥連白白的根一起拔起來。","✋","Pull","拔起來","✋ 🌱|bounce"],
   ["Wash","洗","They wash off the dirt and tie them in bunches.","洗掉泥土，再綁成一把一把。","💦","Wash","洗乾淨","🌱 💦|shake"],
   ["Ready","好了","Now chop green onions for noodles, soup or scallion pancakes!","現在把蔥切一切，加在麵、湯或蔥油餅裡吧！","🔪","Chop","切蔥花","🔪 🌱 🍜|bounce"]
  ]
 },
 {
  "id":"lettuce",
  "e":"S:lettuce",
  "en":"Lettuce",
  "zh":"生菜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Lettuce grows from very tiny seeds. Farmers plant them in rows.","生菜是從非常小的種子長出來的，農夫把它們一排排種好。","🌱","Plant","種下去","🌱|grow"],
   ["Leaves","葉子","Soft green leaves grow in a circle, one after another.","柔軟的綠葉一片接一片，圍成一圈長出來。","💧","Water","澆水","🌱 🥬|grow"],
   ["Grow","長大","Lettuce likes cool, sunny days. It grows up in about two months.","生菜喜歡涼爽的晴天，大約兩個月就長大了。","☀️","Sunshine","曬太陽","🥬 ☀️|grow"],
   ["Pick","採收","Farmers cut the whole head of lettuce by hand.","農夫用手把整顆生菜割下來。","🔪","Cut","割下來","🔪 🥬|slide"],
   ["Cold","冰涼","It is washed, packed and kept cold, so it stays crisp.","生菜洗乾淨、裝好，再冰起來，才能保持脆脆的。","❄️","Cool","冰起來","🥬 ❄️|glow"],
   ["Salad","沙拉","Buy it at the store. Use it in salad, burgers or tacos!","在商店就買得到。可以做沙拉、漢堡或塔可餅！","🥗","Toss","拌一拌","🥗 🍔 🌮|bounce"]
  ]
 },
 {
  "id":"spinach",
  "e":"S:spinach",
  "en":"Spinach",
  "zh":"菠菜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Farmers plant spinach seeds in cool weather, in fall or winter.","菠菜種子要在涼涼的秋天或冬天種下去。","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","發芽","Two small leaves pop up first. Then more leaves grow.","先冒出兩片小葉子，接著長出更多葉子。","💧","Water","澆水","🌱 🌱|grow"],
   ["Leaves","葉子","The leaves grow wide and dark green. The root is pink and red.","葉子長得又寬又綠，根的地方是紅紅的。","☀️","Sunshine","曬太陽","🌿 🌿|grow"],
   ["Pull","採收","After one or two months, farmers pull up the whole plant.","大約一、兩個月後，農夫把整棵菠菜拔起來。","✋","Pull","拔起來","✋ 🥬|bounce"],
   ["Wash","清洗","They shake off the dirt and tie the spinach in bunches.","抖掉泥土，再綁成一把一把。","💦","Wash","洗乾淨","🥬 💦|shake"],
   ["Cook","煮","Spinach is good for you. Cook it in soup or stir-fry it with garlic!","菠菜很營養，可以煮湯，或加大蒜一起炒！","🍳","Cook","炒一炒","🍳 🥬|bubble"]
  ]
 },
 {
  "id":"basil",
  "e":"🌿",
  "en":"Basil",
  "zh":"九層塔（羅勒）",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Basil grows from tiny black seeds. In water, the seeds get a jelly coat!","九層塔的種子小小黑黑的，泡水還會變得滑滑的！","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","小苗","Basil loves warm, sunny weather. The little plant grows quickly.","九層塔最喜歡溫暖的晴天，小苗長得很快。","☀️","Sunshine","曬太陽","🌱 ☀️|grow"],
   ["Leaves","葉子","Its green leaves smell strong and sweet. Rub one and smell it!","綠色的葉子香香的，摸一摸，聞聞看！","👃","Smell","聞一聞","🌿 👃|glow"],
   ["Flower","花","Its flowers grow in layers, like a little tower. That is how it got its Chinese name!","花一層一層往上開，像一座小塔，所以叫做「九層塔」！","⏰","Wait","等一等","🌸 🌿|grow"],
   ["Pick","採收","Farmers pick the top leaves often, so the plant makes more.","農夫常常摘頂端的嫩葉，植物就會再長出更多新葉。","✋","Pick","摘下來","✋ 🌿|bounce"],
   ["Cook","料理","Add fresh basil to three-cup chicken or Thai green curry. Yum!","新鮮的九層塔可以加在三杯雞或泰式綠咖哩裡，好香！","🍳","Cook","炒一炒","🍗 🌿 😋|bounce"]
  ]
 },
 {
  "id":"lemongrass",
  "e":"🌾",
  "en":"Lemongrass",
  "zh":"香茅",
  "cat":"ingr",
  "st":[
   ["Stalk","莖","Lemongrass is a tall grass. Farmers plant a piece of stalk with roots.","香茅是一種高高的草。農夫把帶根的一小段莖種下去。","🌱","Plant","種下去","🌱|grow"],
   ["Grow","長大","It loves hot, rainy weather. It grows into a big, thick clump.","它喜歡又熱又多雨的天氣，會長成一大叢。","💧","Water","澆水","🌾 🌾|grow"],
   ["Smell","香味","Its long leaves smell like lemon, but it is not a lemon!","長長的葉子聞起來有檸檬味，可是它不是檸檬喔！","👃","Smell","聞一聞","🌾 🍋|glow"],
   ["Cut","採收","Farmers cut the thick stalks near the ground.","農夫在靠近地面的地方，把粗粗的莖割下來。","🔪","Cut","割下來","🔪 🌾|slide"],
   ["Trim","修剪","They trim off the leaves and keep the pale, hard bottom part.","把葉子修掉，留下下面白白、硬硬的那一段。","✂️","Trim","剪一剪","✂️ 🌾|slide"],
   ["Cook","料理","Smash it and cook it in Thai tom yum soup or curry!","把它拍一拍，放進泰式酸辣湯或咖哩裡煮！","✋","Smash","拍一拍","🍲 🌾|bubble"]
  ]
 },
 {
  "id":"lime",
  "e":"S:lime",
  "en":"Lime",
  "zh":"萊姆",
  "cat":"ingr",
  "st":[
   ["Tree","樹","Limes grow on small trees with thorns. They like hot places.","萊姆長在有刺的小樹上，喜歡熱熱的地方。","🌱","Plant","種下去","🌳 ☀️|grow"],
   ["Flower","花","Small white flowers bloom. They smell very sweet.","開出白色的小花，聞起來好香。","🐝","Buzz","傳花粉","🌸 🐝|bounce"],
   ["Fruit","果實","Each flower turns into a small, round green fruit.","花謝了以後，長出小小圓圓的綠色果實。","💧","Water","澆水","🌳 🟢|grow"],
   ["Pick","採收","Farmers pick the limes while they are green and juicy.","萊姆還綠綠的、充滿果汁時，農夫就把它摘下來。","✋","Pick","摘下來","✋ 🟢|bounce"],
   ["Pack","裝箱","Limes are washed and packed in boxes for the store.","萊姆洗乾淨，裝進箱子送到商店。","📦","Pack","裝箱","🟢 📦 🚚|slide"],
   ["Squeeze","擠","Cut it and squeeze the sour juice on tacos or Thai salad!","切開後擠出酸酸的汁，加在塔可餅或泰式涼拌菜上！","✊","Squeeze","擠一擠","🟢 💧 🌮|squish"]
  ]
 },
 {
  "id":"avocado",
  "e":"🥑",
  "en":"Avocado",
  "zh":"酪梨",
  "cat":"ingr",
  "st":[
   ["Tree","樹","Avocados grow on tall trees. In Taiwan, many grow in Tainan.","酪梨長在高高的樹上。台灣的酪梨很多種在台南。","🌱","Plant","種下去","🌳 🥑|grow"],
   ["Flower","花","The tree has lots of tiny yellow-green flowers. Bees help them make fruit.","樹上開了好多黃綠色的小花，蜜蜂幫忙讓它們結出果實。","🐝","Buzz","傳花粉","🌼 🐝|bounce"],
   ["Fruit","果實","Green fruits grow big on the branches. Each one has one large seed inside.","綠色果實在樹枝上慢慢長大，每顆裡面都有一顆大種子。","💧","Water","澆水","🥑 🥑|grow"],
   ["Pick","採收","Farmers pick them when they are big but still hard.","果實長大了、但還硬硬的時候，農夫就把它摘下來。","✋","Pick","摘下來","✋ 🥑|bounce"],
   ["Ripen","變熟","In a few days at room temperature, avocados get soft. Some turn dark.","放在室溫下幾天，酪梨就會變軟，有些還會變深色。","⏰","Wait","等一等","🥑 ⏰|squish"],
   ["Mash","壓泥","Cut it open and mash the soft inside. Make guacamole for tacos!","切開，把軟軟綠綠的果肉壓成泥，就能做酪梨醬配塔可餅！","🥄","Mash","壓成泥","🥑 🥄 🌮|squish"]
  ]
 },
 {
  "id":"chili",
  "e":"🌶️",
  "en":"Chili pepper",
  "zh":"辣椒",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Chili peppers grow from small flat seeds. They like hot, sunny weather.","辣椒是從小小扁扁的種子長出來的，喜歡又熱又晴的天氣。","🌱","Plant","種下去","🌱|grow"],
   ["Bush","植株","The plant grows into a small bush with green leaves.","辣椒苗長成一棵有綠葉子的小樹叢。","💧","Water","澆水","🌿 🌿|grow"],
   ["Flower","花","Little white flowers open. Each one can turn into a pepper.","開出白色小花，每朵花都可能變成一根辣椒。","☀️","Sunshine","曬太陽","🌸 ☀️|bounce"],
   ["Color","變色","The peppers start green. Many turn bright red when they are ripe.","辣椒一開始是綠色的，很多熟了以後會變成紅通通的。","⏰","Wait","等一等","🟢 ➡️ 🌶️|glow"],
   ["Pick","採收","Farmers pick the peppers by hand. Do not touch your eyes after!","農夫用手摘辣椒。摸完辣椒不要揉眼睛，會很痛喔！","✋","Pick","摘下來","✋ 🌶️|bounce"],
   ["Spicy","辣","Use fresh chili, or dry it. It makes Mexican salsa and Thai food spicy!","可以用新鮮的辣椒，也可以曬乾。墨西哥莎莎醬和泰式料理都靠它變辣！","🔪","Chop","切一切","🌶️ 🔥 😋|shake"]
  ]
 },
 {
  "id":"garlic",
  "e":"🧄",
  "en":"Garlic",
  "zh":"大蒜",
  "cat":"ingr",
  "st":[
   ["Clove","蒜瓣","Garlic does not need seeds. Farmers plant single cloves in the fall.","大蒜不用種子，農夫在秋天把一瓣一瓣的蒜瓣種下去。","🌱","Plant","種下去","🧄 ➡️ 🌱|grow"],
   ["Sprout","發芽","Green leaves grow up from each clove, like flat grass.","每瓣蒜都長出綠色的葉子，像扁扁的草。","💧","Water","澆水","🌱 🌱|grow"],
   ["Bulb","蒜頭","Under the ground, each clove grows into a whole new garlic bulb.","在土裡，每一瓣蒜都會長成一整顆新的蒜頭。","☀️","Sunshine","曬太陽","🌱 🧄|grow"],
   ["Pull","採收","In spring, farmers pull up the garlic when the leaves turn yellow.","春天葉子變黃的時候，農夫就把大蒜拔起來。","✋","Pull","拔起來","✋ 🧄|bounce"],
   ["Dry","晾乾","The garlic dries in the air for a few weeks. The skin gets thin like paper.","大蒜放在通風的地方晾幾個星期，外皮會變得像紙一樣薄。","💨","Dry","晾乾","🧄 💨|glow"],
   ["Peel","剝皮","Peel a clove and chop it. Garlic makes stir-fries smell so good!","剝開一瓣蒜，把它切碎。用大蒜炒菜香噴噴！","🧄","Peel","剝蒜皮","🧄 🔪 😋|bounce"]
  ]
 },
 {
  "id":"bellpepper",
  "e":"🫑",
  "en":"Bell pepper",
  "zh":"甜椒",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Bell peppers grow from small seeds. They are cousins of chili, but not spicy.","甜椒是從小種子長出來的。它是辣椒的親戚，可是不會辣。","🌱","Plant","種下去","🌱|grow"],
   ["Plant","甜椒苗","The plant grows strong in a warm greenhouse or field.","甜椒苗在溫暖的溫室或田裡長得壯壯的。","💧","Water","澆水","🌿 🌿|grow"],
   ["Flower","花","Small white flowers bloom. Bees help them turn into peppers.","開出白色小花，蜜蜂幫忙讓它們長成甜椒。","🐝","Buzz","傳花粉","🌸 🐝|bounce"],
   ["Color","變色","Peppers start green. If we wait, they turn red, yellow or orange, and sweeter.","甜椒一開始是綠的，等久一點會變成紅色、黃色或橘色，也更甜。","⏰","Wait","等一等","🫑 ➡️ 🔴|glow"],
   ["Pick","採收","Farmers cut the peppers from the plant by hand.","農夫用手把甜椒一顆一顆剪下來。","✂️","Cut","剪下來","✂️ 🫑|slide"],
   ["Cook","料理","Slice them for fajitas, pizza or stir-fry. Crunchy and sweet!","切成條，做墨西哥法士達、披薩或炒菜，又脆又甜！","🔪","Slice","切成條","🫑 🔪 🍕|bounce"]
  ]
 },
 {
  "id":"peas",
  "e":"🟢",
  "en":"Peas",
  "zh":"豌豆",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Peas are seeds! Farmers plant dry peas in cool weather.","豌豆其實就是種子！農夫在涼涼的天氣把乾豌豆種下去。","🌱","Plant","種下去","🟢 ➡️ 🌱|grow"],
   ["Vine","藤蔓","The plant has curly little arms called tendrils. They hold on and climb.","豌豆苗有捲捲的小鬚，會抓住東西往上爬。","💧","Water","澆水","🌱 🌿|grow"],
   ["Flower","花","White or purple flowers bloom on the vine.","藤蔓上開出白色或紫色的花。","☀️","Sunshine","曬太陽","🌸 ☀️|bounce"],
   ["Pod","豆莢","Each flower turns into a green pod. Round peas grow inside.","每朵花變成一個綠色豆莢，裡面長出圓圓的豌豆。","⏰","Wait","等一等","🟢 🟢 🟢|grow"],
   ["Pick","採收","Farmers pick the pods. Machines pop the peas out.","農夫採下豆莢，機器把豌豆從豆莢裡剝出來。","✋","Pop","剝豆莢","✋ 🟢|squish"],
   ["Freeze","冷凍","Many peas are frozen fast to stay sweet. Add them to fried rice or curry!","很多豌豆會馬上冷凍，保持甜甜的。可以加在炒飯或咖哩裡！","❄️","Freeze","冷凍","🟢 ❄️ 🍛|glow"]
  ]
 },
 {
  "id":"beans",
  "e":"🫘",
  "en":"Beans",
  "zh":"豆子",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Beans are seeds, too! Red beans, black beans and pinto beans grow on plants.","豆子也是種子喔！紅豆、黑豆和斑豆都是長在植物上的。","🌱","Plant","種下去","🫘 ➡️ 🌱|grow"],
   ["Plant","豆苗","The bean plant grows green leaves and small flowers.","豆子發芽，長出綠葉子，還開出小花。","💧","Water","澆水","🌱 🌸|grow"],
   ["Pod","豆莢","Long pods grow from the flowers. The beans grow inside.","花謝了以後長出長長的豆莢，豆子就在裡面長大。","☀️","Sunshine","曬太陽","🌿 🫘|grow"],
   ["Dry","變乾","Farmers wait until the pods turn brown and dry on the plant.","農夫等豆莢在植物上變成咖啡色、乾乾的。","⏰","Wait","等一等","🍂 🫘|glow"],
   ["Harvest","收成","Machines break the dry pods and shake the beans out.","機器把乾豆莢打開，把豆子抖出來。","🚜","Harvest","收成","🚜 🫘|shake"],
   ["Cook","煮","Soak dry beans, then cook them soft. Use them in burritos, dal or red bean soup!","乾豆子先泡水再煮軟，可以做墨西哥捲餅、印度豆子咖哩或紅豆湯！","🍲","Boil","煮一煮","🫘 🍲 🔥|bubble"]
  ]
 },
 {
  "id":"coconutmilk",
  "e":"🥥",
  "en":"Coconut milk",
  "zh":"椰奶",
  "cat":"ingr",
  "st":[
   ["Palm","椰子樹","Coconuts grow on tall coconut palms in hot places near the sea.","椰子長在熱熱的海邊，高高的椰子樹上。","☀️","Sunshine","曬太陽","🌴 ☀️|grow"],
   ["Pick","採收","Farmers climb up or use long poles to get the coconuts down.","農夫爬上樹，或用長長的竿子把椰子弄下來。","✋","Pick","摘下來","🌴 🥥|drop"],
   ["Open","打開","They take off the hairy husk and crack open the hard shell.","剝掉毛毛的外皮，再敲開硬硬的殼。","🔨","Crack","敲開","🥥 🔨|shake"],
   ["Grate","刨碎","Inside is white coconut meat. Grate it into tiny bits.","裡面是白白的椰肉，把它刨成細細的碎屑。","⚙️","Grate","刨碎","🥥 ➡️ ⚪|spin"],
   ["Squeeze","擠","Mix it with warm water. Then squeeze it through a cloth.","加一點溫水拌一拌，再用布包起來用力擠。","✊","Squeeze","擠一擠","⚪ 💧 ✊|squish"],
   ["Milk","椰奶","Out comes creamy white coconut milk! Use it in Thai curry or sweet desserts.","流出來的就是白白香香的椰奶！可以煮泰式咖哩或做甜點。","🥛","Pour","倒出來","🥥 🥛 🍛|drop"]
  ]
 },
 {
  "id":"egg",
  "e":"🥚",
  "en":"Egg",
  "zh":"雞蛋",
  "cat":"ingr",
  "st":[
   ["Hen","母雞","Hens live on a farm. They eat grain and drink clean water.","母雞住在農場，吃穀子、喝乾淨的水。","🌾","Feed","餵食","🐔 🌾|bounce"],
   ["Nest","窩","A hen lays about one egg a day in a cozy nest.","母雞差不多一天會在舒服的窩裡下一顆蛋。","🥚","Lay","下蛋","🐔 🥚|drop"],
   ["Collect","撿蛋","Farmers collect the eggs every day. Some farms use a moving belt.","農夫每天把蛋撿起來，有些農場用輸送帶送蛋。","🧺","Collect","撿蛋","🧺 🥚 🥚|slide"],
   ["Wash","清洗","At the egg factory, machines gently wash and dry the eggs.","到了蛋工廠，機器輕輕把蛋洗乾淨、吹乾。","💧","Wash","洗一洗","🥚 💧|bubble"],
   ["Check","照光檢查","A bright light shines through each egg. Workers take out eggs with cracks.","用很亮的燈照每一顆蛋，把有裂痕的蛋拿出來。","🔦","Shine","照一照","🔦 🥚|glow"],
   ["Box","蛋盒","Good eggs go into boxes. Keep them cold, and cook them well!","好的蛋裝進蛋盒。要放冰箱，煮熟再吃喔！","📦","Pack","裝盒","📦 🥚 ❄️|drop"]
  ]
 },
 {
  "id":"duckegg",
  "e":"🥚",
  "en":"Duck egg",
  "zh":"鴨蛋",
  "cat":"ingr",
  "st":[
   ["Duck","鴨子","Ducks love water. Many duck farms are next to ponds.","鴨子很愛水，很多養鴨場就在池塘旁邊。","🌊","Swim","游泳","🦆 💧|slide"],
   ["Food","飼料","Farmers feed the ducks grain. Ducks also eat little bugs and plants.","農夫餵鴨子吃穀子，鴨子也會吃小蟲和水草。","🌾","Feed","餵食","🦆 🌾|bounce"],
   ["Lay","下蛋","Ducks often lay their eggs early in the morning.","鴨子常常在一大早下蛋。","🥚","Lay","下蛋","🦆 🥚|drop"],
   ["Big","大顆","A duck egg is bigger than a chicken egg. Its shell is thicker, too.","鴨蛋比雞蛋大，蛋殼也比較厚。","🔍","Look","看一看","🥚 ➡️ 🥚|grow"],
   ["Clean","清洗","Farmers collect the eggs, wash them, and check them with a light.","農夫把蛋撿回來洗乾淨，再用燈照一照檢查。","🔦","Check","檢查","🧺 🥚 🔦|glow"],
   ["Salted Egg","鹹蛋","Some duck eggs stay in salty water for weeks. They become salted eggs!","有些鴨蛋泡在鹽水裡好幾個星期，就變成鹹鴨蛋了！","🧂","Salt","加鹽","🥚 🧂|squish"],
   ["Store","商店","Duck eggs go to the store. Keep them cold and cook them well.","鴨蛋送到商店賣。要放冰箱，煮熟再吃喔！","🛒","Buy","買鴨蛋","🛒 🥚 ❄️|drop"]
  ]
 },
 {
  "id":"gooseegg",
  "e":"🥚",
  "en":"Goose egg",
  "zh":"鵝蛋",
  "cat":"ingr",
  "st":[
   ["Goose","鵝","Geese are big birds that live on farms. They like grass and water.","鵝是住在農場的大鳥，喜歡吃草，也喜歡玩水。","🌿","Feed","餵草","🐦 🌿 💧|bounce"],
   ["Spring","春天","Geese lay far fewer eggs than hens. Most eggs come in spring.","鵝下的蛋比母雞少很多，大多在春天下蛋。","🌸","Wait","等一等","🌸 🥚|grow"],
   ["Nest","窩","A mother goose lays a big egg in a nest of straw.","鵝媽媽在稻草做的窩裡，下一顆大大的蛋。","🥚","Lay","下蛋","🌾 🥚|drop"],
   ["Huge","好大","One goose egg is about as heavy as three chicken eggs!","一顆鵝蛋差不多有三顆雞蛋那麼重！","⚖️","Weigh","秤一秤","🥚 ⚖️|grow"],
   ["Check","檢查","Farmers collect the eggs, clean them, and check them with a light.","農夫把蛋撿起來擦乾淨，再用燈照一照檢查。","🔦","Shine","照一照","🔦 🥚|glow"],
   ["Cook","煎蛋","Keep goose eggs cold and cook them well. One egg makes a giant fried egg!","鵝蛋要放冰箱，煮熟再吃。一顆就能煎出好大的荷包蛋！","🍳","Fry","煎蛋","🍳 🥚|bounce"]
  ]
 },
 {
  "id":"meat",
  "e":"🥩",
  "en":"Meat",
  "zh":"肉",
  "cat":"ingr",
  "st":[
   ["Farm","農場","Farmers raise pigs and cows on farms. They give them food, water, and care.","農夫在農場養豬和牛，給牠們食物、水和照顧。","🌽","Feed","餵食","🐖 🐄|bounce"],
   ["Grow","長大","Pigs grow big in about six months. Cows take much longer.","豬大約半年就長大了，牛要更久。","⏰","Wait","等一等","🐖 ⏰|grow"],
   ["Vet","獸醫","Animal doctors check that the animals are healthy.","獸醫會檢查動物是不是健康。","🩺","Check","檢查","🩺 🐄|glow"],
   ["Factory","工廠","At a clean meat factory, workers cut the meat into pieces.","在乾淨的肉品工廠，工人把肉切成一塊一塊。","🔪","Cut","切肉","🔪 🥩|slide"],
   ["Cold","冷藏","The meat is kept cold all the time to stay fresh and safe.","肉一直放在冷冷的地方，才能保持新鮮、安全。","❄️","Cool","冷藏","🥩 ❄️|glow"],
   ["Store","商店","Meat is wrapped and sold at the store. Always cook meat well!","肉包好送到商店賣。肉一定要煮熟再吃喔！","🛒","Buy","買肉","🛒 🥩|drop"]
  ]
 },
 {
  "id":"chicken",
  "e":"🍗",
  "en":"Chicken leg",
  "zh":"雞腿",
  "cat":"ingr",
  "st":[
   ["Chick","小雞","Baby chicks hatch from eggs on a chicken farm.","小雞在養雞場從蛋裡孵出來。","🐣","Hatch","孵出來","🥚 ➡️ 🐣|grow"],
   ["Feed","餵食","Farmers give the chickens corn, beans, and clean water.","農夫給雞吃玉米、豆子，還有乾淨的水。","🌽","Feed","餵食","🐔 🌽|bounce"],
   ["Grow","長大","The chickens walk around, eat, and grow big.","雞走來走去、吃東西，慢慢長大。","⏰","Wait","等一等","🐔 ⏰|grow"],
   ["Factory","工廠","At a clean factory, workers cut the chicken into parts, like legs and wings.","在乾淨的工廠，工人把雞切成雞腿、雞翅這些部位。","🔪","Cut","分切","🔪 🍗|slide"],
   ["Cold","冷藏","The chicken legs are packed and kept cold to stay fresh.","雞腿包裝好，冷藏保持新鮮。","❄️","Cool","冷藏","🍗 ❄️|glow"],
   ["Cook","煮熟","Cook chicken legs until there is no pink inside. Try yummy chicken leg rice!","雞腿要煮到裡面沒有粉紅色。來做好吃的雞腿飯吧！","🍳","Cook","煎熟","🍗 🔥 🍚|bounce"]
  ]
 },
 {
  "id":"salmon",
  "e":"🐟",
  "en":"Salmon",
  "zh":"鮭魚",
  "cat":"ingr",
  "st":[
   ["River","河流","Salmon are born in cold rivers. They hatch from small orange eggs.","鮭魚在冰冷的河裡出生，是從小小的橘色魚卵孵出來的。","💧","Hatch","孵出來","🏞️ 🐟|grow"],
   ["Sea","大海","Young salmon swim down the river to the big sea.","小鮭魚順著河流，游到大海去。","🌊","Swim","游泳","🐟 🌊|slide"],
   ["Home","回家","After a few years, they swim back to the river where they were born.","過了幾年，牠們會游回自己出生的那條河。","⬆️","Jump","跳上去","🐟 ⬆️|bounce"],
   ["Catch","捕魚","Fishers catch salmon in the sea. Many salmon also grow on fish farms.","漁夫在海裡捕鮭魚，也有很多鮭魚是在養殖場養大的。","🎣","Catch","捕魚","🎣 🐟|shake"],
   ["Fillet","魚片","At a clean factory, workers take out the bones and cut pink fillets.","在乾淨的工廠，工人把魚刺挑掉，切成粉紅色的魚片。","🔪","Cut","切魚片","🔪 🐟|slide"],
   ["Ice","冰塊","The fish stays on ice to keep fresh. Now it is ready to grill!","魚片放在冰塊上保持新鮮，可以拿去烤了！","🧊","Chill","放冰塊","🐟 🧊|glow"]
  ]
 },
 {
  "id":"shrimp",
  "e":"🦐",
  "en":"Shrimp",
  "zh":"蝦子",
  "cat":"ingr",
  "st":[
   ["Pond","蝦池","Many shrimp grow in big ponds. Others live in the sea.","很多蝦子在大大的養殖池裡長大，也有蝦子住在海裡。","💧","Fill","放水","🦐 💧|bounce"],
   ["Baby","蝦苗","Farmers put tiny baby shrimp into the pond.","農夫把小小的蝦苗放進池子裡。","🦐","Add","放蝦苗","🦐 🦐 💧|drop"],
   ["Air","打氣","Water wheels spin to put air in the water. Shrimp need it to breathe.","水車轉呀轉，把空氣打進水裡，蝦子才能呼吸。","⚙️","Spin","轉水車","⚙️ 💧|spin"],
   ["Grow","長大","The shrimp eat and grow for a few months.","蝦子每天吃飼料，要好幾個月才長大。","🌾","Feed","餵食","🦐 ⏰|grow"],
   ["Net","漁網","Farmers scoop up the shrimp with big nets. Fishers catch sea shrimp from boats.","農夫用大網子把蝦子撈起來，漁夫也會坐船到海上捕蝦。","🥅","Scoop","撈起來","🥅 🦐|shake"],
   ["Ice","冰塊","The shrimp go on ice right away. Cook them until they turn pink!","蝦子馬上放進冰塊保鮮。煮到變紅紅的就熟了！","🧊","Chill","冰起來","🦐 🧊|glow"]
  ]
 },
 {
  "id":"oyster",
  "e":"🦪",
  "en":"Oyster",
  "zh":"牡蠣（蚵仔）",
  "cat":"ingr",
  "st":[
   ["Sea","海邊","In Taiwan, many oysters grow in the sea near Changhua and Chiayi.","台灣彰化、嘉義的海邊，養了很多蚵仔。","🌊","Look","看海","🌊 🦪|bounce"],
   ["Shells","蚵殼","Farmers tie old oyster shells on long ropes. Baby oysters stick to them.","蚵農把舊蚵殼綁在長長的繩子上，蚵仔寶寶就會黏上去。","🪢","Tie","綁繩子","🪢 🐚|squish"],
   ["Rack","蚵架","The ropes hang from racks or floating rafts in the sea.","繩子掛在海裡的蚵架或浮棚上。","🪝","Hang","掛起來","🌊 🪢|slide"],
   ["Grow","長大","Oysters eat tiny food from the seawater. They grow for many months.","蚵仔吃海水裡小小的食物，要長好幾個月。","⏰","Wait","等一等","🦪 ⏰|grow"],
   ["Harvest","採收","Farmers pull up the heavy ropes. Some bring them back by boat or ox cart.","蚵農把重重的繩子拉起來，用船或牛車載回來。","🚤","Pull","拉起來","🚤 🦪 🦪|shake"],
   ["Shuck","剖蚵","Workers open each shell with a small knife and take out the oyster.","工人用小刀把殼撬開，挖出蚵仔，這叫做剖蚵。","🔪","Open","剖開","🦪 🔪|squish"],
   ["Cold","冷藏","Keep oysters cold and cook them well. They are yummy in oyster omelets!","蚵仔要冷藏、煮熟再吃，做成蚵仔煎超好吃！","❄️","Cool","冷藏","🦪 ❄️ 🍳|bounce"]
  ]
 },
 {
  "id":"sausage",
  "e":"🌭",
  "en":"Sausage",
  "zh":"香腸",
  "cat":"ingr",
  "st":[
   ["Meat","豬肉","Most sausage is made from meat, like pork.","香腸大多是用肉做的，例如豬肉。","🥩","Pick","選肉","🐖 🥩|bounce"],
   ["Grind","絞肉","A machine cuts the meat into tiny bits. This is ground meat.","機器把肉切得碎碎的，變成絞肉。","⚙️","Grind","絞碎","⚙️ 🥩|spin"],
   ["Spice","調味","Add salt, sugar, garlic, and spices. Mix it all up!","加入鹽、糖、大蒜和香料，攪拌均勻！","🧂","Mix","攪一攪","🧂 🧄|shake"],
   ["Fill","灌香腸","Push the meat into a long, thin casing. It looks like a long tube.","把肉擠進長長、細細的腸衣裡，像一條長管子。","👉","Push","擠進去","🥩 ➡️ 🌭|squish"],
   ["Twist","扭一扭","Twist the long tube again and again. Now it has many short links.","每隔一小段扭一下，變成一節一節的香腸。","🔄","Twist","扭一扭","🌭 🌭 🌭|spin"],
   ["Smoke","煙燻","Some sausages are smoked or dried in the air. Then they are packed and kept cold.","有些香腸會煙燻或風乾，再包裝好冷藏。","💨","Smoke","煙燻","🌭 💨|glow"],
   ["Grill","烤香腸","Cook sausage well before you eat it. Grilled Taiwanese sausage smells so good!","香腸一定要煮熟再吃。烤台式香腸好香喔！","🔥","Grill","烤一烤","🌭 🔥|bounce"]
  ]
 },
 {
  "id":"butter",
  "e":"🧈",
  "en":"Butter",
  "zh":"奶油",
  "cat":"ingr",
  "st":[
   ["Milk","牛奶","Butter starts with fresh cow's milk.","奶油是用新鮮的牛奶做的。","🥛","Pour","倒牛奶","🐄 🥛|drop"],
   ["Cream","鮮奶油","A machine spins the milk fast. The fatty part, called cream, comes out.","機器把牛奶快速轉一轉，分出油油的部分，叫做鮮奶油。","🌀","Spin","轉一轉","🥛 🌀|spin"],
   ["Heat","殺菌","The cream is heated to kill germs, then cooled down.","鮮奶油先加熱殺菌，再讓它變涼。","🔥","Heat","殺菌","🥛 🔥|glow"],
   ["Churn","攪拌","Churn the cream again and again. It gets thick, then lumpy.","一直一直攪拌鮮奶油，它會變濃，再變成一顆一顆的。","🥄","Churn","用力攪","🥣 🥄|shake"],
   ["Buttermilk","白脫牛奶","Yellow butter forms. The leftover liquid is called buttermilk.","黃黃的奶油出現了！剩下水水的液體叫做白脫牛奶。","💧","Drain","倒掉水","🧈 💧|slide"],
   ["Press","壓","Wash and press the butter. Add a little salt if you like.","把奶油洗一洗、壓一壓，也可以加一點鹽。","✋","Press","壓一壓","🧈 ✋|squish"],
   ["Wrap","包裝","Cut it into blocks and wrap it. Keep it cold, and bake cookies with it!","切成一塊一塊包起來，放冰箱冷藏，可以拿來烤餅乾！","📦","Wrap","包起來","🧈 📦 🍪|drop"]
  ]
 },
 {
  "id":"yogurt",
  "e":"🥛",
  "en":"Yogurt",
  "zh":"優格",
  "cat":"ingr",
  "st":[
   ["Milk","牛奶","Yogurt is made from milk.","優格是用牛奶做的。","🥛","Pour","倒牛奶","🐄 🥛|drop"],
   ["Heat","加熱","Heat the milk to kill bad germs. Then let it cool until it is warm.","先把牛奶加熱，殺掉壞細菌，再放到溫溫的。","🔥","Heat","加熱","🥛 🔥|glow"],
   ["Bacteria","好菌","Add a little good bacteria. They are too small to see!","加入一點點好的細菌，小到眼睛看不見喔！","🦠","Add","加好菌","🥛 🦠|bubble"],
   ["Warm","保溫","Keep the milk warm for several hours. The good bacteria get busy.","讓牛奶保溫好幾個小時，好菌開始忙著工作。","🌡️","Warm","保溫","🥛 🌡️ ⏰|glow"],
   ["Thick","變濃","The bacteria eat milk sugar and make it sour. The milk turns thick.","好菌吃掉牛奶裡的糖，讓牛奶變酸、變得濃濃稠稠的。","🔍","Look","看一看","🥛 ➡️ 🥣|squish"],
   ["Cold","冷藏","Put it in cups and keep it cold. Eat it with fruit!","裝進杯子裡冷藏，加水果一起吃吧！","❄️","Cool","冷藏","🥣 🍓 ❄️|bounce"]
  ]
 },
 {
  "id":"goatmilk",
  "e":"🥛",
  "en":"Goat milk",
  "zh":"羊奶",
  "cat":"ingr",
  "st":[
   ["Goat","山羊","Dairy goats live on farms. They eat grass, hay, and grain.","乳羊住在農場，吃青草、乾草和穀物。","🌿","Feed","餵草","🐐 🌿|bounce"],
   ["Kid","小羊","A mother goat makes milk after she has a baby goat.","羊媽媽生了小羊以後，就會有奶。","🤚","Pet","摸摸","🐐 🐐|bounce"],
   ["Milking","擠奶","Farmers milk the goats two times a day, by hand or with a machine.","農夫每天幫羊擠兩次奶，用手或用機器。","🥛","Milk","擠奶","🐐 🥛|squish"],
   ["Tank","儲存槽","The milk goes into a cold tank right away to stay fresh.","羊奶馬上流進冷藏槽，保持新鮮。","❄️","Cool","冷藏","🛢️ ❄️|glow"],
   ["Heat","殺菌","The milk is heated quickly to kill germs, then cooled again.","羊奶快速加熱殺菌，再讓它變涼。","🔥","Heat","殺菌","🥛 🔥|glow"],
   ["Bottle","瓶子","Goat milk goes into bottles. Keep it in the fridge and drink it fresh!","羊奶裝進瓶子裡。放冰箱，趁新鮮喝！","🍼","Fill","裝瓶","🥛 🥛 🥛|drop"]
  ]
 },
 {
  "id":"soysauce",
  "e":"🍶",
  "en":"Soy sauce",
  "zh":"醬油",
  "cat":"ingr",
  "st":[
   ["Soybean","黃豆","Soy sauce starts with soybeans and wheat.","醬油是用黃豆和小麥做的。","🥣","Pour","倒豆子","🟤 🌾|bounce"],
   ["Steam","蒸","Steam the soybeans. Roast the wheat and crush it into small bits.","把黃豆蒸熟，小麥炒香後壓碎。","🔥","Steam","蒸一蒸","🟤 🔥|glow"],
   ["Koji","麴菌","Mix them and add a good mold called koji. It grows for a few days.","把它們拌在一起，加入叫做麴菌的好黴菌，讓它長幾天。","🥄","Mix","拌一拌","🟤 ➡️ 🟡|grow"],
   ["Salt Water","鹽水","Put it into a big tank with salt water.","把它放進裝了鹽水的大桶子裡。","🧂","Add Salt","加鹽水","🛢️ 💧 🧂|drop"],
   ["Brew","發酵","Stir it now and then. Wait many months while it turns dark and tasty.","偶爾攪一攪，等好幾個月，它會變得黑黑的、香香的。","⏰","Wait","等一等","🛢️ ⏰|bubble"],
   ["Press","壓榨","Squeeze the mix in cloth. The dark liquid that comes out is soy sauce.","把它包在布裡壓一壓，流出來的黑色湯汁就是醬油。","✋","Press","壓一壓","🧺 ✋ 💧|squish"],
   ["Bottle","裝瓶","Heat it to kill germs, then fill the bottles. Try it on dumplings!","加熱殺菌後裝進瓶子。沾水餃、炒飯都用得到！","🍶","Fill","裝瓶","🍶 🍶|drop"]
  ]
 },
 {
  "id":"flour",
  "e":"🌾",
  "en":"Flour",
  "zh":"麵粉",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Farmers plant wheat seeds in a big field.","農夫把小麥種子種在大大的田裡。","🌱","Plant","種下去","🌱 🌱|grow"],
   ["Wheat","小麥","The wheat grows tall. It turns golden when it is ready.","小麥長得高高的，變成金黃色就可以收了。","☀️","Sunshine","曬太陽","🌾 ☀️|grow"],
   ["Harvest","收割","A big machine cuts the wheat and takes out the grains.","大機器把小麥割下來，把麥粒取出來。","🚜","Harvest","收割","🚜 🌾|slide"],
   ["Clean","清潔","At the mill, workers clean the grains. They take out stones and dust.","在麵粉廠，先把麥粒裡的小石頭和灰塵清乾淨。","🧹","Clean","清乾淨","🌾 ✨|shake"],
   ["Grind","磨","Big rollers crush the grains into powder.","大滾輪把麥粒壓碎，磨成粉。","⚙️","Grind","磨成粉","⚙️ 🌾|spin"],
   ["Sift","篩","Shake it through fine screens. The soft white powder is flour.","用細細的篩子篩一篩，白白細細的粉就是麵粉。","🥣","Sift","篩一篩","⚪ ✨|shake"],
   ["Bag","裝袋","Fill bags with flour. Use it to make bread, noodles and dumplings!","把麵粉裝進袋子，可以做麵包、麵條和水餃！","🛍️","Fill","裝袋","🛍️ 🍞 🍜|drop"]
  ]
 },
 {
  "id":"seaweed",
  "e":"🟩",
  "en":"Seaweed",
  "zh":"海苔",
  "cat":"ingr",
  "st":[
   ["Baby Seaweed","海藻寶寶","Nori is a red seaweed. In fall, tiny baby seaweeds stick to nets.","海苔是一種紅藻。秋天時，小小的海藻寶寶會黏在網子上。","🕸️","Hang","掛網子","🕸️ 🌱|grow"],
   ["Sea","大海","Farmers put the nets in the calm sea. The seaweed grows long in cold water.","農夫把網子放進平靜的海裡，海藻在冷冷的海水裡越長越長。","🌊","Grow","長大","🌊 🌿|grow"],
   ["Harvest","採收","In winter, boats come to cut the seaweed off the nets.","冬天時，小船開過去把網子上的海藻割下來。","🚤","Cut","割下來","🚤 🌿|slide"],
   ["Chop","切碎","Wash the seaweed and chop it into tiny pieces.","把海藻洗乾淨，切得碎碎的。","🔪","Chop","切碎","🌿 🔪|shake"],
   ["Dry","乾燥","Spread it into thin squares like paper. Then let it dry.","把它鋪成像紙一樣薄薄的方形，再讓它變乾。","💨","Dry","弄乾","🟩 💨|slide"],
   ["Toast","烤","Toast the sheets until they are crisp. Wrap rice balls or sushi!","把它烤得脆脆的，就可以包飯糰或壽司了！","🔥","Toast","烤一烤","🟩 🍙 🍣|bounce"]
  ]
 },
 {
  "id":"miso",
  "e":"🥣",
  "en":"Miso",
  "zh":"味噌",
  "cat":"ingr",
  "st":[
   ["Soybean","黃豆","Miso is made from soybeans. Soak them in water all night.","味噌是用黃豆做的。先把黃豆泡水一整晚。","💧","Soak","泡水","🟤 💧|grow"],
   ["Cook","煮","Cook the beans until they are very soft.","把黃豆煮到很軟很軟。","🔥","Cook","煮一煮","🍲 🔥|bubble"],
   ["Mash","壓成泥","Mash the beans into a thick paste.","把黃豆壓成濃濃的豆泥。","✋","Mash","壓成泥","🟤 ✋|squish"],
   ["Koji","米麴","Mix in salt and koji. Koji is rice with a good mold on it.","加入鹽和米麴拌一拌。米麴是長了好黴菌的米。","🥄","Mix","拌一拌","🍚 🧂|spin"],
   ["Wait","熟成","Pack it in a tub with a heavy lid on top. Wait for many months.","把它裝進桶子，上面壓重重的蓋子，等好幾個月。","⏰","Wait","等一等","🛢️ ⏰|grow"],
   ["Miso","味噌","Now it is salty, tasty miso. Stir it into hot water for miso soup!","變成鹹鹹香香的味噌了！拌進熱水裡，就是日式味噌湯！","🥄","Stir","攪一攪","🥣 😋|bounce"]
  ]
 },
 {
  "id":"gochujang",
  "e":"🌶️",
  "en":"Korean chili paste",
  "zh":"韓式辣椒醬",
  "cat":"ingr",
  "st":[
   ["Chili","辣椒","Red chili peppers grow on farms. Dry them in the sun.","紅辣椒在田裡長大，再拿到太陽下曬乾。","☀️","Dry","曬乾","🌶️ ☀️|glow"],
   ["Powder","辣椒粉","Grind the dry chilies into red powder.","把乾辣椒磨成紅紅的辣椒粉。","⚙️","Grind","磨成粉","🌶️ ⚙️|spin"],
   ["Sticky Rice","糯米","Cook sticky rice until it is soft and a little sweet.","把糯米煮到軟軟的、有一點甜。","🔥","Cook","煮一煮","🍚 🔥|bubble"],
   ["Mix","混合","Mix the rice with chili powder, soybean powder and salt.","把糯米和辣椒粉、發酵黃豆粉、鹽拌在一起。","🥄","Mix","拌一拌","🍚 🌶️ 🧂|spin"],
   ["Jar","陶甕","Put the red paste in big clay jars outside.","把紅紅的醬裝進外面的大陶甕裡。","🏺","Fill","裝進去","🏺 🏺|drop"],
   ["Ferment","發酵","The sun warms the jars for months. The paste gets thick, sweet and spicy.","太陽曬著陶甕好幾個月，醬會變得又濃、又甜、又辣。","⏰","Wait","等一等","🏺 ☀️ ⏰|glow"],
   ["Ready","完成","Now it is ready! Use it for bibimbap or spicy rice cakes.","做好了！可以用來做韓式拌飯或辣炒年糕。","🥢","Taste","嚐一嚐","🍲 🌶️ 😋|bounce"]
  ]
 },
 {
  "id":"ricecake",
  "e":"🍡",
  "en":"Rice cake",
  "zh":"年糕",
  "cat":"ingr",
  "st":[
   ["Rice","米","Korean rice cakes are made from rice. First, wash the rice well.","韓式年糕是用米做的，先把米洗乾淨。","💧","Wash","洗米","🌾 🍚|bounce"],
   ["Soak","泡水","Soak the rice in water for many hours.","把米泡水好幾個小時。","💧","Soak","泡水","🍚 💧|grow"],
   ["Grind","磨粉","Grind the wet rice into soft rice flour.","把泡過的米磨成細細的米粉。","⚙️","Grind","磨成粉","⚙️ ⚪|spin"],
   ["Steam","蒸","Add a little water and salt. Steam it into a sticky dough.","加一點水和鹽，蒸成黏黏的米糰。","♨️","Steam","蒸一蒸","⚪ ♨️|glow"],
   ["Pound","搥打","Pound the hot dough again and again. It gets smooth and chewy.","把熱熱的米糰一直搥打，變得滑滑的、QQ的。","🔨","Pound","搥一搥","⚪ 🔨|squish"],
   ["Stick","長條","A machine pushes the dough out into long white sticks. Cut them short.","機器把米糰擠成長長的白色條狀，再切成小段。","🔪","Cut","切一切","⚪ ➡️ 🍡|slide"],
   ["Cook","煮","Cook the sticks in red chili sauce to make spicy rice cakes!","把年糕條放進紅紅的辣醬裡煮，就是辣炒年糕！","🔥","Cook","煮一煮","🍡 🌶️ 😋|bounce"]
  ]
 },
 {
  "id":"ricenoodles",
  "e":"🍜",
  "en":"Rice noodles",
  "zh":"河粉（米線）",
  "cat":"ingr",
  "st":[
   ["Rice","米","Rice noodles are made from rice and water.","河粉是用米和水做的。","🍚","Pour","倒米","🌾 🍚|bounce"],
   ["Soak","泡水","Soak the rice in water for a few hours.","把米泡水幾個小時。","💧","Soak","泡水","🍚 💧|grow"],
   ["Grind","磨","Grind the rice with water into a white batter.","把米加水磨成白白的米漿。","⚙️","Grind","磨成漿","⚙️ 🥛|spin"],
   ["Steam","蒸","Spread a thin layer on a tray and steam it. It becomes a soft sheet.","把米漿薄薄地鋪在盤子上蒸，變成一張軟軟的粉皮。","♨️","Steam","蒸一蒸","⬜ ♨️|glow"],
   ["Cut","切","Fold the sheets and cut them into long strips.","把粉皮折起來，切成長長的條狀。","🔪","Cut","切條","⬜ 🔪|slide"],
   ["Dry","乾燥","Sell them fresh, or dry them so they keep longer.","可以新鮮賣，也可以弄乾，放得比較久。","☀️","Dry","曬乾","🍜 ☀️|glow"],
   ["Pho","越南河粉","Put them in hot beef soup to make Vietnamese pho!","放進熱熱的牛肉湯裡，就是越南河粉！","🥢","Taste","吃吃看","🍜 😋|bounce"]
  ]
 },
 {
  "id":"ricepaper",
  "e":"⚪",
  "en":"Rice paper",
  "zh":"越南米紙",
  "cat":"ingr",
  "st":[
   ["Rice","米","Rice paper is made from rice, water and a little salt.","越南米紙是用米、水和一點點鹽做的。","🍚","Pour","倒米","🌾 🍚|bounce"],
   ["Batter","米漿","Grind soaked rice with water into a smooth batter.","把泡過水的米加水磨成滑滑的米漿。","⚙️","Grind","磨成漿","⚙️ 🥛|spin"],
   ["Steam","蒸","Spread a very thin layer on a cloth over a pot of steam.","在冒蒸氣的鍋子上鋪一塊布，把米漿抹成很薄很薄的一層。","♨️","Steam","蒸一蒸","⚪ ♨️|glow"],
   ["Lift","拿起來","It cooks in a few seconds. Lift it off with a bamboo stick.","幾秒鐘就熟了，用竹棍把它拿起來。","🥢","Lift","拿起來","⚪ 🥢|slide"],
   ["Sun","曬太陽","Lay the round sheets on bamboo racks. Let them dry in the sun.","把圓圓的米紙放在竹架上，讓太陽曬乾。","☀️","Dry","曬乾","⚪ ⚪ ☀️|glow"],
   ["Dip","沾水","Dip a dry sheet in water. It gets soft, so you can roll spring rolls!","把乾米紙沾一下水，它就變軟，可以捲越南春捲了！","💧","Dip","沾水","⚪ 💧 🌯|squish"]
  ]
 },
 {
  "id":"curry",
  "e":"🍛",
  "en":"Curry powder",
  "zh":"咖哩粉",
  "cat":"ingr",
  "st":[
   ["Spice Plants","香料植物","Curry powder is a mix of many spices. Many grow in hot places like India.","咖哩粉是很多種香料混合的，很多都長在像印度這樣熱熱的地方。","🌱","Plant","種下去","🌱 ☀️|grow"],
   ["Turmeric","薑黃","Turmeric is a root that is bright yellow inside. It makes curry yellow.","薑黃是一種根，裡面是亮黃色的，會讓咖哩變成黃色。","⛏️","Dig","挖出來","🟡 ✨|glow"],
   ["Seeds","種子","Cumin and coriander plants make small seeds that smell nice.","孜然和香菜會結出香香的小種子。","🧺","Pick","採下來","🌿 🟤|bounce"],
   ["Dry","曬乾","Boil the turmeric roots. Then dry the roots and seeds in the sun.","薑黃要先煮過，再和種子一起拿去曬乾。","☀️","Dry","曬乾","🟡 🟤 ☀️|glow"],
   ["Roast","烘","Roast the spices in a hot pan. They smell even better.","把香料放進熱鍋裡烘一烘，變得更香。","🔥","Roast","烘一烘","🍳 🔥|shake"],
   ["Grind","磨粉","Grind each spice into fine powder.","把每種香料都磨成細細的粉。","⚙️","Grind","磨成粉","⚙️ 🟡|spin"],
   ["Mix","混合","Mix the powders together. Now you can cook curry rice!","把各種粉混在一起，就可以煮咖哩飯了！","🥄","Mix","拌一拌","🟡 🟤 ➡️ 🍛|spin"]
  ]
 },
 {
  "id":"ketchup",
  "e":"🍅",
  "en":"Ketchup",
  "zh":"番茄醬",
  "cat":"ingr",
  "st":[
   ["Tomato","番茄","Tomato plants grow in sunny fields. The tomatoes turn bright red.","番茄在陽光充足的田裡長大，變得紅通通的。","☀️","Sunshine","曬太陽","🌱 🍅|grow"],
   ["Pick","採收","Farmers pick the ripe tomatoes and send them to a factory.","農夫採下熟番茄，送到工廠。","🧺","Pick","採下來","🍅 🧺|drop"],
   ["Wash","清洗","Wash the tomatoes and chop them up.","把番茄洗乾淨，再切碎。","💧","Wash","洗一洗","🍅 💧|shake"],
   ["Cook","煮","Cook them in a big pot until they are soft and mushy.","放進大鍋裡煮到軟軟爛爛的。","🔥","Cook","煮一煮","🍲 🍅 🔥|bubble"],
   ["Strain","過濾","Push it through a screen to take out the skins and seeds.","用篩網過濾，把皮和籽去掉。","🥣","Strain","過濾","🍅 ➡️ 🥫|squish"],
   ["Season","調味","Add vinegar, sugar, salt and spices. Cook it until it is thick.","加入醋、糖、鹽和香料，煮到濃濃的。","🧂","Add","加調味","🧂 🍲|bubble"],
   ["Bottle","裝瓶","Fill the bottles. Squeeze some on fries or eggs!","裝進瓶子，擠一點在薯條或蛋上吧！","🧴","Fill","裝瓶","🧴 🍟 😋|drop"]
  ]
 },
 {
  "id":"tortilla",
  "e":"🌮",
  "en":"Tortilla",
  "zh":"墨西哥餅皮",
  "cat":"ingr",
  "st":[
   ["Corn","玉米","Corn tortillas are made from dried corn.","墨西哥玉米餅皮是用曬乾的玉米粒做的。","🌽","Pour","倒玉米","🌽 ☀️|bounce"],
   ["Lime Water","石灰水","Cook the corn in water with a white powder called lime. It is not the fruit!","把玉米和一種叫石灰的白色粉，加水一起煮。","🔥","Cook","煮一煮","🌽 🍲 🔥|bubble"],
   ["Soak","泡一晚","Let it soak all night. The skins come off and the corn gets soft.","泡一整晚，玉米的皮會脫落，玉米也變軟了。","🌙","Wait","等一晚","🌽 💧 🌙|grow"],
   ["Masa","玉米麵團","Wash the corn and grind it into a soft dough called masa.","把玉米洗一洗，磨成軟軟的玉米麵團。","⚙️","Grind","磨一磨","⚙️ 🟡|spin"],
   ["Press","壓扁","Roll a small ball and press it flat and round.","搓一顆小球，把它壓得扁扁圓圓的。","✋","Press","壓扁","🟡 ➡️ 🫓|squish"],
   ["Cook","煎","Cook it on a hot pan for a short time on each side.","放在熱熱的平底鍋上，兩面各煎一下。","🍳","Flip","翻一翻","🫓 🔥|spin"],
   ["Taco","塔可","Fill it to make tacos! Some tortillas are made with wheat flour too.","包上餡料就是塔可！也有用麵粉做的餅皮喔。","🌮","Fill","包起來","🌮 🌮 😋|bounce"]
  ]
 },
 {
  "id":"tapioca",
  "e":"🧋",
  "en":"Tapioca pearls",
  "zh":"珍珠粉圓",
  "cat":"ingr",
  "st":[
   ["Cassava","樹薯","Tapioca pearls come from cassava, a plant with big roots.","珍珠粉圓是用樹薯做的，樹薯有很大的根。","⛏️","Dig","挖出來","🌿 🥔|grow"],
   ["Peel","削皮","Peel off the brown skin and wash the white root.","把咖啡色的皮削掉，把白白的根洗乾淨。","🔪","Peel","削皮","🥔 🔪|slide"],
   ["Starch","澱粉","Grate the roots and mix them with water. White starch sinks to the bottom.","把根磨碎加水，白白的澱粉會沉到底下。","⚙️","Grate","磨碎","🥔 ⚙️ ⚪|drop"],
   ["Powder","樹薯粉","Dry the starch into a fine powder. This is tapioca starch.","把澱粉弄乾，變成細細的粉，叫做樹薯粉。","☀️","Dry","曬乾","⚪ ☀️|glow"],
   ["Dough","麵團","Mix the powder with hot water and brown sugar. Knead it into a dough.","把樹薯粉加熱水和黑糖，揉成麵團。","✋","Knead","揉一揉","⚪ 🟤 ✋|squish"],
   ["Roll","搓圓","Roll the dough into lots of tiny balls.","把麵團搓成很多小小的圓球。","👐","Roll","搓圓圓","🟤 🟤 🟤|bounce"],
   ["Boil","煮","Boil the balls until they are soft and chewy. Add them to bubble tea!","把粉圓煮到軟軟QQ的，加進台灣的珍珠奶茶！","🔥","Boil","煮一煮","🧋 😋|bubble"]
  ]
 },
 {
  "id":"stinkytofu",
  "e":"S:stinkytofu",
  "en":"Stinky tofu",
  "zh":"臭豆腐",
  "cat":"ingr",
  "st":[
   ["Tofu","豆腐","Stinky tofu starts as plain tofu made from soybeans.","臭豆腐一開始是用黃豆做的普通豆腐。","⬜","Get tofu","準備豆腐","S:tofu S:tofu|bounce"],
   ["Brine","滷水","Cooks make a special brine with vegetables, like mustard greens and bamboo shoots.","師傅用芥菜、竹筍這些蔬菜做成特別的滷水。","🥬","Mix","做滷水","🥬 💧|drop"],
   ["Ferment","發酵","Good microbes grow in the brine for many days. It gets very smelly!","好的微生物在滷水裡發酵好多天，味道變得好臭！","⏰","Wait","等一等","💧 🦠 ⏰|bubble"],
   ["Soak","浸泡","Soak the tofu in the brine for a few hours. It takes in the smell.","把豆腐泡進滷水幾個小時，讓它吸飽特別的味道。","💧","Soak","泡一泡","S:tofu 💧|squish"],
   ["Fry","炸","Fry the tofu until the outside is golden and crispy.","把豆腐炸到外面金黃酥脆。","🔥","Fry","炸一炸","S:stinkytofu 🔥|bubble"],
   ["Ready","完成","Serve it with pickled cabbage, cucumber and chili sauce. It smells stinky but tastes yummy!","配上高麗菜做的台式泡菜、小黃瓜和辣椒醬，聞起來臭臭的，吃起來香香的！","😋","Eat","開動","S:wk_stinkytofu 😋|bounce"]
  ]
 },
 {
  "id":"starch",
  "e":"S:starch",
  "en":"Sweet potato starch",
  "zh":"地瓜粉",
  "cat":"ingr",
  "st":[
   ["Sweet Potato","地瓜","Sweet potato starch comes from sweet potatoes grown in the field.","地瓜粉是用田裡種的地瓜做的。","🍠","Dig","挖地瓜","🍠 🍠|bounce"],
   ["Wash","清洗","Wash off the dirt and peel the sweet potatoes.","把地瓜的泥土洗乾淨，再削掉皮。","💦","Wash","洗乾淨","🍠 💦|shake"],
   ["Grind","磨碎","Grind them with water into a mushy mix.","加水把地瓜磨成糊糊的漿。","⚙️","Grind","磨碎","⚙️ 🍠|spin"],
   ["Strain","過濾","Strain it through a cloth. White starchy water comes out.","用布過濾，流出白白的地瓜漿水。","🧺","Strain","過濾","💧 ⚪|drop"],
   ["Settle","沉澱","Wait. The white starch sinks to the bottom. Pour off the water.","等一等，白色的粉會沉到底下，再把上面的水倒掉。","⏰","Wait","等一等","⚪ ⏰|grow"],
   ["Dry","曬乾","Dry the starch in the sun and break it into powder. It makes fried chicken crispy!","把粉曬乾、敲成粉末，炸雞排和鹽酥雞就會酥酥的！","☀️","Dry","曬乾","☀️ S:starch|glow"]
  ]
 },
 {
  "id":"bokchoy",
  "e":"S:bokchoy",
  "en":"Bok choy",
  "zh":"小白菜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Bok choy grows from tiny round seeds. It grows fast in cool weather.","小白菜是從小小圓圓的種子長出來的，天氣涼涼的時候長得很快。","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","發芽","Little green leaves pop up in a few days.","幾天後就冒出綠綠的小葉子。","💧","Water","澆水","🌱 💧|grow"],
   ["Leaves","葉子","The leaves grow big. The stems are white and juicy.","葉子越長越大，莖白白的、水水的。","☀️","Sunshine","曬太陽","S:bokchoy ☀️|grow"],
   ["Pick","採收","After about one month, farmers cut the whole plant.","大約一個月，農夫就把整棵割下來。","🔪","Cut","割下來","🔪 S:bokchoy|slide"],
   ["Wash","清洗","Wash off the dirt and tie them in bunches.","洗掉泥土，綁成一把一把。","💦","Wash","洗乾淨","S:bokchoy 💦|shake"],
   ["Cook","煮","Stir-fry it with garlic, or add it to oyster omelets and noodle soup!","可以加大蒜炒，或放進蚵仔煎和湯麵裡！","🍳","Cook","炒一炒","🍳 S:bokchoy 😋|bubble"]
  ]
 },
 {
  "id":"olive",
  "e":"🫒",
  "en":"Olives",
  "zh":"橄欖",
  "cat":"ingr",
  "st":[
   ["Tree","樹","Olives grow on olive trees in sunny places like Greece.","橄欖長在橄欖樹上，像希臘這種陽光很多的地方。","☀️","Sunshine","曬太陽","🌳 ☀️|grow"],
   ["Flower","花","In spring, olive trees grow lots of tiny flowers.","春天，橄欖樹會開出好多小小的花。","🌼","Bloom","開花","🌳 🌼|grow"],
   ["Fruit","果實","Small green olives grow. Some turn dark purple or black.","長出小小的綠橄欖，有些會慢慢變成深紫色或黑色。","⏰","Wait","等一等","🫒 🫒|grow"],
   ["Pick","採收","Farmers shake the branches and catch the olives in big nets.","農夫搖一搖樹枝，用大網子接住掉下來的橄欖。","🧺","Shake","搖一搖","🌳 🫒|shake"],
   ["Soak","浸泡","Fresh olives taste very bitter. Soak them in salty water for weeks.","剛摘的橄欖非常苦，要泡在鹽水裡好幾個星期。","💧","Soak","泡一泡","🫒 💧 🧂|drop"],
   ["Press","壓榨","Some olives are crushed and pressed to make olive oil.","有些橄欖會被壓碎，榨出橄欖油。","⚙️","Press","榨一榨","🫒 🫗|squish"],
   ["Ready","完成","Put olives on pizza and salad, or dip bread in olive oil!","橄欖可以放在披薩和沙拉上，也可以拿麵包沾橄欖油吃！","😋","Eat","開動","🍕 🥗 🫒|bounce"]
  ]
 },
 {
  "id":"cod",
  "e":"S:cod",
  "en":"Cod",
  "zh":"鱈魚",
  "cat":"ingr",
  "st":[
   ["Sea","大海","Cod are fish that live in cold seas in the far north.","鱈魚是住在北方冷冷大海裡的魚。","🌊","Swim","游一游","🌊 S:cod|slide"],
   ["Boat","漁船","Fishing boats sail far out to sea to catch them.","漁船開到很遠的海上去捕鱈魚。","🚢","Sail","出海","🚢 🌊|slide"],
   ["Catch","捕撈","Fishermen pull up big nets full of fish.","漁夫拉起裝滿魚的大漁網。","💪","Pull","拉上來","S:cod S:cod S:cod|bounce"],
   ["Ice","冰","Keep the fish on ice so it stays fresh.","把魚放在冰塊上，保持新鮮。","🧊","Chill","冰起來","S:cod 🧊|glow"],
   ["Fillet","魚片","Workers clean the fish and cut it into white fillets.","工人把魚處理乾淨，切成白白的魚片。","🔪","Cut","切一切","🔪 S:cod|slide"],
   ["Ready","完成","Bake it, steam it, or make crispy fish and chips!","可以烤、可以蒸，也可以做成酥脆的炸魚薯條！","😋","Eat","開動","S:cod 🍟 😋|bounce"]
  ]
 },
 {
  "id":"cassava",
  "e":"S:cassava",
  "en":"Cassava",
  "zh":"樹薯",
  "cat":"ingr",
  "st":[
   ["Stem","莖","Farmers plant pieces of cassava stem in warm places like Brazil.","在巴西這種溫暖的地方，農夫把一小段一小段的樹薯莖插進土裡。","🌱","Plant","種下去","🌱 ☀️|grow"],
   ["Root","根","Big, long roots grow under the ground.","土裡長出又大又長的根。","⏰","Wait","等一等","🌿 S:cassava|grow"],
   ["Dig","挖","After many months, farmers dig up the roots.","過了好幾個月，農夫把根挖出來。","⛏️","Dig","挖出來","⛏️ S:cassava|bounce"],
   ["Peel","削皮","Always peel and cook cassava. Never eat it raw!","樹薯一定要削皮、煮熟才能吃，絕對不能生吃！","🔪","Peel","削皮","🔪 S:cassava|shake"],
   ["Starch","澱粉","Grate it and wash it. The white starch is dried into flour.","把樹薯磨碎、加水洗，留下白色的澱粉，晾乾就是樹薯粉。","⚙️","Grate","磨碎","⚙️ ⚪|spin"],
   ["Pearls","粉圓","Mix the flour with hot water and roll it into little balls.","樹薯粉加熱水揉一揉，搓成小小的圓球，就是粉圓。","👐","Roll","搓圓圓","⚫ ⚫ ⚫|bounce"],
   ["Ready","完成","Cook the pearls for bubble tea! You can also boil or fry the root.","把粉圓煮熟，放進珍珠奶茶！樹薯根也可以煮來吃或炸來吃。","😋","Drink","開喝","🧋 😋|bounce"]
  ]
 },
 {
  "id":"salt",
  "e":"🧂",
  "en":"Salt",
  "zh":"鹽",
  "cat":"ingr",
  "st":[
   ["Sea Water","海水","Sea water is salty. Workers let it flow into flat, shallow pools.","海水是鹹的。工人把海水引進又平又淺的鹽田裡。","🌊","Flow","引海水","🌊 💧|slide"],
   ["Sun","太陽","The hot sun and the wind slowly dry up the water.","熱熱的太陽和風，慢慢把水曬乾。","☀️","Sunshine","曬太陽","☀️ 💧|glow"],
   ["Crystals","結晶","White salt crystals are left behind.","最後留下白白的鹽結晶。","⏰","Wait","等一等","⬜ ✨|grow"],
   ["Rake","耙","Workers rake the salt into big piles.","工人用耙子把鹽耙成一堆一堆。","🧹","Rake","耙一耙","⚪ ⚪ ⚪|slide"],
   ["Pack","包裝","The salt is washed, dried and put into bags.","鹽洗乾淨、弄乾，再裝進袋子裡。","📦","Pack","裝袋","🧂 📦|drop"],
   ["Ready","完成","A little salt makes food tasty. Don't use too much!","加一點點鹽，食物就變好吃，可是不要加太多喔！","😋","Sprinkle","撒一撒","🧂 🍳 😋|shake"]
  ]
 },
 {
  "id":"cherries",
  "e":"🍒",
  "en":"Cherries",
  "zh":"櫻桃",
  "cat":"ingr",
  "st":[
   ["Blossom","花","In spring, cherry trees are covered in flowers.","春天，櫻桃樹開滿了花。","🌸","Bloom","開花","🌸 🌸|grow"],
   ["Bees","蜜蜂","Bees fly from flower to flower and help the fruit grow.","蜜蜂在花朵間飛來飛去，幫忙讓果子長出來。","🐝","Buzz","嗡嗡飛","🐝 🌸|bounce"],
   ["Fruit","果實","Tiny green cherries grow where the flowers were.","花謝了以後，長出小小的綠色櫻桃。","⏰","Wait","等一等","🟢 🟢|grow"],
   ["Red","紅色","In early summer, the cherries turn red and sweet.","到了初夏，櫻桃變紅又變甜。","☀️","Sunshine","曬太陽","🍒|glow"],
   ["Pick","採收","Workers pick them by hand, with the stems on.","工人用手一顆一顆連著梗摘下來。","✋","Pick","摘下來","✋ 🍒|drop"],
   ["Ready","完成","Wash them and eat! Watch out for the hard pit inside.","洗一洗就可以吃了！小心裡面有硬硬的果核喔。","😋","Eat","開動","🍒 😋|bounce"]
  ]
 },
 {
  "id":"lemon",
  "e":"🍋",
  "en":"Lemon",
  "zh":"檸檬",
  "cat":"ingr",
  "st":[
   ["Tree","樹","Lemons grow on lemon trees in warm, sunny places.","檸檬長在檸檬樹上，喜歡溫暖、陽光多的地方。","☀️","Sunshine","曬太陽","🌳 ☀️|grow"],
   ["Flower","花","Lemon trees grow sweet-smelling little flowers.","檸檬樹會開出香香的小花。","🌼","Bloom","開花","🌼 🐝|grow"],
   ["Green","綠色","Little green lemons grow from the flowers.","花謝後，長出小小的綠檸檬。","⏰","Wait","等一等","🟢 🟢|grow"],
   ["Yellow","黃色","Slowly they get big and turn yellow.","它們慢慢長大，變成黃色。","☀️","Sunshine","曬太陽","🍋|glow"],
   ["Pick","採收","Farmers cut them off the tree. Watch out for the sharp thorns!","農夫用剪刀把檸檬剪下來，小心樹上尖尖的刺！","✂️","Cut","剪下來","✂️ 🍋|drop"],
   ["Squeeze","擠","Squeeze a lemon to get the juice. It is very sour!","擠一擠，流出檸檬汁，好酸喔！","✊","Squeeze","擠一擠","🍋 💧|squish"],
   ["Ready","完成","Make lemonade, squeeze it on fish, or bake yummy treats!","可以泡檸檬水、擠在魚上，或做成好吃的甜點！","😋","Drink","開喝","🍋 🥤 😋|bounce"]
  ]
 },
 {
  "id":"crab",
  "e":"🦀",
  "en":"Crab",
  "zh":"螃蟹",
  "cat":"ingr",
  "st":[
   ["Sea","大海","Crabs live in the sea and along the coast. They walk sideways!","螃蟹住在海裡和海邊，走路是橫著走的！","🌊","Walk","橫著走","🦀 🌊|slide"],
   ["Trap","蟹籠","Fishermen put food in crab traps and drop them in the water.","漁夫把餌放進蟹籠，丟進水裡。","🪝","Drop","放下去","🧺 🌊|drop"],
   ["Catch","捕捉","Crabs crawl in to eat, but they can't get out!","螃蟹爬進去吃東西，就出不來了！","⏰","Wait","等一等","🦀 🧺|bounce"],
   ["Pull","拉","Later, the fishermen pull up the traps.","過一段時間，漁夫把蟹籠拉上來。","🚢","Pull","拉上來","🚢 🦀|slide"],
   ["Fresh","新鮮","Keep the crabs alive and fresh. Watch out for their claws!","讓螃蟹活活的，保持新鮮。小心牠的大鉗子！","💧","Keep","養著","🦀 💧|bubble"],
   ["Cook","煮","Steam the crab. Its shell turns bright red!","把螃蟹蒸一蒸，殼會變得紅通通的！","🔥","Steam","蒸一蒸","🦀 🔥|glow"],
   ["Ready","完成","Crack the shell and eat the sweet meat inside!","敲開殼，吃裡面甜甜的蟹肉！","😋","Eat","開動","🦀 😋|bounce"]
  ]
 },
 {
  "id":"squid",
  "e":"🦑",
  "en":"Squid",
  "zh":"魷魚",
  "cat":"ingr",
  "st":[
   ["Sea","大海","Squid live in the sea. They have eight arms and two long tentacles.","魷魚住在海裡，有八隻腳和兩條長長的觸手。","🌊","Swim","游一游","🦑 🌊|slide"],
   ["Lights","燈","At night, fishing boats turn on very bright lights.","晚上，漁船打開好亮好亮的燈。","💡","Light","開燈","🚢 💡|glow"],
   ["Catch","捕撈","Squid swim up to the light, and fishermen catch them.","魷魚游向燈光，漁夫就把牠們抓上來。","🎣","Catch","抓上來","🦑 🎣|bounce"],
   ["Ice","冰","Keep the squid on ice so it stays fresh.","用冰塊冰著，保持新鮮。","🧊","Chill","冰起來","🦑 🧊|glow"],
   ["Clean","清理","Clean the squid and take out the insides.","把魷魚處理乾淨，拿掉內臟。","💦","Clean","洗乾淨","🦑 💦|shake"],
   ["Rings","圈圈","Cut the body into round rings.","把身體切成一圈一圈。","🔪","Cut","切一切","🔪 ⭕|slide"],
   ["Ready","完成","Fry the rings until crispy, or grill a whole squid at the night market!","把魷魚圈炸得酥酥的，或在夜市烤一整隻魷魚！","😋","Eat","開動","🦑 🔥 😋|bounce"]
  ]
 },
 {
  "id":"flatbread",
  "e":"🫓",
  "en":"Flatbread",
  "zh":"烤餅",
  "cat":"ingr",
  "st":[
   ["Flour","麵粉","Flatbread is made from flour, water and a pinch of salt.","烤餅是用麵粉、水和一點點鹽做的。","🌾","Pour","倒進去","🌾 💧 🧂|drop"],
   ["Knead","揉","Mix it and knead it into a soft dough.","攪一攪、揉一揉，變成軟軟的麵團。","👐","Knead","揉一揉","👐 ⚪|squish"],
   ["Rest","休息","Cover the dough and let it rest.","把麵團蓋起來，讓它休息一下。","⏰","Wait","等一等","⚪ ⏰|grow"],
   ["Roll","擀","Roll it out flat and round.","用擀麵棍擀成又平又圓的餅皮。","🪵","Roll","擀一擀","🪵 ⚪|slide"],
   ["Bake","烤","Cook it on a very hot pan. It puffs up and gets brown spots!","放在很燙的鍋子上烤，它會鼓起來，還有咖啡色的小斑點！","🔥","Bake","烤一烤","🫓 🔥|grow"],
   ["Ready","完成","Tear it and dip it, or wrap it around yummy fillings!","撕一塊沾醬吃，或包著好吃的餡料！","😋","Eat","開動","🫓 😋|bounce"]
  ]
 },
 {
  "id":"lamb",
  "e":"S:lamb",
  "en":"Lamb",
  "zh":"羊肉",
  "cat":"ingr",
  "st":[
   ["Grassland","草原","Sheep eat grass on wide, green grasslands, like in Mongolia.","綿羊在又大又綠的草原上吃草，像蒙古就有很多。","🌿","Eat grass","吃草","🐑 🐑 🌿|grow"],
   ["Shepherd","牧羊人","Shepherds and their dogs keep the sheep together.","牧羊人和牧羊犬一起顧好羊群。","🐕","Herd","趕羊","🧑‍🌾 🐕 🐑|slide"],
   ["Meat","肉","Lamb is the meat of young sheep. A butcher gets it ready.","小羊的肉叫做羔羊肉，肉販會把肉處理好。","🔪","Prepare","處理","🐑 ➡️ S:lamb|slide"],
   ["Chops","羊排","The butcher cuts the meat into chops and small pieces.","肉販把肉切成一塊塊羊排和小肉塊。","🔪","Cut","切一切","🔪 S:lamb|slide"],
   ["Cold","冷藏","Keep the meat cold so it stays fresh.","把肉冰起來，保持新鮮。","🧊","Chill","冰起來","S:lamb 🧊|glow"],
   ["Ready","完成","Grill lamb over a fire, or cook it in a warm soup!","羊肉可以放在火上烤，也可以煮成暖暖的湯！","😋","Eat","開動","S:lamb 🔥 🍲 😋|bounce"]
  ]
 },
 {
  "id":"barley",
  "e":"S:barley",
  "en":"Highland barley",
  "zh":"青稞",
  "cat":"ingr",
  "st":[
   ["Mountains","高山","Highland barley grows high up in the cold mountains of Tibet.","青稞長在西藏又高又冷的山上。","🌱","Grow","長大","🏔️ 🌱|grow"],
   ["Ears","穗","The plants grow ears of grain with long whiskers.","青稞長出一串串穗，上面有長長的鬚。","⏰","Wait","等一等","S:barley S:barley|grow"],
   ["Harvest","收割","In autumn, farmers cut the ripe, golden barley.","秋天，農夫把金黃成熟的青稞割下來。","✂️","Cut","割下來","🧑‍🌾 S:barley|slide"],
   ["Roast","炒","Roast the grains in a hot pan until they smell good.","把青稞粒放進熱鍋裡炒，炒到香香的。","🔥","Roast","炒一炒","🔥 S:barley|shake"],
   ["Grind","磨粉","Grind the roasted grains into flour. It is called tsampa.","把炒好的青稞磨成粉，這就是糌粑。","⚙️","Grind","磨成粉","⚙️ S:barley ⚪|spin"],
   ["Ready","完成","Mix tsampa with butter tea and squeeze it into little balls to eat!","糌粑加一點酥油茶拌一拌，捏成小團來吃！","😋","Eat","開動","🍵 👐 😋|bounce"]
  ]
 },
 {
  "id":"chickpea",
  "e":"S:chickpea",
  "en":"Chickpeas",
  "zh":"鷹嘴豆",
  "cat":"ingr",
  "st":[
   ["Plant","植物","Chickpeas grow on small, bushy plants in warm, dry places.","鷹嘴豆長在矮矮的小植物上，喜歡溫暖乾燥的地方。","🌱","Grow","長大","🌿 ☀️|grow"],
   ["Pods","豆莢","Little pods grow. Each pod has one or two beans inside.","長出小小的豆莢，每個豆莢裡有一兩顆豆子。","⏰","Wait","等一等","🫛 S:chickpea|grow"],
   ["Dry","曬乾","Farmers pick the beans and dry them in the sun.","農夫把豆子採下來，放在太陽下曬乾。","☀️","Dry","曬乾","☀️ S:chickpea|glow"],
   ["Soak","浸泡","At home, soak the dry chickpeas in water all night.","在家裡，把乾的鷹嘴豆泡在水裡一整晚。","💧","Soak","泡一泡","S:chickpea 💧 🌙|drop"],
   ["Cook","煮","Cook them in a pot until they are soft.","放進鍋子裡煮，煮到軟軟的。","🔥","Boil","煮一煮","🍲 S:chickpea 🔥|bubble"],
   ["Mash","壓成泥","Mash them with sesame paste to make hummus.","加芝麻醬一起壓成泥，就是鷹嘴豆泥。","🥄","Mash","壓一壓","S:chickpea 🥣|squish"],
   ["Ready","完成","Dip bread in hummus, or fry little balls called falafel!","拿餅沾鷹嘴豆泥吃，也可以炸成小球，叫做「法拉費」！","😋","Eat","開動","🫓 🧆 😋|bounce"]
  ]
 },
 {
  "id":"oats",
  "e":"S:oats",
  "en":"Oats",
  "zh":"燕麥",
  "cat":"ingr",
  "st":[
   ["Farm","農田","Oats grow on farms in cool places, like Scotland.","燕麥長在涼涼的地方的農田裡，像蘇格蘭。","🌱","Plant","種下去","🌱 ☁️|grow"],
   ["Grains","穀粒","The tall plants grow little grains that hang down.","燕麥長得高高的，小小的穀粒垂下來。","⏰","Wait","等一等","S:oats S:oats|grow"],
   ["Harvest","收割","When the grains turn golden, farmers harvest them with big machines.","穀粒變金黃色，農夫就開大機器來收割。","🚜","Harvest","收割","🚜 S:oats|slide"],
   ["Hull","去殼","A machine takes off the hard outside shells.","機器把外面硬硬的殼去掉。","⚙️","Hull","去殼","⚙️ S:oats|shake"],
   ["Flakes","燕麥片","Steam the oats and press them flat into oat flakes.","把燕麥蒸一蒸，再壓成扁扁的燕麥片。","👐","Press","壓扁","⚙️ S:oats|squish"],
   ["Ready","完成","Cook oats with milk to make warm, soft porridge!","燕麥片加牛奶煮一煮，就是暖暖的燕麥粥！","😋","Eat","開動","🥣 🥛 😋|bounce"]
  ]
 },
 {
  "id":"ginger",
  "e":"S:ginger",
  "en":"Ginger",
  "zh":"薑",
  "cat":"ingr",
  "st":[
   ["Warm","溫暖","Ginger grows in warm, rainy places, like Taiwan and India.","薑長在溫暖又多雨的地方，像台灣和印度。","🌧️","Rain","下雨","🌿 🌧️ ☀️|grow"],
   ["Underground","土裡","The part we eat grows under the ground. It is a stem, not a root!","我們吃的部分長在土裡。它其實是莖，不是根喔！","⏰","Wait","等一等","🌿 S:ginger|grow"],
   ["Dig","挖","Farmers dig the ginger out of the ground.","農夫把薑從土裡挖出來。","⛏️","Dig","挖出來","⛏️ S:ginger|bounce"],
   ["Wash","洗","Wash off the dirt with water.","用水把泥土洗乾淨。","💧","Wash","洗一洗","S:ginger 💧|drop"],
   ["Slice","切片","Slice it thin. It smells strong and tastes warm and spicy.","切成薄片。薑的味道很香，吃起來暖暖辣辣的。","🔪","Slice","切一切","🔪 S:ginger|slide"],
   ["Ready","完成","Put ginger in soup, tea and stir-fries!","薑可以放進湯、茶和炒菜裡！","😋","Cook","開動","🍲 🍵 😋|bounce"]
  ]
 },
 {
  "id":"mint",
  "e":"S:mint",
  "en":"Mint",
  "zh":"薄荷",
  "cat":"ingr",
  "st":[
   ["Plant","植物","Mint is a leafy green plant. It grows very fast!","薄荷是綠色的葉子植物，長得超級快！","🌱","Grow","長大","🌱 S:mint|grow"],
   ["Smell","聞","Rub a leaf and smell it. It smells fresh and cool!","搓一搓葉子聞聞看，好清涼的味道！","👃","Smell","聞一聞","S:mint 👃|glow"],
   ["Pick","摘","Pick the leaves off the top of the plant.","把上面的葉子摘下來。","🤏","Pick","摘下來","🤏 S:mint|bounce"],
   ["Wash","洗","Wash the leaves in clean water.","用乾淨的水把葉子洗一洗。","💧","Wash","洗一洗","S:mint 💧|drop"],
   ["Dry","曬乾","Some leaves are dried in the sun to use later.","有些葉子會曬乾，留著以後用。","☀️","Dry","曬乾","S:mint ☀️|glow"],
   ["Ready","完成","Make hot mint tea or a cold, fresh drink!","泡一杯熱薄荷茶，或做成冰涼的飲料！","😋","Drink","開喝","🍵 🥤 😋|bounce"]
  ]
 },
 {
  "id":"papaya",
  "e":"S:papaya",
  "en":"Papaya",
  "zh":"木瓜",
  "cat":"ingr",
  "st":[
   ["Tree","樹","Papaya trees are tall and thin, with big leaves on top.","木瓜樹又高又瘦，大大的葉子長在最上面。","☀️","Sunshine","曬太陽","🌴 ☀️|grow"],
   ["Fruit","果實","The fruits hang right under the leaves, close to the trunk.","木瓜就掛在葉子下面，緊緊靠著樹幹。","⏰","Wait","等一等","🌴 S:papaya|grow"],
   ["Ripe","成熟","Green papayas slowly turn yellow and orange.","綠綠的木瓜，慢慢變成黃色和橘色。","⏰","Wait","等一等","🟢 ➡️ S:papaya|glow"],
   ["Pick","採收","Farmers pick them gently so they do not get bruised.","農夫輕輕地摘下來，不讓木瓜碰傷。","🤲","Pick","摘下來","🧺 S:papaya|bounce"],
   ["Cut","切開","Cut it open and scoop out the black seeds.","把木瓜切開，挖掉黑黑的籽。","🔪","Cut","切一切","🔪 S:papaya ⚫|slide"],
   ["Ready","完成","Eat it fresh, or blend it with milk to make papaya milk!","可以直接吃，也可以加牛奶打成木瓜牛奶！","😋","Drink","開喝","S:papaya 🥛 😋|bounce"]
  ]
 },
 {
  "id":"wintermelon",
  "e":"S:wintermelon",
  "en":"Winter melon",
  "zh":"冬瓜",
  "cat":"ingr",
  "st":[
   ["Vine","藤蔓","Winter melons grow on long vines in the summer.","冬瓜長在長長的藤蔓上，夏天結出果實。","☀️","Grow","長大","🌿 ☀️|grow"],
   ["Big","大大的","The melons grow very big and heavy!","冬瓜長得又大又重！","⏰","Wait","等一等","S:wintermelon S:wintermelon|grow"],
   ["Powder","白粉","The skin gets a white powder on it, like frost.","冬瓜皮上會長出一層白白的粉，好像結了霜。","✨","Look","看一看","S:wintermelon ❄️|glow"],
   ["Keep","保存","Winter melons keep for a long time, even until winter!","冬瓜可以放很久，甚至可以放到冬天！","📦","Keep","放著","S:wintermelon ⛄|glow"],
   ["Cut","切塊","Peel it, take out the seeds and cut it into pieces.","削皮、去籽，再切成一塊一塊。","🔪","Cut","切一切","🔪 S:wintermelon|slide"],
   ["Cook","熬煮","Cook it slowly with brown sugar until it turns dark brown.","加黑糖慢慢熬煮，煮到變成深咖啡色。","🔥","Cook","煮一煮","🍲 S:wintermelon 🟫|bubble"],
   ["Ready","完成","Add water and ice to make sweet winter melon tea!","加水和冰塊，就是甜甜的冬瓜茶！","😋","Drink","開喝","🥤 🧊 😋|bounce"]
  ]
 },
 {
  "id":"sugarcane",
  "e":"S:sugarcane",
  "en":"Sugarcane",
  "zh":"甘蔗",
  "cat":"ingr",
  "st":[
   ["Grass","草","Sugarcane is a giant grass. It grows tall in warm, sunny places.","甘蔗其實是一種超大的草，在溫暖、陽光多的地方長得高高的。","🌱","Grow","長大","S:sugarcane ☀️|grow"],
   ["Juice","汁","Its thick stalks are full of sweet juice.","粗粗的莖裡面裝滿甜甜的汁。","⏰","Wait","等一等","S:sugarcane 💧|glow"],
   ["Cut","砍","Farmers cut the tall stalks near the ground.","農夫從靠近地面的地方把高高的甘蔗砍下來。","🔪","Cut","砍下來","🧑‍🌾 S:sugarcane|slide"],
   ["Peel","削皮","Peel off the hard skin.","把硬硬的外皮削掉。","🔪","Peel","削皮","🔪 S:sugarcane|shake"],
   ["Press","榨汁","Push the stalks through a machine that squeezes out the juice.","把甘蔗送進機器裡，壓出甘蔗汁。","⚙️","Press","榨一榨","⚙️ S:sugarcane 💧|squish"],
   ["Sugar","糖","Boil the juice for a long time to make sugar and candy.","甘蔗汁煮很久很久，就能做成糖和糖果。","🔥","Boil","煮一煮","🔥 🍬|bubble"],
   ["Ready","完成","Drink fresh sugarcane juice, or chew a piece of cane!","喝一杯新鮮甘蔗汁，或是啃一段甘蔗！","😋","Drink","開喝","🥤 S:sugarcane 😋|bounce"]
  ]
 },
 {
  "id":"dates",
  "e":"S:dates",
  "en":"Dates",
  "zh":"椰棗",
  "cat":"ingr",
  "st":[
   ["Oasis","綠洲","Date palms grow in the desert, near water, in places like Egypt.","椰棗樹長在沙漠裡有水的地方，像埃及。","☀️","Sunshine","曬太陽","🏜️ 🌴 💧|grow"],
   ["Bunch","一串串","Big bunches of dates hang under the leaves.","一大串一大串的椰棗掛在葉子下面。","⏰","Wait","等一等","🌴 S:dates|grow"],
   ["Pick","採收","Farmers climb up the tall trees to pick them.","農夫爬上高高的樹去採椰棗。","🧺","Pick","摘下來","🧗 🌴|bounce"],
   ["Dry","曬乾","Lay the dates in the hot sun to dry.","把椰棗放在大太陽下曬乾。","☀️","Dry","曬乾","☀️ S:dates|glow"],
   ["Sweet","甜甜的","Dried dates get soft, sticky and very sweet.","曬乾的椰棗變得軟軟、黏黏，而且好甜。","✨","Taste","嚐一嚐","S:dates ✨|glow"],
   ["Ready","完成","Eat them as a snack, or blend them into a milkshake!","當點心吃，或打成椰棗奶昔！","😋","Eat","開動","S:dates 🥤 😋|bounce"]
  ]
 },
 {
  "id":"coconut",
  "e":"🥥",
  "en":"Coconut",
  "zh":"椰子",
  "cat":"ingr",
  "st":[
   ["Palm","椰子樹","Coconut palms grow by the sea in warm places.","椰子樹長在溫暖的海邊。","☀️","Sunshine","曬太陽","🌴 🌊 ☀️|grow"],
   ["Bunch","一串串","Coconuts grow in big bunches way up at the top.","椰子一大串一大串，長在樹的最上面。","⏰","Wait","等一等","🌴 🥥|grow"],
   ["Pick","採收","Workers climb up, or use long poles to get them down.","工人爬上樹，或用長長的竿子把椰子弄下來。","🧗","Climb","爬上去","🧗 🌴 🥥|drop"],
   ["Water","椰子水","Young coconuts are full of sweet coconut water to drink.","年輕的椰子裡面裝滿甜甜的椰子水，可以喝。","🥤","Sip","喝一喝","🥥 💧|glow"],
   ["Flesh","椰肉","Older coconuts have thick, white flesh inside.","比較老的椰子，裡面有厚厚白白的椰肉。","🔨","Crack","敲開","🥥 ⚪|glow"],
   ["Milk","椰奶","Grate the white flesh and squeeze it to get coconut milk.","把白色椰肉刨碎，擠一擠就有椰奶。","👐","Squeeze","擠一擠","🥥 ⚙️ 🥛|squish"],
   ["Ready","完成","Drink coconut water, or cook curry and desserts with coconut milk!","喝椰子水，或用椰奶煮咖哩和甜點！","😋","Eat","開動","🥥 🍛 😋|bounce"]
  ]
 },
 {
  "id":"lobster",
  "e":"🦞",
  "en":"Lobster",
  "zh":"龍蝦",
  "cat":"ingr",
  "st":[
   ["Sea Floor","海底","Lobsters live on the rocky sea floor.","龍蝦住在海底的岩石之間。","🌊","Crawl","爬一爬","🌊 🪨 🦞|slide"],
   ["Claws","大鉗子","Many lobsters have two big claws. Careful, they pinch!","很多龍蝦有兩隻大鉗子，小心會夾人喔！","✋","Careful","小心","🦞 ⚠️|shake"],
   ["Trap","龍蝦籠","Fishers drop cages called lobster traps into the sea.","漁夫把叫做龍蝦籠的籠子放進海裡。","⬇️","Drop","放下去","🧺 🌊|drop"],
   ["Boat","漁船","Later, they pull the traps up onto the boat.","過一陣子，再把籠子拉上船。","💪","Pull","拉上來","🚢 🧺 🦞|bounce"],
   ["Cold","冰涼","Keep the lobsters alive in cold sea water.","把龍蝦養在冰涼的海水裡，讓牠們活著。","🧊","Chill","冰起來","🦞 💧 🧊|glow"],
   ["Red","變紅","When lobster is cooked, its shell turns bright red!","龍蝦煮熟以後，殼會變成紅通通的！","🔥","Cook","煮一煮","🔥 🦞|glow"],
   ["Ready","完成","Crack the shell and eat the soft white meat!","把殼剝開，吃裡面白白嫩嫩的肉！","😋","Eat","開動","🦞 🍽️ 😋|bounce"]
  ]
 },
 {
  "id":"clam",
  "e":"S:clam",
  "en":"Clams",
  "zh":"蛤蜊",
  "cat":"ingr",
  "st":[
   ["Sand","沙子","Clams live buried in the sand at beaches and mud flats.","蛤蜊躲在海邊和潮間帶的沙子裡。","🏖️","Hide","躲起來","🏖️ S:clam|slide"],
   ["Dig","挖","At low tide, the water goes out. People dig clams up.","退潮的時候海水退了，大家就來挖蛤蜊。","⛏️","Dig","挖出來","⛏️ S:clam|bounce"],
   ["Farm","養殖","In Taiwan, many clams grow in farm ponds by the sea.","在台灣，很多蛤蜊是在海邊的養殖池長大的。","⏰","Wait","等一等","🌊 S:clam S:clam|grow"],
   ["Soak","吐沙","Soak them in salty water. They spit out the sand!","把蛤蜊泡在鹽水裡，牠們會把沙吐出來！","💧","Soak","泡一泡","S:clam 💧 🧂|drop"],
   ["Cook","煮","Cook them until the shells pop open. Throw away any that stay closed.","煮到殼打開就熟了。煮完還沒打開的不要吃。","🔥","Boil","煮一煮","🍲 S:clam 🔥|bubble"],
   ["Ready","完成","Make clam soup with ginger, or cook clams with pasta!","煮一碗薑絲蛤蜊湯，或做成蛤蜊義大利麵！","😋","Eat","開動","🍲 🍝 😋|bounce"]
  ]
 },
 {
  "id":"octopus",
  "e":"🐙",
  "en":"Octopus",
  "zh":"章魚",
  "cat":"ingr",
  "st":[
   ["Sea","大海","Octopuses live in the sea. They have eight arms!","章魚住在海裡，有八隻腳！","🌊","Swim","游一游","🌊 🐙|slide"],
   ["Suckers","吸盤","Each arm has many round suckers for grabbing things.","每隻腳上有很多圓圓的吸盤，可以抓東西。","✋","Grab","抓一抓","🐙 ⭕|glow"],
   ["Pots","章魚壺","Octopuses love to hide, so fishers drop pots into the sea.","章魚很愛躲起來，所以漁夫把壺放進海裡。","⬇️","Drop","放下去","🏺 🌊|drop"],
   ["Catch","捕撈","An octopus crawls inside to hide. Then the pots are pulled up.","章魚爬進壺裡躲著，漁夫再把壺拉上來。","💪","Pull","拉上來","🏺 🐙|bounce"],
   ["Clean","清洗","Wash the octopus and clean it well.","把章魚洗乾淨、處理好。","💧","Wash","洗一洗","🐙 💧|drop"],
   ["Boil","煮","Boil it until it is soft.","放進鍋裡煮，煮到軟軟的。","🔥","Boil","煮一煮","🍲 🐙 🔥|bubble"],
   ["Ready","完成","Slice it into a salad, or grill it with sauce!","切片拌進沙拉，或刷上醬汁烤來吃！","😋","Eat","開動","🐙 🥗 🔥 😋|bounce"]
  ]
 },
 {
  "id":"blueberry",
  "e":"S:blueberry",
  "en":"Blueberries",
  "zh":"藍莓",
  "cat":"ingr",
  "st":[
   ["Bush","藍莓樹叢","Blueberries grow on bushes, about as tall as you!","藍莓長在矮矮的樹叢上，大概跟你一樣高！","🌱","Plant","種下去","🌱 🌿|grow"],
   ["Flower","花","In spring, little white flowers open. They look like tiny bells.","春天開出小白花，看起來像小鈴鐺。","🐝","Buzz","傳花粉","🌿 🐝|bounce"],
   ["Green","綠果子","The flowers turn into small green berries. They are still sour.","花謝了，長出綠綠的小果子，這時候還很酸。","⏰","Wait","等一等","🌿 🟢 🟢|grow"],
   ["Blue","變藍","The sun turns them from green to pink to blue.","太陽把它們從綠色曬成粉紅色，再變成藍色。","☀️","Sunshine","曬太陽","☀️ S:blueberry|glow"],
   ["Pick","採收","Farmers pick the ripe blueberries. The white powder on them is natural.","農夫把成熟的藍莓摘下來。上面白白的粉是天然的。","🤏","Pick","摘下來","🤏 S:blueberry 🧺|bounce"],
   ["Ready","完成","Wash them and eat! Many pets can have one or two as well.","洗一洗就能吃！很多寵物也可以吃一兩顆。","😋","Eat","開動","💧 S:blueberry 😋|bounce"]
  ]
 },
 {
  "id":"cantaloupe",
  "e":"S:cantaloupe",
  "en":"Cantaloupe",
  "zh":"哈密瓜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Melon seeds go into warm, sandy soil.","把瓜的種子種在溫暖的沙土裡。","🌱","Plant","種下去","🌱|grow"],
   ["Vine","藤蔓","A long vine grows along the ground.","長長的藤蔓沿著地上爬。","💧","Water","澆水","🌿 🌿 💧|grow"],
   ["Flower","花","Yellow flowers open, and bees visit them.","開出黃色的花，蜜蜂飛來拜訪。","🐝","Buzz","傳花粉","🌼 🐝|bounce"],
   ["Net","網紋","The melon gets big. Lines like a net grow on its skin.","瓜越長越大，皮上長出像網子一樣的紋路。","☀️","Sunshine","曬太陽","🍈 ☀️|grow"],
   ["Smell","聞一聞","A ripe melon smells sweet. Farmers pick it then.","成熟的瓜聞起來甜甜的，這時候就可以採收。","👃","Smell","聞一聞","🍈 👃|glow"],
   ["Ready","完成","Cut it open, take out the seeds, and enjoy the orange fruit!","切開、挖掉籽，享用橘色的果肉！","🔪","Cut","切開","🔪 S:cantaloupe 😋|bounce"]
  ]
 },
 {
  "id":"greenbean",
  "e":"S:greenbean",
  "en":"Green beans",
  "zh":"四季豆",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Bean seeds are big and easy to plant.","豆子的種子大大的，很好種。","🌱","Plant","種下去","🫘 🌱|grow"],
   ["Climb","往上爬","The vine climbs up a pole, round and round.","藤蔓繞著竿子，一圈一圈往上爬。","🧗","Climb","爬上去","🌿 🌿|grow"],
   ["Flower","花","Small white or purple flowers open.","開出白色或紫色的小花。","🐝","Buzz","傳花粉","🌸 🐝|bounce"],
   ["Pods","豆莢","Long green pods hang down from the vine.","一條條長長的綠豆莢，從藤蔓上垂下來。","💧","Water","澆水","🌿 S:greenbean|grow"],
   ["Pick","採收","Pick them young, when they snap. Snap!","趁嫩的時候摘下來，一折就斷，啪！","✋","Snap","折斷","✋ S:greenbean|shake"],
   ["Ready","完成","Cook green beans well before you eat them.","四季豆一定要煮熟才能吃喔。","🔥","Cook","煮一煮","🍳 S:greenbean 😋|bubble"]
  ]
 },
 {
  "id":"zucchini",
  "e":"S:zucchini",
  "en":"Zucchini",
  "zh":"櫛瓜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Zucchini seeds are flat and white.","櫛瓜的種子扁扁的、白白的。","🌱","Plant","種下去","🌱|grow"],
   ["Leaves","大葉子","The plant grows huge leaves, like umbrellas.","長出很大的葉子，像雨傘一樣。","💧","Water","澆水","🌿 ☂️|grow"],
   ["Flower","花","Big yellow flowers open in the morning.","早上開出大大的黃花。","🐝","Buzz","傳花粉","🌼 🐝|bounce"],
   ["Grow","長大","Behind the flower, a little zucchini grows very fast.","花的後面長出小櫛瓜，長得很快。","☀️","Sunshine","曬太陽","🌼 S:zucchini|grow"],
   ["Cut","採收","Farmers cut it while it is small and soft.","農夫趁它還小、還嫩的時候剪下來。","✂️","Cut","剪下來","✂️ S:zucchini|slide"],
   ["Ready","完成","It looks like a cucumber, but it is a kind of squash!","它看起來像小黃瓜，其實是南瓜的親戚！","😋","Eat","開動","S:zucchini 🍳 😋|bounce"]
  ]
 },
 {
  "id":"kale",
  "e":"S:kale",
  "en":"Kale",
  "zh":"羽衣甘藍",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Kale grows from tiny round seeds.","羽衣甘藍是從小小的圓種子長出來的。","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","小苗","Little leaves come up. Give them some water.","冒出小小的葉子，幫它澆澆水。","💧","Water","澆水","🌱 💧|grow"],
   ["Curly","捲捲葉","The leaves grow big and curly, like lace.","葉子越長越大，邊邊捲捲的，像蕾絲。","☀️","Sunshine","曬太陽","S:kale ☀️|grow"],
   ["Cold","天氣變冷","Kale likes cold weather. It gets sweeter!","羽衣甘藍喜歡冷天，天氣冷會變得更甜！","❄️","Cool","變涼","S:kale ❄️|glow"],
   ["Pick","採收","Pick the outside leaves. New leaves keep growing in the middle.","先摘外面的葉子，中間會一直長出新葉子。","✋","Pick","摘下來","✋ S:kale|bounce"],
   ["Ready","完成","Make a salad or a green smoothie!","可以做沙拉，或打成綠色果昔！","🥗","Mix","拌一拌","S:kale 🥗 😋|bounce"]
  ]
 },
 {
  "id":"cilantro",
  "e":"S:cilantro",
  "en":"Cilantro",
  "zh":"香菜",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Cilantro seeds are little round balls.","香菜的種子是一顆顆小圓球。","🌱","Plant","種下去","🌱|grow"],
   ["Sprout","發芽","Thin stems come up in about a week or two.","大約一兩個星期，就冒出細細的莖。","💧","Water","澆水","🌱 💧|grow"],
   ["Leaves","葉子","The leaves have pretty edges, like little hands.","葉子的邊邊很漂亮，像小小的手。","☀️","Sunshine","曬太陽","S:cilantro ☀️|grow"],
   ["Smell","聞一聞","It has a strong smell. Some people love it, and some do not!","味道很特別，有人超愛，有人不敢吃！","👃","Smell","聞一聞","S:cilantro 👃|glow"],
   ["Pick","採收","Farmers pull it up and wash off the soil.","農夫把它拔起來，洗掉泥土。","💦","Wash","洗乾淨","S:cilantro 💦|shake"],
   ["Ready","完成","Put a little on noodles and soup. Rabbits like it too!","撒一點在麵和湯上面。兔子也喜歡吃！","😋","Eat","開動","S:cilantro 🍜 🐰|bounce"]
  ]
 },
 {
  "id":"quinoa",
  "e":"S:quinoa",
  "en":"Quinoa",
  "zh":"藜麥",
  "cat":"ingr",
  "st":[
   ["Mountain","高山","Quinoa first came from high mountains in South America.","藜麥最早來自南美洲的高山。","⛰️","Climb","爬上去","⛰️ 🌱|grow"],
   ["Plant","植物","It grows tall. Taiwan has its own colorful kind, called djulis.","它長得很高。台灣也有自己的彩色品種，叫做紅藜。","💧","Water","澆水","🌿 🌿|grow"],
   ["Colors","變顏色","The tops turn red, orange and yellow.","上面的穗會變成紅色、橘色和黃色。","☀️","Sunshine","曬太陽","🌾 ☀️|glow"],
   ["Dry","曬乾","Farmers cut the tops and dry them in the sun.","農夫把穗剪下來，放在太陽下曬乾。","✂️","Cut","剪下來","✂️ 🌾 ☀️|slide"],
   ["Wash","洗","Shake out the tiny seeds and wash them well.","把小小的種子抖下來，好好洗乾淨。","💦","Wash","洗一洗","S:quinoa 💦|shake"],
   ["Ready","完成","Cook it like rice. Each seed grows a little tail!","像煮飯一樣煮熟，每一顆都會長出小尾巴！","🔥","Cook","煮一煮","🍲 S:quinoa 😋|bubble"]
  ]
 },
 {
  "id":"turkey",
  "e":"S:turkey",
  "en":"Turkey meat",
  "zh":"火雞肉",
  "cat":"ingr",
  "st":[
   ["Farm","農場","Turkeys are big birds that live on farms.","火雞是住在農場的大鳥。","🦃","Gobble","咕嚕咕嚕","🦃 🌾|bounce"],
   ["Eat","吃東西","They eat corn, seeds and grass.","牠們吃玉米、種子和青草。","🌽","Feed","餵一餵","🌽 🦃|bounce"],
   ["Grow","長大","A turkey can grow heavier than a small child!","火雞可以長得比小小孩還重！","⏰","Wait","等一等","🦃 🦃|grow"],
   ["Meat","肉","The meat is kept clean and cold, and sent to the store.","肉要保持乾淨、冰涼，再送到商店。","❄️","Cool","冰起來","🥩 ❄️ 🛒|slide"],
   ["Cook","煮熟","Cook it all the way through. Chiayi in Taiwan is famous for turkey rice!","一定要整塊煮熟。台灣的嘉義最有名的就是火雞肉飯！","🔥","Cook","煮一煮","🔥 S:turkey|glow"],
   ["Ready","完成","Many families eat turkey at Christmas and Thanksgiving.","很多家庭在聖誕節和感恩節吃火雞。","😋","Eat","開動","S:turkey 🎄 😋|bounce"]
  ]
 },
 {
  "id":"hay",
  "e":"🌾",
  "en":"Hay",
  "zh":"乾草",
  "cat":"ingr",
  "st":[
   ["Grass","草","Hay starts as tall green grass.","乾草本來是高高的青草。","🌱","Grow","長大","🌱 🌿 🌿|grow"],
   ["Cut","割草","A farmer cuts the grass on a sunny day.","農夫挑一個大晴天割草。","🚜","Cut","割下來","🚜 🌿|slide"],
   ["Dry","曬乾","The sun dries the grass for a few days.","太陽把草曬個幾天，就變乾了。","☀️","Dry","曬乾","☀️ 🌾|glow"],
   ["Turn","翻一翻","Turn it over, so every side gets dry.","翻一翻，讓每一面都乾透。","🔄","Turn","翻一翻","🔄 🌾|shake"],
   ["Bale","打包","A machine packs the hay into big blocks, called bales.","機器把乾草壓成大大的一捆。","📦","Pack","打包","🚜 📦|squish"],
   ["Ready","完成","Rabbits and ponies eat hay every day. It keeps their teeth healthy!","兔子和小馬每天都要吃乾草，牙齒才會健康！","🐰","Munch","嚼一嚼","🌾 🐰 🐴|bounce"]
  ]
 },
 {
  "id":"mealworm",
  "e":"🐛",
  "en":"Mealworms",
  "zh":"麵包蟲",
  "cat":"ingr",
  "st":[
   ["Beetle","甲蟲","A small dark beetle lays tiny eggs.","小小的黑色甲蟲生下很小的卵。","🪲","Look","看一看","🪲 ⚪|glow"],
   ["Hatch","孵出來","Baby mealworms come out of the eggs. They are baby beetles, not worms!","麵包蟲從卵裡孵出來。牠們是甲蟲的寶寶，不是蚯蚓喔！","🥚","Hatch","孵出來","⚪ 🐛|bounce"],
   ["Eat","吃東西","They live in oats and eat bits of carrot.","牠們住在燕麥裡，也吃小塊的紅蘿蔔。","🥕","Feed","餵一餵","🥕 🐛|bounce"],
   ["Skin","脫皮","When they grow, they take off their old skin many times.","長大的時候，會脫掉舊的皮，脫好多次。","👕","Change","脫皮","🐛 ✨|shake"],
   ["Pack","包裝","Some are dried and packed for pets.","有些會烘乾、包裝起來，給寵物吃。","📦","Pack","打包","🐛 📦|slide"],
   ["Ready","完成","Hedgehogs, turtles and birds love this snack!","刺蝟、烏龜和鳥都愛這個點心！","🦔","Crunch","咔滋","🐛 🦔 🐢|bounce"]
  ]
 },
 {
  "id":"pear",
  "e":"🍐",
  "en":"Pear",
  "zh":"梨子",
  "cat":"ingr",
  "st":[
   ["Tree","梨樹","Pears grow on trees in cool places.","梨子長在涼涼地方的樹上。","🌳","Plant","種下去","🌱 🌳|grow"],
   ["Flower","花","White flowers cover the tree in spring.","春天，整棵樹開滿白花。","🐝","Buzz","傳花粉","🌳 🌸 🐝|bounce"],
   ["Baby","小梨子","Tiny green pears start to grow.","開始長出小小的綠梨子。","💧","Water","澆水","🌳 💧|grow"],
   ["Bag","套袋","Farmers put a paper bag on each pear to keep bugs away.","農夫幫每顆梨子套上紙袋，不讓蟲咬。","🛍️","Cover","套起來","🛍️ 🍐|slide"],
   ["Pick","採收","Take off the bag and pick the pear gently.","把袋子拿掉，輕輕地把梨子摘下來。","🤲","Pick","摘下來","🤲 🍐|bounce"],
   ["Ready","完成","Juicy and sweet! Take out the seeds before you share it with a pet.","水水甜甜的！分給寵物以前，要先把籽拿掉。","😋","Eat","開動","🍐 😋|bounce"]
  ]
 },
 {
  "id":"seeds",
  "e":"🌻",
  "en":"Sunflower seeds",
  "zh":"葵花子",
  "cat":"ingr",
  "st":[
   ["Seed","種子","Plant one sunflower seed in the soil.","在土裡種下一顆葵花子。","🌱","Plant","種下去","🌱|grow"],
   ["Tall","長高","It can grow taller than a grown-up!","它可以長得比大人還高！","💧","Water","澆水","🌿 💧|grow"],
   ["Flower","開花","A big yellow flower opens. Young sunflowers follow the sun.","開出大大的黃花。年輕的向日葵會跟著太陽轉。","☀️","Sunshine","曬太陽","🌻 ☀️|glow"],
   ["Seeds","結種子","The middle is full of seeds, hundreds and hundreds!","花的中間長滿種子，有好幾百顆！","🔍","Look","看一看","🌻 🔍|glow"],
   ["Dry","曬乾","The flower hangs its head and dries. Then the seeds fall out.","花垂下頭、慢慢變乾，種子就可以拿下來了。","👋","Shake","搖一搖","🌻 ⚫ ⚫|drop"],
   ["Ready","完成","Hamsters and parrots love them. Just a few, they are oily!","三線鼠和鸚鵡都很愛。只能吃幾顆，因為很油！","🐹","Crunch","咔滋","🌻 🐹 🦜|bounce"]
  ]
 }
];
