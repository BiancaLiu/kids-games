/* 【petpark/petkitchen.js】寵物廚房：食譜、做飯、餵寵物 */
/* ===== 寵物廚房：用買來的食材做寵物的食物，餵給寵物吃（petpark/pk.js） ===== */
TOWN.push('petkitchen'); PLACES.petkitchen = ['🥣', '寵物廚房', 'Pet kitchen', '#ff9f68'];
// [代號, 圖, 中文, 英文, 給哪種寵物, 食材 {代號: 數量}, 英文為什麼健康, 中文, 圖的樣子（petkitchen-pics.js 的 S：bowl 碗、plate 盤、mash 泥、soup 湯、cake 蛋糕…）, 't' = 點心（沒寫 = 正餐）]
// 加一道：先確認那種寵物真的能吃（孩子可能會學著餵真的寵物），食材要在小鎮買得到，發音放 audio/<代號>.mp3 和 audio/<代號>_why.mp3
const PK_RECIPES = [
  ['pk_dogrice', '🍚', '狗狗雞肉飯', 'Chicken rice for dogs', 'dog', { chicken: 1, rice: 1, carrot: 1 }, 'Plain chicken, rice and carrots are healthy for dogs. No salt and no onion!', '原味的雞肉、白飯和紅蘿蔔對狗狗很健康。不加鹽，也不加洋蔥！'],
  ['pk_dogcookie', '🍪', '南瓜狗餅乾', 'Pumpkin dog cookies', 'dog', { pumpkin: 1, flour: 1, egg: 1 }, 'Pumpkin cookies with no sugar and no chocolate are a good dog treat.', '不加糖、不加巧克力的南瓜餅乾，是狗狗的好點心。'],
  ['pk_catmash', '🐟', '鮭魚雞肉泥', 'Salmon and chicken mash', 'cat', { salmon: 1, chicken: 1 }, 'Cats need meat. Cooked fish and chicken are great for them.', '貓咪需要吃肉，煮熟的魚和雞肉最適合牠們。'],
  ['pk_catbites', '🍳', '雞肉蛋丁', 'Chicken and egg bites', 'cat', { chicken: 1, egg: 1 }, 'Cooked egg and chicken give cats lots of protein.', '煮熟的蛋和雞肉，給貓咪很多蛋白質。'],
  ['pk_bunsalad', '🥗', '兔兔生菜沙拉', 'Bunny salad', 'rabbit', { lettuce: 1, bokchoy: 1, carrot: 1 }, 'Rabbits love leafy greens. A little carrot is a sweet treat.', '兔子最愛綠葉菜，一點點紅蘿蔔是甜甜的點心。'],
  ['pk_hambowl', '🥦', '鼠鼠蔬菜碗', 'Hamster veggie bowl', 'ham', { broccoli: 1, carrot: 1, egg: 1 }, 'Hamsters can eat tiny bits of veggies and cooked egg.', '三線鼠可以吃一點點蔬菜和煮熟的蛋。'],
  ['pk_hogbowl', '🥚', '刺蝟蛋白碗', 'Hedgehog protein bowl', 'hedgehog', { chicken: 1, egg: 1, pumpkin: 1 }, 'Hedgehogs need protein, like chicken and egg. A little pumpkin is good too.', '刺蝟需要蛋白質，像雞肉和蛋；一點點南瓜也很好。'],
  ['pk_turtleplate', '🦐', '烏龜鮮蝦青菜', 'Turtle shrimp and greens', 'turtle', { lettuce: 1, bokchoy: 1, shrimp: 1 }, 'Pet turtles eat leafy greens and a little shrimp.', '寵物烏龜吃綠葉菜，還有一點點蝦子。'],
  ['pk_parrotfruit', '🍌', '鸚鵡水果盤', 'Parrot fruit plate', 'parrot', { apple: 1, banana: 1, corn: 1 }, 'Parrots love fruit and corn. Take the apple seeds out first!', '鸚鵡喜歡水果和玉米。蘋果籽要先拿掉喔！'],
  ['pk_ponysnack', '🥕', '小馬蘋果點心', 'Pony apple snack', 'pony', { apple: 1, carrot: 1 }, 'Ponies love apples and carrots, cut into small pieces.', '小馬喜歡蘋果和紅蘿蔔，要切成小塊。'],
  ['pk_dogbeef', '🍠', '牛肉地瓜餐', 'Beef and sweet potato bowl', 'dog', { meat: 1, sweetpotato: 1, carrot: 1 }, 'Plain cooked beef and sweet potato give dogs lots of energy.', '煮熟的原味牛肉和地瓜，給狗狗滿滿的力氣。'],
  ['pk_dogsalmon', '🎃', '鮭魚南瓜泥', 'Salmon and pumpkin mash', 'dog', { salmon: 1, pumpkin: 1 }, 'Cooked salmon is good for a shiny coat. Pumpkin is good for the tummy.', '煮熟的鮭魚讓毛亮亮的，南瓜對肚子很好。'],
  ['pk_dogcrunch', '🥒', '小黃瓜蘋果脆片', 'Cucumber and apple crunchies', 'dog', { cucumber: 1, apple: 1 }, 'Crunchy cucumber and apple are cool snacks for dogs. Take out the apple seeds!', '脆脆的小黃瓜和蘋果是清涼的點心。蘋果籽要拿掉！'],
  ['pk_dogyogurt', '🥛', '香蕉優格杯', 'Banana yogurt cup', 'dog', { banana: 1, yogurt: 1 }, 'A little plain yogurt and banana is a sweet treat. No sugar added!', '一點點原味優格加香蕉，是甜甜的點心。不要加糖！'],
  ['pk_catsalmonegg', '🍳', '鮭魚炒蛋', 'Salmon and egg scramble', 'cat', { salmon: 1, egg: 1 }, 'Cats love cooked fish and egg. Always cook them first!', '貓咪喜歡煮熟的魚和蛋。一定要先煮熟！'],
  ['pk_catshrimp', '🦐', '鮮蝦雞肉丸', 'Shrimp and chicken balls', 'cat', { shrimp: 1, chicken: 1 }, 'Cooked shrimp and chicken are tasty meat for cats.', '煮熟的蝦子和雞肉，是貓咪喜歡的肉。'],
  ['pk_catbeef', '🥩', '貓咪牛肉丁', 'Beef bites for cats', 'cat', { meat: 1, egg: 1 }, 'Cats need meat every day. Cooked beef is a good choice.', '貓咪每天都要吃肉，煮熟的牛肉是好選擇。'],
  ['pk_catpumpkin', '🎃', '雞肉南瓜泥', 'Chicken and pumpkin mash', 'cat', { chicken: 1, pumpkin: 1 }, 'A little pumpkin with chicken is gentle on a cat\'s tummy.', '雞肉加一點點南瓜，對貓咪的肚子很溫和。'],
  ['pk_bunapple', '🍎', '兔兔蘋果點心', 'Bunny apple treat', 'rabbit', { apple: 1, lettuce: 1 }, 'A small piece of apple is a treat. Leafy greens are the main meal.', '一小塊蘋果是點心，綠葉菜才是正餐。'],
  ['pk_bunroll', '🥬', '小白菜蘿蔔捲', 'Bok choy and carrot rolls', 'rabbit', { bokchoy: 1, carrot: 1 }, 'Rabbits love to crunch bok choy. Carrots are a sweet bonus.', '兔子喜歡咔滋咔滋吃小白菜，紅蘿蔔是甜甜的加分。'],
  ['pk_buncucumber', '🥒', '黃瓜生菜沙拉', 'Cucumber lettuce salad', 'rabbit', { cucumber: 1, lettuce: 1 }, 'Cucumber is full of water. It keeps rabbits cool.', '小黃瓜水分很多，讓兔子涼涼的。'],
  ['pk_bunbanana', '🍌', '香蕉小點心', 'Banana bites', 'rabbit', { banana: 1, bokchoy: 1 }, 'Banana is sweet, so rabbits only get a tiny piece.', '香蕉很甜，兔子只能吃一小塊。'],
  ['pk_hamcorn', '🌽', '鼠鼠玉米蛋', 'Corn and egg mix', 'ham', { corn: 1, egg: 1 }, 'Hamsters like corn and a little cooked egg.', '三線鼠喜歡玉米，也可以吃一點點煮熟的蛋。'],
  ['pk_hampumpkin', '🎃', '南瓜蘿蔔丁', 'Pumpkin and carrot bits', 'ham', { pumpkin: 1, carrot: 1 }, 'Tiny bits of pumpkin and carrot are healthy for hamsters.', '小小塊的南瓜和紅蘿蔔，對三線鼠很健康。'],
  ['pk_hamchicken', '🍗', '雞肉青花菜', 'Chicken and broccoli', 'ham', { chicken: 1, broccoli: 1 }, 'Hamsters eat a little meat too, like plain cooked chicken.', '三線鼠也吃一點點肉，像煮熟的原味雞肉。'],
  ['pk_hamcrunch', '🌽', '玉米蘋果脆脆', 'Corn and apple crunch', 'ham', { corn: 1, apple: 1 }, 'Hamsters stuff corn in their cheeks! A tiny bit of apple is a treat.', '三線鼠會把玉米塞進臉頰！一小塊蘋果是點心。'],
  ['pk_hamcucumber', '🥒', '黃瓜蘋果丁', 'Cucumber and apple cubes', 'ham', { cucumber: 1, apple: 1 }, 'Tiny cubes of cucumber and apple are juicy treats. No apple seeds!', '小丁的小黃瓜和蘋果水水的，蘋果籽要拿掉！'],
  ['pk_hogsweet', '🍠', '地瓜雞肉', 'Sweet potato chicken', 'hedgehog', { sweetpotato: 1, chicken: 1 }, 'Cooked chicken gives protein. A little sweet potato is a treat.', '煮熟的雞肉有蛋白質，一點點地瓜是點心。'],
  ['pk_hogfruit', '🍌', '蘋果香蕉小點', 'Apple and banana bits', 'hedgehog', { apple: 1, banana: 1 }, 'Hedgehogs can have a tiny bit of fruit as a treat.', '刺蝟可以吃一點點水果當點心。'],
  ['pk_hogegg', '🥚', '炒蛋小黃瓜', 'Egg and cucumber', 'hedgehog', { egg: 1, cucumber: 1 }, 'Cooked egg is great protein for hedgehogs.', '煮熟的蛋是刺蝟很好的蛋白質。'],
  ['pk_turtlegreens', '🥗', '烏龜綠葉餐', 'Turtle leafy greens', 'turtle', { lettuce: 1, bokchoy: 1 }, 'Turtles need lots of leafy greens every day.', '烏龜每天都要吃很多綠葉菜。'],
  ['pk_turtlepumpkin', '🎃', '南瓜青菜', 'Pumpkin and greens', 'turtle', { pumpkin: 1, lettuce: 1 }, 'Soft pumpkin is a tasty treat for turtles.', '軟軟的南瓜是烏龜好吃的點心。'],
  ['pk_turtlefish', '🐟', '鮭魚小塊', 'Little fish bites', 'turtle', { salmon: 1, bokchoy: 1 }, 'Water turtles eat little bits of fish too.', '水裡的烏龜也會吃一小塊一小塊的魚肉。'],
  ['pk_parrotveg', '🥦', '鸚鵡蔬菜串', 'Parrot veggie skewer', 'parrot', { carrot: 1, broccoli: 1, corn: 1 }, 'Parrots love to pick at colorful vegetables.', '鸚鵡喜歡啄五顏六色的蔬菜。'],
  ['pk_parrotmash', '🍠', '地瓜南瓜泥', 'Sweet potato pumpkin mash', 'parrot', { sweetpotato: 1, pumpkin: 1 }, 'Cooked sweet potato and pumpkin are healthy for parrots.', '煮熟的地瓜和南瓜對鸚鵡很健康。'],
  ['pk_parrotorange', '🍊', '柳橙香蕉盤', 'Orange and banana plate', 'parrot', { orange: 1, banana: 1 }, 'Juicy fruit is a favorite parrot snack.', '多汁的水果是鸚鵡最愛的點心。'],
  ['pk_parrotegg', '🍳', '鸚鵡炒蛋', 'Parrot scrambled egg', 'parrot', { egg: 1, corn: 1 }, 'Cooked egg gives parrots protein for strong feathers.', '煮熟的蛋有蛋白質，讓鸚鵡的羽毛長得好。'],
  ['pk_ponybanana', '🍌', '香蕉紅蘿蔔', 'Banana and carrot snack', 'pony', { banana: 1, carrot: 1 }, 'Ponies like a little banana with their carrots.', '小馬喜歡紅蘿蔔再加一點點香蕉。'],
  ['pk_ponycucumber', '🥒', '小黃瓜點心', 'Cucumber treat', 'pony', { cucumber: 1, apple: 1 }, 'Crunchy cucumber is a cool, juicy treat for ponies.', '脆脆的小黃瓜是小馬清涼多汁的點心。'],
  ['pk_ponyorange', '🍊', '柳橙蘋果片', 'Orange and apple slices', 'pony', { orange: 1, apple: 1 }, 'Ponies can have a few slices of fruit as a treat.', '小馬可以吃幾片水果當點心。'],
  // ---- 12-24 加的 56 道（每種寵物 7 道）。每種寵物能吃什麼，查過 ASPCA、AKC、VCA、PetMD、House Rabbit Society、Wood Green、Mad Barn 的資料 ----
  ['pk_dogturkey', '🦃', '聖誕火雞大餐', 'Christmas turkey dinner', 'dog', { turkey: 1, sweetpotato: 1, greenbean: 1 }, 'Plain cooked turkey with no skin and no bones is safe for dogs. No gravy!', '煮熟的原味火雞肉，去皮去骨，狗狗就能吃。不要淋肉汁！', 'plate'],
  ['pk_dogstew', '🍲', '牛肉蔬菜燉鍋', 'Beef and veggie stew', 'dog', { meat: 1, peas: 1, carrot: 1 }, 'Cook the beef with peas and carrots in plain water. Let it cool down first.', '牛肉、豌豆和紅蘿蔔用清水煮熟，放涼了再給狗狗吃。', 'soup'],
  ['pk_dogcod', '🍙', '鱈魚小飯糰', 'Cod rice balls', 'dog', { cod: 1, rice: 1, pumpkin: 1 }, 'Cook the fish and take out every bone. Then roll it up with rice.', '魚要煮熟，把刺全部挑掉，再跟白飯一起捏成球。', 'balls'],
  ['pk_dogcake', '🎂', '狗狗生日蛋糕', 'Dog birthday cake', 'dog', { flour: 1, egg: 1, banana: 1, blueberry: 1 }, 'This cake has no sugar and no chocolate. Banana makes it sweet.', '這個蛋糕不加糖，也不加巧克力，用香蕉讓它甜甜的。', 'cake', 't'],
  ['pk_dogpop', '🍡', '藍莓優格冰棒', 'Blueberry yogurt pops', 'dog', { blueberry: 1, yogurt: 1 }, 'Frozen blueberries and plain yogurt are a cool treat on a hot day.', '冰冰的藍莓和原味優格，是大熱天的清涼點心。', 'pops', 't'],
  ['pk_dogoat', '🍪', '蘋果燕麥餅乾', 'Apple oat cookies', 'dog', { oats: 1, apple: 1, egg: 1 }, 'Cooked oats and apple make a crunchy cookie. Take out the apple seeds!', '煮熟的燕麥和蘋果可以做成脆脆的餅乾。蘋果籽要拿掉！', 'cookies', 't'],
  ['pk_dogmelon', '🧊', '西瓜冰磚', 'Watermelon ice cubes', 'dog', { melon: 1, berry: 1 }, 'Dogs can have watermelon with no seeds and no skin.', '狗狗可以吃西瓜，要先去籽、去皮。', 'ice', 't'],
  ['pk_catturkey', '🦃', '火雞肉南瓜餐', 'Turkey and pumpkin dinner', 'cat', { turkey: 1, pumpkin: 1 }, 'Cooked turkey is good meat for cats. Take off the skin and the bones.', '煮熟的火雞肉很適合貓咪，要先去皮、去骨。', 'mash'],
  ['pk_catcod', '🐟', '鱈魚豌豆泥', 'Cod and pea mash', 'cat', { cod: 1, peas: 1 }, 'Cook the cod and take out the bones. Cats only need three or four peas.', '鱈魚要煮熟、挑掉刺。豌豆只要三、四顆就夠了。', 'mash'],
  ['pk_catsoup', '🍲', '雞肉魚湯', 'Chicken and fish soup', 'cat', { chicken: 1, cod: 1 }, 'Plain soup gives cats more water. No salt, no onion and no garlic!', '清清的湯讓貓咪多喝水。不加鹽、洋蔥和大蒜！', 'soup'],
  ['pk_catsurf', '🍤', '牛肉鮮蝦拼盤', 'Beef and shrimp plate', 'cat', { meat: 1, shrimp: 1 }, 'Cats are meat eaters. Cook the beef and shrimp well and cut them small.', '貓咪是吃肉的動物。牛肉和蝦子要煮熟、切小塊。', 'plate'],
  ['pk_catballs', '🧆', '火雞肉丸子', 'Turkey meatballs', 'cat', { turkey: 1, egg: 1 }, 'One small meatball is enough. Cats have small tummies!', '一次吃一小顆就夠了，貓咪的肚子小小的！', 'balls', 't'],
  ['pk_catcake', '🎂', '貓咪鮭魚蛋糕', 'Salmon cake for cats', 'cat', { salmon: 1, sweetpotato: 1, egg: 1 }, 'Cats cannot taste sweet things, so their birthday cake is made of fish!', '貓咪嘗不出甜味，所以牠們的生日蛋糕是用魚做的！', 'cake', 't'],
  ['pk_catberry', '🫐', '藍莓鮭魚點心', 'Blueberry salmon bites', 'cat', { salmon: 1, blueberry: 1 }, 'Cats can have a few blueberries with their cooked fish.', '貓咪吃熟魚的時候，可以配幾顆藍莓。', 'plate', 't'],
  ['pk_bunhay', '🪺', '乾草香草窩', 'Hay and herb nest', 'rabbit', { hay: 1, cilantro: 1, mint: 1 }, 'Hay is the most important food for rabbits. They need it all day long.', '乾草是兔子最重要的食物，一整天都要有得吃。', 'nest'],
  ['pk_bunkale', '🥗', '羽衣甘藍沙拉', 'Kale salad', 'rabbit', { kale: 1, lettuce: 1, cucumber: 1 }, 'Mix different leafy greens. Rabbits like many tastes.', '把不同的綠葉菜混在一起，兔子喜歡很多種味道。', 'bowl'],
  ['pk_bunpepper', '🫑', '甜椒青菜捲', 'Pepper and leaf rolls', 'rabbit', { bellpepper: 1, bokchoy: 1, cilantro: 1 }, 'Bell peppers are not spicy. Take out the seeds first.', '甜椒不會辣，要先把籽拿掉。', 'roll'],
  ['pk_bunbean', '🫛', '四季豆櫛瓜條', 'Green bean and zucchini sticks', 'rabbit', { greenbean: 1, zucchini: 1, lettuce: 1 }, 'Crunchy sticks are fun to chew. Give just a few.', '脆脆的蔬菜條咬起來很好玩，一次給幾根就好。', 'sticks'],
  ['pk_bunherb', '💐', '香草花束', 'Herb bouquet', 'rabbit', { basil: 1, mint: 1, cilantro: 1 }, 'Rabbits can eat fresh herbs. This bouquet smells so good!', '兔子可以吃新鮮的香草，這束花聞起來好香！', 'bouquet'],
  ['pk_bunberry', '🫐', '藍莓乾草杯', 'Blueberry hay cup', 'rabbit', { hay: 1, blueberry: 1 }, 'Hide one or two blueberries in the hay. Fruit is only a little treat.', '在乾草裡藏一兩顆藍莓。水果只能當小點心。', 'cup', 't'],
  ['pk_buncake', '🎂', '兔兔乾草蛋糕', 'Bunny hay cake', 'rabbit', { hay: 1, carrot: 1, berry: 1 }, 'A birthday cake made of hay! The carrot and strawberry are tiny.', '用乾草做的生日蛋糕！紅蘿蔔和草莓只放一點點。', 'cake', 't'],
  ['pk_hamsalad', '🥗', '迷你彩色沙拉', 'Tiny rainbow salad', 'ham', { cucumber: 1, kale: 1, bellpepper: 1 }, 'Cut the veggies into tiny bits. Hamsters are very small!', '蔬菜要切成小小塊，三線鼠很小隻喔！', 'bowl'],
  ['pk_hamworm', '🐛', '麵包蟲炒蛋', 'Mealworm and egg', 'ham', { mealworm: 1, egg: 1 }, 'Hamsters eat bugs too! One or two mealworms are enough.', '三線鼠也會吃蟲！一兩隻麵包蟲就夠了。', 'plate'],
  ['pk_hamlunch', '🍱', '鼠鼠小便當', 'Tiny lunch box', 'ham', { chicken: 1, peas: 1, carrot: 1 }, 'Hamsters hide food for later. Take out the fresh food after a while.', '三線鼠會把食物藏起來。沒吃完的新鮮食物，過一陣子要拿走。', 'bento'],
  ['pk_hamboat', '🥒', '豌豆小黃瓜船', 'Cucumber pea boat', 'ham', { cucumber: 1, peas: 1 }, 'Cucumber has lots of water. A small slice is enough.', '小黃瓜水分很多，一小片就夠了。', 'boat'],
  ['pk_hamseed', '🌻', '葵花子蔬菜盤', 'Seed and veggie plate', 'ham', { seeds: 1, broccoli: 1, zucchini: 1 }, 'Sunflower seeds are yummy but oily. Give only one or two.', '葵花子好吃但是很油，只能給一兩顆。', 'plate', 't'],
  ['pk_hamberry', '🍓', '草莓綠葉杯', 'Strawberry leaf cup', 'ham', { berry: 1, kale: 1 }, 'Too much sugar is bad for hamsters. A tiny piece of fruit is enough.', '糖太多對三線鼠不好，一小塊水果就夠了。', 'cup', 't'],
  ['pk_hamcake', '🎂', '鼠鼠迷你蛋糕', 'Tiny hamster cake', 'ham', { cucumber: 1, carrot: 1, blueberry: 1 }, 'This tiny cake is made of vegetables, with one blueberry on top.', '這個迷你蛋糕是用蔬菜疊的，上面放一顆藍莓。', 'cake', 't'],
  ['pk_hogworm', '🐛', '麵包蟲大餐', 'Mealworm feast', 'hedgehog', { mealworm: 1, pf_catfood: 1 }, 'Hedgehogs love bugs! They can eat low-fat cat food too.', '刺蝟最愛吃蟲！牠們也可以吃低脂的貓食。', 'bowl'],
  ['pk_hogturkey', '🦃', '火雞肉軟蘿蔔', 'Turkey and soft carrot', 'hedgehog', { turkey: 1, carrot: 1 }, 'Cook the carrot until it is soft. Hard food can get stuck in the mouth.', '紅蘿蔔要煮到軟軟的，太硬的食物會卡在刺蝟的嘴巴裡。', 'plate'],
  ['pk_hogbeef', '🥩', '牛肉青菜碗', 'Beef and greens bowl', 'hedgehog', { meat: 1, kale: 1 }, 'Use lean cooked beef with no salt. Chop the greens very small.', '用煮熟的瘦牛肉，不加鹽，青菜要切得很碎。', 'bowl'],
  ['pk_hogstew', '🍲', '雞肉四季豆燉鍋', 'Chicken and bean stew', 'hedgehog', { chicken: 1, greenbean: 1, peas: 1 }, 'Cook everything until it is soft, and take out the bones.', '全部煮到軟軟的，骨頭要拿掉。', 'soup'],
  ['pk_hogpear', '🍐', '梨子雞肉丁', 'Pear and chicken bites', 'hedgehog', { pear: 1, chicken: 1 }, 'A little pear is a sweet treat. Take out the seeds first.', '一點點梨子是甜甜的點心，要先把籽拿掉。', 'plate', 't'],
  ['pk_hogapple', '🍎', '蘋果麵包蟲杯', 'Apple mealworm cup', 'hedgehog', { apple: 1, mealworm: 1 }, 'Hedgehogs sniff out their food at night. Hide the worms under the apple!', '刺蝟晚上用鼻子找食物，把蟲藏在蘋果下面吧！', 'cup', 't'],
  ['pk_hogcake', '🎂', '刺蝟肉肉蛋糕', 'Hedgehog meat cake', 'hedgehog', { chicken: 1, carrot: 1, mealworm: 1 }, 'A birthday cake with no milk and no sugar. Mealworms go on top!', '不加牛奶、不加糖的生日蛋糕，上面放麵包蟲！', 'cake', 't'],
  ['pk_turtlepower', '🐢', '烏龜營養餐', 'Turtle power meal', 'turtle', { pf_turtlefood: 1, kale: 1, carrot: 1 }, 'Turtle food and leafy greens together make a good meal.', '烏龜飼料加上綠葉菜，就是很好的一餐。', 'bowl'],
  ['pk_turtleworm', '🐛', '麵包蟲沙拉', 'Mealworm salad', 'turtle', { mealworm: 1, lettuce: 1 }, 'Turtles eat both bugs and plants.', '烏龜吃蟲，也吃植物。', 'bowl'],
  ['pk_turtlepepper', '🫑', '甜椒四季豆', 'Pepper and green beans', 'turtle', { bellpepper: 1, greenbean: 1 }, 'Red and yellow peppers have vitamin A. It is good for turtle eyes.', '紅色和黃色的甜椒有維生素 A，對烏龜的眼睛很好。', 'plate'],
  ['pk_turtlefloat', '🌊', '漂浮沙拉', 'Floating salad', 'turtle', { lettuce: 1, zucchini: 1, broccoli: 1 }, 'Water turtles eat in the water, so let the veggies float!', '水龜在水裡吃東西，所以讓蔬菜漂在水上吧！', 'float'],
  ['pk_turtleclam', '🐚', '蛤蜊青菜', 'Clams and greens', 'turtle', { clam: 1, bokchoy: 1 }, 'Some water turtles eat shellfish. Take the clams out of the shells.', '有些水龜會吃貝類，要先把蛤蜊肉從殼裡拿出來。', 'plate'],
  ['pk_turtlemelon', '🍈', '哈密瓜船', 'Cantaloupe boat', 'turtle', { cantaloupe: 1, berry: 1 }, 'Fruit is a treat for once a week. Biting the melon skin helps trim the beak.', '水果一個星期吃一次就好。咬哈密瓜皮可以磨烏龜的嘴巴。', 'boat', 't'],
  ['pk_turtlecake', '🎂', '烏龜蔬菜蛋糕', 'Turtle veggie cake', 'turtle', { kale: 1, carrot: 1, shrimp: 1 }, 'Stack up greens and carrots, and put a little shrimp on top.', '把青菜和紅蘿蔔疊起來，上面放一點點蝦子。', 'cake', 't'],
  ['pk_parrotquinoa', '🍚', '藜麥蔬菜飯', 'Quinoa veggie bowl', 'parrot', { quinoa: 1, peas: 1, carrot: 1 }, 'Cooked quinoa and vegetables are healthy for parrots.', '煮熟的藜麥和蔬菜，對鸚鵡很健康。', 'bowl'],
  ['pk_parrotbean', '🫘', '豆豆玉米沙拉', 'Bean and corn salad', 'parrot', { beans: 1, corn: 1, bellpepper: 1 }, 'Beans must be cooked all the way. Raw beans are not safe for birds.', '豆子一定要完全煮熟，生的豆子對鳥不安全。', 'bowl'],
  ['pk_parrotkale', '🥬', '羽衣甘藍種子捲', 'Kale seed rolls', 'parrot', { kale: 1, pf_birdseed: 1 }, 'Roll seeds up in a leaf. Parrots love to open their food like a present!', '把種子包在葉子裡，鸚鵡最喜歡像拆禮物一樣找食物！', 'roll'],
  ['pk_parrotchick', '🧆', '鷹嘴豆地瓜球', 'Chickpea and sweet potato balls', 'parrot', { chickpea: 1, sweetpotato: 1 }, 'Cook the chickpeas until they are soft, then mash and roll.', '鷹嘴豆煮到軟軟的，壓成泥再搓成球。', 'balls'],
  ['pk_parrottropic', '🥭', '熱帶水果船', 'Tropical fruit boat', 'parrot', { papaya: 1, mango: 1, banana: 1 }, 'Many wild parrots live in warm forests with lots of fruit. Take out the mango pit!', '很多野生鸚鵡住在溫暖又有很多水果的森林。芒果的核要拿掉！', 'boat', 't'],
  ['pk_parrotrainbow', '🌈', '彩虹水果串', 'Rainbow fruit skewer', 'parrot', { berry: 1, orange: 1, pineapple: 1, blueberry: 1 }, 'Red, orange, yellow and blue! Parrots can see bright colors.', '紅、橘、黃、藍！鸚鵡看得到鮮豔的顏色。', 'skewer', 't'],
  ['pk_parrotcake', '🎂', '鸚鵡生日蛋糕', 'Parrot birthday cake', 'parrot', { oats: 1, banana: 1, blueberry: 1 }, 'Cooked oats and banana hold this cake together. No sugar and no milk!', '煮熟的燕麥和香蕉把蛋糕黏在一起。不加糖，也不加牛奶！', 'cake', 't'],
  ['pk_ponyhay', '🪣', '蘋果乾草桶', 'Apple hay bucket', 'pony', { hay: 1, apple: 1 }, 'Ponies eat hay and grass most of the day. Apple is just a treat.', '小馬一天大部分的時間都在吃乾草和青草，蘋果只是點心。', 'bucket'],
  ['pk_ponymash', '🎃', '南瓜燕麥糊', 'Pumpkin oat mash', 'pony', { pumpkin: 1, oats: 1 }, 'A little oats and pumpkin is a warm snack on a cold day.', '一點點燕麥加南瓜，是冷天裡暖暖的點心。', 'mash'],
  ['pk_ponybean', '🫛', '脆脆蔬菜盤', 'Crunchy veggie plate', 'pony', { greenbean: 1, zucchini: 1, carrot: 1 }, 'Cut the vegetables into small pieces, so ponies do not choke.', '蔬菜要切成小塊，小馬才不會噎到。', 'plate'],
  ['pk_ponymelon', '🍉', '西瓜薄荷冰', 'Watermelon mint cooler', 'pony', { melon: 1, mint: 1 }, 'Many horses and ponies like mint. Watermelon has lots of water.', '很多馬都喜歡薄荷的味道，西瓜水分很多。', 'ice', 't'],
  ['pk_ponypear', '🍐', '梨子紅蘿蔔條', 'Pear and carrot sticks', 'pony', { pear: 1, carrot: 1 }, 'Soft pears are easy to chew. Give one or two pieces a day.', '軟軟的梨子很好咬，一天給一兩塊就好。', 'sticks', 't'],
  ['pk_ponyberry', '🍓', '草莓哈密瓜沙拉', 'Strawberry melon salad', 'pony', { berry: 1, cantaloupe: 1 }, 'Ponies can eat berries and melon. Just a few pieces!', '小馬可以吃莓果和哈密瓜，幾塊就好！', 'bowl', 't'],
  ['pk_ponycake', '🎂', '小馬紅蘿蔔蛋糕', 'Pony carrot cake', 'pony', { oats: 1, carrot: 1, apple: 1 }, 'This cake has no sugar. Carrots and apples make it sweet.', '這個蛋糕不加糖，紅蘿蔔和蘋果就很甜了。', 'cake', 't']
];
const PK_TREAT = new Set(['pk_dogcookie', 'pk_dogcrunch', 'pk_dogyogurt', 'pk_bunapple', 'pk_bunbanana', 'pk_hamcrunch', 'pk_hamcucumber', 'pk_hogsweet', 'pk_hogfruit', 'pk_turtlepumpkin', 'pk_parrotfruit', 'pk_parrotorange', 'pk_ponysnack', 'pk_ponybanana', 'pk_ponycucumber', 'pk_ponyorange']); // 舊食譜裡的點心
const pkTreat = r => r[9] === 't' || PK_TREAT.has(r[0]);
PK_RECIPES.forEach(r => { ppS(r[0], r[3]); ppS(r[0] + '_why', r[6]); });
ppS('petkitchen', 'Pet kitchen'); ppS('pk_safe', 'Put only safe food in the bowl!'); ppS('pk_mix', 'Mix it up!'); ppS('pk_ready', 'Yummy pet food is ready!'); ppS('pk_thanks', 'Yum yum! Thank you!');
ppS('pk_real', 'This is a game. Before you feed a real pet, ask a grown-up.');
const pkIng = k => { const it = pkShopIt(k); return it ? kcE(k, it[1]) : '❓'; }; // 食材的圖：有手畫圖就用手畫圖
const PK_MK = { berry: 'strawberry', melon: 'watermelon' }, pkMk = k => (typeof mkOf === 'function' && (mkOf(k) ? k : PK_MK[k] && mkOf(PK_MK[k]) ? PK_MK[k] : null)) || null; // 「怎麼來的」：草莓、西瓜在物品建造所是另一個代號
const pkShopIt = k => { let best = null; for (const s of SHOPS) { if (s[6]) continue; for (const it of s[5]) if (it[0] === k && (!best || it[4] < best[4])) best = it; } return best; };
const pkHave = (w, k) => (w.pantry[k] || 0) + (w.basket[k] || 0) + ((w.things || {})[k] || 0);
function pkUse(w, k, n) { for (const st of [w.pantry, w.basket, w.things]) { const m = Math.min(n, st[k] || 0); if (m > 0) { st[k] -= m; n -= m; } if (!n) return; } }
const pkMissing = (w, r) => Object.entries(r[5]).map(([k, n]) => [k, Math.max(0, n - pkHave(w, k))]).filter(x => x[1] > 0);
let pkPet = null, pkCook = null; // 選的寵物種類；正在做的料理
const pkOf = id => PK_RECIPES.find(r => r[0] === id);
const pkMade = w => w.petfood || {};
function openPetKitchen(keep) {
  pkCook = null; const w = world(), mine = ppMine(w); if (!pkPet || !PP_PETS.includes(pkPet)) pkPet = (mine[0] && mine[0].k) || 'dog';
  const made = Object.entries(pkMade(w)).filter(([id, n]) => n > 0 && pkOf(id));
  const tabs = PP_PETS.map(k => { const A = ppAn(k), n = mine.filter(a => a.k === k).length; return `<button class="prtab${k === pkPet ? ' on' : ''}${n ? '' : ' none'}" data-pk="pet:${k}"><b>${A.e}</b>${esc(A.en)}<small class="zb">${A.zh}${n ? ` ×${n}` : ''}</small></button>`; }).join('');
  const card = r => {
    const miss = pkMissing(w, r), cost = miss.reduce((t, [k, n]) => t + ((pkShopIt(k) || [])[4] || 0) * n, 0);
    const ing = Object.entries(r[5]).map(([k, n]) => { const it = pkShopIt(k), ok = pkHave(w, k) >= n; return `<button class="pking${ok ? ' ok' : ''}" data-pk="ing:${k}"><b>${pkIng(k)}</b>${esc(it ? it[3] : k)}<small class="zb">${it ? it[2] : ''}</small><i>${ok ? '✅' : '🛒'}</i></button>`; }).join('');
    return `<div class="card pkcard"><div class="pkhead"><b>${pkPic(r)}</b><div><strong>${esc(r[3])}</strong><span class="zb">${r[2]}</span></div><button class="btn ghost small" data-pk="say:${r[0]}" aria-label="Listen">🔊</button></div><div class="pkings">${ing}</div><p class="pkwhy">💡 ${esc(r[6])}<span class="zb">${r[7]}</span></p><div class="row" style="justify-content:center">${miss.length ? `<button class="btn small" data-pk="buy:${r[0]}" ${coins() >= cost ? '' : 'disabled'}>🛒 Buy the rest 💰 ${cost} <span class="zh">買齊食材</span></button>` : `<button class="btn green" data-pk="cook:${r[0]}">🥣 Cook <span class="zh">開始做</span></button>`}</div></div>`;
  }, mineR = PK_RECIPES.filter(r => r[4] === pkPet), part = (t, e, en, zh) => { const L = mineR.filter(r => pkTreat(r) === t); return L.length ? `<h4 class="pkpart">${e} ${en} <span class="zh">${zh}</span> <small>${L.length}</small></h4>${L.map(card).join('')}` : ''; };
  const cards = part(false, '🍽️', 'Meals', '正餐') + part(true, '🐾', 'Little treats', '小點心，偶爾吃一點');
  showPlace(placeHead('🥣', '寵物廚房', 'Pet kitchen', 'petkitchen') + `<div id="pkit"><p class="lead">Cook healthy food for your pets! Pick a pet to see its recipes.<span class="zb">幫寵物做健康的食物！先選一種寵物，看看牠可以吃什麼。做好的食物可以馬上餵，也可以帶去寵物房餵。</span></p><p class="pkreal"><button class="btn ghost small" data-pk="say:pk_real" aria-label="Listen">🔊</button><span>This is a game. Before you feed a real pet, ask a grown-up.<span class="zb">這是遊戲。要餵真的寵物以前，先問大人，大人也可以問獸醫。</span></span></p>`
    + `<div class="prtabs">${tabs}</div>`
    + (made.length ? `<h3>🍱 Pet food you made <span class="zh">做好的寵物食物</span></h3><div class="pkmade">${made.map(([id, n]) => { const r = pkOf(id), A = ppAn(r[4]); return `<button data-pk="feed:${id}"><b>${pkPic(r)}</b>${esc(r[3])} ×${n}<small class="zb">${r[2]}・給${A.zh}</small><em>🍽️ Feed <span class="zh">餵</span></em></button>`; }).join('')}</div>` : '')
    + `<h3>${ppAn(pkPet).e} Recipes for a ${esc(ppAn(pkPet).en.toLowerCase())} <span class="zh">${ppAn(pkPet).zh}的食譜</span></h3>${cards}`
    + `<p style="text-align:center;margin-top:10px"><button class="btn ghost small" data-pk="howmk">🏗️ How is food made? <span class="zh">食材怎麼來的</span></button></p></div>`, keep);
}
function pkDraw() {
  const c = pkCook, box = $('pkit'); if (!c || !box) return; const r = c.r, A = ppAn(r[4]), sy = $('say'); if (sy) sy.hidden = true;
  const top = `<div class="ppbar"><button class="btn ghost small" data-pk="back">⬅️ Kitchen <span class="zh">廚房</span></button><strong>${r[1]} ${esc(r[3])} <span class="zh">${r[2]}</span></strong></div>`;
  if (c.step === 'pick') {
    box.innerHTML = top + `<div class="ppstage pkstage"><div class="pkbowl${c.inBowl.length ? ' full' : ''}"><span class="pkin">${c.inBowl.map(k => `<i>${pkIng(k)}</i>`).join('')}</span><b>🥣</b></div>${ppPetSpan({ e: A.e, zh: A.zh, k: r[4] }, 'side')}</div>`
      + `<p class="ppq"><button class="btn ghost small" data-pk="say:pk_safe" aria-label="Listen">🔊</button> <span>Put only safe food in the bowl!<span class="zb">只把對${A.zh}安全的食材放進碗裡！（${c.inBowl.length} / ${c.need.length}）</span></span></p>`
      + `<div class="ppans">${c.tray.map((t, i) => { const F = t.bad ? PP_FOOD[t.k] : null, it = t.bad ? null : pkShopIt(t.k); return `<button class="ppa food${t.used ? ' used' : ''}${t.no ? ' no' : ''}" data-pk="tray:${i}" ${t.used || t.no ? 'disabled' : ''}><b>${F ? F[0] : pkIng(t.k)}</b>${esc(F ? F[1] : it[3])}<small class="zb">${F ? F[2] : it[2]}</small></button>`; }).join('')}</div><div class="ppmsg" id="ppMsg"></div>`;
  } else if (c.step === 'mix') {
    box.innerHTML = top + `<div class="ppstage pkstage"><div class="pkbowl full${c.stir ? ' stir' : ''}"><span class="pkin">${c.inBowl.map(k => `<i>${pkIng(k)}</i>`).join('')}</span><b>🥣</b></div>${ppPetSpan({ e: A.e, zh: A.zh, k: r[4] }, 'side')}</div>`
      + `<p class="ppq"><span>Mix it up! Tap the spoon ${3 - c.stir} more times.<span class="zb">攪一攪！再點湯匙 ${3 - c.stir} 下。</span></span></p><div class="ppans"><button class="ppa pkspoon" data-pk="stir">🥄</button></div><div class="ppmsg" id="ppMsg"></div>`;
  } else {
    const w = world(), pets = ppMine(w).filter(a => a.k === r[4]), left = pkMade(w)[r[0]] || 0;
    box.innerHTML = top + `<div class="ppstage pkstage done"><div class="pkdish"><b>${pkPic(r)}</b><small>×${left}</small></div>${c.fed ? ppPetSpan({ e: A.e, zh: c.fed, k: r[4] }, 'side hop') : ''}</div>`
      + `<p class="ppq"><span>${esc(r[3])} is ready!<span class="zb">${r[2]}做好了！</span></span></p><p class="pkwhy" style="text-align:center">💡 ${esc(r[6])}<span class="zb">${r[7]}</span></p>`
      + `<div class="ppans">${left > 0 ? (pets.length ? pets.map(a => { const p = ppPetName(w, a); return `<button class="ppa food" data-pk="give:${esc(a.id)}:${r[0]}"><b>${p.e}</b>Feed ${esc(p.en)}<small class="zb">餵${esc(p.zh)}</small></button>`; }).join('') : `<span class="ppmore">No ${esc(A.en.toLowerCase())} yet. Get one at the pet shop! <span class="zb">還沒有${A.zh}，去寵物店帶一隻回家吧！食物會先幫你留著。</span></span>`) : ''}</div>`
      + `<p class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-pk="back">🥣 Kitchen <span class="zh">回廚房</span></button>${pets.length && PR_ROOMS[r[4]] ? '<button class="btn ghost" data-pk="room">🏠 Pet room <span class="zh">去寵物房</span></button>' : pets.length ? '' : '<button class="btn ghost" data-go2="petshop">🐾 Pet shop <span class="zh">寵物店</span></button>'}</p><div class="ppmsg" id="ppMsg"></div>`;
  }
}
function pkStart(id) {
  const r = pkOf(id), w = world(); if (!r) return; if (pkMissing(w, r).length) { S.no(); return toast('Buy the ingredients first.|先把食材買齊喔'); }
  const need = Object.keys(r[5]), bad = shuffle(Object.keys(PP_DIET[r[4]][1])).slice(0, 2);
  pkCook = { r, step: 'pick', need, inBowl: [], stir: 0, tray: shuffle(need.map(k => ({ k })).concat(bad.map(k => ({ k, bad: true })))) };
  kgEv(`寵物廚房：開始做 ${r[1]}${r[2]}`); pkDraw(); setTimeout(() => ppSay('pk_safe'), 300);
}
function pkTray(i, btn) {
  const c = pkCook; if (!c || c.step !== 'pick') return; const t = c.tray[i]; if (!t || t.used || t.no) return;
  if (t.bad) { const D = PP_DIET[c.r[4]], wk = ppWhyKey(t.k, D[1][t.k]), W = PP_WHY[wk]; S.no(); t.no = true; c.miss = (c.miss || 0) + 1; pkDraw(); return ppTell('⚠️ ' + PP_FOOD[t.k][0], W[0], W[1], 'pp_why_' + wk, 'bad'); }
  const it = pkShopIt(t.k); t.used = true; c.inBowl.push(t.k); S.tap(); speak(it[3], it[0]);
  if (c.inBowl.length >= c.need.length) { c.step = 'mix'; S.ok(); pkDraw(); setTimeout(() => ppSay('pk_mix'), 500); return; }
  pkDraw(); ppMsg(`${it[1]} ${esc(it[3])} <span class="zb">${it[2]}</span>`, 'good');
}
function pkStir() {
  const c = pkCook; if (!c || c.step !== 'mix') return; c.stir++; S.tap();
  if (c.stir < 3) return pkDraw();
  const r = c.r, w = world(); if (pkMissing(w, r).length) { S.no(); toast('Some ingredients are gone. Buy them again.|食材不夠了，再去買一次'); return openPetKitchen(true); }
  for (const [k, n] of Object.entries(r[5])) pkUse(w, k, n); w.petfood = w.petfood || {}; w.petfood[r[0]] = (w.petfood[r[0]] || 0) + 1; saveWorld(w);
  const first = !Object.values(ledger()).some(e => e.why === 'petcook' && e.ref === r[0]);
  if (first) addLed('petcook', { coin: 5 }, r[0]);
  kgEv(`寵物廚房：做好 ${r[1]}${r[2]}${first ? ' 💰+5（第一次做）' : ''}`);
  c.step = 'done'; S.win(); confetti([r[1], '✨', '💛']); pkDraw(); ppSay('pk_ready'); if (first) toast(`First time making ${r[3]}! +5 coins|第一次做${r[2]}，送你 5 金幣！`);
}
function pkFeed(aid, id) {
  const w = world(), r = pkOf(id), a = w.animals.find(x => x.id === aid); if (!r || !a || !(pkMade(w)[id] > 0)) return;
  if (a.k !== r[4]) { S.no(); return toast(`This food is for a ${ppAn(r[4]).en.toLowerCase()}.|這是給${ppAn(r[4]).zh}吃的喔`); }
  w.petfood[id]--; a.fr = (a.fr || 0) + 1; a.joy = Date.now(); saveWorld(w); const p = ppPetName(w, a);
  kgEv(`寵物廚房：餵 ${p.e}${p.zh} 吃 ${r[1]}${r[2]}`); S.ok(); confetti(['❤️', r[1], p.e]); ppSay('pk_thanks');
  if (!pkCook) pkCook = { r, step: 'done' }; pkCook.fed = p.zh; pkDraw(); ppMsg(`${p.e} 😋 ❤️ +1 <span class="zb">${esc(p.zh)}吃得好開心，更喜歡你了！</span>`, 'good');
}
async function pkBuy(id) {
  const r = pkOf(id), w = world(); if (!r) return; const miss = pkMissing(w, r), items = miss.map(([k, n]) => [pkShopIt(k), n]).filter(x => x[0]), tot = items.reduce((t, [it, n]) => t + it[4] * n, 0);
  if (!items.length) return openPetKitchen(true); if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins.|還需要 ${tot - coins()} 金幣`); }
  const no = await dialog(`<div class="big">🛒</div><p>Buy ${items.map(([it, n]) => it[1] + ' ' + esc(it[3]) + (n > 1 ? ' ×' + n : '')).join(', ')} for ${tot} coins?<span class="zb">花 ${tot} 金幣買 ${items.map(([it, n]) => it[2] + (n > 1 ? ' ' + n + ' 個' : '')).join('、')}？</span></p>`, [['Buy <span class="zh">買</span>', 'green'], ['No <span class="zh">不要</span>', 'ghost']]);
  if (no) return; const w2 = world();
  for (const [it, n] of items) { addLed('shop', { coin: -it[4] * n }, it[0]); const st = it[5] === 'c' ? w2.basket : it[5] === 'g' ? w2.pantry : (w2.things = w2.things || {}); st[it[0]] = (st[it[0]] || 0) + n; }
  saveWorld(w2); S.ok(); toast('You bought the ingredients!|食材買齊了！'); openPetKitchen(true);
}
function pkClick(e) {
  const b = e.target.closest('[data-pk],[data-go2]'); if (!b || !$('pkit')) return; if (b.dataset.go2) { S.tap(); return openShop(b.dataset.go2); }
  const [cmd, a1, a2] = b.dataset.pk.split(':');
  if (cmd === 'say') { S.tap(); return ppSay(a1); }
  if (cmd === 'pet') { S.tap(); pkPet = a1; openPetKitchen(true); const A = ppAn(a1); return teach({ e: A.e, n: A.zh, en: A.en, sor: a1 }); }
  if (cmd === 'ing') { S.tap(); const it = pkShopIt(a1); if (!it) return; const w = world(); teach({ e: it[1], ico: KC.ico[a1], n: `${it[2]}（你有 ${pkHave(w, a1)} 個）`, en: it[3], sor: it[0] }); const s = $('say'); if (s && pkMk(a1)) s.insertAdjacentHTML('beforeend', `<button class="btn small ghost pkmk" data-pkmk="${pkMk(a1)}">🏗️ How it's made <span class="zh">怎麼來的</span></button>`); return; }
  if (cmd === 'howmk') { S.tap(); return pkGoMake(null); }
  if (cmd === 'buy') return pkBuy(a1);
  if (cmd === 'cook') { S.tap(); return pkStart(a1); }
  if (cmd === 'tray') return pkTray(+a1, b);
  if (cmd === 'stir') return pkStir();
  if (cmd === 'back') { S.tap(); return openPetKitchen(true); }
  if (cmd === 'room') { S.tap(); prRoom = pkCook ? pkCook.r[4] : prRoom; prSel = 0; prPets = []; return openPetRoom(); }
  if (cmd === 'feed') { S.tap(); const r = pkOf(a1); if (!r) return; pkCook = { r, step: 'done' }; return pkDraw(); }
  if (cmd === 'give') return pkFeed(a1, a2);
}
function pkGoMake(id) { if (typeof kcGoMake === 'function') return kcGoMake(id); S.tap(); mkSel = id && typeof mkOf === 'function' && mkOf(id) ? id : null; mkStep = 0; mkMax = 0; openMake(); }
$('placeView').addEventListener('click', pkClick);
document.addEventListener('click', e => { const b = e.target.closest('[data-pkmk]'); if (!b) return; $('say').hidden = true; pkGoMake(b.dataset.pkmk); });
window.openPetKitchen = openPetKitchen;
// 做好的寵物食物，也可以在寵物房餵（只出現給那一種寵物）
{ const f0 = hamFoodList; hamFoodList = w => { const q = prPets[prSel], k = q ? q.k : prRoom; return PK_RECIPES.filter(r => r[4] === k && (pkMade(w)[r[0]] || 0) > 0).map(r => ({ k: 'p:' + r[0], e: pkPic(r), n: r[2], en: r[3], left: pkMade(w)[r[0]] })).concat(f0(w)); }; }
{ const e1 = hamEat; hamEat = async k => { if (k[0] !== 'p') return e1(k); if (prBusy) return; const w = world(), id = k.slice(2), r = pkOf(id); if (!r || !(pkMade(w)[id] > 0)) return; w.petfood[id]--; const q = prPets[prSel], a = q && w.animals.find(x => x.id === q.id); if (a) { a.fr = (a.fr || 0) + 1; } saveWorld(w); $('hamFood').hidden = true; await hamDo('eat', { e: r[1], n: r[2], en: r[3], sor: r[0] }); }; }
{ const fit0 = PP_EAT; PK_RECIPES.forEach(r => { (fit0[r[4]] = fit0[r[4]] || []).push(r[0]); }); }
window.pkTest = { // 給自動檢查用
  st: () => pkCook,
  next: () => { const c = pkCook, q = s => document.querySelector('#pkit ' + s); if (!c) return null; if (c.step === 'pick') { const i = c.tray.findIndex(t => !t.bad && !t.used); return q(`[data-pk="tray:${i}"]`); } if (c.step === 'mix') return q('[data-pk="stir"]'); return q('[data-pk^="give:"]'); },
  bad: () => { const c = pkCook; if (!c || c.step !== 'pick') return null; const i = c.tray.findIndex(t => t.bad && !t.no); return i < 0 ? null : document.querySelector(`#pkit [data-pk="tray:${i}"]`); }
};
{ const tc1 = window.townCheck; window.townCheck = () => {
  const r = tc1(), bad = r.problems;
  for (const R of PK_RECIPES) { if (!PP_PETS.includes(R[4]) || !PP_DIET[R[4]]) bad.push(`寵物廚房 ${R[2]}：沒有 ${R[4]} 這種寵物`); for (const k of Object.keys(R[5])) { const it = pkShopIt(k); if (!it) bad.push(`寵物廚房 ${R[2]}：食材 ${k} 小鎮買不到`); else if (!['c', 'g', 's', 'sf', 'hf'].includes(it[5])) bad.push(`寵物廚房 ${R[2]}：食材 ${k} 買了不會放進菜籃、廚房或家裡`); if (!pkMk(k) && !/^pf_/.test(k)) r.warnings.push(`寵物廚房 ${R[2]}：食材 ${k} 沒有「怎麼來的」`); if (!PK_BIT[k]) bad.push(`寵物廚房 ${R[2]}：食材 ${k} 沒有切好的圖（petkitchen-pics.js 的 PK_BIT）`); } if (!R[8] && !PK_FORM0[R[0]]) bad.push(`寵物廚房 ${R[2]}：沒有寫圖的樣子`); }
  for (const p of PP_PETS) if (!PK_RECIPES.some(R => R[4] === p)) bad.push(`寵物廚房：${p} 沒有食譜`);
  if (TOWN.indexOf('petkitchen') < 0 || TOWN.indexOf('petkitchen') >= TSLOT.length) bad.push('寵物廚房：小鎮地圖上沒有位置');
  r.ok = !bad.length; r.sayKeys = [...new Set(r.sayKeys.concat(Object.keys(PP_SAY)))]; r.pkRecipes = PK_RECIPES.map(R => R[0]); return r; }; }
