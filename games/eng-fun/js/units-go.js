/* 【units-go.js】行：問路、搭捷運、在機場、搭計程車。寫法看 units-eat.js */
EF.U({
  id: 'way', words: [['left', 'left', '左邊'], ['right', 'right', '右邊'], ['straight', 'straight', '直直走'], ['map', 'map', '地圖'], ['park', 'park', '公園'], ['school', 'school', '學校'], ['station', 'station', '車站'], ['bridge', 'bridge', '橋']],
  sayW: [2, 0, 6, 5], cover: { L: 'left', M: 'map', R: 'station' },
  sound: { p: 'ER', let: 'er', how: EF.TIP.ER, pairs: [['turn', 'ton'], ['bird', 'bud'], ['shirt', 'shut'], ['burn', 'bun']], say: ['turn', 'bird', 'first'] },
  lines: [['How do I get to the park?', '請問公園怎麼走？'], ['Go straight and turn left.', '直走，然後左轉。'], ['Is it far from here?', '離這裡很遠嗎？'], ['Can I walk there?', '我可以走路去嗎？']],
  who: ['Officer', '警察熊貓', 'm', 'panda', ['#1c5fc4', '#ffc82e', 'vest']], scene: 'street',
  talk: [
    { n: ['Hello! Do you need some help?', '你好！需要幫忙嗎？'], o: [['Where is the park?', 'Yes. How do I get to the park?', '公園在哪裡？', '對，請問公園怎麼走？', { L: 'park' }], ['Where is the station?', 'Yes. How do I get to the station?', '車站在哪裡？', '對，請問車站怎麼走？', { L: 'station' }]] },
    { n: ['Go straight, and then turn left.', '直走，然後左轉。'], st: { M: 'straight', T: 'left' }, o: [['Turn left. Okay.', 'Okay. Go straight and turn left.', '左轉，好。', '好，直走，然後左轉。', {}], ['Again, please.', 'Sorry, can you say that again, please?', '請再說一次。', '不好意思，可以請你再說一次嗎？', {}]] },
    { n: ['It is next to the school.', '它就在學校旁邊。'], st: { R: 'school' }, o: [['Is it far?', 'I see. Is it far from here?', '很遠嗎？', '了解，離這裡很遠嗎？', {}], ['Got it.', 'Next to the school. Got it.', '知道了。', '在學校旁邊，知道了。', {}]] },
    { n: ['It is only five minutes from here.', '離這裡只要五分鐘。'], st: { B: "5 min" }, o: [['Great!', 'Great! I can walk there.', '太好了！', '太好了！我可以走過去。', { B: '' }], ['Can I walk?', 'Can I walk there?', '可以走路嗎？', '我可以走路去嗎？', { B: '' }]] },
    { n: ['Sure. Do you want a map?', '當然。你要一張地圖嗎？'], st: { M: 'map', T: '' }, o: [['Yes, please.', "Yes, please. That's very kind.", '要，謝謝。', '要，謝謝，你人真好。', { T: 'star' }], ['No, thank you.', 'No, thank you. I know the way now.', '不用，謝謝。', '不用，謝謝，我知道怎麼走了。', { M: '' }]] }
  ], bye: ['Good luck! Be careful on the road.', '祝你順利！路上小心。']
});
EF.U({
  id: 'metro', words: [['ticket', 'ticket', '車票'], ['train', 'train', '列車'], ['card', 'card', '卡片'], ['map', 'map', '地圖'], ['seat', 'seat', '座位'], ['stairs', 'stairs', '樓梯'], ['exit', 'exit', '出口'], ['elephant', 'zoo', '動物園']],
  sayW: [0, 1, 4, 7], cover: { L: 'ticket', M: 'train', R: 'elephant' },
  sound: { p: 'NG', let: 'ng', how: EF.TIP.NG, pairs: [['thing', 'thin'], ['wing', 'win'], ['sing', 'sin'], ['rang', 'ran']], say: ['sing', 'long', 'morning'] },
  lines: [['I want to go to the zoo.', '我想去動物園。'], ['Two tickets, please.', '兩張票，謝謝。'], ['Where do I get off?', '我要在哪裡下車？'], ['How long does it take?', '要坐多久？']],
  who: ['Staff', '站務員小狐', 'm', 'fox', ['#14213d', '#ffc82e', 'vest']], scene: 'station',
  talk: [
    { n: ['Hi! Where do you want to go?', '嗨！你想去哪裡？'], o: [['To the zoo.', 'I want to go to the zoo.', '動物園。', '我想去動物園。', { L: 'elephant' }], ['To the museum.', 'I want to go to the museum.', '博物館。', '我想去博物館。', { L: 'museum' }], ['To the beach.', 'I want to go to the beach.', '海邊。', '我想去海邊。', { L: 'beach' }]] },
    { n: ['One ticket, or two?', '一張票，還是兩張？'], st: { R: 'ticket' }, o: [['One, please.', 'One ticket, please.', '一張，謝謝。', '一張票，謝謝。', { B: '×1' }], ['Two, please.', 'Two tickets, please.', '兩張，謝謝。', '兩張票，謝謝。', { B: '×2' }]] },
    { n: ['Take the blue line. It is on platform two.', '搭藍線，在第二月台。'], st: { M: 'train', B: '' }, o: [['The blue line?', 'Okay. The blue line, platform two.', '藍線嗎？', '好，藍線，第二月台。', {}], ['Thank you.', 'Thank you. Is it this way?', '謝謝。', '謝謝，是往這邊嗎？', {}]] },
    { n: ['That is right. Do you have a question?', '沒錯。還有問題嗎？'], o: [['Where do I get off?', 'Yes. Where do I get off?', '我要在哪裡下車？', '有，請問我要在哪裡下車？', { T: 'exit' }], ['How long is it?', 'Yes. How long does it take?', '要多久？', '有，請問要坐多久？', { T: 'clock' }]] },
    { n: ['It is three stops, about ten minutes.', '三站，大約十分鐘。'], st: { B: '10 min' }, o: [['Three stops. Got it!', 'Three stops. Got it. Thank you!', '三站，知道了！', '三站，知道了，謝謝！', { B: '' }], ['Ten minutes? Great!', "Only ten minutes? That's great!", '十分鐘？太好了！', '只要十分鐘？太好了！', { B: '' }]] }
  ], bye: ['Have a nice trip!', '祝你旅途愉快！']
});
EF.U({
  id: 'airport', words: [['plane', 'plane', '飛機'], ['passport', 'passport', '護照'], ['suitcase', 'suitcase', '行李箱'], ['backpack', 'backpack', '背包'], ['ticket', 'ticket', '機票'], ['gate', 'gate', '登機門'], ['seat', 'seat', '座位'], ['window', 'window', '窗戶']],
  sayW: [1, 2, 5, 3], cover: { L: 'suitcase', M: 'passport', R: 'backpack' },
  sound: { p: 'DH', let: 'th', how: EF.TIP.DH, pairs: [['they', 'day'], ['then', 'den'], ['those', 'doze'], ['there', 'dare']], say: ['this', 'there', 'that'] },
  lines: [['Here is my passport.', '這是我的護照。'], ['I have one suitcase.', '我有一個行李箱。'], ['I want a window seat, please.', '我想要靠窗的座位，謝謝。'], ['Where is gate five?', '五號登機門在哪裡？']],
  who: ['Staff', '機場小貓', 'g', 'cat', ['#1c6fe0', '#fff', 'vest']], scene: 'airport',
  talk: [
    { n: ['Good morning! May I see your passport, please?', '早安！可以看一下你的護照嗎？'], o: [['Here you are.', 'Good morning. Here is my passport.', '給你。', '早安，這是我的護照。', { M: 'passport' }], ['Just a minute.', 'Just a minute, please.', '等一下。', '請等一下。', { M: 'passport' }]] },
    { n: ['Thank you. Where are you going today?', '謝謝。你今天要去哪裡？'], o: [['To Japan.', "I'm going to Japan.", '日本。', '我要去日本。', { L: 'plane' }], ['To America.', "I'm going to America.", '美國。', '我要去美國。', { L: 'plane' }]] },
    { n: ['How many bags do you have?', '你有幾件行李？'], o: [['Just one.', 'I have one suitcase.', '一件。', '我有一個行李箱。', { L: 'suitcase', R: '' }], ['I have two.', 'I have a suitcase and a backpack.', '我有兩件。', '我有一個行李箱和一個背包。', { L: 'suitcase', R: 'backpack' }]] },
    { n: ['Do you want a window seat?', '你想要靠窗的座位嗎？'], st: { R: 'window' }, o: [['Yes, please.', 'Yes, please. I want to see the clouds.', '要，謝謝。', '要，謝謝，我想看雲。', { R: 'window' }], ['No, thank you.', "No, thank you. I don't like windows.", '不用，謝謝。', '不用，謝謝，我不喜歡靠窗。', { R: 'seat' }]] },
    { n: ['Here is your ticket. Please go to gate five.', '這是你的機票，請到五號登機門。'], st: { M: 'ticket', B: '5' }, o: [['Where is gate five?', 'Excuse me, where is gate five?', '五號登機門在哪裡？', '不好意思，請問五號登機門在哪裡？', { R: 'gate' }], ['Gate five. Thank you!', 'Gate five. Thank you very much!', '五號登機門，謝謝！', '五號登機門，非常謝謝你！', { R: 'gate' }]] }
  ], bye: ['It is that way. Have a great flight!', '往那邊走，祝你旅途愉快！']
});
EF.U({
  id: 'taxi', words: [['taxi', 'taxi', '計程車'], ['hotel', 'hotel', '飯店'], ['hospital', 'hospital', '醫院'], ['belt', 'seat belt', '安全帶'], ['stop', 'stop', '停'], ['slow', 'slow', '慢的'], ['fast', 'fast', '快的'], ['money', 'money', '錢']],
  sayW: [0, 1, 4, 3], cover: { L: 'taxi', M: 'stop', R: 'hotel' },
  sound: { p: 'S', let: 'st', how: '先輕輕吹氣，後面的聲音馬上接上去。', pairs: [['stop', 'top'], ['spot', 'pot'], ['slow', 'low'], ['score', 'core']], say: ['stop', 'slow', 'street'] },
  lines: [['To the airport, please.', '到機場，謝謝。'], ['Please stop here.', '請停在這裡。'], ['Please drive slowly.', '請開慢一點。'], ['Here you are. Thank you!', '給你，謝謝！']],
  who: ['Driver', '司機阿熊', 'm', 'bear', ['#ffc82e', '#14213d', 'vest']], scene: 'street',
  talk: [
    { n: ['Hello! Where do you want to go?', '你好！要去哪裡？'], st: { L: 'taxi' }, o: [['To the hotel, please.', 'Please take me to the hotel.', '到飯店，謝謝。', '請載我到飯店。', { R: 'hotel' }], ['To the airport, please.', 'Please take me to the airport.', '到機場，謝謝。', '請載我到機場。', { R: 'plane' }], ['To the station, please.', 'Please take me to the station.', '到車站，謝謝。', '請載我到車站。', { R: 'station' }]] },
    { n: ['Okay. Please put on your seat belt.', '好，請繫上安全帶。'], st: { M: 'belt' }, o: [["It's on.", "It's on. Let's go!", '繫好了。', '繫好了，出發吧！', {}], ['Okay, one minute.', 'Okay, one minute, please.', '好，等一下。', '好，請等一下。', {}]] },
    { n: ['Are you late?', '你趕時間嗎？'], st: { M: '' }, o: [['Yes, I am.', "Yes, I'm a little late.", '對。', '對，我有點遲到了。', { M: 'fast' }], ["No, I'm not.", "No, I'm not. Please drive slowly.", '沒有。', '沒有，請開慢一點。', { M: 'slow' }]] },
    { n: ['Is it here?', '是這裡嗎？'], o: [['Stop here, please.', 'Yes, please stop here.', '請停這裡。', '對，請停在這裡。', { M: 'stop' }], ['Not yet.', 'Not yet. Please go straight.', '還沒。', '還沒，請繼續直走。', { M: 'straight' }]] },
    { n: ['Here we are. That is one hundred dollars.', '到了，一共一百元。'], st: { B: '$100', M: '' }, o: [['Here you are.', 'Here you are. Thank you!', '給你。', '給你，謝謝！', { B: '', M: 'money' }], ['How much?', 'Excuse me, how much is it?', '多少錢？', '不好意思，請問多少錢？', { M: 'money' }]] }
  ], bye: ["Thank you. Don't forget your bag!", '謝謝，別忘了你的包包！']
});
