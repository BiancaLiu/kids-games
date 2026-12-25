/* 【farm/wild.js】野生草原：邀請野生動物、輪流放牧、搖鈴叫回來、觀察筆記 */
// 跟牧場不一樣：野生動物不關、不餵、不拿牠們的蛋和奶。開門讓牠們自己吃草，回來時會帶大自然的小東西，孩子也會認識牠們
// 每一區的草會被吃掉，吃完要讓草休息、換一區放牧（真的牧場也是這樣輪流放牧）
// 存在 world().wild = { own: [動物代號], z: { 區: { g 草剩多少, t 從什麼時候開始長, out: { at, n: [出去的動物] } } }, f: { 動物: 看過幾則筆記 } }
const WD_GRAZE = 60000, WD_REST = 240000, WD_EAT = 25, WD_NOTE = 10; // 放牧 1 分鐘；草從 0 長到滿 4 分鐘；一隻一次吃 25%；第一次看到的筆記給 10 金幣
// [代號, 圖, 中文, 英文, 帶回來的東西]
const WD_ZONES = [['grass', '🌾', '大草原', 'Grassland', 'wg_flower'], ['forest', '🌲', '森林', 'Forest', 'wg_pinecone'], ['wet', '💧', '水邊', 'Wetland', 'wg_reed'], ['snow', '❄️', '北極苔原', 'Tundra', 'wg_cloudberry']];
// [代號, 中文, 英文, 價錢, 區, [[英文, 中文], [英文, 中文]]]；發音：代號.mp3、wf_動物_0.mp3、wf_動物_1.mp3
const WD_ANI = [
 ['wa_kangaroo', '袋鼠', 'Kangaroo', 1200, 'grass', [['A mother kangaroo carries her baby in a pouch.', '袋鼠媽媽把寶寶放在肚子的袋子裡。'], ['Kangaroos rest in the shade and eat grass when it is cool.', '袋鼠熱的時候在樹蔭下休息，涼一點才出來吃草。']]],
 ['wa_zebra', '斑馬', 'Zebra', 1500, 'grass', [['Every zebra has its own stripe pattern.', '每一隻斑馬的條紋都不一樣。'], ['Zebras spend most of the day eating grass.', '斑馬一天大部分的時間都在吃草。']]],
 ['wa_giraffe', '長頸鹿', 'Giraffe', 2200, 'grass', [['The giraffe is the tallest animal on land.', '長頸鹿是陸地上最高的動物。'], ['Its long tongue pulls leaves off tall trees.', '牠用長長的舌頭捲下高高的樹葉來吃。']]],
 ['wa_elephant', '非洲象', 'African elephant', 3000, 'grass', [['The African elephant is the biggest animal on land.', '非洲象是陸地上最大的動物。'], ['It uses its trunk to smell, drink and pick up food.', '牠用鼻子聞味道、吸水，還能捲起食物。']]],
 ['wa_squirrel', '松鼠', 'Squirrel', 800, 'forest', [['Squirrels hide nuts to eat later.', '松鼠會把堅果藏起來，以後再吃。'], ['A big tail helps it keep its balance.', '大大的尾巴能幫牠保持平衡。']]],
 ['wa_muntjac', '山羌', 'Muntjac', 1200, 'forest', [['The muntjac is the smallest deer in Taiwan.', '山羌是台灣最小的鹿。'], ['It makes a sound like a dog barking.', '牠的叫聲很像狗在叫。']]],
 ['wa_sikadeer', '台灣梅花鹿', 'Formosan sika deer', 1500, 'forest', [['The Formosan sika deer comes only from Taiwan.', '台灣梅花鹿是台灣特有的鹿。'], ['Male deer grow new antlers every year.', '公鹿每年都會長出新的鹿角。']]],
 ['wa_blackbear', '台灣黑熊', 'Formosan black bear', 2500, 'forest', [['The Formosan black bear has a white V on its chest.', '台灣黑熊的胸前有白色的 V 字。'], ['It eats leaves, nuts and fruit, and it climbs trees well.', '牠吃葉子、堅果和水果，也很會爬樹。']]],
 ['wa_beaver', '河狸', 'Beaver', 1000, 'wet', [['A beaver’s front teeth never stop growing.', '河狸的門牙會一直長。'], ['Beavers build dams with branches and mud.', '河狸用樹枝和泥巴蓋水壩。']]],
 ['wa_flamingo', '紅鶴', 'Flamingo', 1200, 'wet', [['Flamingos turn pink because of the food they eat.', '紅鶴是因為吃的東西，羽毛才變成粉紅色。'], ['They often stand on one leg.', '牠們常常用一隻腳站著。']]],
 ['wa_capybara', '水豚', 'Capybara', 1500, 'wet', [['The capybara is the biggest rodent in the world.', '水豚是世界上最大的齧齒動物，跟老鼠是親戚。'], ['It is a good swimmer and loves to eat grass.', '牠很會游泳，也很愛吃草。']]],
 ['wa_hippo', '河馬', 'Hippo', 2500, 'wet', [['Hippos stay in the water on hot days.', '天氣熱的時候，河馬會泡在水裡。'], ['At night they walk out to eat grass.', '到了晚上，牠們才走上岸吃草。']]],
 ['wa_arctichare', '北極兔', 'Arctic hare', 800, 'snow', [['The arctic hare has thick white fur in winter.', '北極兔冬天有又厚又白的毛。'], ['It digs in the snow to find plants to eat.', '牠會挖開雪，找下面的植物吃。']]],
 ['wa_snowgoose', '雪雁', 'Snow goose', 1000, 'snow', [['Snow geese fly a very long way every year.', '雪雁每年都要飛很遠很遠的路。'], ['They often fly in a big V shape.', '牠們常常排成大大的 V 字一起飛。']]],
 ['wa_reindeer', '馴鹿', 'Reindeer', 1500, 'snow', [['Both male and female reindeer can grow antlers.', '公的和母的馴鹿都會長角。'], ['Reindeer dig in the snow to find food.', '馴鹿會挖開雪找東西吃。']]],
 ['wa_muskox', '麝牛', 'Musk ox', 2000, 'snow', [['The musk ox has long, thick hair to keep warm.', '麝牛有又長又厚的毛，能保暖。'], ['Musk oxen stand in a circle to protect their babies.', '麝牛會圍成一圈，保護中間的寶寶。']]]
];
const WD_SIZE = { wa_squirrel: 'sm', wa_arctichare: 'sm', wa_beaver: 'sm', wa_snowgoose: 'sm', wa_muntjac: 'md', wa_capybara: 'md', wa_flamingo: 'md', wa_kangaroo: 'md', wa_elephant: 'lg', wa_giraffe: 'lg' }; // 草原上的大小：小的畫小一點
let wdZone = get('kg_wdzone', 'grass'), wdNote = null; if (!WD_ZONES.some(z => z[0] === wdZone)) wdZone = 'grass';
const wdA = k => find(WD_ANI, k), wdOf = w => { const x = (w.wild = w.wild || {}); x.own = x.own || []; x.z = x.z || {}; x.f = x.f || {}; return x; };
const wdZ = (x, z) => (x.z[z] = x.z[z] || { g: 100, t: 0 }), wdOwn = (x, z) => WD_ANI.filter(A => A[4] === z && x.own.includes(A[0]));
const wdGrass = (o, now = Date.now()) => (o.out ? o.g : Math.min(100, o.g + Math.max(0, now - o.t) / WD_REST * 100));
const wdNeed = (x, z) => wdOwn(x, z).length * WD_EAT, wdBack = (o, now = Date.now()) => !!o.out && now - o.out.at >= WD_GRAZE; // 可以搖鈴了
const wdCan = (x, z) => { const o = wdZ(x, z), n = wdNeed(x, z); return n > 0 && !o.out && wdGrass(o) >= n - .01; };
const wdE = A => RNA(A[0]), wdTeach = A => teach({ e: wdE(A), n: A[1], en: A[2], sor: A[0] });
function wdOpen(x, z) { const o = wdZ(x, z), L = wdOwn(x, z); o.g = Math.max(0, wdGrass(o) - wdNeed(x, z)); o.t = Date.now() + WD_GRAZE; o.out = { at: Date.now(), n: L.map(A => A[0]) }; }
function wdRing(w, x, z) { // 回來：每隻帶 1～3 個小東西；有一隻會讓孩子多認識牠一點
  const o = wdZ(x, z), gift = find(WD_ZONES, z)[4], who = o.out.n.map(wdA).filter(Boolean); let n = 0; who.forEach(() => (n += rnd(1, 3)));
  w.pantry[gift] = (w.pantry[gift] || 0) + n; delete o.out;
  const L = who.filter(A => (x.f[A[0]] || 0) < A[5].length), A = L[rnd(0, Math.max(0, L.length - 1))]; let note = null;
  if (A) { const i = x.f[A[0]] || 0; x.f[A[0]] = i + 1; note = { k: A[0], i }; }
  return { gift, n, note };
}
function wdScene(z) { // 每一區的風景
  const T = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-12" width="8" height="18" fill="#7a5230"/><path d="M0 -78 L26 -38 H13 L32 -10 H-32 L-13 -38 H-26Z" fill="#3f8a4a" stroke="#2c6636" stroke-width="2" stroke-linejoin="round"/></g>`;
  const tuft = (L, c) => L.map(([x, y]) => `<path d="M${x} ${y} q-3 -9 -7 -12 M${x} ${y} v-15 M${x} ${y} q3 -9 7 -12" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
  const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="#fff0a8"/><circle cx="${x}" cy="${y}" r="14" fill="#ffd54f"/>`, cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse rx="26" ry="11"/><ellipse cx="-12" cy="-7" rx="13" ry="11"/><ellipse cx="9" cy="-10" rx="15" ry="13"/></g>`;
  const S2 = {
    grass: `<rect width="400" height="240" fill="#ffe3ad"/><rect width="400" height="70" fill="#bfe6f7"/>${sun(340, 42)}${cloud(90, 38)}<path d="M0 100 Q90 66 180 92 T400 84 V240 H0Z" fill="#e8c25e"/><path d="M0 126 Q120 100 240 122 T400 116 V240 H0Z" fill="#c9cf62"/><path d="M64 118 Q66 92 60 74" stroke="#7a5230" stroke-width="7" fill="none"/><path d="M14 70 Q24 48 62 50 Q104 46 112 68 Q92 78 62 74 Q34 80 14 70Z" fill="#6f9a3f" stroke="#4d7029" stroke-width="2"/><path d="M0 178 Q180 160 400 180 V240 H0Z" fill="#a9c653"/>${tuft([[30, 200], [150, 226], [230, 196], [310, 230], [380, 204]], '#7e9c34')}`,
    forest: `<rect width="400" height="240" fill="#cdeef0"/>${cloud(200, 30)}<path d="M0 90 L70 34 L130 84 L210 22 L300 88 L360 46 L400 80 V240 H0Z" fill="#8fbfa8"/>${T(30, 122, 1)}${T(84, 116, .8)}${T(140, 120, 1.05)}${T(262, 118, .9)}${T(316, 122, 1.1)}${T(372, 116, .85)}<path d="M0 118 Q120 100 260 116 T400 112 V240 H0Z" fill="#79b55a"/><path d="M0 180 Q200 162 400 182 V240 H0Z" fill="#5f9f49"/>${tuft([[50, 204], [130, 230], [250, 200], [345, 226]], '#3f7a34')}<g transform="translate(196 214)"><rect x="-4" y="-8" width="8" height="12" rx="3" fill="#f5e6cf"/><path d="M-13 -7 Q0 -24 13 -7Z" fill="#e0533a"/><circle cx="-4" cy="-12" r="2" fill="#fff"/><circle cx="5" cy="-10" r="1.8" fill="#fff"/></g>`,
    wet: `<rect width="400" height="240" fill="#c8ecfb"/>${sun(60, 40)}${cloud(280, 36)}<path d="M0 84 Q100 60 210 80 T400 74 V240 H0Z" fill="#9fcf7c"/><path d="M0 108 Q160 90 400 104 V160 Q200 178 0 160Z" fill="#6cc0de"/><path d="M40 128 h40 M150 118 h50 M270 132 h46 M210 146 h34 M96 148 h30" stroke="#c9f0fb" stroke-width="4" stroke-linecap="round"/><ellipse cx="330" cy="116" rx="17" ry="6" fill="#4f9a4a"/><ellipse cx="116" cy="136" rx="15" ry="5" fill="#4f9a4a"/><circle cx="332" cy="111" r="5" fill="#ff9ec1"/><path d="M0 156 Q190 176 400 154 V240 H0Z" fill="#86c262"/>${[14, 26, 38, 372, 386].map((x, i) => `<path d="M${x} 176 V${112 + i % 2 * 12}" stroke="#6f8f34" stroke-width="3"/><rect x="${x - 4}" y="${98 + i % 2 * 12}" width="8" height="22" rx="4" fill="#8a5a34"/>`).join('')}${tuft([[90, 214], [196, 230], [300, 206]], '#4f8f3c')}`,
    snow: `<rect width="400" height="240" fill="#b9d8f0"/><path d="M0 40 Q120 4 230 40 T400 26 V0 H0Z" fill="#a6ecd0" opacity=".6"/><path d="M0 100 L60 48 L112 92 L176 38 L250 96 L318 52 L400 98 V240 H0Z" fill="#e4eef8" stroke="#a9c0d8" stroke-width="2"/><path d="M60 48 L76 62 L62 66 L46 60Z M176 38 L196 56 L178 62 L160 54Z M318 52 L334 64 L320 68 L304 62Z" fill="#fff"/><path d="M0 116 Q130 98 260 116 T400 110 V240 H0Z" fill="#f6fafd"/><path d="M0 176 Q200 158 400 178 V240 H0Z" fill="#dfe9c9"/><path d="M0 200 Q70 190 130 204 T270 206 T400 200 V240 H0Z" fill="#c8d9a0"/>${tuft([[60, 206], [170, 230], [280, 210], [360, 228]], '#8fa75a')}${[[110, 214], [230, 222], [330, 206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#ffa63d"/><circle cx="${x + 6}" cy="${y + 3}" r="3.5" fill="#ff8f2d"/>`).join('')}${[[40, 60], [130, 30], [210, 70], [300, 24], [370, 64], [90, 96], [260, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}`
  };
  return `<svg class="wbg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${S2[z]}</svg>`;
}
function renderWild() {
  const w = world(), x = wdOf(w), now = Date.now(), Z = find(WD_ZONES, wdZone), o = wdZ(x, wdZone), L = wdOwn(x, wdZone), g = wdGrass(o, now), need = wdNeed(x, wdZone);
  const zs = WD_ZONES.map(z => z[0]), can = zs.filter(z => wdCan(x, z)), back = zs.filter(z => wdBack(wdZ(x, z), now)), outN = zs.filter(z => wdZ(x, z).out).length, seen = Object.values(x.f).reduce((t, n) => t + n, 0), tot = WD_ANI.length * 2;
  setHTML('wildTop', `<div class="wtabs">${WD_ZONES.map(z => { const q = wdZ(x, z[0]), st = wdBack(q, now) ? '🔔' : q.out ? '🌿' : ''; return `<button type="button" data-wz="${z[0]}" aria-pressed="${z[0] === wdZone}"><b>${z[1]}</b>${z[3]}<span class="zh">${z[2]} ${wdOwn(x, z[0]).length}/4</span>${st ? `<i>${st}</i>` : ''}</button>`; }).join('')}</div>${x.own.length ? `<div class="row" style="justify-content:center;margin:8px 0">${back.length ? `<button type="button" class="btn" data-wall="back">🔔 Ring for everyone <span class="zh">全部叫回來</span></button>` : `<button type="button" class="btn green" data-wall="go" ${can.length ? '' : 'disabled'}>🚪 Open every gate <span class="zh">${can.length || !outN ? '全部一起放牧' : '都出去吃草了'}</span></button>`}</div>` : ''}`);
  // 風景只在動物或狀態改變時重畫，走路的動畫才不會每秒從頭開始
  const out = o.out && !wdBack(o, now), key = [wdZone, L.map(A => A[0]).join(), o.out ? o.out.at : 0, wdBack(o, now)].join('|');
  if ($('wildScene').dataset.k !== key) {
    $('wildScene').dataset.k = key;
    $('wildScene').innerHTML = `<div class="wscene">${wdScene(wdZone)}${L.map((A, i) => `<button type="button" class="wani s${i} ${WD_SIZE[A[0]] || ''}${out ? ' go' : ''}" data-wa="${A[0]}" aria-label="${A[2]}"><span class="wturn"><span class="weat">${wdE(A)}</span></span></button>`).join('')}${L.length ? '' : '<div class="wempty">Nobody lives here yet. Invite an animal below!<span class="zb">這裡還沒有動物，到下面邀請第一隻吧！</span></div>'}${L.length && !o.out ? '<span class="wzz">💤</span>' : ''}</div>`;
  }
  const left = o.out ? WD_GRAZE - (now - o.out.at) : 0, wait = o.out ? 0 : Math.max(0, (need - g) / 100 * WD_REST); let st, b;
  if (!L.length) { st = ''; b = ''; }
  else if (out) { st = `Eating grass… back in ${fmtLeft(left)}. <span class="zb">正在自由吃草，再 ${fmtZh(left)}就可以叫牠們回來（可以先去別的地方玩）</span>`; b = ''; }
  else if (o.out) { st = 'They are full! Ring the bell. <span class="zb">牠們吃飽了！搖鈴叫牠們回來，看看帶了什麼</span>'; b = `<button type="button" class="btn" data-wgo="back">🔔 Ring the bell <span class="zh">搖鈴叫回來</span></button>`; }
  else if (wait > 0) { st = `The grass needs a rest. Ready in ${fmtLeft(wait)}. <span class="zb">草被吃掉了，要休息一下才會長回來，再等 ${fmtZh(wait)}。先去別區放牧吧！</span>`; b = `<button type="button" class="btn green" disabled>🚪 Open the gate <span class="zh">開門放牧</span></button>`; }
  else { st = 'They want to go out and eat grass. <span class="zb">草長得很好，牠們想出去吃草了</span>'; b = `<button type="button" class="btn green" data-wgo="go">🚪 Open the gate <span class="zh">開門放牧</span></button>`; }
  setHTML('wildBar', L.length ? `<div class="card wbar"><div class="wgr"><span>🌿 Grass <span class="zh">草</span></span><div class="meter"><i style="width:${Math.floor(g)}%"></i></div><b>${Math.floor(g)}%</b></div><p>${st}</p>${b}</div>` : '');
  const N = wdNote && wdA(wdNote.k); setHTML('wildNote', N ? `<div class="card wnote"><span class="wnp">${wdE(N)}</span><div><strong>📒 New note: ${N[2]} <span class="zh">新的觀察筆記：${N[1]}</span></strong><p>${esc(N[5][wdNote.i][0])}<span class="zb">${N[5][wdNote.i][1]}</span></p></div><button type="button" data-wsay="${N[0]}:${wdNote.i}" aria-label="Listen">🔊</button></div>` : '');
  setHTML('wildList', `<h3 style="margin-top:14px">${Z[1]} ${Z[3]} animals <span class="zh">${Z[2]}的動物</span></h3><p class="lead">Plant their food and make a safe home, then they come to live here.<span class="zb">用金幣種牠們愛吃的植物、準備安全的家，牠們就會來住。觀察筆記 📒 ${seen}/${tot} 則</span></p><div class="wlist">${WD_ANI.filter(A => A[4] === wdZone).map(A => { const own = x.own.includes(A[0]), n = x.f[A[0]] || 0; return `<div class="wcard${own ? ' own' : ''}"><button type="button" class="hear" data-wa="${A[0]}" aria-label="Listen: ${A[2]}">${wdE(A)}<b>${A[2]} 🔊</b><span class="zh">${A[1]}</span></button>${own ? `<div class="wfacts">${A[5].map((f, i) => i < n ? `<button type="button" data-wsay="${A[0]}:${i}">📒 ${esc(f[0])}<span class="zb">${f[1]}</span></button>` : `<span class="wq">📒 ? <span class="zh">放牧回來會多一則</span></span>`).join('')}</div>` : `<button type="button" class="btn small" data-winv="${A[0]}" ${coins() >= A[3] ? '' : 'disabled'}>💰 ${A[3]} Invite <span class="zh">邀請牠來</span></button>`}</div>`; }).join('')}</div>`);
  const bag2 = RN_NATURE.filter(p => w.pantry[p[0]] > 0);
  setHTML('wildBag', `<div class="card" style="margin-top:14px"><strong>🎒 Gifts from nature <span class="zb">大自然的小東西（只撿掉在地上的，不拿動物的蛋和奶）</span></strong><div class="basket" style="margin-top:8px">${bag2.map(p => `<button type="button" class="rnchip" data-rnsay="${p[0]}">${rnP(p[0])} ${p[3]} ×${w.pantry[p[0]]} <span class="zh">${p[2]}</span></button>`).join('') || '<span>Empty <span class="zh">還沒有，先放牧吧</span></span>'}</div></div>${rnCraftHtml(w, RN_CRAFT.filter(rnIsWild))}`);
}
function wdDo(z, act) { // 開門或搖鈴；z 可以是好幾區
  const w = world(), x = wdOf(w), now = Date.now();
  if (act === 'go') { const L = z.filter(k => wdCan(x, k)); if (!L.length) { S.no(); return toast('The grass needs a rest.|草還在長，再等一下'); } L.forEach(k => wdOpen(x, k)); saveWorld(w); S.ok(); wdNote = null; toast('The gate is open! They go out to eat grass.|門打開了！牠們出去自由吃草'); speak('Time to eat grass!', 'wu_go'); return renderWild(); }
  const L = z.filter(k => wdBack(wdZ(x, k), now)); if (!L.length) { S.no(); return toast('They are still eating.|牠們還在吃草'); }
  const R = L.map(k => wdRing(w, x, k)), notes = R.filter(r => r.note); saveWorld(w); if (notes.length) addLed('wild', { coin: WD_NOTE * notes.length }, notes.map(r => r.note.k).join());
  const note = R.find((r, i) => r.note && L[i] === wdZone) || notes[0]; wdNote = note ? note.note : null; if (wdNote) { wdZone = wdA(wdNote.k)[4]; put('kg_wdzone', wdZone); }
  S.win(); confetti(R.map(r => find(PRODUCTS, r.gift)[1]).concat('✨'));
  toast(`Welcome back! They brought ${R.map(r => r.n + ' ' + EN[r.gift].toLowerCase() + (r.n > 1 ? 's' : '')).join(', ').replace(/berrys/g, 'berries')}.${notes.length ? ` +${WD_NOTE * notes.length} coins for new notes!` : ''}|回來了！帶了 ${R.map(r => r.n + ' 個' + prodName(r.gift)).join('、')}${notes.length ? `，還有 ${notes.length} 則新筆記，+${WD_NOTE * notes.length} 金幣` : ''}`);
  renderWild(); if (wdNote) { const A = wdA(wdNote.k); speak(A[5][wdNote.i][0], `wf_${A[0].slice(3)}_${wdNote.i}`); } else speak('Welcome back!', 'wu_back');
}
$('f-wild').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.rnsay || d.rnmk) return rnCraftClick(e);
  if (d.wz) { S.tap(); wdZone = d.wz; wdNote = null; put('kg_wdzone', wdZone); const Z = find(WD_ZONES, wdZone); speak(Z[3], 'wz_' + Z[0]); return renderWild(); }
  if (d.wall) return wdDo(WD_ZONES.map(z => z[0]), d.wall);
  if (d.wgo) return wdDo([wdZone], d.wgo);
  if (d.wa) { S.tap(); return wdTeach(wdA(d.wa)); }
  if (d.wsay) { S.tap(); const [k, i] = d.wsay.split(':'); return speak(wdA(k)[5][+i][0], `wf_${k.slice(3)}_${i}`); }
  if (d.winv) {
    const A = wdA(d.winv); if (coins() < A[3]) { S.no(); return toast(`You need ${A[3] - coins()} more coins.|還需要 ${A[3] - coins()} 金幣`); }
    if (await dialog(`<div class="big">${wdE(A)}</div><p>Make a home for the ${A[2].replace(/^[A-Z]/, c => (/^(African|Formosan|Arctic)/.test(A[2]) ? c : c.toLowerCase()))}? It costs ${A[3]} coins.<span class="zb">要用 ${A[3]} 金幣準備${A[1]}的家，邀請牠來住嗎？</span></p>`, [['Invite it <span class="zh">邀請牠</span>', 'blue'], ['Not now <span class="zh">先不要</span>', 'ghost']]) !== 0) return;
    const w = world(), x = wdOf(w); if (x.own.includes(A[0])) return renderWild(); if (coins() < A[3]) { S.no(); return toast('Not enough coins.|金幣不夠了'); }
    addLed('wild', { coin: -A[3] }, A[0]); x.own.push(A[0]); saveWorld(w); S.win(); confetti(['🌿', '✨', '💚']); renderWild(); wdTeach(A); $('wildScene').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
