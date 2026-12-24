/* 【core/town-check.js】上線前自動檢查：每樣能買的東西都有地方出現 */
window.townCheck = () => { // 給上線前的自動檢查：每樣能買的東西，買了都要找得到
  const bad = [], warn = [], kinds = {}, seen = {}, has = (L, k) => L.some(x => x[0] === k); let n = 0;
  const place = (it, where, dept) => {
    const k = it[0], kind = it[5], tag = `${where}「${it[2]}」(${k})`; n++; kinds[kind] = (kinds[kind] || 0) + 1;
    if (!it[1] || !it[2] || !it[3]) bad.push(tag + '：少了圖示或名字');
    if (!(it[4] > 0)) bad.push(tag + '：價錢不對');
    if (seen[k] && seen[k] !== kind) warn.push(`${tag}：別家也賣，但放的地方不一樣（${seen[k]} 和 ${kind}）`); seen[k] = seen[k] || kind;
    if (dept && !['s', 'sf', 'h', 'hf'].includes(kind)) bad.push(tag + '：百貨公司買的會放進「買的」，但這一樣應該放別的地方');
    if (kind === 'c') { if (!has(CROPS, k)) bad.push(tag + '：買了要進菜籃，但菜籃沒有這一樣'); }
    else if (kind === 'g') { if (!has(PRODUCTS, k)) bad.push(tag + '：買了要進廚房，但廚房沒有這一樣'); }
    else if (kind === 's' || kind === 'sf') { if (!has(THINGS, k)) bad.push(tag + '：買了不在房子的「買的」裡'); }
    else if (kind === 'h') { if (!has(HAMGEAR, k)) bad.push(tag + '：寵物房的用品清單沒有這一樣（要放在寵物店）'); else if (k !== 'bedding' && !PR_MODELS[k]) bad.push(tag + '：寵物房沒有立體圖，買了看不到'); else if (k !== 'bedding' && !GEAR_ACT[k]) warn.push(tag + '：寵物房沒有玩法'); }
    else if (kind === 'hf') { if (!has(HAMS, k)) bad.push(tag + '：不在寵物吃的東西清單（要放在寵物店）'); }
    else if (kind === 'a') { if (!has(ANIMALS, k)) bad.push(tag + '：牧場沒有這種動物'); }
    else bad.push(tag + '：不知道買了要放哪裡（種類 ' + kind + '）');
  };
  for (const s of SHOPS) for (const it of s[5]) place(it, `商店${s[2]}`, s[0].startsWith('d_'));
  for (const F of DEPT) for (const s of F[5]) {
    if (s[4] === 'food') { for (const it of s[5]) if (!it[1] || !it[2] || !it[3] || !(it[4] > 0)) bad.push(`百貨${s[3]}「${it[2]}」：少了圖示、名字或價錢`); continue; }
    if (s[4] !== 'ref') continue;
    const L = dItems(s); if (!Array.isArray(s[5]) && !shopOf(s[5])) { bad.push(`百貨${s[3]}：連到的商店 ${s[5]} 不存在`); continue; } if (Array.isArray(s[5])) s[5].forEach(k => { if (!L.some(it => it && it[0] === k)) bad.push(`百貨${s[3]}的 ${k}：找不到這個商品`); });
    for (const it of L) if (it) place(it, `百貨${s[3]}`, true);
  }
  for (const [k, a] of Object.entries(ACTS)) { if (!has(HAMGEAR, a[3])) bad.push(`寵物房動作 ${k}：要用的 ${a[3]} 沒有賣`); if (!SPOT[a[3]]) bad.push(`寵物房動作 ${k}：沒有寵物站的位置`); }
  // 真的畫一次寵物房：每樣用品都放進去，看看有沒有畫出來
  const keepRoom = prRoom, keepPets = prPets, keepSel = prSel;
  try {
    prRoom = 'ham'; const w = { things: {}, petroom: [], prRooms: {}, animals: [], basket: {}, pantry: {} };
    for (const g of HAMGEAR) { w.things[g[0]] = 1; prAddGear(w, g[0]); }
    let svg = ''; for (const t of PR_TYPES) { prRoom = t; svg += drawTank(w); } const lost = HAMGEAR.filter(g => g[0] !== 'bedding' && !svg.includes(`data-k="${g[0]}"`)).map(g => `${g[2]}(${g[0]})`);
    if (lost.length) bad.push('寵物房真的畫出來後看不到：' + lost.join('、'));
  } catch (e) { bad.push('寵物房畫不出來：' + e.message); }
  prRoom = keepRoom; prPets = keepPets; prSel = keepSel;
  if (window.kcTest) { const kc = kcTest(); const nf = kc.noShop.filter(k => !find(SEA, k)); if (nf.length) bad.push('料理食材在小鎮買不到（也不是釣魚池釣得到的）：' + nf.join('、')); if (kc.noMk.length) warn.push('料理食材沒有「怎麼來的」：' + kc.noMk.join('、')); }
  return {
 ok: !bad.length,
 items: n,
 kinds,
 problems: bad,
 warnings: warn,
 shops: SHOPS.filter(s => !s[6]).map(s => s[0]),
 items_: Object.fromEntries(SHOPS.map(s => [s[0], Object.fromEntries(s[5].map(it => [it[0], { kind: it[5], zh: it[2] }]))])),
 sayKeys: [...new Set(SHOPS.flatMap(s => s[5].map(it => it[0])).concat(Object.keys(ACTS)))]
};
};
