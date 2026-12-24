/* 【petpark/petpark.js】寵物公園：大廳、把戲、5 個遊戲 */
/* ===== 寵物公園 ===== */
TOWN.push('petpark'); PLACES.petpark = ['🐕', '寵物公園', 'Pet park', '#5fc46a'];
const PP_PETS = ['ham', 'rabbit', 'hedgehog', 'turtle', 'parrot', 'cat', 'dog', 'pony'];
const PP_FACT = {
  ham: [['Hamsters carry food in their cheek pouches.', '三線鼠會把食物塞在臉頰的頰囊裡帶走。'], ['Hamsters sleep in the day and play at night.', '三線鼠白天睡覺，晚上出來玩。']],
  rabbit: [["A rabbit's teeth never stop growing.", '兔子的牙齒會一直長。'], ['A happy rabbit jumps and twists in the air.', '開心的兔子會跳起來，在空中扭一扭。']],
  hedgehog: [['A hedgehog rolls into a ball when it is scared.', '刺蝟害怕的時候會縮成一顆球。'], ['A hedgehog has thousands of spines on its back.', '刺蝟的背上有好幾千根刺。']],
  turtle: [["A turtle's shell is part of its body.", '烏龜的殼是身體的一部分。'], ['Turtles need the sun to stay warm.', '烏龜需要曬太陽來保暖。']],
  parrot: [['Some parrots can learn to say words.', '有些鸚鵡可以學會說話。'], ['Parrots have two toes in front and two in back.', '鸚鵡的腳趾兩根在前面、兩根在後面。']],
  cat: [['Cats sleep twelve to sixteen hours a day.', '貓咪一天要睡十二到十六個小時。'], ['Cats purr when they are happy.', '貓咪開心的時候會呼嚕呼嚕叫。']],
  dog: [['A dog can smell much better than a person.', '狗狗的鼻子比人靈敏很多。'], ['Dogs wag their tails to talk to us.', '狗狗搖尾巴是在跟我們說話。']],
  pony: [['A pony is a small kind of horse.', '小馬是一種小型的馬。'], ['Ponies can sleep standing up.', '小馬可以站著睡覺。']]
};
Object.entries(PP_FACT).forEach(([k, L]) => L.forEach((f, i) => ppS(`pp_fact_${k}_${i}`, f[0])));
const PP_GAMES = [ // [代號, 圖, 英文, 中文, 學什麼(英), 學什麼, 怎麼玩]
  ['catch', '🍎', 'Snack catch', '接點心', 'Healthy and unsafe pet foods', '寵物能吃和不能吃的食物', '拖著寵物左右跑，接住健康的點心'],
  ['fetch', '🎾', 'Throw and fetch', '甩球撿撿', 'Numbers and adding in English', '英文數字、加法', '甩出去，寵物跑去撿回來'],
  ['bubble', '🫧', 'Bubble spelling', '泡泡拼字', 'Spelling and letter names', '英文拼字、字母', '點泡泡，寵物跳起來咬破'],
  ['run', '⭕', 'Hoop run', '跑跑跳圈', 'Shapes and colors in English', '形狀和顏色的英文', '聽口令，看準時機跳過圈圈'],
  ['hide', '🦴', 'Hide and sniff', '藏好讓牠找', 'Where words: on, under, in, next to, behind', '位置的英文：上面、下面、裡面、旁邊、後面', '照口令藏好，寵物聞一聞找出來']
];
PP_GAMES.forEach(g => ppS('pp_g_' + g[0], g[2]));
ppS('petpark', 'Pet park'); ppS('pp_who', 'Who is coming to the park?'); ppS('pp_good', 'Great job!'); ppS('pp_again', 'Try again!'); ppS('pp_done', 'You did it! Your pets had so much fun!');
const PP_ROUNDS = 5, PP_COIN = 10, PP_CAP = 100;
// 健康點心：[代號, 圖, 英文, 中文]
const PP_FOOD = {
 carrot: ['🥕', 'Carrot', '紅蘿蔔'],
 apple: ['🍎', 'Apple', '蘋果'],
 hay: ['🌾', 'Hay', '乾草'],
 seeds: ['🌻', 'Seeds', '葵花子'],
 mealworm: ['🐛', 'Mealworms', '麵包蟲'],
 fish: ['🐟', 'Fish', '魚'],
 chicken: ['🍗', 'Chicken', '雞肉'],
 greens: ['🥬', 'Leafy greens', '綠葉菜'],
 dogbiscuit: ['🦴', 'Dog biscuit', '狗狗餅乾'],
 catfood: ['🥫', 'Cat food', '貓罐頭'],
 chocolate: ['🍫', 'Chocolate', '巧克力'],
 grapes: ['🍇', 'Grapes', '葡萄'],
 onion: ['🧅', 'Onion', '洋蔥'],
 avocado: ['🥑', 'Avocado', '酪梨'],
 candy: ['🍬', 'Candy', '糖果'],
 milk: ['🥛', 'Milk', '牛奶']
};
Object.entries(PP_FOOD).forEach(([k, f]) => ppS('pp_f_' + k, f[1]));
// 每種寵物：好的食物、不好的食物 {食物: [英文為什麼, 中文為什麼]}、吃對了說的話
const PP_DIET = {
  dog: [['carrot', 'apple', 'chicken', 'dogbiscuit'], { chocolate: 0, grapes: 0, onion: 0 }, ['Dogs like crunchy carrots, apples and meat.', '狗狗喜歡脆脆的紅蘿蔔、蘋果，也喜歡吃肉。']],
  cat: [['fish', 'chicken', 'catfood'], { chocolate: 0, onion: 0, milk: 'cat' }, ['Cats are meat eaters. They love fish and chicken.', '貓咪是吃肉的動物，最愛魚和雞肉。']],
  rabbit: [['hay', 'greens', 'carrot'], { chocolate: 0, candy: 0, onion: 0 }, ['Rabbits eat lots of hay and leafy greens. Carrots are a little treat.', '兔子要吃很多乾草和綠葉菜，紅蘿蔔是偶爾吃的點心。']],
  ham: [['seeds', 'carrot', 'greens'], { chocolate: 0, candy: 0, onion: 0 }, ['Hamsters love seeds and a little bit of veggies.', '三線鼠喜歡吃種子，也吃一點點蔬菜。']],
  hedgehog: [['mealworm', 'chicken', 'catfood'], { milk: 'hog', chocolate: 0, avocado: 0 }, ['Hedgehogs love to eat bugs, like mealworms.', '刺蝟最喜歡吃蟲，像麵包蟲。']],
  turtle: [['greens', 'mealworm', 'fish'], { chocolate: 0, candy: 0, avocado: 0 }, ['Pet turtles eat leafy greens, worms and little fish.', '寵物烏龜吃綠葉菜、蟲和小魚。']],
  parrot: [['seeds', 'apple', 'carrot'], { avocado: 0, chocolate: 0, onion: 0 }, ['Parrots love seeds, fruit and vegetables.', '鸚鵡喜歡種子、水果和蔬菜。']],
  pony: [['hay', 'carrot', 'apple'], { chocolate: 0, chicken: 'pony', candy: 0 }, ['Ponies love hay, carrots and apples.', '小馬喜歡乾草、紅蘿蔔和蘋果。']]
};
const PP_WHY = { // 為什麼不能吃
  chocolate: ['Chocolate can make pets very sick. Never give it to them!', '巧克力會讓寵物生重病，千萬不能給牠們吃！'],
  grapes: ['Grapes can make dogs very sick.', '葡萄會讓狗狗生重病。'],
  onion: ['Onions are bad for pets. Do not share them.', '洋蔥對寵物不好，不要分給牠們吃。'],
  avocado: ['Avocado is poisonous to birds and some other pets.', '酪梨對鳥和一些寵物有毒。'],
  candy: ['Candy and sugar are bad for pets\' teeth and tummies.', '糖果對寵物的牙齒和肚子都不好。'],
  milk_cat: ['Milk gives many cats a tummy ache. Give them water.', '很多貓咪喝牛奶會肚子痛，給牠們喝水就好。'],
  milk_hog: ['Hedgehogs cannot drink milk. It makes them sick.', '刺蝟不能喝牛奶，喝了會生病。'],
  chicken_pony: ['Ponies only eat plants, like hay and grass.', '小馬只吃植物，像乾草和青草。']
};
const ppWhyKey = (food, v) => v ? food + '_' + v : food;
Object.entries(PP_WHY).forEach(([k, t]) => ppS('pp_why_' + k, t[0]));
Object.entries(PP_DIET).forEach(([p, d]) => { ppS('pp_yum_' + p, d[2][0]); });
const ppAn = k => { const A = find(ANIMALS, k); return { e: A[1], zh: A[2], en: A[7] }; };
// 形狀跳圈
const PP_COLORS = [['red', '#e5533d', '紅色'], ['blue', '#3a7bd5', '藍色'], ['yellow', '#f4c20d', '黃色'], ['green', '#3cb44b', '綠色'], ['purple', '#9b59b6', '紫色'], ['orange', '#f39c12', '橘色']];
const PP_SHAPES = [['circle', '圓形'], ['square', '正方形'], ['triangle', '三角形'], ['star', '星形'], ['heart', '愛心'], ['diamond', '菱形']];
PP_COLORS.forEach(c => PP_SHAPES.forEach(s => ppS(`pp_h_${c[0]}_${s[0]}`, `Jump through the ${c[0]} ${s[0]}!`)));
function ppShapeSvg(sh, col) {
  const st = `fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="9" stroke-linejoin="round"`;
  const d = { circle: `<circle cx="50" cy="50" r="38" ${st}/>`, square: `<rect x="14" y="14" width="72" height="72" rx="4" ${st}/>`, triangle: `<polygon points="50,10 90,84 10,84" ${st}/>`,
    star: `<polygon points="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 19 : 42, a = -Math.PI / 2 + i * Math.PI / 5; return ppF(50 + r * Math.cos(a)) + ',' + ppF(53 + r * Math.sin(a)); }).join(' ')}" ${st}/>`,
    heart: `<path d="M50 86C20 64 8 48 12 32C16 16 38 12 50 30C62 12 84 16 88 32C92 48 80 64 50 86Z" ${st}/>`, diamond: `<polygon points="50,8 86,50 50,92 14,50" ${st}/>` }[sh];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${d}</svg>`;
}
// 拼拼看：[字, 圖, 中文]
const PP_WORDS = { easy: [['cat', '🐈', '貓'], ['dog', '🐕', '狗'], ['pet', '🐾', '寵物'], ['ball', '🎾', '球'], ['bone', '🦴', '骨頭'], ['fish', '🐟', '魚'], ['pup', '🐶', '小狗'], ['bird', '🐦', '鳥']],
  hard: [['rabbit', '🐇', '兔子'], ['turtle', '🐢', '烏龜'], ['parrot', '🦜', '鸚鵡'], ['hamster', '\uE0B0', '三線鼠'], ['pony', '🐎', '小馬'], ['kitten', '🐱', '小貓'], ['puppy', '🐶', '小狗'], ['carrot', '🥕', '紅蘿蔔'], ['hedgehog', '🦔', '刺蝟']] };
PP_WORDS.easy.concat(PP_WORDS.hard).forEach(w => ppS('pp_w_' + w[0], w[0]));
const PP_PETWORD = { cat: 'cat', dog: 'dog', rabbit: 'rabbit', turtle: 'turtle', parrot: 'parrot', ham: 'hamster', pony: 'pony', hedgehog: 'hedgehog' };
// 找找藏寶：東西 [代號, 圖, 英文, 中文, 位置 left%, top%, 大小] 和可以藏的地方 [介係詞, 中文, dx%, dy%]
const PP_SEEK = [
  ['tree', '🌳', 'tree', '大樹', 16, 44, 92, [['under', '下面', 0, 20], ['behind', '後面', -8, -16], ['next to', '旁邊', 14, 16]]],
  ['bench', 'S:bench', 'bench', '長椅', 48, 70, 80, [['on', '上面', 0, -10], ['under', '下面', 0, 14], ['behind', '後面', 10, -22], ['next to', '旁邊', 17, 8]]],
  ['box', '📦', 'box', '箱子', 84, 46, 62, [['in', '裡面', 0, -2], ['on', '上面', 0, -20], ['behind', '後面', 8, -16], ['next to', '旁邊', -14, 10]]],
  ['slide', '🛝', 'slide', '溜滑梯', 50, 26, 74, [['on', '上面', -4, -12], ['under', '下面', 2, 10], ['next to', '旁邊', 15, 6], ['behind', '後面', -14, -12]]]
];
const ppPrepK = p => p.replace(' ', '');
const PP_BENCH = '<svg viewBox="0 0 100 70" aria-hidden="true"><rect x="10" y="8" width="80" height="12" rx="3" fill="#c98d55"/><rect x="10" y="24" width="80" height="10" rx="3" fill="#b57b45"/><rect x="6" y="38" width="88" height="10" rx="3" fill="#a0683a"/><rect x="14" y="46" width="7" height="22" fill="#5a5a66"/><rect x="79" y="46" width="7" height="22" fill="#5a5a66"/><rect x="14" y="8" width="5" height="32" fill="#5a5a66"/><rect x="81" y="8" width="5" height="32" fill="#5a5a66"/></svg>';

let ppSt = null, ppFast = false; // ppSt＝正在玩的遊戲；ppFast 給自動檢查用（自動玩、時間快轉）
const ppLv = () => get('kg_pp_lv', 'easy') === 'hard' ? 'hard' : 'easy';
const ppMine = w => w.animals.filter(a => PP_PETS.includes(a.k));
function ppPetName(w, a) { const A = find(ANIMALS, a.k), same = ppMine(w).filter(b => b.k === a.k), n = same.length > 1 ? ' ' + (same.findIndex(b => b.id === a.id) + 1) : ''; return { e: A[1], zh: A[2] + n, en: A[7] + n, k: a.k, id: a.id, fr: a.fr || 0 }; }
function ppChosen(w) {
  const mine = ppMine(w); if (!mine.length) return [{ e: '🐕', zh: '公園小狗', en: 'Park puppy', k: 'dog', id: 'guest', guest: true, fr: 0 }];
  let sel = get('kg_pp_sel', null); if (!Array.isArray(sel)) sel = mine.slice(0, 3).map(a => a.id);
  const L = mine.filter(a => sel.includes(a.id)); return (L.length ? L : mine.slice(0, 1)).map(a => ppPetName(w, a));
}
const ppToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); const t0 = +d; return Object.values(ledger()).filter(e => e.why === 'petpark' && e.t >= t0).reduce((n, e) => n + ((e.d && e.d.coin) || 0), 0); };
const ppBest = (w, g) => ((w.ppark || {}).best || {})[g] || 0;
const ppStars = n => '⭐'.repeat(n) + '<span class="ppst0">' + '⭐'.repeat(3 - n) + '</span>';
function ppPetSpan(p, cls = '') { return `<span class="ppet ${cls}" data-pk="${p.k}"><b>${p.e}</b><small>${esc(p.zh)}</small></span>`; }
function ppSay(key) { const en = PP_SAY[key]; if (en) speak(en, key); }
function ppTell(e, en, zh, key, cls) { const sy = $('say'); if (sy) sy.hidden = true; ppMsg(`${e} ${esc(en)}<span class="zb">${esc(zh)}</span>`, cls || 'good'); if (key) speak(en, key); }
function ppMsg(html, cls) { const m = $('ppMsg'); if (m) { m.className = 'ppmsg ' + (cls || ''); m.innerHTML = html; } }
const PP_NUMW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
// 每種寵物玩的東西（甩出去撿、藏起來找）：[圖, 英文, 中文]
const PP_TOY = { dog: ['🎾', 'ball', '球'], cat: ['🧶', 'yarn ball', '毛線球'], rabbit: ['🥕', 'carrot', '紅蘿蔔'], ham: ['🌻', 'sunflower seed', '葵花子'], hedgehog: ['🐛', 'mealworm', '麵包蟲'], turtle: ['🥬', 'leaf', '菜葉'], parrot: ['🌰', 'nut', '堅果'], pony: ['🍎', 'apple', '蘋果'] };
// 寵物的叫聲（做把戲「叫一聲」）
const PP_SND = { dog: ['Woof woof!', '汪汪！'], cat: ['Meow!', '喵～'], rabbit: ['Thump thump!', '咚咚！（兔子用後腳踏地）'], ham: ['Squeak squeak!', '吱吱！'], hedgehog: ['Huff huff!', '呼呼！'], turtle: ['Blub blub!', '咕嚕咕嚕～'], parrot: ['Hello! Hello!', '哈囉！哈囉！'], pony: ['Neigh!', '嘶～'] };
Object.entries(PP_SND).forEach(([k, s]) => ppS('pp_snd_' + k, s[0]));
// 把戲：[代號, 圖, 英文口令, 中文]
const PP_TRICKS = [['sit', '🪑', 'Sit!', '坐下'], ['spin', '🌀', 'Spin!', '轉圈'], ['jump', '⬆️', 'Jump!', '跳起來'], ['roll', '🔄', 'Roll over!', '打滾'], ['paw', '🐾', 'Shake hands!', '握手'], ['speak', '🗣️', 'Speak!', '叫一聲']];
PP_TRICKS.forEach(t => ppS('pp_tr_' + t[0], t[2]));
PP_PETS.forEach(p => ppS('pp_cq_' + p, `Catch healthy snacks for the ${ppAn(p).en.toLowerCase()}!`));
for (let n = 1; n <= 18; n++) ppS('pp_t_' + n, `Throw it to ${PP_NUMW[n]}!`);
const PP_LETTER = { a: 'ay', b: 'bee', c: 'see', d: 'dee', e: 'ee', f: 'eff', g: 'jee', h: 'aitch', i: 'eye', j: 'jay', k: 'kay', l: 'el', m: 'em', n: 'en', o: 'oh', p: 'pee', q: 'cue', r: 'ar', s: 'ess', t: 'tee', u: 'you', v: 'vee', w: 'double you', x: 'ex', y: 'why', z: 'zee' };
Object.entries(PP_LETTER).forEach(([c, t]) => ppS('pp_l_' + c, t));
PP_SEEK.forEach(o => o[7].forEach(s => ppS(`pp_hd_${ppPrepK(s[0])}_${o[0]}`, `Hide it ${s[0]} the ${o[2]}!`)));
ppS('pp_found', 'Found it! Good job!'); ppS('pp_go', 'Ready? Go!'); ppS('pp_timeup', "Time's up!"); ppS('pp_jumpcue', 'Tap to jump!');

/* --- 公園大廳：選寵物、摸寵物、點草地叫牠們跑過去、做把戲 --- */
let ppField = [];
function openPetPark(keep) {
  ppStop(); ppSt = null; const w = world(), mine = ppMine(w), sel = ppChosen(w), lv = ppLv(), today = ppToday();
  const chips = mine.map(a => { const p = ppPetName(w, a), on = sel.some(x => x.id === a.id); return `<button class="ppchip${on ? ' on' : ''}" data-pp="pet:${esc(a.id)}" aria-pressed="${on}"><b>${p.e}</b>${esc(p.zh)}<small>${p.fr ? '❤️ ' + p.fr : ''}</small></button>`; }).join('');
  const deco = [['🌳', 6, 22, 44], ['🌳', 90, 18, 40], ['🌷', 30, 88, 22], ['🌼', 72, 90, 22], ['🦋', 60, 12, 20], ['⛲', 50, 30, 38], ['🌲', 95, 70, 34], ['🌸', 8, 78, 24]];
  ppField = sel.map((p, i) => ({ p, x: sel.length === 1 ? 50 : 14 + i * 72 / (sel.length - 1), y: 58 + (i % 2) * 16 }));
  showPlace(placeHead('🐕', '寵物公園', 'Pet park', 'petpark') + `<div id="ppark">`
    + `<p class="lead">Play with your pets! Tap the grass and they run to you. Rub a pet to pet it.<span class="zb">和寵物一起玩！點草地，牠們會跑過去；在寵物身上摸一摸，牠會很開心。完成一個遊戲得 ${PP_COIN} 金幣，寵物也會更喜歡你 ❤️。</span></p>`
    + (mine.length ? `<h3>🐾 Who is coming? <span class="zh">誰要一起來？（可以選一隻或好幾隻）</span> <button class="btn ghost small" data-pp="say:pp_who" aria-label="Listen">🔊</button></h3><div class="ppchips">${chips}${mine.length > 1 ? `<button class="ppchip all" data-pp="all">✨ All <small class="zb">全部</small></button>` : ''}</div>`
      : `<div class="card ppnone">🐶 No pets yet, so the park puppy will play with you today! <span class="zb">你還沒有寵物，今天公園小狗陪你玩！去寵物店帶一隻寵物回家，就可以帶牠來公園。</span><button class="btn small" data-go="petshop">🐾 Pet shop <span class="zh">寵物店</span></button></div>`)
    + `<div class="ppfield" id="ppField">${deco.map(d => `<i class="ppdeco" style="left:${d[1]}%;top:${d[2]}%;font-size:${d[3]}px">${d[0]}</i>`).join('')}${ppField.map((f, i) => `<span class="ppfp" data-fp="${i}" style="left:${f.x}%;top:${f.y}%"><span class="pfb"><b>${f.p.e}</b></span><small>${esc(f.p.zh)}</small></span>`).join('')}</div>`
    + `<div class="pptricks"><span>🎓 Tricks <span class="zh">教寵物做把戲</span></span>${PP_TRICKS.map(t => `<button data-pp="trick:${t[0]}"><b>${t[1]}</b>${esc(t[2])}<small class="zb">${t[3]}</small></button>`).join('')}</div>`
    + `<div class="pplv"><span>Level <span class="zh">難度</span></span><button data-pp="lv:easy" aria-pressed="${lv === 'easy'}">🌱 Easy <small class="zb">簡單</small></button><button data-pp="lv:hard" aria-pressed="${lv === 'hard'}">🔥 Challenge <small class="zb">挑戰</small></button></div>`
    + `<h3>🎮 Park games <span class="zh">公園遊戲</span></h3><div class="ppgames">${PP_GAMES.map(g => `<button class="ppgame" data-pp="go:${g[0]}"><b>${g[1]}</b><strong>${esc(g[2])}<small class="zb">${g[3]}</small></strong><span class="pphow">${g[6]}</span><span class="pplearn">📚 ${g[5]}</span><span class="ppbest">${ppStars(ppBest(w, g[0]))}</span></button>`).join('')}</div>`
    + `<p class="ppcoin">💰 Park coins today: ${today} / ${PP_CAP} <span class="zb">今天在公園賺了 ${today} 金幣（一天最多 ${PP_CAP}，賺滿了還是可以繼續玩）</span></p></div>`, keep);
  ppFieldWire();
}
function ppFieldWire() {
  const F = $('ppField'); if (!F) return; let rub = null;
  const pos = e => { const r = F.getBoundingClientRect(); return [Math.max(4, Math.min(96, (e.clientX - r.left) / (r.width || 1) * 100)), Math.max(30, Math.min(90, (e.clientY - r.top) / (r.height || 1) * 100))]; };
  F.addEventListener('pointerdown', e => { const fp = e.target.closest('.ppfp'); if (fp) { rub = { i: +fp.dataset.fp, d: 0, x: e.clientX, y: e.clientY, el: fp }; return; } const [x, y] = pos(e); ppFieldGo(x, y); });
  F.addEventListener('pointermove', e => { if (!rub) return; rub.d += Math.hypot(e.clientX - rub.x, e.clientY - rub.y); rub.x = e.clientX; rub.y = e.clientY; if (rub.d > 60) { rub.d = 0; ppHeart(rub.el); } });
  const up = () => { if (rub && rub.d < 8 && !rub.moved) { const f = ppField[rub.i]; if (f) { const L = PP_FACT[f.p.k], n = rnd(0, L.length - 1); ppBounce(rub.el, 'hop'); teach({ e: f.p.e, n: L[n][1], en: L[n][0], sor: `pp_fact_${f.p.k}_${n}` }); } } rub = null; };
  F.addEventListener('pointerup', up); F.addEventListener('pointercancel', () => (rub = null));
  F.addEventListener('pointerleave', () => (rub = null));
}
function ppHeart(el) { S.tap(); const h = document.createElement('i'); h.className = 'ppheart'; h.textContent = ['❤️', '💕', '💖', '✨'][rnd(0, 3)]; el.appendChild(h); setTimeout(() => h.remove(), 900); ppBounce(el, 'wig'); if (!el._rubbed) { el._rubbed = 1; const f = ppField[+el.dataset.fp]; if (f) kgEv(`寵物公園：摸摸 ${f.p.e}${f.p.zh}`); } }
function ppBounce(el, c) { if (!el) return; el.classList.remove('hop', 'wig', 'sit', 'spin', 'jump', 'roll', 'paw'); void el.offsetWidth; el.classList.add(c); }
function ppFieldGo(x, y) {
  const F = $('ppField'); if (!F) return; S.tap(); const m = document.createElement('i'); m.className = 'ppmark'; m.textContent = '🐾'; m.style.left = x + '%'; m.style.top = y + '%'; F.appendChild(m); setTimeout(() => m.remove(), 1200);
  ppField.forEach((f, i) => { const el = F.querySelector(`[data-fp="${i}"]`); if (!el) return; const nx = Math.max(5, Math.min(95, x + (i - (ppField.length - 1) / 2) * 9)), ny = Math.max(32, Math.min(90, y + (i % 2 ? 6 : -2))); el.classList.toggle('flip', nx > f.x); f.x = nx; f.y = ny; setTimeout(() => { el.style.left = nx + '%'; el.style.top = ny + '%'; }, i * 140); });
}
async function ppTrick(k) {
  const t = PP_TRICKS.find(x => x[0] === k), F = $('ppField'); if (!t || !F) return; S.tap(); ppSay('pp_tr_' + k);
  kgEv(`寵物公園：教寵物「${t[3]} ${t[2]}」`);
  await wait(650); if (!$('ppField')) return;
  ppField.forEach((f, i) => setTimeout(() => { const el = F.querySelector(`[data-fp="${i}"]`); if (!el) return; ppBounce(el, k === 'speak' ? 'hop' : k); if (k === 'speak') { const b = document.createElement('i'); b.className = 'ppbub'; b.textContent = PP_SND[f.p.k][0]; el.appendChild(b); setTimeout(() => b.remove(), 1600); } }, i * 220));
  if (k === 'speak' && ppField[0]) setTimeout(() => ppSay('pp_snd_' + ppField[0].p.k), 300);
  setTimeout(() => { if ($('ppField')) { S.ok(); teach({ e: t[1], n: `${t[3]}！寵物學會了`, en: t[2], sor: 'pp_tr_' + k }); } }, 900 + ppField.length * 220);
}

/* --- 遊戲引擎：每個遊戲在一塊場地（座標用 %）裡動，requestAnimationFrame 一直更新 --- */
let ppRaf = 0;
function ppStop() { if (ppRaf) cancelAnimationFrame(ppRaf); ppRaf = 0; if (ppSt) ppSt.ended = true; }
function ppStart(g) {
  ppStop(); const w = world(), lv = ppLv(), pets = ppChosen(w), n = (w.ppark && w.ppark.plays) || 0;
  ppSt = { g, lv, pets, pet: pets[n % pets.length], score: 0, miss: 0, t: 0, ended: false, objs: [], uid: 0 };
  const G = find(PP_GAMES, g), box = $('ppark'); if (!box) return; const sy = $('say'); if (sy) sy.hidden = true;
  box.innerHTML = `<div class="ppbar"><button class="btn ghost small" data-pp="quit">⬅️ Park <span class="zh">公園</span></button><strong>${G[1]} ${esc(G[2])} <span class="zh">${G[3]}</span></strong><span class="ppscore" id="ppScore">⭐ 0</span></div>`
    + `<div class="pptime"><i id="ppTime"></i></div><p class="ppq" id="ppQ"></p><div class="pparena" id="ppArena"></div><div class="ppctl" id="ppCtl"></div><div class="ppmsg" id="ppMsg"></div>`;
  PP_RUN[g].init(ppSt);
  kgEv(`寵物公園：開始玩${G[3]}（${pets.map(p => p.e + p.zh).join('、')}）`);
  ppWireArena(); let last = 0;
  const loop = ts => { const st = ppSt; if (!st || st.ended || !$('ppArena')) return; if ($('placeView').hidden) return ppStop(); const dt = Math.min(.05, last ? (ts - last) / 1000 : 0) * (ppFast ? 4 : 1); last = ts; st.t += dt; PP_RUN[st.g].step(st, dt); if (ppFast && PP_RUN[st.g].auto) PP_RUN[st.g].auto(st); ppRender(st); if (!st.ended) ppRaf = requestAnimationFrame(loop); };
  ppRaf = requestAnimationFrame(loop);
}
function ppQ(key, en, zh) { const q = $('ppQ'); if (q) q.innerHTML = `<button class="btn ghost small" data-pp="say:${key}" aria-label="Listen">🔊</button> <span>${esc(en)}<span class="zb">${esc(zh)}</span></span>`; if (key) ppSay(key); }
function ppHud(st, frac) { const s = $('ppScore'), t = $('ppTime'); if (s) s.textContent = '⭐ ' + st.score; if (t) t.style.width = Math.max(0, Math.min(100, frac * 100)).toFixed(1) + '%'; }
// 場地裡的東西：{id, x, y, e, cls, html, el}
function ppObj(st, o) { o.id = ++st.uid; st.objs.push(o); return o; }
function ppRender(st) {
  const A = $('ppArena'); if (!A) return;
  for (const o of st.objs) {
    if (!o.el) { o.el = document.createElement('div'); o.el.className = 'ppo ' + (o.cls || ''); o.el.innerHTML = o.html || o.e; o.el.dataset.o = o.id; A.appendChild(o.el); }
    if (o.dead) { o.el.remove(); continue; }
    o.el.style.left = o.x.toFixed(2) + '%'; o.el.style.top = o.y.toFixed(2) + '%'; if (o.sc != null) o.el.style.setProperty('--sc', o.sc);
  }
  st.objs = st.objs.filter(o => !o.dead);
}
function ppFx(st, txt, x, y, cls) { const A = $('ppArena'); if (!A) return; const s = document.createElement('i'); s.className = 'ppfx ' + (cls || ''); s.textContent = txt; s.style.left = x + '%'; s.style.top = y + '%'; A.appendChild(s); setTimeout(() => s.remove(), 1100); }
function ppWireArena() {
  const A = $('ppArena'); if (!A) return;
  const pos = e => { const r = A.getBoundingClientRect(); return [(e.clientX - r.left) / (r.width || 1) * 100, (e.clientY - r.top) / (r.height || 1) * 100]; };
  A.addEventListener('pointerdown', e => { const st = ppSt; if (!st || st.ended) return; const R = PP_RUN[st.g]; st.down = true; try { A.setPointerCapture(e.pointerId); } catch (er) {} if (R.down) R.down(st, ...pos(e), e); e.preventDefault(); });
  A.addEventListener('pointermove', e => { const st = ppSt; if (!st || st.ended) return; const R = PP_RUN[st.g]; if (R.move) R.move(st, ...pos(e), e); });
  const up = e => { const st = ppSt; if (!st || st.ended) return; st.down = false; const R = PP_RUN[st.g]; if (R.up) R.up(st, ...pos(e), e); };
  A.addEventListener('pointerup', up); A.addEventListener('pointercancel', up);
  A.addEventListener('touchmove', e => { if (ppSt && ppSt.down) e.preventDefault(); }, { passive: false });
}
const ppPetObj = (st, p, x, y, cls) => ppObj(st, { x, y, cls: 'pppet ' + (cls || ''), html: `<span class="pfb"><b>${p.e}</b></span><small>${esc(p.zh)}</small>`, p });
function ppSwap(o, c) { if (!o || !o.el) return; o.el.classList.remove('eat', 'yuck', 'jump', 'hop', 'dig', 'run'); void o.el.offsetWidth; o.el.classList.add(c); }

const PP_RUN = {
  /* 1. 接點心：拖著寵物左右跑，接住健康的食物，躲開不能吃的 */
  catch: {
    init(st) {
      st.dur = 45; st.goal = st.lv === 'hard' ? 14 : 10; st.cat = ppPetObj(st, st.pet, 50, 84, 'catcher'); st.tx = 50; st.spawn = .5; st.cheek = 0; st.seen = {};
      st.watch = st.pets.filter(p => p !== st.pet).slice(0, 3).map((p, i) => ppPetObj(st, p, 10 + i * 12, 14, 'watch'));
      const A = ppAn(st.pet.k); ppQ('pp_cq_' + st.pet.k, `Catch healthy snacks for the ${A.en.toLowerCase()}!`, `幫${st.pet.zh}接住健康的點心，躲開不能吃的！拖著${st.pet.zh}左右跑。`);
      $('ppCtl').innerHTML = `<button class="ppbig" data-pp="mv:-1" aria-label="Left">⬅️</button><span class="ppgoal" id="ppGoal">🎯 0 / ${st.goal}</span><button class="ppbig" data-pp="mv:1" aria-label="Right">➡️</button>`;
    },
    down(st, x) { st.tx = x; }, move(st, x) { if (st.down) st.tx = x; },
    step(st, dt) {
      const D = PP_DIET[st.pet.k], spd = st.lv === 'hard' ? 34 : 24;
      st.cat.x += Math.max(-90 * dt, Math.min(90 * dt, st.tx - st.cat.x)); st.cat.x = Math.max(6, Math.min(94, st.cat.x));
      if (st.cat.el) st.cat.el.classList.toggle('flip', st.tx > st.cat.x + 1);
      st.spawn -= dt; if (st.spawn <= 0) { st.spawn = (st.lv === 'hard' ? .75 : 1.05) * (.8 + Math.random() * .4); const good = Math.random() < .6, k = good ? ppPick(D[0]) : ppPick(Object.keys(D[1])); ppObj(st, { x: rnd(8, 92), y: -6, e: PP_FOOD[k][0], cls: 'ppfall', k, good, v: spd * (.85 + Math.random() * .3) }); }
      for (const o of st.objs) { if (!o.k || o.dead) continue; o.y += o.v * dt; if (o.y > 76 && o.y < 90 && Math.abs(o.x - st.cat.x) < 9) { o.dead = true; ppCatch(st, o); } else if (o.y > 104) o.dead = true; }
      ppHud(st, 1 - st.t / st.dur); if (st.t >= st.dur || st.score >= st.goal) ppEnd(st);
    },
    auto(st) { const t = st.objs.filter(o => o.k && o.good && !o.dead && o.y < 85).sort((a, b) => b.y - a.y)[0]; st.tx = t ? t.x : 50; }
  },
  /* 2. 甩東西：按住場地往要丟的地方拖，放開就丟出去，寵物跑去撿回來；丟到口令說的數字 */
  fetch: {
    init(st) {
      st.toy = PP_TOY[st.pet.k]; st.dur = 0; st.goal = 6; st.round = 0; st.dog = ppPetObj(st, st.pet, 50, 88, 'fetcher'); st.ball = ppObj(st, { x: 50, y: 80, e: st.toy[0], cls: 'pptoy' });
      st.aim = ppObj(st, { x: 50, y: 80, e: '', cls: 'ppaim', html: '<i></i>' }); st.aim.hide = true; ppFetchNew(st);
      $('ppCtl').innerHTML = `<span class="ppgoal" id="ppGoal">🎯 0 / ${st.goal}</span><span class="pphint">👆 Drag and let go to throw <span class="zb">按住往目標拖，放開就丟出去</span></span>`;
    },
    down(st, x, y) { if (st.busy) return; st.aiming = true; ppFetchAim(st, x, y); },
    move(st, x, y) { if (st.aiming) ppFetchAim(st, x, y); },
    up(st, x, y) { if (!st.aiming) return; st.aiming = false; if (st.aim.el) st.aim.el.style.opacity = 0; ppFetchThrow(st, x, y); },
    step(st, dt) {
      const b = st.ball; if (b.fly) { b.fly.t += dt / b.fly.d; const t = Math.min(1, b.fly.t); b.x = b.fly.x0 + (b.fly.x1 - b.fly.x0) * t; b.y = b.fly.y0 + (b.fly.y1 - b.fly.y0) * t - Math.sin(Math.PI * t) * 22; b.sc = 1 + Math.sin(Math.PI * t) * .5; if (t >= 1) { b.fly = null; b.sc = 1; ppFetchLand(st); } }
      const d = st.dog; if (d.go) { const dx = d.go.x - d.x, dy = d.go.y - d.y, L = Math.hypot(dx, dy), v = (st.pet.k === 'turtle' ? 30 : 70) * dt; if (d.el) d.el.classList.toggle('flip', dx > 0); if (L <= v) { d.x = d.go.x; d.y = d.go.y; const f = d.go.f; d.go = null; if (f) f(); } else { d.x += dx / L * v; d.y += dy / L * v; } if (d.carry) { st.ball.x = d.x + 3; st.ball.y = d.y - 6; } }
      ppHud(st, st.round / st.goal);
    },
    auto(st) { if (!st.busy && !st.ball.fly && !st.dog.go) { const z = st.zones.find(z => z.v === st.target); ppFetchThrow(st, z.x, z.y); } }
  },
  /* 3. 泡泡拼字：點泡泡，寵物跳起來咬破；照順序咬到字母拼出英文字 */
  bubble: {
    init(st) {
      st.words = shuffle(PP_WORDS[st.lv]); const pw = PP_WORDS[st.lv].find(w => w[0] === PP_PETWORD[st.pet.k]); if (pw) st.words = [pw].concat(st.words.filter(w => w !== pw)); st.words = st.words.slice(0, 3);
      st.wi = 0; st.got = 0; st.spawn = .2; st.dur = 90; st.jumper = ppPetObj(st, st.pet, 50, 88, 'bubpet'); ppBubWord(st);
      $('ppCtl').innerHTML = `<span class="pphint">👆 Tap the bubbles in order <span class="zb">照順序點泡泡，寵物會跳起來咬破</span></span>`;
    },
    down(st, x, y) { const o = st.objs.filter(o => o.c && !o.dead && !o.pop).map(o => [o, Math.hypot(o.x - x, (o.y - y) * .7)]).sort((a, b) => a[1] - b[1])[0]; if (o && o[1] < 11) ppBubPop(st, o[0]); },
    step(st, dt) {
      const W = st.words[st.wi]; if (!W) return; const need = W[0][st.got];
      st.spawn -= dt; if (st.spawn <= 0) { st.spawn = st.lv === 'hard' ? .55 : .7; const on = st.objs.filter(o => o.c && !o.dead); const hasNeed = on.some(o => o.c === need); const c = !hasNeed || Math.random() < .45 ? need : (Math.random() < .5 ? ppPick(W[0].split('')) : ppPick('abcdefghijklmnoprstuwy'.split(''))); ppObj(st, { x: rnd(8, 92), y: 104, c, cls: 'ppbubble', html: `<span>${c}</span>`, v: (st.lv === 'hard' ? 15 : 11) * (.8 + Math.random() * .4), ph: Math.random() * 6, x0: 0 }); }
      for (const o of st.objs) { if (!o.c || o.dead || o.pop) continue; o.y -= o.v * dt; o.ph += dt * 2; o.x += Math.sin(o.ph) * 6 * dt; if (o.y < -8) o.dead = true; }
      const j = st.jumper; if (j.go) { j.go.t += dt / .35; const t = Math.min(1, j.go.t); j.x = j.go.x0 + (j.go.x1 - j.go.x0) * t; j.y = j.go.y0 + (j.go.y1 - j.go.y0) * Math.sin(Math.PI * t); if (t >= 1) { j.go = null; j.x = j.go0 || j.x; j.y = 88; } }
      ppHud(st, 1 - st.t / st.dur); if (st.t >= st.dur) ppEnd(st);
    },
    auto(st) { const W = st.words[st.wi]; if (!W || st.jumper.go) return; const o = st.objs.find(o => o.c === W[0][st.got] && !o.dead && !o.pop && o.y < 96); if (o) ppBubPop(st, o); }
  },
  /* 4. 跑跑跳圈：寵物一直往前跑，聽口令，對的圈圈來的時候點一下跳過去；路上的欄杆也要跳 */
  run: {
    init(st) {
      st.goal = 8; st.passed = 0; st.spawn = 1; st.dur = 0; st.runner = ppPetObj(st, st.pet, 18, 70, 'runner run'); st.jz = 0; st.vel = 0; st.z = 0; ppRunTarget(st);
      if (st.pet.k === 'ham') $('ppArena').classList.add('tube');
      $('ppCtl').innerHTML = `<button class="ppbig wide" data-pp="jump">⬆️ Jump! <span class="zh">跳</span></button><span class="ppgoal" id="ppGoal">🎯 0 / ${st.goal}</span>`;
    },
    down(st) { ppRunJump(st); },
    step(st, dt) {
      const spd = st.lv === 'hard' ? 30 : 22; if (st.vel || st.z > 0) { st.vel -= 260 * dt; st.z = Math.max(0, st.z + st.vel * dt); if (st.z === 0) st.vel = 0; } st.runner.y = 70 - st.z;
      st.spawn -= dt; if (st.spawn <= 0) { st.spawn = (st.lv === 'hard' ? 1.25 : 1.6) * (.85 + Math.random() * .3); const r = Math.random(); let o;
        if (r < .14) o = { kind: 'hurdle', e: '🚧', cls: 'pphurdle', y: 72 };
        else { const tgt = Math.random() < .45, c = tgt ? st.tc : ppPick(PP_COLORS), s = tgt ? st.ts : (st.lv === 'hard' && Math.random() < .5 ? (Math.random() < .5 ? st.ts : ppPick(PP_SHAPES)) : ppPick(PP_SHAPES)); const isT = c === st.tc && s === st.ts; o = { kind: 'hoop', c, s, isT, cls: 'pphoopo', html: ppShapeSvg(s[0], c[1]), y: 62 }; }
        o.x = 108; ppObj(st, o); }
      for (const o of st.objs) { if (!o.kind || o.dead) continue; o.x -= spd * dt; if (!o.done && o.x < 18) { o.done = true; ppRunPass(st, o); } if (o.x < -10) o.dead = true; }
      ppHud(st, st.passed / st.goal); if (st.passed >= st.goal) ppEnd(st);
    },
    auto(st) { const o = st.objs.find(o => o.kind && !o.done && o.x > 18 && o.x < 25 && (o.kind === 'hurdle' || o.isT)); if (o && st.z === 0) ppRunJump(st); }
  },
  /* 5. 藏東西：照英文口令把東西拖去藏好，寵物聞一聞把它找出來 */
  hide: {
    init(st) {
      st.toy = PP_TOY[st.pet.k]; st.goal = 5; st.round = 0; st.dur = 0;
      const objs = st.lv === 'hard' ? PP_SEEK.slice() : PP_SEEK.filter(o => o[0] !== 'slide'); st.scene = objs;
      for (const o of objs) ppObj(st, { x: o[4], y: o[5], cls: 'ppobj', html: `<span style="font-size:${o[6]}px">${o[1] === 'S:bench' ? PP_BENCH : o[1]}</span>` });
      st.dog = ppPetObj(st, st.pet, 8, 90, 'sniffer'); st.item = ppObj(st, { x: 92, y: 90, e: st.toy[0], cls: 'pptoy drag' }); ppHideNew(st);
      $('ppCtl').innerHTML = `<span class="ppgoal" id="ppGoal">🎯 0 / ${st.goal}</span><span class="pphint">👆 Drag the ${esc(st.toy[1])} to hide it <span class="zb">把${st.toy[2]}拖去藏好</span></span>`;
    },
    down(st, x, y) { if (st.busy) return; if (Math.hypot(st.item.x - x, (st.item.y - y) * .8) < 12) st.drag = true; },
    move(st, x, y) { if (st.drag) { st.item.x = Math.max(3, Math.min(97, x)); st.item.y = Math.max(5, Math.min(95, y)); } },
    up(st, x, y) { if (!st.drag) return; st.drag = false; ppHideDrop(st); },
    step(st, dt) {
      const d = st.dog; if (d.path && d.path.length) { const g = d.path[0], dx = g[0] - d.x, dy = g[1] - d.y, L = Math.hypot(dx, dy), v = (st.pet.k === 'turtle' ? 28 : 55) * dt; if (d.el) d.el.classList.toggle('flip', dx > 0); if (L <= v) { d.x = g[0]; d.y = g[1]; d.path.shift(); if (g[2]) g[2](); } else { d.x += dx / L * v; d.y += dy / L * v; } }
      ppHud(st, st.round / st.goal);
    },
    auto(st) { if (st.busy || st.drag) return; const s = st.spot; st.item.x = s.x; st.item.y = s.y; ppHideDrop(st); }
  }
};
const ppPick = a => a[rnd(0, a.length - 1)];
function ppGoal(st, n) { const g = $('ppGoal'); if (g) g.textContent = `🎯 ${n} / ${st.goal}`; }
// 接點心
function ppCatch(st, o) {
  const F = PP_FOOD[o.k], D = PP_DIET[st.pet.k];
  if (o.good) { st.score++; S.ok(); ppSwap(st.cat, 'eat'); ppFx(st, '+1', st.cat.x, 70, 'good'); speak(F[1], 'pp_f_' + o.k); ppGoal(st, st.score);
    if (st.pet.k === 'ham') { st.cheek++; st.cat.sc = Math.min(1.45, 1 + st.cheek * .045); ppMsg(`🌻 ${st.cheek} in the cheeks! <span class="zb">三線鼠把 ${st.cheek} 個點心塞進臉頰，臉頰鼓鼓的！</span>`, 'good'); }
    else ppMsg(`${F[0]} ${esc(F[1])} <span class="zb">${F[2]}，好吃！</span>`, 'good');
  } else { st.miss++; st.score = Math.max(0, st.score - 1); S.no(); ppSwap(st.cat, 'yuck'); ppFx(st, '🙅', st.cat.x, 68, 'bad'); ppGoal(st, st.score); const wk = ppWhyKey(o.k, D[1][o.k]), W = PP_WHY[wk]; ppTell('⚠️ ' + F[0], W[0], W[1], st.seen[wk] ? '' : 'pp_why_' + wk, 'bad'); st.seen[wk] = 1; }
}
// 甩東西
function ppFetchNew(st) {
  st.zones && st.zones.forEach(z => (z.o.dead = true)); const hard = st.lv === 'hard', spots = shuffle([[20, 30], [50, 22], [80, 30], [32, 52], [68, 52]]).slice(0, 3);
  const vals = new Set(); while (vals.size < 3) vals.add(hard ? rnd(4, 15) : rnd(1, 10)); const V = [...vals]; st.target = ppPick(V);
  st.zones = V.map((v, i) => { let lab = String(v); if (hard) { const a = rnd(1, v - 1); lab = `${a}+${v - a}`; } const o = ppObj(st, { x: spots[i][0], y: spots[i][1], cls: 'ppzone', html: `<b>${lab}</b>` }); return { v, x: spots[i][0], y: spots[i][1], o, lab }; });
  ppQ('pp_t_' + st.target, `Throw it to ${PP_NUMW[st.target]}!`, hard ? `丟到答案是 ${st.target} 的圈圈！` : `丟到 ${st.target}！`);
}
function ppFetchAim(st, x, y) { const a = st.aim; if (!a.el) return; const dx = x - st.ball.x, dy = y - st.ball.y, A = $('ppArena'), r = A.getBoundingClientRect(), L = Math.hypot(dx * r.width / 100, dy * r.height / 100), ang = Math.atan2(dy * r.height / 100, dx * r.width / 100); a.el.style.opacity = 1; a.el.firstChild.style.width = L + 'px'; a.el.firstChild.style.transform = `rotate(${ang}rad)`; a.x = st.ball.x; a.y = st.ball.y; }
function ppFetchThrow(st, x, y) {
  if (st.busy) return; st.busy = true; S.tap(); x = Math.max(6, Math.min(94, x + (Math.random() - .5) * 3)); y = Math.max(12, Math.min(70, y + (Math.random() - .5) * 3));
  st.ball.fly = { x0: st.ball.x, y0: st.ball.y, x1: x, y1: y, t: 0, d: .7 };
}
function ppFetchLand(st) {
  const b = st.ball, z = st.zones.map(z => [z, Math.hypot(z.x - b.x, (z.y - b.y) * .8)]).sort((a, c) => a[1] - c[1])[0], hit = z && z[1] < 10 ? z[0] : null;
  ppSwap(st.dog, 'run'); st.dog.go = { x: b.x - 4, y: b.y + 6, f: () => { st.dog.carry = true; if (st.pet.k === 'ham') ppFx(st, '🐹💨', b.x, b.y - 8); st.dog.go = { x: 50, y: 88, f: () => { st.dog.carry = false; b.x = 50; b.y = 80; ppSwap(st.dog, 'hop'); ppFetchBack(st, hit); } }; } };
  if (hit && hit.v === st.target) { ppFx(st, '🎯', hit.x, hit.y - 10, 'good'); } else if (hit) ppFx(st, '❌', hit.x, hit.y - 10, 'bad');
}
function ppFetchBack(st, hit) {
  st.busy = false;
  if (hit && hit.v === st.target) { st.score++; st.round++; S.ok(); speak(PP_NUMW[st.target], 'num_' + st.target); ppMsg(`🎯 ${hit.lab}${st.lv === 'hard' ? ' = ' + st.target : ''} <b>${PP_NUMW[st.target]}</b> <span class="zb">丟中了！${st.pet.zh}把${st.toy[2]}撿回來了</span>`, 'good'); ppGoal(st, st.round); if (st.round >= st.goal) return ppEnd(st); ppFetchNew(st); }
  else { st.miss++; S.no(); ppMsg(hit ? `That is ${hit.lab}${st.lv === 'hard' ? ' = ' + hit.v : ''}. Try again! <span class="zb">那是 ${hit.lab}${st.lv === 'hard' ? '，等於 ' + hit.v : ''}，再丟一次！</span>` : `So close! Try again! <span class="zb">差一點，再丟一次！</span>`, 'bad'); ppSay('pp_again'); }
}
// 泡泡拼字
function ppBubWord(st) { const W = st.words[st.wi]; if (!W) return ppEnd(st); st.got = 0; ppQ('pp_w_' + W[0], `Spell "${W[0]}"!`, `拼出「${W[2]}」的英文！`); ppBubSlots(st); }
function ppBubSlots(st) { const W = st.words[st.wi]; ppMsg(`<span class="ppbw"><b>${W[1]}</b>${W[0].split('').map((c, i) => `<i class="${i < st.got ? 'in' : ''}">${i < st.got ? c : '_'}</i>`).join('')}</span>`, ''); }
function ppBubPop(st, o) {
  const W = st.words[st.wi]; if (!W) return; o.pop = true; const j = st.jumper; j.go0 = j.x; j.go = { x0: j.x, x1: o.x, y0: 88, y1: Math.max(20, o.y), t: 0 }; j.go0 = o.x; ppSwap(j, 'jump');
  setTimeout(() => { if (ppSt !== st) return; o.dead = true;
    if (o.c === W[0][st.got]) { st.got++; st.score++; S.tap(); ppFx(st, '💥', o.x, o.y); speak(PP_LETTER[o.c], 'pp_l_' + o.c); ppHud(st, 1 - st.t / st.dur); ppBubSlots(st);
      if (st.got >= W[0].length) { S.win(); confetti([W[1], '🫧', '⭐']); speak(W[0], 'pp_w_' + W[0]); st.wi++; if (st.wi >= st.words.length) return setTimeout(() => ppSt === st && ppEnd(st), 900); setTimeout(() => { if (ppSt === st) { st.objs.forEach(b => { if (b.c) b.dead = true; }); ppBubWord(st); } }, 1100); }
    } else { st.miss++; S.no(); ppFx(st, '💨', o.x, o.y, 'bad'); } }, ppFast ? 30 : 330);
}
// 跑跑跳圈
function ppRunTarget(st) { const hard = st.lv === 'hard'; st.tc = ppPick(PP_COLORS); st.ts = ppPick(PP_SHAPES); ppQ(`pp_h_${st.tc[0]}_${st.ts[0]}`, `Jump through the ${st.tc[0]} ${st.ts[0]}!`, `${st.tc[2]}的${st.ts[1]}來的時候，點一下跳過去！${hard ? '' : '欄杆也要跳喔。'}`); }
function ppRunJump(st) { if (st.z > 0 || st.ended) return; st.vel = 120; S.tap(); ppSwap(st.runner, 'jump'); }
function ppRunPass(st, o) {
  const up = st.z > 10;
  if (o.kind === 'hurdle') { if (up) { ppFx(st, '👍', 18, 50, 'good'); } else { st.miss++; S.no(); ppFx(st, '💫', 18, 55, 'bad'); ppMsg('Jump over the hurdles too! <span class="zb">欄杆也要跳過去喔！</span>', 'bad'); } return; }
  if (o.isT) { st.passed++; ppGoal(st, st.passed); if (up) { st.score++; S.ok(); ppFx(st, '✨', 18, 45, 'good'); ppMsg(`✨ ${o.c[0]} ${o.s[0]}! <span class="zb">跳過${o.c[2]}的${o.s[1]}了！</span>`, 'good'); } else { st.miss++; S.no(); ppMsg(`That was the ${o.c[0]} ${o.s[0]}! <span class="zb">剛剛那個就是${o.c[2]}的${o.s[1]}，下一個要跳喔！</span>`, 'bad'); } if (st.passed % 3 === 0 && st.passed < st.goal) setTimeout(() => ppSt === st && ppRunTarget(st), 400); }
  else if (up) { st.miss++; S.no(); ppMsg(`Oops, that was the ${o.c[0]} ${o.s[0]}. <span class="zb">那是${o.c[2]}的${o.s[1]}，不是口令說的喔。</span>`, 'bad'); }
}
// 藏東西
function ppHideNew(st) {
  const all = []; st.scene.forEach(o => o[7].forEach(s => { if (st.lv === 'easy' && s[0] === 'behind') return; all.push({ o, s, x: o[4] + s[2], y: o[5] + s[3] }); }));
  st.spots = all; st.spot = ppPick(all); st.item.x = 92; st.item.y = 90; st.dog.x = 8; st.dog.y = 90;
  ppQ(`pp_hd_${ppPrepK(st.spot.s[0])}_${st.spot.o[0]}`, `Hide it ${st.spot.s[0]} the ${st.spot.o[2]}!`, `把${st.toy[2]}藏在${st.spot.o[3]}${st.spot.s[1]}！`);
}
function ppHideDrop(st) {
  const it = st.item, near = st.spots.map(s => [s, Math.hypot(s.x - it.x, (s.y - it.y) * .8)]).sort((a, b) => a[1] - b[1])[0];
  if (!near || near[1] > 9) { S.no(); ppMsg(`Put it closer to something. <span class="zb">放到大樹、長椅、箱子${st.lv === 'hard' ? '、溜滑梯' : ''}旁邊一點的地方。</span>`, 'bad'); it.x = 92; it.y = 90; return; }
  const s = near[0]; it.x = s.x; it.y = s.y;
  if (s !== st.spot) { st.miss++; S.no(); ppMsg(`That is ${s.s[0]} the ${s.o[2]}. Try again! <span class="zb">這是${s.o[3]}${s.s[1]}，口令是${st.spot.o[3]}${st.spot.s[1]}，再試一次！</span>`, 'bad'); setTimeout(() => { if (ppSt === st && !st.busy) { it.x = 92; it.y = 90; } }, ppFast ? 30 : 900); return; }
  st.busy = true; S.ok(); if (it.el) it.el.classList.add('hidden'); ppMsg(`👍 ${esc(s.s[0])} the ${s.o[2]}! <span class="zb">藏好了！看${st.pet.zh}找不找得到</span>`, 'good');
  const d = st.dog; ppSwap(d, 'dig'); const r1 = [rnd(20, 80), rnd(55, 85)], r2 = [rnd(15, 85), rnd(35, 70)];
  d.path = [[r1[0], r1[1], () => ppFx(st, '👃', d.x, d.y - 10)], [r2[0], r2[1], () => ppFx(st, '❓', d.x, d.y - 10)], [s.x - 3, s.y + 4, () => {
    if (it.el) it.el.classList.remove('hidden'); ppSwap(d, 'hop'); ppFx(st, '❤️', d.x, d.y - 12, 'good'); ppSay('pp_found'); st.score++; st.round++; ppGoal(st, st.round);
    setTimeout(() => { if (ppSt !== st) return; st.busy = false; if (st.round >= st.goal) return ppEnd(st); ppHideNew(st); }, ppFast ? 30 : 1300); }]];
}
function ppEnd(st) {
  if (st.ended) return; st.ended = true; if (ppRaf) cancelAnimationFrame(ppRaf); ppRaf = 0; ppSay('pp_timeup');
  const full = st.g === 'bubble' ? st.words.reduce((n, w) => n + w[0].length, 0) : st.goal;
  const done = st.g === 'catch' || st.g === 'bubble' ? st.score / full : 1, stars = done >= 1 && st.miss <= 1 ? 3 : done >= .7 && st.miss <= 4 ? 2 : 1;
  setTimeout(() => ppFinish(st, stars), ppFast ? 10 : 700);
}
function ppFinish(st, stars) {
  const G = find(PP_GAMES, st.g), left = Math.max(0, PP_CAP - ppToday()), coin = Math.min(PP_COIN, left);
  if (coin > 0) addLed('petpark', { coin }, st.g);
  const w = world(); w.ppark = w.ppark || { best: {} }; w.ppark.best = w.ppark.best || {}; if (stars > (w.ppark.best[st.g] || 0)) w.ppark.best[st.g] = stars; w.ppark.plays = (w.ppark.plays || 0) + 1;
  const ids = st.pets.filter(p => !p.guest).map(p => p.id); w.animals.forEach(a => { if (ids.includes(a.id)) { a.fr = (a.fr || 0) + 1; a.joy = Date.now(); } }); saveWorld(w);
  kgEv(`寵物公園：${G[3]} 完成 ${'⭐'.repeat(stars)}（得分 ${st.score}，${st.pets.map(p => p.e + p.zh).join('、')}）${coin ? ' 💰+' + coin : '（今天公園金幣已滿）'}`);
  S.win(); confetti(['🐾', '⭐', G[1], ...st.pets.map(p => p.e)]); ppSay('pp_done');
  const box = $('ppark'); if (!box) return;
  box.innerHTML = `<div class="card ppend"><div class="ppendp">${st.pets.map(p => `<span>${p.e}</span>`).join('')}</div><h2>${G[1]} ${esc(G[2])} <span class="zh">${G[3]}</span></h2><p class="ppbig">${ppStars(stars)}</p><p>Score ${st.score}${st.miss ? ` · oops ×${st.miss}` : ''}<span class="zb">得分 ${st.score}${st.miss ? `，失誤 ${st.miss} 次` : '，一次都沒失誤！'}</span></p>`
    + `<p>${coin ? `💰 +${coin} coins <span class="zb">得到 ${coin} 金幣</span>` : `💰 Park coins are full today. <span class="zb">今天公園的金幣已經拿滿了，明天再來！</span>`}</p>${ids.length ? `<p>❤️ +1 friendship <span class="zb">${st.pets.filter(p => !p.guest).map(p => p.zh).join('、')}更喜歡你了</span></p>` : ''}`
    + `<p class="row" style="justify-content:center"><button class="btn green" data-pp="go:${st.g}">🔁 Play again <span class="zh">再玩一次</span></button><button class="btn" data-pp="hub">🐾 Park <span class="zh">回公園</span></button></p></div>`;
  ppSt = null;
}
function ppClick(e) {
  const b = e.target.closest('[data-pp]'); if (!b) return; const [cmd, arg] = b.dataset.pp.split(/:(.*)/);
  if (cmd === 'say') { S.tap(); return ppSay(arg); }
  if (cmd === 'pet') { S.tap(); const w = world(), mine = ppMine(w); let sel = ppChosen(w).map(p => p.id).filter(id => id !== 'guest'); sel = sel.includes(arg) ? sel.filter(x => x !== arg) : sel.concat(arg); if (!sel.length) { S.no(); return toast('Pick at least one pet.|至少選一隻寵物喔'); } put('kg_pp_sel', sel.filter(id => mine.some(a => a.id === id))); const a = mine.find(x => x.id === arg); openPetPark(true); if (a) { const A = find(ANIMALS, a.k); teach({ e: A[1], n: A[2], en: A[7], sor: A[0] }); } return; }
  if (cmd === 'all') { S.tap(); put('kg_pp_sel', ppMine(world()).map(a => a.id)); return openPetPark(true); }
  if (cmd === 'lv') { S.tap(); put('kg_pp_lv', arg); return openPetPark(true); }
  if (cmd === 'trick') return ppTrick(arg);
  if (cmd === 'go') { S.tap(); return ppStart(arg); }
  if (cmd === 'quit' || cmd === 'hub') { S.tap(); return openPetPark(true); }
  if (cmd === 'mv' && ppSt && ppSt.g === 'catch') { S.tap(); ppSt.tx = Math.max(6, Math.min(94, ppSt.cat.x + (+arg) * 18)); return; }
  if (cmd === 'jump' && ppSt && ppSt.g === 'run') return ppRunJump(ppSt);
  if (cmd === 'need') { S.tap(); const n = (PP_NEEDS[prRoom] || [])[+arg]; if (!n) return; const g = HAMGEAR.find(x => x[0] === n[0]); return teach({ e: g[1], n: n[2], en: n[1], sor: `pp_need_${prRoom}_${arg}` }); }
}
$('placeView').addEventListener('click', e => { const b = e.target.closest('[data-pp]'); if (b && (b.dataset.pp.startsWith('need:') || $('ppark'))) ppClick(e); });
{ const sp0 = showPlace; showPlace = (h, k) => { if (!/id="ppark"/.test(h)) ppStop(); return sp0(h, k); }; } // 離開公園就停掉遊戲
window.openPetPark = openPetPark;
window.ppTest = { st: () => ppSt, say: () => Object.assign({}, PP_SAY), fast: v => { ppFast = v !== false; }, field: () => ppField.length, trick: k => ppTrick(k) }; // 給自動檢查用：fast(true) 會自動玩、時間快轉

{ // 上線前自動檢查也看寵物公園和每間寵物房的環境
  const tc0 = window.townCheck; window.townCheck = () => {
    const r = tc0(), bad = r.problems, has = (L, k) => L.some(x => x[0] === k);
    for (const [room, L] of Object.entries(PP_NEEDS)) { if (!PR_ROOMS[room]) bad.push(`寵物房環境 ${room}：沒有這間房間`); for (const n of L) if (!has(HAMGEAR, n[0])) bad.push(`寵物房環境 ${room}：需要的 ${n[0]} 寵物店沒有賣`); }
    for (const [room, L] of Object.entries(PP_FIT)) for (const k of L) if (!has(HAMGEAR, k)) bad.push(`寵物房適合用品 ${room}：${k} 寵物店沒有賣`);
    for (const g of PP_GEAR) { if (!PR_MODELS[g[0]]) bad.push(`新用品 ${g[2]}：沒有立體圖`); if (!PP_DO[g[6]]) bad.push(`新用品 ${g[2]}：沒有玩的動畫`); if (!PR_ROOMS[g[5]]) bad.push(`新用品 ${g[2]}：要放的房間 ${g[5]} 不存在`); }
    for (const [p, d] of Object.entries(PP_DIET)) { if (!find(ANIMALS, p)) bad.push(`健康點心：沒有 ${p} 這種動物`); if (d[0].length < 3 || Object.keys(d[1]).length < 3) bad.push(`健康點心 ${p}：好的、不好的食物都要至少 3 種`); for (const f of d[0].concat(Object.keys(d[1]))) if (!PP_FOOD[f]) bad.push(`健康點心 ${p}：沒有 ${f} 的圖和名字`); for (const [f, v] of Object.entries(d[1])) if (!PP_WHY[ppWhyKey(f, v)]) bad.push(`健康點心 ${p}：${f} 沒有說為什麼不能吃`); }
    for (const p of PP_PETS) if (!PP_FACT[p] || !find(ANIMALS, p)) bad.push(`寵物公園：${p} 沒有小知識或不是動物`);
    if (TOWN.indexOf('petpark') < 0 || TOWN.indexOf('petpark') >= TSLOT.length) bad.push('寵物公園：小鎮地圖上沒有位置');
    for (const g of PP_GAMES) if (!PP_RUN[g[0]] || !PP_RUN[g[0]].init || !PP_RUN[g[0]].step || !PP_RUN[g[0]].auto) bad.push(`寵物公園遊戲 ${g[3]}：沒有玩法`); for (const p of PP_PETS) if (!PP_TOY[p] || !PP_SND[p]) bad.push(`寵物公園：${p} 沒有玩具或叫聲`);
    r.ok = !bad.length; r.sayKeys = [...new Set(r.sayKeys.concat(Object.keys(PP_SAY)))]; r.ppGames = PP_GAMES.map(g => g[0]); r.prTypes = PR_TYPES.slice(); return r;
  };
}
