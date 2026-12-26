/* 【farm/animals.js】牧場：加工、選食材、動物商店 */
// 牧場加工：用蛋、牛奶換肉（比直接買肉賺不到錢，只是多一種拿到食材的方法）
const PROC = [['egg', 3, 'chicken', '🥚', '🍗'], ['milk', 3, 'meat', '🥛', '🥩']];
function renderProc() { const w = world(); setHTML('procBox', `<div class="card" style="margin-top:14px"><strong>🏭 Make meat <span class="zb">加工：把蛋和牛奶換成肉（動物不會不見）</span></strong><div class="row" style="gap:8px;margin-top:6px;flex-wrap:wrap">${PROC.map(([a, n, b, ea, eb]) => `<button class="btn small ghost" data-proc="${a}" ${(w.pantry[a] || 0) >= n ? '' : 'disabled'}>${ea} ${n} ${prodEn(a)} → ${eb} 1 ${prodEn(b)} <span class="zh">${n} ${prodName(a)}換 1 ${prodName(b)}</span></button>`).join('')}</div></div>${rnGoods(w)}${rnCraftHtml(w, RN_CRAFT.filter(c => !rnIsWild(c)))}`); }
$('procBox').addEventListener('click', rnCraftClick);
$('procBox').addEventListener('click', e => { const b = e.target.closest('[data-proc]'); if (!b) return; const r = PROC.find(x => x[0] === b.dataset.proc), w = world(); if ((w.pantry[r[0]] || 0) < r[1]) return S.no(); S.tap(); w.pantry[r[0]] -= r[1]; w.pantry[r[2]] = (w.pantry[r[2]] || 0) + 1; saveWorld(w); S.ok(); toast(`You got 1 ${prodEn(r[2]).toLowerCase()}!|得到 1 份${prodName(r[2])}`); renderProc(); });
setInterval(ranchTick, 1000); setTimeout(ranchTick, 300);
$('foods').addEventListener('click', e => { const b = e.target.closest('[data-fp]'); if (!b) return; e.stopPropagation(); S.tap(); const v = b.dataset.fp;
  if (v === 'go') return ranchStart(feedFor, feedPick.k, feedPick.n);
  if (v === 'back') { const w = world(), A = find(ANIMALS, w.animals[feedFor].k); feedPick = null; $('foods').innerHTML = foodsFor(A, w).map(f => `<button data-food="${esc(f.k)}"><b>${f.e}</b>${esc(enName(f))} ×${f.left}<small class="zb">${f.n}</small></button>`).join(''); return; }
  fpSet(v[0] === '=' ? +v.slice(1) : feedPick.n + +v); }, true);
$('foods').addEventListener('input', e => { if (e.target.id === 'fpR' || e.target.id === 'fpN') fpSet(e.target.value === '' ? feedPick.n : e.target.value); });
$('foods').onclick = e => {
  const b = e.target.closest('[data-food]'); if (!b || feedFor == null) return; const w = world(), a = w.animals[feedFor]; if (!a) return;
  const k = b.dataset.food, t = k[0], id = k.slice(2), store = t === 'c' ? w.basket : t === 'g' ? w.pantry : t === 's' ? w.things : w.dishes;
  if (!(store[id] > 0)) return; const A = find(ANIMALS, a.k);
  if (A[4] === 'farm') return ranchPick(k, store[id]); // 牧場動物：先選要餵幾個（1～50）
  store[id]--;
  if (A[4] === 'farm') a.fedAt = Date.now(); else a.joy = Date.now();
  saveWorld(w); S.ok(); const i = feedFor; feedFor = null; $('feedBox').hidden = true; renderRanch(); hearts(i, A[4] === 'farm' ? '😋' : '💕');
  toast(A[4] === 'farm' ? `The ${A[7].toLowerCase()} is full! Soon it will ${prodVerbEn(A)}.|${A[2]}吃飽了！等一下就會${prodVerb(A)}` : `The ${A[7].toLowerCase()} is so happy!|${A[2]}好開心！`);
};
$('shop').onclick = e => {
  const h = e.target.closest('[data-heara]'); if (h) { S.tap(); const A = find(ANIMALS, h.dataset.heara); return rnTeach(A); } // 點動物：念英文
  const b = e.target.closest('[data-buya]'); if (b) buyAnimal(b.dataset.buya);
};
async function buyAnimal(k) {
  const A = find(ANIMALS, k), w = world();
  if (w.animals.length >= MAX_ANIMALS) return toast(`The ranch holds up to ${MAX_ANIMALS} animals.|牧場最多 ${MAX_ANIMALS} 隻動物`);
  if (coins() < A[3]) { S.no(); return toast(`You need ${A[3] - coins()} more coins. Play learning games to earn coins!|還需要 ${A[3] - coins()} 金幣，去學習遊戲賺金幣吧`); }
  if (await dialog(`<div class="big">${rnE(A)}</div><p>Buy a ${A[7].toLowerCase()} for ${A[3]} coins?<span class="zb">要用 ${A[3]} 金幣買一隻${A[2]}嗎？</span></p>`, [['Buy it <span class="zh">買下來</span>', 'blue'], ['Not now <span class="zh">先不要</span>', 'ghost']]) !== 0) return;
  const id = uid('an'); addLed('animal', { coin: -A[3] }, id); const w2 = world(); w2.animals.push({ id, k: A[0], fedAt: null, joy: 0 }); saveWorld(w2);
  S.win(); confetti([A[1], '✨']); if (!$('f-ranch').hidden) renderRanch(); rnTeach(A);
}
