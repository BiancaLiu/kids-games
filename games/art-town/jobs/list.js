/* 【jobs/list.js】工作好好玩：產業 → 職缺 → 種類 的清單（還沒做好的職業，在這裡加名字就會出現「之後開放」） */
/* 產業：[代號, 圖, 中文, 英文, 顏色, 職缺]
   職缺：[代號, 圖, 中文, 英文, 一句話在做什麼, { play: 做好的職業（JB 的代號）, ep: 升學之路的工作代號（拿平均薪水）, go: 'tech' 去科技園區看, kinds: 種類 [圖, 中文, 英文, 差別, 升學之路代號, 做好的職業] }] */
const JB_IND = [
  ['food', '🍽️', '餐飲', 'Food', '#ffb74d', [
    ['chef', '👨‍🍳', '廚師', 'Chef', '煮出好吃又安全的飯菜', { ep: 'chef', kinds: [['🥢', '中式料理', 'Chinese food chef', '炒菜、煮湯、做點心'], ['🍝', '西式料理', 'Western food chef', '牛排、義大利麵、醬汁'], ['🍣', '日式料理', 'Japanese food chef', '壽司、生魚片、烤物'], ['🍰', '甜點師傅', 'Pastry chef', '蛋糕、餅乾和甜點']] }],
    ['baker', '🥖', '麵包師', 'Baker', '把麵粉變成香香的麵包', { play: 'baker' }],
    ['drink', '🧋', '飲料店員', 'Drink shop worker', '記住每個人的甜度和冰塊', {}],
    ['server', '🍽️', '服務生', 'Server', '帶位、點餐、送餐，讓客人吃得開心', {}]]],
  ['med', '🏥', '醫療', 'Health care', '#4db6ac', [
    ['doctor', '👩‍⚕️', '醫師', 'Doctor', '找出生病的原因，想辦法治好', { ep: 'doctor', kinds: [['🧒', '小兒科', 'Children\'s doctor', '看小朋友的病'], ['🔪', '外科', 'Surgeon', '幫病人開刀'], ['👁️', '眼科', 'Eye doctor', '照顧眼睛'], ['🚑', '急診', 'ER doctor', '處理最緊急的病人']] }],
    ['nurse', '🩺', '護理師', 'Nurse', '日日夜夜照顧生病的人', { play: 'nurse', ep: 'nurse' }],
    ['dentist', '🦷', '牙醫師', 'Dentist', '檢查牙齒、補蛀牙', {}],
    ['vet', '🐶', '獸醫師', 'Vet', '照顧生病的動物', { ep: 'vet' }]]],
  ['edu', '🏫', '教育', 'Education', '#ffd54f', [
    ['teacher', '👩‍🏫', '老師', 'Teacher', '教大家新的知識，也陪大家長大', { kinds: [['🧸', '幼兒園老師', 'Preschool teacher', '陪小小孩玩和學，要有幼兒園教師證', 'preschool'], ['🎒', '國小老師', 'Elementary school teacher', '常常一個人教一班好幾科，要有國小教師證', '', 'teacher'], ['📐', '國中、高中老師', 'High school teacher', '專門教一科，像數學或歷史，要有那一科的教師證'], ['🤟', '特教老師', 'Special education teacher', '幫助需要不同學習方法的孩子'], ['🎓', '大學教授', 'Professor', '教大學生，也做研究，多半要讀到博士', 'prof'], ['🏅', '教練、才藝老師', 'Coach', '教運動、音樂、畫畫，要自己先很厲害', 'coach']] }],
    ['librarian', '📚', '圖書館員', 'Librarian', '整理書，也幫你找到想看的書', {}]]],
  ['safe', '🚨', '公共安全', 'Public safety', '#ef5350', [
    ['fire', '🚒', '消防員', 'Firefighter', '滅火、救人，也開救護車', { play: 'fire' }],
    ['police', '👮', '警察', 'Police officer', '保護大家的安全', {}],
    ['emt', '🚑', '救護員', 'Paramedic', '在救護車上照顧受傷的人', {}]]],
  ['move', '🚌', '交通物流', 'Transport', '#42a5f5', [
    ['bus', '🚌', '公車司機', 'Bus driver', '安全準時載大家到目的地', {}], ['train', '🚆', '火車駕駛', 'Train driver', '開火車，每一站都要準時', {}], ['pilot', '✈️', '機師', 'Pilot', '開飛機帶大家去遠方', {}], ['rider', '🛵', '外送員', 'Delivery rider', '把餐點和包裹送到家', {}]]],
  ['farm', '🌾', '農林漁牧', 'Farming', '#9ccc65', [
    ['farmer', '🧑‍🌾', '農夫', 'Farmer', '種出我們每天吃的米和菜', { ep: 'farm' }], ['fisher', '🎣', '漁夫', 'Fisher', '出海捕魚，要看天氣和海浪', {}], ['dairy', '🐄', '酪農', 'Dairy farmer', '照顧乳牛，每天擠牛奶', {}]]],
  ['build', '🏗️', '營建', 'Building', '#ff8a65', [
    ['architect', '📐', '建築師', 'Architect', '設計安全又好看的房子', { ep: 'arch' }], ['carpenter', '🪚', '木工', 'Carpenter', '用木頭做櫃子和門窗', {}], ['plumber', '🔧', '水電師傅', 'Electrician and plumber', '讓家裡有水、有電', { ep: 'elec' }], ['painter', '🎨', '油漆師傅', 'House painter', '把牆壁漆得又平又漂亮', {}]]],
  ['tech', '💻', '科技', 'Technology', '#9575cd', [
    ['eng', '👩‍💻', '工程師', 'Engineer', '用科學和數學解決問題', { go: 'tech', kinds: [['💻', '軟體工程師', 'Software engineer', '寫程式，做 App 和網站', 'soft'], ['🎮', '遊戲程式設計師', 'Game programmer', '寫程式，讓遊戲動起來', '', 'game'], ['🧠', 'AI 工程師', 'AI engineer', '教電腦看圖、聽話、想事情'], ['🔲', '晶片設計工程師', 'Chip designer', '畫出晶片裡小小的電路'], ['🏭', '製程工程師', 'Process engineer', '讓工廠把晶片做得又快又好', 'ee'], ['⚙️', '機械工程師', 'Mechanical engineer', '設計會動的機器', 'me'], ['🌉', '土木工程師', 'Civil engineer', '蓋橋、蓋路、蓋隧道']] }],
    ['robot', '🤖', '機器人工程師', 'Robot engineer', '做出會動、會幫忙的機器人', {}]]],
  ['make', '🏭', '製造', 'Manufacturing', '#90a4ae', [
    ['worker', '🧤', '作業員', 'Factory worker', '在產線上把東西組起來', {}], ['qc', '🔍', '品管員', 'Quality checker', '檢查每一個產品有沒有做好', {}], ['fixer', '🛠️', '機械維修員', 'Machine mechanic', '機器壞了，找出原因修好', {}]]],
  ['shop', '🛍️', '零售服務', 'Shops and services', '#f06292', [
    ['clean', '🚛', '清潔隊員', 'Sanitation worker', '讓馬路乾淨，把垃圾載走', { play: 'clean' }], ['clerk', '🏪', '店員', 'Shop clerk', '結帳、補貨、幫客人找東西', {}], ['hair', '💇', '美髮師', 'Hairdresser', '剪出適合每個人的髮型', { ep: 'hair' }], ['mail', '📮', '郵差', 'Mail carrier', '把信和包裹送到每一家', {}]]],
  ['art', '🎨', '藝術媒體', 'Art and media', '#ba68c8', [
    ['illus', '🖌️', '插畫家', 'Illustrator', '用圖畫說故事', { ep: 'graphic' }], ['music', '🎻', '音樂家', 'Musician', '每天練習，演奏給大家聽', {}], ['news', '🎤', '記者', 'Reporter', '到現場找出真相，告訴大家', { ep: 'reporter' }], ['anim', '🎞️', '動畫師', 'Animator', '一張一張畫，讓圖動起來', {}]]],
  ['trip', '🧳', '旅遊', 'Travel', '#26c6da', [
    ['guide', '🚩', '導遊', 'Tour guide', '帶大家認識一個地方', { ep: 'guide', kinds: [['🏯', '華語導遊', 'Chinese-speaking guide', '用中文帶來台灣玩的人，要通過導遊測驗'], ['🗽', '外語導遊', 'Foreign-language guide', '用英語、日語、韓語等帶外國人玩台灣，還要考口試', '', 'guide'], ['🛫', '領隊', 'Tour leader', '帶台灣的團出國玩，要通過領隊測驗'], ['🦋', '解說員', 'Museum and nature guide', '在博物館或森林裡，介紹作品和動植物']] }],
    ['hotel', '🛎️', '飯店櫃台', 'Hotel receptionist', '幫旅客辦入住、解決問題', {}], ['cabin', '🛩️', '空服員', 'Flight attendant', '在飛機上照顧大家的安全', {}]]],
  ['sci', '🔬', '科學環境', 'Science and nature', '#66bb6a', [
    ['scientist', '🧪', '科學家', 'Scientist', '做實驗，找出世界的祕密', { ep: 'sci' }], ['weather', '🌦️', '氣象預報員', 'Weather forecaster', '看雲和雷達，告訴大家明天的天氣', {}], ['animal', '🐼', '動物保育員', 'Animal keeper', '照顧動物，保護牠們的家', {}]]],
  ['money', '🏦', '商業金融', 'Business', '#ffca28', [
    ['bank', '🏦', '銀行行員', 'Bank teller', '幫大家存錢、領錢，一塊錢都不能錯', { ep: 'bank' }], ['account', '🧾', '會計師', 'Accountant', '把公司的帳算得清清楚楚', { ep: 'account' }], ['boss', '🏪', '小老闆', 'Shop owner', '自己開店，賺錢賠錢都自己負責', { go: 'biz' }]]]
];
