/* 【kitchen/kitchen.js】廚房：畫面、做料理、買齊食材、背景做菜 */
const kcE = (k, e) => (KC.ico[k] ? `<svg class="kcico" viewBox="0 0 40 40" aria-hidden="true">${KC.ico[k]}</svg>` : e);
function kcIcoSay(k) { const s = $('say'), e = s && !s.hidden && s.querySelector('.e'); if (e && KC.ico[k]) e.innerHTML = kcE(k, ''); }
if (AUP.n && window.fetch && window.atob) fetch('audio-pack/kc.json').then(r => (r.ok ? r.json() : null)).then(j => { // 預覽頁：各國料理的發音打包成一個檔
  if (!j) return; for (const k in j) { try { const b = atob(j[k]), u = new Uint8Array(b.length); for (let x = 0; x < b.length; x++) u[x] = b.charCodeAt(x); AUP.url[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); } catch (e) {} }
}).catch(() => {});
document.head.insertAdjacentHTML('beforeend', `<style>
.cuisbar{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;-webkit-overflow-scrolling:touch}
@media (min-width:760px){.cuisbar{flex-wrap:wrap;overflow:visible}}
.cuisbar button{flex:none;position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:80px;min-height:88px;padding:8px 6px 6px;border:2px solid #f1e3c8;border-radius:16px;background:#fff;font:inherit;color:#2a2340;cursor:pointer}
.cuisbar button[aria-pressed="true"]{border-color:#f57c00;background:#fff3e0;box-shadow:inset 0 0 0 2px #f57c00}
.cuisbar b{font-size:16px;line-height:1.2}.cuisbar small{font-size:11px;color:#7a6f86;white-space:nowrap}
.cuisbar i{position:absolute;top:3px;right:5px;font-style:normal;font-size:11px;font-weight:800;color:#2f9a3c}
.kcflag{display:block;width:40px;height:30px;border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.15);overflow:hidden;flex:none}
.kcflag.e{box-shadow:none;font-size:26px;line-height:30px;text-align:center;width:auto}
.kcinfo{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:10px 12px;margin:2px 0 12px;box-shadow:0 4px 12px rgba(120,80,20,.1);color:#2a2340}
.kcinfo .kcflag{width:72px;height:54px}.kcinfo .kcflag.e{font-size:48px;line-height:54px}
.kcinfo h4{margin:0;font-size:18px}.kcinfo p{margin:4px 0 0;font-size:15px}.kcinfo .zb{display:block}
.kcinfo button{border:0;background:#fff3e0;border-radius:99px;min-width:44px;min-height:44px;font-size:20px;cursor:pointer;flex:none}
.rec .kcbadge{align-self:flex-start;display:flex;gap:4px;align-items:center;font-size:12px;font-weight:700;background:#fff3e0;border-radius:99px;padding:2px 8px 2px 3px}
.rec .kcbadge .kcflag{width:20px;height:15px;border-radius:2px}.rec .kcbadge .kcflag.e{font-size:13px;line-height:15px}
.rec .kcbuyb{font-size:13px}
.kcready{display:block;width:100%;margin:6px 0 10px;padding:12px 14px;border:0;border-radius:18px;background:#2f9a3c;color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #1f6e29;text-align:left}
.kcready .zb{display:block;font-size:14px;font-weight:700;opacity:.95}
.rec.kcok{box-shadow:0 0 0 3px #2f9a3c,0 4px 12px rgba(120,80,20,.1);position:relative}
.kcokb{align-self:center;background:#e8f5e9;color:#1f6e29;border-radius:99px;padding:2px 10px;font-size:13px;font-weight:800}
.cuisbar button[data-cuis="can"] b{color:#1f6e29}
.say:has(.kchow){flex-wrap:wrap;width:min(300px,80vw)}
#say .kchow{flex:1 1 100%;margin-top:4px;border:0;border-radius:99px;background:#fff3e0;color:#2a2340;font:inherit;font-weight:800;min-height:44px;padding:6px 14px;cursor:pointer}
.kcbuy{list-style:none;padding:0;margin:8px 0;display:flex;flex-direction:column;gap:6px;text-align:left}
.kcbuy li{display:flex;gap:8px;align-items:center;background:#fff8e6;border-radius:12px;padding:6px 10px;font-weight:700}
.kcico{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em}
.rec b .kcico{width:1.4em;height:1.4em;vertical-align:-.3em}
#say .e .kcico{width:40px;height:40px}
.good .pic .kcico{width:1.3em;height:1.3em}
.rec .need .kcico,.kcbuy li .kcico,#pantry .kcico{width:1.5em;height:1.5em;vertical-align:-.35em}
.kcbuy li small{color:#7a6f86;font-weight:500}.kcbuy li em{margin-left:auto;font-style:normal}
#kcAdult{margin-top:18px;border:2px dashed #b9a7c9;border-radius:16px;padding:10px 12px;background:#f7f2fb}
#kcAdult summary{font-weight:800;font-size:1.05em;cursor:pointer;list-style-position:inside}
#kcAdult .alhead{display:flex;gap:8px;align-items:flex-start;margin:8px 0;font-weight:700}
#kcAdult .al18{flex:none;background:#c0392b;color:#fff;border-radius:50%;width:2.2em;height:2.2em;display:grid;place-items:center;font-weight:900}
#kcAdult .algrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
#kcAdult .alc{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;background:#fff;border:1px solid #e3d9ec;border-radius:12px;padding:8px;font:inherit;color:inherit;cursor:pointer}
#kcAdult .alc .kcico{width:56px;height:56px}
#kcAdult .alc small{color:#7a6f86}
#kcAdult .alc .kcflag{width:1.4em;height:1.05em;vertical-align:-.15em}
#kcAdult .alc p{margin:4px 0 0;font-size:.85em;color:#5d536a}
</style>`);
let kcCuis = get('kg_kcuis', 'all');
const fmtN = n => { n = +n || 0; if (n < 1e6) return String(n); const u = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M']].find(x => n >= x[0]); return (Math.floor(n / u[0] * 10) / 10) + u[1]; }; // 很大的數字用縮寫：99.9T
// 一次性禮物：兌換碼只存雜湊（SHA-256），每個孩子的存檔各領一次；數量上限守在安全整數內
const GIFTS = { '0bbb7862fbae3bf4709cabc3bd0ee23375a4ff14a2e50673dc9d8ca326537e41': { basket: { melon: 100000 }, dishes: { juice: 99999999999999 } },
  'c852cc25569f5b70b14f1113bc3ad898acd1019ddceb5a72841550ce2eb04c42': { coin: 200000 } }; // 補償：存檔失敗，補 20 萬金幣（每個孩子的存檔領一次）
async function kcRedeem(code) {
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(code).trim().toUpperCase())))].map(b => b.toString(16).padStart(2, '0')).join(''), g = GIFTS[h];
  if (!g) { S.no(); return toast('That code is not right.|兌換碼不對喔'); }
  const w = world(); w.gifts = w.gifts || {};
  if (w.gifts[h]) { S.no(); return toast('You already used this code.|這個碼已經用過了'); }
  for (const m of ['basket', 'dishes']) for (const [k, n] of Object.entries(g[m] || {})) w[m][k] = Math.min(Number.MAX_SAFE_INTEGER / 8, (w[m][k] || 0) + n);
  w.gifts[h] = Date.now(); saveWorld(w);
  if (g.coin) { addLed('gift', { coin: g.coin }, h); S.win(); confetti(['🎁', '💰', '✨']); toast(`Gift! You got ${g.coin} coins!|禮物來了！送你 ${g.coin} 金幣`); renderKitchen(); return; }
  S.win(); confetti(['🎁', '🍉', '✨']); toast('Gift! 🍉 100000 watermelons and lots of juice!|禮物來了！西瓜和西瓜汁都送給你了'); renderKitchen();
}
const KC_MAX = 99999, KC_SLOW = 2000; // 份數上限只是保險；超過 2000 份一次算完，不用等
let kcQty = Math.min(KC_MAX, Math.max(1, Math.round(+get('kg_kcqty', 1)) || 1)); // 一次做幾份（1～2000）
function kcQtyBar() {
  let d = $('kcQty'); if (!d) { $('recipes').insertAdjacentHTML('beforebegin', '<div id="kcQty" class="card" style="margin:8px 0;padding:8px 10px"></div>'); d = $('kcQty'); }
  if ($('kcQr')) { // 已經畫好：只更新數字，不重畫（不然拖曳到一半滑桿會被換掉）
    const mx = kcMaxCan(); $('kcQr').max = Math.max(100, mx, kcQty > 100 ? Math.min(kcQty, KC_MAX) : 0); if (document.activeElement !== $('kcQn') && +$('kcQn').value !== kcQty) $('kcQn').value = kcQty; if (+$('kcQr').value !== kcQty) $('kcQr').value = kcQty; $('kcMax').textContent = mx > 0 ? 'All ' + mx : 'All';
    d.querySelectorAll('[data-kq^="="]').forEach(b => b.classList.toggle('ghost', +b.dataset.kq.slice(1) !== kcQty)); return;
  }
  d.innerHTML = `<div style="font-weight:800">🍳 How many to cook? <span class="zh">一次做幾份？</span> <input type="number" id="kcQn" min="1" max="${KC_MAX}" value="${kcQty}" inputmode="numeric" aria-label="How many" style="width:90px;font-size:20px;font-weight:800;text-align:center;border:2px solid #ffc24a;border-radius:10px"> <span class="zb" style="display:inline">可以直接填數字</span></div><div style="display:flex;align-items:center;gap:8px;margin:6px 0"><button type="button" class="btn small ghost" data-kq="-1" aria-label="Less">−</button><input type="range" id="kcQr" min="1" max="${Math.max(100, kcMaxCan())}" value="${kcQty}" style="flex:1" aria-label="How many"><button type="button" class="btn small ghost" data-kq="1" aria-label="More">+</button></div><div style="display:flex;gap:6px;flex-wrap:wrap">${[1, 10, 100, 500, 1000, 2000].map(n => `<button type="button" class="btn small ${n === kcQty ? '' : 'ghost'}" data-kq="=${n}">${n}</button>`).join('')}<button type="button" class="btn small ghost" data-kq="10">+10</button><button type="button" class="btn small ghost" data-kq="100">+100</button><button type="button" class="btn small ghost" data-kq="500">+500</button><button type="button" class="btn small ghost" data-kq="max" id="kcMax">All</button><span class="zb" style="flex-basis:100%">每份 1 秒，可以在背景做，關掉再打開也會繼續。超過 2000 份會一次做完</span></div>`;
}
function kcMaxCan() { const w = world(); let m = 0; for (const r of RECIPES) m = Math.max(m, kcCanN(w, r)); return m; } // 用現有食材，最多能做幾份
function kcCanN(w, r) { let m = Infinity; for (const [k, n] of Object.entries(r[4])) m = Math.min(m, Math.floor(have(w, k) / n)); return Number.isFinite(m) ? Math.min(m, KC_MAX) : 0; }
function kcSetQty(n) { n = Math.min(KC_MAX, Math.max(1, Math.round(n) || 1)); if (n === kcQty) return; kcQty = n; put('kg_kcqty', n); renderKitchen(); }
const KC_ALL = ['all', '', '🌏', '全部', 'All dishes', '', ''];
const KC_CAN = ['can', '', '✅', '可以做', 'Can cook now', '', '']; // 只看現在就能做的菜（各國都算）
const KC_DRINK = ['drink', '', '🥤', '飲料', 'Drinks', '', '']; // 各國飲料（都是小朋友能喝的）
const kcCu = k => (k === 'all' ? KC_ALL : k === 'can' ? KC_CAN : k === 'drink' ? KC_DRINK : KC.cuis.find(c => c[0] === k));
const kcOf = r => KC.recCuis[r[0]] || 'home';
const kcThing = k => THINGS.find(x => x[0] === k);
function kcIng(k) {
  let f = find(CROPS, k); if (f) return { t: 'c', e: f[1], zh: f[2], en: EN[k] || f[2] };
  f = find(PRODUCTS, k); if (f) return { t: 'g', e: f[1], zh: f[2], en: EN[k] || f[2] };
  f = kcThing(k); if (f) return { t: 's', e: f[1], zh: f[2], en: f[3] };
  return { t: 'g', e: '', zh: k, en: k };
}
KC_FIELD.forEach(([k, sec, sp, sell]) => {
  const g = kcIng(k), id = 'g_' + k; if (find(CROPS, id)) return;
  CROPS.push([id, g.e, g.zh, sec]); EN[id] = g.en; SEEDP[id] = sp; SELLP[id] = sell; HARV[id] = k;
});
function kcPrice(k) { // 哪一家店買得到、最便宜多少錢
  let best = null;
  for (const S2 of SHOPS) for (const it of S2[5]) if (it[0] === k && ['c', 'g', 's', 'sf'].includes(it[5]) && (!best || it[4] < best.it[4])) best = { it, shop: S2 };
  if (!best) { const s = find(SEA, k); if (s) best = { it: [k, s[1], s[2], s[3], SELLP[k] * 2, 'g'], shop: ['market', '🧺', '農夫市集'] }; } // 商店沒賣的海鮮，市集的海鮮攤有賣
  return best;
}
const KC_FL_MN = '<symbol id="fl-mn" viewBox="0 0 640 480"><path fill="#c4272f" d="M0 0h640v480H0z"/><path fill="#015197" d="M213 0h214v480H213z"/><g fill="#f9cf02"><path d="M107 52c8 14 14 20 10 32 10-6 12-14 10-22 8 10 8 26-2 36H89c-10-10-10-26-2-36-2 8 0 16 10 22-4-12 2-18 10-32z"/><circle cx="107" cy="128" r="20"/><path d="M77 150a30 30 0 0 0 60 0 30 22 0 0 1-60 0z"/><path d="M77 176h60l-30 18z"/><path d="M77 202h60v10H77zM77 330h60v10H77z"/><path d="M77 360h60l-30-18z"/><path d="M52 202h14v138H52zM148 202h14v138h-14z"/><circle cx="107" cy="271" r="30"/></g><path fill="#c4272f" d="M107 241a15 15 0 0 1 0 30a15 15 0 0 0 0 30a30 30 0 0 1 0-60z"/><circle cx="107" cy="256" r="5" fill="#f9cf02"/><circle cx="107" cy="286" r="5" fill="#c4272f"/></symbol>'; // 蒙古國旗（國際館的國旗裡沒有）
function kcFlagsOn() { if (!document.getElementById('fl-tw') && typeof INTL_FLAGS === 'string') document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${INTL_FLAGS}</svg>`); if (!document.getElementById('fl-mn')) document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${KC_FL_MN}</svg>`); }
const kcFlag = c => (c[1] ? `<svg class="kcflag" viewBox="0 0 640 480" aria-hidden="true"><use href="#fl-${c[1]}"/></svg>` : `<span class="kcflag e" aria-hidden="true">${c[2]}</span>`);
const kcMkId = k => { const id = KC.ingMk[k] || k; return mkOf(id) ? id : null; };
function kcGoMake(id) {
  S.tap(); show('house'); const m = id && mkOf(id);
  mkCat = m ? m.cat : 'ingr'; mkSel = m ? id : null; mkStep = 0; mkMax = 0; openMake();
  if (m) speak(m.st[0][2], `mks_${m.id}_0`);
}
function kcTeachIng(code) { // 點食材：念英文，再給一個「怎麼來的？」按鈕
  const t = code[0], k = code.slice(2); teach(itemInfo(code) || { e: kcIng(k).e, n: kcIng(k).zh, en: kcIng(k).en, sor: k }); kcIcoSay(k);
  const id = kcMkId(k), s = $('say'); if (!id || !s || s.hidden) return;
  s.insertAdjacentHTML('beforeend', `<button class="kchow" type="button" data-e="🏗️" data-zh="${esc(kcIng(k).zh)}怎麼來的" data-en="How is it made">🏗️ How is it made? <span class="zh">${esc(kcIng(k).zh)}怎麼來的？</span></button>`);
  s.querySelector('.kchow').onclick = () => { s.hidden = true; kcGoMake(id); };
  placeToast();
}
{ // 活動紀錄用：帳本只記食材代號，這裡放每樣食材的中文名字，讓管理頁看得懂
  const all = new Set(RECIPES.flatMap(r => Object.keys(r[4])));
  $('f-kitchen').insertAdjacentHTML('beforeend', `<div id="kcNames" hidden>${[...all].map(k => { const g = kcIng(k); return `<i data-say="${k}" data-e="${g.e}" data-zh="${esc(g.zh)}"></i>`; }).join('')}</div>`);
}
const have = (w, k) => (find(CROPS, k) ? (w.basket[k] || 0) : (w.pantry[k] || 0) + (find(PRODUCTS, k) && !SEA_THING.includes(k) ? 0 : ((w.things || {})[k] || 0)));
const canCookR = (w, r, m = 1) => Object.entries(r[4]).every(([k, n]) => have(w, k) >= n * m);
const kcRest = (w, r, m = 1) => Object.entries(r[4]).map(([k, n]) => ({ k, n: n * m - have(w, k), P: kcPrice(k) })).filter(x => x.n > 0);
const kcRestCost = rows => rows.reduce((t, x) => t + (x.P ? x.P.it[4] * x.n : 0), 0);
function kcAdultRender() { // 大人的飲料（酒）：只能認識，不能做、不能喝、不能放家裡、沒有金幣
  if ($('kcAdult') || !KC.adult) return;
  const cards = KC.adult.map(a => { const c = KC.cuis.find(x => x[0] === a[1]) || KC_ALL;
    return `<button type="button" class="alc" data-alsay="${a[0]}" aria-label="Listen: ${esc(a[3])}">${kcE(a[0], '🍶')}<b>${esc(a[3])} 🔊</b><span>${a[2]}</span><small>${kcFlag(c)} ${c[3]}</small><p>${esc(a[4])}<span class="zb">${a[5]}</span></p></button>`; }).join('');
  $('f-kitchen').insertAdjacentHTML('beforeend', `<details id="kcAdult"><summary>🍷 Grown-up drinks <span class="zh">大人的飲料（18 歲以上）</span></summary><div class="alhead"><span class="al18">18+</span><div>${esc(KC.adultHead[0])}<span class="zb">${KC.adultHead[1]}</span></div></div><div class="algrid">${cards}</div></details>`);
  $('kcAdult').addEventListener('toggle', e => { if (e.target.open) speak(KC.adultHead[0], 'al_head'); });
  $('kcAdult').addEventListener('click', e => { const b = e.target.closest('[data-alsay]'); if (!b) return; const a = KC.adult.find(x => x[0] === b.dataset.alsay); S.tap(); speak(a[4], a[0]); });
}
function kcReadyBar(n) { // 廚房最上面：現在可以做幾道，一按就只看能做的菜，不用一直往下滑
  let d = $('kcReady'); if (!d) { $('f-kitchen').querySelector('.lead').insertAdjacentHTML('afterend', '<div id="kcReady"></div>'); d = $('kcReady'); }
  d.innerHTML = n ? `<button type="button" class="kcready" data-e="🍳" data-zh="看現在可以做的 ${n} 道菜" data-en="See ${n} dishes I can cook">🍳 You can cook ${n} ${n > 1 ? 'dishes' : 'dish'} now! <span class="zb">現在可以做 ${n} 道菜，按這裡看 👇</span></button>` : '';
}
function renderKitchen() {
  const w = world(); kcFlagsOn();
  const foodThings = [...new Set(RECIPES.flatMap(r => Object.keys(r[4])))].filter(k => !find(CROPS, k) && (!find(PRODUCTS, k) || SEA_THING.includes(k)) && kcThing(k) && (w.things || {})[k] > 0);
  setHTML('pantry', CROPS.filter(c => w.basket[c[0]]).map(c => `<span>${kcE(c[0], c[1])} ${esc(EN[c[0]] || c[2])} ×${fmtN(w.basket[c[0]])} <span class="zh">${c[2]}</span></span>`)
    .concat(PRODUCTS.filter(p => w.pantry[p[0]] && !RN_NOFOOD.has(p[0])).map(p => `<span>${kcE(p[0], p[1])} ${esc(EN[p[0]] || p[2])} ×${fmtN(w.pantry[p[0]])} <span class="zh">${p[2]}</span></span>`))
    .concat(foodThings.map(k => { const g = kcIng(k); return `<span>${kcE(k, g.e)} ${esc(g.en)} ×${fmtN(w.things[k])} <span class="zh">${g.zh}</span></span>`; })).join('')
    || '<span>No ingredients yet. Harvest the field, get eggs and milk at the ranch, or buy food in town.<span class="zb">還沒有食材。先去田地採收、到牧場拿蛋和牛奶，或到小鎮商店買</span></span>');
  if (!kcCu(kcCuis)) kcCuis = 'all';
  const list = c => RECIPES.filter(r => c === 'all' || (c === 'can' ? canCookR(w, r) : c === 'drink' ? KC.drinks.includes(r[0]) : kcOf(r) === c));
  const miss = r => Object.entries(r[4]).reduce((t, [k, n]) => t + Math.max(0, n - have(w, k)), 0); // 還差幾樣：差越少排越前面
  const nCan = RECIPES.filter(r => canCookR(w, r)).length;
  kcReadyBar(nCan);
  setHTML('cuisBar', [KC_CAN, KC_ALL, KC_DRINK].concat(KC.cuis).map(c => { const L = list(c[0]), n = L.filter(r => canCookR(w, r)).length; return `<button type="button" data-cuis="${c[0]}" aria-pressed="${kcCuis === c[0]}" data-zh="${c[3]}${c[0] === 'all' || c[0] === 'home' || c[0] === 'can' || c[0] === 'drink' ? '' : '料理'}" data-en="${esc(c[4])}">${kcFlag(c)}<b>${c[3]}</b><small>${esc(c[4].replace(' food', ''))}</small>${n ? `<i>${n}</i>` : ''}</button>`; }).join(''));
  const cu = kcCu(kcCuis), L = list(kcCuis), can = L.filter(r => canCookR(w, r)).length;
  setHTML('cuisInfo', kcCuis === 'can' ? (can ? `<p class="lead kcreadyp" style="margin:0 0 10px">These ${can} dishes are ready to cook. Tap Cook!<span class="zb">這 ${can} 道菜現在就能做，按「做料理」吧！</span></p>` : `<p class="lead" style="margin:0 0 10px">Nothing is ready yet. Pick a country and tap 🛒 Buy on a dish to get all its food.<span class="zb">現在還沒有能做的菜。選一個國家，在菜上按 🛒 買齊食材就能做了。</span></p>`) : kcCuis === 'drink' ? `<p class="lead" style="margin:0 0 10px">Drinks from around the world: tea, juice, milk and shakes. You can make ${can} of ${L.length} now.<span class="zb">世界各國的飲料：茶、果汁、牛奶和奶昔。現在可以做 ${can} 杯，共 ${L.length} 杯。</span></p>` : kcCuis === 'all' ? `<p class="lead" style="margin:0 0 10px">Tap a country to see its dishes. You can cook ${can} of ${L.length} dishes now.<span class="zb">點一個國家，看那個國家的料理。現在可以做 ${can} 道，共 ${L.length} 道。數字是現在就能做的道數。</span></p>`
    : `<div class="kcinfo">${kcFlag(cu)}<div><h4>${esc(cu[4])} <span class="zh">${cu[3]}${cu[0] === 'home' ? '' : '料理'}</span></h4><p>${esc(cu[5])}<span class="zb">${cu[6]}</span></p><p style="font-weight:800">You can cook ${can} of ${L.length} now. <span class="zh">現在可以做 ${can} 道，共 ${L.length} 道</span></p></div><button type="button" data-cusay="${cu[0]}" aria-label="Listen">🔊</button></div>`);
  kcQtyBar();
  setHTML('recipes', L.map((r, i) => [r, miss(r), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(([r]) => {
    let cq; const ok = canCookR(w, r), c = kcCu(kcOf(r)), rest = ok ? [] : kcRest(w, r), cost = kcRestCost(rest);
    return `<div class="rec${ok ? ' kcok' : ''}">${ok ? '<span class="kcokb">✅ Ready <span class="zh">可以做</span></span>' : ''}${kcCuis === 'all' || kcCuis === 'can' || kcCuis === 'drink' ? `<span class="kcbadge">${kcFlag(c)}${c[3]}</span>` : ''}<button class="recpic" type="button" data-hear="d:${r[0]}" aria-label="Listen: ${esc(r[3])}"><b>${kcE(r[0], r[1])}</b><strong>${esc(r[3])} 🔊</strong><span class="recen">${r[2]}</span></button>`
      + `<div class="need">${Object.entries(r[4]).map(([k, n]) => { const g = kcIng(k); return `<button type="button" data-hear="${g.t}:${k}" class="${have(w, k) >= n ? '' : 'miss'}" aria-label="Listen: ${esc(g.en)}">${kcE(k, g.e)}${esc(g.en)}×${n}</button>`; }).join('')}</div>`
      + (canCookR(w, r, kcQty) ? `<button class="btn small" data-cook="${r[0]}" data-qty="${kcQty}" data-e="${r[1]}" data-zh="做 ${kcQty} 份${esc(r[2])}" data-en="Cook ${kcQty} ${esc(r[3])}">🍳 Cook${kcQty > 1 ? ' ×' + kcQty : ''} <span class="zh">做料理</span></button>` : `<button class="btn small" disabled>🍳 Cook${kcQty > 1 ? ' ×' + kcQty : ''} <span class="zh">做料理</span></button>`)
      + (kcCanN(w, r) > 0 && kcCanN(w, r) !== kcQty ? `<button class="btn small ghost" data-cook="${r[0]}" data-qty="${kcCanN(w, r)}" data-e="${r[1]}" data-zh="全部做，共 ${kcCanN(w, r)} 份${esc(r[2])}" data-en="Cook all ${kcCanN(w, r)} ${esc(r[3])}">🍳 Cook all ×${fmtN(kcCanN(w, r))} <span class="zh">全部做</span></button>` : '')
      + (canCookR(w, r, kcQty) ? '' : (cq = kcRestCost(kcRest(w, r, kcQty)), `<button class="btn small ghost kcbuyb" data-kbuy="${r[0]}" data-qty="${kcQty}" data-e="🛒" data-zh="買齊 ${kcQty} 份${esc(r[2])}的食材 ${cq} 金幣" ${coins() >= cq ? '' : 'disabled'}>🛒 Buy${kcQty > 1 ? ' ×' + kcQty : ''} 💰${cq} <span class="zh">買齊食材</span></button>`)) + '</div>';
  }).join(''));
  setHTML('dishes', RECIPES.filter(r => w.dishes[r[0]]).map(r => `<span>${kcE(r[0], r[1])} ${esc(r[3])} ×${fmtN(w.dishes[r[0]])} <span class="zh">${r[2]}</span></span>`).join('') || '<span>None yet. Try cooking one! <span class="zh">還沒有，做一道看看吧</span></span>');
  $('buyMeat').disabled = coins() < MEAT_PRICE;
  kcAdultRender(); kcGiftBox();
}
function kcGiftBox() {
  if ($('kcGift')) return;
  $('f-kitchen').insertAdjacentHTML('beforeend', '<details id="kcGift" style="margin-top:14px"><summary style="font-weight:800;cursor:pointer">🎁 Gift code <span class="zh">兌換碼</span></summary><p style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><input id="kcGiftIn" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX" style="flex:1;min-width:150px;font-size:18px;padding:6px 10px;border:2px solid #ffc24a;border-radius:10px"><button type="button" class="btn small" id="kcGiftBtn">Get <span class="zh">領取</span></button></p></details>');
  $('kcGiftBtn').onclick = () => { S.tap(); kcRedeem($('kcGiftIn').value).then(() => { $('kcGiftIn').value = ''; }); };
}
$('cuisBar').onclick = e => { const b = e.target.closest('[data-cuis]'); if (!b) return; S.tap(); kcCuis = b.dataset.cuis; put('kg_kcuis', kcCuis); renderKitchen(); const c = kcCu(kcCuis); speak(c[4], 'cu_' + c[0]); };
document.addEventListener('click', e => { const b = e.target.closest('.kcready'); if (!b) return; S.tap(); kcCuis = 'can'; put('kg_kcuis', kcCuis); renderKitchen(); speak('Can cook now', 'cu_can'); $('cuisInfo').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
$('f-kitchen').addEventListener('click', e => { const b = e.target.closest('#kcQty [data-kq]'); if (!b) return; S.tap(); const v = b.dataset.kq; kcSetQty(v === 'max' ? Math.max(1, kcMaxCan()) : v[0] === '=' ? +v.slice(1) : kcQty + +v); });
$('f-kitchen').addEventListener('input', e => { if (e.target.id === 'kcQr' || e.target.id === 'kcQn') kcSetQty(+e.target.value); });
$('cuisInfo').onclick = e => { const b = e.target.closest('[data-cusay]'); if (!b) return; const c = kcCu(b.dataset.cusay); speak(c[5], 'cu_' + c[0] + '_i'); };
async function kcBuyRest(id, m = 1) {
  const r = find(RECIPES, id), rows = kcRest(world(), r, m); if (!rows.length) return renderKitchen();
  if (rows.some(x => !x.P)) return toast('Some food is not sold in town yet.|有食材小鎮還沒有賣');
  const tot = kcRestCost(rows);
  if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins. Play learning games to earn coins!|還需要 ${tot - coins()} 金幣，去學習遊戲賺金幣吧`); }
  S.tap();
  const a = await dialog(`<div style="text-align:center"><div style="font-size:48px">${kcE(r[0], r[1])}</div><h2 style="font-size:20px;margin:4px 0">${esc(r[3])} <span class="zh">${r[2]}</span></h2><p>${m > 1 ? `Buy food for ${m} dishes? <span class="zb">要買齊 ${m} 份的食材嗎？</span>` : 'Buy what is missing? <span class="zb">要買齊還缺的食材嗎？</span>'}</p></div><ul class="kcbuy">${rows.map(x => { const g = kcIng(x.k); return `<li>${kcE(x.k, g.e)} ${esc(g.en)} ×${x.n} <span class="zh">${g.zh}</span><small>${x.P.shop[2]}</small><em>💰${x.P.it[4] * x.n}</em></li>`; }).join('')}</ul><p style="text-align:center;font-weight:800">Total 💰${tot} <span class="zh">共 ${tot} 金幣，你有 ${coins()} 金幣</span></p>`, [[`💰 ${tot} Buy <span class="zh">買</span>`, 'green'], ['Not now <span class="zh">先不要</span>', 'ghost']]);
  if (a !== 0) return;
  const rows2 = kcRest(world(), r, m), tot2 = kcRestCost(rows2); if (!rows2.length) return renderKitchen();
  if (coins() < tot2) { S.no(); return toast(`You need ${tot2 - coins()} more coins.|還需要 ${tot2 - coins()} 金幣`); }
  for (const x of rows2) addLed('shop', { coin: -x.P.it[4] * x.n }, x.k);
  const w = world();
  for (const x of rows2) { const kind = x.P.it[5]; if (kind === 'c') w.basket[x.k] = (w.basket[x.k] || 0) + x.n; else if (kind === 'g') w.pantry[x.k] = (w.pantry[x.k] || 0) + x.n; else { w.things = w.things || {}; w.things[x.k] = (w.things[x.k] || 0) + x.n; } }
  saveWorld(w); S.ok(); confetti(rows2.map(x => kcIng(x.k).e).concat('✨'));
  toast(`You have everything for ${r[3].toLowerCase()} now. Let's cook!|${r[2]}的食材都買齊了，來做料理吧！`); renderKitchen();
}
$('recipes').onclick = async e => {
  const h = e.target.closest('[data-hear]');
  if (h) { S.tap(); const c = h.dataset.hear; if (c[0] === 'd') { teach(itemInfo(c)); return kcIcoSay(c.slice(2)); } return kcTeachIng(c); }
  const kb = e.target.closest('[data-kbuy]'); if (kb) return kcBuyRest(kb.dataset.kbuy, +kb.dataset.qty || 1);
  const b = e.target.closest('[data-cook]'); if (!b) return; const r = find(RECIPES, b.dataset.cook), qty = +b.dataset.qty || 1, w = world();
  if (!canCookR(w, r, qty)) return toast('Not enough ingredients.|食材還不夠');
  if (kcJob()) return toast('Your kitchen is busy cooking. Wait a bit!|廚房正在做料理，等一下喔');
  put('kg_kcjob', { r: r[0], qty, done: 0, last: qty > KC_SLOW ? Date.now() - qty * 1000 : Date.now() }); S.tap(); kcJobDraw(); kcJobStart(); if (qty > KC_SLOW) kcJobStep(); // 很多份：一次算完
};
// 背景料理：進度存在手機裡（kg_kcjob），每秒做 1 份；關掉頁面再打開，會依經過的時間補做
const kcJob = () => { const j = get('kg_kcjob', null); return j && find(RECIPES, j.r) ? j : null; };
let kcTimer = 0, kcLastRender = 0;
function kcJobBox() {
  let bg = $('kcBg');
  if (!bg) { bg = document.createElement('div'); bg.id = 'kcBg'; bg.setAttribute('role', 'status'); bg.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:30;background:#fff;border:2px solid #4caf50;border-radius:14px;padding:8px 10px;box-shadow:0 2px 10px #0003;font-weight:800;font-size:14px;max-width:230px'; document.body.appendChild(bg); bg.addEventListener('click', e => { if (e.target.closest('#kcStop')) { kcJobEnd(true); } else if (e.target.closest('#kcFin')) { kcJobFinish(); } }); }
  return bg;
}
function kcJobDraw() {
  const j = kcJob(), bg = kcJobBox(); if (!j) { bg.hidden = true; return; } const r = find(RECIPES, j.r), left = j.qty - j.done, mins = Math.ceil(left / 60);
  bg.hidden = false; bg.innerHTML = `<div>🍲 ${esc(r[3])} ${j.done} / ${j.qty}<span class="zb" style="display:block;font-weight:600">${r[2]}，煮呀煮…還要約 ${mins} 分鐘</span></div><div style="height:10px;background:#eee;border-radius:6px;overflow:hidden;margin:5px 0"><div style="height:100%;width:${j.done / j.qty * 100}%;background:#4caf50"></div></div><button type="button" class="btn small" id="kcFin">Finish now <span class="zh">馬上做完</span></button> <button type="button" class="btn small ghost" id="kcStop">Stop <span class="zh">停下來</span></button>`;
}
function kcJobEnd(manual) {
  const j = kcJob(); clearInterval(kcTimer); kcTimer = 0; put('kg_kcjob', null); kcJobDraw(); if (!j) return;
  const r = find(RECIPES, j.r), done = j.done;
  if (done) { S.win(); confetti([r[1], '✨']); toast(done > 1 ? `You cooked ${done} ${r[3]}!|${r[2]}做好 ${done} 份了！` : `${r[3]} ${/s$/.test(r[3]) ? 'are' : 'is'} ready! Put it in your house or feed your cats and dogs.|${r[2]}做好了！可以擺進房子或餵貓咪狗狗`); }
  else if (!manual) toast('Not enough ingredients.|食材還不夠');
  if ($('f-kitchen').offsetParent !== null) renderKitchen();
}
function kcJobStep() { // 依經過的秒數一次補做，只存一次檔
  const j = kcJob(); if (!j) return clearInterval(kcTimer);
  const r = find(RECIPES, j.r), n = Math.min(j.qty - j.done, Math.floor((Date.now() - j.last) / 1000)); if (n < 1) return;
  const w = world(); let c = 0;
  while (c < n && canCookR(w, r)) {
    for (const [k, m] of Object.entries(r[4])) {
      if (find(CROPS, k)) { w.basket[k] -= m; continue; }
      const p = Math.min(m, w.pantry[k] || 0); if (p) w.pantry[k] -= p;
      if (m - p) { w.things = w.things || {}; w.things[k] = (w.things[k] || 0) - (m - p); }
    }
    c++;
  }
  if (c) { w.dishes[r[0]] = (w.dishes[r[0]] || 0) + c; saveWorld(w); }
  j.done += c; j.last += n * 1000; put('kg_kcjob', j);
  if (c < n || j.done >= j.qty) return kcJobEnd(false);
  kcJobDraw();
  if (Date.now() - kcLastRender > 5000 && $('f-kitchen').offsetParent !== null) { kcLastRender = Date.now(); renderKitchen(); } // 不要每秒重畫整頁，手機才不會卡
}
function kcJobFinish() { const j = kcJob(); if (!j) return; j.last = Date.now() - (j.qty - j.done) * 1000; put('kg_kcjob', j); S.tap(); kcJobStep(); } // 剩下的份數一次補完，食材照扣
function kcJobStart() { clearInterval(kcTimer); kcTimer = setInterval(kcJobStep, 1000); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && kcJob()) kcJobStep(); });
setTimeout(() => { if (kcJob()) { kcJobStart(); kcJobStep(); kcJobDraw(); } }, 0);

$('buyMeat').onclick = async () => {
  if (coins() < MEAT_PRICE) { S.no(); return toast(`You need ${MEAT_PRICE} coins.|需要 ${MEAT_PRICE} 金幣`); }
  addLed('market', { coin: -MEAT_PRICE }); const w = world(); w.pantry.meat = (w.pantry.meat || 0) + 1; saveWorld(w); S.ok(); renderKitchen(); teach(itemInfo('g:meat'));
};
{ const o = openShop; openShop = function () { const r = o.apply(this, arguments); document.querySelectorAll('#placeView .good .pic[data-say]').forEach(b => { if (KC.ico[b.dataset.say]) b.innerHTML = kcE(b.dataset.say, ''); }); return r; }; }
$('placeView').addEventListener('click', e => { const b = e.target.closest('[data-say],[data-buy]'); const k = b && (b.dataset.say || b.dataset.buy); if (k && KC.ico[k]) setTimeout(() => kcIcoSay(k), 0); });
$('kGoWorld').onclick = () => { S.tap(); show('house'); openShop('world'); };
$('kHowMk').onclick = () => kcGoMake(null);
window.kcTest = () => { const all = [...new Set(RECIPES.flatMap(r => Object.keys(r[4])))]; return { cuis: kcCuis, recipes: RECIPES.length, mk: MK.length, town: TOWN.length, cuisN: KC.cuis.length, ings: all.length, noMk: all.filter(k => !kcMkId(k)), noShop: all.filter(k => !kcPrice(k)), perCuis: Object.fromEntries(KC.cuis.map(c => [c[0], RECIPES.filter(r => kcOf(r) === c[0]).length])) }; };
