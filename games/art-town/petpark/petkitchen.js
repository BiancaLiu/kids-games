/* 【petpark/petkitchen.js】寵物廚房：食譜、做飯、餵寵物 */
/* ===== 寵物廚房：用買來的食材做寵物的食物，餵給寵物吃（petpark/pk.js） ===== */
TOWN.push('petkitchen'); PLACES.petkitchen = ['🥣', '寵物廚房', 'Pet kitchen', '#ff9f68'];
// [代號, 圖, 中文, 英文, 給哪種寵物, 食材 {代號: 數量}, 英文為什麼健康, 中文]
const PK_RECIPES = [
  ['pk_dogrice', '🍚', '狗狗雞肉飯', 'Chicken rice for dogs', 'dog', { chicken: 1, rice: 1, carrot: 1 }, 'Plain chicken, rice and carrots are healthy for dogs. No salt and no onion!', '原味的雞肉、白飯和紅蘿蔔對狗狗很健康。不加鹽，也不加洋蔥！'],
  ['pk_dogcookie', '🍪', '南瓜狗餅乾', 'Pumpkin dog cookies', 'dog', { pumpkin: 1, flour: 1, egg: 1 }, 'Pumpkin cookies with no sugar and no chocolate are a good dog treat.', '不加糖、不加巧克力的南瓜餅乾，是狗狗的好點心。'],
  ['pk_catmash', '🐟', '鮭魚雞肉泥', 'Salmon and chicken mash', 'cat', { salmon: 1, chicken: 1 }, 'Cats need meat. Cooked fish and chicken are great for them.', '貓咪需要吃肉，煮熟的魚和雞肉最適合牠們。'],
  ['pk_catbites', '🍳', '雞肉蛋丁', 'Chicken and egg bites', 'cat', { chicken: 1, egg: 1 }, 'Cooked egg and chicken give cats lots of protein.', '煮熟的蛋和雞肉，給貓咪很多蛋白質。'],
  ['pk_bunsalad', '🥗', '兔兔生菜沙拉', 'Bunny salad', 'rabbit', { lettuce: 1, bokchoy: 1, carrot: 1 }, 'Rabbits love leafy greens. A little carrot is a sweet treat.', '兔子最愛綠葉菜，一點點紅蘿蔔是甜甜的點心。'],
  ['pk_hambowl', '🥦', '鼠鼠蔬菜碗', 'Hamster veggie bowl', 'ham', { broccoli: 1, carrot: 1, egg: 1 }, 'Hamsters can eat tiny bits of veggies and cooked egg.', '三線鼠可以吃一點點蔬菜和煮熟的蛋。'],
  ['pk_hogbowl', '🥚', '刺蝟蛋白碗', 'Hedgehog protein bowl', 'hedgehog', { chicken: 1, egg: 1, pumpkin: 1 }, 'Hedgehogs need protein, like chicken and egg. A little pumpkin is good too.', '刺蝟需要蛋白質，像雞肉和蛋；一點點南瓜也很好。'],
  ['pk_turtleplate', '🦐', '烏龜鮮蝦青菜', 'Turtle shrimp and greens', 'turtle', { lettuce: 1, bokchoy: 1, shrimp: 1 }, 'Pet turtles eat leafy greens and a little shrimp.', '寵物烏龜吃綠葉菜，還有一點點蝦子。'],
  ['pk_parrotfruit', '🍌', '鸚鵡水果盤', 'Parrot fruit plate', 'parrot', { apple: 1, banana: 1, corn: 1 }, 'Parrots love fruit and corn. Take the apple seeds out first!', '鸚鵡喜歡水果和玉米。蘋果籽要先拿掉喔！'],
  ['pk_ponysnack', '🥕', '小馬蘋果點心', 'Pony apple snack', 'pony', { apple: 1, carrot: 1 }, 'Ponies love apples and carrots, cut into small pieces.', '小馬喜歡蘋果和紅蘿蔔，要切成小塊。'],
  ['pk_dogbeef', '🍠', '牛肉地瓜餐', 'Beef and sweet potato bowl', 'dog', { meat: 1, sweetpotato: 1, carrot: 1 }, 'Plain cooked beef and sweet potato give dogs lots of energy.', '煮熟的原味牛肉和地瓜，給狗狗滿滿的力氣。'],
  ['pk_dogsalmon', '🎃', '鮭魚南瓜泥', 'Salmon and pumpkin mash', 'dog', { salmon: 1, pumpkin: 1 }, 'Cooked salmon is good for a shiny coat. Pumpkin is good for the tummy.', '煮熟的鮭魚讓毛亮亮的，南瓜對肚子很好。'],
  ['pk_dogcrunch', '🥒', '小黃瓜蘋果脆片', 'Cucumber and apple crunchies', 'dog', { cucumber: 1, apple: 1 }, 'Crunchy cucumber and apple are cool snacks for dogs. Take out the apple seeds!', '脆脆的小黃瓜和蘋果是清涼的點心。蘋果籽要拿掉！'],
  ['pk_dogyogurt', '🥛', '香蕉優格杯', 'Banana yogurt cup', 'dog', { banana: 1, yogurt: 1 }, 'A little plain yogurt and banana is a sweet treat. No sugar added!', '一點點原味優格加香蕉，是甜甜的點心。不要加糖！'],
  ['pk_catsalmonegg', '🍳', '鮭魚炒蛋', 'Salmon and egg scramble', 'cat', { salmon: 1, egg: 1 }, 'Cats love cooked fish and egg. Always cook them first!', '貓咪喜歡煮熟的魚和蛋。一定要先煮熟！'],
  ['pk_catshrimp', '🦐', '鮮蝦雞肉丸', 'Shrimp and chicken balls', 'cat', { shrimp: 1, chicken: 1 }, 'Cooked shrimp and chicken are tasty meat for cats.', '煮熟的蝦子和雞肉，是貓咪喜歡的肉。'],
  ['pk_catbeef', '🥩', '貓咪牛肉丁', 'Beef bites for cats', 'cat', { meat: 1, egg: 1 }, 'Cats need meat every day. Cooked beef is a good choice.', '貓咪每天都要吃肉，煮熟的牛肉是好選擇。'],
  ['pk_catpumpkin', '🎃', '雞肉南瓜泥', 'Chicken and pumpkin mash', 'cat', { chicken: 1, pumpkin: 1 }, 'A little pumpkin with chicken is gentle on a cat\'s tummy.', '雞肉加一點點南瓜，對貓咪的肚子很溫和。'],
  ['pk_bunapple', '🍎', '兔兔蘋果點心', 'Bunny apple treat', 'rabbit', { apple: 1, lettuce: 1 }, 'A small piece of apple is a treat. Leafy greens are the main meal.', '一小塊蘋果是點心，綠葉菜才是正餐。'],
  ['pk_bunroll', '🥬', '小白菜蘿蔔捲', 'Bok choy and carrot rolls', 'rabbit', { bokchoy: 1, carrot: 1 }, 'Rabbits love to crunch bok choy. Carrots are a sweet bonus.', '兔子喜歡咔滋咔滋吃小白菜，紅蘿蔔是甜甜的加分。'],
  ['pk_buncucumber', '🥒', '黃瓜生菜沙拉', 'Cucumber lettuce salad', 'rabbit', { cucumber: 1, lettuce: 1 }, 'Cucumber is full of water. It keeps rabbits cool.', '小黃瓜水分很多，讓兔子涼涼的。'],
  ['pk_bunbanana', '🍌', '香蕉小點心', 'Banana bites', 'rabbit', { banana: 1, bokchoy: 1 }, 'Banana is sweet, so rabbits only get a tiny piece.', '香蕉很甜，兔子只能吃一小塊。'],
  ['pk_hamcorn', '🌽', '鼠鼠玉米蛋', 'Corn and egg mix', 'ham', { corn: 1, egg: 1 }, 'Hamsters like corn and a little cooked egg.', '三線鼠喜歡玉米，也可以吃一點點煮熟的蛋。'],
  ['pk_hampumpkin', '🎃', '南瓜蘿蔔丁', 'Pumpkin and carrot bits', 'ham', { pumpkin: 1, carrot: 1 }, 'Tiny bits of pumpkin and carrot are healthy for hamsters.', '小小塊的南瓜和紅蘿蔔，對三線鼠很健康。'],
  ['pk_hamchicken', '🍗', '雞肉青花菜', 'Chicken and broccoli', 'ham', { chicken: 1, broccoli: 1 }, 'Hamsters eat a little meat too, like plain cooked chicken.', '三線鼠也吃一點點肉，像煮熟的原味雞肉。'],
  ['pk_hamcrunch', '🌽', '玉米蘋果脆脆', 'Corn and apple crunch', 'ham', { corn: 1, apple: 1 }, 'Hamsters stuff corn in their cheeks! A tiny bit of apple is a treat.', '三線鼠會把玉米塞進臉頰！一小塊蘋果是點心。'],
  ['pk_hamcucumber', '🥒', '黃瓜蘋果丁', 'Cucumber and apple cubes', 'ham', { cucumber: 1, apple: 1 }, 'Tiny cubes of cucumber and apple are juicy treats. No apple seeds!', '小丁的小黃瓜和蘋果水水的，蘋果籽要拿掉！'],
  ['pk_hogsweet', '🍠', '地瓜雞肉', 'Sweet potato chicken', 'hedgehog', { sweetpotato: 1, chicken: 1 }, 'Cooked chicken gives protein. A little sweet potato is a treat.', '煮熟的雞肉有蛋白質，一點點地瓜是點心。'],
  ['pk_hogfruit', '🍌', '蘋果香蕉小點', 'Apple and banana bits', 'hedgehog', { apple: 1, banana: 1 }, 'Hedgehogs can have a tiny bit of fruit as a treat.', '刺蝟可以吃一點點水果當點心。'],
  ['pk_hogegg', '🥚', '炒蛋小黃瓜', 'Egg and cucumber', 'hedgehog', { egg: 1, cucumber: 1 }, 'Cooked egg is great protein for hedgehogs.', '煮熟的蛋是刺蝟很好的蛋白質。'],
  ['pk_turtlegreens', '🥗', '烏龜綠葉餐', 'Turtle leafy greens', 'turtle', { lettuce: 1, bokchoy: 1 }, 'Turtles need lots of leafy greens every day.', '烏龜每天都要吃很多綠葉菜。'],
  ['pk_turtlepumpkin', '🎃', '南瓜青菜', 'Pumpkin and greens', 'turtle', { pumpkin: 1, lettuce: 1 }, 'Soft pumpkin is a tasty treat for turtles.', '軟軟的南瓜是烏龜好吃的點心。'],
  ['pk_turtlefish', '🐟', '鮭魚小塊', 'Little fish bites', 'turtle', { salmon: 1, bokchoy: 1 }, 'Water turtles eat little bits of fish too.', '水裡的烏龜也會吃一小塊一小塊的魚肉。'],
  ['pk_parrotveg', '🥦', '鸚鵡蔬菜串', 'Parrot veggie skewer', 'parrot', { carrot: 1, broccoli: 1, corn: 1 }, 'Parrots love to pick at colorful vegetables.', '鸚鵡喜歡啄五顏六色的蔬菜。'],
  ['pk_parrotmash', '🍠', '地瓜南瓜泥', 'Sweet potato pumpkin mash', 'parrot', { sweetpotato: 1, pumpkin: 1 }, 'Cooked sweet potato and pumpkin are healthy for parrots.', '煮熟的地瓜和南瓜對鸚鵡很健康。'],
  ['pk_parrotorange', '🍊', '柳橙香蕉盤', 'Orange and banana plate', 'parrot', { orange: 1, banana: 1 }, 'Juicy fruit is a favorite parrot snack.', '多汁的水果是鸚鵡最愛的點心。'],
  ['pk_parrotegg', '🍳', '鸚鵡炒蛋', 'Parrot scrambled egg', 'parrot', { egg: 1, corn: 1 }, 'Cooked egg gives parrots protein for strong feathers.', '煮熟的蛋有蛋白質，讓鸚鵡的羽毛長得好。'],
  ['pk_ponybanana', '🍌', '香蕉紅蘿蔔', 'Banana and carrot snack', 'pony', { banana: 1, carrot: 1 }, 'Ponies like a little banana with their carrots.', '小馬喜歡紅蘿蔔再加一點點香蕉。'],
  ['pk_ponycucumber', '🥒', '小黃瓜點心', 'Cucumber treat', 'pony', { cucumber: 1, apple: 1 }, 'Crunchy cucumber is a cool, juicy treat for ponies.', '脆脆的小黃瓜是小馬清涼多汁的點心。'],
  ['pk_ponyorange', '🍊', '柳橙蘋果片', 'Orange and apple slices', 'pony', { orange: 1, apple: 1 }, 'Ponies can have a few slices of fruit as a treat.', '小馬可以吃幾片水果當點心。']
];
PK_RECIPES.forEach(r => { ppS(r[0], r[3]); ppS(r[0] + '_why', r[6]); });
ppS('petkitchen', 'Pet kitchen'); ppS('pk_safe', 'Put only safe food in the bowl!'); ppS('pk_mix', 'Mix it up!'); ppS('pk_ready', 'Yummy pet food is ready!'); ppS('pk_thanks', 'Yum yum! Thank you!');
const pkShopIt = k => { let best = null; for (const s of SHOPS) { if (s[6]) continue; for (const it of s[5]) if (it[0] === k && (!best || it[4] < best[4])) best = it; } return best; };
const pkHave = (w, k) => (w.pantry[k] || 0) + (w.basket[k] || 0) + ((w.things || {})[k] || 0);
function pkUse(w, k, n) { for (const st of [w.pantry, w.basket, w.things]) { const m = Math.min(n, st[k] || 0); if (m > 0) { st[k] -= m; n -= m; } if (!n) return; } }
const pkMissing = (w, r) => Object.entries(r[5]).map(([k, n]) => [k, Math.max(0, n - pkHave(w, k))]).filter(x => x[1] > 0);
let pkPet = null, pkCook = null; // 選的寵物種類；正在做的料理
const pkOf = id => PK_RECIPES.find(r => r[0] === id);
const pkMade = w => w.petfood || {};
function openPetKitchen(keep) {
  pkCook = null; const w = world(), mine = ppMine(w); if (!pkPet || !PP_PETS.includes(pkPet)) pkPet = (mine[0] && mine[0].k) || 'dog';
  const made = Object.entries(pkMade(w)).filter(([id, n]) => n > 0 && pkOf(id));
  const tabs = PP_PETS.map(k => { const A = ppAn(k), n = mine.filter(a => a.k === k).length; return `<button class="prtab${k === pkPet ? ' on' : ''}${n ? '' : ' none'}" data-pk="pet:${k}"><b>${A.e}</b>${esc(A.en)}<small class="zb">${A.zh}${n ? ` ×${n}` : ''}</small></button>`; }).join('');
  const cards = PK_RECIPES.filter(r => r[4] === pkPet).map(r => {
    const miss = pkMissing(w, r), cost = miss.reduce((t, [k, n]) => t + ((pkShopIt(k) || [])[4] || 0) * n, 0);
    const ing = Object.entries(r[5]).map(([k, n]) => { const it = pkShopIt(k), ok = pkHave(w, k) >= n; return `<button class="pking${ok ? ' ok' : ''}" data-pk="ing:${k}"><b>${it ? it[1] : '❓'}</b>${esc(it ? it[3] : k)}<small class="zb">${it ? it[2] : ''}</small><i>${ok ? '✅' : '🛒'}</i></button>`; }).join('');
    return `<div class="card pkcard"><div class="pkhead"><b>${r[1]}</b><div><strong>${esc(r[3])}</strong><span class="zb">${r[2]}</span></div><button class="btn ghost small" data-pk="say:${r[0]}" aria-label="Listen">🔊</button></div><div class="pkings">${ing}</div><p class="pkwhy">💡 ${esc(r[6])}<span class="zb">${r[7]}</span></p><div class="row" style="justify-content:center">${miss.length ? `<button class="btn small" data-pk="buy:${r[0]}" ${coins() >= cost ? '' : 'disabled'}>🛒 Buy the rest 💰 ${cost} <span class="zh">買齊食材</span></button>` : `<button class="btn green" data-pk="cook:${r[0]}">🥣 Cook <span class="zh">開始做</span></button>`}</div></div>`;
  }).join('');
  showPlace(placeHead('🥣', '寵物廚房', 'Pet kitchen', 'petkitchen') + `<div id="pkit"><p class="lead">Cook healthy food for your pets! Pick a pet to see its recipes.<span class="zb">幫寵物做健康的食物！先選一種寵物，看看牠可以吃什麼。做好的食物可以馬上餵，也可以帶去寵物房餵。</span></p>`
    + `<div class="prtabs">${tabs}</div>`
    + (made.length ? `<h3>🍱 Pet food you made <span class="zh">做好的寵物食物</span></h3><div class="pkmade">${made.map(([id, n]) => { const r = pkOf(id), A = ppAn(r[4]); return `<button data-pk="feed:${id}"><b>${r[1]}</b>${esc(r[3])} ×${n}<small class="zb">${r[2]}・給${A.zh}</small><em>🍽️ Feed <span class="zh">餵</span></em></button>`; }).join('')}</div>` : '')
    + `<h3>${ppAn(pkPet).e} Recipes for a ${esc(ppAn(pkPet).en.toLowerCase())} <span class="zh">${ppAn(pkPet).zh}的食譜</span></h3>${cards}`
    + `<p style="text-align:center;margin-top:10px"><button class="btn ghost small" data-pk="howmk">🏗️ How is food made? <span class="zh">食材怎麼來的</span></button></p></div>`, keep);
}
function pkDraw() {
  const c = pkCook, box = $('pkit'); if (!c || !box) return; const r = c.r, A = ppAn(r[4]), sy = $('say'); if (sy) sy.hidden = true;
  const top = `<div class="ppbar"><button class="btn ghost small" data-pk="back">⬅️ Kitchen <span class="zh">廚房</span></button><strong>${r[1]} ${esc(r[3])} <span class="zh">${r[2]}</span></strong></div>`;
  if (c.step === 'pick') {
    box.innerHTML = top + `<div class="ppstage pkstage"><div class="pkbowl${c.inBowl.length ? ' full' : ''}"><span class="pkin">${c.inBowl.map(k => `<i>${pkShopIt(k)[1]}</i>`).join('')}</span><b>🥣</b></div>${ppPetSpan({ e: A.e, zh: A.zh, k: r[4] }, 'side')}</div>`
      + `<p class="ppq"><button class="btn ghost small" data-pk="say:pk_safe" aria-label="Listen">🔊</button> <span>Put only safe food in the bowl!<span class="zb">只把對${A.zh}安全的食材放進碗裡！（${c.inBowl.length} / ${c.need.length}）</span></span></p>`
      + `<div class="ppans">${c.tray.map((t, i) => { const F = t.bad ? PP_FOOD[t.k] : null, it = t.bad ? null : pkShopIt(t.k); return `<button class="ppa food${t.used ? ' used' : ''}${t.no ? ' no' : ''}" data-pk="tray:${i}" ${t.used || t.no ? 'disabled' : ''}><b>${F ? F[0] : it[1]}</b>${esc(F ? F[1] : it[3])}<small class="zb">${F ? F[2] : it[2]}</small></button>`; }).join('')}</div><div class="ppmsg" id="ppMsg"></div>`;
  } else if (c.step === 'mix') {
    box.innerHTML = top + `<div class="ppstage pkstage"><div class="pkbowl full${c.stir ? ' stir' : ''}"><span class="pkin">${c.inBowl.map(k => `<i>${pkShopIt(k)[1]}</i>`).join('')}</span><b>🥣</b></div>${ppPetSpan({ e: A.e, zh: A.zh, k: r[4] }, 'side')}</div>`
      + `<p class="ppq"><span>Mix it up! Tap the spoon ${3 - c.stir} more times.<span class="zb">攪一攪！再點湯匙 ${3 - c.stir} 下。</span></span></p><div class="ppans"><button class="ppa pkspoon" data-pk="stir">🥄</button></div><div class="ppmsg" id="ppMsg"></div>`;
  } else {
    const w = world(), pets = ppMine(w).filter(a => a.k === r[4]), left = pkMade(w)[r[0]] || 0;
    box.innerHTML = top + `<div class="ppstage pkstage done"><div class="pkdish"><b>${r[1]}</b><small>×${left}</small></div>${c.fed ? ppPetSpan({ e: A.e, zh: c.fed, k: r[4] }, 'side hop') : ''}</div>`
      + `<p class="ppq"><span>${esc(r[3])} is ready!<span class="zb">${r[2]}做好了！</span></span></p><p class="pkwhy" style="text-align:center">💡 ${esc(r[6])}<span class="zb">${r[7]}</span></p>`
      + `<div class="ppans">${left > 0 ? (pets.length ? pets.map(a => { const p = ppPetName(w, a); return `<button class="ppa food" data-pk="give:${esc(a.id)}:${r[0]}"><b>${p.e}</b>Feed ${esc(p.en)}<small class="zb">餵${esc(p.zh)}</small></button>`; }).join('') : `<span class="ppmore">No ${esc(A.en.toLowerCase())} yet. Get one at the pet shop! <span class="zb">還沒有${A.zh}，去寵物店帶一隻回家吧！食物會先幫你留著。</span></span>`) : ''}</div>`
      + `<p class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-pk="back">🥣 Kitchen <span class="zh">回廚房</span></button>${pets.length && PR_ROOMS[r[4]] ? '<button class="btn ghost" data-pk="room">🏠 Pet room <span class="zh">去寵物房</span></button>' : pets.length ? '' : '<button class="btn ghost" data-go2="petshop">🐾 Pet shop <span class="zh">寵物店</span></button>'}</p><div class="ppmsg" id="ppMsg"></div>`;
  }
}
function pkStart(id) {
  const r = pkOf(id), w = world(); if (!r) return; if (pkMissing(w, r).length) { S.no(); return toast('Buy the ingredients first.|先把食材買齊喔'); }
  const need = Object.keys(r[5]), bad = shuffle(Object.keys(PP_DIET[r[4]][1])).slice(0, 2);
  pkCook = { r, step: 'pick', need, inBowl: [], stir: 0, tray: shuffle(need.map(k => ({ k })).concat(bad.map(k => ({ k, bad: true })))) };
  kgEv(`寵物廚房：開始做 ${r[1]}${r[2]}`); pkDraw(); setTimeout(() => ppSay('pk_safe'), 300);
}
function pkTray(i, btn) {
  const c = pkCook; if (!c || c.step !== 'pick') return; const t = c.tray[i]; if (!t || t.used || t.no) return;
  if (t.bad) { const D = PP_DIET[c.r[4]], wk = ppWhyKey(t.k, D[1][t.k]), W = PP_WHY[wk]; S.no(); t.no = true; c.miss = (c.miss || 0) + 1; pkDraw(); return ppTell('⚠️ ' + PP_FOOD[t.k][0], W[0], W[1], 'pp_why_' + wk, 'bad'); }
  const it = pkShopIt(t.k); t.used = true; c.inBowl.push(t.k); S.tap(); speak(it[3], it[0]);
  if (c.inBowl.length >= c.need.length) { c.step = 'mix'; S.ok(); pkDraw(); setTimeout(() => ppSay('pk_mix'), 500); return; }
  pkDraw(); ppMsg(`${it[1]} ${esc(it[3])} <span class="zb">${it[2]}</span>`, 'good');
}
function pkStir() {
  const c = pkCook; if (!c || c.step !== 'mix') return; c.stir++; S.tap();
  if (c.stir < 3) return pkDraw();
  const r = c.r, w = world(); if (pkMissing(w, r).length) { S.no(); toast('Some ingredients are gone. Buy them again.|食材不夠了，再去買一次'); return openPetKitchen(true); }
  for (const [k, n] of Object.entries(r[5])) pkUse(w, k, n); w.petfood = w.petfood || {}; w.petfood[r[0]] = (w.petfood[r[0]] || 0) + 1; saveWorld(w);
  const first = !Object.values(ledger()).some(e => e.why === 'petcook' && e.ref === r[0]);
  if (first) addLed('petcook', { coin: 5 }, r[0]);
  kgEv(`寵物廚房：做好 ${r[1]}${r[2]}${first ? ' 💰+5（第一次做）' : ''}`);
  c.step = 'done'; S.win(); confetti([r[1], '✨', '💛']); pkDraw(); ppSay('pk_ready'); if (first) toast(`First time making ${r[3]}! +5 coins|第一次做${r[2]}，送你 5 金幣！`);
}
function pkFeed(aid, id) {
  const w = world(), r = pkOf(id), a = w.animals.find(x => x.id === aid); if (!r || !a || !(pkMade(w)[id] > 0)) return;
  if (a.k !== r[4]) { S.no(); return toast(`This food is for a ${ppAn(r[4]).en.toLowerCase()}.|這是給${ppAn(r[4]).zh}吃的喔`); }
  w.petfood[id]--; a.fr = (a.fr || 0) + 1; a.joy = Date.now(); saveWorld(w); const p = ppPetName(w, a);
  kgEv(`寵物廚房：餵 ${p.e}${p.zh} 吃 ${r[1]}${r[2]}`); S.ok(); confetti(['❤️', r[1], p.e]); ppSay('pk_thanks');
  if (!pkCook) pkCook = { r, step: 'done' }; pkCook.fed = p.zh; pkDraw(); ppMsg(`${p.e} 😋 ❤️ +1 <span class="zb">${esc(p.zh)}吃得好開心，更喜歡你了！</span>`, 'good');
}
async function pkBuy(id) {
  const r = pkOf(id), w = world(); if (!r) return; const miss = pkMissing(w, r), items = miss.map(([k, n]) => [pkShopIt(k), n]).filter(x => x[0]), tot = items.reduce((t, [it, n]) => t + it[4] * n, 0);
  if (!items.length) return openPetKitchen(true); if (coins() < tot) { S.no(); return toast(`You need ${tot - coins()} more coins.|還需要 ${tot - coins()} 金幣`); }
  const no = await dialog(`<div class="big">🛒</div><p>Buy ${items.map(([it, n]) => it[1] + ' ' + esc(it[3]) + (n > 1 ? ' ×' + n : '')).join(', ')} for ${tot} coins?<span class="zb">花 ${tot} 金幣買 ${items.map(([it, n]) => it[2] + (n > 1 ? ' ' + n + ' 個' : '')).join('、')}？</span></p>`, [['Buy <span class="zh">買</span>', 'green'], ['No <span class="zh">不要</span>', 'ghost']]);
  if (no) return; const w2 = world();
  for (const [it, n] of items) { addLed('shop', { coin: -it[4] * n }, it[0]); const st = it[5] === 'c' ? w2.basket : it[5] === 'g' ? w2.pantry : (w2.things = w2.things || {}); st[it[0]] = (st[it[0]] || 0) + n; }
  saveWorld(w2); S.ok(); toast('You bought the ingredients!|食材買齊了！'); openPetKitchen(true);
}
function pkClick(e) {
  const b = e.target.closest('[data-pk],[data-go2]'); if (!b || !$('pkit')) return; if (b.dataset.go2) { S.tap(); return openShop(b.dataset.go2); }
  const [cmd, a1, a2] = b.dataset.pk.split(':');
  if (cmd === 'say') { S.tap(); return ppSay(a1); }
  if (cmd === 'pet') { S.tap(); pkPet = a1; openPetKitchen(true); const A = ppAn(a1); return teach({ e: A.e, n: A.zh, en: A.en, sor: a1 }); }
  if (cmd === 'ing') { S.tap(); const it = pkShopIt(a1); if (!it) return; const w = world(); teach({ e: it[1], n: `${it[2]}（你有 ${pkHave(w, a1)} 個）`, en: it[3], sor: it[0] }); const s = $('say'); if (s && typeof mkOf === 'function' && mkOf(a1)) s.insertAdjacentHTML('beforeend', `<button class="btn small ghost pkmk" data-pkmk="${a1}">🏗️ How it's made <span class="zh">怎麼來的</span></button>`); return; }
  if (cmd === 'howmk') { S.tap(); return pkGoMake(null); }
  if (cmd === 'buy') return pkBuy(a1);
  if (cmd === 'cook') { S.tap(); return pkStart(a1); }
  if (cmd === 'tray') return pkTray(+a1, b);
  if (cmd === 'stir') return pkStir();
  if (cmd === 'back') { S.tap(); return openPetKitchen(true); }
  if (cmd === 'room') { S.tap(); prRoom = pkCook ? pkCook.r[4] : prRoom; prSel = 0; prPets = []; return openPetRoom(); }
  if (cmd === 'feed') { S.tap(); const r = pkOf(a1); if (!r) return; pkCook = { r, step: 'done' }; return pkDraw(); }
  if (cmd === 'give') return pkFeed(a1, a2);
}
function pkGoMake(id) { if (typeof kcGoMake === 'function') return kcGoMake(id); S.tap(); mkSel = id && typeof mkOf === 'function' && mkOf(id) ? id : null; mkStep = 0; mkMax = 0; openMake(); }
$('placeView').addEventListener('click', pkClick);
document.addEventListener('click', e => { const b = e.target.closest('[data-pkmk]'); if (!b) return; $('say').hidden = true; pkGoMake(b.dataset.pkmk); });
window.openPetKitchen = openPetKitchen;
// 做好的寵物食物，也可以在寵物房餵（只出現給那一種寵物）
{ const f0 = hamFoodList; hamFoodList = w => { const q = prPets[prSel], k = q ? q.k : prRoom; return PK_RECIPES.filter(r => r[4] === k && (pkMade(w)[r[0]] || 0) > 0).map(r => ({ k: 'p:' + r[0], e: r[1], n: r[2], en: r[3], left: pkMade(w)[r[0]] })).concat(f0(w)); }; }
{ const e1 = hamEat; hamEat = async k => { if (k[0] !== 'p') return e1(k); if (prBusy) return; const w = world(), id = k.slice(2), r = pkOf(id); if (!r || !(pkMade(w)[id] > 0)) return; w.petfood[id]--; const q = prPets[prSel], a = q && w.animals.find(x => x.id === q.id); if (a) { a.fr = (a.fr || 0) + 1; } saveWorld(w); $('hamFood').hidden = true; await hamDo('eat', { e: r[1], n: r[2], en: r[3], sor: r[0] }); }; }
{ const fit0 = PP_EAT; PK_RECIPES.forEach(r => { (fit0[r[4]] = fit0[r[4]] || []).push(r[0]); }); }
window.pkTest = { // 給自動檢查用
  st: () => pkCook,
  next: () => { const c = pkCook, q = s => document.querySelector('#pkit ' + s); if (!c) return null; if (c.step === 'pick') { const i = c.tray.findIndex(t => !t.bad && !t.used); return q(`[data-pk="tray:${i}"]`); } if (c.step === 'mix') return q('[data-pk="stir"]'); return q('[data-pk^="give:"]'); },
  bad: () => { const c = pkCook; if (!c || c.step !== 'pick') return null; const i = c.tray.findIndex(t => t.bad && !t.no); return i < 0 ? null : document.querySelector(`#pkit [data-pk="tray:${i}"]`); }
};
{ const tc1 = window.townCheck; window.townCheck = () => {
  const r = tc1(), bad = r.problems;
  for (const R of PK_RECIPES) { if (!PP_PETS.includes(R[4]) || !PP_DIET[R[4]]) bad.push(`寵物廚房 ${R[2]}：沒有 ${R[4]} 這種寵物`); for (const k of Object.keys(R[5])) { const it = pkShopIt(k); if (!it) bad.push(`寵物廚房 ${R[2]}：食材 ${k} 小鎮買不到`); else if (!['c', 'g', 's', 'sf'].includes(it[5])) bad.push(`寵物廚房 ${R[2]}：食材 ${k} 買了不會放進菜籃、廚房或家裡`); if (typeof mkOf === 'function' && !mkOf(k)) r.warnings.push(`寵物廚房 ${R[2]}：食材 ${k} 沒有「怎麼來的」`); } }
  for (const p of PP_PETS) if (!PK_RECIPES.some(R => R[4] === p)) bad.push(`寵物廚房：${p} 沒有食譜`);
  if (TOWN.indexOf('petkitchen') < 0 || TOWN.indexOf('petkitchen') >= TSLOT.length) bad.push('寵物廚房：小鎮地圖上沒有位置');
  r.ok = !bad.length; r.sayKeys = [...new Set(r.sayKeys.concat(Object.keys(PP_SAY)))]; r.pkRecipes = PK_RECIPES.map(R => R[0]); return r; }; }
