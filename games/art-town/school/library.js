/* 【school/library.js】學校圖書館 */
function schoolLibraryHtml() {
  const groups = [
 ['🛋️ Furniture 家具', FURN.map(f => [f[0], f[1], f[2], EN[f[0]]])],
 ['👑 Treasures 寶藏', TREASURES.map(t => [t[0], t[1], t[2], EN[t[0]]])],
 ['🥕 Fruits & veggies 蔬果', CROPS.map(c => [HARV[c[0]] || c[0], c[1], c[2], EN[c[0]]])],
 ['🐔 Animals 動物', ANIMALS.map(a => [a[0], a[1], a[2], a[7]])],
 ['🥚 Ingredients 食材', PRODUCTS.map(p => [p[0], seaIco(p[0]) ? kcE(p[0], p[1]) : p[1], p[2], EN[p[0]]])],
 ['🍳 Dishes 料理', RECIPES.map(r => [r[0], r[1], r[2], r[3]])],
 ['🛍️ Shop items 商店的東西', THINGS.map(t => [t[0], t[1], t[2], t[3]])],
 ['🎮 Play at home 在房子裡玩', Object.entries(PLAY).map(([k, p]) => ['do_' + k, p[0], p[1], p[2]]).concat([['do_lampoff', '🌙', '關掉檯燈', 'Turn off the lamp']])],
 ['🐹 Pet room 寵物房', HAMS.map(t => [t[0], t[1], t[2], t[3]]).concat(Object.entries(ACTS).map(([k, a]) => [k, a[0], a[1], a[2]]))],
 ['🏥 Hospital 醫院', DEPTS.map(d => [d[0], d[1], d[2], d[3]]).concat(HWORDS)],
 ['🫀 Body 身體', ORGANS.map(o => [o[0], ORG_ICON(o[0]), o[1], o[2]]).concat(BODYP.map(p => [p[0], p[1], p[2], p[3]]))],
 ['💼 Business 做生意', BIZ_WORDS.concat(Object.entries(WEATHER).map(([k, v]) => ['w_' + k, v[0], v[1], v[2]])).concat(BIZ_TYPES.map(t => ['bz_' + t, BIZ[t][0], BIZ[t][1], BIZ[t][2]])).concat(BIZ_TITLES.map(t => ['bt_' + t[3].replace(/ /g, '').toLowerCase(), t[1], t[2], t[3]]))],
 [
  '🏙️ Town 小鎮',
  [['school', '🏫', '學校', 'School'], ['park', '🌳', '公園', 'Park'], ['petroom', '🐹', '寵物房', 'Pet room'], ['market', '🧺', '農夫市集', 'Farmers market'], ['hospital', '🏥', '醫院', 'Hospital'], ['myshop', '💼', '我的店', 'My shop'], ['sell', '💰', '賣', 'Sell'], ['buy', '🛒', '買', 'Buy']].concat([['dept', '🏬', '百貨公司', 'Department store'], ['funpark', '🎢', '兒童遊樂園', 'Amusement park'], ['astro', '🔭', '天文館', 'Planetarium']]).concat(SHOPS.filter(s => !s[6]).map(s => ['shop_' + s[0], s[1], s[2], s[3]])).concat(PARK)
 ],
 [
  '🏬 Department store 百貨公司',
  DEPT.map(f => ['fl_' + f[0], '🛗', f[1] + ' ' + f[3], f[1] + ', ' + f[2]]).concat(DEPT.flatMap(f => f[5].map(x => ['ds_' + x[0], x[1], x[3], x[2]]))).concat(DSEE).concat(DEPT.flatMap(f => f[5].filter(x => x[4] === 'food').flatMap(x => x[5])).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i))
 ],
 ['🎢 Amusement park 遊樂園', RIDES.map(r => ['ride_' + r[0], r[1], r[2], r[3]]).concat(FUNSEE).concat(CAROUSEL).concat(SKY)],
 ['🔭 Planetarium 天文館', PLANETS.map(p => ['sp_' + p[0], pEmo(p[0]), p[1], p[2]]).concat([['sp_moon', '🌙', '月亮', 'Moon']]).concat(MOONS).concat(CONS.map(c => [c[0], '✨', c[1], c[2]])).concat(SPACEW)],
 ['🏭 Tech park 科技園區', TC.map(c => ['tc_' + c[0], c[1], c[3], c[2]]).concat(TC.flatMap(c => c[9].map((j, i) => ['tcj_' + c[0] + '_' + i, j[0], j[2], j[1]]))).filter((x, i, a) => a.findIndex(y => y[3] === x[3]) === i).concat(TC_ALL.map((j, i) => ['tcg_' + i, j[0], j[2], j[1]]))],
 [
  '🌏 World Hall 國際館',
  INTL.flatMap(c => [['in_' + c.id, '🌏', c.zh, c.en], ['in_' + c.id + '_cap', '🏛️', c.cap[1], c.cap[0]]].concat(['cities', 'places', 'food', 'fest', 'wear', 'animal'].flatMap(k => (c[k] || []).map((x, n) => ['iw_' + c.id + '_' + k.slice(0, 2) + n, x[0], x[2], x[1]]))).filter((w, i, a) => a.findIndex(y => y[3] === w[3]) === i))
 ],
 ['🇹🇼 Taiwan 台灣各縣市', INTL_TW.flatMap((r, i) => [['tw' + i, '🇹🇼', r.zh, r.en]].concat(r.places.concat(r.food, [r.fest]).map((x, j) => ['tw' + i + '_w' + j, x[0], x[2], x[1]])))],
 ['🎄 Christmas 聖誕節', shopOf('xmas')[5].map(i => [i[0], i[1], i[2], i[3]])],
 ['🚶 Walking words 走路的英文', Object.values(TM_SAY).slice(0, 6).map(x => [x[2], x[0].includes('left') ? '⬅️' : x[0].includes('right') ? '➡️' : x[0].includes('around') ? '🔄' : x[0].includes('straight') ? '⬆️' : '🚧', x[1], x[0]])]
];
  return `<div class="row scra"><button class="btn small" id="scReadAll">🔊 Read all words<small class="zb">一鍵念全部單字</small></button></div><p class="lead">Word library! Tap a word to hear it in American English.<span class="zb">單字圖書館：點一個字，聽美式英文發音。</span></p>` + groups.map(([n, list]) => `<h3>${n}</h3><div class="words scw">${list.map(x => `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${esc(x[1])}"><b>${x[1]}</b>${esc(x[3])}<small>${x[2]}</small></button>`).join('')}</div>`).join('');
}
