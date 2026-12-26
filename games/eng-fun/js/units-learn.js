/* 【units-learn.js】育：認識新同學、上課、圖書館、看醫生。寫法看 units-eat.js */
EF.U({
  id: 'newfriend', words: [['friend', 'friend', '朋友'], ['music', 'music', '音樂'], ['drawing', 'drawing', '畫畫'], ['singing', 'singing', '唱歌'], ['swimming', 'swimming', '游泳'], ['book', 'reading', '看書'], ['ball', 'soccer', '足球'], ['cat', 'cat', '貓']],
  sayW: [0, 1, 4, 6], cover: { L: 'drawing', M: 'friend', R: 'ball' },
  sound: { p: 'M', let: 'm', how: EF.TIP.M, pairs: [['same', 'sane'], ['game', 'gain'], ['gum', 'gun'], ['time', 'tine']], say: ['name', 'game', 'time'] },
  lines: [['Nice to meet you.', '很高興認識你。'], ["I'm eight years old.", '我八歲。'], ['I like drawing and singing.', '我喜歡畫畫和唱歌。'], ["Let's sit together.", '我們一起坐吧。']],
  who: ['Max', '小狗麥克斯', 'b', 'dog', ['#46b35c', '#ffc82e', 'tee']], scene: 'classroom',
  talk: [
    { n: ["Hi! I'm Max. I'm new here.", '嗨！我是麥克斯，我剛轉來。'], o: [['Hi, Max!', 'Hi, Max! Nice to meet you.', '嗨，麥克斯！', '嗨，麥克斯！很高興認識你。', {}], ['Welcome!', 'Welcome to our class!', '歡迎！', '歡迎來到我們班！', {}]] },
    { n: ['Nice to meet you, too. How old are you?', '我也很高興認識你。你幾歲？'], o: [["I'm eight.", "I'm eight years old.", '我八歲。', '我今年八歲。', { B: '8' }], ["I'm ten.", "I'm ten years old.", '我十歲。', '我今年十歲。', { B: '10' }], ["I'm twelve.", "I'm twelve years old.", '我十二歲。', '我今年十二歲。', { B: '12' }]] },
    { n: ['What do you like to do?', '你喜歡做什麼？'], st: { B: '' }, o: [['I like drawing.', 'I like drawing and singing.', '我喜歡畫畫。', '我喜歡畫畫和唱歌。', { L: 'drawing' }], ['I like swimming.', 'I like swimming with my family.', '我喜歡游泳。', '我喜歡和家人去游泳。', { L: 'swimming' }], ['I like reading.', 'I like reading books.', '我喜歡看書。', '我喜歡看書。', { L: 'book' }]] },
    { n: ['Cool! Me, too. Do you like soccer?', '好酷！我也是。你喜歡足球嗎？'], st: { R: 'ball' }, o: [['Yes, I do!', 'Yes, I do. How about you?', '喜歡！', '喜歡，那你呢？', {}], ['Not really.', 'Not really, but I can try.', '還好。', '還好，不過我可以試試看。', {}]] },
    { n: ['Can I sit with you at lunch?', '午餐可以跟你一起坐嗎？'], st: { M: 'sandwich' }, o: [['Sure!', "Sure! Let's sit together.", '當然！', '當然！我們一起坐吧。', {}], ['Of course!', 'Of course you can!', '當然可以！', '當然可以！', {}]] }
  ], bye: ['Thank you! You are my first friend here!', '謝謝！你是我在這裡的第一個朋友！']
});
EF.U({
  id: 'class', words: [['pencil', 'pencil', '鉛筆'], ['eraser', 'eraser', '橡皮擦'], ['ruler', 'ruler', '尺'], ['board', 'board', '黑板'], ['paper', 'paper', '紙'], ['question', 'question', '問題'], ['book', 'book', '書'], ['desk', 'desk', '書桌']],
  sayW: [0, 1, 5, 4], cover: { L: 'book', M: 'pencil', R: 'question' },
  sound: { p: 'G', let: 'bag', how: EF.TIP.G, pairs: [['bag', 'back'], ['pig', 'pick'], ['dug', 'duck'], ['dog', 'dock']], say: ['bag', 'big', 'dog'] },
  lines: [['Excuse me, what page is it?', '不好意思，是第幾頁？'], ['I have a question.', '我有一個問題。'], ['What does this word mean?', '這個字是什麼意思？'], ['Can I borrow a pencil?', '可以借我一支鉛筆嗎？']],
  who: ['Teacher', '狐狸老師', 'g', 'fox', ['#fff', '#8a5bd6', 'vest']], scene: 'classroom',
  talk: [
    { n: ['Good morning! Please open your books to page ten.', '早安！請把書翻到第十頁。'], st: { L: 'book', B: '10' }, o: [['What page?', 'Excuse me, what page is it?', '第幾頁？', '不好意思，是第幾頁？', {}], ['Page ten. Okay!', "Okay, I'm on page ten.", '第十頁，好！', '好，我翻到第十頁了。', {}]] },
    { n: ['Do you have any questions?', '有問題嗎？'], st: { B: '' }, o: [['Yes, I do.', 'Yes, I have a question.', '有。', '有，我有一個問題。', { R: 'question' }], ['What is this word?', 'What does this word mean?', '這個字是什麼？', '這個字是什麼意思？', { R: 'question' }]] },
    { n: ['That is a good question! It means very, very big.', '這個問題很好！它的意思是非常非常大。'], st: { T: 'elephant' }, o: [['I see.', 'I see. Thank you.', '我懂了。', '我懂了，謝謝。', { R: '' }], ['How do you spell it?', 'Thank you. How do you spell it?', '怎麼拼？', '謝謝，這個字怎麼拼？', { R: 'board' }]] },
    { n: ["Now, let's write. Do you have a pencil?", '現在來寫字。你有鉛筆嗎？'], st: { T: '' }, o: [['Yes, I do.', 'Yes, I have a pencil.', '有。', '有，我有鉛筆。', { M: 'pencil' }], ["No, I don't.", "No, I don't. Can I borrow one?", '沒有。', '沒有，可以借我一支嗎？', { M: 'pencil' }]] },
    { n: ['Great! Who wants to read this for us?', '很好！誰想念給大家聽？'], o: [['I can try!', 'I want to try!', '我可以試試看！', '我想試試看！', { R: 'star' }], ['Can you help me?', 'I can try. Can you help me?', '可以幫我嗎？', '我可以試試看，你可以幫我嗎？', { R: 'star' }]] }
  ], bye: ['Good job! I am so proud of you!', '做得好！我為你感到驕傲！']
});
EF.U({
  id: 'library', words: [['libcard', 'library card', '借書證'], ['shelf', 'shelf', '書架'], ['comic', 'comic book', '漫畫書'], ['computer', 'computer', '電腦'], ['quiet', 'quiet', '安靜的'], ['dinosaur', 'dinosaur', '恐龍'], ['fast', 'rocket', '火箭'], ['desk', 'desk', '書桌']],
  sayW: [1, 2, 3, 4], cover: { L: 'comic', M: 'libcard', R: 'dinosaur' },
  sound: { p: 'EY', let: 'a', how: EF.TIP.EY, pairs: [['late', 'let'], ['pain', 'pen'], ['gate', 'get'], ['wait', 'wet']], say: ['late', 'day', 'wait'] },
  lines: [["I'm looking for a comic book.", '我在找漫畫書。'], ['Can you help me get it, please?', '可以請你幫我拿嗎？'], ['Can I read it here?', '我可以在這裡看嗎？'], ['I can bring it back on Friday.', '我星期五可以拿回來還。']],
  who: ['Librarian', '圖書館員小貓', 'g', 'cat', ['#fff', '#46b35c', 'vest']], scene: 'library',
  talk: [
    { n: ['Hello. What are you looking for?', '你好，你在找什麼書？'], o: [['A comic book.', "I'm looking for a comic book.", '漫畫書。', '我在找漫畫書。', { M: 'comic' }], ['A dinosaur book.', "I'm looking for a dinosaur book.", '恐龍的書。', '我在找恐龍的書。', { M: 'dinosaur' }], ['A rocket book.', "I'm looking for a rocket book.", '火箭的書。', '我在找火箭的書。', { M: 'fast' }]] },
    { n: ['It is on the second shelf.', '在第二層書架上。'], st: { L: 'shelf' }, o: [['Thank you.', 'On the second shelf. Thank you!', '謝謝。', '第二層書架，謝謝！', {}], ['Can you help me?', 'Can you help me get it, please?', '可以幫我嗎？', '可以請你幫我拿嗎？', {}]] },
    { n: ['Here it is. Do you want to borrow it?', '在這裡，你想借嗎？'], st: { L: '' }, o: [['Yes, please.', 'Yes, I want to borrow it.', '要，謝謝。', '要，我想借。', {}], ['Can I read it here?', 'No, thanks. Can I read it here?', '可以在這裡看嗎？', '不用，謝謝，我可以在這裡看嗎？', { L: 'desk' }]] },
    { n: ['May I see your library card?', '可以看一下你的借書證嗎？'], o: [['Here you are.', 'Sure. Here is my card.', '給你。', '好，這是我的借書證。', { R: 'libcard' }], ["I don't have one.", "Sorry, I don't have a card.", '我沒有。', '抱歉，我沒有借書證。', { R: 'paper' }]] },
    { n: ['No problem. When can you bring it back?', '沒問題。你什麼時候可以拿回來還？'], o: [['Next week.', 'I can bring it back next week.', '下星期。', '我下星期可以拿回來還。', {}], ['On Friday.', 'I can bring it back on Friday.', '星期五。', '我星期五可以拿回來還。', {}]] }
  ], bye: ['Great. Enjoy your book!', '太好了，好好享受這本書！']
});
EF.U({
  id: 'doctor', words: [['fever', 'fever', '發燒'], ['cough', 'cough', '咳嗽'], ['headache', 'headache', '頭痛'], ['stomachache', 'stomachache', '肚子痛'], ['tooth', 'tooth', '牙齒'], ['nose', 'nose', '鼻子'], ['ear', 'ear', '耳朵'], ['medicine', 'medicine', '藥']],
  sayW: [0, 1, 2, 3], cover: { L: 'fever', M: 'cough', R: 'medicine' },
  sound: { p: 'HH', let: 'h', how: EF.TIP.HH, pairs: [['hat', 'fat'], ['hill', 'fill'], ['hair', 'fair'], ['hall', 'fall']], say: ['head', 'hot', 'hurt'] },
  lines: [['My head hurts.', '我頭痛。'], ['It started yesterday.', '昨天開始的。'], ['I feel hot.', '我覺得很熱。'], ['Can I go to school tomorrow?', '我明天可以去上學嗎？']],
  who: ['Doctor', '熊貓醫生', 'm', 'panda', ['#fff', '#1c6fe0', 'coat']], scene: 'clinic',
  talk: [
    { n: ['Hello. What is wrong today?', '你好，今天哪裡不舒服？'], o: [['My head hurts.', 'My head hurts a lot.', '我頭痛。', '我頭很痛。', { L: 'headache' }], ['My stomach hurts.', 'My stomach hurts after lunch.', '我肚子痛。', '我吃完午餐就肚子痛。', { L: 'stomachache' }], ['I have a cough.', 'I have a bad cough.', '我咳嗽。', '我咳得很厲害。', { L: 'cough' }]] },
    { n: ['I see. When did it start?', '這樣啊，什麼時候開始的？'], o: [['This morning.', 'It started this morning.', '今天早上。', '今天早上開始的。', { T: 'sun' }], ['Yesterday.', 'It started yesterday.', '昨天。', '昨天開始的。', { T: 'moon' }]] },
    { n: ['Do you have a fever?', '有發燒嗎？'], st: { R: 'fever', T: '' }, o: [['Yes, I do.', 'Yes, I feel hot.', '有。', '有，我覺得很熱。', {}], ["No, I don't.", "No, I don't think so.", '沒有。', '沒有，我覺得沒有。', { R: '' }]] },
    { n: ['Let me take a look. Does this hurt?', '我看一下，這裡會痛嗎？'], o: [['A little.', 'Yes, it hurts a little.', '有一點。', '會，有一點痛。', {}], ["No, it doesn't.", "No, it doesn't hurt.", '不會。', '不會，不會痛。', {}]] },
    { n: ['You need to rest and drink more water.', '你要多休息，多喝水。'], st: { M: 'water', L: 'bed' }, o: [['Okay, I will.', "Okay, I'll drink more water.", '好，我會的。', '好，我會多喝水。', {}], ['Can I go to school?', 'Can I go to school tomorrow?', '我可以去上學嗎？', '我明天可以去上學嗎？', { R: 'school' }]] }
  ], bye: ['Stay home for one day. Get well soon!', '在家休息一天，祝你早日康復！']
});
