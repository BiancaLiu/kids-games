/* 【units-home.js】住：帶朋友看我家、做家事、接電話、睡覺前。寫法看 units-eat.js */
EF.U({
  id: 'myhome', words: [['livingroom', 'living room', '客廳'], ['bedroom', 'bedroom', '臥室'], ['kitchen', 'kitchen', '廚房'], ['bathroom', 'bathroom', '浴室'], ['sofa', 'sofa', '沙發'], ['lamp', 'lamp', '檯燈'], ['rug', 'rug', '地毯'], ['window', 'window', '窗戶']],
  sayW: [2, 3, 0, 6], cover: { L: 'kitchen', M: 'sofa', R: 'bedroom' },
  sound: { p: 'R', let: 'r', how: EF.TIP.R, pairs: [['red', 'wed'], ['ring', 'wing'], ['right', 'white'], ['rake', 'wake']], say: ['room', 'red', 'rug'] },
  lines: [['Welcome to my home!', '歡迎來我家！'], ['Please come in.', '請進。'], ["Let's see my bedroom first.", '先看我的臥室吧。'], ["The bathroom is on the left.", '浴室在左邊。']],
  who: ['Max', '小狗麥克斯', 'b', 'dog', ['#46b35c', '#ffc82e', 'tee']], scene: 'living',
  talk: [
    { n: ['Hi! Thank you for inviting me.', '嗨！謝謝你邀請我。'], o: [['Come in!', 'Hi, Max! Please come in.', '進來吧！', '嗨，麥克斯！請進。', { L: 'door' }], ['Welcome!', 'Welcome to my home!', '歡迎！', '歡迎來我家！', { L: 'house' }]] },
    { n: ['Wow, your home is so nice! What can I see first?', '哇，你家好棒！我可以先看哪裡？'], o: [['The kitchen.', "Let's see the kitchen first.", '廚房。', '先看廚房吧。', { L: 'kitchen' }], ['My bedroom.', "Let's see my bedroom first.", '我的臥室。', '先看我的臥室吧。', { L: 'bedroom' }], ['The living room.', "Let's see the living room first.", '客廳。', '先看客廳吧。', { L: 'livingroom' }]] },
    { n: ['Can I sit here?', '我可以坐這裡嗎？'], st: { M: 'sofa' }, o: [['Sure!', 'Sure. Please sit down.', '當然！', '當然可以，請坐。', {}], ['Yes, you can.', 'Yes, you can sit on the sofa.', '可以。', '可以，你可以坐在沙發上。', {}]] },
    { n: ['Where is the bathroom?', '浴室在哪裡？'], o: [['Over there.', "It's over there, on the left.", '在那邊。', '在那邊，左手邊。', { R: 'bathroom' }], ['This way.', 'This way, please.', '這邊。', '這邊請。', { R: 'bathroom' }]] },
    { n: ['I like your home! Do you want to play?', '我喜歡你家！想不想玩？'], o: [["Yes, let's play!", "Yes, let's play in my room!", '好，來玩吧！', '好，到我房間玩吧！', { R: 'toys' }], ['Snack first!', "Let's have a snack first.", '先吃點心！', '我們先吃點心吧。', { R: 'cookie' }]] }
  ], bye: ['Great! This is so much fun!', '太好了！真好玩！']
});
EF.U({
  id: 'chores', words: [['broom', 'broom', '掃把'], ['mop', 'mop', '拖把'], ['dishes', 'dishes', '碗盤'], ['trash', 'trash', '垃圾'], ['plant', 'plant', '植物'], ['table', 'table', '桌子'], ['window', 'window', '窗戶'], ['chair', 'chair', '椅子']],
  sayW: [0, 2, 3, 7], cover: { L: 'broom', M: 'dishes', R: 'trash' },
  sound: { p: 'CH', let: 'ch', how: EF.TIP.CH, pairs: [['chair', 'share'], ['chop', 'shop'], ['watch', 'wash'], ['cheap', 'sheep']], say: ['chair', 'watch', 'kitchen'] },
  lines: [['What can I do?', '我可以做什麼？'], ["I'll sweep the floor.", '我來掃地。'], ['I can wash the dishes.', '我會洗碗。'], ['I can take out the trash.', '我可以倒垃圾。']],
  who: ['Aunt Ruby', '兔子阿姨', 'g', 'rabbit', ['#ff8fb4', '#fff', 'apron']], scene: 'dining',
  talk: [
    { n: ['The house is messy. Can you help me clean?', '家裡好亂，你可以幫我打掃嗎？'], o: [['Sure, I can.', 'Sure, I can help you.', '沒問題。', '沒問題，我來幫你。', {}], ['What can I do?', 'Okay. What can I do?', '我可以做什麼？', '好，我可以做什麼？', {}]] },
    { n: ['Do you want to sweep, or wash the dishes?', '你想掃地，還是洗碗？'], st: { L: 'broom', R: 'dishes' }, o: [["I'll sweep.", "I'll sweep the floor.", '我掃地。', '我來掃地。', { R: '' }], ["I'll wash the dishes.", 'I want to wash the dishes.', '我洗碗。', '我想要洗碗。', { L: '' }]] },
    { n: ['Great! Can you water the plant, too?', '太好了！也可以幫植物澆水嗎？'], st: { M: 'plant' }, o: [['Okay!', 'Okay, I can water the plant.', '好！', '好，我可以幫植物澆水。', { T: 'water' }], ['How much water?', 'How much water does it need?', '多少水？', '它需要多少水？', { T: 'water' }]] },
    { n: ['Who can take out the trash?', '誰可以倒垃圾？'], st: { L: '', R: 'trash', T: '' }, o: [['I can!', 'I can take out the trash.', '我可以！', '我可以倒垃圾。', { R: '' }], ["Let's go together.", "It's heavy. Let's go together.", '一起去吧。', '好重喔，我們一起去吧。', { R: '' }]] },
    { n: ['Wow, it looks so clean! Are you tired?', '哇，看起來好乾淨！你累了嗎？'], st: { L: 'star' }, o: [['A little.', "A little, but I'm happy.", '有一點。', '有一點，可是我很開心。', {}], ['Not at all.', 'Not at all. It was fun!', '一點也不累。', '一點也不累，很好玩！', {}]] }
  ], bye: ["Thank you for helping. Let's have some cookies!", '謝謝你幫忙，來吃餅乾吧！']
});
EF.U({
  id: 'phone', words: [['phone', 'phone', '電話'], ['clock', 'clock', '時鐘'], ['house', 'house', '房子'], ['bike', 'bike', '腳踏車'], ['ball', 'ball', '球'], ['dog', 'dog', '狗'], ['pizza', 'pizza', '披薩'], ['message', 'message', '訊息']],
  sayW: [0, 1, 6, 3], cover: { L: 'phone', M: 'pizza', R: 'ball' },
  sound: { p: 'F', let: 'f', how: EF.TIP.F, pairs: [['fan', 'pan'], ['four', 'pour'], ['fine', 'pine'], ['face', 'pace']], say: ['phone', 'four', 'fine'] },
  lines: [['May I speak to Max, please?', '請問麥克斯在嗎？'], ["I'm reading a book.", '我在看書。'], ["I can come at two o'clock.", '我兩點可以過去。'], ['See you soon. Bye!', '等一下見，再見！']],
  who: ['Max', '小狗麥克斯', 'b', 'dog', ['#46b35c', '#ffc82e', 'tee']], scene: 'living',
  talk: [
    { n: ['Hello? Who is this?', '喂？請問是哪位？'], st: { L: 'phone' }, o: [["It's me!", "Hi, Max! It's me, your friend.", '是我啦！', '嗨，麥克斯！是我，你的朋友。', {}], ['Is this Max?', 'Hello! May I speak to Max, please?', '是麥克斯嗎？', '你好！請問麥克斯在嗎？', {}]] },
    { n: ['Oh, hi! It is Max. What are you doing?', '喔，嗨！我就是麥克斯。你在做什麼？'], o: [["I'm reading.", "I'm reading a book.", '我在看書。', '我正在看一本書。', { R: 'book' }], ["I'm playing.", "I'm playing with my dog.", '我在玩。', '我在跟我的狗玩。', { R: 'dog' }], ["I'm eating.", "I'm eating some pizza.", '我在吃東西。', '我在吃披薩。', { R: 'pizza' }]] },
    { n: ['Do you want to come over today?', '你今天要不要來我家？'], st: { M: 'house' }, o: [['Yes, I do!', "Yes, I'd love to!", '我要！', '好啊，我很想去！', {}], ['Let me ask.', 'Let me ask my family first.', '我問一下。', '我先問一下家人。', {}]] },
    { n: ['What time can you come?', '你幾點可以過來？'], o: [['At two.', "I can come at two o'clock.", '兩點。', '我兩點可以過去。', { B: '2:00' }], ['At four.', "I can come at four o'clock.", '四點。', '我四點可以過去。', { B: '4:00' }]] },
    { n: ['Can you bring your ball?', '你可以帶球來嗎？'], st: { R: 'ball', B: '' }, o: [['Sure!', "Sure, I'll bring my ball.", '沒問題！', '沒問題，我會帶球去。', {}], ["Sorry, I can't.", "Sorry, I can't find my ball.", '抱歉，不行。', '抱歉，我找不到我的球。', { R: '' }]] },
    { n: ['Okay. See you soon!', '好，等一下見！'], o: [['Bye!', 'See you soon. Bye!', '再見！', '等一下見，再見！', { L: '' }], ['See you!', 'Okay, see you at your house!', '到時候見！', '好，你家見！', { L: '' }]] }
  ], bye: ['Bye, bye!', '掰掰！']
});
EF.U({
  id: 'bedtime', words: [['pajamas', 'pajamas', '睡衣'], ['toothbrush', 'toothbrush', '牙刷'], ['bath', 'bath', '泡澡'], ['book', 'book', '書'], ['lamp', 'lamp', '檯燈'], ['pillow', 'pillow', '枕頭'], ['bed', 'bed', '床'], ['moon', 'moon', '月亮']],
  sayW: [1, 3, 5, 7], cover: { L: 'toothbrush', M: 'book', R: 'pillow', W: 'night' },
  sound: { p: 'D', let: 'bed', how: EF.TIP.D, pairs: [['bed', 'bet'], ['feed', 'feet'], ['ride', 'write'], ['card', 'cart']], say: ['bed', 'read', 'good'] },
  lines: [["I'm ready for bed.", '我準備好要睡覺了。'], ['I brushed my teeth.', '我刷好牙了。'], ['I want to read this one.', '我想看這一本。'], ['Please turn off the light.', '請關燈。']],
  who: ['Aunt Ruby', '兔子阿姨', 'g', 'rabbit', ['#8fa9ee', '#ffe08a', 'tee']], scene: 'bedroom',
  talk: [
    { n: ['It is nine. It is time for bed.', '九點了，該睡覺了。'], st: { W: 'night', B: '9:00' }, o: [['Okay.', "Okay, I'm ready for bed.", '好。', '好，我準備好要睡覺了。', { B: '' }], ['Five more minutes!', 'Can I have five more minutes, please?', '再五分鐘！', '拜託，可以再給我五分鐘嗎？', { B: '9:05' }]] },
    { n: ['Did you take a bath?', '你洗澡了嗎？'], st: { L: 'bath', B: '' }, o: [['Yes, I did.', 'Yes, I took a bath.', '洗了。', '有，我洗過澡了。', { L: 'pajamas' }], ['Not yet.', "Not yet. I'll do it now.", '還沒。', '還沒，我現在就去。', {}]] },
    { n: ['Did you brush your teeth?', '你刷牙了嗎？'], st: { L: 'toothbrush' }, o: [['Yes, of course!', 'Yes, I brushed my teeth.', '當然！', '有，我刷好牙了。', {}], ['Oh, I forgot.', "Oh, I forgot. I'll do it now.", '啊，我忘了。', '啊，我忘了，我現在就去。', {}]] },
    { n: ['Which book do you want to read?', '你想看哪一本書？'], st: { M: 'book' }, o: [['This one.', 'I want to read this one.', '這一本。', '我想看這一本。', {}], ['The dinosaur book.', 'I want to read the dinosaur book.', '恐龍那本。', '我想看恐龍那一本。', { M: 'dinosaur' }]] },
    { n: ['Can I turn off the light?', '我可以關燈嗎？'], st: { R: 'lamp' }, o: [['Yes, please.', 'Yes, please turn it off.', '可以，謝謝。', '可以，請關燈。', { R: 'moon' }], ['Not now, please.', 'Not now, please. Leave it on.', '先不要，拜託。', '先不要，拜託讓它亮著。', {}]] },
    { n: ['Good night. Sweet dreams!', '晚安，祝你有個好夢！'], o: [['Good night!', 'Good night! See you tomorrow.', '晚安！', '晚安！明天見。', {}], ['You, too!', 'You, too! Sweet dreams!', '你也是！', '你也是，祝你有個好夢！', {}]] }
  ], bye: ['Sleep well. See you in the morning!', '好好睡，明天早上見！']
});
