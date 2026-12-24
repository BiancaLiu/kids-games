/* 【house/ready.js】裝潢好的大房子 */
const XMAS_GIFTS = ['xstar', 'jbell', 'stocking', 'xbow', 'snowflake', 'mittens', 'gingerbread', 'xcandy', 'present'];

/* ===== 裝潢好的大房子：買了就有家具，不用自己擺（比較貴） ===== */
const READY = {
  cozy: { e: '🏡', en: 'Cozy big house', n: '溫馨大房子', price: 35, wall: '#ffd9a8', floor: '#c99868', things: {},
    items: [['f:rug', 4, 3, 0], ['f:sofa', 3, 1, 0], ['f:tv', 5, 0, 0], ['f:table', 6, 3, 0], ['f:chair', 6, 2, 0], ['f:chair', 7, 3, 0], ['f:lamp', 1, 0, 0], ['f:plant', 0, 5, 0], ['f:plant', 8, 5, 0], ['f:piano', 1, 4, 0], ['f:clock', 0, 2, 0], ['f:books', 3, 0, 0],
      ['f:bed', 1, 1, 1], ['f:bed', 4, 1, 1], ['f:lamp', 0, 0, 1], ['f:bear', 2, 3, 1], ['f:books', 6, 0, 1], ['f:mirror', 0, 4, 1], ['f:balloon', 7, 4, 1], ['f:plant', 8, 5, 1], ['f:rug', 4, 4, 1],
      ['f:bath', 1, 1, 2], ['f:mirror', 0, 0, 2], ['f:fish', 4, 0, 2], ['f:plant', 8, 5, 2], ['f:cake', 4, 3, 2], ['f:gift', 6, 3, 2], ['f:balloon', 2, 4, 2], ['f:bear', 6, 5, 2], ['f:lamp', 3, 0, 2]] },
  xmas: { e: '🎄', en: 'Christmas big house', n: '聖誕大房子', price: 45, wall: '#fff1e0', floor: '#b9875a',
    items: [
 ['f:rug', 4, 2, 0],
 ['f:sofa', 3, 2, 0],
 ['f:chair', 6, 2, 0],
 ['f:chair', 6, 3, 0],
 ['s:xtree', 1, 1, 0],
 ['s:present', 2, 1, 0],
 ['s:present', 1, 2, 0],
 ['s:present', 0, 2, 0],
 ['s:xtrain', 0, 3, 0],
 ['s:fireplace', 4, 0, 0],
 ['s:xcandle', 2, 0, 0],
 ['s:xstar', 6, 0, 0],
 ['s:xcookies', 5, 3, 0],
 ['f:piano', 1, 4, 0],
 ['s:poinsettia', 8, 3, 0],
 ['s:poinsettia', 3, 5, 0],
 ['s:sled', 6, 5, 0],
 ['s:santadoll', 7, 4, 0],
 ['s:reindeer', 8, 4, 0],
 ['s:snowman', 4, 5, 0],
 ['f:bed', 1, 1, 1],
 ['f:bed', 4, 1, 1],
 ['s:stocking', 1, 0, 1],
 ['s:stocking', 5, 0, 1],
 ['f:lamp', 3, 0, 1],
 ['s:xtree', 7, 4, 1],
 ['s:present', 6, 4, 1],
 ['s:present', 6, 5, 1],
 ['f:bear', 2, 3, 1],
 ['f:rug', 4, 4, 1],
 ['s:snowflake', 0, 4, 1],
 ['s:mittens', 0, 3, 1],
 ['s:poinsettia', 8, 2, 1],
 ['f:books', 0, 5, 1],
 ['s:xwreath', 7, 0, 1],
 ['s:santadoll', 2, 5, 1],
 ['s:xfeast', 4, 2, 2],
 ['s:xfeast', 4, 3, 2],
 ['f:chair', 3, 2, 2],
 ['f:chair', 3, 3, 2],
 ['f:piano', 1, 1, 2],
 ['s:xwreath', 3, 0, 2],
 ['s:jbell', 0, 3, 2],
 ['s:snowflake', 5, 0, 2],
 ['s:snowflake', 1, 0, 2],
 ['s:ginghouse', 6, 4, 2],
 ['s:snowman', 1, 4, 2],
 ['s:present', 7, 4, 2],
 ['s:present', 7, 5, 2],
 ['s:sled', 5, 5, 2],
 ['s:xcandle', 8, 3, 2],
 ['s:poinsettia', 8, 5, 2],
 ['s:poinsettia', 0, 5, 2],
 ['s:reindeer', 6, 1, 2]
] }
};
function readyThings(w, R) { w.things = w.things || {}; for (const [k] of R.items) if (k[0] === 's') { const id = k.slice(2); w.things[id] = (w.things[id] || 0) + 1; } }
// 自己蓋的大房子也可以升級成擺好家具的房子：[種類, 寶石]
function furnishOpts(h) {
  if (h.size !== 3) return []; const o = [], base = READY.cozy.price - HOUSE[3].price;
  if (h.ready !== 'cozy') o.push(['cozy', h.ready === 'xmas' ? 5 : base]);
  if (isXmas() && h.ready !== 'xmas') o.push(['xmas', h.ready === 'cozy' ? 10 : READY.xmas.price - HOUSE[3].price]);
  return o;
}
async function furnishHouse(i, kind, cost) {
  const w = world(), h = w.houses[i], R = READY[kind], b = bag();
  if (b.gem < cost) { S.no(); return toast(`You need ${cost - b.gem} more gems. Open chests to get gems!|還需要 ${cost - b.gem} 顆寶石，去畫畫開寶箱吧`); }
  const mine = h.items.length;
  const r = await dialog(`<div class="big">${R.e}</div><p>Make it a ${R.en.toLowerCase()} for ${cost} gems?<span class="zb">花 ${cost} 顆寶石，變成「${R.n}」，家具都幫你擺好！</span></p>${mine ? `<p style="font-size:15px">The things you put inside go back to your bag. Nothing gets lost.<span class="zb">你原本擺的 ${mine} 樣東西會收回背包，不會不見。</span></p>` : ''}`, [[`✨ Yes, ${cost}💎 <span class="zh">好，升級</span>`, 'blue'], ['Not now <span class="zh">先不要</span>', 'ghost']]);
  if (r !== 0) return;
  addLed('house-furnish', { gem: -cost }, h.id + ':' + kind + ':' + Date.now()); readyThings(w, R);
  h.ready = kind; h.wall = R.wall; h.floor = R.floor; h.items = R.items.map(([k, x, y, f]) => f ? { k, x, y, f } : { k, x, y });
  saveWorld(w); S.win(); confetti([R.e, '🛋️', '✨', '💎']); renderTown(); toast(`Your house is now a ${R.en.toLowerCase()}! Tap it to go in.|房子變成${R.n}了！點它進去看看`);
}
function buildReady(lot, kind) {
  const R = READY[kind], b = bag(); if (b.gem < R.price) { S.no(); return toast(`You need ${R.price - b.gem} more gems. Open chests to get gems!|還需要 ${R.price - b.gem} 顆寶石，去畫畫開寶箱吧`); }
  const id = uid('h'); addLed('house-ready', { gem: -R.price }, id + ':' + kind); const w = world(); w.things = w.things || {};
  readyThings(w, R);
  w.houses.push({ id, lot, size: 3, ready: kind, wall: R.wall, floor: R.floor, items: R.items.map(([k, x, y, f]) => f ? { k, x, y, f } : { k, x, y }) });
  saveWorld(w); S.win(); confetti([R.e, '🛋️', '✨', '💎']); renderTown(); toast(`Your ${R.en.toLowerCase()} is ready, with furniture inside! Tap it to go in.|${R.n}蓋好了，家具都擺好了！點它進去看看`);
}
