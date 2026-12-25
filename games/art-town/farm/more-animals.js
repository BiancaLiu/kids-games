/* 【farm/more-animals.js】牧場新動物（12 種）、牠們的產品、手作坊、用新產品做的料理 */
// 要加一種會生產的動物：RN_ANI 加一行（圖在 farm/ranch-pics.js），產品能吃的加進 RN_FOOD、不能吃的加進 RN_FIBER，小圖放 KC.ico，發音 audio/<代號>.mp3
// 這個檔要放在 kitchen/pics.js 後面、kitchen/more-dishes.js 前面：KC.newP 的食材會自動進廚房、市集和世界食材行
// [代號, 備用表情符號, 名字, 價錢, 種類, 產物, 分鐘, 英文]
const RN_ANI = [
 ['an_quail', '🐦', '鵪鶉', 1000, 'farm', 'rp_quailegg', 1, 'Quail'],
 ['an_pigeon', '🕊️', '鴿子', 1100, 'farm', 'rp_pigeonegg', 1, 'Pigeon'],
 ['an_turkey', '🦃', '火雞', 1600, 'farm', 'rp_turkeyegg', 2, 'Turkey'],
 ['an_ostrich', '🐦', '鴕鳥', 3000, 'farm', 'rp_ostrichegg', 3, 'Ostrich'],
 ['an_peacock', '🦚', '孔雀', 2800, 'farm', 'rp_feather', 3, 'Peacock'],
 ['an_alpaca', '🦙', '羊駝', 2200, 'farm', 'rp_alpacawool', 2, 'Alpaca'],
 ['an_angora', '🐇', '長毛兔', 1800, 'farm', 'rp_angorawool', 2, 'Angora rabbit'],
 ['an_silkworm', '🐛', '蠶寶寶', 1500, 'farm', 'rp_silk', 2, 'Silkworm'],
 ['an_buffalo', '🐃', '水牛', 2200, 'farm', 'rp_buffalomilk', 2, 'Water buffalo'],
 ['an_camel', '🐪', '駱駝', 2600, 'farm', 'rp_camelmilk', 3, 'Camel'],
 ['an_donkey', '🐴', '驢子', 2000, 'farm', 'rp_donkeymilk', 2, 'Donkey'],
 ['an_yak', '🐂', '犛牛', 2600, 'farm', 'rp_yakwool', 3, 'Yak']
];
ANIMALS.push(...RN_ANI);
// 能吃的：[代號, 圖, 名字, 英文, 商店價]；賣價是商店價的一半
const RN_FOOD = [
 ['rp_quailegg', '🥚', '鵪鶉蛋', 'Quail egg', 22],
 ['rp_pigeonegg', '🥚', '鴿蛋', 'Pigeon egg', 24],
 ['rp_turkeyegg', '🥚', '火雞蛋', 'Turkey egg', 28],
 ['rp_ostrichegg', '🥚', '鴕鳥蛋', 'Ostrich egg', 40],
 ['rp_buffalomilk', '🥛', '水牛奶', 'Buffalo milk', 28],
 ['rp_camelmilk', '🥛', '駱駝奶', 'Camel milk', 32],
 ['rp_donkeymilk', '🥛', '驢奶', 'Donkey milk', 30]
];
KC.newP.push(...RN_FOOD);
// 不能吃的：[代號, 圖, 名字, 英文, 賣價]。羽毛是自己掉的，毛是剪下來的
const RN_FIBER = [
 ['rp_feather', '🪶', '孔雀羽毛', 'Peacock feather', 20],
 ['rp_alpacawool', '🧶', '羊駝毛', 'Alpaca wool', 19],
 ['rp_angorawool', '🧶', '兔毛', 'Angora wool', 18],
 ['rp_silk', '🧵', '蠶絲', 'Silk', 20],
 ['rp_yakwool', '🧶', '犛牛毛', 'Yak wool', 19]
];
// 野生動物帶回來的（farm/wild.js）
const RN_NATURE = [
 ['wg_flower', '🌼', '野花', 'Wildflower', 10],
 ['wg_pinecone', '🌰', '松果', 'Pine cone', 10],
 ['wg_reed', '🌾', '蘆葦', 'Reed', 10],
 ['wg_cloudberry', '🟠', '雲莓', 'Cloudberry', 14]
];
// 手作坊：[代號, 圖, 名字, 英文, 材料]；賣價是材料的 1.5 倍（跟料理一樣，做好再賣比較划算）
const RN_CRAFT = [
 ['rc_scarf', '🧣', '絲巾', 'Silk scarf', { rp_silk: 3 }],
 ['rc_sweater', '🧥', '羊駝毛衣', 'Alpaca sweater', { rp_alpacawool: 3 }],
 ['rc_mittens', '🧤', '兔毛手套', 'Angora mittens', { rp_angorawool: 3 }],
 ['rc_blanket', '🟫', '犛牛毛毯', 'Yak wool blanket', { rp_yakwool: 3 }],
 ['rc_hat', '🧢', '羊毛帽', 'Wool hat', { wool: 3 }],
 ['rc_pen', '🪶', '羽毛筆', 'Feather pen', { rp_feather: 2 }],
 ['rc_crown', '🌼', '花環', 'Flower crown', { wg_flower: 4 }],
 ['rc_wreath', '🎄', '松果花圈', 'Pine cone wreath', { wg_pinecone: 4 }],
 ['rc_basket', '🧺', '蘆葦籃', 'Reed basket', { wg_reed: 4 }],
 ['rc_jam', '🍯', '雲莓果醬', 'Cloudberry jam', { wg_cloudberry: 3, honey: 1 }]
];
RN_FIBER.concat(RN_NATURE).forEach(p => { PRODUCTS.push([p[0], p[1], p[2]]); EN[p[0]] = p[3]; SELLP[p[0]] = p[4]; });
RN_FOOD.forEach(p => { EN[p[0]] = p[3]; SELLP[p[0]] = Math.round(p[4] / 2); });
RN_CRAFT.forEach(c => { PRODUCTS.push([c[0], c[1], c[2]]); EN[c[0]] = c[3]; SELLP[c[0]] = Math.round(Object.entries(c[4]).reduce((t, [k, n]) => t + SELLP[k] * n, 0) * 1.5 / 5) * 5; });
const RN_NOFOOD = new Set(['wool'].concat(RN_FIBER, RN_NATURE.filter(x => x[0] !== 'wg_cloudberry'), RN_CRAFT.filter(x => x[0] !== 'rc_jam')).map(x => (Array.isArray(x) ? x[0] : x))); // 不是食材：廚房不顯示、貓狗不能吃
// 產品怎麼說：[英文, 中文]；沒寫的就是「生○○蛋」
const RN_VERB = { rp_feather: ['drop feathers', '掉下漂亮的羽毛'], rp_alpacawool: ['grow alpaca wool', '長羊駝毛'], rp_angorawool: ['grow angora wool', '長兔毛'], rp_silk: ['make silk', '吐蠶絲'], rp_buffalomilk: ['give buffalo milk', '產水牛奶'], rp_camelmilk: ['give camel milk', '產駱駝奶'], rp_donkeymilk: ['give donkey milk', '產驢奶'], rp_yakwool: ['grow yak wool', '長犛牛毛'] };
// 用新產品做的料理
const RN_DISH = [
 ['rr_quailskewer', '🍢', '烤鳥蛋串', 'Quail egg skewers', { rp_quailegg: 3, soysauce: 1 }, 'tw'],
 ['rr_pigeonsoup', '🥣', '鴿蛋香菇湯', 'Pigeon egg soup', { rp_pigeonegg: 2, mushroom: 1, greenonion: 1 }, 'cn'],
 ['rr_turkeyomelet', '🍳', '火雞蛋起司蛋捲', 'Turkey egg omelet', { rp_turkeyegg: 1, cheese: 1, butter: 1 }, 'us'],
 ['rr_ostrichegg', '🍳', '鴕鳥蛋大炒蛋', 'Giant scrambled eggs', { rp_ostrichegg: 1, tomato: 1, butter: 1, greenonion: 1 }, 'home'],
 ['rr_buffalopizza', '🍕', '水牛起司披薩', 'Buffalo cheese pizza', { rp_buffalomilk: 2, tomato: 2, flour: 1, basil: 1 }, 'it'],
 ['rr_camelice', '🍨', '駱駝奶冰淇淋', 'Camel milk ice cream', { rp_camelmilk: 2, dates: 1, honey: 1 }, 'eg'],
 ['rr_donkeypudding', '🍮', '驢奶布丁', 'Donkey milk pudding', { rp_donkeymilk: 2, egg: 1, honey: 1 }, 'home']
];
RN_DISH.forEach(r => { KC.newR.push(r.slice(0, 5)); KC.recCuis[r[0]] = r[5]; });
/* ---- 小圖（40×40） ---- */
{
  const O = (f, s, w = 1.3) => `fill='${f}' stroke='${s}' stroke-width='${w}' stroke-linejoin='round' stroke-linecap='round'`, L = (d, s, w = 1.2) => `<path d='${d}' fill='none' stroke='${s}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'/>`;
  const egg = (x, y, r, f, s) => `<path d='M${x} ${y - r * 1.3} Q${x + r} ${y - r * .9} ${x + r} ${y + r * .25} Q${x + r * .9} ${y + r * 1.1} ${x} ${y + r * 1.1} Q${x - r * .9} ${y + r * 1.1} ${x - r} ${y + r * .25} Q${x - r} ${y - r * .9} ${x} ${y - r * 1.3}Z' ${O(f, s)}/>`;
  const dot = (L2, f) => L2.map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r || 1}' fill='${f}'/>`).join('');
  const milk = (lab, pic) => `<path d='M14 4 H26 V9 Q31 13 31 19 V34 Q31 37 28 37 H12 Q9 37 9 34 V19 Q9 13 14 9Z' ${O('#f4fbff', '#6f93a8')}/><path d='M10 20 H30 V34 Q30 36 28 36 H12 Q10 36 10 34Z' fill='#ffffff'/><rect x='13' y='2.5' width='14' height='4.5' rx='1.5' ${O(lab, '#5b6b78', 1.1)}/><rect x='11.5' y='18' width='17' height='14' rx='3' fill='${lab}'/>${pic}`;
  const yarn = (f, s, h) => `<circle cx='19' cy='21' r='14.5' ${O(f, s)}/>${L('M7 16 Q18 10 31 17 M5 22 Q18 15 33 23 M7 28 Q18 21 31 29 M14 8 Q10 20 16 35 M22 7 Q18 20 24 34', h, 1.4)}${L('M31 29 Q38 30 36 36 Q30 38 26 36', s, 1.8)}`;
  const plate = `<circle cx='20' cy='21' r='17.5' fill='#fff' stroke='#b0bec5'/><circle cx='20' cy='21' r='14' fill='none' stroke='#dfe7ea'/>`, bowl = (f, top) => `<ellipse cx='20' cy='18' rx='17' ry='7.5' ${O(top, '#8a6a4a')}/><path d='M3 18 Q4 35 20 36 Q36 35 37 18 Q34 26 20 26 Q6 26 3 18Z' ${O(f, '#7a5a3c')}/>`;
  Object.assign(KC.ico, {
    rp_quailegg: egg(13, 24, 8, '#f3e8d2', '#8d7350') + egg(27, 22, 8.5, '#efe2c8', '#8d7350') + dot([[10, 20, 1.6], [15, 23, 1.2], [11, 27, 1.3], [16, 29, 1.5], [24, 17, 1.4], [29, 19, 1.9], [25, 24, 1.6], [31, 25, 1.3], [27, 29, 1.5]], '#6b4a2c'),
    rp_pigeonegg: `<path d='M4 27 Q20 20 36 27 Q35 37 20 37 Q5 37 4 27Z' ${O('#b98a56', '#7a5730')}/>${L('M7 30 l9 3 M14 28 l12 6 M24 33 l9 -4', '#7a5730', 1.1)}` + egg(14, 21, 7.5, '#ffffff', '#9fb0ba') + egg(26, 21, 7.5, '#f8fbfc', '#9fb0ba') + L('M5 28 Q20 34 35 28', '#d9b07c', 2.2),
    rp_turkeyegg: egg(20, 21, 12.5, '#f4dfc3', '#a37a4c') + dot([[14, 15], [19, 11], [25, 15], [16, 21], [22, 20], [28, 23], [13, 27], [20, 28], [25, 31], [17, 33]], '#c0895a'),
    rp_ostrichegg: egg(18, 20, 15, '#fbf3dd', '#b7a272') + dot([[12, 14, .7], [20, 10, .7], [24, 18, .7], [14, 23, .7], [21, 27, .7], [12, 29, .7]], '#d9c691') + egg(34, 32, 4.2, '#fff', '#b0a8a0') + L('M10 13 Q12 8 16 6', '#fff', 2),
    rp_feather: `<path d='M20 38 Q8 24 20 3 Q32 24 20 38Z' ${O('#2fa37c', '#115a4b')}/>${L('M20 38 V20 M20 34 l-5 -5 M20 34 l5 -5 M20 29 l-5 -5 M20 29 l5 -5', '#115a4b', 1)}<ellipse cx='20' cy='14' rx='6.2' ry='7.5' fill='#8ccf4a'/><ellipse cx='20' cy='15' rx='4.4' ry='5.4' fill='#e6b43c'/><ellipse cx='20' cy='16' rx='2.7' ry='3.4' fill='#1c4fa3'/>`,
    rp_alpacawool: yarn('#f6e8d2', '#a98a6a', '#d9c19c'), rp_angorawool: yarn('#fdf4fa', '#b793ad', '#ecc9dc'), rp_yakwool: yarn('#7b5a44', '#402a1c', '#a98467'),
    rp_silk: `<ellipse cx='11' cy='28' rx='8' ry='5.5' transform='rotate(-20 11 28)' ${O('#fffdf3', '#c2b48f')}/><ellipse cx='17' cy='33' rx='7' ry='4.6' transform='rotate(12 17 33)' ${O('#fff8e2', '#c2b48f')}/><rect x='19' y='6' width='14' height='22' rx='2' ${O('#fff3c9', '#c9a94f')}/><rect x='17' y='3.5' width='18' height='4.5' rx='2' ${O('#b98a56', '#6d4c2a')}/><rect x='17' y='26' width='18' height='4.5' rx='2' ${O('#b98a56', '#6d4c2a')}/>${L('M19.5 11 h13 M19.5 14.5 h13 M19.5 18 h13 M19.5 21.5 h13', '#e2c977', 1.2)}${L('M19 24 Q12 22 9 24', '#d8c27f', 1.1)}`,
    rp_buffalomilk: milk('#7f818c', `<path d='M20 30 Q15 28 15.5 23 Q20 21 24.5 23 Q25 28 20 30Z' fill='#4a4b53'/>${L('M15 23 Q11.5 22 13 19 M25 23 Q28.5 22 27 19', '#fff4dc', 1.8)}`),
    rp_camelmilk: milk('#e3b063', `<path d='M13.5 30 Q15 24 18 25 Q20 19 23 25 Q25 25 25.5 21 L28 21.5 Q27.5 28 24.5 30Z' fill='#8f5f2c'/>`),
    rp_donkeymilk: milk('#a9a2ab', `<path d='M16 25 L15 19 L18.5 22.5 H21.5 L25 19 L24 25 L22 31 H18Z' fill='#5d565f'/>`),
    wg_flower: L('M20 38 Q19 28 20 18 M12 36 Q14 28 12 22 M28 36 Q26 28 29 23', '#4f8a34', 1.8) + [[20, 12, '#ff8fb1', 5], [11, 18, '#ffd54f', 4], [30, 19, '#9fa8ff', 4]].map(([x, y, f, r]) => [0, 72, 144, 216, 288].map(a => `<circle cx='${(x + r * Math.sin(a * Math.PI / 180)).toFixed(1)}' cy='${(y - r * Math.cos(a * Math.PI / 180)).toFixed(1)}' r='${r * .78}' ${O(f, '#a05a6d', .7)}/>`).join('') + `<circle cx='${x}' cy='${y}' r='${r * .6}' fill='#fff3b0' stroke='#c69a2c' stroke-width='.7'/>`).join('') + `<path d='M20 31 Q26 27 28 30 Q25 34 20 33Z M20 30 Q13 27 12 31 Q15 34 20 32Z' fill='#6fb34a'/>`,
    wg_pinecone: `<path d='M20 4 Q33 12 32 24 Q30 36 20 37 Q10 36 8 24 Q7 12 20 4Z' ${O('#8a5a34', '#4a2e18')}/>${L('M20 5 Q14 9 12 14 Q16 17 20 13 Q24 17 28 14 Q26 9 20 5 M9 20 Q13 24 16 19 Q20 24 24 19 Q27 24 31 20 M9 27 Q13 31 16 26 Q20 31 24 26 Q27 31 31 27 M13 33 Q17 35 20 32 Q23 35 27 33', '#d9a56c', 1.5)}`,
    wg_reed: L('M12 38 Q13 22 10 8 M20 38 V6 M28 38 Q27 22 31 10', '#7a9a3c', 1.8) + `<path d='M10 38 Q4 26 3 18 Q12 26 14 38Z M26 38 Q34 28 37 20 Q32 34 30 38Z' ${O('#8fb84a', '#557a24', 1)}/><rect x='7.5' y='5' width='5' height='13' rx='2.5' transform='rotate(-6 10 11)' ${O('#8a5a34', '#4a2e18')}/><rect x='17.5' y='3' width='5' height='14' rx='2.5' ${O('#9a6a3e', '#4a2e18')}/><rect x='28' y='7' width='5' height='13' rx='2.5' transform='rotate(8 30 13)' ${O('#8a5a34', '#4a2e18')}/>`,
    wg_cloudberry: L('M20 16 Q20 8 24 4', '#5a7a34', 1.8) + `<path d='M20 15 Q8 14 5 7 Q14 4 20 11 Q28 6 36 11 Q32 17 20 15Z' ${O('#7cb342', '#4c7424', 1)}/>` + [[14, 19], [20, 18], [26, 19], [11, 24.5], [17, 24.5], [23, 24.5], [29, 24.5], [14, 30], [20, 30.5], [26, 30], [20, 35]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='3.9' ${O('#ffa63d', '#c56a12', .9)}/><circle cx='${x - 1.2}' cy='${y - 1.2}' r='1' fill='#ffe0ae'/>`).join(''),
    rc_scarf: `<path d='M7 9 Q20 18 33 9 L35 16 Q20 26 5 16Z' ${O('#e35d8f', '#94305a')}/><path d='M22 18 L31 16 L34 36 L24 37Z' ${O('#f07fa8', '#94305a')}/><path d='M18 19 L24 18 L20 33 L11 31Z' ${O('#e35d8f', '#94305a')}/>${dot([[12, 14, 1.4], [20, 17, 1.4], [28, 14, 1.4], [28, 23, 1.4], [27, 30, 1.4], [18, 25, 1.4]], '#ffe082')}`,
    rc_sweater: `<path d='M14 6 Q20 10 26 6 L35 12 L38 28 L31 30 L30 21 V36 H10 V21 L9 30 L2 28 L5 12Z' ${O('#f3dfc0', '#9a7650')}/>${L('M14 6 Q20 13 26 6 M10 33 H30 M3 26 l6 1.5 M37 26 l-6 1.5', '#9a7650', 1.3)}${L('M10.5 18 l3 3 l3 -3 l3.5 3 l3.5 -3 l3 3 l3 -3', '#c2554d', 1.7)}${L('M10.5 24 h19', '#5a8fb0', 1.7)}`,
    rc_mittens: [[2, 0], [20, 3]].map(([x, y]) => `<path d='M${x + 4} ${y + 28} V${y + 12} Q${x + 4} ${y + 4} ${x + 10} ${y + 4} Q${x + 15} ${y + 5} ${x + 15} ${y + 12} V${y + 28}Z M${x + 4} ${y + 21} Q${x - 1} ${y + 19} ${x} ${y + 14} Q${x + 3} ${y + 12} ${x + 4} ${y + 16}Z' ${O('#fbe3f0', '#a86f93')}/><rect x='${x + 3}' y='${y + 27}' width='13' height='6.5' rx='2.5' ${O('#fff', '#a86f93')}/><path d='M${x + 9.5} ${y + 19} q-4 -3 -2 -5 q1.5 -1 2 .5 q.5 -1.5 2 -.5 q2 2 -2 5Z' fill='#e57399'/>`).join(''),
    rc_blanket: `<path d='M4 12 Q20 6 36 12 V31 Q20 25 4 31Z' ${O('#8a6448', '#42291a')}/>${L('M4 17 Q20 11 36 17 M4 26 Q20 20 36 26', '#f0d9b0', 2)}${L('M6 21.5 l4 -3 l4 2 l4 -3 l4 2 l4 -2 l4 3 l4 -1', '#e08a4a', 1.5)}${L('M5 32 v4 M10 31 v4 M15 30 v4 M20 29 v4 M25 30 v4 M30 31 v4 M35 32 v4', '#8a6448', 1.6)}`,
    rc_hat: `<circle cx='20' cy='6.5' r='4.5' ${O('#fff', '#9fb0ba')}/><path d='M7 28 Q6 10 20 10 Q34 10 33 28Z' ${O('#5b9bd0', '#2d5f8a')}/>${L('M9 20 l3.7 -3 l3.7 3 l3.6 -3 l3.7 3 l3.7 -3 l3.6 3', '#fff', 1.7)}<rect x='5' y='26' width='30' height='9' rx='3.5' ${O('#eef6fb', '#7d9db5')}/>${L('M10 27 v7 M15 27 v7 M20 27 v7 M25 27 v7 M30 27 v7', '#c3d6e3', 1.2)}`,
    rc_pen: `<path d='M10 31 Q12 12 34 3 Q36 20 17 28Z' ${O('#2fa37c', '#115a4b')}/><ellipse cx='28' cy='11' rx='4' ry='5' transform='rotate(40 28 11)' fill='#8ccf4a'/><ellipse cx='28' cy='11' rx='2.2' ry='3' transform='rotate(40 28 11)' fill='#1c4fa3'/>${L('M5 37 L30 8', '#115a4b', 1.5)}<path d='M3.5 38.5 L6 32.5 L9.5 35.5Z' ${O('#e6b43c', '#8a6516', .9)}/><path d='M22 30 H35 V34 Q35 38 28.5 38 Q22 38 22 34Z' ${O('#4a5a8a', '#27304f')}/><rect x='24' y='27.5' width='9' height='3.5' rx='1' ${O('#6b7bb0', '#27304f', 1)}/>`,
    rc_crown: `<ellipse cx='20' cy='22' rx='15' ry='10' fill='none' stroke='#6fa03c' stroke-width='4'/>` + [[5, 21, '#ffd54f'], [10, 13, '#ff8fb1'], [20, 11, '#9fa8ff'], [30, 13, '#ffd54f'], [35, 21, '#ff8fb1'], [29, 30, '#9fa8ff'], [20, 32.5, '#ffd54f'], [11, 30, '#ff8fb1']].map(([x, y, f]) => [[0, -2.6], [2.5, -.8], [1.5, 2.1], [-1.5, 2.1], [-2.5, -.8]].map(d => `<circle cx='${x + d[0]}' cy='${y + d[1]}' r='2.2' ${O(f, '#a05a6d', .5)}/>`).join('') + `<circle cx='${x}' cy='${y}' r='1.6' fill='#fff3b0'/>`).join(''),
    rc_wreath: `<circle cx='20' cy='21' r='12.5' fill='none' stroke='#3f7d3a' stroke-width='7'/>${L('M7 17 l5 2 M9 28 l5 -3 M20 36 l1 -5 M31 28 l-5 -3 M33 17 l-5 2 M20 6 l0 5 M13 9 l3 4 M27 9 l-3 4', '#8cc06a', 1.5)}` + [[8, 21], [32, 21], [12, 31], [28, 31]].map(([x, y]) => `<ellipse cx='${x}' cy='${y}' rx='3.6' ry='4.4' ${O('#8a5a34', '#4a2e18', 1)}/>${L(`M${x - 2.6} ${y - 1} q2.6 2.5 5.2 0 M${x - 2.6} ${y + 1.6} q2.6 2.2 5.2 0`, '#d9a56c', .9)}`).join('') + `<path d='M20 9 L12 4 V13Z M20 9 L28 4 V13Z M20 9 L16 18 L20 15 L24 18Z' ${O('#d9433b', '#8f221d', 1)}/><circle cx='20' cy='9' r='2.2' ${O('#ef5b50', '#8f221d', .9)}/>`,
    rc_basket: L('M9 19 Q9 4 20 4 Q31 4 31 19', '#a57b3c', 2.6) + `<path d='M4 18 H36 L32 35 Q31 37 29 37 H11 Q9 37 8 35Z' ${O('#d9b262', '#87642a')}/>${L('M5 23 H35 M6.5 28 H33.5 M7.5 33 H32.5', '#a57b3c', 1.4)}${L('M11 18 L13 37 M17 18 L18 37 M23 18 L22 37 M29 18 L27 37', '#b88f45', 1.4)}<rect x='3' y='16' width='34' height='4' rx='2' ${O('#e8c67c', '#87642a')}/>`,
    rc_jam: `<path d='M9 13 H31 Q34 16 34 20 V32 Q34 37 29 37 H11 Q6 37 6 32 V20 Q6 16 9 13Z' ${O('#ffab45', '#b5651a')}/><path d='M8 6 Q20 2 32 6 L34 13 Q20 16 6 13Z' ${O('#fff', '#c06a6a')}/>${L('M12 5.5 l-1 8 M20 4.5 v10 M28 5.5 l1 8 M8 9.5 Q20 7 33 9.5', '#e58a8a', 1.1)}<rect x='11' y='19' width='18' height='12' rx='2.5' fill='#fff8e6'/>${dot([[18, 23, 2.2], [22, 23, 2.2], [16, 26, 2.2], [20, 26, 2.2], [24, 26, 2.2], [20, 28.5, 2]], '#f08a24')}`,
    rr_quailskewer: [[8, -8], [20, 0], [32, 8]].map(([x, dy]) => `<g transform='rotate(18 20 20)'>${L(`M${x} 2 V39`, '#b98a4e', 1.8)}${[9, 18, 27].map(y => `<ellipse cx='${x}' cy='${y}' rx='4.7' ry='4.3' ${O('#f5dba8', '#a8702e', 1.1)}/>${L(`M${x - 2.6} ${y - 1} q2.6 -2 5 0`, '#b8702a', 1.3)}`).join('')}</g>`).join(''),
    rr_pigeonsoup: bowl('#d9e4ef', '#f2dfa8') + `<ellipse cx='13' cy='17' rx='4.5' ry='3.3' ${O('#fff', '#b7a98a', 1)}/><ellipse cx='26' cy='18' rx='4.5' ry='3.3' ${O('#fff', '#b7a98a', 1)}/><path d='M16 15 Q20 10 24 15 Q20 17 16 15Z' ${O('#8d5a3b', '#5d3a24', 1)}/>${dot([[9, 20], [18, 21], [30, 15], [22, 22]], '#6fb34a')}${L('M14 8 q-2 -3 0 -5 M22 8 q-2 -3 0 -5', '#c5ced4', 1.4)}`,
    rr_turkeyomelet: plate + `<path d='M7 24 Q9 12 21 12 Q33 13 33 24 Q20 29 7 24Z' ${O('#ffd35c', '#c48a1c')}/><path d='M8 24 Q20 20 32.5 24 Q20 29 8 24Z' fill='#ffeaa3'/>${L('M12 20 Q20 15 28 19', '#f0a93a', 1.5)}<path d='M12 26 q1 5 3 1 q2 4 3.5 .5 q2 4 3.5 0 q2 2.5 3 -1.5Z' fill='#ffb52e'/><path d='M27 31 q4 -4 7 -1 q-2 4 -7 1Z' fill='#6fb34a'/>`,
    rr_ostrichegg: `<ellipse cx='17' cy='23' rx='15.5' ry='12.5' ${O('#4a4f57', '#262a30')}/><path d='M31 20 L39 14 L40 18 L33 25Z' ${O('#7a4f2c', '#432914')}/><path d='M6 23 Q5 15 12 16 Q15 11 20 15 Q28 14 28 22 Q30 29 22 30 Q17 34 12 30 Q5 30 6 23Z' ${O('#ffd95e', '#d39a1f')}/>${L('M10 21 q3 -3 6 0 M18 19 q3 -2 6 1 M12 27 q4 -2 7 0', '#f3b635', 1.4)}${dot([[14, 23, 2], [22, 25, 2], [19, 18.5, 1.7]], '#e8503a')}${dot([[10, 25], [17, 28], [24, 20], [16, 19]], '#5fa03c')}`,
    rr_buffalopizza: `<circle cx='20' cy='20' r='17.5' ${O('#e8b56a', '#a3692a')}/><circle cx='20' cy='20' r='14' fill='#e0533a'/>${[[14, 14, 4.2], [26, 15, 3.8], [20, 25, 4.4], [11, 23, 3], [28, 25, 3.2]].map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}' fill='#fffaf0'/>`).join('')}<path d='M19 17 q4 -4 6 1 q-3 3 -6 -1Z M13 28 q3 -4 6 0 q-3 3 -6 0Z M9 17 q2 -3 5 1 q-3 2 -5 -1Z' fill='#3f8f3a'/>${L('M20 6 V34 M8 13 L32 27 M32 13 L8 27', '#c8442c', .8)}`,
    rr_camelice: `<path d='M7 21 H33 Q32 32 23 33 L24 36 H29 V38 H11 V36 H16 L17 33 Q8 32 7 21Z' ${O('#bfe3f0', '#5f93a8')}/><circle cx='14' cy='16' r='6.5' ${O('#fff3d6', '#c9a56a')}/><circle cx='26' cy='16' r='6.5' ${O('#f3d3a0', '#b9854a')}/><circle cx='20' cy='10' r='6.5' ${O('#fff8e6', '#c9a56a')}/>${L('M15 9 Q19 14 22 9 Q25 13 26 10', '#d98a1c', 1.7)}<ellipse cx='20' cy='3.5' rx='3' ry='2' ${O('#7a4522', '#42230f', 1)}/><ellipse cx='30' cy='13' rx='2.6' ry='1.8' ${O('#7a4522', '#42230f', 1)}/>`,
    rr_donkeypudding: plate + `<path d='M11 26 L14 11 H26 L29 26 Q20 31 11 26Z' ${O('#fdeec4', '#c9a052')}/><path d='M13.5 13 Q20 9 26.5 13 L27 17 Q25 20 23.5 16 Q21 21 18.5 16 Q16 20 13 17Z' ${O('#b9651d', '#7a3d0c', 1)}/>${L('M9 29 Q20 34 31 29', '#c97a2b', 2)}${dot([[20, 8, 2.2]], '#e8433a')}`
  });
}
/* ---- 共用：動物的圖、點動物念英文 ---- */
const rnE = A => RNA(A[0]) || A[1]; // 有手畫圖就用圖，舊動物照舊用表情符號
const rnTeach = A => teach({ e: rnE(A), n: A[2], en: A[7], sor: A[0] });
const rnP = k => kcE(k, (find(PRODUCTS, k) || ['', ''])[1]); // 產品的圖
function rnSayP(k) { const p = find(PRODUCTS, k); if (p) teach({ e: p[1], ico: KC.ico[k], n: p[2], en: EN[k], sor: k }); }
/* ---- 手作坊：用毛、蠶絲、羽毛和野生動物帶回來的東西做手工 ---- */
const rnCan = (w, c) => Math.min(...Object.entries(c[4]).map(([k, n]) => Math.floor((w.pantry[k] || 0) / n)));
function rnCraftHtml(w, list) {
  return `<div class="card" style="margin-top:14px"><strong>✂️ Craft workshop <span class="zb">手作坊：做成手工再賣，比直接賣材料多賺一半</span></strong><div class="rncraft">${list.map(c => {
    const n = rnCan(w, c), have = w.pantry[c[0]] || 0;
    return `<div class="rnc${n ? ' ok' : ''}"><button type="button" class="hear" data-rnsay="${c[0]}" aria-label="Listen: ${c[3]}">${rnP(c[0])}<b>${c[3]} 🔊</b><span class="zh">${c[2]}</span></button><small>${Object.entries(c[4]).map(([k, m]) => `<span class="${(w.pantry[k] || 0) >= m ? '' : 'miss'}">${rnP(k)} ${w.pantry[k] || 0}/${m} <span class="zh">${prodName(k)}</span></span>`).join(' ')}</small><small>💰 ${SELLP[c[0]]}${have ? ` ・ You have ${have} <span class="zh">有 ${have} 個</span>` : ''}</small><div class="rnb"><button type="button" class="btn small" data-rnmk="${c[0]}" ${n ? '' : 'disabled'}>Make 1 <span class="zh">做 1 個</span></button>${n > 1 ? `<button type="button" class="btn small ghost" data-rnmk="${c[0]}" data-all="1">All ×${n} <span class="zh">全部做</span></button>` : ''}</div></div>`;
  }).join('')}</div></div>`;
}
// 牧場做好的東西（不能吃的在廚房看不到，所以放在這裡）
function rnGoods(w) {
  const L = [...new Set(ANIMALS.filter(A => A[4] === 'farm').map(A => A[5]).concat(RN_CRAFT.map(c => c[0])))].filter(k => w.pantry[k] > 0);
  return L.length ? `<div class="card" style="margin-top:14px"><strong>📦 Made on my ranch <span class="zb">牧場做好的東西：能吃的去廚房煮，也可以拿去市集賣</span></strong><div class="basket" style="margin-top:8px">${L.map(k => `<button type="button" class="rnchip" data-rnsay="${k}">${rnP(k)} ${EN[k]} ×${w.pantry[k]} <span class="zh">${prodName(k)}</span></button>`).join('')}</div><p style="margin:10px 0 0"><button type="button" class="btn small" data-rnmkt="1">🧺 Sell at the market <span class="zh">拿去農夫市集賣</span></button></p></div>` : '';
}
const rnIsWild = c => Object.keys(c[4]).some(k => k.startsWith('wg_'));
function rnCraftClick(e) {
  if (e.target.closest('[data-rnmkt]')) { S.tap(); show('house'); mktTab = 'sell'; return openMarket(); }
  const s = e.target.closest('[data-rnsay]'); if (s) { S.tap(); return rnSayP(s.dataset.rnsay); }
  const b = e.target.closest('[data-rnmk]'); if (!b || b.disabled) return;
  const c = RN_CRAFT.find(x => x[0] === b.dataset.rnmk), w = world(), can = rnCan(w, c), n = b.dataset.all ? can : Math.min(1, can);
  if (n < 1) { S.no(); return toast('You need more materials.|材料還不夠喔'); }
  for (const [k, m] of Object.entries(c[4])) w.pantry[k] -= m * n;
  w.pantry[c[0]] = (w.pantry[c[0]] || 0) + n; saveWorld(w); S.win(); confetti([c[1], '✨']);
  toast(`You made ${n} ${c[3].toLowerCase()}! Sell it at the farmers market.|做好 ${n} 個${c[2]}了！可以拿去農夫市集賣`); rnSayP(c[0]); renderFarmTab();
}
/* ---- 農夫市集：新產品換成手畫的圖 ---- */
{ const o = openMarket; openMarket = function () { const r = o.apply(this, arguments); document.querySelectorAll('#placeView .good .pic[data-say]').forEach(b => { const k = b.dataset.say; if (/^(rp|wg|rc|rr)_/.test(k) && KC.ico[k]) b.innerHTML = kcE(k, ''); }); return r; }; }
