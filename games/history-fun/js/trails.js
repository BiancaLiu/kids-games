/* 【trails.js】跟著東西走：一樣東西在時間和地圖上的旅行。孩子看線索，自己轉年代、點地方。
   路線 = { id, n 名字, icon, lane, hv, one 介紹, legs [{ id 事件代號, clue 線索, say 找到以後說的話 }], end 最後的話 }
   時光機裡沒有的事件，用 ev: X(代號, 站, 地區, 地點, 經度, 緯度, 什麼時候, 圖, 標題, 說明) 加進來。 */
(() => {
  const { $, $$, S, IC, LANE, stamp, jiu } = HS, X = (id, stop, lane, place, lon, lat, when, icon, t, x) => ({ id, stop, lane, place, lon, lat, when, icon, t, x, tag: place.slice(0, 5) });
  HS.TRAILS = [
    { id: 'paper', n: '一張紙的旅行', icon: 'paper', lane: 'cn', one: '紙從中國出發，走了差不多一千年，才走到歐洲。跟著它走走看。', legs: [
      { id: 'silk-cn', clue: '從蔡倫的工作坊出發。那是西元 105 年，在洛陽。', say: '蔡倫把紙變得又便宜又好寫。後來，大家慢慢不用背重重的竹簡了。' },
      { ev: X('x-sam', 'tang', 'me', '撒馬爾罕', 66.98, 39.65, '約 8 世紀', 'paper', '撒馬爾罕紙', '中亞的撒馬爾罕學會造紙，做得又白又滑，賣到很多地方。'), clue: '過了六百多年，中亞的撒馬爾罕也會造紙了。去唐朝那一站，找中國的西邊。', say: '撒馬爾罕的紙做得又白又滑，好多國家的人都來買。' },
      { id: 'tang-me', clue: '紙繼續往西走，到了一座圓形的新城市。', say: '巴格達在 8 世紀末也有了造紙坊。書變便宜了，學者把希臘、波斯、印度的書都翻譯成阿拉伯文。' },
      { ev: X('x-xat', 'vik', 'eu', '西班牙哈蒂瓦', -0.52, 38.99, '約 11 到 12 世紀', 'paper', '歐洲早期的造紙坊', '那時候西班牙南部由穆斯林統治。造紙的方法從北非傳過來。'), clue: '紙跟著書走過北非，過了海，到了西班牙。時間大約是維京人的那一站。', say: '造紙的方法從北非傳到西班牙。歐洲人以前寫字用羊皮，一本書要用好多隻羊。' },
      { ev: X('x-gut', 'colum', 'eu', '德國美因茲', 8.27, 50, '約西元 1455 年', 'type', '古騰堡印《聖經》', '古騰堡用金屬活字和印刷機，很快就能印出一本本一樣的書。'), clue: '有了紙，就有人想快快印書。去德國找古騰堡，時間在哥倫布出發以前一點點。', say: '古騰堡用金屬活字印書。沒有便宜的紙，印得再快也沒有用。' },
      { ev: X('x-sin', 'sun', 'tw', '台南新港社', 120.3, 23.1, '17 到 19 世紀', 'decl', '新港文書', '西拉雅人用拉丁字母寫下自己的語言，記錄買賣土地的約定。'), clue: '紙也到了台灣。去台南找西拉雅人寫的契約，在清朝設台灣府那一站。', say: '西拉雅人用紙寫下自己的語言。這些紙留到現在，幫後代把語言找回來。' }],
      end: '從洛陽走到台南，紙繞了好大一圈。你今天寫作業的紙，就是這趟旅行的下一站。' },
    { id: 'tea', n: '一片茶葉的旅行', icon: 'tea', lane: 'tw', one: '茶葉小小一片，卻讓國家賺錢、讓人生氣，還讓台灣出名。', legs: [
      { ev: X('x-luyu', 'tang', 'cn', '浙江湖州', 120.1, 30.9, '約西元 760 到 780 年', 'coffee', '陸羽寫《茶經》', '陸羽走了很多地方，寫下怎麼種茶、煮茶。《茶經》是世界上第一本專門講茶的書。'), clue: '唐朝有一個人愛喝茶，愛到寫了一本書。去長安熱鬧的那一站，找浙江的湖州。', say: '陸羽寫了《茶經》，教大家怎麼種茶、煮茶。' },
      { ev: X('x-eisai', 'mongol', 'jk', '日本京都', 135.75, 35.0, '約西元 1191 年以後', 'leaf', '榮西和尚帶茶回日本', '榮西到宋朝學佛，把茶種子和喝茶的方法帶回日本，還寫了一本說茶對身體好的書。'), clue: '有一位日本和尚把茶種子帶回家。去蒙古帝國那一站，找日本的京都。', say: '榮西把宋朝喝抹茶的方法帶回去。後來宋朝的喝法在中國不流行了，日本人還留著。' },
      { ev: X('x-dutchtea', 'voc', 'eu', '荷蘭阿姆斯特丹', 4.9, 52.37, '約西元 1610 年', 'share', '茶第一次賣到歐洲', '荷蘭東印度公司把茶葉載回歐洲。一開始非常貴，只有有錢人喝得起。'), clue: '荷蘭的船把茶載到歐洲。去 1624 年那一站，找荷蘭。', say: '茶到了歐洲，一開始貴得不得了，還有人把茶葉鎖在盒子裡。' },
      { ev: X('x-boston', 'us76', 'us', '美國波士頓', -71.05, 42.35, '西元 1773 年 12 月', 'teabox', '波士頓茶葉事件', '有些人氣英國沒問過他們就收茶稅，晚上爬上船，把三百四十箱左右的茶倒進海裡。'), clue: '有一群人把茶倒進海裡！去美國獨立那一站，找波士頓。', say: '幾年以後，美國就獨立了。倒進海裡的茶，是中國種的。' },
      { ev: X('x-assam', 'opium', 'se', '印度阿薩姆', 94.2, 26.75, '西元 1830 年代', 'leaf', '英國人在印度種茶', '英國人不想一直跟中國買茶，就在印度的阿薩姆開大茶園。採茶的工人很辛苦，薪水很少。'), clue: '英國人想自己種茶。去鴉片戰爭那一站，找印度的阿薩姆。', say: '你喝的紅茶，很多是阿薩姆的茶樹種出來的。台灣日月潭的紅茶，也種過這種茶樹。' },
      { id: 'y1869-tw', clue: '台灣的茶也出門了！去世界變小的那一站，找台灣。', say: '箱子上寫著福爾摩沙茶。從此，紐約人知道了台灣的烏龍茶。' },
      { ev: X('x-boba', 'y1989', 'tw', '台灣', 120.65, 24.1, '西元 1980 年代', 'boba', '珍珠奶茶', '有人把粉圓加進奶茶裡。是誰第一個想到的？台中和台南的店都說是自己，到現在沒有答案。'), clue: '最後一站：有人在茶裡加了軟軟的、黑黑的圓球。去柏林圍牆倒下的那一站，找台灣。', say: '珍珠奶茶現在全世界都喝得到。茶葉繞了地球一圈，又從台灣出發了。' }],
      end: '一片茶葉走了一千多年。下次喝珍珠奶茶的時候，想想它走過的路。' }
  ];
  Object.assign(HS.ART, { leaf: () => HS.D.gd('#8ab86a') + HS.D.leaf(32, 54, 1.9, '#3f9b62') + HS.D.leaf(30, 54, 1.3, '#5fb87a', -48) + HS.D.leaf(34, 54, 1.3, '#5fb87a', 48), boba: () => HS.D.p('M14 18H50L45 58H19Z', '#d9a878') + HS.D.p('M14 18H50L49 26H15Z', '#f3e2cc') + HS.D.l('M38 2L30 50', '#e0402f', 5) + HS.D.n(9, i => HS.D.c(22 + (i % 5) * 5 + (i > 4 ? 2 : 0), 54 - (i > 4 ? 6 : 0), 3, '#3a2418')) + HS.D.r(11, 14, 42, 5, '#fff', 2) });
  let T = null, at = 0, miss = 0;
  const all = () => T.legs.map(l => l.ev || HS.EV[l.id]);
  HS.trails = () => {
    HS.page('trs', HS.bar('跟著東西走') + `<main class="pg"><div class="ask">${jiu()}<div><h2>你想跟誰去旅行？</h2><p>看線索，轉年代，在地圖上找到它的下一站。</p></div></div><div class="trl">${HS.TRAILS.map((t, i) => `<button data-t="${i}">${stamp(t.icon, t.lane, { mark: HS.best('t-' + t.id) })}<span><b>${t.n}</b><small>${t.one}</small><em>${t.legs.length} 站${HS.best('t-' + t.id) ? '・走過了' : ''}${t.hv ? '・建議大人陪' : ''}</em></span></button>`).join('')}</div></main>`, () => HS.home());
    $$('[data-t]').forEach(b => (b.onclick = () => { S.go(); T = HS.TRAILS[+b.dataset.t]; at = 0; miss = 0; const s = HS.STOPS.findIndex(s => s.id === (T.legs[0].ev ? T.legs[0].ev.stop : HS.EV[T.legs[0].id].stop)), e = all()[0]; HS.time({ at: s, trail: { n: T.n, legs: T.legs.map(l => ({ ev: l.ev, stop: l.ev && l.ev.stop })) }, lon: e.lon }); })); HS.say(['你想跟誰去旅行？', '看線索，轉年代，在地圖上找到它的下一站。']);
  };
  /* 已經走過的路：這一站看不到的點，用座標畫 */
  HS.trLines = () => { const A = all(); return A.slice(0, at).map((e, i) => (i ? [[A[i - 1].place, A[i - 1].lon, A[i - 1].lat], [e.place, e.lon, e.lat], 'go'] : null)).filter(Boolean); };
  const strip = () => `<ol class="way">${all().map((e, i) => `<li class="${i < at ? 'ok' : i === at ? 'cur' : ''}">${i < at ? stamp(e.icon, e.lane) : '<i></i>'}</li>`).join('')}</ol>`;
  HS.trPanel = m => {
    const L = T.legs[at], e = all()[at]; if (!L) return; const { cur, M } = HS.tmap(), right = HS.STOPS[cur].id === e.stop; $$('.mb.on').forEach(b => b.classList.remove('on'));
    $('#pan').innerHTML = strip() + `<div class="ask">${jiu(m && m[0] === 'no' ? 'no' : '')}<div><h2>${L.clue}</h2><p>${m ? m[1] : right ? '年代對了！在地圖上點它。' : '先轉動年代，再點地圖。'}</p></div></div><div class="acts">${miss > 1 || at > 0 ? `<button class="mid" id="hp">${IC.hint}<span>提示</span></button>` : ''}</div>`;
    if ($('#hp')) $('#hp').onclick = () => { S.tap(); const i = HS.STOPS.findIndex(s => s.id === e.stop); if (i !== HS.tmap().cur) { HS.tmap().scr(i, 1); return; } M.to(e.lon); M.cls(e.id, 'glow', true); setTimeout(() => { const q = HS.tmap().M; q && q.cls(e.id, 'glow', false); }, 2600); }; if (!m) HS.say(L.clue);
  };
  HS.trTap = id => {
    const L = T.legs[at], e = all()[at]; if (!L) return; const { M } = HS.tmap(), v = HS.EV[id] || T.legs.map(l => l.ev).find(x => x && x.id === id); if (id !== e.id) { miss++; S.no(); M.shake(id); return HS.trPanel(['no', `這裡是${v.place}，不是下一站。再看看線索。`]); }
    S.stamp(); at++; miss = 0; if (HS.EV[id]) HS.see(id); M.lines(HS.trLines()); M.cls(id, 'yes', true); const last = at >= T.legs.length;
    $('#pan').innerHTML = strip() + `<article class="card">${stamp(e.icon, e.lane, { cap: HS.SH[e.stop], mark: 1 })}<div><p class="pl" style="color:${LANE[e.lane][1]}">${LANE[e.lane][0]}・${e.place}</p><h2>${e.t}</h2><p class="wh">${e.when}</p></div></article><p class="tx">${e.x}</p><p class="tx sy">${L.say}</p><div class="acts"><button class="big" id="nx"><span>${last ? '看看走過的路' : '下一站'}</span>${IC.next}</button></div>`;
    HS.top(); HS.say([e.t, e.x, L.say]); $('#nx').onclick = () => { S.go(); HS.top(); if (!last) return HS.trPanel(); HS.confetti(); S.win(); const pay = HS.done('t-' + T.id, 1, 5), A = all(); M.lines(HS.trLines()); M.to(70);
      $('#pan').innerHTML = `<div class="ask">${jiu()}<div><h2>走完了！</h2><p>${T.end}</p></div></div><ol class="wayl">${A.map(e => `<li>${stamp(e.icon, e.lane, { mark: 1 })}<span><b>${e.when}</b>${e.place}・${e.t}</span></li>`).join('')}</ol><p class="pay">${pay ? `${IC.coin} 得到 ${pay} 枚金幣` : ''}</p><div class="acts"><button class="big" id="bk2"><span>換一樣東西</span>${IC.next}</button></div>`; $('#bk2').onclick = () => { S.tap(); $('#bk').click(); }; HS.say(['走完了！', T.end]); };
  };
})();
