/* 【farm/pond.js】釣魚池 */
/* --- 釣魚池 --- */
const SEA_W = [60, 30, 10]; // 常見、少見、稀有的機率（%）
function pondRoll() { let r = Math.random() * 100, t = 0; while (t < 2 && r >= SEA_W[t]) { r -= SEA_W[t]; t++; } const L = SEA.filter(x => x[5] === t); return L[Math.floor(Math.random() * L.length)]; }
let pondSel = null, pondN = 1;
function renderPond() {
  const w = world(), P = w.pond;
  if (!P || !P.built) {
    setHTML('pondStatus', `<div class="card" style="text-align:center"><div style="font-size:54px">🎣</div><strong>Build a fishing pond <span class="zh">蓋釣魚池</span></strong><p class="zb">要 ${POND_COST} 金幣。蓋好之後用蔬菜釣海鮮，不會壞掉。</p><button class="btn green" data-pbuild="1" ${coins() >= POND_COST ? '' : 'disabled'}>💰 ${POND_COST} Build <span class="zh">蓋池子</span></button></div>`);
    setHTML('pondPick', ''); setHTML('pondDex', ''); return;
  }
  const q = P.q && P.q.left > 0 ? P.q : null;
  setHTML('pondStatus', q ? `<div class="card"><strong>🎣 Fishing… ${q.left} to go <span class="zb">釣魚中，還有 ${q.left} 個</span></strong><div class="meter"><i style="width:${(1 - q.left / q.total) * 100}%"></i></div><p class="zb">可以離開，會在背景繼續釣。</p></div>` : '');
  const veg = CROPS.filter(c => (w.basket[c[0]] || 0) >= POND_FOOD);
  if (pondDirty || !$('pondPick').innerHTML) {
    pondDirty = false;
    if (!veg.length) { pondSel = null; setHTML('pondPick', `<div class="card" style="font-weight:700">No vegetables yet. Grow some, you need ${POND_FOOD} for each catch.<span class="zb">還沒有蔬菜。去田地種菜，每釣 1 個要 ${POND_FOOD} 個蔬菜。</span></div>`); }
    else {
      if (!pondSel || !veg.some(c => c[0] === pondSel)) pondSel = veg[0][0];
      const have = w.basket[pondSel], max = Math.min(50, Math.floor(have / POND_FOOD)); pondN = Math.min(Math.max(1, pondN), max);
      $('pondPick').innerHTML = `<div class="card"><strong>🥕 Pick a food <span class="zb">選一種蔬菜當餌</span></strong><div class="foods" style="margin:6px 0">${veg.map(c => `<button data-pv="${c[0]}" aria-pressed="${c[0] === pondSel}" style="${c[0] === pondSel ? 'outline:3px solid #4caf50' : ''}"><b>${c[1]}</b>${c[2]} ×${w.basket[c[0]]}</button>`).join('')}</div>
        <div style="font-weight:800">How many catches? <span class="zb">要釣幾個？（每個用 ${POND_FOOD} 個蔬菜，最多 50）</span></div>
        <div style="display:flex;align-items:center;gap:8px;margin:8px 0"><button type="button" class="btn small ghost" data-pn="-1">−</button><input type="range" id="pnR" min="1" max="${max}" value="${pondN}" style="flex:1"><button type="button" class="btn small ghost" data-pn="1">+</button><input type="number" id="pnN" min="1" max="${max}" step="1" inputmode="numeric" value="${pondN}" style="width:76px;font:inherit;font-weight:800;padding:6px;border:2px solid #cfd8dc;border-radius:10px"></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${[1, 10, 25, 50].filter(n => n <= max).map(n => `<button type="button" class="btn small ghost" data-pn="=${n}">${n}</button>`).join('')}<button type="button" class="btn small ghost" data-pn="=${max}">Max ${max}</button></div>
        <p class="zb" id="pnInfo" style="margin:8px 0"></p><button class="btn green" data-pn="go">🎣 Fish <span id="pnGo"></span> <span class="zh">開始釣</span></button></div>`;
      pnSync();
    }
  }
  const seen = P.seen || {};
  setHTML('pondDex', `<div class="card" style="margin-top:12px"><strong>📖 Seafood book <span class="zb">海鮮圖鑑（釣過 ${SEA.filter(x => seen[x[0]]).length} / ${SEA.length} 種）</span></strong>${seaTabs(c => c[4].filter(x => seen[x[0]]).length + ' / ' + c[4].length)}<div class="goods seagoods${seaCat === 'fish' ? ' seafish' : ''}" style="margin-top:8px">${seaList().map(x => `<div class="good" style="${seen[x[0]] ? '' : 'opacity:.45'}"><button class="pic" data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${x[2]}" data-e="${x[1]}" aria-label="Listen">${kcE(x[0], x[1])}</button><strong>${seen[x[0]] ? esc(x[3]) : '???'}</strong><span class="en">${seen[x[0]] ? x[2] : '還沒釣到'}</span><span class="have">${SEA_TIER[x[5]]} ・ 💰${x[4]}</span><span class="have">You have ${w.pantry[x[0]] || 0}</span></div>`).join('')}</div></div>`);
}
function pnSync() { if (!$('pnR')) return; $('pnR').value = pondN; if (+$('pnN').value !== pondN) $('pnN').value = pondN; $('pnGo').textContent = '×' + pondN; $('pnInfo').textContent = `${pondN} 個海鮮要用 ${pondN * POND_FOOD} 個蔬菜，每個等 1 秒，大約 ${pondN} 秒（可以離開，在背景釣）`; }
function pnSet(n) { n = Math.round(+n); if (!(n >= 1)) n = 1; pondN = Math.min(+$('pnR').max, n); pnSync(); }
$('f-pond').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const w = world();
  if (b.dataset.pbuild) { if (coins() < POND_COST) { S.no(); return toast(`You need ${POND_COST} coins.|需要 ${POND_COST} 金幣`); } addLed('shop', { coin: -POND_COST }, 'pond'); const w2 = world(); w2.pond = { built: true, seen: {} }; saveWorld(w2); S.win(); confetti(['🎣', '🐟', '✨']); toast('Your pond is ready!|釣魚池蓋好了！'); pondDirty = true; return renderPond(); }
  if (b.dataset.seacat) { seaPick(b); return renderPond(); }
  if (b.dataset.pv) { S.tap(); pondSel = b.dataset.pv; pondDirty = true; return renderPond(); }
  if (b.dataset.say) { // 海鮮圖鑑：釣過的點圖會念英文，還沒釣到的先保密
    if (!((w.pond || {}).seen || {})[b.dataset.say]) { S.no(); return toast('Catch it first!|先釣到牠，才知道牠叫什麼喔'); }
    S.tap(); return teach({ e: b.dataset.e, ico: seaIco(b.dataset.say), n: b.dataset.zh, en: b.dataset.en, sor: b.dataset.say });
  }
  const v = b.dataset.pn; if (v == null) return; S.tap();
  if (v !== 'go') return pnSet(v[0] === '=' ? +v.slice(1) : pondN + +v);
  const P = w.pond, have = w.basket[pondSel] || 0, n = Math.min(pondN, 50, Math.floor(have / POND_FOOD));
  if (!P || !n || n < 1) { S.no(); return toast('Not enough vegetables.|蔬菜不夠了'); }
  w.basket[pondSel] = have - n * POND_FOOD;
  if (P.q && P.q.left > 0) { P.q.left += n; P.q.total += n; } else P.q = { left: n, total: n, at: Date.now(), got: {} };
  saveWorld(w); S.ok(); pondDirty = true; pondN = 1; renderPond(); toast(`Fishing ${n}! Each one takes 1 second.|開始釣 ${n} 個，每個 1 秒`);
});
$('f-pond').addEventListener('input', e => { if (e.target.id === 'pnR' || e.target.id === 'pnN') pnSet(e.target.value === '' ? pondN : e.target.value); });
