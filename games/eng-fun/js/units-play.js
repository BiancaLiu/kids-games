/* 【units-play.js】樂：約朋友去公園、生日派對、一起運動、去露營。寫法看 units-eat.js */
EF.U({
  id: 'park', words: [['slide', 'slide', '溜滑梯'], ['swing', 'swing', '盪鞦韆'], ['kite', 'kite', '風箏'], ['sandbox', 'sandbox', '沙坑'], ['icecream', 'ice cream', '冰淇淋'], ['bench', 'bench', '長椅'], ['bike', 'bike', '腳踏車'], ['ball', 'ball', '球']],
  sayW: [0, 1, 2, 4], cover: { L: 'swing', M: 'kite', R: 'slide' },
  sound: { p: 'PL', let: 'pl', how: '嘴巴先閉起來，打開的時候，舌尖馬上頂上去。', pairs: [['play', 'pay'], ['plane', 'pain'], ['please', 'peas'], ['plan', 'pan']], say: ['play', 'please', 'plane'] },
  lines: [["Let's play together!", '我們一起玩吧！'], ["Let's go on the swings.", '我們去盪鞦韆。'], ["Let's take turns.", '我們輪流玩。'], ['How about Sunday?', '星期天怎麼樣？']],
  who: ['Max', '小狗麥克斯', 'b', 'dog', ['#e8392b', '#ffc82e', 'tee']], scene: 'park',
  talk: [
    { n: ['Hi! Do you want to play with me?', '嗨！你想跟我一起玩嗎？'], o: [["Yes, let's play!", "Yes, let's play together!", '好，來玩吧！', '好，我們一起玩吧！', {}], ['Okay! Play what?', 'Okay! What do you want to play?', '好！玩什麼？', '好！你想玩什麼？', {}]] },
    { n: ['The swings, or the slide?', '盪鞦韆，還是溜滑梯？'], st: { L: 'swing', R: 'slide' }, o: [['The swings!', "Let's go on the swings!", '盪鞦韆！', '我們去盪鞦韆！', { R: '' }], ['The slide!', "Let's go down the slide!", '溜滑梯！', '我們去溜滑梯！', { L: '' }]] },
    { n: ['Can I go first?', '我可以先玩嗎？'], o: [['Sure, you first.', 'Sure, you can go first.', '好，你先。', '好，你可以先玩。', {}], ["Let's take turns.", "Let's take turns. You go first!", '我們輪流玩。', '我們輪流玩，你先！', {}]] },
    { n: ['Oh no! Are you okay?', '糟糕！你還好嗎？'], o: [["I'm okay.", "I'm okay. Thank you.", '我沒事。', '我沒事，謝謝你。', {}], ['It hurts.', 'It hurts a little.', '好痛。', '有一點痛。', { M: 'bench' }]] },
    { n: ["Let's have some ice cream!", '我們來吃冰淇淋吧！'], st: { M: 'icecream' }, o: [['Good idea!', "Good idea! I'm hungry.", '好主意！', '好主意！我餓了。', {}], ['Yummy!', 'Yummy! I love ice cream.', '好好吃！', '好好吃！我最愛冰淇淋了。', {}]] },
    { n: ['Can we play again tomorrow?', '我們明天可以再一起玩嗎？'], o: [['Yes! What time?', 'Yes, we can! What time?', '好！幾點？', '可以啊！幾點？', { B: '4:00' }], ["Sorry, I can't.", "Sorry, I can't. How about Sunday?", '抱歉，不行。', '抱歉不行，星期天怎麼樣？', { B: 'Sunday' }]] }
  ], bye: ['See you! That was so much fun!', '再見！今天真好玩！']
});
EF.U({
  id: 'party', words: [['cake', 'cake', '蛋糕'], ['candle', 'candle', '蠟燭'], ['present', 'present', '禮物'], ['balloon', 'balloon', '氣球'], ['partyhat', 'party hat', '派對帽'], ['cookie', 'cookie', '餅乾'], ['juice', 'juice', '果汁'], ['robot', 'robot', '機器人']],
  sayW: [0, 2, 3, 1], cover: { L: 'present', M: 'cake', R: 'partyhat' },
  sound: { p: 'TH', let: 'th', how: EF.TIP.TH, pairs: [['three', 'free'], ['thin', 'fin'], ['thirst', 'first'], ['thought', 'fought']], say: ['birthday', 'three', 'thank you'] },
  lines: [['Happy birthday!', '生日快樂！'], ['This is a present for you.', '這是送你的禮物。'], ["I'm glad you like it.", '你喜歡，我好開心。'], ["Let's sing together!", '我們一起唱歌吧！']],
  who: ['Max', '小狗麥克斯', 'b', 'dog', ['#ffc82e', '#e8392b', 'tee']], scene: 'party',
  talk: [
    { n: ['Hi! Welcome to my birthday party!', '嗨！歡迎來我的生日派對！'], st: { R: 'partyhat' }, o: [['Happy birthday!', 'Happy birthday, Max!', '生日快樂！', '麥克斯，生日快樂！', {}], ['Thank you, Max!', 'Thank you for inviting me!', '謝謝你，麥克斯！', '謝謝你邀請我！', {}]] },
    { n: ['Oh, what is this?', '哇，這是什麼？'], st: { L: 'present' }, o: [['A present!', 'This is a present for you.', '禮物！', '這是送你的禮物。', {}], ['Open it!', 'Please open it!', '打開看看！', '請打開看看！', {}]] },
    { n: ['Wow, a robot! I love it!', '哇，是機器人！我好喜歡！'], st: { L: 'robot' }, o: [["I'm glad.", "I'm glad you like it.", '太好了。', '你喜歡，我好開心。', {}], ["Let's play!", "Let's play with it!", '來玩吧！', '我們來玩這個吧！', {}]] },
    { n: ['Time for cake! Do you want a big piece?', '吃蛋糕囉！你要大塊的嗎？'], st: { M: 'cake' }, o: [['Yes, please!', 'Yes, please! It looks great.', '要，謝謝！', '要，謝謝！看起來好棒。', {}], ['A small one, please.', 'Just a small one, please.', '小塊的，謝謝。', '小塊的就好，謝謝。', {}]] },
    { n: ['Can you sing with us?', '你可以跟我們一起唱歌嗎？'], st: { R: 'singing' }, o: [['Sure!', "Sure! Let's sing together!", '當然！', '當然！我們一起唱歌吧！', {}], ["I'm a little shy.", "I'm a little shy, but I can try.", '我有點害羞。', '我有點害羞，不過我可以試試看。', {}]] }
  ], bye: ['This is the best birthday ever!', '這是我最棒的生日！']
});
EF.U({
  id: 'sports', words: [['run', 'run', '跑步'], ['jump', 'jump', '跳'], ['kick', 'kick', '踢'], ['throw', 'throw', '丟'], ['catch', 'catch', '接住'], ['basketball', 'basketball', '籃球'], ['team', 'team', '隊伍'], ['trophy', 'win', '贏']],
  sayW: [1, 3, 4, 6], cover: { L: 'jump', M: 'basketball', R: 'trophy' },
  sound: { p: 'IH', let: 'i', how: EF.TIP.IH, pairs: [['hit', 'heat'], ['ship', 'sheep'], ['fit', 'feet'], ['bit', 'beat']], say: ['kick', 'win', 'hit'] },
  lines: [['Can I play with you?', '我可以跟你們一起玩嗎？'], ['Catch the ball!', '接球！'], ["Don't worry. Try again!", '別擔心，再試一次！'], ['We did it! Good job!', '我們做到了！做得好！']],
  who: ['Lily', '小兔莉莉', 'g', 'rabbit', ['#e8392b', '#fff', 'tee']], scene: 'park',
  talk: [
    { n: ['We need one more player. Can you play?', '我們還缺一個人，你可以一起玩嗎？'], st: { M: 'basketball' }, o: [['Yes, I can!', 'Yes, I can play with you!', '可以！', '可以，我跟你們一起玩！', {}], ['How do I play?', 'Okay, but how do I play?', '要怎麼玩？', '好，可是要怎麼玩？', {}]] },
    { n: ['Just throw the ball to me!', '把球丟給我就好！'], st: { L: 'throw' }, o: [['Catch!', 'Here you go! Catch the ball!', '接住！', '來囉！接球！', { M: '' }], ['Are you ready?', 'Are you ready? Catch!', '準備好了嗎？', '準備好了嗎？接住！', { M: '' }]] },
    { n: ['Oh no! I missed it!', '糟糕！我沒接到！'], st: { L: '' }, o: [["That's okay.", "That's okay. Try again!", '沒關係。', '沒關係，再試一次！', { M: 'basketball' }], ["Don't worry.", "Don't worry. You can do it!", '別擔心。', '別擔心，你做得到！', { M: 'basketball' }]] },
    { n: ['I got it! Look, our team won!', '我接到了！你看，我們贏了！'], st: { R: 'trophy' }, o: [['We did it!', 'We did it! Good job!', '我們做到了！', '我們做到了！做得好！', {}], ['Good game!', 'Good game! You are so fast!', '好精彩！', '好精彩！你跑得好快！', {}]] },
    { n: ["I'm thirsty. Let's take a break.", '我好渴，我們休息一下吧。'], st: { M: '', L: 'water' }, o: [['Me, too.', 'Me, too. I need some water.', '我也是。', '我也是，我想喝水。', {}], ['Good idea.', "Good idea. Let's sit down.", '好主意。', '好主意，我們坐一下吧。', { M: 'bench' }]] }
  ], bye: ['You are a great player! See you next time!', '你好厲害！下次見！']
});
EF.U({
  id: 'camp', words: [['tent', 'tent', '帳篷'], ['campfire', 'campfire', '營火'], ['flashlight', 'flashlight', '手電筒'], ['sleepingbag', 'sleeping bag', '睡袋'], ['star', 'star', '星星'], ['moon', 'moon', '月亮'], ['bug', 'bug', '蟲子'], ['marshmallow', 'marshmallow', '棉花糖']],
  sayW: [0, 2, 3, 4], cover: { L: 'tent', M: 'campfire', R: 'flashlight', W: 'night' },
  sound: { p: 'AH', let: 'u', how: EF.TIP.AH, pairs: [['cup', 'cap'], ['hut', 'hat'], ['fun', 'fan'], ['bug', 'bag']], say: ['bug', 'fun', 'sun'] },
  lines: [["Let's put up the tent first.", '我們先搭帳篷吧。'], ['I have a flashlight.', '我有手電筒。'], ["I think it's a bug.", '我覺得是蟲子。'], ['I see the moon and the stars.', '我看到月亮和星星。']],
  who: ['Ben', '小熊班班', 'b', 'cub', ['#e8392b', '#ffc82e', 'tee']], scene: 'camp',
  talk: [
    { n: ['We are here! What can we do first?', '我們到了！先做什麼好呢？'], o: [['The tent!', "Let's put up the tent first.", '搭帳篷！', '我們先搭帳篷吧。', { L: 'tent' }], ["Let's eat!", "Let's eat something first.", '吃東西！', '我們先吃點東西吧。', { L: 'marshmallow' }]] },
    { n: ['Can you hold this for me?', '可以幫我拿一下這個嗎？'], st: { M: 'sleepingbag' }, o: [['Sure!', 'Sure, I can hold it.', '沒問題！', '沒問題，我可以拿。', {}], ['Is it heavy?', 'Okay. Is it heavy?', '會很重嗎？', '好，會很重嗎？', {}]] },
    { n: ['It is so dark now. Do you have a light?', '天好黑喔，你有燈嗎？'], st: { W: 'night', M: '' }, o: [['Yes, I do.', 'Yes, I have a flashlight.', '有。', '有，我有手電筒。', { R: 'flashlight' }], ["No, I don't.", "No, I don't. Do you have one?", '沒有。', '沒有，你有嗎？', { R: 'campfire' }]] },
    { n: ['What is that sound?', '那是什麼聲音？'], o: [["It's a bug.", "I think it's a bug.", '是蟲子。', '我覺得是蟲子。', { M: 'bug' }], ["I don't know.", "I don't know. I'm scared.", '我不知道。', '我不知道，我好怕。', { M: 'question' }]] },
    { n: ["Don't worry. Look at the sky! What do you see?", '別擔心，看看天空！你看到什麼？'], o: [['I see the moon.', 'I see the moon and the stars.', '我看到月亮。', '我看到月亮和星星。', { M: 'moon' }], ['So many stars!', 'I see so many stars!', '好多星星！', '我看到好多好多星星！', { M: 'star' }]] }
  ], bye: ['Good night! This is a great trip!', '晚安！這次旅行真棒！']
});
