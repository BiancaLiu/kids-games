/* 【town/clicks.js】地方頁的點擊總機：先問每一區這是不是它的按鈕 */
$('placeView').onclick = e => {
  if (intlClick(e)) return;
  { const tb = e.target.closest('button'); if (tb && tb.dataset.cfact) return carFactClick(tb); if (tb && tkClick(tb)) return;
    if (tb && tb.dataset.bq) { S.tap(); buyQty = +tb.dataset.bq; const q = tb.dataset.bqw; if (q === 'dept') showPick(deptPick, true); else if (q === 'mkt') openMarket(true); else if (curShop === 'snack') openFunPark(true); else openShop(curShop, true); return; } }
  if (schoolClick(e)) return;
  if (funClick(e)) return;
  const hz = e.target.closest('[data-org],[data-htab],#bqAgain'); if (hz && hospClick(hz)) return;
  const bz = e.target.closest('button'); if (bz && isBizBtn(bz)) { bizClick(bz); return; }
  const g = e.target.closest('.good'); if (g && !e.target.closest('button')) { const pic = g.querySelector('.pic'); if (pic) return pic.click(); } // 點商品名字或英文，也會念
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'placeBack') { S.tap(); $('say').hidden = true; return renderTown(); }
  if (b.dataset.buy) return buyShopItem(b.dataset.buy);
  if (b.id === 'goPetRoom') { S.tap(); return openPetRoom(); }
  if (b.closest('#petRoom')) return petClick(b);
  if (b.dataset.seacat) { seaPick(b); return openMarket(true); }
  if (b.dataset.mtab || b.dataset.sell || b.dataset.sellall || b.dataset.mbuy) return marketDo(b);
  if (b.dataset.say) { S.tap(); const x = b.closest('.pk'); if (x) { x.classList.remove('bounce'); void x.offsetWidth; x.classList.add('bounce'); } teach({ e: b.dataset.e, n: b.dataset.zh, en: b.dataset.en, sor: b.dataset.say, withSor: !!b.closest('.schoolv') }); }
};
$('placeView').addEventListener('change', bizChange);
