/* 【techpark/techpark.js】科技園區：畫面和點擊 */
let tcSel = null, tcOrd = null;
function tclN(n, x, y) { return `<g class="tcln"><circle cx="${x}" cy="${y}" r="8"/><text x="${x}" y="${y + 3.5}">${n}</text></g>`; }
function tclBoard() {
  let s = `<text class="tclh" x="180" y="10">Back of the tray 托盤背面</text><rect x="4" y="14" width="352" height="222" rx="8" fill="#37474f" stroke="#90a4ae" stroke-width="2"/><rect x="8" y="16" width="344" height="15" rx="3" fill="#263238"/>`;
  [17, 173, 187, 343].forEach(x => { s += `<rect x="${x - 6}" y="17" width="12" height="13" rx="2" fill="#ab47bc"/>`; });
  s += `<rect x="40" y="17" width="66" height="13" rx="2" fill="#f9a825"/><text class="tclt sm" x="73" y="26" style="fill:#3e2723">⚡ Power 電源</text>`;
  s += `<rect x="232" y="17" width="66" height="13" rx="2" fill="#29b6f6"/><text class="tclt sm" x="265" y="26" style="fill:#01579b">💧 Water 水管</text>`;
  s += `<text class="tclt sm" x="140" y="26" style="fill:#e1bee7">NVLink</text><text class="tclt sm" x="212" y="26" style="fill:#e1bee7">NVLink</text>`;
  [14, 184].forEach(x => {
    const y = 38;
    s += `<rect x="${x}" y="${y}" width="162" height="130" rx="6" fill="#1b5e20" stroke="#66bb6a" stroke-width="1.5"/>`;
    s += `<rect x="${x + 10}" y="${y + 14}" width="34" height="24" rx="2" fill="#1565c0"/><text class="tclt sm" x="${x + 27}" y="${y + 29}">LPDDR5X</text>`;
    s += `<rect x="${x + 118}" y="${y + 14}" width="34" height="24" rx="2" fill="#1565c0"/><text class="tclt sm" x="${x + 135}" y="${y + 29}">LPDDR5X</text>`;
    s += `<rect x="${x + 50}" y="${y + 12}" width="62" height="28" rx="3" fill="#90a4ae"/><text class="tclt" x="${x + 81}" y="${y + 29}" style="fill:#263238">Grace CPU</text>`;
    s += `<path d="M${x + 66} ${y + 40} L${x + 36} ${y + 64} M${x + 96} ${y + 40} L${x + 126} ${y + 64}" stroke="#76ff03" stroke-width="3"/><text class="tclt sm" x="${x + 81}" y="${y + 57}" style="fill:#ccff90">NVLink-C2C</text>`;
    [x + 8, x + 84].forEach(gx => {
      const gy = y + 64;
      s += `<rect x="${gx}" y="${gy}" width="70" height="50" rx="4" fill="#263238"/>`;
      [0, 1].forEach(r => { s += `<rect x="${gx + 3}" y="${gy + 6 + r * 20}" width="9" height="17" rx="1" fill="#8d6e63"/><rect x="${gx + 58}" y="${gy + 6 + r * 20}" width="9" height="17" rx="1" fill="#8d6e63"/>`; });
      s += `<rect x="${gx + 15}" y="${gy + 8}" width="40" height="34" rx="2" fill="#ffb300"/><text class="tclt sm" x="${gx + 35}" y="${gy + 24}" style="fill:#3e2723">Blackwell</text><text class="tclt sm" x="${gx + 35}" y="${gy + 34}" style="fill:#3e2723">GPU</text>`;
      s += `<rect x="${gx + 13}" y="${gy + 6}" width="44" height="38" rx="3" fill="#4fc3f7" fill-opacity=".2" stroke="#4fc3f7" stroke-width="1.5"/>`;
    });
    s += `<rect x="${x + 48}" y="${y + 10}" width="66" height="32" rx="3" fill="#4fc3f7" fill-opacity=".2" stroke="#4fc3f7" stroke-width="1.5"/>`;
    s += `<path d="M${x + 8} ${y + 89} H${x + 3} V31 M${x + 154} ${y + 89} H${x + 159} V31" fill="none" stroke="#ab47bc" stroke-width="2.5"/>`;
    s += `<text class="tclt sm" x="${x + 81}" y="${y + 125}" style="fill:#c8e6c9">GB200 superchip 超級晶片</text>`;
  });
  s += `<path d="M30 173 H330 M95 168 V173 M265 168 V173" stroke="#b0bec5" stroke-width="2"/><rect x="166" y="167" width="28" height="11" rx="2" fill="#37474f"/><text class="tclt sm" x="180" y="175" style="fill:#eceff1">PCIe</text>`;
  [14, 66, 118, 170].forEach(x => { s += `<path d="M${x + 24} 173 V179" stroke="#b0bec5" stroke-width="2"/><rect x="${x}" y="179" width="48" height="22" rx="2" fill="#0d47a1"/><text class="tclt sm" x="${x + 24}" y="189">CX-7</text><text class="tclt sm" x="${x + 24}" y="198">400G</text>`; });
  [228, 290].forEach(x => { s += `<path d="M${x + 28} 173 V179" stroke="#b0bec5" stroke-width="2"/><rect x="${x}" y="179" width="56" height="22" rx="2" fill="#6a1b9a"/><text class="tclt sm" x="${x + 28}" y="189">BlueField-3</text><text class="tclt sm" x="${x + 28}" y="198">DPU</text>`; });
  [14, 44, 74, 104].forEach(x => { s += `<rect x="${x}" y="207" width="26" height="22" rx="2" fill="#212121" stroke="#757575"/><text class="tclt sm" x="${x + 13}" y="221">E1.S</text>`; });
  s += `<rect x="134" y="207" width="26" height="22" rx="2" fill="#212121" stroke="#757575"/><text class="tclt sm" x="147" y="221">M.2</text>`;
  s += `<rect x="168" y="207" width="44" height="22" rx="2" fill="#263238" stroke="#78909c"/><text class="tclt" x="190" y="221">BMC</text>`;
  [250, 282, 314].forEach(x => { s += `<circle cx="${x}" cy="218" r="10" fill="#263238" stroke="#b0bec5" stroke-width="1.5"/><path d="M${x} 210 Q${x + 5} 216 ${x} 218 Q${x - 5} 220 ${x} 226 M${x - 8} 218 Q${x - 2} 213 ${x} 218 Q${x + 2} 223 ${x + 8} 218" fill="none" stroke="#b0bec5" stroke-width="1.5"/>`; });
  s += `<text class="tclt sm" x="180" y="252" style="fill:#b0bec5">Block diagram based on the NVIDIA GB200 NVL72 compute tray</text><text class="tclt sm" x="180" y="265" style="fill:#b0bec5">方塊圖：參考 NVIDIA GB200 NVL72 公版運算托盤</text>`;
  s += tclN(1, 64, 50) + tclN(2, 24, 52) + tclN(3, 22, 102) + tclN(4, 40, 86) + tclN(5, 325, 108) + tclN(6, 17, 37) + tclN(7, 14, 179) + tclN(8, 225, 190) + tclN(9, 14, 207) + tclN(10, 168, 207) + tclN(11, 236, 208) + tclN(12, 40, 16);
  return s;
}
function tclRack() {
  let s = `<text class="tclh" x="110" y="12">Front 正面</text><text class="tclh" x="275" y="12">Back 背面</text><g transform="translate(0,18)">`;
  s += `<rect x="40" y="0" width="140" height="300" rx="5" fill="#37474f"/><rect x="48" y="6" width="124" height="288" fill="#1c262b"/>`;
  const row = (y, h, c, t, led) => `<rect x="50" y="${y}" width="120" height="${h}" rx="2" fill="${c}"/>${t ? `<text class="tclt sm" x="104" y="${y + h / 2 + 3}">${t}</text>` : ''}${led ? `<circle cx="160" cy="${y + h / 2}" r="2" fill="#76ff03"/>` : ''}`;
  s += row(8, 12, '#1e88e5', 'Network 網路', 1);
  s += row(22, 12, '#f9a825', 'Power 電源', 0) + row(36, 12, '#f9a825', 'Power 電源', 0);
  let y = 52; for (let i = 0; i < 8; i++) { s += row(y, 11, '#546e7a', 'AI tray 運算托盤', 1); y += 13; }
  for (let i = 0; i < 3; i++) { s += row(y, 11, '#8e24aa', 'Link 互連', 1); y += 13; }
  for (let i = 0; i < 7; i++) { s += row(y, 11, '#546e7a', 'AI tray 運算托盤', 1); y += 13; }
  s += row(y, 12, '#f9a825', 'Power 電源', 0); y += 14; s += row(y, 12, '#f9a825', 'Power 電源', 0);
  s += `<circle cx="55" cy="304" r="5" fill="#212121"/><circle cx="165" cy="304" r="5" fill="#212121"/>`;
  s += `<rect x="205" y="0" width="140" height="300" rx="5" fill="#37474f"/><rect x="213" y="6" width="124" height="288" fill="#1c262b"/>`;
  s += `<rect x="271" y="8" width="9" height="284" fill="#ff8f00"/><rect x="225" y="8" width="8" height="284" fill="#29b6f6"/><rect x="318" y="8" width="8" height="284" fill="#ef5350"/>`;
  for (let i = 0; i < 18; i++) { const yy = 56 + i * 13; s += `<path d="M233 ${yy} H250" stroke="#29b6f6" stroke-width="2"/><path d="M300 ${yy} H318" stroke="#ef5350" stroke-width="2"/><rect x="250" y="${yy - 4}" width="50" height="8" rx="2" fill="#455a64"/>`; }
  for (let i = 0; i < 6; i++) s += `<path d="M${255 + i * 8} ${70 + i * 30} C ${240 + i * 9} 40, ${260 + i * 5} 20, ${258 + i * 6} 8" fill="none" stroke="${i % 2 ? '#ab47bc' : '#fdd835'}" stroke-width="1.5" opacity=".9"/>`;
  s += `<circle cx="330" cy="290" r="3" fill="#ff1744"/><circle cx="220" cy="290" r="3" fill="#ff1744"/>`;
  s += tclN(1, 44, 14) + tclN(2, 44, 80) + tclN(3, 44, 168) + tclN(4, 44, 30) + tclN(5, 276, 2) + tclN(6, 229, 2) + tclN(7, 262, 20) + tclN(9, 185, 150) + tclN(10, 336, 280);
  s += `</g><rect x="40" y="330" width="305" height="36" rx="6" fill="#0277bd"/><text class="tclt" x="192" y="352">CDU cooling unit next to the racks 冷卻液分配器</text><path d="M229 318 V330 M322 318 V330" stroke="#29b6f6" stroke-width="5"/>` + tclN(8, 48, 334);
  return s;
}
function tclRoom() {
  let s = `<rect x="0" y="0" width="360" height="300" fill="#e8f5e9" rx="10"/>`;
  [60, 105, 150].forEach(x => s += `<circle cx="${x}" cy="22" r="15" fill="#b3e5fc" stroke="#0288d1"/><text x="${x}" y="27" text-anchor="middle" font-size="13">❄️</text>`);
  s += `<text class="tclt" x="262" y="26" style="fill:#01579b">Cooling towers 冷卻水塔</text>`;
  s += `<rect x="12" y="44" width="262" height="246" rx="4" fill="#eceff1" stroke="#607d8b" stroke-width="2"/>`;
  s += `<path d="M14 22 H45 M14 22 V232 H30" fill="none" stroke="#0288d1" stroke-width="3" stroke-dasharray="5 3"/>`;
  const aisle = (y, h, hot) => `<rect x="24" y="${y}" width="170" height="${h}" fill="${hot ? '#ffcdd2' : '#bbdefb'}"/><text class="tclt sm" x="109" y="${y + h / 2 + 3}" style="fill:${hot ? '#b71c1c' : '#0d47a1'}">${hot ? '🔥 Hot aisle 熱通道' : '❄️ Cold aisle 冷通道'}</text>`;
  const racks = (y, up) => { let r = ''; for (let i = 0; i < 10; i++) r += `<rect x="${26 + i * 17}" y="${y}" width="15" height="16" rx="1" fill="#37474f"/><rect x="${26 + i * 17}" y="${up ? y : y + 13}" width="15" height="3" fill="#90caf9"/>`; return r; };
  s += aisle(52, 16, 1) + racks(68, 0) + aisle(84, 24, 0) + racks(108, 1) + aisle(124, 16, 1) + racks(140, 0) + aisle(156, 24, 0) + racks(180, 1) + aisle(196, 16, 1);
  s += `<path d="M24 52 H194 M24 68 H194 M24 124 H194 M24 140 H194 M24 196 H194 M24 212 H194" stroke="#c62828" stroke-width="1.2"/>`;
  s += `<rect x="24" y="222" width="170" height="20" rx="3" fill="#4fc3f7"/><text class="tclt sm" x="109" y="235" style="fill:#01579b">CDU + cooling units 冷卻設備</text>`;
  s += `<rect x="24" y="250" width="170" height="32" rx="3" fill="#cfd8dc"/><text class="tclt sm" x="109" y="269" style="fill:#37474f">Loading dock 進貨區（機櫃從這裡進來）</text>`;
  const room = (y, h, t, c) => `<rect x="202" y="${y}" width="66" height="${h}" rx="3" fill="${c}"/><text class="tclt sm" x="235" y="${y + h / 2 + 3}" style="fill:#263238">${t}</text>`;
  s += room(52, 50, '🔋 UPS', '#fff59d') + room(108, 50, '🌐 Network', '#c5cae9') + room(164, 50, '👀 Control', '#c8e6c9') + room(220, 62, '🔐 Entry', '#ffe0b2');
  s += `<rect x="284" y="52" width="66" height="50" rx="4" fill="#ffecb3" stroke="#ff8f00"/><text x="317" y="76" text-anchor="middle" font-size="16">⚡</text><text class="tclt sm" x="317" y="94" style="fill:#e65100">Substation</text>`;
  s += `<rect x="284" y="112" width="66" height="50" rx="4" fill="#d7ccc8" stroke="#5d4037"/><text x="317" y="136" text-anchor="middle" font-size="16">🛢️</text><text class="tclt sm" x="317" y="154" style="fill:#3e2723">Generators</text>`;
  s += `<path d="M284 77 H268 M284 137 H277 V90 H268" fill="none" stroke="#ff8f00" stroke-width="3"/>`;
  [[170, 60], [186, 132], [34, 204]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="3" fill="#ff1744"/>`);
  s += tclN(1, 30, 96) + tclN(2, 30, 60) + tclN(3, 188, 76) + tclN(4, 188, 232) + tclN(5, 262, 58) + tclN(6, 344, 118) + tclN(7, 344, 58) + tclN(8, 262, 114) + tclN(9, 186, 148) + tclN(10, 262, 170) + tclN(11, 262, 226) + tclN(12, 178, 10);
  return s;
}
const TCLOOK = {
  board: { e: '🟩', t: ['Inside one AI compute tray', '一台 AI 運算托盤裡有什麼'], vb: '0 0 360 272', svg: tclBoard,
    items: [["🧠", "Grace CPU", "Grace 中央處理器", "The boss chip. It runs the tray and gives work to the AI chips. One tray has 2.", "老闆晶片，管理整台托盤、把工作分給 AI 晶片。一台托盤有 2 顆。"],
      ["📏", "LPDDR5X memory", "LPDDR5X 記憶體", "The CPU's memory. It sits right next to the CPU, not in plug-in memory sticks.", "CPU 用的記憶體，緊緊放在 CPU 旁邊，不是插上去的記憶體條。"],
      ["🚀", "Blackwell GPU with HBM3E", "Blackwell AI 晶片和 HBM3E 記憶體", "They do the huge AI math. Super fast HBM memory is packed right beside each chip. One tray has 4.", "負責超大量的 AI 計算，旁邊緊貼著超快的 HBM 記憶體。一台托盤有 4 顆。"],
      ["🔗", "NVLink-C2C", "NVLink-C2C 晶片直連", "A super fast chip-to-chip link. It joins 1 CPU and 2 AI chips into one GB200 superchip.", "超快的晶片對晶片連線，把 1 顆 CPU 和 2 顆 AI 晶片連成一顆 GB200 超級晶片。"],
      ["💧", "Cold plates", "水冷板", "Liquid flows through metal plates on the CPUs and AI chips. Pipes at the back join the rack's water lines.", "液體流過蓋在 CPU 和 AI 晶片上的金屬板，背面的水管接到機櫃的水路。"],
      ["🟣", "NVLink connectors", "NVLink 連接器", "Plugs at the back of the tray. They link the AI chips to the NVLink switch trays, so all 72 AI chips in the rack work like one.", "在托盤背面的插座，把 AI 晶片接到 NVLink 交換托盤，讓整櫃 72 顆 AI 晶片像一台電腦一樣合作。"],
      ["🌐", "ConnectX-7 network cards", "ConnectX-7 網路卡", "Four 400G network cards connect this tray to AI chips in other racks.", "4 張 400G 網路卡，把這台托盤連到其他機櫃的 AI 晶片。"],
      ["🛡️", "BlueField-3 DPU", "BlueField-3 DPU 資料處理器", "Two smart network cards for storage and management. They take extra work off the CPU.", "2 張聰明的網路卡，負責儲存和管理用的網路，幫 CPU 分擔工作。"],
      ["💾", "SSDs", "固態硬碟", "Four E1.S drives keep data close by. A small M.2 drive starts the system.", "4 個 E1.S 硬碟就近存放資料，另一個小小的 M.2 硬碟用來開機。"],
      ["🛂", "Manager chip, BMC", "管理晶片 BMC", "It watches heat, power and fans, and lets engineers fix the tray from far away.", "看著溫度、電源和風扇，讓工程師在遠方也能管理托盤。"],
      ["🌀", "Fans", "風扇", "Some parts are cooled by air, so small fans blow through the tray too.", "有些零件用空氣散熱，所以托盤裡也有小風扇。"],
      ["⚡", "Power from the bus bar", "電源（匯流排供電）", "Power shelves send about 50 volts through a copper bus bar at the back. Power parts on the boards turn it into the tiny power chips need.", "電源架把大約 50 伏特的電，經過背面的銅匯流排送進來，板子上的供電零件再把它變成晶片要用的小電壓。"]] },
  rack: { e: '🗄️', t: ['Inside one AI rack', '一個 AI 機櫃裡有什麼'], vb: '0 0 360 372', svg: tclRack,
    items: [['🔀', 'Network switch at the top', '最上面的網路交換器', 'It links the trays to the control network. Fast AI cables go to big switches in other racks.', '把托盤接到管理用的網路；跑 AI 的快速線路，接到其他機櫃的大交換器。'],
      ['🖥️', 'AI server trays', 'AI 運算托盤', 'Each tray holds boards with AI chips and CPUs.', '每一層托盤裡，都有放著 AI 晶片和 CPU 的板子。'],
      ['🔗', 'Chip link trays', '晶片互連交換托盤', 'They join all the AI chips in the rack into one giant computer.', '把整櫃的 AI 晶片連成一台超大的電腦。'],
      ['🔋', 'Power shelves', '電源架', 'They change power from the building into power for the trays.', '把大樓的電，轉換成托盤要用的電。'],
      ['⚡', 'Power rail on the back', '背面的電軌（匯流排）', 'A thick copper bar carries power to every tray.', '一根粗粗的銅條，把電送到每一層托盤。'],
      ['💧', 'Water pipes', '冷卻水管', 'Cold water goes in on one side. Warm water comes out on the other side.', '一邊送進冷水，另一邊流出變熱的水。'],
      ['🧵', 'Cables', '線材', 'Thousands of cables carry data between the trays.', '好幾千條線，在托盤之間傳資料。'],
      ['🌀', 'C D U cooling unit', '冷卻液分配器 CDU', 'It pumps cool water to the racks and takes the heat away.', '把冷水打進機櫃，再把熱帶走。'],
      ['🧱', 'Rack frame, doors and wheels', '機櫃框架、門和輪子', 'A strong steel frame holds everything. Wheels help roll it in.', '堅固的鋼架撐住所有東西，輪子方便推進機房。'],
      ['🚨', 'Sensors', '感測器', 'They warn people about heat, smoke or water leaks.', '溫度太高、冒煙或漏水時，會馬上警告大家。']] },
  room: { e: '🏢', t: ['How racks are arranged in a data center', '資料中心的機櫃怎麼擺'], vb: '0 0 360 300', svg: tclRoom,
    items: [['❄️', 'Cold aisle', '冷通道', 'The fronts of two rows face each other. Servers breathe in cool air here.', '兩排機櫃的正面對著彼此，伺服器從這裡吸進冷空氣。'],
      ['🔥', 'Hot aisle', '熱通道', 'Hot air comes out of the backs. Walls keep it from mixing with cool air.', '熱風從機櫃後面吹出來，用牆圍起來，不讓它跟冷風混在一起。'],
      ['🗄️', 'Rows of racks', '一排一排的機櫃', 'Racks stand side by side in long rows. Two rows face the same cold aisle.', '機櫃肩並肩站成長長一排，兩排的正面對著同一條冷通道。'],
      ['🌀', 'Cooling units', '冷卻設備', 'They cool the water and air for the whole room.', '幫整個機房的水和空氣降溫。'],
      ['🔋', 'U P S batteries', 'UPS 不斷電電池', 'If the power goes out, batteries keep everything on for a few minutes.', '停電時，電池讓所有機器繼續撐幾分鐘。'],
      ['🛢️', 'Backup generators', '備用發電機', 'They start in seconds and make power for a long time.', '幾秒鐘就能啟動，可以發電很久。'],
      ['⚡', 'Substation', '變電站', 'It brings in very strong power from the power company.', '把電力公司送來的超強電接進來。'],
      ['🌐', 'Network room', '網路機房', 'Internet cables from outside come in here.', '外面來的網路線，從這裡接進資料中心。'],
      ['🧯', 'Fire safety', '消防設備', 'Smoke detectors warn early. Special gas or careful sprinklers put out fires.', '煙霧偵測器提早警告，再用特殊氣體或特別的灑水系統滅火。'],
      ['👀', 'Control room', '監控中心', 'People watch every rack on big screens, day and night.', '工作人員白天晚上都在大螢幕前看著每個機櫃。'],
      ['🔐', 'Security entry', '門禁入口', 'Cards, cameras and guards let only allowed people in.', '用門禁卡、監視器和保全，只讓被允許的人進來。'],
      ['🏭', 'Cooling towers', '冷卻水塔', 'Outside, they send the heat into the air.', '在戶外把熱散到空氣中。']] } };
function tcLookHtml(keys) {
  if (!keys) return '';
  return `<h3>🔎 What is inside? <span class="zh">裡面有什麼？</span></h3>` + keys.map(k => { const L = TCLOOK[k];
    return `<div class="tclook"><div class="tclhead"><b>${L.e}</b><strong>${esc(L.t[0])}<span class="zb">${L.t[1]}</span></strong>${tcSay('tcl_' + k, L.t[0])}</div><svg class="tclsvg" viewBox="${L.vb}" role="img" aria-label="${esc(L.t[0])}">${L.svg()}</svg><ol class="tclist">${L.items.map((it, i) => `<li><em>${i + 1}</em><b>${it[0]}</b><div><strong>${esc(it[1])}</strong> <span class="zh">${it[2]}</span><p>${esc(it[3])}<span class="zb">${it[4]}</span></p></div>${tcSay(`tcl_${k}_${i}`, it[1] + '. ' + it[3])}</li>`).join('')}</ol></div>`; }).join('');
}
function tcSceneHtml(sc) {
  if (!sc) return '';
  const part = k => { const P = TCP[k]; if (!P) return ''; const ic = P[0].startsWith('S:') ? `<svg viewBox="0 0 64 64" aria-hidden="true">${TCI[P[0].slice(2)] || ''}</svg>` : `<span class="tcpe">${P[0]}</span>`; return `<button class="tcp" data-tcpart="${k}"><i>${ic}</i><b>${esc(P[1])}</b><small>${P[2]}</small></button>`; };
  const h = sc.split(/([> ])/).map(t => t === '>' ? '<span class="tcar">➜</span>' : t === ' ' ? '' : part(t)).join('');
  return `<div class="tcscn">${h}</div><div class="tcpinfo" hidden></div>`;
}
function tcPartClick(b) {
  const k = b.dataset.tcpart, P = TCP[k]; if (!P) return true;
  const li = b.closest('li'), box = li && li.querySelector('.tcpinfo'); S.tap();
  li && li.querySelectorAll('.tcp.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
  if (box) { box.hidden = false; box.innerHTML = `<i>${b.querySelector('i').innerHTML}</i><div><strong>${esc(P[1])} <span class="zh">${P[2]}</span></strong><p>${esc(P[3])}<span class="zb">${P[4]}</span></p></div>`; }
  speak(P[1] + '. ' + P[3], 'tcp_' + k); return true;
}
function tcPh(X, i) { const p = X.phases && X.phases.find(q => q[0] === i); return p ? `<li class="tcph"><b>${p[1]}</b><strong>${esc(p[2])}</strong><span class="zh">${p[3]}</span></li>` : ''; }
function tcQs(X) { return X.qz || X.steps.map((s, i) => i); }
let tcQ = null;
function tcFlowHtml(C) {
  const X = TCX[C[0]]; if (!X) return `<h3>🔁 How the work flows <span class="zh">工作流程</span></h3><ol class="tcflow">${C[8].map((s, i) => `<li><em>${i + 1}</em><b>${s[0]}</b><div><strong>${esc(s[1])}</strong><span class="zb">${s[2]}</span></div>${tcSay(`tcs_${C[0]}_${i}`, s[1])}</li>`).join('')}</ol>`;
  const chip = (a, dir) => { const o = a[3] && tcOf(a[3]); return `<button class="tcio${o ? '' : ' nolink'}"${o ? ` data-tco="${a[3]}"` : ''}><b>${a[0]}</b><span>${esc(a[1])}<small class="zb">${a[2]}</small>${o ? `<i>${dir} ${o[1]} ${esc(o[2])} <span class="zh">${o[3]}</span></i>` : ''}</span></button>`; };
  const job = j => { if (j < 0 || !C[9][j]) return '<span class="tcwho">👥 Everyone helps <span class="zh">大家一起</span></span>'; const J = C[9][j]; return `<span class="tcwho">${J[0]} ${esc(J[1])} <span class="zh">${J[2]}</span></span>`; };
  let h = `<h3>📥 In and out <span class="zh">進來什麼、送出什麼</span></h3><div class="tcinout"><div class="tcin"><small>📥 Comes in <span class="zh">收到</span></small>${X.in.map(a => chip(a, '⬅️ from')).join('')}</div><div class="tcme"><b>${C[1]}</b><span>${esc(C[2])}</span><small class="zb">${C[3]}</small></div><div class="tcout"><small>📤 Goes out <span class="zh">送出</span></small>${X.out.map(a => chip(a, '➡️ to')).join('')}</div></div>`;
  h += `<p class="tctime">⏱️ ${esc(X.time[0])}<span class="zb">${X.time[1]}</span></p>`;
  h += `<h3>🔁 How the work flows, step by step <span class="zh">一步一步的工作流程</span>（${X.steps.length}）</h3><ol class="tcflow big">${X.steps.map((s, i) => `${tcPh(X, i)}<li><div class="tcst"><em>${i + 1}</em><b>${s[0]}</b><div><strong>${esc(s[1])}</strong><span class="zb">${s[2]}</span></div>${tcSay(`tcx_${C[0]}_${i}`, s[1])}</div>${tcSceneHtml(s[7])}<div class="tcdet"><p>${esc(s[3])}<span class="zb">${s[4]}</span></p>${tcSay(`tcxd_${C[0]}_${i}`, s[3])}</div><div class="tcchips">${job(s[5])}<span class="tctool">🛠️ ${s[6]}</span></div></li>`).join('')}</ol>`;
  h += tcLookHtml(X.look);
  h += `<div class="tcfact"><b>💡</b><div><strong>Fun fact <span class="zh">小知識</span></strong><p>${esc(X.fact[0])}<span class="zb">${X.fact[1]}</span></p></div>${tcSay(`tcxf_${C[0]}`, X.fact[0])}</div>`;
  if (!tcQ || tcQ.co !== C[0]) h += `<div class="card"><b>🧩 Put the steps in order <span class="zh">把步驟排好</span></b><p>Can you remember how ${esc(C[2].toLowerCase())} works? Get 2 coins!<span class="zb">記得這家公司的工作流程嗎？排對拿 2 金幣！</span></p><button class="btn" data-tcqgo="${C[0]}">▶️ Start <span class="zh">開始</span></button></div>`;
  else { const got = tcQ.got, S2 = X.steps, Q = tcQs(X); h += `<div class="card" id="tcq"><b>🧩 Put the steps in order <span class="zh">把步驟排好</span> (${got.length}/${Q.length})</b><ol class="tcqdone">${got.map(i => `<li>${S2[i][0]} ${esc(S2[i][1])} <span class="zh">${S2[i][2]}</span></li>`).join('')}</ol>${got.length < Q.length ? `<p class="zb" style="margin:4px 0">What is step ${got.length + 1}? 第 ${got.length + 1} 步是哪一個？</p><div class="tcpool col">${tcQ.pool.filter(i => !got.includes(i)).map(i => `<button data-tcq="${i}"><b>${S2[i][0]}</b>${esc(S2[i][1])}<small class="zb">${S2[i][2]}</small></button>`).join('')}</div>` : `<p>🎉 All in order! <span class="zh">全部排對了！</span></p><button class="btn" data-tcqgo="${C[0]}">🔁 Again <span class="zh">再玩一次</span></button>`}</div>`; }
  return h;
}
function tcqClick(b) {
  if (b.dataset.tcqgo) { S.tap(); const X = TCX[b.dataset.tcqgo]; tcQ = { co: b.dataset.tcqgo, got: [], pool: shuffle(tcQs(X).slice()), paid: tcQ && tcQ.co === b.dataset.tcqgo && tcQ.paid }; openTech(true); speak('Put the steps in order.', 'tcq_go'); document.getElementById('tcq')?.scrollIntoView({ block: 'center' }); return true; }
  if (b.dataset.tcq != null && tcQ) {
    const X = TCX[tcQ.co], i = +b.dataset.tcq, want = tcQ.got.length, Q = tcQs(X);
    if (i === Q[want]) { S.ok(); tcQ.got.push(i); speak(X.steps[i][1], `tcx_${tcQ.co}_${i}`); if (tcQ.got.length === Q.length) { if (!tcQ.paid) { addLed('techq', { coin: 2 }, tcQ.co + ':' + Date.now()); tcQ.paid = true; toast('+2 coins!|拿到 2 金幣！'); } S.win(); confetti(['🏭', '✅', '💰']); } }
    else { S.no(); toast(`Not yet! Step ${want + 1} comes first.|還不是這個喔！先想想第 ${want + 1} 步`); }
    openTech(true); document.getElementById('tcq')?.scrollIntoView({ block: 'nearest' }); return true;
  }
  return false;
}

const tcOf = k => TC.find(c => c[0] === k);
function tcSay(key, en, zh) { return `<button class="btn ghost small" data-asay="${key}" data-en="${esc(en)}" aria-label="Listen">🔊</button>`; }
function openTech(keep) {
  stopRide(); let html = placeHead('🏭', '科技園區', 'Tech park', 'tc_park');
  if (tcSel) {
    const C = tcOf(tcSel), T = TC_TIER.find(t => t[0] === C[4]);
    html += `<div class="row" style="margin-bottom:8px"><button class="btn ghost small" data-tco="">⬅️ All companies <span class="zh">回園區</span></button></div>
      <div class="tccard" style="--c:${T[6]}"><div class="tchead"><b>${C[1]}</b><div><span class="tctier">${T[1]} ${T[2]} ${T[3]}</span><h3>${esc(C[2])} <span class="zh">${C[3]}</span></h3></div>${tcSay('tc_' + C[0], C[2])}</div>
      <div class="wtext">${tcSay('tcw_' + C[0], C[5])}<div><b>${esc(C[5])}</b><span class="zb">${C[6]}</span></div></div>
      <p class="tcreal">🏷️ Real companies like this <span class="zh">真實世界的例子</span>：${esc(C[7])}</p></div>
      ${tcFlowHtml(C)}
      <h3>🧑‍💼 Jobs here <span class="zh">職缺和工作內容</span></h3><div class="tcjobs">${C[9].map((j, i) => `<div class="tcjob"><b>${j[0]}</b><div><button class="tcjt" data-asay="tcj_${C[0]}_${i}" data-en="${esc(j[1])}">${esc(j[1])} 🔊</button><small class="zh">${j[2]}</small><p>${esc(j[3])}<span class="zb">${j[4]}</span></p></div>${tcSay(`tcd_${C[0]}_${i}`, j[3])}</div>`).join('')}</div>
      <p class="lead" style="margin-top:10px">Every company also needs: <span class="zh">每家公司也都需要：</span></p><div class="tcjobs small">${TC_ALL.map((j, i) => `<div class="tcjob"><b>${j[0]}</b><div><button class="tcjt" data-asay="tcg_${i}" data-en="${esc(j[1])}">${esc(j[1])} 🔊</button><small class="zh">${j[2]}</small><p>${esc(j[3])}<span class="zb">${j[4]}</span></p></div></div>`).join('')}</div>`;
    showPlace(html, keep); if (!keep) window.scrollTo(0, 0); return;
  }
  html += `<p class="lead">How is an AI server made? Many companies work together, from sand to smart apps. Tap a company to see its work and jobs!<span class="zb">一台 AI 伺服器是怎麼做出來的？從沙子到聰明的 App，要很多公司一起合作。點一家公司，看它的工作流程和職缺！</span></p>
    <div class="tcpath">${TC_PATH.map((p, i) => `${i ? '<i>➜</i>' : ''}<button data-tco="${p[3]}" data-tcp="${i}"><b>${p[0]}</b><span>${esc(p[1])}</span><small class="zb">${p[2]}</small></button>`).join('')}</div>`;
  html += TC_TIER.map(T => `<div class="tctierbox" style="--c:${T[6]}"><div class="tctt"><b>${T[1]} ${T[2]} <span class="zh">${T[3]}</span></b>${tcSay('tct_' + T[0], T[2] + '. ' + T[4])}<small>${esc(T[4])}<span class="zb">${T[5]}</span></small></div><div class="tcgrid">${TC.filter(c => c[4] === T[0]).map(c => `<button class="tcb" data-tco="${c[0]}"><b>${c[1]}</b><span>${esc(c[2])}</span><small class="zb">${c[3]}</small></button>`).join('')}</div></div>${T[0] !== 'down' ? '<div class="tcdown">⬇️</div>' : ''}`).join('');
  if (!tcOrd) html += `<div class="card"><b>🧩 Make an AI server <span class="zh">做出 AI 伺服器</span></b><p>Tap the steps in order, from sand to AI apps. Get 3 coins!<span class="zb">從沙子到 AI 應用，照順序點每一步，排對拿 3 金幣！</span></p><button class="btn" id="tcOrdGo">▶️ Start <span class="zh">開始</span></button></div>`;
  else { const got = tcOrd.got; html += `<div class="card" id="tcord"><b>🧩 Make an AI server <span class="zh">做出 AI 伺服器</span> (${got.length}/${TC_PATH.length})</b><div class="tctrack">${TC_PATH.map((p, i) => got[i] != null ? `<span class="ok">${p[0]}</span>` : '<span>?</span>').join('')}</div>${got.length < TC_PATH.length ? `<div class="tcpool">${tcOrd.pool.filter(i => !got.includes(i)).map(i => `<button data-tcord="${i}"><b>${TC_PATH[i][0]}</b>${esc(TC_PATH[i][1])}<small class="zb">${TC_PATH[i][2]}</small></button>`).join('')}</div>` : `<p>🎉 You made an AI server! <span class="zh">你做出一台 AI 伺服器了！</span></p><button class="btn" id="tcOrdGo">🔁 Again <span class="zh">再玩一次</span></button>`}</div>`; }
  html += `<p class="lead" style="margin-top:8px">Upstream makes materials and chips. Midstream makes parts. Downstream builds servers and gives AI to people.<span class="zb">上游做材料和晶片，中游做零件，下游組成伺服器，把 AI 送到大家手上。</span></p>`;
  const y = scrollY; showPlace(html, keep); if (keep) scrollTo(0, y);
}
function techClick(b) {
  if (tcqClick(b)) return true;
  if (b.dataset.tcpart) return tcPartClick(b);
  if (b.dataset.tco != null) { S.tap(); tcSel = b.dataset.tco || null; tcQ = null; if (tcSel) { const C = tcOf(tcSel); openTech(); speak(C[2], 'tc_' + C[0]); } else openTech(); return true; }
  if (b.id === 'tcOrdGo') { S.tap(); tcOrd = { got: [], pool: shuffle(TC_PATH.map((p, i) => i)) }; openTech(true); speak('Tap the steps in order, from sand to AI apps.', 'tc_order'); document.getElementById('tcord')?.scrollIntoView({ block: 'center' }); return true; }
  if (b.dataset.tcord != null && tcOrd) {
    const i = +b.dataset.tcord, want = tcOrd.got.length, P = TC_PATH[i];
    if (i === want) { S.ok(); tcOrd.got.push(i); speak(P[1], 'tco_' + i); if (tcOrd.got.length === TC_PATH.length) { addLed('tech', { coin: 3 }); S.win(); confetti(['🖥️', '🤖', '💰']); } }
    else { S.no(); toast(`Not yet! What comes after ${TC_PATH[want - 1] ? TC_PATH[want - 1][1].toLowerCase() : 'the start'}?|還不是這個喔！想想看下一步是什麼`); }
    openTech(true); return true;
  }
  return false;
}
