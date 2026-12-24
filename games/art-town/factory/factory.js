/* 【factory/factory.js】我的工廠：13 種工廠、產品和原料、產線、訂單 */
/* ===== 我的工廠（第 1 階段：食品工廠＋會動的產線）：用農場收成和買來的原料，在工廠做東西來賣 ===== */
TOWN.push('factory'); PLACES.factory = ['🏭', '我的工廠', 'My factory', '#ff8a65']; TSLOT.push([666, 394, 3]);
// 產業：[圖, 中文, 英文, 蓋工廠要幾金幣, 開放了沒]
const FAC_KINDS = { food: ['🍞', '食品工廠', 'Food factory', 1500, 1], trad: ['🧱', '傳統產業工廠', 'Traditional factory', 2500, 1], toy: ['🧸', '玩具文具工廠', 'Toy factory', 3500, 1], appl: ['🔌', '家電工廠', 'Appliance factory', 5000, 1], tech: ['📱', '電子代工廠', 'Electronics factory', 8000, 1],
  stationery: ['✏️', '文具紙品工廠', 'Stationery factory', 3000, 1], sports: ['🏀', '運動用品工廠', 'Sports factory', 4000, 1], textile: ['🧵', '服飾紡織工廠', 'Textile factory', 4500, 1], vehicle: ['🚗', '交通工具工廠', 'Vehicle factory', 7000, 1],
  bakery: ['🍰', '烘焙飲料工廠', 'Bakery factory', 2500, 1], furniture: ['🪑', '家具建材工廠', 'Furniture factory', 4000, 1], music: ['🎸', '樂器工廠', 'Music factory', 5000, 1], space: ['🚀', '太空綠能工廠', 'Space and energy factory', 10000, 1, 'SPACE + ENERGY'] }; // 最後一格是招牌上的字（名字太長才要寫）
// 工廠原料：農場種不到、商店也沒賣，只能下訂單買。[圖, 中文, 英文, 一個幾金幣, 幾天到]
const FAC_MAT = {
 clay: ['🟫', '黏土', 'Clay', 5, 1],
 sand: ['🟨', '沙子', 'Sand', 5, 1],
 wood: ['🪵', '木頭', 'Wood', 8, 1],
 wax: ['🕯️', '蠟', 'Wax', 8, 1],
 plastic: ['🧴', '塑膠粒', 'Plastic', 10, 1],
 rubber: ['⚫', '橡膠', 'Rubber', 10, 2],
 copper: ['🟠', '銅線', 'Copper wire', 30, 2],
 steel: ['🔩', '鋼板', 'Steel', 15, 2],
 silicon: ['💎', '矽', 'Silicon', 60, 3],
 parts: ['🔌', '電子零件', 'Electronic parts', 60, 3]
};
// 產品：[物品建造所代號, 原料 {代號: 數量}, 一批做幾個, 一批要幾秒, 一個賣幾金幣]
const FAC_GOODS = { food: [
 ['bread', { wheat: 3 }, 5, 120, 15],
 ['tofu', { soybean: 3 }, 5, 90, 15],
 ['orangejuice', { orange: 4 }, 5, 60, 32],
 ['noodles', { wheat: 3 }, 5, 90, 16],
 ['soymilk', { soybean: 2 }, 5, 60, 12],
 ['tea', { teaplant: 2 }, 5, 60, 14],
 ['cheese', { milk: 3 }, 5, 120, 24],
 ['bubbletea', { teaplant: 2, milk: 1 }, 5, 120, 28],
 ['chocolate', { cacao: 2, milk: 1 }, 5, 150, 30]
],
  trad: [['brick', { clay: 3 }, 5, 60, 12], ['paper', { wood: 2 }, 5, 60, 12], ['glass', { sand: 3 }, 5, 90, 14], ['tshirt', { cotton: 2 }, 5, 120, 22], ['jeans', { cotton: 3 }, 5, 150, 30], ['sneakers', { rubber: 2, cotton: 1 }, 5, 150, 35], ['bike', { steel: 2, rubber: 1 }, 2, 180, 90]],
  toy: [['crayon', { wax: 2 }, 5, 60, 14], ['soccerball', { rubber: 2 }, 5, 90, 22], ['teddybear', { cotton: 2 }, 5, 120, 26]],
  appl: [
 ['lightbulb', { sand: 1, parts: 1 }, 5, 90, 28],
 ['fan', { plastic: 2, copper: 1 }, 3, 120, 30],
 ['ricecooker', { steel: 2, copper: 1 }, 3, 150, 45],
 ['tv', { sand: 2, parts: 2 }, 2, 180, 110],
 ['fridge', { steel: 3, plastic: 2 }, 2, 180, 90],
 ['washer', { steel: 3, plastic: 1, copper: 1 }, 2, 180, 95]
],
  tech: [['chip', { silicon: 2 }, 5, 150, 40], ['headphones', { plastic: 1, copper: 1, parts: 1 }, 5, 120, 35], ['phone', { parts: 2, silicon: 1, plastic: 1 }, 3, 180, 100], ['laptop', { parts: 3, plastic: 2, silicon: 1 }, 2, 240, 200], ['aiserver', { silicon: 3, parts: 4, steel: 2 }, 1, 300, 700]],
  // 新的 4 種工廠：材料盡量用農場作物（棉花）和已有的訂單原料。[代號, 原料, 一批幾個, 幾秒, 一個賣幾金幣]
  stationery: [['pencil', { wood: 2, clay: 1 }, 5, 60, 8], ['eraser', { rubber: 1, sand: 1 }, 5, 60, 8], ['notebook', { wood: 3 }, 5, 90, 18], ['ruler', { plastic: 1 }, 5, 60, 10], ['scissors', { steel: 1, plastic: 1 }, 3, 120, 25]],
  sports: [['basketball', { rubber: 3 }, 5, 120, 30], ['baseball', { cotton: 1, rubber: 1 }, 5, 90, 18], ['jumprope', { cotton: 1, plastic: 1 }, 5, 60, 18], ['racket', { steel: 1, plastic: 1, cotton: 1 }, 3, 150, 40], ['helmet', { plastic: 2, rubber: 1 }, 3, 150, 45]],
  textile: [['socks', { cotton: 1 }, 5, 60, 12], ['cap', { cotton: 2 }, 5, 120, 24], ['towel', { cotton: 2 }, 5, 90, 20], ['sweater', { cotton: 3 }, 3, 180, 70], ['backpack', { cotton: 2, plastic: 1 }, 3, 150, 55]],
  vehicle: [
 ['skateboard', { wood: 2, rubber: 1, steel: 1 }, 3, 150, 40],
 ['scooter', { steel: 2, rubber: 1, plastic: 1 }, 3, 180, 55],
 ['sailboat', { wood: 4, cotton: 2 }, 2, 210, 100],
 ['car', { steel: 6, rubber: 4, plastic: 3, parts: 3 }, 2, 300, 320],
 ['airplane', { steel: 8, copper: 3, parts: 6, plastic: 3 }, 2, 360, 700]
] };
// 又多加的東西：原有的 9 種工廠各多幾樣，再加 4 種新工廠
for (const [k, list] of Object.entries({
  food: [['berryjam', { berry: 3 }, 4, 90, 36], ['popcornbox', { corn: 2 }, 5, 60, 18], ['potatochips', { potato: 3 }, 5, 75, 24], ['icecreamcone', { milk: 2, scane: 1, wheat: 1 }, 5, 120, 32], ['peanutbutter', { groundnut: 3 }, 4, 90, 34]],
  trad: [['waxcandle', { wax: 2, cotton: 1 }, 5, 75, 18], ['rainumbrella', { plastic: 2, steel: 1 }, 3, 120, 32], ['ricebowl', { clay: 2, sand: 1 }, 4, 90, 18], ['mytoothbrush', { plastic: 1 }, 5, 60, 9], ['metalscrew', { steel: 1 }, 10, 60, 4]],
  toy: [['buildblocks', { plastic: 2 }, 5, 75, 16], ['toyrobot', { plastic: 3, parts: 1 }, 2, 180, 95], ['flykite', { wood: 1, cotton: 1, plastic: 1 }, 4, 90, 28], ['jigsawset', { wood: 2 }, 4, 90, 24], ['woodtrain', { wood: 3, steel: 1 }, 3, 120, 42], ['spinyoyo', { plastic: 1, cotton: 1 }, 5, 75, 20]],
  appl: [['microwaveoven', { steel: 2, copper: 1, parts: 1 }, 2, 150, 120], ['toastermachine', { steel: 1, copper: 1 }, 3, 120, 32], ['vacuumcleaner', { plastic: 2, copper: 2, parts: 1 }, 2, 180, 145], ['handhairdryer', { plastic: 2, copper: 1 }, 3, 120, 34], ['airconditioner', { steel: 3, copper: 3, parts: 1 }, 1, 240, 380]],
  tech: [['smartwatch', { parts: 1, silicon: 1, rubber: 1 }, 4, 180, 72], ['tabletpad', { parts: 2, silicon: 1, sand: 1 }, 3, 210, 125], ['gameconsole', { parts: 3, plastic: 2, silicon: 1 }, 2, 240, 270], ['digicamera', { sand: 2, plastic: 1, parts: 2 }, 2, 210, 160], ['dronecam', { parts: 3, plastic: 2, copper: 2 }, 2, 240, 245]],
  stationery: [['ballpen', { plastic: 1, steel: 1 }, 8, 60, 7], ['gluestick2', { wax: 1, plastic: 1 }, 5, 60, 9], ['colormarker', { plastic: 1, cotton: 1 }, 6, 60, 12], ['deskstapler', { steel: 2, plastic: 1 }, 3, 90, 28], ['picturebook', { wood: 3, plastic: 1 }, 4, 120, 26]],
  sports: [['tennisball', { rubber: 1, cotton: 1 }, 5, 75, 18], ['tabletennisbat', { wood: 1, rubber: 1 }, 3, 90, 22], ['divegoggles', { plastic: 2, rubber: 1 }, 4, 90, 26], ['swimmingring', { plastic: 2 }, 3, 75, 22], ['inlineskates', { plastic: 3, rubber: 2, steel: 1 }, 2, 180, 110]],
  textile: [['knitscarf', { cotton: 2 }, 4, 90, 28], ['knitgloves', { cotton: 2 }, 3, 90, 36], ['prettydress', { cotton: 4 }, 2, 180, 120], ['kidraincoat', { plastic: 3, cotton: 1 }, 3, 120, 46], ['patchblanket', { cotton: 4 }, 2, 150, 110]],
  vehicle: [['motorbike', { steel: 4, rubber: 2, plastic: 2, parts: 2 }, 2, 270, 255], ['citybus', { steel: 8, rubber: 4, sand: 3, parts: 3 }, 1, 330, 760], ['fireengine', { steel: 8, rubber: 5, plastic: 2, parts: 3 }, 1, 330, 760], ['railtrain', { steel: 12, copper: 4, parts: 5, sand: 2 }, 1, 390, 1100], ['helicopter2', { steel: 7, copper: 3, parts: 5, plastic: 3 }, 1, 360, 860]]
})) FAC_GOODS[k].push(...list);
Object.assign(FAC_GOODS, {
  bakery: [
   ['birthdaycake', { wheat: 3, egg: 2, milk: 1 }, 2, 150, 95],
   ['choccookie', { wheat: 2, cacao: 1, egg: 1 }, 5, 90, 30],
   ['glazedonut', { wheat: 3, milk: 1 }, 5, 100, 30],
   ['eggtart', { wheat: 2, egg: 3, milk: 1 }, 4, 100, 52],
   ['pineapplecake', { pineapple: 1, wheat: 2, egg: 1 }, 5, 120, 40],
   ['applejuice2', { apple: 3 }, 5, 60, 28],
   ['strawberrymilk', { berry: 3, milk: 2 }, 5, 75, 42]
  ],
  furniture: [
   ['chair', { wood: 3 }, 3, 120, 26],
   ['desk', { wood: 4, steel: 1 }, 2, 150, 55],
   ['bookshelf', { wood: 5 }, 2, 150, 52],
   ['bed', { wood: 4, cotton: 3 }, 2, 180, 110],
   ['sofa', { wood: 3, cotton: 5, rubber: 1 }, 1, 240, 340],
   ['windowpane', { sand: 4, steel: 1 }, 3, 120, 32],
   ['floortile', { clay: 3, sand: 1 }, 5, 90, 14]
  ],
  music: [
   ['guitar', { wood: 4, plastic: 1 }, 2, 180, 85],
   ['piano', { wood: 6, steel: 4, cotton: 1 }, 1, 300, 300],
   ['drum', { wood: 3, plastic: 2, steel: 1 }, 3, 120, 45],
   ['violin', { wood: 4, cotton: 1 }, 2, 210, 105],
   ['recorder', { plastic: 2 }, 5, 75, 12],
   ['xylophone', { wood: 4, rubber: 1 }, 3, 120, 50]
  ],
  space: [
   ['spacerocket', { steel: 12, copper: 3, parts: 6, silicon: 2 }, 1, 420, 1300],
   ['satellite2', { steel: 4, copper: 3, parts: 5, silicon: 4 }, 1, 360, 1250],
   ['solarpanel', { silicon: 3, sand: 2, steel: 1 }, 2, 180, 230],
   ['windturbine', { steel: 8, copper: 4, parts: 2, plastic: 3 }, 1, 300, 780],
   ['spacesuit', { cotton: 6, plastic: 4, rubber: 2, parts: 2 }, 1, 240, 640],
   ['marsrover', { steel: 5, copper: 2, parts: 5, silicon: 2 }, 1, 330, 1050],
   ['bigbattery', { copper: 2, steel: 2, silicon: 1, plastic: 1 }, 3, 150, 110]
  ]
});
const FAC_BLD = `<svg viewBox="0 0 320 170" class="fcbld" role="img" aria-label="Food factory"><rect width="320" height="170" fill="#e3f4ff"/><circle cx="282" cy="30" r="15" fill="#ffd54f"/><g class="fcsteam" fill="#fff"><circle cx="62" cy="22" r="9"/><circle cx="74" cy="14" r="7"/><circle cx="54" cy="10" r="6"/></g><rect x="54" y="32" width="18" height="50" fill="#b0bec5" stroke="#78909c" stroke-width="2"/><rect x="52" y="30" width="22" height="7" rx="2" fill="#90a4ae"/><rect y="140" width="320" height="30" fill="#9ccc65"/><path d="M30 82 L30 140 L290 140 L290 82 L255 60 L255 82 L215 60 L215 82 L175 60 L175 82 L135 60 L135 82 L95 60 L95 82 Z" fill="#fff3e0" stroke="#8d6e63" stroke-width="2.5" stroke-linejoin="round"/><path d="M95 60 L135 82 M135 60 L175 82 M175 60 L215 82 M215 60 L255 82" stroke="#8d6e63" stroke-width="2" fill="none"/><path d="M96 62 L96 80 L131 80Z M136 62 L136 80 L171 80Z M176 62 L176 80 L211 80Z M216 62 L216 80 L251 80Z" fill="#bbdefb"/><rect x="30" y="82" width="65" height="58" fill="#ffe0b2" stroke="#8d6e63" stroke-width="2.5"/><rect x="40" y="94" width="18" height="16" rx="2" fill="#bbdefb" stroke="#8d6e63" stroke-width="1.5"/><rect x="66" y="94" width="18" height="16" rx="2" fill="#bbdefb" stroke="#8d6e63" stroke-width="1.5"/><rect x="118" y="88" width="124" height="22" rx="6" fill="#ff8a65" stroke="#bf360c" stroke-width="2"/><text x="180" y="104" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">FOOD FACTORY</text><rect x="150" y="114" width="60" height="26" fill="#a1887f" stroke="#6d4c41" stroke-width="2"/><path d="M150 120 h60 M150 126 h60 M150 132 h60" stroke="#8d6e63" stroke-width="1.5"/><g transform="translate(252 104)"><circle r="14" fill="#fff8e1" stroke="#ffb300" stroke-width="2.5"/><path d="M-8 4 Q-9 -6 0 -7 Q9 -6 8 4 Z" fill="#e0a85a" stroke="#a1662c" stroke-width="1.5"/><path d="M-4 -2 l2 3 M0 -3 l2 3 M4 -2 l2 3" stroke="#a1662c" stroke-width="1.2"/></g><rect x="100" y="118" width="40" height="22" rx="3" fill="#bbdefb" stroke="#8d6e63" stroke-width="1.5"/><rect x="220" y="118" width="22" height="22" rx="3" fill="#bbdefb" stroke="#8d6e63" stroke-width="1.5"/><g fill="#66bb6a"><circle cx="16" cy="132" r="10"/><circle cx="305" cy="130" r="11"/></g></svg>`;
const facMany = m => m.pl || m.en.toLowerCase(); // 英文複數（tables、jars of jam）
let facKind = null; // 現在看的是哪一間工廠
function facAll(w) { if (w.fac && !w.facs) { w.facs = { [w.fac.kind]: w.fac }; delete w.fac; } return w.facs || {}; }
let facNew = false; const facBld = k => { if (k === 'food') return FAC_BLD; const a = FAC_BLD.indexOf('<g transform="translate(252 104)">'), b = FAC_BLD.indexOf('<rect x="100" y="118"'); return (FAC_BLD.slice(0, a) + `<g transform="translate(252 104)"><circle r="14" fill="#fff8e1" stroke="#ffb300" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="16">${FAC_KINDS[k][0]}</text></g>` + FAC_BLD.slice(b)).replace('FOOD FACTORY', esc((FAC_KINDS[k][5] || FAC_KINDS[k][2]).toUpperCase())).replace('<text x="180" y="104"', '<text x="180" y="104" textLength="114" lengthAdjust="spacingAndGlyphs"').replace('aria-label="Food factory"', `aria-label="${esc(FAC_KINDS[k][2])}"`); };
const facOf = w => { const A = facAll(w), ks = Object.keys(A); if (!ks.length) return null; if (!A[facKind]) facKind = ks[0]; return A[facKind]; };
const facG = id => { for (const k in FAC_GOODS) { const g = FAC_GOODS[k].find(x => x[0] === id); if (g) return g; } return null; };
const facM = id => (typeof mkOf === 'function' && mkOf(id)) || MK.find(m => m.id === id);
const facIng = k => { const X = FAC_MAT[k]; if (X) return { e: X[0], en: X[2], zh: X[1], from: 'order' }; const c = find(CROPS, k); if (c) return { e: cropE(c[0], c[1]), en: EN[k] || c[2], zh: c[2], from: 'farm' }; const it = pkShopIt(k); return it ? { e: it[1], en: it[3], zh: it[2], from: 'shop' } : { e: '❓', en: k, zh: k, from: '' }; };
const facHave = (w, k) => (FAC_MAT[k] ? ((w.facmat || {})[k] || 0) : pkHave(w, k));
function facUse(w, k, n) { if (FAC_MAT[k]) { w.facmat[k] -= n; return; } pkUse(w, k, n); }
const facMiss = (w, g) => Object.entries(g[1]).map(([k, n]) => [k, Math.max(0, n - facHave(w, k))]).filter(x => x[1] > 0);
const facLeft = L => Math.max(0, L.at + L.dur * 1000 - Date.now());
// 第 2 階段：下訂單買原料。遊戲裡的一天 = 真的 10 分鐘；常見的原料 1 天到，遠方的 2 天；多付 20% 馬上到
const FAC_DAY = 10 * 60 * 1000, FAC_FAR = new Set(['cacao', 'cotton', 'scane', 'teaplant', 'orange']), FAC_FAST = 1.2;
const facPrice = k => { if (FAC_MAT[k]) return FAC_MAT[k][3]; if (find(CROPS, k)) return Math.ceil((SELLP[k] || 10) * 1.5); const it = pkShopIt(k); return it ? it[4] : 0; };
const facDays = k => (FAC_MAT[k] ? FAC_MAT[k][4] : FAC_FAR.has(k) ? 2 : 1);
function facStore(w, k, n) { if (FAC_MAT[k]) { w.facmat = w.facmat || {}; w.facmat[k] = (w.facmat[k] || 0) + n; return; } const it = find(CROPS, k) ? null : pkShopIt(k); const st = !it ? w.basket : it[5] === 'g' ? w.pantry : (w.things = w.things || {}); st[k] = (st[k] || 0) + n; }
let facTimer = 0, facLastI = -1; // 產線每一站停 5 秒，邊做邊用英文說明（可以關掉）
const FAC_STEP = 7500, facNarr = () => get('fc_narr', 'on') !== 'off';
let facSayT = 0;
// 先念標題，停一下，再念內容（每站 7.5 秒，念得完）
function facSay(j, w, kw, t, kt) {
  clearTimeout(facSayT); let done = false;
  const go = () => { if (done) return; done = true; if (AU.onended === go) AU.onended = AU.onerror = null; clearTimeout(facSayT); facSayT = setTimeout(() => { if (facNarr() && $('fccap' + j)) speak(t, kt); }, 800); };
  speak(w, kw); AU.onended = go; AU.onerror = go; facSayT = setTimeout(go, 2500);
}
document.head.insertAdjacentHTML('beforeend', `<style>
#fcv .fcbld{width:100%;max-width:520px;display:block;margin:0 auto 10px;border-radius:18px}
#fcv .fcsteam circle{animation:fcpuff 2.4s ease-in-out infinite}#fcv .fcsteam circle:nth-child(2){animation-delay:.6s}#fcv .fcsteam circle:nth-child(3){animation-delay:1.2s}
@keyframes fcpuff{0%{opacity:.9;transform:translateY(0)}100%{opacity:0;transform:translateY(-14px)}}
#fcv .fckinds{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0 14px}
#fcv .fckind{border:2px solid #f3d9c4;background:#fff;border-radius:16px;padding:10px;text-align:center;font:inherit}
#fcv .fckind b{display:block;font-size:30px}#fcv .fckind.lock{opacity:.55}#fcv .fckind small{display:block;font-size:12px;color:#8a6d5a}
#fcv .fcline{background:#fff;border-radius:18px;padding:10px 8px 6px;margin:10px 0;box-shadow:0 4px 12px rgba(120,80,20,.1);overflow:hidden}
#fcv .fcsts{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}
#fcv .fcst{flex:0 0 96px;text-align:center;border-radius:12px;padding:4px;border:2px solid transparent;transition:transform .3s,border-color .3s;font-size:12px;font-weight:800;color:#6d4c41}
#fcv .fcst .mksvg,#fcv .fcst .fcpic{width:88px;height:59px;display:block;margin:0 auto 2px;border-radius:8px;background:#f5f5f5}
#fcv .fcst .fcpic{display:grid;place-items:center;font-size:28px}
#fcv .fcst.on{border-color:#ff8a65;transform:translateY(-4px);background:#fff3e0}
#fcv .fcst.on .mksvg{animation:fcwork .5s ease-in-out infinite alternate}
@keyframes fcwork{from{transform:scale(1)}to{transform:scale(1.06)}}
#fcv .fcbelt{position:relative;height:34px;margin-top:14px;border-radius:17px;background:repeating-linear-gradient(90deg,#78909c 0 14px,#607d8b 14px 28px);border:3px solid #455a64}
#fcv .fcbelt.run{animation:fcbelt .8s linear infinite}
@keyframes fcbelt{from{background-position:0 0}to{background-position:28px 0}}
#fcv .fcitem{position:absolute;top:-10px;width:40px;height:40px;display:grid;place-items:center;font-size:26px;background:#fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:left .45s ease}
#fcv .fcitem .kcico{width:30px;height:30px}
#fcv .fcbar{height:14px;border-radius:7px;background:#eee;overflow:hidden;margin:8px 0 2px}#fcv .fcbar i{display:block;height:100%;background:#66bb6a;transition:width .5s}
#fcv .fcgoods{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
#fcv .fcgood{background:#fff;border-radius:16px;padding:10px;box-shadow:0 3px 10px rgba(120,80,20,.08)}
#fcv .fcgood h4{margin:0 0 6px;font-size:18px}#fcv .fcgood h4 b{font-size:26px;vertical-align:-4px}
#fcv .fcings{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}
#fcv .fcing{border-radius:12px;padding:3px 8px;background:#ffebee;font-size:14px;font-weight:700}#fcv .fcing.ok{background:#e8f5e9}
#fcv .fcing .kcico{width:22px;height:22px;vertical-align:-6px}
#fcv .fcstock{display:flex;gap:8px;flex-wrap:wrap}#fcv .fcstock>div{background:#fff;border-radius:14px;padding:8px 10px;font-weight:800}
#fcv .fcord{background:#fff8e1;border-radius:12px;padding:6px 8px;margin:6px 0;font-size:14px}#fcv .fcord>div+div{margin-top:6px}#fcv .fcord .btn{margin-top:4px}
#fcv .fcorder{background:#fff;border-radius:14px;padding:8px 10px;margin:6px 0;box-shadow:0 2px 8px rgba(120,80,20,.08)}#fcv .fcorder.here{box-shadow:0 0 0 3px #66bb6a}
#fcv .fcroad{position:relative;height:34px;border-radius:8px;background:linear-gradient(#cfd8dc,#cfd8dc) center/100% 4px no-repeat,#90a4ae;margin-bottom:6px;overflow:hidden}#fcv .fcroad::after{content:'';position:absolute;left:0;right:0;top:15px;border-top:3px dashed #fff}
#fcv .fctruck{position:absolute;top:2px;font-size:26px;transform:scaleX(-1);transition:left 1s linear;z-index:1}#fcv .fchome{position:absolute;right:4px;top:2px;font-size:24px}
#fcv .fcnarr{display:block;margin:6px 0 4px auto}#fcv .mkic{width:1.25em;height:1.25em;vertical-align:-.28em}#fcv .fcitem .mkic{width:30px;height:30px}#fcv .fckind .mkic{width:20px;height:20px}#fcv .fccap{background:#fff8e1;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:16px;font-weight:700;color:#4e342e;min-height:64px}#fcv .fccap b{display:block;color:#e65100}
#fcv .fcstat{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}#fcv .fcstat span{background:#fff3e0;border-radius:99px;padding:3px 10px;font-weight:800;font-size:14px}
</style>`);
// 第 3 個小功能：付金幣加產線，最多 3 條，同時做不同的東西；說明只念一條（最後開工的那條）
const FAC_MAXL = 3, FAC_LBASE = { food: 800, trad: 1200, toy: 1500, appl: 2000, tech: 3000, stationery: 1300, sports: 1700, textile: 1900, vehicle: 3500, bakery: 1200, furniture: 1800, music: 2200, space: 4500 }; let facTalk = 0;
// 加產線的價錢：工廠越高級越貴，第 3 條是第 2 條的 2 倍（已經蓋好的產線不受影響）
const facLPrice = F => (FAC_LBASE[F && F.kind] || 800) * Math.max(1, facLines(F).length);
function facLines(F) { if (!F.lines) { F.lines = [F.line || null]; delete F.line; } while (F.lines.length < (F.nl || 1)) F.lines.push(null); return F.lines; }
const facBusy = F => facLines(F).filter(Boolean).length;
function facLineHtml(w, j) {
  const F = facOf(w), L = facLines(F)[j], g = facG(L.g), m = facM(L.g), left = facLeft(L), k = 1 - left / (L.dur * 1000), talk = j === facTalk && left && facNarr();
  const sts = m.st.map((s, i) => `<div class="fcst" data-fcst="${i}">${mkPic(m, i) || `<span class="fcpic">${mkIc(s[7].split('|')[0].split(' ')[0])}</span>`}${esc(s[1])}<br><small>${esc(s[0])}</small></div>`).join('');
  return `<div class="fcline"><strong>⚙️ Line ${j + 1}: ${esc(m.en)} <span class="zh">產線 ${j + 1}：正在做${m.zh}</span></strong>${left ? `<button class="btn ghost small fcnarr" data-fc="narr:${j}">${talk ? '🔇 Hide talk <span class="zh">關掉說明</span>' : '🔊 Talk <span class="zh">聽說明</span>'}</button>` : ''}<div class="fcsts" id="fcsts${j}">${sts}</div>${talk ? `<div class="fccap" id="fccap${j}"></div>` : ''}
    <div class="fcbelt${left ? ' run' : ''}" id="fcbelt${j}"><span class="fcitem" id="fcitem${j}">${mkIc(m.e)}</span></div>
    <div class="fcbar"><i id="fcbar${j}" style="width:${Math.round(k * 100)}%"></i></div><div id="fcleft${j}" style="font-weight:800;text-align:center">${left ? `${fmtLeft(left)} left <span class="zh">還要 ${fmtZh(left)}</span>` : ''}</div>
    ${left ? '' : `<p style="text-align:center"><button class="btn" data-fc="collect:${j}">📦 Put ${g[2]} ${esc(m.en)} in the warehouse <span class="zh">把 ${g[2]} 個${m.zh}收進倉庫</span></button></p>`}</div>`;
}
function facTick() {
  if (!$('fcv')) { clearInterval(facTimer); facTimer = 0; return; }
  const w = world(), F = facOf(w); if (!F) return;
  for (const [i, o] of (F.orders || []).entries()) { const el = document.querySelector(`#fcv [data-fcord="${i}"]`); if (!el) continue; const left = Math.max(0, o.due - Date.now()), k = Math.min(1, 1 - left / (o.due - o.at || 1)); if (!left && !el.classList.contains('here')) { S.ok(); toast(`Your ${facIng(o.k).en} is here!|${facIng(o.k).zh}到貨了！`); return openFactory(true); } const tr = el.querySelector('.fctruck'), t = el.querySelector('.fcoleft'); if (tr) tr.style.left = `calc(${Math.round(k * 100)}% - ${Math.round(k * 44)}px)`; if (t && left) t.innerHTML = `${fmtLeft(left)} left <span class="zh">還要 ${fmtZh(left)}</span>`; }
  for (const [j, L] of facLines(F).entries()) {
    const box = $('fcsts' + j); if (!box || !L) continue;
    const m = facM(L.g), n = m.st.length, left = facLeft(L), el = L.dur * 1000 - left;
    const i = left ? Math.floor(el / FAC_STEP) % n : n - 1;
    if (left && j === facTalk && i !== facLastI) { facLastI = i; const cap = $('fccap' + j), st = m.st[i]; if (cap && facNarr()) { cap.innerHTML = `<b>${i + 1}. ${esc(st[0])} <span class="zh">${esc(st[1])}</span></b>${esc(st[2])}<span class="zb">${esc(st[3])}</span>`; facSay(j, st[0], `mkw_${m.id}_${i}`, st[2], `mks_${m.id}_${i}`); } }
    box.querySelectorAll('.fcst').forEach((s, x) => s.classList.toggle('on', x === i));
    const on = box.children[i], it = $('fcitem' + j), belt = $('fcbelt' + j);
    if (on && it && belt) { const R = on.getBoundingClientRect(), BR = box.getBoundingClientRect(), BL = belt.getBoundingClientRect(); if (left) box.scrollLeft += (R.left + R.width / 2) - (BR.left + BR.width / 2); const R2 = on.getBoundingClientRect(); it.style.left = Math.max(0, Math.min(BL.width - 40, R2.left + R2.width / 2 - BL.left - 20)) + 'px'; }
    const bar = $('fcbar' + j); if (bar) bar.style.width = Math.round((1 - left / (L.dur * 1000)) * 100) + '%';
    const t = $('fcleft' + j); if (t) t.innerHTML = left ? `${fmtLeft(left)} left <span class="zh">還要 ${fmtZh(left)}</span>` : '';
    if (!left && !$('fcv').querySelector(`[data-fc="collect:${j}"]`)) { S.win(); return openFactory(true); }
  }
}
function openFactory(keep) {
  const w = world(), F = facOf(w), c = coins();
  let h = placeHead('🏭', '我的工廠', 'My factory', 'factory') + '<div id="fcv">';
  const A = facAll(w), built = Object.keys(A);
  if (built.length) h += `<div class="fctabs">${built.map(k => `<button class="prtab${!facNew && k === facKind ? ' on' : ''}" data-fc="see:${k}"><b>${FAC_KINDS[k][0]}</b>${esc(FAC_KINDS[k][2])}<small class="zb">${FAC_KINDS[k][1]}</small></button>`).join('')}${built.length < Object.keys(FAC_KINDS).length ? `<button class="prtab${facNew ? ' on' : ''}" data-fc="new"><b>➕</b>New factory<small class="zb">蓋新工廠</small></button>` : ''}</div>`;
  if (!F || facNew) {
    h += (F ? '' : FAC_BLD) + `<p class="lead">${F ? 'Build another factory! Each one makes different things.' : 'Build your own factory! Use food from your farm to make things, then sell them for coins.'}<span class="zb">${F ? '再蓋一間工廠！每一種工廠做的東西都不一樣。' : '蓋一間自己的工廠！用農場種的東西當原料做產品，做好拿去賣，換金幣。'}你有 ${c} 金幣。</span></p>
      <h3>Pick an industry <span class="zh">選一種產業</span></h3><div class="fckinds">${Object.entries(FAC_KINDS).filter(([k]) => !A[k]).map(([k, X]) => `<button class="fckind" data-fc="build:${k}"><b>${X[0]}</b>${esc(X[2])}<small>${X[1]}</small><small>🪙 ${X[3]}</small><small>${FAC_GOODS[k].map(g => mkIc(facM(g[0]).e)).join(' ')}</small></button>`).join('')}</div>
      <p class="lead">Food and bakery: from your farm. Other factories: order materials like clay, steel and chips.<span class="zb">食品和烘焙飲料工廠用農場種的東西；其他工廠要下訂單買黏土、鋼板、電子零件這些原料，電子零件要等比較久。</span></p>`;
  } else {
    const K = FAC_KINDS[F.kind], st = F.stock || {}, has = Object.keys(st).filter(k => st[k] > 0);
    h += facBld(F.kind) + `<div class="fcstat"><span>${K[0]} ${esc(K[2])} ${K[1]}</span><span>🏭 Made 做了 ${F.made || 0}</span><span>🪙 Sold 賣了 ${F.sold || 0}</span><span>💰 Earned 賺了 ${F.earned || 0}</span></div>`;
    const LS = facLines(F);
    LS.forEach((L, j) => { h += L ? facLineHtml(w, j) : `<div class="fcline"><strong>⚙️ Line ${j + 1} is ready <span class="zh">產線 ${j + 1} 準備好了</span></strong><div class="fcbelt"><span class="fcitem" style="left:8px">📦</span></div><p class="lead" style="margin:6px 0 0">Pick a product below and tap Start.<span class="zb">在下面選一樣產品，按「開工」。</span></p></div>`; });
    if (LS.length < FAC_MAXL) { const lp = facLPrice(F); h += `<p style="text-align:center"><button class="btn ghost" data-fc="addline">➕ Add a line · ${lp}🪙 <span class="zh">多蓋一條產線（${lp} 金幣，最多 ${FAC_MAXL} 條）</span></button></p>`; }
    const ords = F.orders || [];
    if (ords.length) h += `<h3>🚚 Orders <span class="zh">訂單（遊戲裡的一天 = 真的 10 分鐘）</span></h3><div class="fcords">${ords.map((o, i) => { const I = facIng(o.k), left = Math.max(0, o.due - Date.now()), k = Math.min(1, 1 - left / (o.due - o.at || 1)); return `<div class="fcorder${left ? '' : ' here'}" data-fcord="${i}"><div class="fcroad"><span class="fctruck" style="left:calc(${Math.round(k * 100)}% - ${Math.round(k * 44)}px)">🚚</span><span class="fchome">🏭</span></div><b>${I.e} ${esc(I.en)} ×${o.n}</b> <span class="zh">${I.zh}</span> <span class="fcoleft">${left ? `${fmtLeft(left)} left <span class="zh">還要 ${fmtZh(left)}</span>` : '📦 Here! <span class="zh">到貨了！</span>'}</span>${left ? '' : ` <button class="btn small" data-fc="recv:${i}">📥 Unload <span class="zh">收貨</span></button>`}</div>`; }).join('')}</div>`;
    h += `<h3>🏬 Warehouse <span class="zh">倉庫</span></h3>` + (has.length ? `<div class="fcstock">${has.map(k => { const m = facM(k), g = facG(k); return `<div>${mkIc(m.e)} ${esc(m.en)} ×${st[k]} <span class="zh">${m.zh}</span><br><button class="btn small" data-fc="sell:${k}">🪙 Sell all +${st[k] * g[4]} <span class="zh">全部賣掉</span></button></div>`; }).join('')}</div>` : '<p class="lead">Empty. Make something!<span class="zb">還是空的，做點東西吧！</span></p>');
    h += `<h3>📋 What to make <span class="zh">要做什麼</span></h3><div class="fcgoods">${FAC_GOODS[F.kind].map(g => {
      const m = facM(g[0]), miss = facMiss(w, g);
      const ing = Object.entries(g[1]).map(([k, n]) => { const I = facIng(k), hv = facHave(w, k); return `<span class="fcing${hv >= n ? ' ok' : ''}">${I.e} ${esc(I.en)} ${Math.min(hv, n)}/${n}</span>`; }).join('');
      const where = miss.map(([k]) => { const I = facIng(k); return I.from === 'farm' ? `${I.zh}：去農場種` : I.from === 'order' ? `${I.zh}：要下訂單` : `${I.zh}：去${(SHOPS.find(s => s[5].some(x => x[0] === k)) || [, , '商店'])[2]}買`; }).join('；');
      return `<div class="fcgood"><h4><b>${mkIc(m.e)}</b> ${esc(m.en)} <span class="zh">${m.zh}</span></h4><div class="fcings">${ing}</div>
        <small>→ ${g[2]} ${esc(m.en)} ・ ⏱ ${fmtLeft(g[3] * 1000)} ・ 🪙 ${g[4]} each<span class="zb">做 ${g[2]} 個，要 ${fmtZh(g[3] * 1000)}，一個賣 ${g[4]} 金幣${where ? '。缺：' + where : ''}</span></small>
        ${miss.length ? `<div class="fcord">${miss.map(([k, n]) => { const I = facIng(k), p = facPrice(k), coming = (F.orders || []).filter(o => o.k === k).reduce((t, o) => t + o.n, 0); return `<div>${I.e} <b>${esc(I.en)}</b> <span class="zh">${I.zh}</span>${coming ? ` 🚚 ${coming} coming <span class="zh">已訂 ${coming} 個在路上</span>` : ''}<br><button class="btn small" data-fc="order:${k}:${n}:0">📦 Order ${n} · ${p * n}🪙 · ${facDays(k)} day <span class="zh">訂 ${n} 個，${p * n} 金幣，${facDays(k)} 天後到</span></button> <button class="btn ghost small" data-fc="order:${k}:${n}:1">⚡ Now ${Math.ceil(p * n * FAC_FAST)}🪙 <span class="zh">多付一點馬上到</span></button></div>`; }).join('')}</div>` : ''}
        <p class="row" style="margin:6px 0 0"><button class="btn small" data-fc="start:${g[0]}" ${miss.length || facBusy(F) >= facLines(F).length ? 'style="opacity:.55"' : ''}>▶️ Start <span class="zh">開工</span></button><button class="btn ghost small" data-pkmk="${g[0]}">🏗️ How it's made <span class="zh">怎麼做的</span></button></p></div>`;
    }).join('')}</div>`;
  }
  showPlace(h + '</div>', keep);
  if (F && (facBusy(F) || (F.orders || []).length) && !facTimer) facTimer = setInterval(facTick, 500);
  if (F && (facBusy(F) || (F.orders || []).length)) facTick();
}
function facClick(e) {
  const b = e.target.closest('[data-fc]'); if (!b || !$('fcv') || !$('fcv').contains(b)) return;
  const [cmd, a1] = b.dataset.fc.split(':'); const w = world(), F = facOf(w);
  if (cmd === 'narr') { const j = +a1 || 0, on = !(facNarr() && facTalk === j); put('fc_narr', on ? 'on' : 'off'); facTalk = j; S.tap(); if (!on) { try { AU.pause(); } catch (e) {} } facLastI = -1; return openFactory(true); }
  if (cmd === 'addline') {
    if (!F || facLines(F).length >= FAC_MAXL) return; const lp = facLPrice(F); if (coins() < lp) { S.no(); return toast(`You need ${lp} coins.|加一條產線要 ${lp} 金幣，你有 ${coins()} 金幣`); }
    addLed('facline', { coin: -lp }); const w2 = world(), F2 = facOf(w2); facLines(F2); F2.nl = F2.lines.length + 1; F2.lines.push(null); saveWorld(w2);
    kgEv(`我的工廠：加蓋產線 ${F2.lines.length} 💰-${lp}`); S.win(); confetti(['⚙️', '🏭', '✨']); speak('You added a new line!', 'fc_addline'); toast(`New line! Now you have ${F2.lines.length} lines.|多一條產線了！現在有 ${F2.lines.length} 條`); return openFactory(true);
  }
  if (cmd === 'see') { S.tap(); facKind = a1; facNew = false; facLastI = -1; facTalk = 0; return openFactory(true); }
  if (cmd === 'new') { S.tap(); facNew = true; return openFactory(true); }
  if (cmd === 'soon') { S.no(); return toast('Coming soon! Start with a food factory.|之後會開放，先從食品工廠開始吧！'); }
  if (cmd === 'build') {
    const K = FAC_KINDS[a1]; if (!K || facAll(w)[a1]) return;
    if (coins() < K[3]) { S.no(); return toast(`You need ${K[3]} coins. You have ${coins()}.|蓋工廠要 ${K[3]} 金幣，你有 ${coins()} 金幣，再存一點吧`); }
    addLed('facbuild', { coin: -K[3] }, a1); const w2 = world(), A2 = facAll(w2); A2[a1] = { kind: a1, at: Date.now(), lines: [null], stock: {}, orders: [], made: 0, sold: 0, earned: 0 }; w2.facs = A2; facKind = a1; facNew = false; saveWorld(w2);
    kgEv(`我的工廠：蓋了${K[1]} 💰-${K[3]}`); S.win(); confetti(['🏭', '🎉', K[0]]); speak(`You built a ${K[2].toLowerCase()}!`, 'fc_built_' + a1); toast(`You built a ${K[2].toLowerCase()}!|蓋好${K[1]}了！`); return openFactory();
  }
  if (!F) return;
  if (cmd === 'start') {
    const g = facG(a1); if (!g) return; const m = facM(a1);
    const LS = facLines(F), fj = LS.findIndex(x => !x); if (fj < 0) { S.no(); return toast(`All lines are busy.|產線都在忙，等做好再開工${LS.length < FAC_MAXL ? '，或是多蓋一條產線' : ''}`); }
    const miss = facMiss(w, g); if (miss.length) { S.no(); return toast(`Not enough materials.|原料不夠：${miss.map(([k, n]) => facIng(k).zh + ' 還差 ' + n).join('、')}`); }
    for (const [k, n] of Object.entries(g[1])) facUse(w, k, n);
    LS[fj] = { g: a1, at: Date.now(), dur: g[3] }; facTalk = fj; facLastI = -1; saveWorld(w); kgEv(`我的工廠：開工做${m.zh}`);
    S.ok(); speak(`Start! Let's make ${facMany(m)}.`, 'fc_start_' + a1); openFactory(true); const ln = $('fcsts' + fj); if (ln && ln.scrollIntoView) ln.scrollIntoView({ block: 'center', behavior: 'smooth' }); return;
  }
  if (cmd === 'order') {
    const [, k, ns, fs] = b.dataset.fc.split(':'), n = +ns, fast = fs === '1', I = facIng(k), unit = facPrice(k); if (!unit || !(n > 0)) return;
    const cost = fast ? Math.ceil(unit * n * FAC_FAST) : unit * n;
    if (coins() < cost) { S.no(); return toast(`You need ${cost} coins.|要 ${cost} 金幣，你有 ${coins()} 金幣`); }
    addLed('facorder', { coin: -cost }, k); const w2 = world(), F2 = facOf(w2);
    if (fast) { facStore(w2, k, n); saveWorld(w2); kgEv(`我的工廠：快遞買 ${n} 個${I.zh} 💰-${cost}`); S.win(); confetti(['⚡', '📦']); speak('Here it is!', 'fc_fast'); toast(`${n} ${I.en} came right away!|${n} 個${I.zh}馬上送到了！`); return openFactory(true); }
    const now = Date.now(); F2.orders = F2.orders || []; F2.orders.push({ k, n, at: now, due: now + facDays(k) * FAC_DAY }); saveWorld(w2);
    kgEv(`我的工廠：下訂單 ${n} 個${I.zh} 💰-${cost}`); S.ok(); speak('Order placed!', 'fc_order'); toast(`Order placed! It comes in ${facDays(k)} day.|訂好了！${facDays(k)} 天後（真的 ${facDays(k) * 10} 分鐘）送到`); return openFactory(true);
  }
  if (cmd === 'recv') {
    const o = (F.orders || [])[+a1]; if (!o || o.due > Date.now()) return; const I = facIng(o.k);
    facStore(w, o.k, o.n); F.orders.splice(+a1, 1); saveWorld(w); kgEv(`我的工廠：收到 ${o.n} 個${I.zh}`); S.win(); confetti(['📦', '🚚']); speak('Thank you! The order is here.', 'fc_recv'); toast(`Got ${o.n} ${I.en}!|收到 ${o.n} 個${I.zh}了！`); return openFactory(true);
  }
  if (cmd === 'collect') {
    const LS = facLines(F), j = +a1 || 0, L = LS[j]; if (!L || facLeft(L) > 0) return; const g = facG(L.g), m = facM(L.g);
    F.stock[L.g] = (F.stock[L.g] || 0) + g[2]; F.made = (F.made || 0) + g[2]; LS[j] = null; saveWorld(w);
    kgEv(`我的工廠：做好 ${g[2]} 個${m.zh}`); S.win(); confetti([mkE0(m), '📦', '✨']); speak(g[2] === 1 && m.pl ? `One ${m.en.toLowerCase()} is ready!` : `${g[2]} ${facMany(m)} are ready!`, 'fc_done_' + L.g); return openFactory(true);
  }
  if (cmd === 'sell') {
    const n = (F.stock || {})[a1] || 0, g = facG(a1), m = facM(a1); if (!n || !g) return; const got = n * g[4];
    F.stock[a1] = 0; F.sold = (F.sold || 0) + n; F.earned = (F.earned || 0) + got; saveWorld(w); addLed('facsell', { coin: got }, a1);
    kgEv(`我的工廠：賣了 ${n} 個${m.zh} 💰+${got}`); S.win(); confetti(['🪙', '💰', mkE0(m)]); speak('Sold! You earned coins!', 'fc_sold'); toast(`Sold ${n} ${m.en}! +${got} coins|賣掉 ${n} 個${m.zh}，賺 ${got} 金幣！`); return openFactory(true);
  }
}
$('placeView').addEventListener('click', facClick);
window.openFactory = openFactory;
window.facTest = { kinds: FAC_KINDS, goods: FAC_GOODS, tick: facTick };
{ const tc2 = window.townCheck; window.townCheck = () => {
  const r = tc2(), bad = r.problems;
  if (TOWN.indexOf('factory') < 0 || TOWN.indexOf('factory') >= TSLOT.length) bad.push('我的工廠：小鎮地圖上沒有位置');
  if (TOWN.length > TSLOT.length) bad.push(`小鎮地圖：有 ${TOWN.length} 個地方，只有 ${TSLOT.length} 個位置`);
  for (const [k, list] of Object.entries(FAC_GOODS)) { if (!FAC_KINDS[k]) bad.push(`我的工廠：沒有 ${k} 這種產業`); r.sayKeys.push('fc_built_' + k); for (const g of list) { const m = facM(g[0]); if (!m) bad.push(`我的工廠：物品建造所沒有 ${g[0]}`); else if (!m.st.length) bad.push(`我的工廠 ${m.zh}：沒有步驟可以做產線`); if (m) { m.st.forEach((_, i) => { if (!mkPic(m, i)) bad.push(`我的工廠 ${m.zh}：第 ${i + 1} 步沒有圖`); }); r.sayKeys.push('mk_' + g[0], 'fc_start_' + g[0], 'fc_done_' + g[0], ...m.st.flatMap((_, i) => [`mkw_${g[0]}_${i}`, `mks_${g[0]}_${i}`])); } for (const i of Object.keys(g[1])) { if (!find(CROPS, i) && !pkShopIt(i) && !FAC_MAT[i]) bad.push(`我的工廠 ${g[0]}：原料 ${i} 種不到也買不到`); if (!facPrice(i)) bad.push(`我的工廠 ${g[0]}：原料 ${i} 沒有訂單價錢`); } } }
  for (const c of CROPS) { if (!EN[c[0]]) bad.push(`農場 ${c[2]}：沒有英文`); if (!SEEDP[c[0]]) bad.push(`農場 ${c[2]}：沒有種子價錢`); if (!SELLP[c[0]]) bad.push(`農場 ${c[2]}：沒有賣價`); }
  r.ok = !bad.length; return r; }; }
