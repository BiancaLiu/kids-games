/* 【units-eat.js】食：每個單元的內容。
   words 單字（圖、英文、中文）；sayW 要開口念的單字；sound 一個聲音小祕訣；lines 句子（先排再說）；
   talk 對話：n = 對方說的，o = 孩子可以選的回答 [短的, 長的, 中文, 中文(長), 桌上會發生什麼] */
EF.U({
  id: 'order', words: [['menu', 'menu', '菜單'], ['water', 'water', '水'], ['juice', 'orange juice', '柳橙汁'], ['noodles', 'noodles', '麵'], ['rice', 'fried rice', '炒飯'], ['sandwich', 'sandwich', '三明治'], ['fork', 'fork', '叉子'], ['spicy', 'spicy', '辣的']],
  sayW: [1, 3, 5, 2],
  sound: { p: 'TH', let: 'th', n: '咬舌頭的 th', how: '舌尖輕輕伸到上下牙齒中間，再把氣吹出來。', pairs: [['thank', 'sank'], ['three', 'tree'], ['think', 'sink'], ['mouth', 'mouse']], say: ['thank you', 'three', 'mouth'] },
  lines: [['A table for two, please.', '請給我們兩個人的桌子。'], ["I'd like some water, please.", '我想要一些水，謝謝。'], ['Can I have a fork, please?', '可以給我一支叉子嗎？'], ["Thank you. It's delicious!", '謝謝，很好吃！']],
  who: ['Waiter', '服務生阿熊', 'm'], scene: 'cafe', cover: { menu: 1, drink: 'juice', food: 'noodles', fork: 1 },
  talk: [
    { n: ['Hello! Welcome to Sunny Cafe. How many people?', '你好！歡迎來到陽光餐廳。請問幾位？'], o: [['Two, please.', 'A table for two, please.', '兩位，謝謝。', '請給我們兩個人的桌子。', { seats: 2 }], ['Three, please.', 'A table for three, please.', '三位，謝謝。', '請給我們三個人的桌子。', { seats: 3 }]] },
    { n: ['Here is the menu. What would you like to drink?', '這是菜單。你想喝什麼？'], st: { menu: 1 }, o: [['Water, please.', "I'd like some water, please.", '水，謝謝。', '我想要一些水，謝謝。', { drink: 'water' }], ['Orange juice, please.', "I'd like some orange juice, please.", '柳橙汁，謝謝。', '我想要一些柳橙汁，謝謝。', { drink: 'juice' }], ['Milk, please.', "I'd like some milk, please.", '牛奶，謝謝。', '我想要一些牛奶，謝謝。', { drink: 'milk' }]] },
    { n: ['Sure! And what would you like to eat?', '沒問題！那你想吃什麼？'], o: [['Noodles, please.', "I'd like some noodles, please.", '麵，謝謝。', '我想要一份麵，謝謝。', { food: 'noodles' }], ['Fried rice, please.', "I'd like some fried rice, please.", '炒飯，謝謝。', '我想要一份炒飯，謝謝。', { food: 'rice' }], ['A sandwich, please.', "I'd like a sandwich, please.", '三明治，謝謝。', '我想要一個三明治，謝謝。', { food: 'sandwich' }]] },
    { n: ['Do you want it spicy?', '你要辣的嗎？'], o: [['No, thank you.', 'No, thank you. Not spicy, please.', '不用，謝謝。', '不用，謝謝。請不要加辣。', {}], ['Yes, please.', 'Yes, a little spicy, please.', '要，謝謝。', '要，請加一點點辣。', { spicy: 1 }]] },
    { n: ['Here you are. Be careful. It is hot!', '來囉。小心，很燙喔！'], show: 'food', o: [['Thank you!', 'Thank you! It looks yummy.', '謝謝！', '謝謝！看起來好好吃。', {}]] },
    { n: ['Is everything okay?', '一切都還好嗎？'], tip: '桌上好像少了一樣東西？', o: [['A fork, please.', 'Excuse me, can I have a fork, please?', '請給我叉子。', '不好意思，可以給我一支叉子嗎？', { fork: 1 }], ["It's delicious!", "It's delicious. Thank you!", '很好吃！', '很好吃，謝謝你！', {}]] },
    { n: ['Here is your bill. It is ten dollars.', '這是你的帳單，一共十塊錢。'], st: { bill: 1 }, o: [['Here you are.', 'Here you are. Thank you!', '給你。', '給你，謝謝！', { bill: 0 }], ['Can I pay by card?', 'Excuse me, can I pay by card?', '可以刷卡嗎？', '不好意思，可以刷卡嗎？', { bill: 0 }]] }
  ],
  bye: ['Thank you for coming. See you next time!', '謝謝光臨，下次見！']
});
EF.U({
  id: 'breakfast', words: [['egg', 'egg', '蛋'], ['toast', 'toast', '吐司'], ['soymilk', 'soy milk', '豆漿'], ['ham', 'ham', '火腿'], ['cheese', 'cheese', '起司'], ['pancake', 'pancake', '鬆餅'], ['bun', 'bun', '包子'], ['jam', 'jam', '果醬']],
  sayW: [3, 5, 1, 2], cover: { L: 'soymilk', M: 'sandwich', R: 'egg' },
  sound: { p: 'AE', let: 'a', how: EF.TIP.AE, pairs: [['pan', 'pen'], ['ham', 'hem'], ['bad', 'bed'], ['man', 'men']], say: ['ham', 'jam', 'sandwich'] },
  lines: [["I'd like an egg sandwich, please.", '我想要一個蛋三明治，謝謝。'], ['Can I have two, please?', '可以給我兩個嗎？'], ['No cheese, thank you.', '不要加起司，謝謝。'], ['To go, please.', '我要外帶，謝謝。']],
  who: ['Shop owner', '早餐店老闆小貓', 'g', 'cat', ['#fff', '#e8392b', 'apron']], scene: 'stand',
  talk: [
    { n: ['Good morning! What would you like?', '早安！你想要吃什麼？'], o: [['An egg sandwich, please.', "I'd like an egg sandwich, please.", '蛋三明治，謝謝。', '我想要一個蛋三明治，謝謝。', { M: 'sandwich' }], ['A pancake, please.', "I'd like a pancake, please.", '鬆餅，謝謝。', '我想要一份鬆餅，謝謝。', { M: 'pancake' }], ['Toast, please.', "I'd like some toast, please.", '吐司，謝謝。', '我想要一些吐司，謝謝。', { M: 'toast' }]] },
    { n: ['Do you want cheese on it?', '上面要加起司嗎？'], o: [['Yes, please.', 'Yes, please. I love cheese.', '要，謝謝。', '要，謝謝，我最愛起司了。', { T: 'cheese' }], ['No, thank you.', 'No cheese, thank you.', '不用，謝謝。', '不要加起司，謝謝。', {}]] },
    { n: ['How many do you want?', '你要幾個？'], o: [['Just one.', 'Just one, please.', '一個就好。', '一個就好，謝謝。', { B: '×1' }], ['Two, please.', 'Can I have two, please?', '兩個，謝謝。', '可以給我兩個嗎？', { B: '×2' }]] },
    { n: ['And something to drink?', '要喝點什麼嗎？'], st: { B: '' }, o: [['Soy milk, please.', "I'd like a cup of soy milk, please.", '豆漿，謝謝。', '我想要一杯豆漿，謝謝。', { R: 'soymilk' }], ['Orange juice, please.', "I'd like some orange juice, please.", '柳橙汁，謝謝。', '我想要一些柳橙汁，謝謝。', { R: 'juice' }], ['Water, please.', "I'd like some water, please.", '水，謝謝。', '我想要一些水，謝謝。', { R: 'water' }]] },
    { n: ['Is it for here or to go?', '要在這裡吃，還是外帶？'], o: [['For here, please.', 'For here, please. Thank you.', '在這裡吃，謝謝。', '我要在這裡吃，謝謝你。', { L: 'fork' }], ['To go, please.', "To go, please. I'm going to school.", '外帶，謝謝。', '我要外帶，謝謝，我要去上學。', { L: 'bag' }]] },
    { n: ['That is sixty dollars, please.', '一共六十元，謝謝。'], st: { B: '$60' }, o: [['Here you are.', 'Here you are. Have a nice day!', '給你。', '給你，祝你有美好的一天！', { B: '' }], ['Thank you!', 'Here is the money. Thank you!', '謝謝！', '錢在這裡，謝謝！', { B: '' }]] }
  ], bye: ['Thank you! Have a good day!', '謝謝！祝你有美好的一天！']
});
EF.U({
  id: 'market', words: [['apple', 'apple', '蘋果'], ['banana', 'banana', '香蕉'], ['tomato', 'tomato', '番茄'], ['carrot', 'carrot', '紅蘿蔔'], ['bread', 'bread', '麵包'], ['cart', 'cart', '推車'], ['bag', 'bag', '袋子'], ['money', 'money', '錢']],
  sayW: [1, 3, 2, 4], cover: { L: 'apple', M: 'bread', R: 'tomato' },
  sound: { p: 'END', let: 'cart', how: EF.TIP.end, pairs: [['cart', 'car'], ['bean', 'bee'], ['rice', 'rye'], ['bike', 'buy']], say: ['cart', 'bread', 'rice'] },
  lines: [['Where is the bread?', '麵包在哪裡？'], ['I need some tomatoes.', '我需要一些番茄。'], ['How much is it?', '這個多少錢？'], ['Thank you for your help!', '謝謝你幫我！']],
  who: ['Clerk', '超市店員熊貓', 'b', 'panda', ['#fff', '#2f9a4a', 'apron']], scene: 'market',
  talk: [
    { n: ['Hi! Can I help you?', '嗨！需要幫忙嗎？'], o: [['Where are the apples?', 'Excuse me, where are the apples?', '蘋果在哪裡？', '不好意思，請問蘋果在哪裡？', { L: 'apple' }], ['Where is the bread?', 'Excuse me, where is the bread?', '麵包在哪裡？', '不好意思，請問麵包在哪裡？', { L: 'bread' }]] },
    { n: ['Right over there, next to the bananas.', '就在那邊，香蕉的旁邊。'], st: { R: 'banana' }, o: [['Thank you!', 'I see. Thank you for your help!', '謝謝！', '我看到了，謝謝你幫我！', {}], ['Oh, I see it.', 'Oh, I see it now. Thanks!', '喔，我看到了。', '喔，我現在看到了，謝謝！', {}]] },
    { n: ['Do you need anything else?', '還需要別的嗎？'], o: [['Some tomatoes, please.', 'Yes, I need some tomatoes.', '一些番茄，謝謝。', '要，我需要一些番茄。', { M: 'tomato' }], ['Some carrots, please.', 'Yes, I need some carrots.', '一些紅蘿蔔，謝謝。', '要，我需要一些紅蘿蔔。', { M: 'carrot' }]] },
    { n: ['How many would you like?', '你想要幾個？'], o: [['Three, please.', "I'd like three, please.", '三個，謝謝。', '我想要三個，謝謝。', { B: '×3' }], ['Five, please.', "I'd like five, please.", '五個，謝謝。', '我想要五個，謝謝。', { B: '×5' }]] },
    { n: ['Do you need a bag?', '需要袋子嗎？'], st: { B: '' }, o: [['Yes, please.', 'Yes, please. A big one.', '要，謝謝。', '要，謝謝，我要大的。', { R: 'bag' }], ['No, thank you.', 'No, thank you. I have a bag.', '不用，謝謝。', '不用，謝謝，我自己有袋子。', { R: 'backpack' }]] },
    { n: ['That is ninety dollars.', '一共九十元。'], st: { B: '$90' }, o: [['Here you are.', 'Here is the money. Thank you!', '給你。', '錢在這裡，謝謝！', { B: '' }], ['How much?', 'Excuse me, how much is it?', '多少錢？', '不好意思，請問多少錢？', {}]] }
  ], bye: ['Thank you. See you next time!', '謝謝，下次見！']
});
EF.U({
  id: 'dinner', words: [['ricebowl', 'rice', '白飯'], ['soup', 'soup', '湯'], ['fish', 'fish', '魚'], ['chicken', 'chicken', '雞肉'], ['vegetables', 'vegetables', '青菜'], ['spoon', 'spoon', '湯匙'], ['chopsticks', 'chopsticks', '筷子'], ['water', 'water', '水']],
  sayW: [1, 3, 4, 6], cover: { L: 'soup', M: 'chicken', R: 'ricebowl' },
  sound: { p: 'IY', let: 'ea', how: EF.TIP.IY, pairs: [['eat', 'it'], ['seat', 'sit'], ['feel', 'fill'], ['cheap', 'chip']], say: ['eat', 'please', 'meat'] },
  lines: [['Can I have some soup, please?', '可以給我一些湯嗎？'], ['Can you pass me the spoon, please?', '可以把湯匙遞給我嗎？'], ["It's so yummy!", '好好吃喔！'], ["No, thank you. I'm full.", '不用了，謝謝，我吃飽了。']],
  who: ['Aunt Ruby', '兔子阿姨', 'g', 'rabbit', ['#ff8fb4', '#fff', 'apron']], scene: 'dining',
  talk: [
    { n: ['Dinner is ready! Please wash your hands first.', '晚餐好了！請先洗手。'], o: [["Okay, I'm coming!", "Okay, I'm coming! It smells good.", '好，我來了！', '好，我來了！聞起來好香。', {}], ['My hands are clean.', 'I washed my hands. They are clean.', '我的手是乾淨的。', '我洗過手了，很乾淨。', {}]] },
    { n: ['What would you like to eat first?', '你想先吃什麼？'], o: [['Soup, please.', 'Can I have some soup, please?', '湯，謝謝。', '可以給我一些湯嗎？', { M: 'soup' }], ['Fish, please.', 'Can I have some fish, please?', '魚，謝謝。', '可以給我一些魚嗎？', { M: 'fish' }], ['Chicken, please.', 'Can I have some chicken, please?', '雞肉，謝謝。', '可以給我一些雞肉嗎？', { M: 'chicken' }]] },
    { n: ['Here you are. Is it good?', '給你，好吃嗎？'], o: [["It's yummy!", "It's so yummy! Thank you.", '好好吃！', '真的好好吃！謝謝。', {}], ["It's hot!", "It's good, but it's a little hot.", '好燙！', '很好吃，但是有一點燙。', { R: 'water' }]] },
    { n: ['Can you pass me the spoon, please?', '可以把湯匙遞給我嗎？'], st: { L: 'spoon' }, o: [['Sure!', 'Sure, here you are.', '沒問題！', '沒問題，給你。', { L: '' }], ['This one?', 'Do you mean this one?', '這個嗎？', '你是說這個嗎？', { L: '' }]] },
    { n: ['Would you like some more?', '你還要再吃一點嗎？'], o: [['Yes, please.', 'Yes, please. Just a little.', '要，謝謝。', '要，謝謝，一點點就好。', { R: 'ricebowl' }], ['No, thank you.', "No, thank you. I'm full.", '不用，謝謝。', '不用了，謝謝，我吃飽了。', { M: '' }]] },
    { n: ['Did you like the dinner?', '你喜歡今天的晚餐嗎？'], o: [['Yes, I did.', 'Yes, I did. Thank you for dinner!', '喜歡。', '很喜歡，謝謝你做晚餐！', {}], ['I loved it!', 'I loved it! You are a great cook.', '我超喜歡！', '我超喜歡！你很會煮飯。', {}]] }
  ], bye: ['You are welcome. I am so happy!', '不客氣，我好開心！']
});
