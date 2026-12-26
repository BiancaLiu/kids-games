/* 【home.js】首頁：久久的郵局、課程清單 */
(() => {
  const { $, $$, S, IC, LANE, stamp, jiu, best } = HS;
  const town = /[?&]from=town\b/.test(location.search), hub = () => { try { return window.parent !== window; } catch (e) { return true; } };
  const out = () => { if (window.HSPV) return HS.toast('這是試玩版，正式放上去以後，這裡會回到樂園'); if (town) return void (location.href = '../art-town/'); if (hub()) { try { parent.postMessage({ type: 'kg-home' }, location.origin); } catch (e) {} } else location.href = '../../'; };
  HS.COURSE = HS.COURSE || []; HS.LES = HS.LES || {};
  HS.home = () => {
    const c = HS.cfg(), n = HS.STOPS.filter(s => best('s-' + s.id)).length, ev = Object.keys(HS.EV), r = ev.filter(HS.seen).length;
    HS.page('home', HS.bar('歷史好好玩', 1) + `<main>
      <section class="hero"><div class="env"><div class="wm"><svg viewBox="0 18 1000 424" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${HS.LAND}"/></svg></div><div class="hs">${['voc-tw', 'bronze-cn', 'y1969-us'].map((k, i) => stamp(HS.EV[k].icon, HS.EV[k].lane, { cap: HS.SH[HS.EV[k].stop], mark: i === 0 })).join('')}</div>${jiu()}<div class="ht"><h2>我是久久，送信送了好幾萬年</h2><p>轉一轉年代，看看同一個時候，世界各地的人在做什麼。</p></div></div></section>
      <section class="band"><button class="go" id="gT"><span class="gi">${IC.map}</span><span><b>世界時光機</b><small>從 3 萬年前到現在，${HS.STOPS.length} 站${n ? `，蓋了 ${n} 個章` : ''}</small></span>${IC.next}</button>
        <div class="g2"><button id="gB">${IC.grid}<b>各國對照表</b><small>台灣和世界排在一起看</small></button><button id="gR">${IC.link}<b>跟著東西走</b><small>番薯、棒球、一片茶葉的旅行</small></button><button id="gQ">${IC.up}<b>誰比較早</b><small>猜猜看，常常想不到</small></button></div>
        ${HS.V.on() ? '' : '<p class="note">朗讀還在排隊錄，錄好每一頁就會自己念。</p>'}</section>
      <section class="less"><h2>一課一課玩</h2>${HS.COURSE.map(g => `<h3 style="--c:${LANE[g.lane] ? LANE[g.lane][1] : '#1d4fa3'}">${g.n}</h3><div class="lg">${g.L.map(([id, t, icon, yr]) => { const L = HS.LES[id], s = best('l-' + id); return `<button data-les="${id}" ${L ? '' : 'disabled'}>${stamp(icon, g.lane, { cap: yr, mark: s })}<b>${t}</b><small>${L ? (s ? '玩過了' : L.hv ? '建議大人陪' : '可以玩') : '準備中'}</small></button>`; }).join('')}</div>`).join('')}</section>
      <details class="grown"><summary>給大人的說明</summary><div><p>時光機有 ${HS.STOPS.length} 站、${ev.length} 件事，每一件都查過博物館、大學、政府或百科的資料。年代說法不同的，會寫「大約」或「學者的說法不同」。地圖不畫國界，因為每個時代都不一樣。</p><p>戰爭、殖民、奴隸、二二八這些比較沉重的內容，會標「建議和大人一起看」。我們照事實說，不替哪一方下結論。</p><p>第一次找到答案得 1 枚金幣，玩完一課或一條路線得 5 枚，每個只給一次。</p></div></details></main>`, out);
    $('#gT').onclick = () => { S.go(); HS.time({ at: typeof c.last !== 'string' ? 'voc' : c.last }); }; $('#gB').onclick = () => { S.tap(); HS.table(); }; $('#gR').onclick = () => { S.tap(); HS.trails(); }; $('#gQ').onclick = () => { S.tap(); HS.early(); }; $$('[data-les]').forEach(b => (b.onclick = () => { S.go(); HS.lesson(b.dataset.les); }));
    HS.say(['我是久久，送信送了好幾萬年。', '轉一轉年代，看看同一個時候，世界各地的人在做什麼。']);
  };
})();
