/* 【farm/feed-all.js】牧場：一鍵全部餵飽 */
// 每隻會生產的動物一次吃到 50 個蔬菜（跟單獨餵的上限一樣）；寵物吃 1 份點心就飽了
// 蔬菜先用最便宜的；不夠的時候平均分，每隻都吃得到差不多多
const FA_FULL = 50, FA_LOW = 25; // 肚子裡剩不到 25 個，就算還吃得下
const faPrice = f => { const id = f.k.slice(2); return f.k[0] === 'd' ? dishPrice(find(RECIPES, id)) : SELLP[id] || ((THINGS.find(x => x[0] === id) || [])[4] || 20) / 2; };
function faPlan(w) {
  const now = Date.now(), v = { basket: { ...w.basket }, pantry: { ...w.pantry }, dishes: { ...w.dishes }, things: { ...w.things } }, box = { c: v.basket, g: v.pantry, d: v.dishes, s: v.things };
  const mk = [], pet = []; let full = 0;
  w.animals.forEach((a, i) => {
    const A = find(ANIMALS, a.k); if (!A) return;
    if (A[4] !== 'farm') { if (a.joy && now - a.joy < JOY_MS) return full++; pet.push({ i, A, eat: null }); return; }
    const on = a.q && a.q.left > 0 ? Math.ceil(a.q.left / ranchPer(A)) : 0;
    if (on >= FA_LOW) full++; else mk.push({ i, A, need: FA_FULL - on, n: 0, eat: {} });
  });
  for (const p of pet) { const L = foodsFor(p.A, v).sort((a, b) => faPrice(a) - faPrice(b)); if (L.length) { p.eat = L[0].k; box[L[0].k[0]][L[0].k.slice(2)]--; } }
  const veg = CROPS.filter(c => v.basket[c[0]] > 0).map(c => ({ k: c[0], n: v.basket[c[0]], p: SELLP[c[0]] || 10 })).sort((a, b) => a.p - b.p);
  const need = mk.reduce((t, m) => t + m.need, 0), have = veg.reduce((t, x) => t + x.n, 0);
  let left = Math.min(need, have); mk.slice().sort((a, b) => a.need - b.need).forEach((m, j, L) => { m.n = Math.min(m.need, Math.floor(left / (L.length - j))); left -= m.n; });
  let q = 0; for (const m of mk) { let n = m.n; while (n > 0) { const t = Math.min(n, veg[q].n); if (t) { m.eat[veg[q].k] = (m.eat[veg[q].k] || 0) + t; veg[q].n -= t; n -= t; } if (!veg[q].n) q++; } }
  return { mk, pet, full, need, have, use: mk.reduce((t, m) => t + m.n, 0), petOk: pet.filter(p => p.eat).length };
}
function renderFeedAll(w) {
  const el = $('feedAll'); el.hidden = !w.animals.length; if (el.hidden) return;
  const P = faPlan(w), hungry = P.mk.length + P.pet.length, some = P.use + P.petOk > 0; let t, zh;
  if (!hungry) { t = 'Everyone is full!'; zh = '大家都吃飽了！等牠們做好東西再來餵'; }
  else if (!some) { t = P.mk.length ? 'No vegetables left. Grow some first!' : 'No snacks for your pets yet.'; zh = P.mk.length ? '菜籃裡沒有蔬菜了，先去田地種一些吧' : `牧場動物都吃飽了，還有 ${P.pet.length} 隻寵物沒有點心（貓狗吃蛋、肉和料理，其他的吃蔬菜）`; }
  else {
    const a = [], b = [];
    if (P.mk.length) {
      if (P.have >= P.need) { a.push(`${P.mk.length} farm animals will eat ${P.use} vegetables, up to ${FA_FULL} each. You have ${P.have}.`); b.push(`${P.mk.length} 隻牧場動物，每隻吃到 ${FA_FULL} 個就飽，會用 ${P.use} 個蔬菜（你有 ${P.have} 個）`); }
      else if (P.use) { a.push(`You have only ${P.have} vegetables, so ${P.mk.length} farm animals will share them.`); b.push(`吃飽要 ${P.need} 個蔬菜，你有 ${P.have} 個，會平均分給 ${P.mk.length} 隻，每隻大約 ${Math.max(1, Math.round(P.use / P.mk.length))} 個`); }
      else { b.push('沒有蔬菜給牧場動物吃'); a.push('No vegetables for the farm animals.'); }
    }
    const no = P.pet.length - P.petOk; if (P.petOk) { a.push(`${P.petOk} pet${P.petOk > 1 ? 's' : ''} will get 1 snack each.`); b.push(`${P.petOk} 隻寵物各吃 1 份點心`); }
    if (no) { a.push(`No snack yet for ${no} pet${no > 1 ? 's' : ''}.`); b.push(`有 ${no} 隻寵物還沒有牠們的點心`); }
    t = a.join(' '); zh = b.join('；');
  }
  setHTML('feedAll', `<strong>🥕 Feed everyone <span class="zb">一鍵全部餵飽</span></strong><p style="margin:4px 0 8px;font-weight:700">${t}<span class="zb">${zh}</span></p>${hungry && !some && P.mk.length ? '<button type="button" class="btn ghost" data-fa="field">🌱 Go to the fields <span class="zh">去田地種菜</span></button>' : `<button type="button" class="btn green fabig" data-fa="go" ${some ? '' : 'disabled'}>🥕 Feed all my animals <span class="zh">全部餵飽</span></button>`}`);
}
$('feedAll').addEventListener('click', e => {
  const b = e.target.closest('[data-fa]'); if (!b || b.disabled) return;
  if (b.dataset.fa === 'field') { S.tap(); farmTab = 'field'; return renderFarmTab(); }
  const w = world(), P = faPlan(w), box = { c: w.basket, g: w.pantry, d: w.dishes, s: w.things }; if (!(P.use + P.petOk)) { S.no(); return toast('Not enough food.|食物不夠了'); }
  const done = [];
  for (const m of P.mk) {
    if (!m.n) continue; const a = w.animals[m.i], add = m.n * ranchPer(m.A); for (const k in m.eat) w.basket[k] -= m.eat[k];
    if (a.q && a.q.left > 0) { a.q.left += add; a.q.total += add; } else a.q = { left: add, total: add, at: Date.now() };
    done.push(m.i);
  }
  for (const p of P.pet) if (p.eat) { box[p.eat[0]][p.eat.slice(2)]--; w.animals[p.i].joy = Date.now(); done.push(p.i); }
  saveWorld(w); feedFor = null; feedPick = null; $('feedBox').hidden = true; S.win(); renderRanch(); done.slice(0, 20).forEach(i => hearts(i, '😋'));
  const fed = P.use >= P.need, all = fed && P.petOk === P.pet.length;
  toast(all ? `Everyone is full! ${P.use + P.petOk} foods eaten.|大家都吃飽了！一共吃了 ${P.use + P.petOk} 個食物` : fed ? `They ate ${P.use + P.petOk} foods! ${P.pet.length - P.petOk} of your pets still need a snack.|吃了 ${P.use + P.petOk} 個食物！還有 ${P.pet.length - P.petOk} 隻寵物沒有點心` : `They shared ${P.use + P.petOk} foods. Grow more vegetables!|食物不夠，先平均分了 ${P.use + P.petOk} 個，再多種一點菜吧`);
  if (all || !fed) speak(all ? 'Everyone is full!' : 'They shared the food.', all ? 'fa_full' : 'fa_share');
});
