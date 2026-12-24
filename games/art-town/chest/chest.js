/* 【chest/chest.js】寶箱、寶藏、金幣從哪裡來 */
/* ===== 寶箱 ===== */
function renderChest() {
  const ready = chestsReady(), c = coins();
  $('chestLead').innerHTML = ready ? `You have ${ready} chest${ready > 1 ? 's' : ''}! Tap the chest to open it.<span class="zb">有 ${ready} 個寶箱！點一下寶箱打開它。</span>` : `A chest costs ${CHEST_PRICE} coins. ` + (c >= CHEST_PRICE ? 'You have enough!' : `Earn ${CHEST_PRICE - c} more coins!`) + `<span class="zb">用學習賺來的金幣換寶箱：${CHEST_PRICE} 金幣換一個。` + (c >= CHEST_PRICE ? '你的金幣夠了！' : `再賺 ${CHEST_PRICE - c} 金幣就可以換！`) + '</span>';
  $('openChest').hidden = !ready;
  $('buyChest').innerHTML = c >= CHEST_PRICE ? `💰 Get a chest for ${CHEST_PRICE} <span class="zb">${CHEST_PRICE} 金幣換一個寶箱</span>` : `Need ${CHEST_PRICE - c} more coins <span class="zb">還差 ${CHEST_PRICE - c} 金幣</span>`; $('buyChest').classList.toggle('ghost', c < CHEST_PRICE);
  $('chest').classList.remove('open'); $('glowIn').setAttribute('opacity', 0); $('chest').style.opacity = ready ? 1 : .55;
  const b = bag();
  $('trs').innerHTML = TREASURES.map(([k, e, name]) => `<div class="${b.tr[k] ? '' : 'no'}"><b>${b.tr[k] ? e : '❔'}</b>${b.tr[k] ? (EN[k] || name) + (b.tr[k] > 1 ? ' ×' + b.tr[k] : '') + `<span class="zb">${name}</span>` : 'Not found yet<span class="zb">還沒找到</span>'}</div>`).join('');
}
let opening = false;
async function openChest() {
  if (opening || !chestsReady()) { if (!opening) { if (coins() >= CHEST_PRICE) return $('buyChest').onclick(); S.no(); toast(`Earn ${CHEST_PRICE - coins()} more coins for a chest.|再賺 ${CHEST_PRICE - coins()} 金幣就能換寶箱喔`); } return; }
  opening = true; $('loot').innerHTML = ''; const ch = $('chest');
  for (let i = 0; i < 3; i++) { ch.classList.remove('shake'); void ch.getBoundingClientRect(); ch.classList.add('shake'); beep([[300 + i * 120, .1]]); await new Promise(r => setTimeout(r, 450)); }
  ch.classList.add('open'); $('glowIn').setAttribute('opacity', 1);
  const tr = TREASURES[rnd(0, TREASURES.length - 1)];
  const d = { coin: rnd(5, 10) * 10, gem: rnd(3, 6), gold: rnd(2, 4), ['tr:' + tr[0]]: 1 };
  addLed('chest', d); S.win(); confetti(['💰', '💎', '✨', tr[1]]);
  $('loot').innerHTML = [
 `💰 ${d.coin} coins <span class="zh">金幣</span>`,
 `💎 ${d.gem} gems <span class="zh">寶石</span>`,
 `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18l3-9h12l3 9z" fill="#f2b705" stroke="#a87a00" stroke-width="1.6"/></svg> ${d.gold} gold <span class="zh">黃金</span>`,
 `${tr[1]} ${EN[tr[0]] || ''} <span class="zh">寶藏：${tr[2]}</span>`
].map((t, i) => `<div style="animation-delay:${i * .25}s">${t}</div>`).join('');
  setTimeout(() => { opening = false; const keep = $('loot').innerHTML; renderChest(); $('loot').innerHTML = keep; if (chestsReady()) toast('You have more chests to open!|還有寶箱可以開喔！'); }, 1600);
}
$('chest').onclick = openChest; $('openChest').onclick = openChest;
$('buyChest').onclick = async () => {
  S.tap(); if (opening) return;
  if (coins() < CHEST_PRICE) { S.no(); toast(`You need ${CHEST_PRICE - coins()} more coins.|還差 ${CHEST_PRICE - coins()} 金幣喔`); return; }
  const r = await dialog(`<div class="big">🎁</div><p>Get a chest for ${CHEST_PRICE} coins?<span class="zb">要用 ${CHEST_PRICE} 金幣換一個寶箱嗎？</span></p>`, [['Yes! <span class="zh">好，換一個</span>', ''], ['Not now <span class="zh">先不要</span>', 'ghost']]);
  if (r !== 0) return;
  if (coins() < CHEST_PRICE) { S.no(); toast('Not enough coins.|金幣不夠喔'); return renderChest(); }
  addLed('chestbuy', { coin: -CHEST_PRICE }); S.ok(); renderChest(); openChest(); // 換到就馬上打開，比較有成就感
};
/* 回學習遊戲樂園去學英文賺金幣 */
document.querySelectorAll('[data-learn]').forEach(b => (b.onclick = () => {
  S.tap(); let same = false; try { same = window.parent !== window && window.parent.location.origin === location.origin; } catch (e) {}
  if (same) window.parent.postMessage({ type: 'kg-home' }, location.origin);
  else if (/\/kids-games\//.test(location.pathname)) location.href = '../../index.html';
  else toast('On the real site, this goes back to the learning games.|正式網站上，這個按鈕會回到學習遊戲樂園');
}));
/* ===== 金幣從哪裡來（Phonics 的金幣不用搬，直接算在裡面） ===== */
async function phxDialog() {
  S.tap(); const k = kgCoins(), p = phTotal();
  await dialog(`<div class="big">💰</div><p>You have <b>${k + p}</b> coins. Use them all in town!<span class="zb">你一共有 ${k + p} 個金幣，都可以在小鎮直接用！</span></p><p><small>🎮 Learning games, Fruit Slice, Art Town: ${k} <span class="zh">學習遊戲樂園、切水果、畫畫小鎮</span><br>🔤 Phonics and storybooks: ${p} <span class="zh">Phonics 單字樂園和英文繪本</span></small></p><p><small>Learning game coins are used first, then Phonics coins.<span class="zb">花的時候先用學習遊戲樂園的，不夠再用 Phonics 的。</span></small></p>`, [['OK <span class="zh">知道了</span>', '']]);
}
$('phxBtn').onclick = phxDialog;
{ const pill = $('hCoin').parentElement; pill.setAttribute('role', 'button'); pill.style.cursor = 'pointer'; pill.onclick = phxDialog; }
