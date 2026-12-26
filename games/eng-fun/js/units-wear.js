/* 【units-wear.js】衣：今天穿什麼、買衣服、找襪子、洗衣服。寫法看 units-eat.js */
EF.U({
  id: 'weather', words: [['tshirt', 'T-shirt', 'T 恤'], ['shorts', 'shorts', '短褲'], ['jacket', 'jacket', '外套'], ['raincoat', 'raincoat', '雨衣'], ['umbrella', 'umbrella', '雨傘'], ['cap', 'hat', '帽子'], ['gloves', 'gloves', '手套'], ['boots', 'boots', '靴子']],
  sayW: [6, 2, 4, 3], cover: { L: 'umbrella', M: 'jacket', R: 'boots', W: 'rain' },
  sound: { p: 'V', let: 'v', how: EF.TIP.V, pairs: [['vest', 'west'], ['vet', 'wet'], ['vine', 'wine'], ['vow', 'wow']], say: ['vest', 'very', 'gloves'] },
  lines: [["It's raining outside.", '外面在下雨。'], ['I want to wear a jacket.', '我想穿外套。'], ['Where is my umbrella?', '我的雨傘在哪裡？'], ["I'm ready. Let's go!", '我準備好了，走吧！']],
  who: ['Aunt Ruby', '兔子阿姨', 'g', 'rabbit', ['#ff8fb4', '#fff', 'tee']], scene: 'bedroom',
  talk: [
    { n: ['Good morning! How is the weather today?', '早安！今天天氣怎麼樣？'], o: [["It's sunny.", "It's sunny and hot today.", '晴天。', '今天是晴天，很熱。', { W: 'sun' }], ["It's raining.", "It's raining outside.", '在下雨。', '外面在下雨。', { W: 'rain' }], ["It's cold.", "It's cold and windy today.", '很冷。', '今天很冷，風很大。', { W: 'wind' }]] },
    { n: ['I see. What do you want to wear?', '這樣啊，那你想穿什麼？'], o: [['A T-shirt.', 'I want to wear a T-shirt.', 'T 恤。', '我想穿 T 恤。', { M: 'tshirt' }], ['A jacket.', 'I want to wear a jacket.', '外套。', '我想穿外套。', { M: 'jacket' }], ['My raincoat.', 'I want to wear my raincoat.', '我的雨衣。', '我想穿我的雨衣。', { M: 'raincoat' }]] },
    { n: ["Don't forget your hat!", '別忘了你的帽子！'], st: { L: 'cap' }, o: [['Got it!', 'Got it. Thank you!', '知道了！', '知道了，謝謝！', {}], ['Where is it?', 'Where is my hat?', '在哪裡？', '我的帽子在哪裡？', {}]] },
    { n: ['What about your shoes?', '那鞋子呢？'], o: [['My boots.', 'I want to wear my boots.', '我的靴子。', '我想穿我的靴子。', { R: 'boots' }], ['My red shoes.', 'I like my red shoes.', '我的紅鞋子。', '我喜歡我的紅鞋子。', { R: 'shoes' }]] },
    { n: ['Are you ready to go?', '準備好要出門了嗎？'], o: [["Yes, I'm ready.", "Yes, I'm ready. Let's go!", '準備好了。', '我準備好了，走吧！', {}], ['Wait a minute.', 'Wait a minute, please.', '等一下。', '請等一下。', {}]] }
  ], bye: ['You look great! Have fun today!', '你看起來很棒！今天玩得開心！']
});
EF.U({
  id: 'shopping', words: [['shirt', 'shirt', '襯衫'], ['skirt', 'skirt', '裙子'], ['dress', 'dress', '洋裝'], ['pants', 'pants', '長褲'], ['shoes', 'shoes', '鞋子'], ['socks', 'socks', '襪子'], ['big', 'big', '大的'], ['small', 'small', '小的']],
  sayW: [0, 4, 3, 2], cover: { L: 'shirt', M: 'shoes', R: 'dress' },
  sound: { p: 'SH', let: 'sh', how: EF.TIP.SH, pairs: [['she', 'see'], ['shoe', 'sue'], ['ship', 'sip'], ['sheet', 'seat']], say: ['shoes', 'shirt', 'shop'] },
  lines: [["I'm looking for a shirt.", '我在找襯衫。'], ["It's too big for me.", '這件對我來說太大了。'], ['Can I try it on?', '我可以試穿嗎？'], ['How much is it?', '這個多少錢？']],
  who: ['Clerk', '服飾店小狐', 'g', 'fox', ['#fff', '#d9447a', 'vest']], scene: 'clothes',
  talk: [
    { n: ['Hello! Are you looking for something?', '你好！在找什麼嗎？'], o: [['A shirt, please.', "Yes, I'm looking for a shirt.", '襯衫，謝謝。', '對，我在找襯衫。', { M: 'shirt' }], ['Shoes, please.', "Yes, I'm looking for some shoes.", '鞋子，謝謝。', '對，我在找鞋子。', { M: 'shoes' }], ['Pants, please.', "Yes, I'm looking for some pants.", '長褲，謝謝。', '對，我在找長褲。', { M: 'pants' }]] },
    { n: ['How about this?', '這個怎麼樣？'], o: [['I like it!', "I like it. It's cool!", '我喜歡！', '我喜歡，好酷喔！', { T: 'star' }], ["It's too big.", "It's too big for me.", '太大了。', '這個對我來說太大了。', { R: 'big' }]] },
    { n: ['What size do you wear?', '你穿什麼尺寸？'], o: [['Small.', 'I wear a small.', '小號。', '我穿小號。', { B: 'S', R: '' }], ['Medium.', 'I wear a medium.', '中號。', '我穿中號。', { B: 'M', R: '' }], ['Large.', 'I wear a large.', '大號。', '我穿大號。', { B: 'L', R: '' }]] },
    { n: ['Do you want to try it on?', '要試穿看看嗎？'], st: { B: '' }, o: [['Yes, please.', 'Yes, please. Can I try it on?', '要，謝謝。', '要，謝謝，我可以試穿嗎？', { L: 'door' }], ['No, thanks.', "No, thanks. I'm just looking.", '不用，謝謝。', '不用，謝謝，我只是看看。', {}]] },
    { n: ['It looks great on you!', '你穿起來很好看！'], o: [['How much is it?', 'Thank you. How much is it?', '多少錢？', '謝謝，這個多少錢？', {}], ['Really?', 'Really? Thank you!', '真的嗎？', '真的嗎？謝謝！', {}]] },
    { n: ['It is two hundred dollars.', '兩百元。'], st: { B: '$200' }, o: [["I'll take it.", "Okay, I'll take it. Thank you!", '我要買。', '好，我要買，謝謝！', { B: '', R: 'bag' }], ['Not today.', 'Not today, thank you.', '今天先不要。', '今天先不要，謝謝。', { B: '' }]] }
  ], bye: ['Thank you. Come again!', '謝謝，歡迎再來！']
});
EF.U({
  id: 'lost', words: [['socks', 'socks', '襪子'], ['bed', 'bed', '床'], ['box', 'box', '箱子'], ['chair', 'chair', '椅子'], ['desk', 'desk', '書桌'], ['keys', 'keys', '鑰匙'], ['toys', 'toys', '玩具'], ['door', 'door', '門']],
  sayW: [2, 5, 6, 3], cover: { L: 'box', M: 'socks', R: 'toys' },
  sound: { p: 'Z', let: 's', how: EF.TIP.Z, pairs: [['eyes', 'ice'], ['peas', 'peace'], ['buzz', 'bus'], ['prize', 'price']], say: ['keys', 'toys', 'eyes'] },
  lines: [['Where is my sock?', '我的襪子在哪裡？'], ["It isn't under the bed.", '不在床底下。'], ['I see toys in the box.', '我看到箱子裡有玩具。'], ["It's on the chair!", '在椅子上！']],
  who: ['Ben', '小熊班班', 'b', 'cub', ['#e8392b', '#ffc82e', 'tee']], scene: 'bedroom',
  talk: [
    { n: ["Oh no! I can't find my sock!", '糟糕！我找不到我的襪子！'], o: [['What color is it?', 'What color is your sock?', '什麼顏色的？', '你的襪子是什麼顏色？', {}], ['Let me help.', 'Let me help you find it.', '我來幫忙。', '我幫你一起找。', {}]] },
    { n: ['It is blue. Is it under the bed?', '是藍色的。會不會在床底下？'], st: { L: 'bed' }, o: [["No, it isn't.", "No, it isn't under the bed.", '沒有。', '沒有，不在床底下。', {}], ['Let me see.', 'Let me look under the bed.', '我看看。', '我看看床底下。', {}]] },
    { n: ['Is it in the box?', '會不會在箱子裡？'], st: { R: 'box' }, o: [['No, just toys.', 'No, I see toys in the box.', '沒有，只有玩具。', '沒有，我看到箱子裡是玩具。', { R: 'toys' }], ['Not here.', "No, it's not in the box.", '不在這裡。', '沒有，不在箱子裡。', { R: 'box' }]] },
    { n: ['Hmm. Where is it?', '嗯，到底在哪裡呢？'], st: { M: 'chairsock' }, tip: '看看椅子上有什麼？', o: [['On the chair!', "It's on the chair!", '在椅子上！', '它在椅子上！', { M: 'socks' }], ['I found it!', 'I found it on the chair!', '我找到了！', '我在椅子上找到了！', { M: 'socks' }]] },
    { n: ['You found it! Thank you so much!', '你找到了！太謝謝你了！'], o: [["You're welcome.", "You're welcome. I'm happy to help.", '不客氣。', '不客氣，我很高興能幫忙。', {}], ['No problem!', 'No problem, Ben!', '小事一件！', '小事一件，班班！', {}]] }
  ], bye: ['Now I can go to school. Bye!', '現在我可以去上學了，再見！']
});
EF.U({
  id: 'laundry', words: [['towel', 'towel', '毛巾'], ['basket', 'basket', '籃子'], ['soap', 'soap', '肥皂'], ['water', 'water', '水'], ['clean', 'clean', '乾淨的'], ['dirty', 'dirty', '髒髒的'], ['shirt', 'shirt', '襯衫'], ['sun', 'sun', '太陽']],
  sayW: [0, 1, 4, 5], cover: { L: 'basket', M: 'soap', R: 'towel' },
  sound: { p: 'L', let: 'l', how: EF.TIP.L, pairs: [['light', 'right'], ['long', 'wrong'], ['lock', 'rock'], ['lane', 'rain']], say: ['clean', 'long', 'light'] },
  lines: [['Can I help you?', '我可以幫忙嗎？'], ['This shirt is dirty.', '這件襯衫髒了。'], ["Let's wash the towels first.", '我們先洗毛巾吧。'], ["Let's dry it in the sun.", '拿去太陽下晒乾吧。']],
  who: ['Aunt Ruby', '兔子阿姨', 'g', 'rabbit', ['#ff8fb4', '#fff', 'apron']], scene: 'yard',
  talk: [
    { n: ["It's laundry day! Can you help me?", '今天要洗衣服！你可以幫忙嗎？'], st: { L: 'basket' }, o: [['Yes, I can.', 'Yes, I can help you.', '可以。', '可以，我來幫你。', {}], ['What can I do?', 'Sure! What can I do?', '我可以做什麼？', '沒問題！我可以做什麼？', {}]] },
    { n: ['Is this shirt clean or dirty?', '這件襯衫是乾淨的還是髒的？'], st: { M: 'dirty' }, o: [["It's dirty.", "It's dirty. Let's wash it.", '髒的。', '髒的，我們來洗吧。', {}], ["It's not clean.", "Look! It's not clean.", '不乾淨。', '你看！它不乾淨。', {}]] },
    { n: ['You are right. What do we need?', '沒錯。我們需要什麼？'], o: [['Soap and water.', 'We need soap and water.', '肥皂和水。', '我們需要肥皂和水。', { R: 'soap' }], ['Some water.', 'We need some water.', '一些水。', '我們需要一些水。', { R: 'water' }]] },
    { n: ['Look, it is clean now! Where can we dry it?', '你看，乾淨了！要晒在哪裡？'], st: { M: 'clean' }, o: [['In the sun.', "Let's dry it in the sun.", '太陽下。', '拿去太陽下晒乾吧。', { R: 'sun' }], ['Over there.', 'We can dry it over there.', '那邊。', '我們可以晒在那邊。', { R: '' }]] },
    { n: ['Good idea! Can you fold the towels, too?', '好主意！你也可以摺毛巾嗎？'], st: { L: 'towel' }, o: [['Like this?', 'Do I fold it like this?', '像這樣嗎？', '是像這樣摺嗎？', {}], ['Yes, I can.', 'Yes, I can fold the towels.', '可以。', '可以，我會摺毛巾。', {}]] }
  ], bye: ['Wow! You did a great job. Thank you!', '哇！你做得真好，謝謝你！']
});
