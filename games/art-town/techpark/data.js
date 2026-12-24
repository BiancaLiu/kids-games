/* 【techpark/data.js】科技園區：公司、職缺、工作流程、名詞（文字資料） */
/* ===== 科技園區：AI 伺服器的上中下游 ===== */
TOWN.push('tech'); PLACES.tech = ['🏭', '科技園區', 'Tech park', '#26a69a'];
TOWN.push('cars'); // 汽車行：一定在科技園區後面
// 做一台 AI 伺服器的路：[圖示, 英文, 中文, 哪家公司]
const TC_PATH = [
 ['🏖️', 'Sand', '沙子', 'silicon'],
 ['💿', 'Silicon wafer', '矽晶圓', 'silicon'],
 ['🧠', 'Chip design', '晶片設計', 'chipdesign'],
 ['🔬', 'Make the chips', '製造晶片', 'foundry'],
 ['📦', 'Packaging', '封裝', 'packaging'],
 ['🖥️', 'Build the server', '組裝伺服器', 'odm'],
 ['🏢', 'Data center', '資料中心', 'datacenter'],
 ['🤖', 'AI apps', 'AI 應用', 'aiapp']
];
const TC_TIER = [['up', '⬆️', 'Upstream', '上游', 'Materials, machines and chips', '材料、機器和晶片', '#7e57c2'], ['mid', '↔️', 'Midstream', '中游', 'Packaging and server parts', '封裝和伺服器零件', '#26a69a'], ['down', '⬇️', 'Downstream', '下游', 'Servers, data centers and AI services', '伺服器、資料中心和 AI 服務', '#ef6c00']];
// 公司：[代號, 圖示, 英文, 中文, 上中下游, 做什麼(英), 做什麼(中), 真實例子, 工作流程 [[圖, 英, 中]], 職缺 [[圖, 職稱英, 職稱中, 工作內容英, 工作內容中]]]
const TC = [
  ['silicon', '💿', 'Wafer maker', '矽晶圓廠', 'up', 'Turns sand into thin, shiny silicon wafers.', '把沙子變成又薄又亮的矽晶圓。', 'GlobalWafers 環球晶、Shin-Etsu 信越', [['🏖️', 'Clean the sand and melt the silicon.', '把沙子變乾淨，把矽熔化。'], ['🕯️', 'Grow a big silicon crystal, like a long candle.', '長出一根大大的矽晶棒，像一根長蠟燭。'], ['🔪', 'Slice it into thin wafers.', '把它切成薄薄的晶圓片。'], ['✨', 'Polish the wafers until they shine like a mirror.', '把晶圓磨到像鏡子一樣亮。']],
    [['👩‍🔬', 'Process engineer', '製程工程師', 'Makes sure the machines grow perfect crystals.', '讓機器長出完美的晶棒。'], ['🔍', 'Quality inspector', '品管檢驗員', 'Checks every wafer for tiny scratches.', '檢查每一片晶圓有沒有小刮痕。'], ['🧑‍🏭', 'Technician', '技術員', 'Runs and looks after the machines.', '操作和照顧機器。']]],
  ['chipdesign', '🧠', 'AI chip designer', 'IC 設計公司', 'up', 'Draws the plan for the AI chip, the brain of the server.', '畫出 AI 晶片的設計圖，晶片就是伺服器的大腦。', 'NVIDIA 輝達、AMD 超微、MediaTek 聯發科', [['💡', 'Decide what the new chip should do.', '決定新晶片要做什麼。'], ['🖥️', 'Design billions of tiny switches on a computer.', '在電腦上設計好幾十億個小開關。'], ['🧪', 'Test the design in a computer before making it.', '做出來之前，先在電腦裡測試設計。'], ['📤', 'Send the plan to the chip factory.', '把設計圖送到晶圓代工廠。']],
    [
 ['👨‍💻', 'Chip design engineer', '晶片設計工程師', 'Designs the parts inside the chip.', '設計晶片裡面的各個部分。'],
 ['✅', 'Verification engineer', '驗證工程師', 'Looks for mistakes in the design.', '找出設計裡的錯誤。'],
 ['⌨️', 'Software engineer', '軟體工程師', 'Writes programs so people can use the chip.', '寫程式，讓大家可以使用這顆晶片。'],
 ['📋', 'Product manager', '產品經理', 'Talks to customers and plans the next chip.', '跟客戶討論，規劃下一顆晶片。']
]],
  ['equipment', '⚙️', 'Chip machine maker', '半導體設備廠', 'up', 'Builds the giant machines that make chips.', '製造用來做晶片的超大機器。', 'ASML 艾司摩爾、Applied Materials 應用材料', [['📐', 'Design a machine that can draw super tiny lines.', '設計可以畫出超級細線條的機器。'], ['🔧', 'Build it with thousands of parts.', '用好幾千個零件把它組起來。'], ['🚚', 'Ship it to the chip factory.', '把機器運到晶片工廠。'], ['🛠️', 'Set it up and fix it when needed.', '把機器裝好，需要的時候修理它。']],
    [['🔩', 'Mechanical engineer', '機械工程師', 'Designs the moving parts of the machine.', '設計機器裡會動的零件。'], ['🔭', 'Optical engineer', '光學工程師', 'Works with light and lenses.', '研究光和鏡片。'], ['🧰', 'Field service engineer', '設備服務工程師', 'Goes to factories to fix machines.', '到工廠去修機器。']]],
  ['foundry', '🏭', 'Chip factory', '晶圓代工廠', 'up', 'Makes the chips on silicon wafers.', '在矽晶圓上把晶片做出來。', 'TSMC 台積電', [
 ['💿', 'Get clean wafers and the chip plan.', '拿到乾淨的晶圓和晶片設計圖。'],
 ['🔦', 'Use light to print tiny patterns on the wafer.', '用光在晶圓上印出超小的圖案。'],
 ['🔁', 'Add and cut layers, again and again, hundreds of times.', '一層一層加上去、刻出來，重複好幾百次。'],
 ['🔬', 'Test the chips and send the good ones on.', '測試晶片，把好的晶片送到下一站。']
],
    [
 ['👩‍🔬', 'Process engineer', '製程工程師', 'Improves each step of making chips.', '讓做晶片的每一步更好。'],
 ['⚙️', 'Equipment engineer', '設備工程師', 'Keeps the big machines working.', '讓大機器一直正常運作。'],
 ['📈', 'Yield engineer', '良率工程師', 'Finds out why some chips are bad and fixes it.', '找出為什麼有些晶片壞掉，想辦法改善。'],
 ['🧑‍🏭', 'Technician', '技術員', 'Works in the clean room in a bunny suit.', '穿著無塵衣在無塵室裡工作。']
]],
  ['memory', '💾', 'Memory maker', '記憶體廠', 'up', 'Makes fast memory chips (HBM) that feed data to the AI chip.', '做超快的記憶體晶片（HBM），把資料送給 AI 晶片。', 'SK hynix SK 海力士、Samsung 三星、Micron 美光', [['🧱', 'Make memory chips on wafers.', '在晶圓上做出記憶體晶片。'], ['🥞', 'Stack many memory chips like pancakes.', '把很多片記憶體晶片疊起來，像鬆餅一樣。'], ['⚡', 'Test that they are fast and correct.', '測試它們夠不夠快、對不對。']],
    [['👨‍💻', 'Memory design engineer', '記憶體設計工程師', 'Designs how memory stores data.', '設計記憶體怎麼儲存資料。'], ['🧪', 'Test engineer', '測試工程師', 'Makes test programs for the chips.', '寫測試晶片用的程式。'], ['👩‍🔬', 'Process engineer', '製程工程師', 'Improves how chips are stacked.', '改善晶片疊起來的方法。']]],
  ['substrate', '🟩', 'Circuit board maker', '載板和電路板廠', 'up', 'Makes the boards that connect all the chips.', '做出把所有晶片連在一起的板子。', 'Unimicron 欣興、Gold Circuit 金像電', [['✏️', 'Draw the paths for electricity.', '畫出電走的路。'], ['🟩', 'Make thin layers and stick them together.', '做出一層一層薄板，把它們黏起來。'], ['🕳️', 'Drill tiny holes and fill them with copper.', '鑽出小小的洞，再填進銅。'], ['🔍', 'Test every path.', '測試每一條電路。']],
    [['📐', 'Layout engineer', '電路佈局工程師', 'Plans where every path goes.', '規劃每一條線路要走哪裡。'], ['👩‍🔬', 'Process engineer', '製程工程師', 'Makes the layers better.', '把每一層做得更好。'], ['🔍', 'Quality engineer', '品保工程師', 'Makes sure every board works.', '確定每一片板子都能用。']]],
  ['packaging', '📦', 'Packaging and testing', '封裝測試廠', 'mid', 'Puts the AI chip and memory together in one package.', '把 AI 晶片和記憶體放在一起，包成一顆。', 'TSMC CoWoS、ASE 日月光', [
 ['✂️', 'Cut the wafer into single chips.', '把晶圓切成一顆一顆的晶片。'],
 ['🧩', 'Put the AI chip and memory side by side.', '把 AI 晶片和記憶體並排放好。'],
 ['🔗', 'Join them with tiny bumps on a base full of tiny wires.', '用超小的凸塊把它們接到佈滿細線路的中介層上。'],
 ['🧪', 'Test the package and send it to the server maker.', '測試好，再送去給伺服器廠。']
],
    [['📦', 'Packaging engineer', '封裝工程師', 'Finds new ways to put chips together.', '研究把晶片組在一起的新方法。'], ['🧪', 'Test engineer', '測試工程師', 'Checks every chip before it leaves.', '晶片出廠前一顆一顆檢查。'], ['🧑‍🏭', 'Line operator', '產線作業員', 'Runs the machines on the production line.', '操作產線上的機器。']]],
  ['power', '🔌', 'Power supply maker', '電源供應器廠', 'mid', 'Makes power boxes that give the server safe electricity.', '做電源供應器，給伺服器安全的電。', 'Delta 台達電、Lite-On 光寶', [['📏', 'Measure how much power the AI server needs.', '算出 AI 伺服器需要多少電。'], ['🔌', 'Design a power box that wastes little energy.', '設計不浪費電的電源供應器。'], ['🛡️', 'Test that it is safe and stays cool.', '測試它安不安全、會不會太熱。']],
    [['⚡', 'Power engineer', '電源工程師', 'Designs circuits that change electricity.', '設計轉換電力的電路。'], ['🛡️', 'Safety test engineer', '安規工程師', 'Tests that the product is safe.', '測試產品安不安全。']]],
  ['cooling', '❄️', 'Cooling maker', '散熱廠', 'mid', 'Keeps the hot AI chips cool with fans and water.', '用風扇和水，讓很燙的 AI 晶片保持涼涼的。', 'AVC 奇鋐、Auras 雙鴻', [['🌡️', 'Find out how hot the chips get.', '量出晶片會變得多燙。'], ['💧', 'Design cold plates and water pipes.', '設計冷卻板和水管。'], ['🌀', 'Add pumps and fans, then test.', '加上幫浦和風扇，再測試。']],
    [['🌡️', 'Thermal engineer', '熱流工程師', 'Studies how heat moves.', '研究熱是怎麼跑的。'], ['📐', 'Mechanical designer', '機構設計師', 'Designs the shapes of the cooling parts.', '設計散熱零件的形狀。']]],
  ['network', '🔗', 'Network maker', '網通廠', 'mid', 'Makes switches and cables that let servers talk fast.', '做交換器和線，讓伺服器之間快速溝通。', 'Accton 智邦、Arista', [['🧭', 'Plan how data travels between servers.', '規劃資料在伺服器之間怎麼走。'], ['🔗', 'Build switches with very fast ports.', '做出有超快接口的交換器。'], ['💻', 'Write the software that controls them.', '寫控制它們的軟體。']],
    [['🌐', 'Network engineer', '網路工程師', 'Designs how computers connect.', '設計電腦怎麼連在一起。'], ['💾', 'Firmware engineer', '韌體工程師', 'Writes small programs inside the machine.', '寫在機器裡面的小程式。']]],
  ['chassis', '🗄️', 'Server case maker', '機殼滑軌廠', 'mid', 'Makes the metal cases and rails that hold servers.', '做放伺服器的金屬機殼和滑軌。', 'Chenbro 勤誠、King Slide 川湖', [['📐', 'Design a strong, light case.', '設計又堅固又輕的機殼。'], ['🏭', 'Cut and bend the metal.', '切割和彎折金屬。'], ['🛤️', 'Add rails so the server slides in and out.', '裝上滑軌，讓伺服器可以拉進拉出。']],
    [['📐', 'Mechanical engineer', '機構工程師', 'Designs the case.', '設計機殼。'], ['🧩', 'Mold engineer', '模具工程師', 'Makes the molds that shape the metal.', '做讓金屬變成形狀的模具。']]],
  ['odm', '🖥️', 'Server maker', '伺服器組裝廠', 'down', 'Puts all the parts together into an AI server.', '把所有零件組成一台 AI 伺服器。', 'Foxconn 鴻海、Quanta 廣達、Wistron 緯創、Wiwynn 緯穎', [
 ['📋', 'Plan the server with the customer.', '跟客戶一起規劃伺服器。'],
 ['📦', 'Buy chips, boards, power, cooling and cases.', '買晶片、板子、電源、散熱和機殼。'],
 ['🔧', 'Put everything together on the line.', '在產線上把全部組起來。'],
 ['🧪', 'Turn it on and test it for many hours.', '開機測試很多個小時。'],
 ['🚚', 'Ship the racks to the data center.', '把一整櫃伺服器運到資料中心。']
],
    [
 ['🔌', 'Hardware engineer', '硬體工程師', 'Designs the server board.', '設計伺服器的主機板。'],
 ['🔧', 'Assembly technician', '組裝技術員', 'Puts the parts together.', '把零件組起來。'],
 ['🧪', 'Test engineer', '測試工程師', 'Checks that every server works.', '檢查每一台伺服器都能用。'],
 ['📦', 'Buyer', '採購專員', 'Buys the parts at a good price.', '用好的價錢買零件。'],
 ['🗺️', 'Layout engineer', 'Layout 工程師', 'Places the chips and draws the copper roads on the board.', '決定晶片擺在哪裡，畫出電路板上的銅線。'],
 ['🧾', 'Component engineer', '零件工程師', 'Picks good parts and finds backup choices.', '挑選好的零件，也找好備用的選擇。'],
 ['🌡️', 'Thermal engineer', '散熱工程師', 'Makes sure the hot chips stay cool.', '讓很燙的晶片保持涼涼的。'],
 ['🏭', 'Process engineer', '製程工程師', 'Sets up the factory line so it is fast and makes few mistakes.', '把產線調整得又快、又少出錯。'],
 ['✅', 'Quality engineer', '品保工程師', 'Checks that every server is safe and well made.', '檢查每台伺服器都安全、做得好。'],
 ['📋', 'Product manager', '產品經理', 'Talks with customers and plans the new server.', '跟客戶溝通，規劃新的伺服器。'],
 ['💻', 'Firmware engineer', '韌體工程師', 'Writes start-up and manager programs, like BIOS and BMC.', '寫開機和管理用的程式，像 BIOS 和 BMC。'],
 ['🧑‍🔧', 'Field service engineer', '現場服務工程師', 'Goes to data centers to install and fix servers.', '到資料中心安裝和維修伺服器。']
]],
  ['datacenter', '🏢', 'Data center', '資料中心', 'down', 'A big building full of servers that run all day and night.', '一棟擺滿伺服器的大樓，白天晚上都在工作。', 'Equinix 等資料中心公司', [['🏗️', 'Build a building with lots of power and cooling.', '蓋一棟有很多電和冷卻設備的大樓。'], ['🗄️', 'Put the server racks in rows.', '把伺服器機櫃一排一排放好。'], ['🔗', 'Connect them to power and the internet.', '接上電和網路。'], ['👀', 'Watch them all day and fix problems.', '一整天看著它們，有問題就修。']],
    [['🧑‍🔧', 'Data center technician', '機房技術員', 'Checks and changes server parts.', '檢查和更換伺服器零件。'], ['⚡', 'Electrical engineer', '電機工程師', 'Keeps the power on.', '讓電一直不斷。'], ['🛡️', 'Security guard', '保全人員', 'Keeps the building safe.', '保護大樓的安全。']]],
  ['cloud', '☁️', 'Cloud company', '雲端服務公司', 'down', 'Rents computer power to people and companies over the internet.', '透過網路，把電腦的運算能力租給大家使用。', 'Google、Microsoft 微軟、Amazon AWS', [['🛒', 'Buy many AI servers.', '買很多台 AI 伺服器。'], ['🧩', 'Connect them into one giant computer.', '把它們連成一台超大電腦。'], ['🌍', 'Let people use it from anywhere.', '讓大家在任何地方都能使用。']],
    [['☁️', 'Cloud engineer', '雲端工程師', 'Builds the systems that run on servers.', '建立在伺服器上運作的系統。'], ['🚨', 'Site reliability engineer', '維運工程師', 'Makes sure the service never stops.', '確保服務不會中斷。'], ['🤝', 'Salesperson', '業務', 'Helps companies choose what to rent.', '幫公司選擇要租哪些服務。']]],
  ['aiapp', '🤖', 'AI app company', 'AI 應用公司', 'down', 'Makes AI apps that can chat, draw, translate and help people.', '做出會聊天、畫圖、翻譯、幫助人的 AI 應用程式。', '很多新創公司和大公司', [['📚', 'Collect lots of good examples to learn from.', '收集很多好的例子讓 AI 學習。'], ['🧠', 'Train the AI on many servers.', '用很多伺服器訓練 AI。'], ['🧪', 'Test that it is helpful and safe.', '測試它是不是有幫助、安不安全。'], ['📱', 'Put it in an app for people to use.', '把它放進 App 給大家使用。']],
    [
 ['🔬', 'AI researcher', 'AI 研究員', 'Finds new ways for AI to learn.', '研究讓 AI 學習的新方法。'],
 ['📱', 'App developer', '應用程式工程師', 'Builds the app people use.', '做出大家使用的 App。'],
 ['🎨', 'Designer', '設計師', 'Makes the app easy and fun to use.', '讓 App 好用又好玩。'],
 ['🛡️', 'Safety tester', 'AI 安全測試員', 'Checks that the AI is safe and kind.', '檢查 AI 是不是安全又友善。']
]]];
const TC_ALL = [
 ['💼', 'Salesperson', '業務', 'Finds customers and sells products.', '找客戶、賣產品。'],
 ['🧮', 'Accountant', '會計', 'Keeps track of the money.', '管理公司的錢。'],
 ['🤝', 'Human resources', '人資', 'Finds and helps the people who work there.', '找人才，照顧公司的員工。'],
 ['🛒', 'Purchasing agent', '採購', 'Buys what the company needs.', '買公司需要的東西。']
];
/* ===== 科技園區：更詳細的工作流程 =====
 每家公司：in 進來的東西 [圖, 英, 中, 從哪家]、out 送出去的東西 [圖, 英, 中, 送到哪家]、time 要多久 [英, 中]、
 steps [[圖, 一句英文, 一句中文, 詳細英文, 詳細中文, 負責的職缺編號(-1 = 大家), 用到的工具中文]]、fact 小知識 [英, 中] */
const TCX = {
  silicon: {
 "in": [["🏖️", "Quartz sand", "石英砂", ""]],
 "out": [["💿", "Shiny 12-inch wafers", "亮晶晶的 12 吋晶圓", "foundry"], ["💿", "Wafers for memory", "做記憶體的晶圓", "memory"]],
 "time": ["About 2 to 3 months from sand to wafer", "從沙子到晶圓大約 2 到 3 個月"],
 "steps": [
  ["🏖️", "Turn sand into rough silicon.", "把沙子變成粗矽。", "Quartz sand and carbon are heated in a giant arc furnace at about 2,000 degrees. Out comes silicon that is about 99 percent pure.", "石英砂和碳放進超大的電弧爐，加熱到大約 2000 度，變成純度大約 99% 的粗矽。", 0, "電弧爐", "sand>arcfurnace>mgsi"],
  [
   "🧪",
   "Clean it into super pure silicon.",
   "把它純化成超純的矽。",
   "The silicon is turned into a gas, cleaned again and again, then grown back onto hot rods. It becomes 99.999999999 percent pure. Special polysilicon factories usually do this for wafer makers.",
   "把矽變成氣體，一次又一次洗乾淨，再讓它長回熱熱的矽棒上，純到 99.999999999%，小數點後面有九個 9。這一步通常由專門的多晶矽廠來做，再賣給晶圓廠。",
   0,
   "純化反應爐（西門子法）",
   "mgsi>siemens>polysi"
  ],
  ["🔥", "Melt the silicon at 1,400 degrees.", "用 1400 度把矽熔化。", "The pure silicon goes into a quartz pot and melts like hot soup. It is hotter than lava!", "超純的矽放進石英坩堝，熔成像熱湯一樣的液體，比火山的岩漿還要燙！", 2, "石英坩堝、長晶爐", "polysi>crucible"],
  ["🕯️", "Slowly pull out a big crystal.", "慢慢拉出一根大晶棒。", "A tiny seed crystal dips into the hot silicon and turns while it rises very slowly. After a few days, a crystal as tall as a grown-up comes out.", "一小顆「晶種」沾進熱熱的矽裡，一邊轉一邊非常慢地往上拉。幾天以後，就長出一根跟大人一樣高的晶棒。", 0, "長晶爐（柴氏長晶法）", "seed>puller>ingot"],
  ["⚙️", "Grind the crystal round and mark it.", "把晶棒磨圓，做上記號。", "The crystal is ground into a perfect round shape. A tiny notch shows which way the crystal lines face.", "把晶棒磨成很圓的圓柱，再刻一個小缺口，標出晶體排列的方向。", 2, "研磨機", "ingot>grinder"],
  ["🔪", "Slice the crystal with a wire saw.", "用線鋸把晶棒切成薄片。", "A thin wire with diamond dust cuts the crystal into hundreds of slices, each thinner than a coin.", "一條沾了鑽石粉的細鋼線，把晶棒切成好幾百片，每一片都比一元硬幣還薄。", 2, "鑽石線鋸", "ingot>wiresaw>wafer"],
  ["✨", "Polish each wafer like a mirror.", "把每一片晶圓磨得像鏡子。", "Machines grind and polish both sides until the wafer is flatter than anything in your house.", "機器把晶圓兩面磨平、拋光，磨到比你家裡任何東西都還要平。", 2, "研磨機、拋光機", "wafer>polisher"],
  ["🧼", "Wash the wafers in a clean room.", "在無塵室裡清洗晶圓。", "Even one speck of dust can ruin a chip, so the wafers are washed with special water in a super clean room.", "一粒小灰塵就可能讓晶片壞掉，所以要在超乾淨的無塵室裡，用特別的純水洗晶圓。", -1, "無塵室、超純水", "upw bunny wafer"],
  ["🔍", "Check every wafer with lasers, then pack it.", "用雷射檢查每一片晶圓，再包裝。", "Lasers scan each wafer for tiny scratches and dust. Only perfect wafers go into sealed boxes and are shipped.", "雷射掃過每一片晶圓，找小刮痕和灰塵。只有完美的晶圓才會放進密封盒送出去。", 1, "雷射檢測機、晶圓盒", "laserscan>foup"]
 ],
 "fact": ["A 12-inch wafer is about as big as a large pizza.", "一片 12 吋晶圓，大概跟一個大披薩一樣大。"]
},
  chipdesign: {
 "in": [["💡", "Ideas from customers", "客戶想要的功能", "cloud"], ["📚", "Building blocks from the factory", "晶圓廠給的設計規則", "foundry"]],
 "out": [["🗺️", "The chip plan (a huge map)", "晶片設計圖（超大的地圖）", "foundry"]],
 "time": ["About 2 to 3 years for a new AI chip", "一顆新的 AI 晶片，大約要 2 到 3 年"],
 "steps": [
  ["💡", "Ask customers what they need.", "問客戶需要什麼。", "Product managers talk to cloud companies. How fast should the chip be? How much power can it use?", "產品經理去問雲端公司：晶片要多快？可以用多少電？", 3, "會議、試算表", "customer meeting spec"],
  ["📐", "Draw the big plan of the chip.", "畫出晶片的大架構。", "Architects decide the parts: math cores for AI, memory paths and roads for data.", "架構師決定晶片裡要有哪些部分：做 AI 計算的核心、記憶體的通道，還有資料走的路。", 0, "電腦模擬", "arch"],
  ["⌨️", "Write the chip in a computer language.", "用電腦語言把晶片寫出來。", "Engineers describe billions of tiny switches with code, like writing a very long recipe.", "工程師用程式描述好幾十億個小開關，就像寫一份超級長的食譜。", 0, "硬體描述語言", "code"],
  ["🧪", "Test the design millions of times.", "把設計測試好幾百萬次。", "Verification engineers try every kind of input to find mistakes. Fixing a mistake now is cheap. Fixing it after the chip is made is very expensive!", "驗證工程師用各種情況去測試，找出錯誤。現在改很便宜，晶片做出來以後再改就超級貴！", 1, "模擬器、驗證平台", "code>simulator>bug"],
  ["🔣", "Turn the code into logic gates.", "把程式碼變成邏輯閘。", "A tool called synthesis turns the code into billions of tiny switches called logic gates.", "用「邏輯合成」工具，把程式碼變成幾十億個叫做邏輯閘的小開關。", 0, "邏輯合成工具", "code>gates"],
  ["🗺️", "Place the parts and draw the wires.", "擺好零件，畫好電線。", "Computer tools place billions of parts and connect them with wires thinner than a virus.", "電腦工具把幾十億個零件排好，用比病毒還細的線把它們連起來。", 0, "電子設計自動化軟體（EDA）", "gates>layout"],
  ["✅", "Check the drawing with strict rules.", "用嚴格的規則檢查設計圖。", "Before tape-out, tools check the speed, the power and thousands of drawing rules, so the factory can really make it.", "投片之前，用工具檢查速度、用電和好幾千條繪圖規則，確定工廠真的做得出來。", 0, "簽核工具（時序、DRC、LVS）", "layout>signoff"],
  ["📤", "Send the plan to the chip factory.", "把設計圖送到晶圓代工廠。", "This step is called tape-out. The chip factory now starts making the first real chips.", "這一步叫做「投片」。晶圓代工廠收到後，就開始做第一批真的晶片。", 0, "加密傳檔", "layout>gds>fab"],
  ["🔌", "Wake up the first chips and write software.", "讓第一批晶片開機，寫軟體。", "When the first chips come back, engineers turn them on, test them and write the software that lets people use them.", "第一批晶片回來以後，工程師幫它開機、測試，再寫軟體，讓大家可以使用。", 2, "測試板、程式", "die>testboard>laptop"]
 ],
 "fact": ["An AI chip can have more than 100 billion tiny switches.", "一顆 AI 晶片裡，可以有超過一千億個小開關。"]
},
  equipment: {
 "in": [["🔩", "Thousands of parts", "好幾千種零件", ""], ["🔭", "Special mirrors and lenses", "特別的鏡子和鏡片", ""]],
 "out": [["⚙️", "Chip-making machines", "做晶片的機器", "foundry"], ["🛠️", "Repair and upgrades", "修理和升級", "foundry"]],
 "time": ["Building one big machine takes many months", "做好一台大機器要好幾個月"],
 "steps": [
  ["📐", "Design a machine that draws tiny lines.", "設計能畫超細線條的機器。", "Engineers design machines that use light, gas or heat to make patterns smaller than a germ.", "工程師設計用光、氣體或熱，做出比細菌還小的圖案的機器。", 0, "3D 設計軟體", "cad>euv"],
  ["🔭", "Make perfect mirrors and lenses.", "做出完美的鏡子和鏡片。", "The newest machines use extreme ultraviolet light. Their mirrors are so smooth that bumps are smaller than an atom.", "最新的機器用「極紫外光」。它的鏡子平到上面的突起比一個原子還小。", 1, "光學實驗室", "tinlaser>mirror"],
  ["🔧", "Build it with thousands of parts.", "用好幾千個零件組起來。", "Workers put together lasers, robot arms, vacuum rooms and computers. One machine can weigh about 150 tons, as heavy as about 10 buses.", "工作人員把雷射、機器手臂、真空腔體和電腦組起來。一台機器大約重 150 噸，跟大約 10 台公車一樣重。", 0, "無塵組裝室", "parts>euv"],
  ["🧪", "Test it in the home factory.", "在自己工廠先測試。", "The machine prints test patterns for weeks to make sure it is exact.", "機器先印好幾個星期的測試圖案，確定它非常精準。", 1, "測試晶圓", "euv>chipwafer"],
  ["🚚", "Take it apart and ship it.", "拆開來運送。", "The big machine is taken apart and packed into hundreds of boxes. Several cargo planes fly them to the chip factory.", "大機器拆開來，裝進好幾百個箱子，用好幾架貨機運到晶片工廠。", -1, "貨機、防震木箱", "euv>crates>plane"],
  ["🛠️", "Rebuild it and tune it.", "重新組裝、調整。", "Field service engineers rebuild the machine inside the clean room and tune it for months.", "設備服務工程師在無塵室裡把機器重新裝好，再花好幾個月調整。", 2, "校正工具", "crates>bunny>euv"],
  ["📞", "Keep it running day and night.", "讓它日夜不停運作。", "Chip factories never sleep. Engineers fix problems fast, even in the middle of the night.", "晶片工廠 24 小時不休息，有問題時，工程師半夜也要趕快去修。", 2, "遠端監控", "monitor fse"]
 ],
 "fact": ["The newest chip-printing machine costs more than 100 big buses.", "最新的晶片曝光機，比 100 台大公車還要貴。"]
},
  foundry: {
 "in": [["💿", "Clean wafers", "乾淨的晶圓", "silicon"], ["🗺️", "The chip plan", "晶片設計圖", "chipdesign"], ["⚙️", "Machines", "機器", "equipment"]],
 "out": [["🔲", "Wafers full of chips", "滿滿都是晶片的晶圓", "packaging"]],
 "time": ["About 3 to 4 months, with more than 1,000 steps", "大約 3 到 4 個月，要經過超過 1000 道步驟"],
 "steps": [
  ["🗺️", "Turn the plan into masks.", "把設計圖做成光罩。", "A mask is like a stencil. Each layer of the chip has its own mask, and one chip can need more than 60 of them.", "光罩就像畫畫用的模板。晶片的每一層都有自己的光罩，一顆晶片可能要 60 片以上。", 0, "光罩", "layout>mask"],
  ["🧴", "Coat the wafer with light-sensitive paint.", "在晶圓上塗一層感光液。", "The wafer spins fast, and a thin layer of special paint spreads evenly, like icing on a cake.", "晶圓快速旋轉，特別的感光液就均勻地鋪開，像蛋糕上抹奶油。", 3, "塗佈機", "wafer>coater"],
  ["🔦", "Shine light through the mask.", "用光穿過光罩照在晶圓上。", "Light prints the tiny pattern of the mask onto the paint. This is called lithography.", "光把光罩上的小圖案印到感光液上，這一步叫做「微影」。", 1, "曝光機", "mask>euv>wafer"],
  ["🫧", "Wash away the paint that got light.", "把照到光的感光液洗掉。", "A developer liquid washes away the paint that the light touched. Now the pattern shows on the wafer.", "用顯影液洗掉被光照到的感光液，圖案就出現在晶圓上了。", 3, "顯影機", "developer>pattern"],
  ["✂️", "Etch away what is not needed.", "把不要的部分刻掉。", "Glowing plasma gas cuts away the parts the paint does not cover. Then the leftover paint is removed.", "發光的電漿氣體，把沒有被感光液蓋住的地方刻掉，再把剩下的感光液清掉。", 0, "蝕刻機", "etcher>trench"],
  ["⚛️", "Shoot tiny atoms into the silicon.", "把小小的原子打進矽裡。", "An ion implanter shoots atoms like boron or phosphorus into the silicon, so the tiny switches can turn on and off.", "離子植入機把硼或磷之類的原子射進矽裡，小開關才能打開和關上。", 1, "離子植入機", "implanter"],
  ["🧱", "Add new material and make it flat.", "加上新材料，再磨平。", "Machines add thin layers of metal or glass, then polish the top flat again.", "機器加上一層薄薄的金屬或玻璃，再把表面磨平。", 1, "薄膜沉積機、化學機械研磨", "cvd>cmp"],
  ["🔁", "Repeat the steps for every layer.", "每一層都重複一次。", "Coat, print, etch, add, polish... again and again, for more than 1,000 steps!", "塗、照、刻、加、磨……一次又一次，總共超過 1000 道步驟！", 3, "自動搬運機器人", "oht>foup"],
  ["🔬", "Check for tiny mistakes.", "檢查小小的錯誤。", "Yield engineers look at the wafers with super microscopes and find out why some chips are bad.", "良率工程師用超級顯微鏡看晶圓，找出為什麼有些晶片壞了。", 2, "電子顯微鏡", "sem>chipwafer"],
  ["⚡", "Test every chip on the wafer.", "測試晶圓上的每一顆晶片。", "Tiny needles touch each chip to see if it works. Good chips are marked, and the wafers go to packaging.", "細細的探針碰每一顆晶片，看它能不能用。好的晶片做記號，晶圓再送去封裝。", 2, "探針測試機", "probecard>wafermap"]
 ],
 "fact": ["Workers wear bunny suits so their hair and skin do not drop dust on the chips.", "工作人員穿「兔寶寶裝」，免得頭髮和皮膚屑掉到晶片上。"]
},
  memory: {
 "in": [["💿", "Wafers", "晶圓", "silicon"]],
 "out": [["🥞", "HBM memory stacks", "HBM 高頻寬記憶體", "packaging"]],
 "time": ["About 3 to 4 months", "大約 3 到 4 個月"],
 "steps": [
  ["📐", "Design memory cells.", "設計記憶體的小格子。", "Each memory cell holds a 0 or a 1, like a tiny box with a light on or off.", "每一個記憶格存一個 0 或 1，像一個小盒子裡的燈是開還是關。", 0, "設計軟體", "dramcell"],
  ["🧱", "Make memory chips on wafers.", "在晶圓上做記憶體晶片。", "Like the chip factory, the memory factory prints, etches and fills many layers.", "跟晶圓廠一樣，記憶體工廠也要一層一層照光、刻、填。", 2, "曝光機、蝕刻機", "euv>chipwafer"],
  ["🕳️", "Drill tiny holes through each chip.", "在晶片上鑽出穿過去的小洞。", "These holes are filled with copper, so signals can go straight up and down through the stack.", "小洞裡填進銅，訊號就可以在一疊晶片之間直直地上下傳。", 2, "矽穿孔技術（TSV）", "tsv"],
  ["🪒", "Make the chips super thin.", "把晶片磨得超級薄。", "Each chip is ground thinner than a hair so that 8 or 12 chips can be stacked.", "每一片晶片磨得比頭髮還薄，才能疊 8 層或 12 層。", 2, "研磨機", "die>grinder"],
  ["🥞", "Stack the chips like pancakes.", "把晶片像鬆餅一樣疊起來。", "The thin chips are stacked on a base chip. Tiny bumps join them, and the gaps are filled so the stack is strong.", "薄薄的晶片疊在一片底層晶片上，用小小的凸塊接起來，縫隙再填滿，讓整疊很堅固。", 2, "堆疊接合機", "hbm"],
  ["⚡", "Test speed and heat.", "測試速度和溫度。", "Test engineers check that the stack is fast, correct and does not get too hot.", "測試工程師檢查這一疊記憶體夠不夠快、資料對不對、會不會太燙。", 1, "測試機", "hbm>tester"]
 ],
 "fact": ["AI chips need memory that can move about 1,000 movies of data every second.", "AI 晶片需要的記憶體，一秒鐘可以搬大約 1000 部電影那麼多的資料。"]
},
  substrate: {
 "in": [["🟫", "Copper foil and special plastic", "銅箔和特殊樹脂", ""]],
 "out": [["🟩", "Chip base boards", "IC 載板", "packaging"], ["🟦", "Big server boards", "伺服器主機板", "odm"]],
 "time": ["About 1 to 2 months", "大約 1 到 2 個月"],
 "steps": [
  ["✏️", "Draw the roads for electricity.", "畫出電要走的路。", "Layout engineers draw thousands of copper roads that must not touch each other.", "電路佈局工程師畫出好幾千條銅線路，每一條都不能碰到別條。", 0, "佈局軟體", "cad>pcblayout"],
  ["🖨️", "Print the roads on copper sheets.", "把線路印到銅片上。", "Light prints the pattern. Then copper is plated where the roads go, or the extra copper is etched away.", "用光把圖案印上去，再把銅鍍在線路的地方，或把多的銅蝕刻掉。", 1, "曝光機、電鍍線、蝕刻線", "copper>layers"],
  ["🥪", "Stack and press many layers.", "把很多層疊起來壓緊。", "Thin layers are stacked like a sandwich and pressed with heat. A base board for an AI chip can have about 20 layers.", "薄薄的板子像三明治一樣疊起來，用熱壓緊。AI 晶片用的載板可以有大約 20 層。", 1, "熱壓機", "layers>hotpress"],
  ["🕳️", "Drill tiny holes with lasers.", "用雷射鑽小洞。", "Lasers drill thousands of holes so the layers can connect. Then the holes are filled with copper.", "雷射鑽出好幾千個小洞，讓上下層可以接起來，再把洞填滿銅。", 1, "雷射鑽孔機、電鍍", "laserdrill"],
  ["🎨", "Add the green coat and gold dots.", "塗上綠色保護漆和金色接點。", "A coat protects the roads. Gold or tin dots are added where parts will be soldered.", "保護漆蓋住線路，要焊零件的地方再加上金色或錫的小點。", 1, "塗佈機", "pads"],
  ["⚡", "Test every road.", "測試每一條線路。", "Machines touch the board with many needles to check no road is broken or touching another.", "機器用很多探針測試，確定沒有線路斷掉或碰在一起。", 2, "飛針測試機", "flyprobe>board"]
 ],
 "fact": ["The roads on a chip base board can be almost as thin as a spider silk.", "IC 載板上的線路，可以細到差不多跟蜘蛛絲一樣。"]
},
  packaging: {
 "in": [["🔲", "AI chip wafers", "AI 晶片晶圓", "foundry"], ["🥞", "HBM memory", "HBM 記憶體", "memory"], ["🟩", "Base boards", "IC 載板", "substrate"]],
 "out": [["🧩", "Finished AI chip packages", "封裝好的 AI 晶片", "odm"]],
 "time": ["About 1 to 2 months", "大約 1 到 2 個月"],
 "steps": [
  ["🔪", "Cut the wafer into single chips.", "把晶圓切成一顆一顆的晶片。", "A thin saw or laser cuts along the lines between chips. Only the good chips are picked.", "細細的刀或雷射沿著晶片之間的線切開，只挑好的晶片。", 2, "切割機", "chipwafer>dicer>die"],
  [
   "🧩",
   "Place the AI chip and memory on a thin base.",
   "把 AI 晶片和記憶體並排放到中介層上。",
   "The AI chip and HBM memory stacks sit side by side on a thin interposer that has tiny wires inside. The newest use small silicon bridges.",
   "AI 晶片和 HBM 記憶體並排坐在一片薄薄的中介層上，裡面有超細的線路，最新的用小小的矽橋。",
   0,
   "CoWoS 先進封裝",
   "die hbm>interposer"
  ],
  ["🔗", "Join them with tiny bumps.", "用微凸塊把它們接起來。", "A bonding machine lines up thousands of tiny bumps and joins them with heat and pressure.", "接合機把好幾千個微凸塊對準，用熱和壓力接起來。", 0, "覆晶接合機（熱壓接合）", "microbump>bonder"],
  ["💧", "Fill the gaps with glue.", "把縫隙填上膠。", "Underfill glue flows under the chips and keeps the tiny bumps from cracking.", "底部填充膠流進晶片底下，保護小凸塊不會裂開。", 2, "點膠機", "underfill"],
  ["🪒", "Thin the base and add bigger bumps.", "把中介層磨薄，加上大一點的凸塊。", "The back of the interposer is ground thin to show its copper paths. Bigger bumps are added underneath, then it is cut out.", "把中介層背面磨薄，露出裡面的銅線路，下面再做比較大的凸塊，然後切下來。", 0, "研磨機、凸塊製程", "interposer>grinder>c4"],
  ["🟩", "Put it on the IC substrate.", "把它放到 IC 載板上。", "It is soldered onto the base board in a reflow oven, and the gap is filled with glue again.", "在回焊爐裡把它焊到載板上，縫隙再填一次膠。", 2, "回焊爐", "c4>substrate>cowos"],
  ["🛡️", "Add heat paste and a lid.", "塗導熱膏，蓋上金屬蓋。", "Heat paste goes on top of the chips, then a metal lid or frame keeps it flat and strong.", "晶片上面塗導熱膏，再加上金屬蓋或框，讓它平整又堅固。", 2, "封蓋機", "tim>lid"],
  ["⚪", "Add solder balls and a name.", "植錫球，打上名字。", "Thousands of tiny solder balls go under the base board. A laser writes the name on top.", "載板底下植上好幾千顆小錫球，再用雷射在上面寫名字。", 2, "植球機、雷射打印機", "balls lasermark"],
  ["🔥", "Test it hot and cold.", "在熱和冷的時候測試。", "Every package runs final tests. Some are heated and run for hours to find weak ones.", "每一顆都要做最後測試，有些還要加熱、跑好幾個小時，找出不夠好的。", 1, "最終測試機、預燒測試", "tester burnin"]
 ],
 "fact": ["Putting memory right next to the AI chip makes it much faster, like putting the fridge next to the stove.", "把記憶體放在 AI 晶片旁邊會快很多，就像把冰箱放在爐子旁邊。"]
},
  power: {
 "in": [["🔌", "Power parts", "電子零件", ""]],
 "out": [["🔋", "Power supplies and power shelves", "電源供應器和電源架", "odm"]],
 "time": ["About 1 month to build and test", "做好和測試大約 1 個月"],
 "steps": [
  ["🧮", "Count how much power is needed.", "算出需要多少電。", "One AI server rack can use as much power as more than 100 homes, so engineers plan carefully.", "一整櫃 AI 伺服器用的電，可以比 100 個家庭還多，工程師要仔細規劃。", 0, "計算表", "rack>meter"],
  ["📐", "Design a power supply that wastes little.", "設計不浪費電的電源供應器。", "Electricity from the wall must be changed to the right kind for chips. Good designs waste only a tiny bit as heat.", "牆上的電要轉成晶片能用的電。好的設計只會浪費一點點電變成熱。", 0, "電路設計軟體", "acplug>psu>dc"],
  ["🔩", "Put the parts on the board.", "把零件裝到板子上。", "Machines place parts and solder them. Workers add the big parts by hand.", "機器把零件放上去焊好，大的零件由工作人員用手裝。", -1, "貼片機、焊接爐", "smt>psu"],
  ["🛡️", "Test that it is safe.", "測試安不安全。", "Safety engineers check that it does not shock people, catch fire or get too hot.", "安規工程師檢查它不會電到人、不會起火、也不會太燙。", 1, "安規測試設備", "psu>shield"],
  ["⏱️", "Run it for many hours.", "讓它一直跑好幾個小時。", "Every power supply is turned on and tested before it leaves the factory.", "每一台電源供應器出廠前都要開機測試。", 1, "燒機測試架", "psu>burnin"]
 ],
 "fact": ["Saving just 1 percent of power in a big data center can power thousands of homes.", "大型資料中心只要省 1% 的電，就能讓好幾千個家庭用電。"]
},
  cooling: {
 "in": [["🔥", "How hot the chips get", "晶片會多燙的資料", "chipdesign"]],
 "out": [["💧", "Cold plates, pipes and pumps", "水冷板、水管和幫浦", "odm"]],
 "time": ["About 1 to 2 months", "大約 1 到 2 個月"],
 "steps": [
  ["🌡️", "Measure how hot the chips get.", "量出晶片會變得多燙。", "One AI chip working hard can make about as much heat as a hair dryer, so it needs strong cooling.", "一顆 AI 晶片努力工作時，發出的熱差不多跟一台吹風機一樣多，所以要很強的散熱。", 0, "熱像儀、電腦模擬", "die>thermalcam"],
  ["💻", "Test ideas in a computer.", "先在電腦裡試試看。", "Engineers simulate how air and water carry heat away before making anything.", "工程師先用電腦模擬空氣和水怎麼把熱帶走，再開始做。", 0, "熱流模擬軟體", "cfd"],
  ["🧊", "Make cold plates with tiny channels.", "做有小水道的水冷板。", "A copper plate sits on the chip. Cool water runs through tiny channels inside it.", "一片銅板貼在晶片上，冷水從裡面細細的水道流過去。", 1, "精密加工機", "coldplate"],
  ["🚰", "Connect pipes and pumps.", "接上水管和幫浦。", "Pipes carry warm water away to be cooled and bring cold water back, round and round.", "水管把熱水帶走降溫，再把冷水送回來，一直循環。", 1, "冷卻液分配單元（CDU）", "coldplate>pipes>cdu"],
  ["💨", "Add fans where needed.", "需要的地方加上風扇。", "Some parts still use fans and metal fins to blow heat away.", "有些零件還是用風扇和金屬散熱片把熱吹走。", 1, "風扇、散熱鰭片", "fan fins"],
  ["🔍", "Test for leaks and heat.", "測試會不會漏水、夠不夠涼。", "Every pipe is tested under pressure. Water must never drip on the electronics!", "每一條水管都要加壓測試，水絕對不能滴到電子零件上！", 0, "壓力測試機", "pipes>gauge"]
 ],
 "fact": ["A cup of water can hold about 3,500 times more heat than a cup of air.", "同樣一杯的量，水能裝的熱大約是空氣的 3500 倍。"]
},
  network: {
 "in": [["🔲", "Network chips", "網路晶片", "packaging"]],
 "out": [["🔀", "Super fast switches and cables", "超快的交換器和線材", "odm"]],
 "time": ["About 1 to 2 months to build", "做好大約 1 到 2 個月"],
 "steps": [
  ["🗺️", "Plan how data travels.", "規劃資料怎麼走。", "Thousands of AI chips must talk to each other at the same time, like a giant group call.", "好幾千顆 AI 晶片要同時互相溝通，就像超大的群組通話。", 0, "網路規劃軟體", "nettopo"],
  ["📐", "Design the switch box.", "設計交換器。", "A switch is like a traffic police officer for data. It sends each message to the right server.", "交換器就像資料的交通警察，把每個訊息送到對的伺服器。", 0, "電路設計", "switch"],
  ["🔩", "Build it with fast plugs.", "裝上超快的插孔。", "Each plug can move 800 billion bits every second, using light in special cables.", "每一個插孔每秒可以傳 8000 億個位元，靠特別線材裡的光來傳。", -1, "光纖模組", "transceiver>fiber"],
  ["⌨️", "Write the control software.", "寫控制它的軟體。", "Firmware engineers write the software that tells the switch where to send data.", "韌體工程師寫軟體，告訴交換器資料要送去哪裡。", 1, "程式", "code>switch"],
  ["🧪", "Test with fake traffic.", "用假的資料流量來測試。", "Engineers send huge amounts of test data to make sure nothing gets lost.", "工程師送超大量的測試資料，確定沒有東西掉了。", 0, "流量測試器", "traffic>switch"]
 ],
 "fact": ["In a giant AI data center, all the cables added together can be thousands of kilometers long.", "一座超大的 AI 資料中心，所有線材加起來可以長達好幾千公里。"]
},
  chassis: {
 "in": [["🔩", "Steel and aluminum sheets", "鋼板和鋁板", ""]],
 "out": [["🗄️", "Server cases and rails", "伺服器機殼和滑軌", "odm"]],
 "time": ["About 2 to 4 weeks", "大約 2 到 4 個星期"],
 "steps": [
  ["📐", "Design a strong, light case.", "設計又堅固又輕的機殼。", "The case must hold heavy parts, let air flow through, make room for water pipes, and fit in a standard rack.", "機殼要撐住很重的零件、讓空氣流通、留位置給水管，還要放得進標準機櫃。", 0, "3D 設計軟體", "cad>case"],
  ["🧰", "Make the molds.", "做模具。", "Mold engineers make strong steel tools that can press metal into the same shape again and again.", "模具工程師做出堅固的鋼製模具，可以把金屬一次又一次壓成一樣的形狀。", 1, "模具", "mold"],
  ["✂️", "Cut and bend the metal.", "切割和彎折金屬。", "Big presses punch holes and bend the sheets like folding paper.", "大沖床打洞，再把金屬板像摺紙一樣折好。", -1, "沖床、折床", "sheet>punch>case"],
  ["🛤️", "Make sliding rails.", "做滑軌。", "Rails let a heavy server slide out smoothly, like a drawer, so workers can fix it.", "滑軌讓很重的伺服器像抽屜一樣順順地拉出來，方便維修。", 0, "滾輪、鋼珠", "rail"],
  ["🔍", "Check size and strength.", "檢查尺寸和強度。", "Every case is measured, and some are shaken and dropped in tests.", "每個機殼都要量尺寸，有些還要做搖晃和摔落測試。", 0, "量測儀、震動台", "caliper shaker"]
 ],
 "fact": ["A full AI server rack can weigh as much as a small car.", "一整櫃 AI 伺服器，可以跟一台小汽車一樣重。"]
},
  odm: {
 "in": [["🧩", "AI chips", "AI 晶片", "packaging"], ["🟦", "Bare boards", "空的電路板", "substrate"], ["🔋", "Power", "電源", "power"], ["💧", "Cooling", "散熱", "cooling"], ["🔀", "Switches", "交換器", "network"], ["🗄️", "Cases and racks", "機殼和機櫃", "chassis"]],
 "out": [["🖥️", "Whole racks of AI servers", "一整櫃的 AI 伺服器", "datacenter"]],
 "time": ["About 1 to 2 years for a new server, then 1 to 2 months for each rack", "新伺服器從設計到量產大約 1 到 2 年，之後每一櫃大約 1 到 2 個月"],
 "phases": [[0, "📐", "Design", "設計"], [5, "🧪", "Samples, tests and trial builds", "打樣、測試和試產"], [10, "🏭", "Mass production", "量產"], [17, "🚚", "Delivery and service", "出貨和服務"]],
 "qz": [1, 3, 5, 6, 8, 9, 11, 14, 15, 17],
 "look": ["board", "rack", "room"],
 "steps": [
  ["🤝", "Plan the server with the customer.", "跟客戶一起規劃伺服器。", "The team and the customer decide how many AI chips and CPUs, how much power, how big the rack is, and whether it uses air or water to cool down.", "團隊和客戶一起決定：要幾顆 AI 晶片和 CPU、要用多少電、機櫃多大、用風扇還是水來散熱。", 9, "規格書", "customer>spec"],
  ["✏️", "Draw the circuit diagram.", "畫電路圖。", "Hardware engineers draw how every chip connects: the CPU, AI chips, memory, power chips and network chips. A server has thousands of connections.", "硬體工程師畫出每顆晶片怎麼連接：CPU、AI 晶片、記憶體、供電晶片和網路晶片。一台伺服器有好幾千條連線。", 0, "電路圖軟體", "schematic"],
  [
   "🧾",
   "Choose every part and make a parts list.",
   "挑選每個零件，做出零件表。",
   "A board has thousands of parts, from big chips to tiny resistors and capacitors. Each one is written in a parts list called a B O M, with a backup choice.",
   "一片板子有好幾千個零件，從大晶片到小小的電阻、電容。每一個都寫進零件表（BOM），還要準備備用的選擇。",
   5,
   "零件表 BOM",
   "bom"
  ],
  [
   "🗺️",
   "Place the chips and draw the board wires.",
   "擺放晶片，畫出電路板走線。",
   "This is called layout. Engineers decide where every chip sits, then draw copper roads on more than 20 layers. Fast signals need roads of the same length.",
   "這一步叫 Layout。工程師決定每顆晶片放哪裡，再在 20 多層的板子上畫銅線。跑很快的訊號，線要一樣長。",
   4,
   "Layout 軟體",
   "pcblayout"
  ],
  ["🌡️", "Check heat and signals on the computer.", "用電腦模擬散熱和訊號。", "Before making anything, computers test how hot each chip gets and whether the signals stay clean. Problems found here are cheap to fix.", "還沒做出板子前，先用電腦算每顆晶片會多燙、訊號乾不乾淨。這時候發現問題，修起來最便宜。", 6, "模擬軟體", "thermalcam signal"],
  ["🟩", "Make the first sample boards.", "打板：做出第一批樣品板。", "A board factory makes the bare boards, then a small line solders on the parts. Only a few dozen samples are made.", "電路板廠先做出空板，再用小產線把零件焊上去。只做幾十片樣品。", 0, "PCB 板廠、小產線", "board>line"],
  [
   "🔬",
   "Turn on the samples and test them in the lab.",
   "在實驗室開機測試樣品。",
   "Engineers power on the board for the first time, load the start-up programs, and measure voltage, signals and heat. This first test round is called E V T.",
   "工程師第一次幫板子通電，灌進開機程式，量電壓、訊號和溫度。第一輪測試叫 EVT。",
   10,
   "示波器、溫箱",
   "board>scope"
  ],
  ["🔁", "Fix the design and make a new version.", "修改設計，改版。", "Every problem goes on a list. Engineers change the circuit and the layout, then make new boards. This often happens two or three times.", "每個問題都記下來。工程師修改電路圖和 Layout，再做新的板子。常常要改兩三次。", 0, "問題清單", "bug>schematic>board"],
  [
   "🧪",
   "Small trial build and tough tests.",
   "小量試產和嚴格測試。",
   "Hundreds of servers are built on the real line. They are shaken, dropped, heated, cooled and run for weeks. Safety labs check them too. This round is called D V T.",
   "在正式產線做幾百台。讓它們搖晃、摔落、加熱、冷凍，連續跑好幾個星期，還要通過安全認證。這一輪叫 DVT。",
   8,
   "震動台、溫箱",
   "shaker chamber"
  ],
  ["🏭", "Big trial build at full speed.", "大量試產。", "Thousands are built at real speed to check the line, the yield and the timing. When everything is ready, mass production starts. This round is called P V T.", "用正式的速度做好幾千台，確認產線、良率和時間都沒問題，就可以開始量產。這一輪叫 PVT。", 7, "產線、良率報表", "line>yield"],
  ["🛒", "Buy thousands of parts.", "買好幾千種零件。", "Buyers order chips, boards, power, cooling and racks from many companies, and make sure they arrive on time.", "採購專員向很多公司買晶片、板子、電源、散熱和機櫃，還要確定準時送到。", 3, "採購系統", "buyer>parts"],
  [
   "🤖",
   "Machines put tiny parts on the boards.",
   "用機器把小零件貼到板子上。",
   "This is called S M T. A printer spreads solder paste, robots place thousands of parts, a hot oven melts the solder, and cameras check every spot.",
   "這一步叫 SMT。印刷機先刷錫膏，機器手臂貼上好幾千個零件，回焊爐把錫融化，最後用相機檢查每一個點。",
   7,
   "貼片機、回焊爐、AOI",
   "stencil>smt>reflow>aoi"
  ],
  ["🧩", "Add the big chips and cold plates.", "裝上大顆晶片和水冷板。", "Workers add the CPUs, AI chip modules and memory, then press cold plates on top. Every screw is tightened with the exact force.", "工作人員裝上 CPU、AI 晶片模組和記憶體，再把水冷板壓在上面。每顆螺絲都用剛好的力氣鎖緊。", 1, "扭力起子", "cpu coldplate>board"],
  [
   "🗄️",
   "Build each server tray.",
   "組成一台台伺服器托盤。",
   "The finished boards go into a server tray, a metal box that slides into the rack like a drawer. Workers add SSDs, network cards, fans, water pipes and power connectors. Each tray is tested on its own.",
   "做好的板子裝進伺服器托盤，就是一個像抽屜一樣、可以推進機櫃的金屬機箱。再裝上固態硬碟、網路卡、風扇、水管和電源接頭。每台托盤都先單獨測試。",
   1,
   "托盤、測試治具",
   "tray"
  ],
  ["🏗️", "Fill the rack.", "把伺服器裝進機櫃。", "Server trays, switch trays and power shelves slide into one tall rack. The back has a power rail, water pipes and thousands of cables.", "伺服器托盤、交換器托盤和電源架，一層一層推進高高的機櫃。後面有電軌、水管和好幾千條線。", 1, "機櫃、線材", "tray>rack"],
  ["🔥", "Run the whole rack at full power.", "整櫃開到最大力氣燒機測試。", "The rack runs big AI programs for a day or two. Engineers check every chip, the temperature, water leaks and network speed.", "整櫃跑大型 AI 程式一到兩天。工程師檢查每顆晶片、溫度、有沒有漏水、網路夠不夠快。", 2, "燒機室、測試軟體", "rack>burnin"],
  ["🔍", "Fix problems and do a final check.", "修好問題，做最後品質檢查。", "If a part fails, it is found and replaced. Quality engineers check the labels, the screws, the cables and the test reports.", "有零件壞了就找出來換掉。品保工程師檢查標籤、螺絲、線材和測試報告。", 8, "檢查表", "checklist"],
  ["🚚", "Pack the rack and ship it.", "包裝整櫃，出貨。", "The rack is packed in a special crate that stops shaking, then sent by truck, ship or plane.", "整櫃用防震的特製木箱包好，再用卡車、船或飛機送出去。", -1, "防震包裝", "crate>truck"],
  ["🧑‍🔧", "Set it up at the data center and help for years.", "到資料中心安裝，之後幾年都幫忙維修。", "Engineers go to the data center to connect power, water and network. Later they help find and swap broken parts.", "工程師到資料中心接上電、水和網路。之後也幫忙找出壞掉的零件並更換。", 11, "備品、維修工具", "fse>rack"]
 ],
 "fact": ["A big AI rack can weigh as much as a small car and use as much power as more than 100 homes.", "一個大型 AI 機櫃可以跟一台小汽車一樣重，用的電比 100 個家庭還多。"]
},
  datacenter: {
 "in": [["🖥️", "Server racks", "伺服器機櫃", "odm"], ["⚡", "Electricity", "電力", ""]],
 "out": [["🏢", "A safe home for servers", "給伺服器住的安全房子", "cloud"]],
 "time": ["About 1 to 2 years to build a building", "蓋一棟大約 1 到 2 年"],
 "look": ["room"],
 "steps": [
  ["📍", "Choose a place with power and water.", "找一個有電、有水的地方。", "Data centers need lots of electricity, cooling water and fast internet cables nearby.", "資料中心需要很多電、冷卻用的水，附近還要有很快的網路線。", 1, "地圖、評估報告", "map tower water"],
  ["🏗️", "Build the building.", "蓋大樓。", "Workers build strong rooms, big power lines, backup batteries and generators.", "工人蓋好堅固的機房、大電線、備用電池和發電機。", 1, "變電站、發電機", "building generator battery"],
  ["❄️", "Set up the cooling system.", "裝好冷卻系統。", "Huge coolers and pipes keep the rooms and servers from getting too hot.", "超大的冷卻機和管線，讓機房和伺服器不會太燙。", 1, "冷卻塔、冰水主機", "chiller ctower"],
  ["📐", "Plan where every rack goes.", "規劃每個機櫃要放哪裡。", "Racks stand in rows. Their fronts face a cold aisle and their backs face a hot aisle, so cool air and hot air do not mix. The floor must hold heavy racks.", "機櫃一排一排站好，前面對著冷通道，後面對著熱通道，冷風和熱風才不會混在一起。地板還要撐得住很重的機櫃。", 1, "機房平面圖", "aisle"],
  ["🗄️", "Roll in the racks.", "把機櫃推進來。", "Technicians roll in the server racks row by row and lock them in place.", "機房技術員把機櫃一排一排推進來，固定好。", 0, "推車", "rack>row"],
  ["🔗", "Connect power, water and network.", "接上電、水和網路。", "Each rack gets power from above, cooling water from pipes, and many network cables to the switches.", "每個機櫃從上方接電，從管子接冷卻水，還有很多網路線接到交換器。", 0, "線架、水管、光纖", "tower pipes fiber"],
  ["👀", "Watch everything all day and night.", "24 小時看著每一台機器。", "Screens show the heat, power and health of every rack. Problems are fixed quickly.", "螢幕顯示每一櫃的溫度、用電和狀況，有問題就馬上修。", 0, "監控中心", "noc"],
  ["🔐", "Keep it safe.", "保護安全。", "Security officers check every visitor. Only allowed people can go inside.", "保全人員檢查每一位訪客，只有被允許的人才能進去。", 2, "門禁卡、監視器", "guard badge"]
 ],
 "fact": ["A big AI data center can be as large as several football fields.", "一座大型 AI 資料中心，可以有好幾個足球場那麼大。"]
},
  cloud: {
 "in": [["🏢", "Data center space", "資料中心的空間", "datacenter"], ["🖥️", "AI servers", "AI 伺服器", "odm"]],
 "out": [["☁️", "AI computing you can rent", "可以租用的 AI 運算", "aiapp"]],
 "time": ["The service runs every day, all year", "每天、一整年都在服務"],
 "steps": [
  ["📊", "Guess how much AI power people will need.", "預估大家需要多少 AI 運算。", "Cloud companies plan years ahead and order servers early.", "雲端公司提早好幾年規劃，先訂好伺服器。", 2, "預測報表", "chart>rack"],
  ["🔗", "Join many servers into one giant computer.", "把很多伺服器連成一台超大電腦。", "Software and networks let thousands of AI chips work together on one big job.", "軟體和網路讓好幾千顆 AI 晶片一起完成一件大工作。", 0, "叢集管理軟體", "rack>cluster"],
  ["☁️", "Let people rent it from anywhere.", "讓大家在任何地方都能租用。", "Customers use a website to rent AI power, like renting a bike for an hour.", "客戶在網站上租用 AI 運算，就像租腳踏車一小時一樣。", 0, "雲端平台", "laptop>cloud"],
  ["🛠️", "Keep it running and up to date.", "讓它一直正常運作、保持最新。", "Operations engineers fix problems, update software and replace broken parts without stopping service.", "維運工程師修問題、更新軟體、換壞掉的零件，而且不能讓服務中斷。", 1, "自動化工具", "ops"],
  ["🔒", "Protect customer data.", "保護客戶的資料。", "Everyone's data is locked so other people cannot see it.", "把每個人的資料鎖好，別人看不到。", 0, "加密", "lock data"],
  ["🤝", "Help customers use it.", "幫客戶學會使用。", "Sales and support teams help companies choose and use the right service.", "業務和客服團隊幫公司選擇和使用適合的服務。", 2, "教學文件", "support"]
 ],
 "fact": ["When you watch videos or ask an AI a question, a cloud computer far away is working for you.", "你看影片或問 AI 問題時，遠方的雲端電腦正在幫你工作。"]
},
  aiapp: {
 "in": [["☁️", "Rented AI computing", "租來的 AI 運算", "cloud"], ["📚", "Lots of good examples", "很多好的學習資料", ""]],
 "out": [["📱", "Helpful AI apps", "好用的 AI App", ""]],
 "time": ["Training a big AI can take weeks to months", "訓練一個大型 AI 要好幾個星期到好幾個月"],
 "steps": [
  ["🎯", "Choose a problem to solve.", "選一個要解決的問題。", "For example: help kids learn English, or help doctors read X-rays.", "例如：幫小朋友學英文，或幫醫生看 X 光片。", 2, "使用者訪談", "target"],
  ["📚", "Collect good examples.", "收集好的例子。", "AI learns from examples, so the team picks good, fair data that it is allowed to use.", "AI 從例子學習，所以團隊要挑好的、公平的、而且可以使用的資料。", 0, "資料庫", "books>dataset"],
  ["🏋️", "Train the AI on many servers.", "用很多伺服器訓練 AI。", "Thousands of AI chips practice for weeks, slowly getting better, like you practicing piano.", "好幾千顆 AI 晶片練習好幾個星期，慢慢變厲害，就像你練鋼琴一樣。", 0, "AI 伺服器叢集", "cluster>ai"],
  ["🧪", "Test if it is helpful and safe.", "測試它有沒有幫助、安不安全。", "Safety testers try tricky questions to make sure the AI is kind, honest and careful.", "AI 安全測試員用很難的問題測試，確定 AI 友善、誠實又小心。", 3, "測試題庫", "safetytest shield"],
  ["🎨", "Design an easy app.", "設計好用的 App。", "Designers draw buttons and screens so everyone, even kids, can use it.", "設計師畫出按鈕和畫面，讓每個人連小朋友都會用。", 2, "設計軟體", "designer phone"],
  ["📱", "Build the app and launch it.", "寫好 App 並上架。", "App engineers connect the app to the AI in the cloud and put it in the app store.", "應用程式工程師把 App 接到雲端的 AI，再放到 App 商店。", 1, "程式", "phone>cloud"],
  ["💬", "Listen to users and improve.", "聽使用者的意見，一直改進。", "The team reads feedback and keeps making the AI better and safer.", "團隊看大家的回饋，讓 AI 越來越好、越來越安全。", -1, "回饋表單", "feedback>ai"]
 ],
 "fact": ["A trained AI is like a student who read millions of books, but it still needs people to check it.", "訓練好的 AI 像讀了好幾百萬本書的學生，但還是需要人來幫它檢查。"]
}
};
const TCP = {
 "acplug": ["🔌", "Wall power (AC)", "市電（交流電）", "Electricity from the power grid. Chips cannot use it directly.", "從電網來的電，晶片不能直接使用。"],
 "ai": ["S:ai", "AI model", "AI 模型", "A huge network of numbers that learned patterns from examples.", "從例子裡學會規則、由超多數字組成的網路。"],
 "aisle": ["S:aisle", "Cold and hot aisles", "冷熱通道", "Racks face a cold aisle in front and a hot aisle behind, so the air does not mix.", "機櫃前面是冷通道、後面是熱通道，冷熱空氣不混在一起。"],
 "aoi": ["S:aoi", "Camera check (AOI)", "自動光學檢查", "Cameras take pictures of every solder spot and find mistakes.", "相機拍下每一個焊點，找出錯誤。"],
 "arcfurnace": ["S:arcfurnace", "Arc furnace", "電弧爐", "A giant furnace. Big electric sparks heat sand and carbon to about 2,000 degrees.", "超大的火爐，用很強的電弧把沙子和碳加熱到大約 2000 度。"],
 "arch": ["S:arch", "Chip block plan", "晶片架構圖", "A simple drawing of the big parts inside the chip: AI cores, memory paths and data roads.", "畫出晶片裡的大區塊：AI 核心、記憶體通道和資料道路。"],
 "badge": ["🪪", "Access card", "門禁卡", "Only people with the right card can open the doors.", "只有拿對的卡才能開門。"],
 "balls": ["S:balls", "Solder balls", "錫球", "Tiny balls of solder under the package. They melt to join it to the server board.", "封裝底下的小錫球，融化後把它接到主機板上。"],
 "battery": ["🔋", "Backup batteries", "備用電池", "Batteries give power for the few seconds until the generator starts.", "在發電機啟動前的幾秒鐘先供電。"],
 "board": ["S:board", "Circuit board", "電路板", "A board with copper roads that connect chips and parts together.", "有銅線路的板子，把晶片和零件連在一起。"],
 "bom": ["S:bom", "Parts list (BOM)", "零件表（BOM）", "A list of every part in the product, with how many and from where.", "列出產品裡每個零件、數量和從哪裡買。"],
 "bonder": ["S:bonder", "Bonding machine", "接合機", "It lines up a chip exactly, then uses heat and pressure to join its bumps.", "把晶片對得非常準，再用熱和壓力把凸塊接起來。"],
 "books": ["📚", "Good examples", "好的學習資料", "Text, pictures and examples the AI can learn from, used with permission.", "AI 可以學習的文字、圖片和例子，而且要可以合法使用。"],
 "bug": ["🐞", "Bug", "錯誤（bug）", "A mistake in the design. Finding bugs early saves lots of money.", "設計裡的錯誤。越早找到越省錢。"],
 "building": ["🏢", "Data center building", "資料中心大樓", "A strong building made to keep servers safe, cool and powered.", "堅固的大樓，讓伺服器安全、涼快、有電用。"],
 "bunny": ["S:bunny", "Clean room suit", "無塵衣", "People wear this suit so hair and skin do not drop dust in the clean room.", "穿上它，頭髮和皮膚屑才不會掉到無塵室裡。"],
 "burnin": ["S:burnin", "Burn-in oven", "預燒測試爐", "Chips run hot for hours here, so weak ones fail before they reach customers.", "晶片在這裡熱熱地跑好幾個小時，不夠好的會先被找出來。"],
 "buyer": ["🧑‍💼", "Buyer", "採購專員", "Buyers order parts from many companies and make sure they arrive on time.", "向很多公司買零件，確定準時送到。"],
 "c4": ["S:c4", "Bigger bumps (C4)", "較大的凸塊（C4）", "Bigger solder bumps under the interposer. They connect it to the base board.", "中介層下面比較大的錫凸塊，把它接到載板上。"],
 "cad": ["S:cad", "3D design software", "3D 設計軟體", "Engineers build the machine on the computer first, part by part.", "工程師先在電腦裡一個零件一個零件把機器畫出來。"],
 "caliper": ["📏", "Measuring tool", "量測工具", "Tools that measure sizes to tiny parts of a millimeter.", "可以量到不到一毫米的量測工具。"],
 "case": ["S:case", "Server case", "伺服器機殼", "The metal box that holds and protects a server.", "裝伺服器、保護伺服器的金屬盒子。"],
 "cdu": ["S:cdu", "Coolant distribution unit (CDU)", "冷卻液分配單元", "A box with pumps that keeps cool liquid flowing to every server.", "有幫浦的機器，讓冷卻液一直流到每台伺服器。"],
 "cfd": ["S:cfd", "Airflow simulation", "熱流模擬", "The computer shows how air and water carry heat away.", "電腦算出空氣和水怎麼把熱帶走。"],
 "chamber": ["S:chamber", "Temperature chamber", "溫箱", "A box that makes things very hot or very cold to test them.", "可以變很熱或很冷的箱子，用來測試產品。"],
 "chart": ["📊", "Demand forecast", "需求預測", "Charts that guess how much computing people will need in the future.", "預估未來大家需要多少運算的圖表。"],
 "checklist": ["📋", "Checklist", "檢查表", "A list of things to check, one by one, so nothing is missed.", "一項一項檢查的清單，什麼都不會漏掉。"],
 "chiller": ["S:chiller", "Chiller", "冰水主機", "A big machine that makes cold water for the whole building.", "大機器，為整棟大樓做冰水。"],
 "chipwafer": ["S:chipwafer", "Wafer full of chips", "佈滿晶片的晶圓", "One wafer can hold dozens of big AI chips, or hundreds of smaller ones.", "一片晶圓可以放幾十顆大 AI 晶片，或好幾百顆小晶片。"],
 "cloud": ["☁️", "Cloud service", "雲端服務", "Computers far away that you can use over the internet.", "在遠方、可以透過網路使用的電腦。"],
 "cluster": ["S:cluster", "Computer cluster", "運算叢集", "Many servers joined by fast networks so they work like one giant computer.", "很多伺服器用快速網路連起來，像一台超大電腦。"],
 "cmp": ["S:cmp", "Polishing (CMP)", "化學機械研磨", "A spinning pad and special liquid make the top of the wafer perfectly flat again.", "轉動的墊子加上特別的研磨液，把晶圓表面重新磨平。"],
 "coater": ["S:coater", "Coating machine", "塗佈機", "The wafer spins fast so a drop of light-sensitive paint spreads into a thin, even layer.", "晶圓快速旋轉，讓一滴感光液鋪成薄薄均勻的一層。"],
 "code": ["S:code", "Chip code", "硬體程式碼", "Engineers describe the chip in a special computer language, like a very long recipe.", "工程師用特別的電腦語言描述晶片，像一份超長的食譜。"],
 "coldplate": ["S:coldplate", "Cold plate", "水冷板", "A copper plate on top of the chip. Cool liquid runs through tiny channels inside it.", "貼在晶片上的銅板，冷卻液從裡面細細的水道流過。"],
 "copper": ["S:copper", "Copper foil", "銅箔", "Thin copper sheets. Copper carries electricity very well.", "薄薄的銅片，銅很會導電。"],
 "cowos": ["S:cowos", "CoWoS package", "CoWoS 封裝", "AI chip and memory on an interposer, on a base board. This advanced packaging is called CoWoS.", "AI 晶片和記憶體在中介層上，再放到載板上，這種先進封裝叫 CoWoS。"],
 "cpu": ["S:cpu", "CPU", "中央處理器（CPU）", "The main brain of the server. It gives jobs to the AI chips.", "伺服器的主要大腦，把工作分給 AI 晶片。"],
 "crate": ["📦", "Shock-proof crate", "防震木箱", "A strong crate that keeps the rack safe from bumps on the trip.", "堅固的木箱，路上碰撞也不會傷到機櫃。"],
 "crates": ["📦", "Shipping crates", "運送木箱", "Big machines are taken apart and packed in many strong boxes.", "大機器拆開來，裝進很多堅固的箱子。"],
 "crucible": ["S:crucible", "Quartz crucible", "石英坩堝", "A quartz pot that holds the melted silicon. It is heated to about 1,400 degrees.", "裝熔化矽的石英鍋子，加熱到大約 1400 度。"],
 "ctower": ["S:ctower", "Cooling tower", "冷卻水塔", "Outside, it sends the heat into the air.", "在戶外把熱散到空氣中。"],
 "customer": ["🧑‍💼", "Customer", "客戶", "The company that will buy and use the product.", "會買、會用這個產品的公司。"],
 "cvd": ["S:cvd", "Deposition machine", "薄膜沉積機", "Gas lands on the wafer and builds a very thin new layer of metal or glass.", "氣體落在晶圓上，長出一層超薄的金屬或玻璃。"],
 "data": ["🗄️", "Data", "資料", "Customer files and information stored in the cloud.", "存在雲端的客戶檔案和資料。"],
 "dataset": ["🗂️", "Dataset", "資料集", "A big, sorted collection of examples for the AI to learn from.", "整理好的一大堆例子，讓 AI 學習。"],
 "dc": ["🔋", "Steady DC power", "穩定直流電", "Smooth electricity that flows one way. Chips love it.", "單一方向、穩穩的電，晶片最需要。"],
 "designer": ["🎨", "Designer", "設計師", "Designers draw screens and buttons that are easy to use.", "設計師畫出好用的畫面和按鈕。"],
 "developer": ["S:developer", "Developing machine", "顯影機", "A special liquid washes away the paint that was hit by light, so the pattern shows.", "用特別的藥水洗掉被光照到的感光液，圖案就出現了。"],
 "dicer": ["S:dicer", "Dicing saw", "切割機", "A super thin spinning blade or a laser cuts the wafer into single chips.", "超薄的轉動刀片或雷射，把晶圓切成一顆一顆的晶片。"],
 "die": ["S:die", "Chip (die)", "晶片（晶粒）", "One small square chip cut from a wafer.", "從晶圓上切下來的一小塊方形晶片。"],
 "dramcell": ["S:dramcell", "Memory cell", "記憶格", "A tiny switch and a tiny charge holder. Charged means 1, empty means 0.", "一個小開關加一個小電容，有電是 1，沒電是 0。"],
 "etcher": ["S:etcher", "Etching machine", "蝕刻機", "Glowing gas called plasma cuts away the parts the paint does not cover.", "發光的電漿氣體，把沒有被感光液蓋住的地方刻掉。"],
 "euv": ["S:euv", "Lithography machine", "曝光機", "This machine uses light to print tiny patterns on wafers. The newest ones use EUV light.", "用光把超小的圖案印到晶圓上，最新的用極紫外光（EUV）。"],
 "fab": ["🏭", "Chip factory", "晶圓廠", "The factory that makes chips on wafers.", "在晶圓上做晶片的工廠。"],
 "fan": ["S:fan", "Fan", "風扇", "Fans blow air through the server to carry heat away.", "風扇把空氣吹過伺服器，把熱帶走。"],
 "feedback": ["💬", "User feedback", "使用者回饋", "What users say helps the team make the AI better.", "使用者的意見幫團隊把 AI 做得更好。"],
 "fiber": ["S:fiber", "Fiber cable", "光纖", "A thin glass cable that carries data as light, super fast.", "細細的玻璃線，用光超快地傳資料。"],
 "fins": ["S:fins", "Heat sink fins", "散熱鰭片", "Thin metal fins give heat lots of space to escape into the air.", "一片片薄金屬片，讓熱有更多地方散到空氣中。"],
 "flyprobe": ["S:flyprobe", "Flying probe tester", "飛針測試機", "Moving needles touch the board to check that no road is broken.", "會移動的探針碰板子，確定沒有線路斷掉。"],
 "foup": ["S:foup", "Wafer box (FOUP)", "晶圓盒", "A sealed box that carries 25 wafers safely, so no dust gets in.", "密封的盒子，一次裝 25 片晶圓，灰塵跑不進去。"],
 "fse": ["🧑‍🔧", "Service engineer", "服務工程師", "This engineer sets up machines and fixes them when something goes wrong.", "負責安裝機器，機器有問題時去修理。"],
 "gates": ["S:gates", "Logic gates", "邏輯閘", "Tiny switches that make simple yes-or-no choices. Billions of them make a chip.", "做簡單「是或不是」判斷的小開關，幾十億個組成一顆晶片。"],
 "gauge": ["S:gauge", "Pressure test", "壓力測試", "Pipes are filled with high pressure to make sure there are no leaks.", "在管子裡加高壓，確定不會漏水。"],
 "gds": ["📤", "Tape-out file", "投片檔案", "The finished chip map is sent to the chip factory. This is called tape-out.", "把完成的晶片地圖送到晶圓廠，這叫做投片。"],
 "generator": ["S:generator", "Backup generator", "備用發電機", "If the power goes out, it starts and keeps the servers running.", "停電時會啟動，讓伺服器繼續運作。"],
 "grinder": ["S:grinder", "Grinding machine", "研磨機", "A spinning wheel that grinds things to the exact size and makes them thin and smooth.", "轉動的砂輪，把東西磨成剛好的大小，或磨薄、磨平。"],
 "guard": ["👮", "Security officer", "保全人員", "Security officers check who comes in and keep the building safe.", "保全檢查誰進來，保護大樓安全。"],
 "hbm": ["S:hbm", "HBM memory stack", "HBM 記憶體堆疊", "Eight or twelve thin memory chips stacked on a base chip. It feeds data to the AI chip very fast.", "8 或 12 片薄記憶體晶片疊在一片底層晶片上，超快地把資料送給 AI 晶片。"],
 "hotpress": ["S:hotpress", "Hot press", "熱壓機", "It squeezes the layers with heat so they become one strong board.", "用熱和壓力把很多層壓成一塊堅固的板子。"],
 "implanter": ["S:implanter", "Ion implanter", "離子植入機", "It shoots tiny atoms into the silicon. This changes how electricity moves there.", "把小小的原子射進矽裡，改變電在那裡怎麼流動。"],
 "ingot": ["S:ingot", "Silicon ingot", "矽晶棒", "One giant crystal of silicon, about as tall as a grown-up.", "一整根矽的大晶體，大約跟大人一樣高。"],
 "interposer": ["S:interposer", "Interposer", "中介層（轉接板）", "A thin base with tiny wires, all silicon or with small silicon bridges. The AI chip and memory sit side by side on it.", "有細小線路的薄板（整片矽，或嵌著小矽橋），AI 晶片和記憶體並排坐在上面。"],
 "laptop": ["💻", "Computer", "電腦", "Engineers use computers to design, test and write software.", "工程師用電腦設計、測試和寫軟體。"],
 "laserdrill": ["S:laserdrill", "Laser drill", "雷射鑽孔機", "A laser drills thousands of tiny holes so layers can connect.", "雷射鑽出好幾千個小洞，讓上下層可以接起來。"],
 "lasermark": ["S:lasermark", "Laser marker", "雷射打印機", "A laser writes the chip name and number on top, like a name tag.", "雷射在上面寫晶片的名字和編號，像名牌一樣。"],
 "laserscan": ["S:laserscan", "Laser inspection", "雷射檢測機", "Laser light scans the wafer and finds scratches or dust smaller than a germ.", "雷射掃過晶圓，找出比細菌還小的刮痕和灰塵。"],
 "layers": ["S:layers", "Board layers", "電路板層", "Layers of copper roads and insulating material, stacked like a sandwich.", "銅線路層和絕緣材料，一層一層像三明治。"],
 "layout": ["S:layout", "Chip layout", "晶片佈局圖", "A colorful map showing where every part and wire goes on the chip.", "彩色的地圖，畫出晶片上每個零件和電線放在哪裡。"],
 "lid": ["S:lid", "Metal lid", "金屬蓋", "A metal cover or frame that keeps the package flat and strong and spreads heat.", "金屬蓋或框，讓封裝保持平整堅固，也幫忙散熱。"],
 "line": ["S:line", "Production line", "產線", "Products move along the line from station to station.", "產品沿著產線，一站一站往下做。"],
 "lock": ["🔒", "Encryption", "加密", "Data is locked with a secret code so only the right people can read it.", "用祕密密碼把資料鎖起來，只有對的人看得到。"],
 "map": ["🗺️", "Site map", "選址地圖", "A map to find a place with enough power, water and internet.", "找有足夠電、水和網路的地方。"],
 "mask": ["S:mask", "Photomask", "光罩", "A glass plate with the chip pattern on it, like a stencil for light.", "畫有晶片圖案的玻璃板，像給光用的模板。"],
 "meeting": ["🤝", "Customer meeting", "客戶會議", "The team talks with customers to learn what they need.", "團隊和客戶開會，了解客戶需要什麼。"],
 "meter": ["⚡", "Power plan", "用電規劃", "Engineers add up how much electricity every part will use.", "工程師把每個零件要用的電加起來。"],
 "mgsi": ["S:mgsi", "Rough silicon", "粗矽", "Silicon that is about 99 percent pure. Good, but not pure enough for chips yet.", "純度大約 99% 的矽，還不夠純，不能做晶片。"],
 "microbump": ["S:microbump", "Micro bumps", "微凸塊", "Thousands of tiny metal bumps under a chip. They carry signals like tiny LEGO studs.", "晶片底下好幾千個小金屬凸塊，像小小的樂高凸點傳送訊號。"],
 "mirror": ["S:mirror", "Super smooth mirror", "超平滑反射鏡", "EUV light cannot pass through glass, so special mirrors bounce the light instead.", "極紫外光穿不過玻璃，所以用特別的鏡子把光反射過去。"],
 "mold": ["S:mold", "Metal mold", "模具", "A strong steel tool that presses metal into the same shape again and again.", "堅固的鋼製工具，一次又一次把金屬壓成一樣的形狀。"],
 "monitor": ["📊", "Monitoring screen", "監控畫面", "Screens show how every machine is doing, day and night.", "螢幕日夜顯示每台機器的狀況。"],
 "nettopo": ["S:nettopo", "Network map", "網路架構圖", "A plan that shows how thousands of servers connect through switches.", "畫出好幾千台伺服器怎麼透過交換器連在一起。"],
 "noc": ["S:noc", "Control room", "監控中心", "People watch big screens that show every rack, all day and night.", "工作人員看著大螢幕，日夜監看每一個機櫃。"],
 "oht": ["S:oht", "Ceiling robot", "天車機器人", "Robots ride on tracks in the ceiling and carry wafer boxes from machine to machine.", "機器人沿著天花板的軌道，把晶圓盒從一台機器送到下一台。"],
 "ops": ["🧑‍💻", "Operations engineer", "維運工程師", "Keeps the service running, updates software and fixes problems.", "讓服務一直正常運作、更新軟體、修理問題。"],
 "pads": ["S:pads", "Gold pads", "金色接點", "Small shiny spots where chips and parts will be soldered on.", "小小亮亮的點，晶片和零件會焊在這裡。"],
 "parts": ["🔩", "Thousands of parts", "好幾千個零件", "Screws, motors, lasers, sensors and computers all go into one machine.", "螺絲、馬達、雷射、感測器和電腦，都要裝進一台機器。"],
 "pattern": ["S:pattern", "Paint pattern", "感光液圖案", "Lines of paint left on the wafer. They protect the parts that should stay.", "留在晶圓上的一條條感光液，保護要留下來的地方。"],
 "pcblayout": ["S:pcblayout", "Board layout", "電路板 Layout", "A map of where each chip sits and where every copper road goes on the board.", "畫出每顆晶片放哪裡、每條銅線怎麼走的地圖。"],
 "phone": ["📱", "App", "App", "The app on a phone or computer that people use.", "大家在手機或電腦上用的 App。"],
 "pipes": ["S:pipes", "Water pipes", "水管", "Blue pipes bring cool liquid in. Red pipes take warm liquid out.", "藍色水管送冷水進來，紅色水管把熱水帶走。"],
 "plane": ["✈️", "Cargo plane", "貨機", "Planes fly the boxes to factories around the world.", "用飛機把箱子送到世界各地的工廠。"],
 "polisher": ["S:polisher", "Polishing machine", "拋光機", "It rubs the wafer on a soft spinning pad until it shines like a mirror.", "把晶圓放在軟軟轉動的墊子上磨，磨到像鏡子一樣亮。"],
 "polysi": ["S:polysi", "Super pure silicon", "超純多晶矽", "Shiny chunks of silicon that are 99.999999999 percent pure.", "亮亮的矽塊，純度 99.999999999%。"],
 "probecard": ["S:probecard", "Probe card", "探針卡", "Very thin needles touch each chip on the wafer to test if it works.", "很細的探針碰晶圓上的每顆晶片，測試能不能用。"],
 "psu": ["S:psu", "Power supply", "電源供應器", "It changes wall power into steady DC power. Parts on the board then make the tiny voltage chips need.", "把牆上的電轉成穩定的直流電，板子上的零件再把它變成晶片要的小電壓。"],
 "puller": ["S:puller", "Crystal puller", "長晶爐", "A tall machine that slowly turns and pulls the crystal up out of the melted silicon.", "高高的機器，一邊轉一邊慢慢把晶棒從熔化的矽裡拉上來。"],
 "punch": ["S:punch", "Punch press", "沖床", "A heavy machine that punches holes and bends metal with great force.", "很重的機器，用很大的力量打洞、彎金屬。"],
 "rack": ["S:rack", "Server rack", "伺服器機櫃", "A tall cabinet filled with server trays, switches and power shelves.", "高高的櫃子，裝滿伺服器托盤、交換器和電源架。"],
 "rail": ["S:rail", "Slide rail", "滑軌", "Rails let a heavy server slide in and out like a drawer.", "讓很重的伺服器像抽屜一樣拉進拉出。"],
 "reflow": ["S:reflow", "Reflow oven", "回焊爐", "A long hot oven that melts the solder so every part sticks to the board.", "長長的熱爐，把錫融化，讓每個零件黏在板子上。"],
 "row": ["S:row", "Row of racks", "一排機櫃", "Racks stand side by side in long, neat rows.", "機櫃一個挨著一個，排成長長整齊的一排。"],
 "safetytest": ["🧑‍🔬", "Safety tester", "AI 安全測試員", "Testers ask tricky questions to make sure the AI is kind, honest and careful.", "用很難的問題測試，確定 AI 友善、誠實又小心。"],
 "sand": ["S:sand", "Quartz sand", "石英砂", "Sand made of quartz. Quartz has lots of silicon in it.", "石英做的沙，裡面有很多矽。"],
 "schematic": ["S:schematic", "Circuit diagram", "電路圖", "A drawing that shows how every chip and part connects.", "畫出每顆晶片和零件怎麼連接的圖。"],
 "scope": ["S:scope", "Oscilloscope", "示波器", "A tool that draws electric signals as wavy lines, so engineers can see them.", "把電訊號畫成波浪線，讓工程師看得到。"],
 "seed": ["S:seed", "Seed crystal", "晶種", "A tiny perfect crystal. The big crystal grows from it, copying its pattern.", "一小塊完美的晶體，大晶棒會照著它的排列長出來。"],
 "sem": ["S:sem", "Electron microscope", "電子顯微鏡", "A super microscope that uses electrons instead of light to see tiny mistakes.", "用電子代替光的超級顯微鏡，看得到超小的錯誤。"],
 "shaker": ["S:shaker", "Shake table", "震動台", "A table that shakes products, like a bumpy truck ride, to test them.", "像坐在顛簸的卡車上一樣搖晃產品來測試。"],
 "sheet": ["S:sheet", "Metal sheet", "金屬板", "Flat sheets of steel or aluminum, ready to be cut and bent.", "平平的鋼板或鋁板，準備切割和彎折。"],
 "shield": ["🛡️", "Safety test", "安規測試", "Tests that make sure a product will not shock anyone or catch fire.", "確定產品不會電到人、不會起火的測試。"],
 "siemens": ["S:siemens", "Purifying reactor", "純化反應爐", "Silicon is turned into a gas, cleaned, then grown back onto hot rods. This is called the Siemens process.", "把矽變成氣體洗乾淨，再讓它長回熱熱的矽棒上，這叫做西門子法。"],
 "signal": ["S:signal", "Signal check", "訊號檢查", "A picture of a fast signal. A wide open \"eye\" means the signal is clean.", "快速訊號的圖，中間的「眼睛」張得越開，訊號越乾淨。"],
 "signoff": ["✅", "Final check", "簽核檢查", "Tools check timing, power and thousands of drawing rules before the chip is made.", "做晶片前，用工具檢查速度、用電和好幾千條繪圖規則。"],
 "simulator": ["S:simulator", "Simulator", "模擬器", "A computer pretends to be the chip and runs tests to find mistakes.", "用電腦假裝自己是晶片，跑測試找錯誤。"],
 "smt": ["S:smt", "Pick-and-place machine", "貼片機", "A fast robot that picks up tiny parts and places them on the board.", "超快的機器手臂，把小零件夾起來放到板子上。"],
 "spec": ["📋", "Spec sheet", "規格書", "A list of everything the product must do, like a wish list with numbers.", "寫下產品要做到的每件事，像一張有數字的願望清單。"],
 "stencil": ["S:stencil", "Solder paste printer", "錫膏印刷機", "It spreads sticky solder paste onto the board through a metal stencil.", "透過金屬鋼板，把黏黏的錫膏刷到板子上。"],
 "substrate": ["S:substrate", "IC substrate", "IC 載板", "A small, many-layer board under the chips. It spreads their wires out to the big server board.", "晶片下面的小型多層板，把細細的線路接到大主機板。"],
 "support": ["🎧", "Customer support", "客服", "Helpers answer questions and help customers use the service.", "回答問題，幫客戶學會使用服務。"],
 "switch": ["S:switch", "Network switch", "網路交換器", "Like a traffic officer for data. It sends each message to the right server.", "像資料的交通警察，把每個訊息送到對的伺服器。"],
 "target": ["🎯", "Goal", "目標", "The problem the team wants the AI to help with.", "團隊希望 AI 幫忙解決的問題。"],
 "testboard": ["S:testboard", "Test board", "測試板", "A board that holds a new chip so engineers can turn it on and test it.", "放新晶片的板子，讓工程師可以開機測試。"],
 "tester": ["S:tester", "Test machine", "測試機", "It sends signals into chips and checks every answer, speed and temperature.", "把訊號送進晶片，檢查每個答案、速度和溫度。"],
 "thermalcam": ["S:thermalcam", "Heat camera", "熱像儀", "A camera that shows heat as colors. Red and yellow mean very hot.", "把熱變成顏色的相機，紅色和黃色代表很燙。"],
 "tim": ["S:tim", "Heat paste", "導熱膏", "A thin layer that fills tiny air gaps so heat can move out of the chip.", "薄薄一層，填滿小縫隙，讓熱可以從晶片傳出去。"],
 "tinlaser": ["S:tinlaser", "EUV light source", "極紫外光光源", "A strong laser hits tiny drops of tin, and they glow with EUV light.", "強力雷射打中小小的錫滴，錫滴就發出極紫外光。"],
 "tower": ["S:tower", "Power lines", "輸電線", "Big power lines bring huge amounts of electricity to the data center.", "大電線把很多很多電送到資料中心。"],
 "traffic": ["S:traffic", "Test traffic", "測試流量", "Lots of fake data is sent to check that nothing gets lost or slow.", "送很多假的資料，確定沒有東西掉了或變慢。"],
 "transceiver": ["S:transceiver", "Optical module", "光收發模組", "It turns electric signals into light and back again, so data can travel in fiber.", "把電訊號變成光，再變回來，讓資料可以在光纖裡跑。"],
 "tray": ["S:tray", "Server tray", "伺服器托盤", "A metal box that slides into the rack like a drawer. Inside are the boards, AI chips, CPUs, memory, SSDs, network cards and cooling.", "像抽屜一樣、可以推進機櫃的金屬機箱，裡面裝著電路板、AI 晶片、CPU、記憶體、固態硬碟、網路卡和散熱零件。"],
 "trench": ["S:trench", "Tiny trenches", "微小溝槽", "After etching, tiny walls and trenches are left, much smaller than a germ.", "蝕刻以後留下的小牆和小溝，比細菌還小很多。"],
 "truck": ["🚚", "Truck", "卡車", "Trucks, ships and planes deliver the racks.", "用卡車、船和飛機運送機櫃。"],
 "tsv": ["S:tsv", "Through-silicon vias (TSV)", "矽穿孔", "Tiny copper-filled holes that go straight through a chip, like elevators for signals.", "穿過晶片、填滿銅的小洞，像訊號坐的電梯。"],
 "underfill": ["S:underfill", "Underfill glue", "底部填充膠", "Special glue that flows under the chip and keeps the tiny bumps from cracking.", "流進晶片底下的特別膠，保護小凸塊不會裂開。"],
 "upw": ["S:upw", "Ultrapure water", "超純水", "Water so clean that almost nothing else is in it. It washes wafers and chips.", "乾淨到幾乎沒有其他東西的水，用來洗晶圓和晶片。"],
 "wafer": ["S:wafer", "Wafer", "晶圓", "A thin, round slice of silicon. A 12-inch wafer is about as big as a large pizza.", "薄薄圓圓的矽片。12 吋晶圓大約跟大披薩一樣大。"],
 "wafermap": ["S:wafermap", "Wafer map", "晶圓測試圖", "A map that shows which chips passed the test (green) and which did not (red).", "顯示哪些晶片通過測試（綠色）、哪些沒過（紅色）的地圖。"],
 "water": ["S:upw", "Cooling water", "冷卻水", "Water helps carry the heat out of the building.", "水幫忙把熱帶出大樓。"],
 "wiresaw": ["S:wiresaw", "Diamond wire saw", "鑽石線鋸", "Many thin wires with diamond dust cut a crystal into hundreds of slices at once.", "很多條沾了鑽石粉的細線，一次把晶棒切成好幾百片。"],
 "yield": ["📈", "Yield report", "良率報表", "It shows how many products came out good. Higher is better.", "顯示有多少產品是好的，越高越好。"]
};
