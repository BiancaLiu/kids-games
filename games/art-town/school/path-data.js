/* 【school/path-data.js】升學之路：資料（階段、科目、學群、工作薪水、來源） */
/*EDUPATH*/
/* ===== 學校：升學之路（資料）===== 查證日期 2026-12-19；來源見 EP_SRC */
// 一個單字：[錄音代號, 圖示, 中文, 英文]
const EP_SUBJ = {
  k: [['ep_body', '🤸', '身體動作與健康', 'Body and health'], ['ep_think', '🧠', '認知（想一想）', 'Thinking'], ['ep_lang', '🗣️', '語文', 'Language'], ['ep_social', '🤝', '社會（跟大家相處）', 'Getting along'], ['ep_feel', '😊', '情緒', 'Feelings'], ['ep_beauty', '🎨', '美感', 'Art and beauty']],
  e: [
 ['ep_chinese', '📖', '國語文', 'Chinese'],
 ['ep_english', '🔤', '英語文（3 年級開始）', 'English'],
 ['ep_local', '🗣️', '本土語文（台語、客語、原住民族語…）', 'Local languages'],
 ['ep_math', '➗', '數學', 'Math'],
 ['ep_life', '🌱', '生活課程（1–2 年級）', 'Life studies'],
 ['ep_socst', '🗺️', '社會', 'Social studies'],
 ['ep_science', '🔬', '自然科學', 'Science'],
 ['ep_arts', '🎵', '藝術', 'Arts'],
 ['ep_integ', '🧩', '綜合活動', 'Integrated activities'],
 ['ep_pe', '⚽', '健康與體育', 'Health and PE']
],
  j: [
 ['ep_chinese', '📖', '國語文', 'Chinese'],
 ['ep_english', '🔤', '英語文', 'English'],
 ['ep_math', '➗', '數學', 'Math'],
 ['ep_history', '🏛️', '歷史', 'History'],
 ['ep_geo', '🌏', '地理', 'Geography'],
 ['ep_civics', '⚖️', '公民與社會', 'Civics'],
 ['ep_bio', '🌱', '生物', 'Biology'],
 ['ep_physchem', '⚗️', '理化', 'Physics and chemistry'],
 ['ep_earth', '🌋', '地球科學', 'Earth science'],
 ['ep_arts', '🎵', '藝術（音樂、視覺、表演）', 'Arts'],
 ['ep_integ', '🧩', '綜合活動（家政、童軍、輔導）', 'Integrated activities'],
 ['ep_tech', '💻', '科技（資訊、生活科技）', 'Technology'],
 ['ep_pe', '⚽', '健康與體育', 'Health and PE'],
 ['ep_local', '🗣️', '本土語文', 'Local languages']
],
  gen: [
 ['ep_chinese', '📖', '國文', 'Chinese'],
 ['ep_english', '🔤', '英文', 'English'],
 ['ep_math', '➗', '數學', 'Math'],
 ['ep_history', '🏛️', '歷史', 'History'],
 ['ep_geo', '🌏', '地理', 'Geography'],
 ['ep_civics', '⚖️', '公民與社會', 'Civics'],
 ['ep_physics', '🧲', '物理', 'Physics'],
 ['ep_chem', '🧪', '化學', 'Chemistry'],
 ['ep_bio', '🌱', '生物', 'Biology'],
 ['ep_earth', '🌋', '地球科學', 'Earth science'],
 ['ep_tech', '💻', '科技', 'Technology'],
 ['ep_elect', '🎯', '選修課（自己選）', 'Electives']
],
  voc: [['ep_chinese', '📖', '國文', 'Chinese'], ['ep_english', '🔤', '英文', 'English'], ['ep_math', '➗', '數學', 'Math'], ['ep_major', '🛠️', '專業科目', 'Major subjects'], ['ep_practice', '🧑‍🔧', '實習課（動手做）', 'Hands-on practice'], ['ep_license', '📜', '考技術證照', 'Skill certificate']],
  comp: [['ep_chinese', '📖', '國文', 'Chinese'], ['ep_english', '🔤', '英文', 'English'], ['ep_math', '➗', '數學', 'Math'], ['ep_try', '🔀', '先試試看再選方向', 'Try first, then choose'], ['ep_major', '🛠️', '專業科目', 'Major subjects']],
  jc: [['ep_chinese', '📖', '國文', 'Chinese'], ['ep_english', '🔤', '英文', 'English'], ['ep_major', '🛠️', '專業科目', 'Major subjects'], ['ep_practice', '🧑‍🔧', '實習', 'Hands-on practice'], ['ep_license', '📜', '考證照', 'Skill certificate']],
  uni: [['ep_majorsub', '📚', '主修科系', 'Major'], ['ep_lecture', '🧑‍🏫', '上課聽講', 'Lecture'], ['ep_report', '📝', '寫報告', 'Report'], ['ep_project', '💡', '做專題', 'Project'], ['ep_intern', '🏢', '去公司實習', 'Internship'], ['ep_club', '🎸', '參加社團', 'Club']],
  tech: [['ep_majorsub', '📚', '主修科系', 'Major'], ['ep_practice', '🧑‍🔧', '實作課', 'Hands-on practice'], ['ep_project', '💡', '做專題', 'Project'], ['ep_intern', '🏢', '去公司實習', 'Internship'], ['ep_license', '📜', '考證照', 'Skill certificate']],
  m: [['ep_research', '🔍', '做研究', 'Research'], ['ep_lab', '🧫', '實驗室', 'Laboratory'], ['ep_advisor', '🧑‍🏫', '指導教授', 'Advisor'], ['ep_thesis', '📘', '碩士論文', 'Thesis']],
  d: [['ep_research', '🔍', '做研究', 'Research'], ['ep_discover', '✨', '發現新知識', 'Discovery'], ['ep_paper', '📄', '發表論文', 'Paper'], ['ep_dissert', '📕', '博士論文', 'Dissertation']]
};
// 階段：[代號, 圖示, 中文, 英文, 錄音代號, 年齡, 讀幾年, 顏色]
const EP_STAGES = [
  ['k', '🧸', '幼兒園', 'Kindergarten', 'ep_st_k', '2–6 歲', '1–4 年', '#ffb3c7'],
  ['e', '🎒', '國小', 'Elementary school', 'ep_st_e', '6–12 歲', '6 年', '#ffd23f'],
  ['j', '📐', '國中', 'Junior high school', 'ep_st_j', '12–15 歲', '3 年', '#ffb020'],
  ['h', '🔀', '高中・高職・五專', 'High school', 'ep_st_h', '15–18 歲', '3 年（五專 5 年）', '#7cc95b'],
  ['u', '🏛️', '大學・科技大學', 'University', 'ep_st_u', '約 18–22 歲', '通常 4 年', '#5b8def'],
  ['m', '🔍', '碩士', "Master's degree", 'ep_st_m', '大學畢業以後', '1–4 年', '#8e4ad8'],
  ['d', '🎓', '博士', 'Doctorate (PhD)', 'ep_st_d', '碩士以後（或直接讀）', '2–7 年', '#e5533d']
];
const EP_SHORT = { k: '幼兒園', e: '國小', j: '國中', h: '高中職', u: '大學', m: '碩士', d: '博士' };
// 分岔：[代號, 圖示, 中文, 英文, 錄音代號]
const EP_BR = {
  h: [['gen', '🎓', '普通型高中', 'Senior high school', 'ep_br_gen'], ['voc', '🔧', '技術型高中（高職）', 'Vocational high school', 'ep_br_voc'], ['comp', '🔀', '綜合型高中', 'Comprehensive high school', 'ep_br_comp'], ['jc', '🩺', '五專', 'Five-year junior college', 'ep_br_jc']],
  u: [['uni', '🏛️', '大學', 'University', 'ep_br_uni'], ['tech', '🛠️', '科技大學', 'University of technology', 'ep_br_tech']]
};
// 每個階段（或分岔）：一句話 [en, zh]、要讀的事 info、怎麼升上去 up、學校例子 sch、學位 deg
const EP_INFO = {
  k: { say: ['In kindergarten, you play, sing and learn to get along with friends.', '在幼兒園，一邊玩一邊學，學會跟朋友相處。'],
    info: ['2 歲到 6 歲可以讀，不是一定要讀（不是義務教育）。', '有公立、非營利、準公共和私立幼兒園。5 歲的小朋友，政府會補助學費。'],
    up: ['滿 6 歲就上國小，不用考試。', '按照住的地方（學區）分到附近的國小。'], sch: ['家附近的幼兒園'] },
  e: { say: ['In elementary school, you learn to read, write, count and ask questions.', '在國小，學讀、學寫、學數數，也學會發問。'],
    info: ['國小加國中一共 9 年，是「義務教育」：每個孩子都要讀，不用繳學費。', '1–2 年級上「生活課程」，3 年級開始分成社會、自然、藝術、綜合活動。'],
    up: ['國小畢業，按照學區直接上國中，不用考試。'], sch: ['住家附近的學區國小'] },
  j: { say: ['In junior high school, you learn many subjects and find out what you like.', '在國中，學很多科目，也慢慢發現自己喜歡什麼。'],
    info: ['國中讀 3 年，也是義務教育。', '開始有「科技」課：學電腦和動手做東西。'],
    up: ['國三的 5 月考「國中教育會考」：國文、英語（閱讀＋聽力）、數學、社會、自然，還有寫作測驗。', '成績分三級：精熟（A）、基礎（B）、待加強（C）。', '大部分人用「免試入學」上高中職：看會考、在校表現等，人太多時用「超額比序」排順序。', '也可以考特色招生（科學班、藝術才能班、體育班），或用免試入學讀五專。'],
    sch: ['住家附近的學區國中'] },
  gen: { say: ['In senior high school, you study many subjects and get ready for university.', '在普通高中，學很多科目，準備上大學。'],
    info: ['讀 3 年。2024 年起，本國籍的高中職學生不用繳學費（雜費還要付）。', '高中三年的作品、報告、比賽，可以放進「學習歷程檔案」，像一本自己的履歷。'],
    up: ['高三 1 月考「學測」：國文、英文、數學 A、數學 B、社會、自然，可以自己選要考哪幾科。', '上大學的管道：繁星推薦（看在校成績）、個人申請（學測＋學習歷程檔案＋面試）、分發入學（學測＋7 月的分科測驗）。', '分科測驗有 8 科：數學甲、數學乙、物理、化學、生物、歷史、地理、公民與社會。', '也可以用學測申請科技大學（四技申請）。'],
    sch: ['臺北市立建國高級中學', '各縣市都有很多普通型高中'] },
  voc: { say: ['In a vocational high school, you learn a skill by doing it with your hands.', '在高職，動手做，學一門技術。'],
    info: ['讀 3 年，正式名字是「技術型高中」。分成很多「群」：機械群、電機與電子群、商業與管理群、設計群、餐旅群、農業群、外語群……', '一邊上一般科目，一邊上專業科目和實習課，還可以考技術證照。'],
    up: ['高三 4 月考「統測」。從 2027 年那一次開始可以自己選考，至少要考一科專業科目。', '升科技大學的管道：甄選入學（統測＋備審資料）、登記分發、技優入學（用比賽和證照）。', '也可以畢業後先工作，以後再讀「進修部」或「在職專班」。'],
    sch: ['臺北市立大安高級工業職業學校', '各縣市都有很多高職'] },
  comp: { say: ['In a comprehensive high school, you can try first and then choose your way.', '在綜合高中，可以先試試看，再選自己的方向。'],
    info: ['讀 3 年。高一先上共同的課，再選走學術（像普通高中）還是專業（像高職）。'],
    up: ['想上大學的可以考學測，想上科技大學的可以考統測。'], sch: ['很多學校有「綜合型課程」，例如臺北市立大安高級工業職業學校也有'] },
  jc: { say: ['In a five-year junior college, you study for five years and learn a skill.', '在五專，讀五年，學一門專業。'],
    info: ['國中畢業就可以讀，一共讀 5 年，畢業拿「副學士」學位。', '有護理、商業、設計、語言、工程等科。'],
    up: ['畢業可以先工作，也可以讀「二技」（再讀 2 年），拿學士學位。'], sch: ['國立臺南護理專科學校', '國立臺東專科學校', '馬偕醫護管理專科學校'] },
  uni: { say: ['At university, you choose a major and learn it deeply.', '在大學，選一個主修科系，深入學習。'],
    info: ['大部分讀 4 年，畢業拿「學士」學位。醫學系、牙醫系讀 6 年，中醫學系讀 7 年；有的法律、建築、藥學系讀 5 年。', '台灣有 121 所大學，其中 57 所是科技大學（114 學年度）。', '科系很多，可以分成 18 個「學群」，點下面看看。'],
    up: ['想讀碩士：用「甄試」（看成績、專題、面試）或「考試」入學。', '也可以先工作，以後再讀「碩士在職專班」。'],
    sch: ['國立臺灣大學', '國立清華大學', '國立陽明交通大學', '國立成功大學', '國立政治大學', '國立臺灣師範大學'] },
  tech: { say: ['At a university of technology, you learn by making real things.', '在科技大學，做真的東西來學習。'],
    info: ['四技讀 4 年（高中職畢業），二技讀 2 年（專科畢業），畢業拿「學士」學位。', '很多實作課和實習，學生常常去公司實習、參加技能比賽。'],
    up: ['一樣可以讀碩士、博士。', '也可以先工作，以後再回來讀在職專班。'],
    sch: ['國立臺灣科技大學', '國立臺北科技大學', '國立雲林科技大學', '國立高雄科技大學', '國立臺中科技大學', '長庚科技大學'] },
  m: { say: ["In a master's program, you do research and write a thesis.", '讀碩士，要做研究，寫一本碩士論文。'],
    info: ['讀 1 到 4 年。上課拿學分，跟著「指導教授」做研究。', '要寫碩士論文，通過口試才能畢業。藝術、設計類可以用作品代替論文。'],
    up: ['想讀博士：用「甄試」或「考試」入學。', '大學成績很好、很會做研究的人，也可以不讀碩士，直接讀博士（逕讀博士）。'],
    sch: ['大部分大學和科技大學都有研究所'] },
  d: { say: ['In a doctoral program, you discover something new that nobody knew before.', '讀博士，要發現別人還不知道的新知識。'],
    info: ['讀 2 到 7 年，是最高的學位。', '先通過「資格考」，再寫博士論文，通過口試就是博士了。'],
    up: ['這是最高的一階了！之後可以當大學老師、研究員，或在公司做研發。'], sch: ['很多大學都有博士班'] }
};
// 工作：[錄音代號, 圖示, 中文, 英文, 每月平均（元）, 備註]
// 薪水：勞動部「114年職類別薪資調查」表3，2025 年 7 月經常性薪資，民營全時受僱員工，各種年資一起算
const EP_JOB = {
  chef: ['ep_j_chef', '👨‍🍳', '廚師', 'Chef', 41304], hair: ['ep_j_hair', '💇', '美髮造型師', 'Hairstylist', 33197], car: ['ep_j_car', '🚗', '汽車維修技師', 'Car mechanic', 43046],
  elec: ['ep_j_elec', '🔌', '水電師傅', 'Electrician', 42990], plane: ['ep_j_plane', '✈️', '飛機維修技師', 'Aircraft mechanic', 58320], nurse: ['ep_j_nurse', '🩺', '護理師', 'Nurse', 53166],
  soft: ['ep_j_soft', '👩‍💻', '軟體工程師', 'Software engineer', 75442], ee: ['ep_j_ee', '🔋', '電機電子工程師', 'Electrical engineer', 75649], me: ['ep_j_me', '⚙️', '機械工程師', 'Mechanical engineer', 63098],
  sci: ['ep_j_sci', '🔭', '科學研究人員', 'Scientist', 76607], stat: ['ep_j_stat', '📈', '統計精算人員', 'Statistician', 80937],
  doctor: ['ep_j_doctor', '👩‍⚕️', '醫師', 'Doctor', 180007], pharm: ['ep_j_pharm', '💊', '藥師', 'Pharmacist', 59442], pt: ['ep_j_pt', '🦵', '物理治療師', 'Physical therapist', 46928],
  bio: ['ep_j_bio', '🧬', '生技研究人員', 'Biotech scientist', 62095], vet: ['ep_j_vet', '🐶', '獸醫師', 'Vet', 51392], farm: ['ep_j_farm', '🌾', '農業技術人員', 'Farm expert', 50177],
  env: ['ep_j_env', '🌳', '環境工程師', 'Environmental engineer', 58044], arch: ['ep_j_arch', '🏗️', '建築工程師、建築師', 'Architect', 62288], interior: ['ep_j_interior', '🛋️', '室內設計師', 'Interior designer', 50555],
  graphic: ['ep_j_graphic', '🖌️', '平面設計師', 'Graphic designer', 45413], perform: ['ep_j_perform', '🎭', '表演藝術工作者', 'Performer', 36739],
  social: ['ep_j_social', '💗', '社工師、心理師', 'Social worker', 45737], reporter: ['ep_j_reporter', '🎤', '記者', 'Reporter', 51079], director: ['ep_j_director', '🎬', '導演、製作人', 'Director', 48741],
  transl: ['ep_j_transl', '🌐', '翻譯', 'Translator', 39696], guide: ['ep_j_guide', '🧳', '導遊、領隊', 'Tour guide', 33691], writer: ['ep_j_writer', '✍️', '作家、編輯', 'Writer', 44430],
  preschool: ['ep_j_preschool', '🧸', '幼兒園老師', 'Preschool teacher', 42007, '私立幼兒園'], lawyer: ['ep_j_lawyer', '⚖️', '律師', 'Lawyer', 92923],
  civil: ['ep_j_civil', '🏢', '公務人員（高考剛進去）', 'Civil servant', 55160, '2025 年高考三級初任，本俸加專業加給'],
  market: ['ep_j_market', '📣', '行銷企劃', 'Marketer', 53609], hr: ['ep_j_hr', '🤝', '人資', 'HR specialist', 60074], account: ['ep_j_account', '🧾', '會計、審計人員', 'Accountant', 65569], bank: ['ep_j_bank', '🏦', '銀行櫃台人員', 'Bank teller', 54332],
  coach: ['ep_j_coach', '🏅', '運動教練', 'Sports coach', 46769],
  prof: ['ep_j_prof', '🧑‍🏫', '大學助理教授（公立，剛開始）', 'Professor', 83720, '2025 年公立大專教師待遇表，助理教授第一級（本薪＋學術研究費）']
};
// 18 學群（ColleGo!）：[代號, 圖示, 中文, 英文, 學類例子, 工作]
const EP_GROUPS = [
  ['it', '💻', '資訊', 'Computers', '資訊工程、資訊管理、數據統計', ['soft']],
  ['eng', '⚙️', '工程', 'Engineering', '電機、機械、土木、化工', ['ee', 'me']],
  ['msc', '🧮', '數理化', 'Math and science', '數學、物理、化學', ['sci', 'stat']],
  ['med', '🩺', '醫藥衛生', 'Medicine and health', '醫學、牙醫、護理、藥學', ['doctor', 'nurse', 'pharm', 'pt']],
  ['life', '🧬', '生命科學', 'Life science', '生命科學、生物科技、生態', ['bio']],
  ['bres', '🐄', '生物資源', 'Animals and plants', '獸醫、農藝、園藝、森林', ['vet', 'farm']],
  ['earth', '🌍', '地球環境', 'Earth and environment', '地理、大氣科學、海洋科學、地球科學', ['env', 'sci']],
  ['arch', '🏗️', '建築設計', 'Architecture and design', '建築、都市計畫、工業設計、服裝設計', ['arch', 'interior']],
  ['art', '🎨', '藝術', 'Art', '美術、音樂、表演藝術、舞蹈', ['graphic', 'perform']],
  ['psy', '💗', '社會心理', 'Psychology and society', '心理、社會學、社會工作、輔導諮商', ['social']],
  ['media', '📺', '大眾傳播', 'Media', '新聞、廣電電影、廣告公關', ['reporter', 'director']],
  ['lang', '🗣️', '外語', 'Foreign languages', '英語文、日語文、歐語文', ['transl', 'guide']],
  ['lit', '📚', '文史哲', 'Literature and history', '中國語文、歷史、哲學、台灣語文', ['writer']],
  ['edu', '🍎', '教育', 'Education', '教育、特殊教育、幼兒教育', ['preschool']],
  ['law', '⚖️', '法政', 'Law and politics', '法律、政治、財經法律', ['lawyer', 'civil']],
  ['mgmt', '📊', '管理', 'Management', '企業管理、國際企業、觀光、餐旅管理', ['market', 'hr']],
  ['fin', '💰', '財經', 'Finance', '會計、財務金融、經濟、保險', ['account', 'bank']],
  ['sport', '🏅', '遊憩運動', 'Sports and leisure', '體育、運動保健、休閒管理', ['coach']]
];
// 各階段畢業後的工作例子
const EP_JOBS_AT = { voc: ['chef', 'hair', 'car', 'elec'], comp: ['chef', 'car', 'market'], jc: ['nurse', 'plane', 'hair'], tech: ['plane', 'ee', 'me', 'chef'], m: ['ee', 'soft', 'sci', 'social'], d: ['prof', 'sci', 'bio'] };
// 剛開始工作的薪水（初任人員平均，勞動部 114 年）、所有上班的人一年薪水的中位數（主計總處 114 年）
const EP_START = [['高中、高職', 31000], ['專科（五專、二專）', 34000], ['大學', 36000], ['研究所（碩士、博士）', 53000]];
const EP_MEDIAN = [['國中以下', 45.2], ['高中、高職', 49.5], ['專科和大學', 60.0], ['研究所', 113.0]];
const EP_MINWAGE = 29500;
// 小測驗：[題目, 選項, 答案]
const EP_QUIZ = [
  ['國小要讀幾年？', ['3 年', '6 年', '9 年'], 1],
  ['國中畢業前要考什麼？', ['國中教育會考', '學測', '統測'], 0],
  ['「高職」的正式名字是什麼？', ['技術型高中', '普通型高中', '科技大學'], 0],
  ['普通高中的學生 1 月考的是？', ['會考', '學測', '統測'], 1],
  ['高職的學生升科技大學，要考什麼？', ['統測', '會考', '資格考'], 0],
  ['五專一共讀幾年？', ['2 年', '4 年', '5 年'], 2],
  ['大學畢業拿到什麼學位？', ['學士', '碩士', '博士'], 0],
  ['要寫「博士論文」的是哪一階？', ['國中', '大學', '博士'], 2],
  ['想當醫師，要讀哪個學群？', ['醫藥衛生', '大眾傳播', '財經'], 0],
  ['喜歡寫程式，可以選哪個學群？', ['資訊', '外語', '藝術'], 0],
  ['"University" 是什麼意思？', ['幼兒園', '大學', '國中'], 1],
  ["\"Master's degree\" 是什麼？", ['碩士', '學士', '博士'], 0],
  ['國小加國中一共幾年是義務教育？', ['6 年', '9 年', '12 年'], 1],
  ['高職畢業以後可以做什麼？', ['只能去工作', '只能再讀書', '可以工作，也可以讀科技大學'], 2],
  ['薪水會不會每個人都一樣？', ['都一樣', '不一樣，看工作、經驗和地方'], 1]
];
// 資料來源（給大人看）
const EP_SRC = [
  ['教育部〈我國教育制度簡介〉（114 年教育統計）', 'https://stats.moe.gov.tw/files/ebook/Education_Statistics/114/11.114%E6%95%99%E8%82%B2%E7%B5%B1%E8%A8%88_%E9%99%84%E9%8C%841%20%E6%88%91%E5%9C%8B%E6%95%99%E8%82%B2%E5%88%B6%E5%BA%A6%E7%B0%A1%E4%BB%8B.pdf'],
  ['國家教育研究院〈十二年國教課程綱要總綱〉', 'https://www.naer.edu.tw/upload/1/16/doc/288/(111%E5%AD%B8%E5%B9%B4%E5%BA%A6%E5%AF%A6%E6%96%BD)%E5%8D%81%E4%BA%8C%E5%B9%B4%E5%9C%8B%E6%95%99%E8%AA%B2%E7%A8%8B%E7%B6%B1%E8%A6%81%E7%B8%BD%E7%B6%B1.pdf'],
  ['《國民教育法》', 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070001'],
  ['《幼兒就讀教保服務機構補助辦法》', 'https://edu.law.moe.gov.tw/LawContent.aspx?id=GL000693'],
  ['國中教育會考（心測中心）', 'https://cap.rcpet.edu.tw/score3.html'],
  ['十二年國教：高中職入學管道', 'https://12basic.edu.tw/edu-1.php'],
  ['國教署：高中職免學費問答', 'https://www.k12ea.gov.tw/Tw/Unique/FAQDetail?cate1_id=C0C06A62-A856-48BB-A410-9E9C361BE503&Keywords=&filter=C49CFCC1-11D8-49BD-AFB8-95856E82E58D&page=0'],
  ['十二年國教：大學與四技入學管道', 'https://12basic.edu.tw/edu-2.php'],
  ['十二年國教：學習歷程檔案', 'https://12basic.edu.tw/e-portfolio/index.html'],
  ['大考中心 116 學年度學測、分科測驗簡章', 'https://www.ceec.edu.tw/files/file_pool/1/0q215601929252011195/116%E5%AD%B8%E5%B9%B4%E5%BA%A6%E7%B0%A1%E7%AB%A0.pdf'],
  ['技專校院入學測驗中心：統測', 'https://www.tcte.edu.tw/index.php?mod=TVETest%2Finfo4y'],
  ['技專校院入學測驗中心：統測自主選考', 'https://www.tcte.edu.tw/index.php?mod=TVETest%2FSelfSelectSubject'],
  ['《大學法》（修業年限）', 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0030001'],
  ['教育部 114 學年度大專校院名錄與校數', 'https://stats.moe.gov.tw/files/ebook/higher/114/114higher.pdf'],
  ['臺大教務處：研究所入學管道', 'https://www.aca.ntu.edu.tw/w/aca/LocalAdmission'],
  ['ColleGo! 大學選才與高中育才：18 學群', 'https://collego.edu.tw/Highschool/CollegeList'],
  ['勞動部：2026 年最低工資', 'https://www.mol.gov.tw/1607/1632/1633/87257/'],
  ['勞動部：114 年初任人員薪資統計', 'https://www.mol.gov.tw/1607/1632/1633/90149/'],
  ['勞動部：114 年職類別薪資調查報告', 'https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf'],
  ['主計總處：114 年受僱員工全年總薪資中位數', 'https://ws.dgbas.gov.tw/001/Upload/463/relfile/10980/236912/114%E5%B9%B4%E5%8F%97%E5%83%B1%E5%93%A1%E5%B7%A5%E8%96%AA%E8%B3%87%E4%B8%AD%E4%BD%8D%E6%95%B8%E7%B5%B1%E8%A8%88%E7%B5%90%E6%9E%9C%E6%96%B0%E8%81%9E%E7%A8%BF.pdf'],
  ['公立大專教師待遇表（2025 年起）', 'https://personnel.ntou.edu.tw/var/file/7/1007/img/1310/607480463.pdf'],
  ['中央社（聯合新聞網）：公務人員初任薪水', 'https://udn.com/news/story/6656/9602777']
];
