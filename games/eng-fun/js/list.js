/* 【list.js】食衣住行育樂 6 區、24 個單元。寫好內容的單元用 EF.U({id…}) 補進來 */
EF.AREA = { eat: ['食', '好吃的店', 'Food'], wear: ['衣', '衣服店', 'Clothes'], home: ['住', '我的家', 'Home'], go: ['行', '車站', 'Getting around'], learn: ['育', '學校', 'School'], play: ['樂', '公園', 'Fun'] };
EF.LIST = [
  ['order', 'eat', '去餐廳點餐', 'At the restaurant', '點喝的、點吃的，少了叉子也會說'], ['breakfast', 'eat', '買早餐', 'Breakfast time', '說要幾個、要不要加起司'], ['market', 'eat', '逛超市', 'At the supermarket', '問東西在哪裡、多少錢'], ['dinner', 'eat', '在家吃晚餐', 'Dinner at home', '請人遞東西、說吃飽了'],
  ['weather', 'wear', '今天穿什麼', 'What to wear', '看天氣選衣服'], ['shopping', 'wear', '買衣服', 'Buying clothes', '選尺寸、試穿、問價錢'], ['lost', 'wear', '我的襪子呢', 'Where is my sock?', '找東西、說在哪裡'], ['laundry', 'wear', '洗衣服', 'Laundry day', '分顏色、晾衣服、摺衣服'],
  ['myhome', 'home', '帶朋友看我家', 'Welcome to my home', '介紹每一個房間'], ['chores', 'home', '一起做家事', 'Helping at home', '說我可以幫忙做什麼'], ['phone', 'home', '接電話', 'On the phone', '打給朋友、請人等一下'], ['bedtime', 'home', '睡覺前', 'Bedtime', '洗澡、刷牙、說晚安'],
  ['way', 'go', '問路', 'Asking the way', '左轉、右轉、直走'], ['metro', 'go', '搭捷運', 'Taking the metro', '買票、問要在哪一站下車'], ['airport', 'go', '在機場', 'At the airport', '報到、找登機門'], ['taxi', 'go', '搭計程車', 'Taking a taxi', '說要去哪裡、請停這裡'],
  ['newfriend', 'learn', '認識新同學', 'Making a new friend', '自我介紹、問喜歡什麼'], ['class', 'learn', '上課的時候', 'In class', '聽不懂時怎麼問'], ['library', 'learn', '圖書館', 'At the library', '借書、還書、找書'], ['doctor', 'learn', '看醫生', 'Seeing a doctor', '說哪裡不舒服'],
  ['park', 'play', '約朋友去公園', "Let's play!", '約時間、輪流玩'], ['party', 'play', '生日派對', 'Birthday party', '送禮物、說祝福的話'], ['sports', 'play', '一起運動', 'Sports time', '加油、傳球、說沒關係'], ['camp', 'play', '去露營', 'Camping', '搭帳篷、看星星']
].map(([id, a, n, en, d]) => ({ id, a, n, en, d }));
