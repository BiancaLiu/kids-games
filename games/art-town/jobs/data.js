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
game: { off: 1, pay: 75442, paySay: '資訊專業人員平均一個月大約 75,442 元（勞動部 2025 年 7 月，所有年資平均）', prep: '資訊科系 4 年，或自學做作品', prepE: '🏫 4 年＋🗂️ 作品', e: '🎮', zh: '遊戲程式設計師', en: 'Game programmer', c: '#9575cd', bg: 'office', when: '早上 10 點上班', what: '寫程式，讓遊戲動起來', whatEn: 'Game programmers write code to make games move.',
  help: '你現在玩的這個遊戲，也是有人一行一行寫出來的。',
  path: [
    { g: 'robot', t: '學會下指令', en: 'Give commands', map: ['a1'], say: 'Use the arrows to take the robot to the flag.', do: '用箭頭排出路線，帶機器人走到旗子', why: '💻 學校的資訊課、Scratch，都可以開始練習。程式就是「一步一步講清楚」。' },
    { g: 'debug', t: '練習找錯', en: 'Find the bug', map: ['a2'], say: 'One step is wrong. Find it and fix it!', do: '有一步寫錯了！先按 ▶️ 看看，再點錯的那一步，換成對的', why: '🐞 程式裡的錯叫做「蟲」（bug）。專家也天天寫錯，厲害的地方是願意一直找。' },
    { g: 'robot', t: '做一個自己的作品', en: 'Make your own project', map: ['a3'], say: 'Take the star first. Then go to the flag.', do: '先拿到星星，再走到旗子', why: '🗂️ 很多人讀資訊工程系。這份工作沒有規定要考證照，公司會看你做過的作品，和你會不會想辦法解決問題。' }],
  day: [
    { g: 'robot', t: '寫新的關卡', en: 'Write a new level', start: '10:00', min: 120, cost: 25, map: ['b1', 'b2'], say: 'Take the star. Then go to the flag.', do: '寫出指令：先拿星星，再走到旗子', tip: '寫程式的人，大約一半的時間在做新東西。' },
    { g: 'debug', t: '抓蟲時間', en: 'Fix the bugs', start: '13:00', min: 120, cost: 30, map: ['b2', 'b3'], say: 'One step is wrong. Find it and fix it!', do: '有一步寫錯了！先按 ▶️ 看看，再點錯的那一步，換成對的', tip: '大約三成的時間在找錯和修改。有時候找了一整天，只是一個小地方寫錯。' },
    { g: 'jump', t: '請小玩家試玩', en: 'Test the game', start: '15:00', min: 120, cost: 20, say: 'Move the slider so the player can jump over the gap.', do: '拉一拉，讓小玩家剛好跳得過去', tip: '遊戲不是自己覺得好玩就好，要看別人玩，再一直改。' },
    { g: 'choice', t: '明天要上線，發現大蟲！', en: 'A big bug!', start: '18:00', min: 20, cost: 10, who: 'game', say: 'The game opens tomorrow, but you found a big bug. What will you do?', do: '遊戲明天就要開放，你卻發現玩家的存檔會不見！你會怎麼做？',
      opts: [['🤫', '不要說，希望沒有人發現', 1, '第二天，好多玩家的存檔不見了，大家好難過。藏起來，問題只會變大。'], ['📣', '馬上告訴大家，一起想辦法', 3, '組長說：「還好你有說！」大家決定晚一天開放。'], ['🛠️', '跟組長說，先把有問題的地方關掉，修好再打開', 3, '好主意！玩家可以先玩，存檔也很安全。']], tip: '說出壞消息需要勇氣。' }],
  off: '19:00', real: '上班時間每家公司不一樣。遊戲要開放以前，有時候會很晚才能回家。',
  feel: [['🧩', '排指令、解謎', 'think'], ['🐞', '一直找錯，直到找到', 'neat'], ['✨', '讓遊戲更好玩', 'idea'], ['🪑', '坐一整天看螢幕', '!sit']],
  without: ['📵', '沒有遊戲，也沒有地圖、訂票和視訊這些 App。寫程式的人在後面默默工作。'],
  thanks: ['謝謝你做出好玩的遊戲！', '你找了那麼久的錯，好有耐心！', '記得讓眼睛休息喔！'],
  home: '跟家人約定：玩 30 分鐘，就讓眼睛休息 10 分鐘。',
  facts: [['🏫 怎麼學', '多半讀資訊工程、資訊管理等科系，也有人自己學、做出作品。常用 C#、C++ 和 Unity、Unreal 這些工具。'], ['📜 證照', '沒有規定一定要有證照，看的是作品和解決問題的能力。通常做 2 到 3 年，才算有基本功力。'], ['💰 薪水', '資訊專業人員平均一個月大約 7 萬 5 千元（勞動部 2025 年 7 月，所有年資平均；不是只有遊戲公司）。'], ['😓 辛苦', '坐很久、眼睛痠，有時怎麼找都找不到錯；趕上線時會加班。'], ['🌟 開心', '看到有人玩自己做的遊戲，玩到笑出來！']] }
};
const JB_ORDER = ['baker', 'nurse', 'fire', 'clean'].concat(Object.keys(JB).filter(k => !JB[k].off && !['baker', 'nurse', 'fire', 'clean'].includes(k))); // off：做到一半，先不給孩子看
const JB_BADGE = { early: ['⏰', '早起'], heat: ['🥵', '大太陽和搬重物'], night: ['🌙', '半夜上班'], danger: ['🚨', '危險、半夜出門'], sit: ['🪑', '坐很久、一直找錯'] };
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
  ['觀光署：115 年導遊人員及領隊人員評量測驗簡章（導遊的種類）', 'https://admin.taiwan.net.tw/fapi/AttFile?type=AttFile&id=39322'],
  ['臺師大師資培育學院：怎麼成為老師（教育學程、資格考、實習、教師證）', 'https://tecs.otecs.ntnu.edu.tw/page.aspx?id=260'],
  ['遊戲軟體工程師的工作內容和時間分配（JobsMining）', 'https://www.jobsmining.org/wiki/jobDetail.php?jobNo=83'],
  ['衛福部：用眼 30 分鐘休息 10 分鐘', 'https://www.mohw.gov.tw/fp-16-70420-1.html'],
  ['勞動部：114 年職類別薪資調查報告（護理人員、資訊專業人員）', 'https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf']
];
