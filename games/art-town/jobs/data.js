/* 【jobs/data.js】工作好好玩：每種職業的內容、關卡設定、資料來源（要加一種職業就改這裡，圖在 jobs/pics.js） */
/* ===== 工作好好玩（文字資料）===== 查證日期 2026-12-24；來源見 JB_SRC
   一種職業：
   path：努力之路 3 關（可以失敗，再練就會變容易）；day：上班的 4 件事（cost = 用掉的體力，start = 開始時間，min = 做多久）；
   feel：下班後要想一想的 4 個感覺 [圖, 中文, 興趣代號]，hard = 這份工作辛苦的地方
   關卡種類 g 看 jobs/games.js 的 JBG */
TOWN.push('jobs'); PLACES.jobs = ['👷', '工作好好玩', 'Fun jobs', '#ffb74d']; TSLOT.push([1100, 1040, 20]);
// 興趣：[圖, 中文, 英文, 升學之路裡有同樣感覺的工作（EP_JOB 代號）]
const JB_LIKE = {
  hands: ['✋', '動手做東西', 'Making things', ['chef', 'hair', 'car', 'plane']],
  move: ['🏃', '活動身體', 'Moving around', ['coach', 'farm', 'perform']],
  care: ['💗', '照顧別人', 'Caring for others', ['doctor', 'pt', 'preschool', 'social', 'vet']],
  people: ['💬', '和人說話', 'Talking with people', ['guide', 'reporter', 'market', 'bank']],
  think: ['🧠', '動腦解謎', 'Solving puzzles', ['soft', 'ee', 'sci', 'lawyer']],
  neat: ['🔍', '細心檢查', 'Checking carefully', ['pharm', 'account', 'bio']],
  idea: ['💡', '想新點子', 'New ideas', ['graphic', 'interior', 'writer', 'director']]
};
const JB_FACE = [['😣', '不太喜歡', 'Not for me'], ['🙂', '還可以', "It's OK"], ['😍', '好喜歡', 'I love it']];
const JB_TOUGH = [['🥵', '好累，我會受不了', 'Too hard'], ['😤', '有點累，可以努力', 'I can try'], ['💪', '我不怕', "I'm fine"]];
/* 寫程式的地圖：S 起點、G 終點、# 牆、* 一定要拿的星星、. 路 */
const JB_MAPS = {
  a1: ['S..', '.#.', '..G'], a2: ['S.*', '##.', 'G..'], a3: ['S#..', '..*.', '#.#G'],
  b1: ['S...', '###.', '*...', 'G###'], b2: ['S..#', '#.#G', '#*..', '####'], b3: ['*..#G', '.#...', 'S#.#.']
};
const JB = {
baker: { pay: 36500, paySay: '麵包師傅的徵才廣告，剛開始一個月大約 3 萬 5 千到 3 萬 8 千元', prep: '高職烘焙科 3 年，或從學徒學起', prepE: '🏫 3 年＋📜 丙級證照', e: '🥖', zh: '麵包師', en: 'Baker', c: '#ffb74d', bg: 'bakery', when: '清晨 4 點上班', what: '把麵粉變成香香的麵包', whatEn: 'Bakers turn flour into warm bread.',
  help: '早上要上學、上班的人，才有早餐可以吃。',
  path: [
    { g: 'hold', t: '學會量材料', en: 'Learn to measure', say: 'Hold the button to pour. Let go at the green line.', do: '按住按鈕倒材料，倒到綠色的地方就放開', why: '🏫 國中的家政課、在家幫忙煮飯，都是練習的開始。烘焙最重要的就是「量得準」。',
      items: [['flour', '麵粉', 'Flour', 300, 'g', '#fff3dc'], ['water', '水', 'Water', 190, 'g', '#8fd3ff'], ['sugar', '糖', 'Sugar', 30, 'g', '#ffffff']] },
    { g: 'knead', t: '每天練習揉麵', en: 'Practice kneading', say: 'Tap when the arrow is in the green zone.', do: '箭頭走到綠色的地方，就按一下', hits: 5, miss: 3, why: '👩‍🍳 可以讀高職的餐飲科、烘焙科 3 年，也可以到麵包店從學徒開始學。手會痠，要一直練。' },
    { g: 'quiz', t: '考「丙級」證照', en: 'Take the baker test', say: 'Answer the questions. You need sixty points to pass.', do: '考試囉！60 分就及格', why: '📜 烘焙食品丙級：年滿 15 歲或國中畢業就能考，要考筆試，也要真的做給評審看。2023 年，每 100 個去考的人，大約 67 個通過。',
      qs: [['做麵包以前，第一件事是什麼？', ['先洗手', '先試吃', '先開店'], 0, '手乾淨，吃的人才安全。'],
        ['麵團為什麼會變胖？', ['裡面有氣球', '酵母吃了糖，放出氣體', '水太多了'], 1, '酵母是很小很小的生物，它放出的氣體會把麵團撐大。'],
        ['從烤箱拿烤盤，要怎麼拿？', ['快快用手拿', '戴隔熱手套', '用衣服包著'], 1, '烤箱裡有兩百度左右，一定要戴隔熱手套。'],
        ['麵包放到過期了，怎麼辦？', ['便宜賣掉', '換一個新日期', '不能賣'], 2, '過期的食物不能賣，換日期更是騙人。'],
        ['客人說他對花生過敏，要怎麼做？', ['跟他說有哪些麵包有花生', '叫他少吃一點', '不用管他'], 0, '過敏可能很嚴重，要說清楚。']] }],
  day: [
    { g: 'wake', t: '起床！', en: 'Wake up', start: '03:20', min: 40, cost: 10, say: 'It is still dark. Tap the alarm clock and get up!', do: '天還沒亮，按掉鬧鐘，把自己叫起來！', tip: '你在睡覺的時候，已經有人起床幫大家做早餐了。' },
    { g: 'gear', t: '準備材料和工具', en: 'Get ready to bake', start: '03:55', min: 5, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出要用的東西', tip: '把東西先準備好，等一下才不會手忙腳亂。',
      items: [['🧤', '隔熱手套', 'Oven mitts'], ['🥣', '大碗', 'Bowl'], ['🥚', '雞蛋', 'Eggs'], ['🧈', '奶油', 'Butter'], ['🥛', '牛奶', 'Milk'], ['🧂', '鹽', 'Salt']] },
    { g: 'knead', t: '揉麵團', en: 'Knead the dough', start: '04:00', min: 90, cost: 25, hits: 8, say: 'Knead the dough. Tap in the green zone.', do: '綠色的時候按下去，把麵團揉到光滑', tip: '真的麵包店要揉好多好多麵團，手臂和腰都會痠。' },
    { g: 'oven', t: '顧烤箱', en: 'Watch the oven', start: '05:30', min: 90, cost: 25, say: 'Tap the bread when it is golden brown.', do: '麵包變成金黃色，就趕快點它拿出來', tip: '烤箱旁邊很熱，而且一秒都不能分心。' },
    { g: 'choice', t: '烤焦了一盤！', en: 'Uh-oh! Burnt bread', start: '07:00', min: 20, cost: 5, who: 'baker', say: 'One tray of bread is burnt. The shop opens in ten minutes. What will you do?', do: '有一盤麵包烤焦了，再 10 分鐘就要開門。你會怎麼做？',
      opts: [['🔁', '跟客人說「菠蘿麵包要再等一下」，重新烤一盤', 3, '客人說：「沒關係，我等你！」說實話，大家反而更相信你。'], ['🙈', '把焦的那面朝下，照樣賣', 1, '客人咬一口，皺起眉頭，以後不想來了。焦的不能裝沒事喔。'], ['🥪', '先把好的麵包擺出來，再請同事一起幫忙重做', 3, '兩個人一起做，快多了！遇到問題，可以找人幫忙。']], tip: '每天都會有小狀況。厲害的師傅不是不會錯，是會想辦法。' },
    { g: 'talk', t: '第一位客人來了', en: 'The first customer', start: '07:20', min: 10, cost: 5, who: 0, say: 'Listen and choose what to say.', do: '聽客人說什麼，選一句英文回答', tip: '一句「早安」，就能讓人一整天心情好。',
      lines: [['Good morning!', '早安！', ['Good morning! Welcome!', '早安！歡迎光臨！'], ['Good night!', '晚安！'], ['Go away!', '走開！']], ['Is this bread fresh?', '這個麵包是剛出爐的嗎？', ['Yes, I just baked it.', '是的，我剛剛烤好的。'], ['No, thank you.', '不用了，謝謝。'], ['I am seven.', '我七歲。']], ['It smells so good. Thank you!', '好香喔，謝謝你！', ['You are welcome. Have a nice day!', '不客氣，祝你有美好的一天！'], ['I am sorry.', '對不起。'], ['See you yesterday!', '昨天見！']]] },
    { g: 'orders', t: '開門！幫客人裝麵包', en: 'Help the customers', start: '07:30', min: 300, cost: 25, n: 3, say: 'Listen to the order and fill the bag.', do: '聽客人用英文點什麼，把麵包裝進袋子', tip: '站了一整天，還要對每個客人笑笑的，也是一種功夫。' }],
  off: '12:30', real: '有些麵包店是清晨 4 點上班、中午 12 點半下班；也有白天上班的店。',
  feel: [['👐', '揉麵團', 'hands'], ['👀', '顧烤箱、看顏色', 'neat'], ['🥐', '招呼客人', 'people'], ['⏰', '天還沒亮就起床', '!early']],
  without: ['🏪', '早餐店和麵包店的架子都空空的，大家餓著肚子去上學。'],
  thanks: ['謝謝你那麼早起床，做麵包給我們吃！', '你的麵包好香，我會吃完，不浪費！', '辛苦了！你的手好厲害！'],
  home: '下次吃麵包的時候，把它吃完，再跟店員說一聲「謝謝」。',
  facts: [['🏫 怎麼學', '高職餐飲科、烘焙科，或是去麵包店當學徒。沒有規定一定要讀大學。'], ['📜 證照', '「烘焙食品」技術士分麵包、西點蛋糕、餅乾。丙級滿 15 歲或國中畢業可以考，學科 80 題，60 分及格，還有術科。'], ['💰 薪水', '剛入行的職缺，一個月大約 3 萬 5 千到 3 萬 8 千元（2026 年 11 月的徵才廣告），有經驗、自己開店會不一樣。'], ['😓 辛苦', '早起、久站、搬麵粉、烤箱旁邊很熱，放假日常常更忙。'], ['🌟 開心', '看到客人說「好好吃」！']] },
clean: { pay: 45750, paySay: '臺北市 113 年簡章，加上清潔獎金，一個月大約 45,750 元', prep: '國小畢業以上，通過筆試和體能', prepE: '📝 筆試＋🏋️ 體能', e: '🚛', zh: '清潔隊員', en: 'Sanitation worker', c: '#8bc34a', bg: 'street', when: '有人清晨掃街，有人晚上收垃圾', what: '讓馬路乾淨，把垃圾載走', whatEn: 'Sanitation workers keep our city clean.',
  help: '有他們，馬路不臭、水溝不塞，大家比較不會生病。',
  path: [
    { g: 'sort', t: '學會垃圾分類', en: 'Learn to sort trash', n: 6, slow: 1, say: 'Where does it go? Tap the right bin.', do: '這個要丟哪一桶？點對的桶子', why: '♻️ 回收、廚餘、一般垃圾要分開。你在家和學校分類，就是在學這份工作的第一課！' },
    { g: 'quiz', t: '考「環保常識」', en: 'Take the written test', say: 'Answer the questions about our environment.', do: '筆試囉！答對 6 成就過關', why: '📝 臺北市考清潔隊員，筆試占 30 分、體能占 70 分。國小畢業就可以報名。',
      qs: [['飲料喝完的紙盒，丟之前要做什麼？', ['直接丟', '倒乾淨、拿掉吸管、壓扁', '裝滿水'], 1, '壓扁才不佔空間，乾淨才不會臭。'],
        ['破掉的玻璃要怎麼丟？', ['直接放進垃圾袋', '用堅固的盒子裝好、寫上「碎玻璃」，交給清潔隊員', '丟到水溝'], 1, '沒有包好，會割傷收垃圾的人。'],
        ['用過的衛生紙是哪一種？', ['一般垃圾', '廢紙回收', '廚餘'], 0, '衛生紙髒了，不能回收。'],
        ['落葉塞住水溝，下大雨會怎樣？', ['水溝會唱歌', '路上可能淹水', '樹會長高'], 1, '所以颱風前後，清潔隊員都要清水溝。'],
        ['用完的電池要怎麼辦？', ['丟垃圾桶', '埋在土裡', '拿去回收'], 2, '電池可以交給回收車，也可以拿去便利商店回收。']] },
    { g: 'run', t: '考體能：扛沙包跑', en: 'The sandbag run', say: 'Tap left, right, left, right to run with the sandbag!', do: '左、右、左、右輪流按，扛著沙包跑到終點', why: '🏋️ 臺北市的體能測驗：扛沙包來回跑，一共 60 公尺。男生扛 15 公斤，女生扛 8 公斤，跑得越快分數越高。平常就要鍛鍊身體。' }],
  day: [
    { g: 'gear', t: '帶好裝備', en: 'Get your gear', start: '04:50', min: 10, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出要帶的東西', tip: '反光背心很重要，天還沒亮，開車的人才看得到你。',
      items: [['🧹', '掃把', 'Broom'], ['🧤', '手套', 'Gloves'], ['🦺', '反光背心', 'Safety vest'], ['🪣', '水桶', 'Bucket'], ['😷', '口罩', 'Mask'], ['🧢', '帽子', 'Cap']] },
    { g: 'sweep', t: '掃馬路', en: 'Sweep the street', start: '05:00', min: 180, cost: 30, theme: 'street', say: 'Slide your finger to sweep. Drink water when you are hot!', do: '用手指滑過去掃乾淨。太熱了要記得喝水！', tip: '天還沒亮就開始掃，太陽出來以後，馬路上好熱好熱。' },
    { g: 'choice', t: '垃圾袋裡有碎玻璃！', en: 'Broken glass!', start: '08:00', min: 20, cost: 5, who: 'clean', say: 'There is broken glass in this bag. What will you do?', do: '這袋垃圾會刺刺的，裡面有沒包好的碎玻璃。你會怎麼做？',
      opts: [['✋', '不管它，用力抓起來丟', 1, '好痛！手套破了，差一點割到手。安全永遠排第一。'], ['📦', '停下來，用堅固的盒子裝好，貼上「碎玻璃」', 3, '做得好！後面處理垃圾的同事也不會受傷。'], ['🗣️', '裝好以後，再教大家以後要怎麼包', 3, '太棒了！大家學會了，明天就少一個人受傷。']], tip: '你在家把碎玻璃包好、寫清楚，就能保護一個人的手。' },
    { g: 'talk', t: '有人來問路和道謝', en: 'Talk with people', start: '08:30', min: 10, cost: 5, who: 3, say: 'Listen and choose what to say.', do: '聽聽他說什麼，選一句英文回答', tip: '被說一聲「謝謝」，就會更有力氣。你也可以對別人說喔！',
      lines: [['Thank you for cleaning our street!', '謝謝你把馬路掃乾淨！', ['You are welcome!', '不客氣！'], ['I am a street.', '我是一條馬路。'], ['Good night!', '晚安！']], ['Where does this bottle go?', '這個瓶子要丟哪裡？', ['Put it in the recycling, please.', '請放進資源回收。'], ['Put it in the river.', '丟到河裡。'], ['Put it on your head.', '放在你的頭上。']], ['It is so hot today!', '今天好熱喔！', ['Yes! Remember to drink water.', '對啊！記得喝水。'], ['Yes! It is snowing.', '對啊！下雪了。'], ['No, I am a banana.', '不，我是香蕉。']]] },
    { g: 'sort', t: '垃圾車來了！', en: 'The truck is here', start: '18:30', min: 90, cost: 30, n: 10, music: 1, say: 'Here comes the garbage truck! Sort it fast.', do: '垃圾車來了！快點分類，點對的桶子', tip: '夏天的垃圾很臭、很重，下雨天也要收，一天都不能停。' },
    { g: 'sweep', t: '下大雨，快清水溝', en: 'Clear the drain', start: '20:00', min: 60, cost: 30, theme: 'drain', say: 'Heavy rain! Clear the leaves before the water rises.', do: '下大雨了！快把水溝口的落葉撥開，不要讓路淹水', tip: '颱風天大家躲在家裡，清潔隊員要出門清水溝、清路樹。' }],
  off: '21:00', real: '真的清潔隊員不會一天從早做到晚：有人負責清晨掃街，有人負責傍晚收垃圾。你今天兩種都試了一點點。',
  feel: [['🧹', '把馬路掃乾淨', 'move'], ['♻️', '垃圾分類', 'neat'], ['🌧️', '清水溝，保護大家', 'care'], ['🥵', '又熱、又重、又臭', '!heat']],
  without: ['🗑️', '只要幾天沒有人收，垃圾就會堆在門口，又臭又有蟑螂和老鼠。'],
  thanks: ['謝謝你讓我們的街道乾乾淨淨！', '我會把垃圾分類好，讓你輕鬆一點！', '大熱天和下雨天都辛苦你了！'],
  home: '今天幫家裡做一次垃圾分類，倒垃圾時跟清潔隊員說「謝謝，辛苦了」。',
  facts: [['🏫 怎麼學', '臺北市的規定是國小畢業以上就能報考，不過要通過考試，名額有限。'], ['📜 考試', '環保常識 30%，體能 70%：扛沙包（男 15 公斤、女 8 公斤）30 公尺來回跑一趟。'], ['💰 薪水', '臺北市 113 年的簡章寫，加上清潔獎金，一個月大約 4 萬 5 千多元。各縣市不一樣。'], ['😓 辛苦', '日曬雨淋、垃圾又重又臭，在馬路上工作也要小心車子。颱風後更忙。'], ['🌟 開心', '走過的地方都變乾淨了。每年 10 月 25 日是「清潔隊員節」！']] },
nurse: { pay: 53166, paySay: '護理人員平均一個月大約 53,166 元（勞動部 2025 年 7 月）', prep: '護理科系 4 到 5 年，再考國家考試', prepE: '🏫 4～5 年＋🏥 實習＋📜 國考', e: '🩺', zh: '護理師', en: 'Nurse', c: '#4db6ac', bg: 'ward', when: '今天上大夜班：半夜 12 點到早上 8 點', what: '日日夜夜照顧生病的人', whatEn: 'Nurses take care of sick people day and night.',
  help: '你生病的時候，半夜也有人看著你、照顧你。',
  path: [
    { g: 'pulse', t: '學會量脈搏', en: 'Count the heartbeat', say: 'Count the heartbeats for ten seconds.', do: '數一數，10 秒鐘心臟跳了幾下？', why: '📚 可以讀五專護理科，或是大學護理系。要學身體怎麼運作，也要學怎麼照顧人。' },
    { g: 'steps', t: '到醫院實習：洗手 7 步驟', en: 'Wash your hands', say: 'Wash your hands in seven steps. Tap them in order.', do: '內、外、夾、弓、大、立、腕！照順序點', why: '🏥 要當護理師，讀書的時候至少要在醫院和社區實習 1,016 小時。第一件學會的事就是把手洗乾淨。' },
    { g: 'quiz', t: '考國家考試', en: 'Take the national exam', say: 'Take the exam. You need an average of sixty points.', do: '國家考試要考 5 科，平均 60 分才及格', why: '📜 畢業以後要考上國家考試，才能當護理師。2026 年第二次考試，每 100 個人大約 55 個考上。沒考上，可以再考。',
      qs: [['【基礎醫學】身體裡，哪個地方負責把血送到全身？', ['肚子', '心臟', '耳朵'], 1, '心臟像幫浦一樣，一天跳大約十萬下。'],
        ['【基本護理】照顧完一位病人，要去看下一位以前？', ['先洗手', '先跑步', '先拍照'], 0, '洗手可以不把細菌帶給下一個人。'],
        ['【內外科】病人剛開完刀想自己下床，怎麼做比較好？', ['讓他自己試', '在旁邊扶著他，慢慢來', '叫他不准動'], 1, '剛開完刀容易頭暈，要有人陪。'],
        ['【產兒科】小寶寶一直哭，可能是什麼？', ['他在生氣罵人', '餓了、尿布濕了，或不舒服', '他想上學'], 1, '寶寶不會說話，要很細心找原因。'],
        ['【精神和社區】有人說他好難過，怎麼做比較好？', ['好好聽他說，也請大人幫忙', '叫他不要想太多', '走開'], 0, '心裡不舒服也需要被照顧。']] }],
  day: [
    { g: 'gear', t: '帶好工具', en: 'Get your tools', start: '23:45', min: 15, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出要帶的東西', tip: '護理師的口袋裡，總是裝滿會用到的東西。',
      items: [['🩺', '聽診器', 'Stethoscope'], ['🌡️', '體溫計', 'Thermometer'], ['🩹', 'OK 繃', 'Bandage'], ['😷', '口罩', 'Mask'], ['🖊️', '筆', 'Pen'], ['📋', '記錄板', 'Clipboard']] },
    { g: 'memo', t: '半夜交班', en: 'Shift change', start: '00:00', min: 60, cost: 20, say: 'Remember what each patient needs.', do: '上一班的護理師要下班了，記住每一床的事', tip: '真的護理師會寫下來、再確認一次，不會只靠記憶。' },
    { g: 'ward', t: '病床鈴響了', en: 'The bells are ringing', start: '01:00', min: 180, cost: 35, say: 'Tap the bed to help. Go to the red light first!', do: '點病床過去幫忙。紅燈最急，要先去！', tip: '2027 年 5 月起，大醫院的大夜班，一位護理師最多照顧 11 位病人。你剛才只有 4 床，就這麼忙！' },
    { g: 'choice', t: '家屬生氣了', en: 'An angry visitor', start: '04:00', min: 20, cost: 10, who: 'angry', say: 'A visitor is angry about waiting. What will you say?', do: '有位家屬大聲說：「我按鈴好久了，怎麼都沒有人來？」你會怎麼做？',
      opts: [['😠', '大聲回他：「我也很忙！」', 1, '他更生氣了，病人也被吵醒。累的時候，更要先深呼吸。'], ['🙇', '「讓您久等了，我現在就去看他。」', 3, '家屬安靜下來，小聲說：「對不起，我只是很擔心。」'], ['🤝', '先看病人，再請同事一起幫忙說明', 3, '有同事一起，就不會只有你一個人扛。']], tip: '大人生氣，很多時候是因為擔心。可是，對照顧我們的人，也要好好說話。' },
    { g: 'talk', t: '陪陪睡不著的病人', en: 'Comfort a patient', start: '05:00', min: 20, cost: 5, who: 1, say: 'Listen and choose what to say.', do: '聽聽病人說什麼，選一句英文回答', tip: '有時候，陪一下就是最好的照顧。',
      lines: [['I can\'t sleep.', '我睡不著。', ['I am here with you.', '我在這裡陪你。'], ['Go to school!', '去上學！'], ['Happy birthday!', '生日快樂！']], ['My arm hurts.', '我的手臂好痛。', ['Let me take a look.', '讓我看看。'], ['I like your arm.', '我喜歡你的手臂。'], ['No, it is a leg.', '不，那是腿。']], ['Thank you, nurse.', '謝謝你，護理師。', ['You are welcome. Get well soon!', '不客氣，早日康復！'], ['See you in the oven!', '烤箱裡見！'], ['I am hungry.', '我餓了。']]] },
    { g: 'pulse', t: '天亮前量脈搏', en: 'Check the pulse', start: '06:00', min: 60, cost: 20, rounds: 2, say: 'Count the heartbeats for ten seconds.', do: '數一數，10 秒鐘跳了幾下？', tip: '太陽出來了，別人剛起床，你才要準備下班。' }],
  off: '08:00', real: '醫院 24 小時不關門，所以護理師要輪流上白天、晚上和半夜的班。',
  feel: [['🛏️', '照顧病人', 'care'], ['📝', '記得每一床的事', 'neat'], ['💬', '安慰生氣或擔心的人', 'people'], ['🌙', '半夜不能睡', '!night']],
  without: ['🏥', '半夜按了鈴，沒有人來；不舒服的人只能自己忍耐。'],
  thanks: ['謝謝你半夜不睡覺，照顧生病的人！', '下次看醫生，我會勇敢、好好配合！', '你也要記得休息和喝水喔！'],
  home: '下次去診所或醫院，跟護理師說「謝謝」。今天也用 7 步驟洗一次手！',
  facts: [['🏫 怎麼學', '讀五專護理科，或大學、科技大學的護理系，在學校時就要實習至少 1,016 小時。'], ['📜 考試', '國家考試 5 科：基礎醫學、基本護理與行政、內外科、產兒科、精神科與社區。平均 60 分及格。2026 年第二次：10,829 人考，6,004 人及格。'], ['💰 薪水', '護理人員平均一個月大約 5 萬 3 千元（勞動部 2025 年 7 月），輪夜班通常另外有津貼。'], ['😓 辛苦', '輪班、一直走路、常常不能準時吃飯，也要面對病人和家屬的難過。'], ['🌟 開心', '看到病人好起來，走路出院！']] },
fire: { pay: 54500, paySay: '四等特考剛錄取，本俸、專業加給加危險加給，一個月大約 5 萬 3 千到 5 萬 5 千元，還沒算加班', prep: '高中職畢業以上，通過特考，再訓練 18 個月', prepE: '📜 特考＋🏋️ 體能＋🚒 訓練 18 個月', e: '🚒', zh: '消防員', en: 'Firefighter', c: '#ef5350', bg: 'station', when: '早上 8 點上班，常常要待在隊上 24 小時', what: '滅火、救人，也開救護車', whatEn: 'Firefighters put out fires and save people.',
  help: '你打 119 的時候，不管白天半夜，都有人馬上出發。',
  path: [
    { g: 'run', t: '練體力：跑步', en: 'Train your body', say: 'Tap left, right, left, right to run!', do: '左、右、左、右輪流按，跑到終點', why: '🏃 特考要考體能：立定跳遠，還有 1,200 公尺跑走。2026 年男生要在 5 分 50 秒內、女生 6 分 20 秒內跑完。' },
    { g: 'quiz', t: '考消防特考', en: 'Take the firefighter test', say: 'Answer the questions about fire safety.', do: '考試囉！60 分就過關', why: '📜 高中職畢業、18 到 37 歲可以報考。要考火災學、消防法規，也要考英文、物理和化學喔！',
      qs: [['家裡失火了，應該先做什麼？', ['收拾玩具', '大聲告訴大家，趕快往外逃', '躲在床底下'], 1, '東西可以再買，人最重要。'],
        ['火災時可以搭電梯嗎？', ['可以，比較快', '不可以，走樓梯', '只能搭一次'], 1, '電梯可能會停住，絕對不能搭。'],
        ['門外都是濃煙，出不去怎麼辦？', ['衝過去', '關上門，待在沒有煙的房間，打 119', '打開所有的門'], 1, '關門可以擋住煙和火，再打 119 說你在哪裡。'],
        ['逃出來以後，發現小熊玩偶還在裡面？', ['跑回去拿', '不能回去，跟消防員說', '請同學去拿'], 1, '逃出來就不可以再回去。'],
        ['下面哪一個最容易引起火災？', ['煮東西時走開', '看書', '喝水'], 0, '爐子開著，大人一定要在旁邊。']] },
    { g: 'steps', set: 'fire', t: '訓練：快速穿裝備', en: 'Suit up fast', say: 'Put on your gear in order.', do: '照順序穿上裝備，越快越好！', why: '🚒 考上以後，還要受訓 18 個月。聽到警報，要在 80 秒內把裝備穿好，全身超過 20 公斤！' }],
  day: [
    { g: 'gear', t: '檢查裝備', en: 'Check the gear', start: '08:00', min: 60, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出要檢查的裝備', tip: '每天都要檢查，因為不知道下一秒會不會有人需要你。',
      items: [['⛑️', '頭盔', 'Helmet'], ['👢', '靴子', 'Boots'], ['🪜', '梯子', 'Ladder'], ['🔦', '手電筒', 'Flashlight'], ['🧯', '滅火器', 'Fire extinguisher'], ['📻', '無線電', 'Radio']] },
    { g: 'steps', set: 'fire', t: '警鈴響了！穿裝備', en: 'The alarm! Suit up', start: '11:58', min: 2, cost: 10, say: 'The alarm is ringing! Put on your gear in order.', do: '警鈴響了，飯先不要吃！照順序穿上裝備', tip: '正在吃飯、洗澡、睡覺，警鈴一響都要馬上出發。' },
    { g: 'hose', t: '滅火！', en: 'Put out the fire', start: '12:10', min: 70, cost: 30, say: 'Hold your finger on the fire to spray water.', do: '手指按住火，對準它噴水', tip: '火場裡又熱又暗，水帶也很重，要好幾個人一起拿。' },
    { g: 'talk', t: '安慰嚇到的孩子', en: 'Help a scared child', start: '13:20', min: 20, cost: 5, who: 'kid', say: 'Listen and choose what to say.', do: '聽聽小朋友說什麼，選一句英文回答', tip: '救人不只要力氣，也要讓人安心。',
      lines: [['Help! I am scared!', '救命！我好害怕！', ['It is OK. You are safe now.', '沒事了，你現在安全了。'], ['I am scared, too. Bye!', '我也怕，再見！'], ['Do you like pizza?', '你喜歡披薩嗎？']], ['Where is my mom?', '我媽媽在哪裡？', ['Hold my hand. Let\'s find her.', '牽著我的手，我們去找她。'], ['She is a cat.', '她是一隻貓。'], ['Go back into the fire.', '回去火裡面。']], ['Thank you, firefighter!', '謝謝你，消防員！', ['You are very brave!', '你好勇敢！'], ['You are very late!', '你好晚！'], ['I am a tree.', '我是一棵樹。']]] },
    { g: 'choice', t: '他要衝回去拿東西！', en: 'Stop! Do not go back', start: '13:40', min: 20, cost: 5, who: 'fire', say: 'A man wants to go back inside to get his phone. What will you do?', do: '有個人想衝回火場拿手機！你會怎麼做？',
      opts: [['📱', '讓他進去，快一點就好', 1, '不行！火場裡的煙很快就會讓人昏倒。逃出來就不能再回去。'], ['✋', '攔住他，說：「東西可以再買，你最重要！」', 3, '他停下來，慢慢冷靜了。你救了他一命。'], ['🧑‍🚒', '請他說手機在哪裡，等火滅了再幫他找', 3, '他點點頭。火滅了以後，手機也找到了！']], tip: '逃出火場以後，不管忘了什麼，都不可以再回去。' },
    { g: 'run', stair: 1, t: '半夜爬樓梯救人', en: 'Climb the stairs', start: '02:00', min: 40, cost: 30, say: 'Climb the stairs! Tap left, right, left, right.', do: '電梯不能搭！左、右輪流按，揹著裝備爬上 10 樓', tip: '消防員最常出的任務其實是救護：載生病和受傷的人去醫院，半夜也一樣。' }],
  off: '08:00', real: '很多消防隊是「上 24 小時、休 24 小時」，在隊上吃飯和睡覺，警鈴一響就要出發。',
  feel: [['💦', '用水滅火', 'move'], ['👢', '照順序、檢查裝備', 'neat'], ['🫂', '安慰和保護別人', 'care'], ['🚨', '又危險又重，半夜也要出門', '!danger']],
  without: ['🔥', '家裡失火或有人受傷，打了電話卻沒有人來。'],
  thanks: ['謝謝你不怕危險，保護大家！', '我會小心用火，讓你少跑一趟！', '希望你每次出門都平安回來！'],
  home: '跟家人一起找出家裡的 2 條逃生路線，記住打 119 時要說的地址。',
  facts: [['🏫 怎麼學', '高中職畢業就能考「一般警察特考」消防類，不一定要讀消防科系。也可以考臺灣警察專科學校、中央警察大學。'], ['📜 考試', '筆試有火災學、消防法規、國文、法學和英文、物理和化學。還要通過立定跳遠和 1,200 公尺跑走，再受訓 18 個月。'], ['💰 薪水', '剛錄取大約 5 萬 3 千到 5 萬 5 千元（含危險加給），常常另外有加班費。各縣市不一樣。'], ['😓 辛苦', '裝備超過 20 公斤，沾水更重；火場又熱又危險，半夜也要出門，過年常常不能回家。'], ['🌟 開心', '把人平安救出來的那一刻。']] },
teacher: { pay: 54130, paySay: '公立國小老師，大學畢業剛開始教書，一個月 50,130 元，當導師再加 4,000 元（2026 年 7 月起）', prep: '大學 4 年加師資培育課程，通過教師資格考、實習半年，再參加教師甄試', prepE: '🏫 4 年＋📜 教師資格考＋🧑‍🏫 實習半年', e: '🎒', zh: '國小老師', en: 'Elementary school teacher', c: '#ffca28', bg: 'class', when: '早上 7 點半到學校', what: '教大家新的知識，也陪大家長大', whatEn: 'Teachers help children learn and grow.',
  help: '你會認字、會算數，都是有人一遍又一遍地教你。',
  path: [
    { g: 'slices', t: '學會把難的變簡單', en: 'Learn to explain', say: 'Color the pizza to show the fraction.', do: '同學聽不懂分數。聽英文，把披薩塗上顏色給他看', why: '🏫 要讀大學，還要修師資培育課程。自己會還不夠，要學會「讓別人也會」。你可以先試著教弟弟妹妹！' },
    { g: 'quiz', t: '考教師資格考試', en: 'Take the teacher exam', say: 'Answer the questions. You need sixty points to pass.', do: '考試囉！平均 60 分才及格', why: '📜 要考國語文、教育的想法、怎麼認識學生、怎麼教課等科目，平均 60 分，每科也不能低於 50 分。2026 年，每 100 個去考的人，大約 56 個通過。',
      qs: [['有同學答錯了，老師怎麼做比較好？', ['笑他', '請他說說怎麼想的，再一起找哪裡不對', '叫他坐下'], 1, '知道他怎麼想，才知道要從哪裡幫忙。'],
        ['要教「冰會變成水」，怎麼教最容易懂？', ['叫大家背起來', '不教了', '拿一塊冰來，大家一起看'], 2, '看得到、摸得到，記得最久。'],
        ['發現有同學一直被欺負，要怎麼做？', ['馬上關心他，也請學校一起處理', '當作沒看到', '叫他自己忍耐'], 0, '每個孩子在學校都應該是安全的。'],
        ['校外教學，有人走得快，有人走得慢？', ['只跟著走得快的', '用大家都跟得上的速度走', '叫走得慢的留在學校'], 1, '一個都不能少。'],
        ['有同學要別的方法才學得會，老師應該？', ['每個人都用一樣的方法', '叫他多寫幾遍', '看他需要什麼，換適合他的方法'], 2, '每個人學習的方法都不一樣。']] },
    { g: 'klass', t: '到學校實習半年', en: 'Practice in a real class', say: 'Give everyone a turn to speak.', do: '讓每個人都說到話！', why: '🧑‍🏫 考過以後，要到學校實習半年，才能拿到教師證。拿到證書，還要參加「教師甄試」，和很多人一起爭取名額。' }],
  day: [
    { g: 'gear', t: '準備上課的東西', en: 'Get ready for class', start: '07:30', min: 30, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出上課要用的東西', tip: '同學還沒到，老師已經在教室了。',
      items: [['📕', '課本', 'Textbook'], ['🖍️', '粉筆', 'Chalk'], ['🖊️', '紅筆', 'Red pen'], ['📏', '尺', 'Ruler'], ['🎤', '麥克風', 'Microphone'], ['🥤', '水壺', 'Water bottle']] },
    { g: 'klass', t: '國語課：大家來說話', en: 'Story time', start: '08:40', min: 80, cost: 25, say: 'Give everyone a turn to speak.', do: '讓每個人都說到話！', tip: '真的一班常常有二十幾個同學，老師要一直注意每一個人。' },
    { g: 'slices', t: '數學課：分披薩', en: 'Math class', start: '10:30', min: 80, cost: 20, say: 'Color the pizza to show the fraction.', do: '同學聽不懂分數。聽英文，把披薩塗上顏色給他看', tip: '同一個地方，有時候要換三、四種講法，同學才會懂。' },
    { g: 'choice', t: '兩個同學吵架了', en: 'Two students are fighting', start: '12:20', min: 20, cost: 10, who: 'teacher', prop: '⚽', say: 'Two students are fighting over a ball. What will you do?', do: '午餐還沒吃完，兩個同學搶一顆球，吵起來了。你會怎麼做？',
      opts: [['📣', '大聲罵他們，把球收走', 1, '他們安靜了，可是心裡都覺得好委屈，下次還是會吵。'], ['👂', '請兩個人輪流說，其他人先聽', 3, '原來他們都以為是自己先拿到的。說清楚以後，決定一起玩！'], ['🧘', '先帶他們深呼吸，冷靜下來再談', 3, '生氣的時候說不清楚。等一下，就能好好說了。']], tip: '老師的午休時間，常常就是在處理這樣的事。' },
    { g: 'talk', t: '下課了，有人來找你', en: 'Talk with a student', start: '13:30', min: 10, cost: 5, who: 'kid', say: 'Listen and choose what to say.', do: '聽聽同學說什麼，選一句英文回答', tip: '願意來跟老師說，就是一種信任。',
      lines: [['Teacher, I forgot my homework.', '老師，我忘記帶作業。', ['Thank you for telling me. Bring it tomorrow.', '謝謝你告訴我，明天帶來。'], ['I ate your homework.', '我把你的作業吃掉了。'], ['Good night!', '晚安！']], ['This is too hard for me.', '這個對我來說太難了。', ['Let\'s try it together.', '我們一起試試看。'], ['It is a fish.', '它是一條魚。'], ['Go away!', '走開！']], ['I got it! Thank you, teacher!', '我會了！謝謝老師！', ['You worked so hard!', '你好努力！'], ['I am a pencil.', '我是一枝鉛筆。'], ['See you yesterday!', '昨天見！']]] },
    { g: 'mark', t: '放學了，改作業', en: 'Check the homework', start: '16:00', min: 90, cost: 25, say: 'Is it correct? Tap to check the homework.', do: '寫對了嗎？對的打勾，錯的請他訂正', tip: '你只改了幾題。真的老師要改全班的國語、數學、聯絡簿，改不完常常帶回家。' }],
  off: '17:30', real: '下班以後，很多老師還要備課、改作業，或打電話給家長。',
  feel: [['🙋', '帶大家上課', 'people'], ['📕', '一題一題改作業', 'neat'], ['👂', '聽同學說、幫忙和好', 'care'], ['🗣️', '說話一整天，下班還有作業要改', '!voice']],
  without: ['🏫', '沒有人教我們認字。看不懂招牌、故事書，也不會算買東西要找多少錢。'],
  thanks: ['謝謝老師一直教我，直到我會！', '謝謝你記得我的名字，也記得我的事！', '老師辛苦了，記得多喝水！'],
  home: '選一件你會的事，教家裡的人。教完問他：「你懂了嗎？」',
  facts: [['🏫 怎麼學', '大學（像教育大學）修師資培育課程，通過教師資格考試，再到學校全職實習半年，就能拿到教師證。'], ['📜 考試', '教師資格考試平均 60 分及格，每科至少 50 分。2026 年全國通過率 55.89%。要當公立學校的正式老師，還要通過各縣市的教師甄試，名額不多。'], ['💰 薪水', '公立國小，大學畢業剛開始教書，本薪加學術研究加給是 50,130 元，當導師再加 4,000 元。教越久會慢慢增加。'], ['😓 辛苦', '喉嚨常常沙啞；要注意每個孩子的安全，也要跟家長溝通，寒暑假也有研習和備課。'], ['🌟 開心', '本來不會的同學，突然說「我懂了！」']] },
guide: { pay: 33691, paySay: '導遊、領隊平均一個月大約 33,691 元（勞動部 2025 年 7 月，所有年資平均）', prep: '高中職畢業以上，考外語導遊的筆試和口試，再訓練 80 節課', prepE: '📜 筆試＋🗣️ 外語口試＋🧑‍🏫 訓練 80 節', e: '🚩', zh: '外語導遊', en: 'Foreign-language guide', c: '#26c6da', bg: 'trip', when: '有團的日子，常常從早上帶到晚上', what: '用外語帶外國客人認識台灣', whatEn: 'Tour guides show visitors around Taiwan.',
  help: '外國人對台灣的第一印象，常常就是導遊給的。',
  path: [
    { g: 'twmap', t: '認識自己的家鄉', en: 'Know your home', say: 'Listen and tap the place on the map.', do: '聽英文，在地圖上點出那個地方', why: '🗺️ 要把台灣介紹給別人，自己要先很熟。平常去玩的時候，多看解說牌，就是在練習！' },
    { g: 'quiz', t: '考導遊測驗（筆試）', en: 'Take the guide test', say: 'Answer the questions. You need sixty points to pass.', do: '考試囉！平均 60 分才及格', why: '📜 高中職畢業就能考。外語導遊要考 4 科：帶團的方法、法規、觀光資源，還有一種外語。平均要 60 分，外語也要 50 分以上。',
      qs: [['客人在路上突然不舒服，要怎麼辦？', ['繼續走完行程', '先照顧他，需要就送醫院，並告訴旅行社', '請他自己回飯店'], 1, '客人的健康和安全，比行程重要。'],
        ['有客人想在古蹟的牆上刻名字？', ['借他一枝筆', '假裝沒看到', '有禮貌地請他不要這樣'], 2, '導遊要勸客人不要弄壞古蹟和大自然。'],
        ['遊覽車出發前，一定要跟大家說什麼？', ['安全門在哪裡、怎麼逃生', '今天的樂透號碼', '你昨天幾點睡'], 0, '法規規定，要先做逃生安全的說明和示範。'],
        ['帶團的時候，導遊執業證要放哪裡？', ['放在家裡', '借給朋友', '掛在胸前看得到的地方'], 2, '客人和檢查的人都看得到，才知道你是合格的導遊。'],
        ['日月潭在哪一個縣？', ['屏東縣', '南投縣', '臺東縣'], 1, '南投縣在台灣的正中央，是唯一不靠海的縣。']] },
    { g: 'talk', t: '第二關：外語口試', en: 'The speaking test', who: 1, say: 'Listen and choose the best answer.', do: '口試委員用英文問你，選一句最好的回答', why: '🗣️ 外語導遊筆試過了，還要用外語口試，平均 60 分才及格。口試過了，再上 80 節的訓練課，拿到執業證，就可以帶團了！',
      lines: [['Why do you want to be a guide?', '你為什麼想當導遊？', ['I love showing people my home.', '我喜歡帶大家認識我的家鄉。'], ['I love sleeping all day.', '我喜歡睡一整天。'], ['I am a bus.', '我是一台公車。']], ['What food should visitors try?', '客人應該吃吃看什麼？', ['Try beef noodles and bubble tea.', '試試牛肉麵和珍珠奶茶。'], ['Try my shoes.', '試試我的鞋子。'], ['Do not eat.', '不要吃東西。']], ['What will you do if a guest gets lost?', '客人走丟了，你會怎麼做？', ['I will call the guest and find them.', '我會打電話給客人，找到他們。'], ['I will go home.', '我會回家。'], ['I will take a nap.', '我會睡個午覺。']]] }],
  day: [
    { g: 'gear', t: '帶好帶團的東西', en: 'Pack your bag', start: '07:00', min: 40, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出帶團要帶的東西', tip: '導遊要比客人早到，先確認車子和今天的天氣。',
      items: [['🚩', '旗子', 'Flag'], ['🎤', '麥克風', 'Microphone'], ['🗺️', '地圖', 'Map'], ['☂️', '雨傘', 'Umbrella'], ['📱', '手機', 'Phone'], ['🧰', '急救包', 'First-aid kit']] },
    { g: 'count', t: '上車數人數', en: 'Count your guests', start: '08:00', min: 60, cost: 15, say: 'Count the people getting on the bus.', do: '客人要上車了，數一數有幾個人', tip: '每停一站都要重新數。漏掉一個人，後果很嚴重。' },
    { g: 'twmap', ask: 1, t: '帶客人去他想去的地方', en: 'Where shall we go?', start: '09:30', min: 180, cost: 25, say: 'Listen to your guest and tap the best place.', do: '聽客人想做什麼，在地圖上點出最適合的地方', tip: '同一個故事，導遊可能講過一百次，可是對客人來說是第一次聽。' },
    { g: 'choice', t: '下大雨，小火車停開了！', en: 'The train has stopped', start: '14:00', min: 40, cost: 15, who: 'guide', prop: '🌧️', say: 'It is raining hard and the mountain train has stopped. What will you do?', do: '山上下大雨，小火車停開了，客人好失望。你會怎麼做？',
      opts: [['🥾', '不管大雨，帶大家走山路上去', 1, '路又滑又危險，有人差點跌倒！安全永遠排第一。'], ['📞', '馬上跟旅行社聯絡，改去室內的博物館', 3, '博物館好有趣，客人說：「還好有下雨！」'], ['🍵', '先請大家喝熱茶，說清楚原因，再一起選新行程', 3, '大家知道原因就不生氣了，還一起投票決定要去哪裡。']], tip: '天氣和交通，導遊都沒辦法決定，可是可以決定怎麼面對。' },
    { g: 'memo', set: 'guest', t: '晚餐前，記住每位客人', en: 'Remember your guests', start: '18:00', min: 90, cost: 20, say: 'Remember what each guest needs.', do: '要點菜了，記住每位客人的需要', tip: '有人吃素、有人會過敏，弄錯了可能會生病，所以要寫下來。' },
    { g: 'talk', t: '回飯店，陪客人聊天', en: 'Talk with your guests', start: '20:00', min: 40, cost: 10, who: 0, say: 'Listen and choose what to say.', do: '聽聽客人說什麼，選一句英文回答', tip: '客人回房間了，導遊的電話還是要開著。',
      lines: [['Where are we going tomorrow?', '我們明天要去哪裡？', ['We are going to Sun Moon Lake.', '我們要去日月潭。'], ['We are going to the moon.', '我們要去月球。'], ['I forgot my name.', '我忘記我的名字了。']], ['Can you take a photo of us?', '可以幫我們拍照嗎？', ['Sure! One, two, three, smile!', '當然！一、二、三，笑一個！'], ['No, I am a camera.', '不行，我是照相機。'], ['Happy New Year!', '新年快樂！']], ['This was the best day!', '今天是最棒的一天！', ['Thank you for visiting Taiwan!', '謝謝你來台灣玩！'], ['It was a bad sandwich.', '那是難吃的三明治。'], ['Good morning!', '早安！']]] }],
  off: '21:00', real: '有的團要帶好幾天，導遊跟著客人住外面，好幾天不能回家。',
  feel: [['🎤', '介紹台灣、和外國人聊天', 'people'], ['🔢', '數人數、記住每位客人', 'neat'], ['🌧️', '臨時改行程、想辦法', 'think'], ['📱', '走一整天，晚上也要接電話', '!away']],
  without: ['🧳', '外國客人來到台灣，看不懂、聽不懂，廟裡的故事也沒有人告訴他們。'],
  thanks: ['謝謝你把台灣的故事說給全世界聽！', '謝謝你把每個客人都平安帶回來！', '辛苦了，回家好好睡一覺！'],
  home: '帶家人走一次你家附近，當小導遊，介紹 3 個地方。',
  facts: [['🏫 怎麼學', '高中職以上畢業就能考，不一定要讀觀光科系。外語和台灣的歷史、地理、文化都要熟。'], ['📜 考試', '外語導遊：筆試平均 60 分，外語至少 50 分，再考口試。之後要上 80 節訓練課，才能領執業證。華語導遊不用考口試。'], ['💰 薪水', '導遊、領隊平均一個月大約 3 萬 4 千元（勞動部 2025 年 7 月）。很多導遊是接團才有收入：客人多的時候天天出門，沒有客人的時候要做別的工作。'], ['😓 辛苦', '走路、說話一整天；有人生病、走丟、不開心，都要馬上處理，隨時要接電話。'], ['🌟 開心', '客人回國以前說：「我還要再來台灣！」']] },
game: { pay: 75442, paySay: '資訊專業人員平均一個月大約 75,442 元（勞動部 2025 年 7 月，所有年資平均）', prep: '資訊科系 4 年，或自學做作品', prepE: '🏫 4 年＋🗂️ 作品', e: '🎮', zh: '遊戲程式設計師', en: 'Game programmer', c: '#9575cd', bg: 'office', when: '早上 10 點上班', what: '寫程式，讓遊戲動起來', whatEn: 'Game programmers write code to make games move.',
  help: '你現在玩的這個遊戲，也是有人一行一行寫出來的。',
  path: [
    { g: 'robot', t: '學會下指令', en: 'Give commands', map: ['a1'], say: 'Use the arrows to take the robot to the flag.', do: '用箭頭排出路線，帶機器人走到旗子', why: '💻 學校的資訊課、Scratch，都可以開始練習。程式就是「一步一步講清楚」。' },
    { g: 'debug', t: '練習找錯', en: 'Find the bug', map: ['a2'], say: 'One step is wrong. Find it and fix it!', do: '有一步寫錯了！先按 ▶️ 看看，再點錯的那一步，換成對的', why: '🐞 程式裡的錯叫做「蟲」（bug）。專家也天天寫錯，厲害的地方是願意一直找。' },
    { g: 'robot', t: '做一個自己的作品', en: 'Make your own project', map: ['a3'], say: 'Take the star first. Then go to the flag.', do: '先拿到星星，再走到旗子', why: '🗂️ 很多人讀資訊工程系。這份工作沒有規定要考證照，公司會看你做過的作品，和你會不會想辦法解決問題。' }],
  day: [
    { g: 'gear', t: '準備寫程式的桌子', en: 'Set up your desk', start: '10:00', min: 10, cost: 5, say: 'What do we need? Listen and tap.', do: '聽英文，點出要用的東西', tip: '坐一整天，椅子和螢幕的高度很重要，眼睛和脖子才不會痛。',
      items: [['⌨️', '鍵盤', 'Keyboard'], ['🖱️', '滑鼠', 'Mouse'], ['🖥️', '螢幕', 'Screen'], ['🎧', '耳機', 'Headphones'], ['📓', '筆記本', 'Notebook'], ['🥤', '水壺', 'Water bottle']] },
    { g: 'robot', t: '寫新的關卡', en: 'Write a new level', start: '10:10', min: 120, cost: 25, map: ['b1', 'b2'], say: 'Take the star. Then go to the flag.', do: '寫出指令：先拿星星，再走到旗子', tip: '寫程式的人，大約一半的時間在做新東西。' },
    { g: 'debug', t: '抓蟲時間', en: 'Fix the bugs', start: '13:00', min: 120, cost: 30, map: ['b2', 'b3'], say: 'One step is wrong. Find it and fix it!', do: '有一步寫錯了！先按 ▶️ 看看，再點錯的那一步，換成對的', tip: '大約三成的時間在找錯和修改。有時候找了一整天，只是一個小地方寫錯。' },
    { g: 'jump', t: '請小玩家試玩', en: 'Test the game', start: '15:00', min: 120, cost: 20, say: 'Move the slider so the player can jump over the gap.', do: '拉一拉，讓小玩家剛好跳得過去', tip: '遊戲不是自己覺得好玩就好，要看別人玩，再一直改。' },
    { g: 'talk', t: '跟同事討論', en: 'Talk with your team', start: '17:00', min: 30, cost: 10, who: 2, say: 'Listen and choose what to say.', do: '聽聽同事說什麼，選一句英文回答', tip: '做遊戲要很多人：畫圖的、做音樂的、寫程式的，講清楚才能一起做。',
      lines: [['Is the new level ready?', '新關卡做好了嗎？', ['Almost! I am fixing a bug.', '快好了！我在修一個錯。'], ['It is a real bug. Run!', '是真的蟲，快跑！'], ['I am a robot.', '我是機器人。']], ['The jump is too slow.', '跳得太慢了。', ['Good point. I will make it faster.', '說得對，我把它改快一點。'], ['Then walk home.', '那就走路回家。'], ['I like soup.', '我喜歡喝湯。']], ['How does it work?', '這是怎麼做的？', ['Look at my screen. I will show you.', '看我的螢幕，我示範給你看。'], ['It is a secret!', '這是祕密！'], ['It works on Sunday.', '它星期天上班。']]] },
    { g: 'choice', t: '明天要上線，發現大蟲！', en: 'A big bug!', start: '18:00', min: 20, cost: 10, who: 'game', say: 'The game opens tomorrow, but you found a big bug. What will you do?', do: '遊戲明天就要開放，你卻發現玩家的存檔會不見！你會怎麼做？',
      opts: [['🤫', '不要說，希望沒有人發現', 1, '第二天，好多玩家的存檔不見了，大家好難過。藏起來，問題只會變大。'], ['📣', '馬上告訴大家，一起想辦法', 3, '組長說：「還好你有說！」大家決定晚一天開放。'], ['🛠️', '跟組長說，先把有問題的地方關掉，修好再打開', 3, '好主意！玩家可以先玩，存檔也很安全。']], tip: '說出壞消息需要勇氣。' }],
  off: '19:00', real: '上班時間每家公司不一樣。遊戲要開放以前，有時候會很晚才能回家。',
  feel: [['🧩', '排指令、解謎', 'think'], ['🐞', '一直找錯，直到找到', 'neat'], ['✨', '讓遊戲更好玩', 'idea'], ['🪑', '坐一整天看螢幕', '!sit']],
  without: ['📵', '沒有遊戲，也沒有地圖、訂票和視訊這些 App。寫程式的人在後面默默工作。'],
  thanks: ['謝謝你做出好玩的遊戲！', '你找了那麼久的錯，好有耐心！', '記得讓眼睛休息喔！'],
  home: '跟家人約定：玩 30 分鐘，就讓眼睛休息 10 分鐘。',
  facts: [['🏫 怎麼學', '多半讀資訊工程、資訊管理等科系，也有人自己學、做出作品。常用 C#、C++ 和 Unity、Unreal 這些工具。'], ['📜 證照', '沒有規定一定要有證照，看的是作品和解決問題的能力。通常做 2 到 3 年，才算有基本功力。'], ['💰 薪水', '資訊專業人員平均一個月大約 7 萬 5 千元（勞動部 2025 年 7 月，所有年資平均；不是只有遊戲公司）。'], ['😓 辛苦', '坐很久、眼睛痠，有時怎麼找都找不到錯；趕上線時會加班。'], ['🌟 開心', '看到有人玩自己做的遊戲，玩到笑出來！']] }
};
const JB_ORDER = ['teacher', 'guide', 'game', 'baker', 'nurse', 'fire', 'clean']; // 大廳的順序；做到一半的職業先不要放進來
const JB_BADGE = { early: ['⏰', '早起'], heat: ['🥵', '大太陽和搬重物'], night: ['🌙', '半夜上班'], danger: ['🚨', '危險、半夜出門'], sit: ['🪑', '坐很久、一直找錯'], voice: ['🗣️', '說一整天的話、下班還要改作業'], away: ['📱', '走一整天、晚上也要接電話'] };
/* 分類的東西：[圖, 中文, 英文, 桶子 r 回收 k 廚餘 t 一般, 為什麼, 難的] */
const JB_TRASH = [
  ['🥤', '塑膠杯（洗乾淨）', 'Clean plastic cup', 'r', '洗乾淨的塑膠杯可以回收'], ['🥫', '鐵罐', 'Can', 'r', '鐵罐、鋁罐可以做成新的東西'], ['📰', '報紙', 'Newspaper', 'r', '乾淨的紙可以變成再生紙'],
  ['🍾', '玻璃瓶', 'Glass bottle', 'r', '完整的玻璃瓶，沖一沖就能回收'], ['📦', '紙箱', 'Cardboard box', 'r', '紙箱壓扁再回收'], ['🔋', '電池', 'Battery', 'r', '電池一定要回收，不能亂丟', 1],
  ['🍌', '香蕉皮', 'Banana peel', 'k', '果皮是廚餘，可以變成肥料'], ['🍚', '剩飯', 'Leftover rice', 'k', '剩飯是廚餘。吃多少裝多少更好！'], ['🥬', '爛掉的菜葉', 'Old leaves', 'k', '菜葉是廚餘'], ['🍎', '蘋果核', 'Apple core', 'k', '水果的核和皮是廚餘'],
  ['🧻', '用過的衛生紙', 'Used tissue', 't', '髒的衛生紙不能回收'], ['🪥', '舊牙刷', 'Old toothbrush', 't', '牙刷混了好幾種材料，是一般垃圾', 1], ['😷', '用過的口罩', 'Used mask', 't', '口罩是一般垃圾'], ['🏺', '破掉的花瓶（陶瓷）', 'Broken vase', 't', '陶瓷不能和玻璃一起回收，是一般垃圾，要包好', 1], ['🛍️', '沾滿油的塑膠袋', 'Oily plastic bag', 't', '沾了油的塑膠袋不能回收', 1]
];
const JB_BIN = { r: ['♻️', '資源回收', 'Recycling', '#42a5f5'], k: ['🍲', '廚餘', 'Food waste', '#8d6e63'], t: ['🗑️', '一般垃圾', 'Trash', '#78909c'] };
const JB_BREAD = { bolo: ['菠蘿麵包', 'Pineapple bun', 30, 'pineapple buns'], toast: ['吐司', 'Loaf of toast', 45, 'loaves of toast'], croi: ['可頌', 'Croissant', 40, 'croissants'], bag: ['法國麵包', 'Baguette', 50, 'baguettes'], bean: ['紅豆麵包', 'Red bean bun', 25, 'red bean buns'] };
const jbOrderEn = (k, n) => (n === 1 ? 'One ' + JB_BREAD[k][1].toLowerCase() : ['', '', 'Two ', 'Three '][n] + JB_BREAD[k][3]) + ', please.';
const JB_STEPS = { wash: [['內', '手心搓手心', 'Palms', '🤲'], ['外', '搓手背', 'Backs', '✋'], ['夾', '搓指縫', 'Between fingers', '🖐️'], ['弓', '指背在手心搓', 'Finger backs', '👊'], ['大', '搓大拇指', 'Thumbs', '👍'], ['立', '指尖在手心搓', 'Fingertips', '🤏'], ['腕', '搓手腕，再沖乾淨', 'Wrists', '💧']],
  fire: [['褲', '消防褲和靴子', 'Pants and boots', '👢'], ['衣', '消防衣', 'Fire coat', '🧥'], ['瓶', '空氣瓶', 'Air tank', '🎒'], ['面', '面罩', 'Mask', '😷'], ['盔', '頭盔', 'Helmet', '⛑️'], ['手', '手套', 'Gloves', '🧤']] };
/* 病人要什麼：[圖, 中文, 英文, 急嗎, 要拿的東西] */
const JB_NEED = [['💧', '想喝溫水', 'Water, please', 0, '💧'], ['🥶', '好冷，想要毯子', 'I feel cold', 0, '🧣'], ['😢', '睡不著，有點害怕', 'I feel scared', 0, '💗'], ['🩹', '紗布鬆掉了', 'My bandage is loose', 0, '🩹'], ['🚨', '喘不過氣！', "I can't breathe well!", 1, '🩺'], ['😵', '頭好暈，快跌倒了！', 'I feel dizzy!', 1, '🩺']];
const JB_TOOL = [['💧', '溫水'], ['🧣', '毯子'], ['💗', '陪伴'], ['🩹', '紗布'], ['🩺', '檢查']];
const JB_MEMO = [['🥛', '醒來要先喝水', 'Who needs water?'], ['🚿', '早上要洗澡', 'Who needs a bath?'], ['🤧', '會過敏，不能吃花生', 'Who can\'t eat peanuts?'], ['🦽', '下床要坐輪椅', 'Who needs a wheelchair?'], ['👓', '眼鏡在抽屜裡', 'Whose glasses are in the drawer?'], ['📞', '8 點家人會打電話來', 'Who has a phone call at eight?']];
/* 導遊要記住的客人（JBG.memo 的 set: 'guest'） */
const JB_GUEST = [['🥬', '吃素', 'Who is vegetarian?'], ['🦐', '吃蝦子會過敏', 'Who can\'t eat shrimp?'], ['🌶️', '不敢吃辣', 'Who can\'t eat spicy food?'], ['🎂', '今天生日', 'Who has a birthday today?'], ['📷', '照相機忘在車上', 'Who left a camera on the bus?'], ['🦽', '走路很慢，要坐輪椅', 'Who needs a wheelchair?']];
/* 上課時同學說的英文 */
const JB_CLASS = [['I know the answer!', '我知道答案！'], ['I have a question.', '我有問題。'], ['Can you say it again?', '可以再說一次嗎？'], ['I have an idea!', '我有一個想法！'], ['Can you help me?', '可以幫我嗎？'], ['I like this story.', '我喜歡這個故事。'], ['It is my turn!', '輪到我了！'], ['I think it is a bear.', '我覺得是一隻熊。']];
/* 改作業的英文單字：[圖, 對的, 寫錯的, 中文, 難的] */
const JB_SPELL = [['🍎', 'apple', 'aple', '蘋果'], ['🐶', 'dog', 'bog', '狗'], ['🐟', 'fish', 'fihs', '魚'], ['📖', 'book', 'bok', '書'], ['🌳', 'tree', 'tere', '樹'], ['🥛', 'milk', 'mlik', '牛奶'], ['🏫', 'school', 'shcool', '學校', 1], ['👩‍🏫', 'teacher', 'techer', '老師', 1], ['🌈', 'rainbow', 'rianbow', '彩虹', 1], ['🐘', 'elephant', 'elefant', '大象', 1]];
/* 台灣的地方：[圖, 英文, 中文, 經緯度, 客人說, 客人說的中文, 中文介紹, 名字放哪邊, 英文介紹（點對以後自動念）] */
const JB_SPOT = [
  ['🏙️', 'Taipei 101', '台北 101', [121.565, 25.034], 'I want to see a very tall building.', '我想看很高的大樓。', '它曾經是世界最高的大樓，跨年會放煙火。', '', "Taipei 101 was once the tallest building in the world. There are fireworks here on New Year's Eve."],
  ['🚣', 'Sun Moon Lake', '日月潭', [120.915, 23.92], 'I want to ride a boat on a big lake.', '我想在大湖上坐船。', '台灣最大的湖，一邊像太陽，一邊像月亮。', 'r', 'Sun Moon Lake is the biggest lake in Taiwan. One side is round like the sun, and the other side is curved like the moon.'],
  ['🚂', 'Alishan', '阿里山', [120.80, 23.45], 'I want to ride a mountain train.', '我想坐高山小火車。', '小火車繞來繞去爬上山，1912 年就開始跑了。', 'l', 'At Alishan, a little train climbs round and round up the mountain. It started running in 1912.'],
  ['🏯', 'Tainan', '臺南', [120.21, 22.99], 'I want to see old temples and forts.', '我想看古老的廟和城堡。', '台灣最古老的城市之一，小吃也很有名。', '', 'Tainan is one of the oldest cities in Taiwan. It is famous for its temples and yummy snacks.'],
  ['🏖️', 'Kenting', '墾丁', [120.78, 21.99], 'I want to swim at a warm beach.', '我想在溫暖的海邊玩水。', '台灣的最南端，有沙灘、珊瑚礁和白色燈塔。', 'r', 'Kenting is at the southern tip of Taiwan. It has sandy beaches, coral reefs, and a white lighthouse.'],
  ['🎈', 'Taitung', '臺東', [121.1, 22.86], 'I want to see hot-air balloons.', '我想看熱氣球。', '夏天，鹿野高台的天空會飛滿熱氣球。', '', 'In summer, colorful hot-air balloons fill the sky in Taitung.'],
  ['🌉', 'Penghu', '澎湖', [119.6, 23.6], 'I want to cross a long bridge over the sea.', '我想走過海上的長橋。', '坐船或坐飛機才能到，有長長的跨海大橋。', '', 'Penghu is a group of islands. You can get there by boat or by plane, and cross a long bridge over the sea.']];
/* 「哪一種？」配對：順序跟 jobs/list.js 的 kinds 一樣。[圖, 中文, 英文] */
const JB_MIX = {
  teacher: [['🧒', '4 歲的小晴第一天上學，好想媽媽。', 'A four-year-old misses her mom on the first day.'], ['🎒', '三年級要學國語和數學，也要學怎麼打掃教室。', 'Third graders need help with many subjects.'], ['⚛️', '高中生想把物理學得更深。', 'High school students want to learn more physics.'], ['🤲', '小宇看不見，想學用手摸的點字。', 'A student who can\'t see wants to read by touch.'], ['🔬', '大學生想跟著做研究。', 'College students want to do research.'], ['🏀', '球隊想把投籃練得更準。', 'The team wants to shoot better.']],
  guide: [['🏮', '一團馬來西亞客人會說中文，想逛九份。', 'Guests who speak Chinese want to see Jiufen.'], ['🇬🇧', '一團英國客人，想聽懂臺南廟裡的故事。', 'Guests from the UK want to visit old temples.'], ['🗼', '台灣的一家人，要跟團去日本玩 5 天。', 'A family from Taiwan is going to Japan.'], ['🪲', '戶外教學，想在森林裡認識甲蟲。', 'A class wants to learn about beetles in the forest.']],
  eng: [['🚌', '大家想要一個 App，可以查公車幾分鐘到。', 'We want an app that tells us when the bus comes.'], ['🕹️', '遊戲裡的小人跳得太慢，要改快一點。', 'The player jumps too slowly in the game.'], ['🐱', '想讓電腦看照片，就知道是貓還是狗。', 'We want a computer to tell cats from dogs.'], ['📱', '新手機要更省電，得先畫出晶片裡的電路。', 'A new phone needs a better chip design.'], ['🔎', '工廠做晶片，每 100 片有 5 片壞掉，要找出原因。', 'The factory makes too many bad chips.'], ['👕', '想做一台會摺衣服的機器，裡面有馬達和齒輪。', 'We want a machine that folds clothes.'], ['🌊', '河的兩邊要蓋一座橋。', 'The town needs a bridge over the river.']],
  chef: [['🥟', '客人想吃炒飯和小籠包。', 'I want fried rice and soup dumplings.'], ['🥩', '客人想吃牛排和濃湯。', 'I want steak and soup.'], ['🍣', '客人想吃壽司。', 'I want some sushi.'], ['🎂', '客人要一個草莓生日蛋糕。', 'I want a strawberry birthday cake.']],
  doctor: [['👶', '小寶寶發燒，一直哭。', 'A baby has a fever.'], ['🏥', '肚子裡發炎了，要開刀。', 'A patient needs an operation.'], ['👓', '看不清楚黑板上的字。', 'I can\'t see the board clearly.'], ['🚑', '有人車禍受傷，救護車剛送到。', 'An ambulance is bringing someone who is hurt.']] };
/* 給大人看：來源 */
const JB_SRC = [
  ['勞動部：112 年技術士技能檢定概況（烘焙食品丙級合格率 67.2%）', 'https://www.mol.gov.tw/media/qyohs3ti/112年技術士技能檢定概況.pdf'],
  ['技能檢定中心：115 年度全國技術士技能檢定簡章（丙級報檢資格、學科 80 題、60 分及格）', 'https://skill.tcte.edu.tw/doc/YR115/115Skill_reg_20260801.pdf'],
  ['518 熊班：麵包師職缺（上班時間、起薪的例子，2026 年 11 月）', 'https://www.518.com.tw/job-index.html?ab=2040001004'],
  ['104「百工的一天」：西點烘焙師', 'https://blog.104.com.tw/beagiver-baker-pastry-chef/'],
  ['臺北市環保局：113 年儲備清潔隊員甄試簡章（資格、體能測驗、待遇）', 'https://okwork.gov.taipei/_upload/711526724765634415/RD_Flies/%E9%99%84%E4%BB%B61-%E3%80%8C113%E5%B9%B4%E5%84%B2%E5%82%99%E6%B8%85%E6%BD%94%E9%9A%8A%E5%93%A1%E7%94%84%E8%A9%A6%E3%80%8D%E7%B0%A1%E7%AB%A0(%E5%90%AB%E9%99%84%E4%BB%B6).pdf'],
  ['環境部：向勞苦功高的清潔隊無名英雄致敬（工作內容、清潔隊員節）', 'https://enews.moenv.gov.tw/page/3b3c62c78849f32f/a17e4b46-ee55-4f84-8b04-8aa70df24a59'],
  ['環境部：一般廢棄物回收項目排出方式（怎麼分類）', 'https://recycle.moenv.gov.tw/QA/pdf/%E4%B8%80%E8%88%AC%E5%BB%A2%E6%A3%84%E7%89%A9%E5%9B%9E%E6%94%B6%E9%A0%85%E7%9B%AE%E6%8E%92%E5%87%BA%E6%96%B9%E5%BC%8F.pdf'],
  ['自由時報：臺中市環保局提醒碎玻璃的包裝方式', 'https://news.ltn.com.tw/news/Taichung/breakingnews/5443069'],
  ['公職王：護理師應考資格（實習 1,016 小時）', 'http://www.public.com.tw/exam-license/nurse-time'],
  ['公職王：護理師考試科目和及格標準', 'https://www.public.com.tw/exam-license/nurse-subject'],
  ['三民輔考：115 年第二次護理師考試及格率 55.44%', 'https://www.3people.com.tw/%E6%96%B0%E8%81%9E/115%E5%B9%B4%E7%AC%AC%E4%BA%8C%E6%AC%A1%E8%AD%B7%E7%90%86%E5%B8%AB%E9%AB%98%E8%80%83%E5%8F%8A%E6%A0%BC%E7%8E%87%E7%AA%81%E7%A0%B455%EF%BC%85-%E7%AC%AC%E4%B8%89%E6%AC%A1%E5%9C%8B%E8%80%838%EF%BC%8F28%E6%8E%A5%E5%8A%9B%E7%99%BB%E5%A0%B4/%E5%B0%88%E6%8A%80%E8%AD%89%E7%85%A7-%E8%AD%B7%E7%90%86%E5%B8%AB/6a33cc4c-4067-4e7c-9d09-7d93f600038b'],
  ['中央社：三班護病比入法（醫學中心大夜班 1：11，2027 年 5 月起）', 'https://www.cna.com.tw/news/ahel/202612120076.aspx'],
  ['TVBS 健康網：洗手 7 步驟', 'https://health.tvbs.com.tw/regimen/323626'],
  ['考用報報：116 年消防四等特考（資格、體能標準、受訓 18 個月；補習班整理）', 'https://exam-bomb.com/%E6%B6%88%E9%98%B2%E5%9B%9B%E7%AD%89%E7%89%B9%E8%80%83%E5%AE%8C%E6%95%B4%E6%87%B6%E4%BA%BA%E5%8C%85/'],
  ['faqs.tw：消防員 2026 年薪水（依人事總處給與表整理）和勤務時間', 'https://faqs.tw/career-firefighter'],
  ['華視新聞：消防員裝備超過 20 公斤、80 秒內著裝', 'https://news.cts.com.tw/cts/general/202508/202508312508393.html'],
  ['內政部消防署：115 年 1 月安全維護宣導（往下往外逃、關門避難、打 119、不搭電梯）', 'https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/420/RelFile/74763/62071/c866dee4-a20f-4910-bc47-6c5944331f73.pdf'],
  ['觀光署：115 年導遊人員及領隊人員評量測驗簡章（種類、資格、科目、及格標準）', 'https://admin.taiwan.net.tw/fapi/AttFile?type=AttFile&id=39322'],
  ['臺師大師資培育學院：怎麼成為老師（教育學程、資格考、實習、教師證）', 'https://tecs.otecs.ntnu.edu.tw/page.aspx?id=260'],
  ['公職王：高中以下教師薪水一覽表（2026 年 7 月起：學士起薪 50,130 元；導師費 4,000 元）', 'https://www.public.com.tw/exam-education/teacher-salary'],
  ['1111 人力銀行新聞：115 年教師資格考試全國通過率 55.89%', 'https://www.1111.com.tw/news/jobns/167102'],
  ['國小老師的美麗與哀愁（臺北市國小導師寫的一天）', 'https://n.yam.com/Article/20260330594283'],
  ['《導遊人員管理規則》（職前訓練 80 節、執業證、帶團時要做和不能做的事）', 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0110003'],
  ['104「百工的一天」：導遊領隊（工作內容、數人數、突發狀況）', 'https://blog.104.com.tw/beagiver-guide/'],
  ['104 職場力：導遊怎麼處理突發狀況、隨時待命', 'https://blog.104.com.tw/?p=167478'],
  ['1111 人力銀行新聞：日文導遊談接團和收入', 'https://www.1111.com.tw/news/jobns/152819'],
  ['遊戲軟體工程師的工作內容和時間分配（JobsMining）', 'https://www.jobsmining.org/wiki/jobDetail.php?jobNo=83'],
  ['衛福部：用眼 30 分鐘休息 10 分鐘', 'https://www.mohw.gov.tw/fp-16-70420-1.html'],
  ['勞動部：114 年職類別薪資調查報告（護理人員、導遊、資訊專業人員）', 'https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf']
];
