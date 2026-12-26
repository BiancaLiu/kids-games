/* 【fate/zw-more.js】紫微學堂：第 7～13 課、星星圖鑑、名詞小字典、一步一步讀自己的命盤 */
const zsM = v => FTE.md(v, 12), zsC1 = n => ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'][n];
const zsBr = z => `<span class="zh sm">${FTE.ZHI[z]}</span>`; // 格子的地支（小字）

/* ---------- 第 7 課：找到命宮 ---------- */
const zsMon = m => ({ q: `農曆${zsC1(m)}月出生：從「寅」開始當一月，順時針數到${zsC1(m)}月！`, p: Array.from({ length: m }, (_, i) => [zsM(2 + i), `<b>${zsC1(i + 1)}月</b>${zsBr(zsM(2 + i))}`]), pre: z => ({ h: zsBr(z) }), mid: d => (d.dn ? `<b>${zsC1(m)}月</b><small>在「${FTE.ZHI[zsM(1 + m)]}」</small>` : `<small>要數到</small><b>${zsC1(m)}月</b>`), y: `${zsC1(m)}月在「${FTE.ZHI[zsM(1 + m)]}」這一格。`, n: k => (k ? '順時針，往旁邊走一格。' : '從左下角的「寅」開始。') });
const zsHou = (m, h, fw) => { const s = 1 + m; return { q: `${zsC1(m)}月、${FTE.ZHI[h]}時：從${zsC1(m)}月這一格開始當「子時」，${fw ? '順' : '逆'}時針數到${FTE.ZHI[h]}時！`, p: Array.from({ length: h + 1 }, (_, k) => { const z = zsM(fw ? s + k : s - k); return [z, `<b>${k === h ? (fw ? '身宮' : '命宮') : FTE.ZHI[k] + '時'}</b>${zsBr(z)}`]; }), pre: z => (z === zsM(s) ? { h: `<b>${zsC1(m)}月</b>${zsBr(z)}`, c: 'me' } : { h: zsBr(z) }), mid: d => (d.dn ? `<b>${fw ? '身宮' : '命宮'}</b><small>在「${FTE.ZHI[zsM(fw ? s + h : s - h)]}」</small>` : `<small>${fw ? '順時針' : '逆時針'}數到</small><b>${FTE.ZHI[h]}時</b>`), y: `找到了！${fw ? '身宮' : '命宮'}在「${FTE.ZHI[zsM(fw ? s + h : s - h)]}」這一格。`, n: k => (k ? `${fw ? '順' : '逆'}時針，往旁邊走一格。` : '第一步就是黃色那一格，它當「子時」。') }; };
ZSTEP.Z7 = [
  zsWarm([{ q: '左下角那一格叫什麼？', c: 'c3', o: ['寅', '子', '申'], a: 0, y: '寅，老虎的位子。今天會一直用到它！', n: '老虎坐在那裡。' }, { q: '早上 7 點到 9 點是什麼時辰？', c: 'c3', o: ['辰時', '寅時', '午時'], a: 0, y: '辰時，龍的時間。順序是子、丑、寅、卯、辰。', n: '子、丑、寅、卯，再來是……' }]),
  zsTap('第一步：順著數月份', '找命宮只要兩步。第一步，看出生的「農曆月份」。一月固定在「寅」，順時針一格一個月。', () => [zsMon(3), zsMon(rnd(5, 7))], { take: '一月在寅、二月在卯、三月在辰……跟格子的順序一樣，順時針走。' }),
  zsTap('第二步：倒著數時辰', '從剛剛停下來的那一格，換一個方向！把它當「子時」，逆時針數到出生的時辰，就是命宮。', () => [zsHou(3, 2), zsHou(rnd(5, 6), rnd(3, 4))], { take: '順著數月份，倒著數時辰，停下來的地方就是命宮！', more: ['古書是怎麼說的？', '<p class="zspoem">寅上起正月，<br>順數至生月止，<br>又自生月起子時，<br>逆至生時安命，<br>順至生時安身。</p><p>這是《紫微斗數全書》的說法，意思跟你剛剛做的一模一樣。「正月」就是一月。</p>'] }),
  zsTap('順便找到身宮', '如果第二步改成「順時針」數，停下來的地方叫「身宮」。', () => [zsHou(3, 2, 1)], { take: '命宮像種子，身宮像長大後的樣子。傳統上認為，年紀越大，身宮的影子越明顯。', more: ['身宮只會在 6 個地方', '<p>身宮一定跟這六宮的其中一個住在同一格：命宮、夫妻、財帛、遷移、官祿、福德。</p><p>試試看就知道：子時和午時出生的人，順著數和倒著數會停在同一格，所以命宮和身宮在一起。</p>'] }),
  zsTap('自己找命宮', '這次不數給你看，直接點出命宮。可以用手指在螢幕上慢慢數！', () => [[1, 1], [4, 2], [rnd(6, 8), rnd(2, 3)]].map(([m, h]) => ({ q: `農曆${zsC1(m)}月、${FTE.ZHI[h]}時，命宮在哪裡？`, p: [[zsM(1 + m - h), `<b>命宮</b>${zsBr(zsM(1 + m - h))}`]], pre: z => ({ h: zsBr(z), c: z === 2 ? 'me' : '' }), mid: `<small>黃色是寅<br>順數${zsC1(m)}月<br>逆數到${FTE.ZHI[h]}時</small>`, y: `${zsC1(m)}月在「${FTE.ZHI[zsM(1 + m)]}」，倒著數到${FTE.ZHI[h]}時，命宮在「${FTE.ZHI[zsM(1 + m - h)]}」。`, n: `先從寅順數到${zsC1(m)}月，那一格是「${FTE.ZHI[zsM(1 + m)]}」。再倒著數：子${'丑寅卯辰'.slice(0, h)}。` })), { take: '命宮找到以後，逆時針寫上兄弟、夫妻、子女……12 宮就完成了！' }),
  zsPick('想一想', '最後兩題！', [
    { q: '兩個人同一個月出生，時辰不一樣，命宮會一樣嗎？', c: 'c2', o: ['不一樣', '一樣'], a: 0, y: '第二步倒著數的格數不同，就會停在不同的地方。', n: '第二步是照什麼在數？' },
    { q: '不知道幾點出生，怎麼辦？', o: ['問問家人，或看出生證明', '隨便猜一個就當真的'], a: 0, y: '出生證明上通常有寫時間。真的不知道，就把紫微當故事看就好。', n: '誰最可能知道？' }],
    { take: '自己就找得到命宮了！', more: ['農曆有「閏月」怎麼辦？', '<p>農曆大約每三年會多出一個月，叫「閏月」。這時候出生的人，老師們的算法不一樣。例如閏四月：有的老師把前半個月當成四月，後半個月當成五月；有的老師整個月都當成五月。</p><p>命運好好玩用的是第一種，從 16 日開始算下個月。</p>'] })
];

/* ---------- 第 8 課：把主星排進去 ---------- */
const zsMini = n => `${zsFig(n)}<b>${n}</b>`;
const zsFlip = z => zsM(4 - z);
ZSTEP.Z8 = [
  zsWarm([{ q: '找命宮的時候，「時辰」要往哪邊數？', c: 'c2', o: ['逆時針', '順時針'], a: 0, y: '順著數月份，倒著數時辰。', n: '月份順時針，時辰呢？' }, { q: '紫微家有誰？', c: 'c2', o: ['天機、太陽、武曲', '太陰、貪狼、巨門'], a: 0, y: '紫微、天機、太陽、武曲、天同、廉貞。', n: '太陰是天府家的喔。' }]),
  zsTap('紫微站哪裡？', '紫微的位置，要用農曆「幾號」和「局」算出來。跟著小星的例子走一次！', () => [{ q: '小星是初七，局數是 5。', p: [[2, `<b>1</b>${zsBr(2)}`, '7 除以 5 不夠整齊，補 3 變成 10。10 除以 5 等於 2，所以從寅數 2 格'], [3, `<b>2</b>${zsBr(3)}`, '數到 2 了。剛剛補了 3，是單數，所以要倒退 3 格'], [2, `<b>退 1</b>${zsBr(2)}`, '再退'], [1, `<b>退 2</b>${zsBr(1)}`, '再退一格'], [0, zsMini('紫微')]], pre: z => ({ h: zsBr(z) }), mid: d => `<small>${['從寅開始', '再往前一格', '開始倒退', '再退一格', '最後一格'][d.g.length] || ''}</small><b>${d.dn ? '到了！' : ''}</b>`, y: '紫微站在「子」。在小星的命盤上，這一格是遷移宮。', n: k => ['點左下角的「寅」。', '順時針一格。', '倒退，就是逆時針一格。', '逆時針再一格。', '逆時針再一格。'][k] }], { take: '算得出來最好，忘記也沒關係，平常交給電腦算就好。知道紫微的位置是「算」出來的，這樣就夠了。', more: ['「局」是什麼？', '<p>完整的名字叫「五行局」，由命宮那一格的天干地支查表得到：水二局、木三局、金四局、土五局、火六局。小星是土五局，所以局數是 5。</p><p>規則是：農曆日數補到可以被局數除盡，除出來是幾，就從寅順數幾格。補的數是雙數，再往前走一樣多格；補的數是單數，就倒退一樣多格；不用補，就停在那裡。</p>'] }),
  zsTap('紫微家倒著站', '紫微站好了，隊員跟著排隊。口訣：「紫微天機逆行旁，隔一陽武天同當，又隔二位廉貞地。」', [{ q: '逆時針，幫五位隊員找位子！', p: [[11, zsMini('天機'), '天機就在紫微旁邊。接著「隔一」，空一格不站，再放太陽'], [9, zsMini('太陽'), '太陽、武曲、天同，三個連在一起'], [8, zsMini('武曲'), '武曲在太陽的下一格'], [7, zsMini('天同'), '「又隔二位」，空兩格，再放廉貞'], [4, zsMini('廉貞')]], pre: z => (z ? { h: zsBr(z) } : { h: zsMini('紫微'), c: 'me' }), mid: d => { const n = ZSA[d.g.length + 1]; return n ? `<small>下一位</small><b>${n}</b><small>${['緊緊跟著', '隔一格', '緊緊跟著', '緊緊跟著', '隔兩格'][d.g.length]}</small>` : '<b>排好了！</b>'; }, y: '紫微家到齊了！', n: k => ['逆時針一格。', '逆時針，中間空一格。', '太陽旁邊，逆時針一格。', '武曲旁邊，逆時針一格。', '逆時針，中間空兩格。'][k] }], { take: '不管紫微站哪裡，隊員跟它的距離永遠一樣。' }),
  zsTap('天府站在鏡子對面', '另一位隊長天府，和紫微像照鏡子。鏡子就是左下角「寅」到右上角「申」的斜線！', () => [0, 3, 6].map(z => ({ q: `紫微在「${FTE.ZHI[z]}」，天府在哪裡？`, p: [[zsFlip(z), zsMini('天府')]], pre: w => (w === z ? { h: zsMini('紫微'), c: 'me' } : w === 2 || w === 8 ? { h: '<span class="em">🪞</span>' + zsBr(w), c: 'dim' } : { h: zsBr(w) }), mid: '<svg viewBox="0 0 100 100" class="zsmir" aria-hidden="true"><path d="M4 96L96 4" stroke="#8fd8ff" stroke-width="5" stroke-dasharray="9 6" stroke-linecap="round"/></svg>', y: `紫微在${FTE.ZHI[z]}，天府就在${FTE.ZHI[zsFlip(z)]}。`, n: `沿著斜線對摺，「${FTE.ZHI[z]}」會碰到哪一格？` })), { take: '紫微如果剛好站在「寅」或「申」，就是鏡子上，兩位隊長會住在同一格。' }),
  zsTap('天府家順著站', '天府家的方向相反，順時針走：「天府太陰與貪狼，巨門天相及天梁，七殺空三破軍位。」', [{ q: '把最後七顆星放進去，小星的命盤就完成了！', add: 1, p: [[5, '太陰'], [6, '貪狼'], [7, '巨門'], [8, '天相'], [9, '天梁'], [10, '七殺', '「空三」，空三格不站，再放破軍'], [2, '破軍']].map(([z, n, s]) => [z, `<span class="mn">${n}</span>`, s || `${n}站好了`]), pre: z => { const L = { 0: '紫微', 11: '天機', 9: '太陽', 8: '武曲', 7: '天同', 4: '廉貞<br>天府' }[z]; return { h: L ? `<span class="mn">${L}</span>` : '', c: L ? 'dim' : '' }; }, mid: d => { const n = ZSB[d.g.length + 1]; return n ? `<small>下一位</small><b>${n}</b><small>${d.g.length === 6 ? '空三格' : '緊緊跟著'}</small>` : '<b>完成！</b><small>這就是小星的命盤</small>'; }, y: '14 顆主星全部就位！跟第 6 課看到的命盤一模一樣。', n: k => (k === 0 ? '天府在「辰」，順時針一格。' : k === 6 ? '從七殺順時針，中間空三格。' : '順時針，下一格。') }], { take: '你用古人的方法，排出一張真的命盤了！', more: ['口訣連起來念', '<p class="zspoem">紫微天機逆行旁，<br>隔一陽武天同當，<br>又隔二位廉貞地，<br>空三復見紫微郎。<br>天府太陰與貪狼，<br>巨門天相及天梁，<br>七殺空三破軍位，<br>八星順數細推詳。</p><p>這是《紫微斗數全書》的口訣。「陽」是太陽，「武」是武曲。「空三復見紫微郎」是說，廉貞再空三格，就繞回紫微了。</p>'] }),
  zsPick('想一想', '最後一題，動動腦！', [
    { q: '紫微有 12 個位置可以站，其他 13 顆都跟著它。那 14 顆主星一共有幾種排法？', c: 'c3', o: ['12 種', '14 種', '168 種'], a: 0, y: '紫微站哪裡決定了全部，所以只有 12 種！不過 12 宮的名字會搬家，加上小星星，每個人的命盤還是很不一樣。', n: '紫微站好以後，其他星還可以自己選位子嗎？' }],
    { take: '主星只有 12 種排法，再配上 12 種命宮的位置，就有 144 種組合。古人很會用簡單的規則變出好多花樣！' })
];

/* ---------- 第 9 課：小星星幫手 ---------- */
const zsXs = Object.keys(ZSX), zsXt = n => `<span class="em">${ZSX[n][0]}</span><b>${n}</b>`;
const ZSXK = { g: ['🤝 順手的幫手', '傳統上叫「吉星」，像有人拉你一把'], s: ['⚡ 有衝勁的夥伴', '傳統上叫「煞星」，力氣大，要學會踩煞車'], o: ['🎒 特別的小星星', '有自己的任務'] };
ZSTEP.Z9 = [
  zsWarm([{ q: '哪一位隊長的隊員，是「順時針」站的？', c: 'c2', o: ['🏛️ 天府', '👑 紫微'], a: 0, y: '紫微家逆時針，天府家順時針。', n: '紫微家是「逆行旁」。' }, { q: '小星的命宮住著誰？', c: 'c3', o: ['貪狼', '天梁', '太陽'].map(zsStTile), a: 0, y: '貪狼，喜歡嘗試新東西。', n: '他有一對狐狸耳朵。' }]),
  zsMeet('認識 14 顆小星星', '主星是主角，小星星是配角。配角不多說話，可是會讓故事變得不一樣。點點看！', zsXs, n => `<div class="em xl">${ZSX[n][0]}</div><h3>${n}</h3><p class="ftag">${ZSX[n][2]}</p><p>${fDot(FAUX[n])}</p><p class="fsub">${ZSXK[ZSX[n][1]].join('。')}。</p>`, zsXt, { g: 'g4', take: '命盤上寫得比較小的字，就是小星星。', more: ['還有更多小星星', '<p>有些命盤會放一百多顆星，像紅鸞、天喜、龍池、鳳閣。我們先認識最常用的 14 顆，就夠看了。</p><p>祿存和文曲也是北斗七星的名字，你還記得嗎？</p>'] }),
  zsMem('翻牌配對', '把小星星和它的個性配成一對！', () => fShuf(zsXs).slice(0, 6).map(n => [zsXt(n), `<small class="big">${FAUX[n]}</small>`, `${n}：${ZSX[n][2]}。`])),
  zsPick('幫手還是夥伴？', '這顆小星星，是順手的幫手，還是有衝勁的夥伴？', () => fShuf(zsXs.filter(n => ZSX[n][1] !== 'o')).slice(0, 6).map(n => { const g = ZSX[n][1] === 'g'; return { q: `${n}：${ZSX[n][2]}`, top: `<div class="em xl">${ZSX[n][0]}</div>`, c: 'c2', keep: 1, o: [ZSXK.g[0], ZSXK.s[0]], a: g ? 0 : 1, y: `${n}：${FAUX[n]}。`, n: g ? '它是來幫忙的，讓事情更順。' : '它的力氣很大，衝得很快。' }; }), { take: '古書叫它們「吉星」和「煞星」。聽到「煞」不用怕，賽車跑得快，也是因為力氣大，只要會踩煞車就好。' }),
  zsTap('主角加配角', '在小星的命盤上找配角，看看故事怎麼變！', () => { const c = zsMe(), pre = z => { const p = c.byZ(z); return { h: zsIn(p, { aux: 1 }), c: p.i ? '' : 'me' }; }, q = (n, t) => { const p = c.pals.find(x => x.aux.includes(n)); return { q: `${ZSX[n][0]} ${n}在哪一格？`, p: [[p.z, zsIn(p, { aux: 1 })]], pre, mid: '<small>找主星<br>下面的小字</small>', y: `在${zsPG(p.n)}。${t}`, n: '小星星的字比較小，寫在主星下面。' }; };
    return [q('右弼', '小星讀書有七殺的衝勁，旁邊還有右弼默默幫忙。找個讀書夥伴會更好！'), q('天馬', '天馬喜歡動，所以小星心情悶的時候，出門走走最有用。'), q('鈴星', '朋友宮的天機很會想，加上悶在心裡的鈴星：有話記得說出來，不要一直想。')]; }, { take: '讀的方法：先讀主星，再加一句小星星。' }),
  zsPick('想一想', '最後一題！', [{ q: '看到「煞星」住在自己的官祿宮，應該怎麼想？', o: ['我做事很有衝勁，要記得慢半拍、多檢查', '我一定考不好'], a: 0, y: '星星是提醒，不是成績單。', n: '哪一句對你有幫助？' }], { take: '主角和配角都認識了，命盤越來越熱鬧！' })
];

/* ---------- 第 10 課：四張貼紙 ---------- */
const zsHua = '祿權科忌', zsHx = h => `<span class="em">${FHUA[h][0]}</span><b>化${h}</b>`, ZSGAN = '庚辛壬癸甲乙丙丁戊己';
const ZSHM = { 祿: '「祿」本來是薪水和福氣。貼到的星星會比較順，做起來有樂趣。', 權: '「權」是作主。貼到的星星會想當老大，花很多力氣。', 科: '「科」是考試、名聲。貼到的星星容易被看見、被稱讚。', 忌: '「忌」是放在心上。貼到的星星會讓人一直掛念，需要多一點耐心。' };
ZSTEP.Z10 = [
  zsWarm([{ q: '小星星在命盤上，像什麼？', c: 'c2', o: ['配角', '觀眾'], a: 0, y: '主星是主角，小星星是配角。', n: '它們會讓故事變得不一樣。' }, { q: '火星的個性是……', c: 'c2', o: ['動作快、熱得快', '安安靜靜看書'], a: 0, y: '像火一樣，一下就燒起來。', n: '它是「火」喔。' }]),
  zsMeet('認識四張貼紙', '出生的那一年，會送給四顆星各一張貼紙，叫「四化」。貼紙會讓星星變得特別！', [...zsHua], h => `<div class="em xl">${FHUA[h][0]}</div><h3>化${h}</h3><p class="ftag">${FHUA[h][1]}</p><p>${ZSHM[h]}</p>`, zsHx, { g: 'g4', take: '祿是順一點，權是很投入，科是被看見，忌是多費心。' }),
  zsPick('哪一年給哪些貼紙？', '每一年都有一個「天干」：甲乙丙丁戊己庚辛壬癸，10 個字輪流。西元年的最後一個數字，就能查出來！', () => [2014, 2026, ...fShuf([2015, 2017, 2020, 2023]).slice(0, 2)].map(y => { const a = +ZSGAN.indexOf(ZSGAN[y % 10]), o = [a, ...fShuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a)).slice(0, 2)]; return { q: `${y} 年的天干是哪一個？`, top: `<div class="zsgan">${[...ZSGAN].map((g, i) => `<span class="${i === a ? 'on' : ''}"><b>${i}</b>${g}</span>`).join('')}</div>`, c: 'c3', o: o.map(i => ZSGAN[i]), a: 0, y: `${y} 的最後一個數字是 ${y % 10}，對到「${ZSGAN[a]}」。`, n: `最後一個數字是 ${y % 10}，在表上找找看。` }; }), { take: '尾數 4 是甲、5 是乙、6 是丙，一路排下去。', more: ['要小心過年前後', '<p>紫微斗數用農曆的年。一月、二月出生的人，如果還沒過農曆新年，要算前一年。</p>'] }),
  zsTap('幫小星貼貼紙', '小星是「甲」年生的。甲年的口訣是「甲廉破武陽」：祿給廉貞、權給破軍、科給武曲、忌給太陽。', () => { const c = zsMe(), S4 = c.hua.map((h, i) => [h.p.z, zsIn(h.p, { hua: c.hua.slice(0, i + 1) }), `${h.n}貼上化${h.h}`]); return [{ q: '照順序，把四張貼紙貼上去！', p: S4, pre: z => ({ h: zsIn(c.byZ(z)) }), mid: d => { const h = c.hua[d.g.length]; return h ? `${`<span class="em">${FHUA[h.h][0]}</span>`}<b>化${h.h}</b><small>給${h.n}</small>` : '<b>貼好了！</b>'; }, y: '四張都貼好了！', n: k => `找一找「${c.hua[k].n}」在哪一格。` }]; }, { take: '貼紙貼在哪一宮，那件事就會特別明顯。', more: ['十個天干的貼紙表', `<table class="zstab"><tr><th>年</th><th>祿</th><th>權</th><th>科</th><th>忌</th></tr>${[...FTE.GAN].map((g, i) => `<tr><td><b>${g}</b></td>${zsHuaOf(i).map(n => `<td>${n}</td>`).join('')}</tr>`).join('')}</table>`] }),
  zsPick('讀一讀貼紙', '貼紙加上房間，又是一句話。', () => { const c = zsMe(); return c.hua.map((h, i) => { const o = [i, ...fShuf([0, 1, 2, 3].filter(x => x !== i)).slice(0, 1)]; return { q: `${h.n}化${h.h}，在小星的${zsPG(h.p.n)}`, top: `<div class="em xl">${FHUA[h.h][0]}</div>`, o: o.map(k => fDot(FXHP[h.p.i][k])), a: 0, y: `化${h.h}是「${FHUA[h.h][1]}」，${zsPG(h.p.n)}講的是${FPAL[h.p.n][0]}。`, n: `化${h.h}的意思是「${FHUA[h.h][1]}」，哪一句比較像？` }; }); }, { take: '化忌不是「倒楣」。它說的是「你很在意這件事」，在意的事，慢慢做反而會做得很好。' }),
  zsPick('老師們說的不一樣', '有些地方，不同門派的老師說法不同。遇到了怎麼辦？', [
    { q: '庚年出生的人，查到兩種貼紙表。怎麼想比較好？', top: '<table class="zstab"><tr><th>庚年</th><th>祿</th><th>權</th><th>科</th><th>忌</th></tr><tr><td>說法一</td><td>太陽</td><td>武曲</td><td>太陰</td><td>天同</td></tr><tr><td>說法二</td><td>太陽</td><td>武曲</td><td>天同</td><td>太陰</td></tr></table>', o: ['兩種都有人用，知道自己看的是哪一種就好', '其中一種一定是騙人的'], a: 0, y: '古書抄來抄去，傳下來就有不同版本。學的時候選一種，不要混著看。', n: '這是流傳很久的東西，可能有不同版本喔。' }],
    { take: '這裡用的是說法一，跟大部分台灣的排盤程式一樣。', more: ['還有哪些地方不一樣？', '<ul><li><b>庚年：</b>除了上面兩種，還有人用天府或天相。</li><li><b>壬年：</b>化科有人給左輔，也有人給天府。《紫微斗數全書》寫的是「壬梁紫府武」。</li><li><b>看法：</b>「三合派」多看四格一起的星星，「飛星派」多看貼紙飛來飛去。</li></ul><p>算法不同，結果就不同。這也提醒我們，命盤不是標準答案。</p>'] })
];
function zsHuaOf(g) { return FTE.huaAt(zsMe(), g).map(x => x.n); }

/* ---------- 第 11 課：四格一起看 ---------- */
const ZSOPP = { 命宮: '我自己和外面的世界，互相影響', 兄弟: '家裡的同伴和外面的朋友', 夫妻: '搭檔和我的學習、工作', 子女: '我的作品和我的家', 財帛: '我的東西和我的心情', 疾厄: '我的作息和照顧我的長輩' };
ZSTEP.Z11 = [
  zsWarm([{ q: '「化科」貼紙是什麼意思？', c: 'c3', o: ['被看見', '多費心', '順一點'], a: 0, y: '像拿到獎狀，容易被看見。', n: '「科」是考試、名聲。' }, { q: '空宮要去看哪裡？', c: 'c2', o: ['對面那一格', '旁邊那一格'], a: 0, y: '對面！今天就要多學幾個方向。', n: '穿過正中間。' }]),
  zsTap('對面是一對', '每一宮都有一個對面，兩件事常常會互相影響，叫「對宮」。', () => ['命宮', '夫妻', '財帛'].map(n => { const c = zsMe(), p = c.pals.find(x => x.n === n), q = c.pals[(p.i + 6) % 12]; return { q: `${zsPG(n)}的對面是哪一宮？`, p: [[q.z, zsRm(q.n)]], pre: z => ({ h: zsRm(c.byZ(z).n), c: z === p.z ? 'me' : '' }), mid: '<small>穿過正中間</small>', y: `${zsPG(n)}和${zsPG(q.n)}：${ZSOPP[n]}。`, n: '從黃色那一格，直直穿過中間。' }; }), { take: '心情（福德）不好的時候，容易亂買東西（財帛）。你看，對面真的會互相影響！', more: ['六對好朋友', `<table class="zstab">${Object.entries(ZSOPP).map(([n, t]) => `<tr><td><b>${zsPG(n)}</b></td><td><b>${zsPG(FTE.PAL[FTE.PAL.indexOf(n) + 6])}</b></td><td>${t}</td></tr>`).join('')}</table>`] }),
  zsTap('三角形的好隊友', '從一格開始，往前數 4 格、往後數 4 格，三格連起來是一個大三角形，叫「三合」。', () => ['命宮', '夫妻'].map(n => { const c = zsMe(), p = c.pals.find(x => x.n === n), a = c.pals[(p.i + 4) % 12], b = c.pals[(p.i + 8) % 12]; return { q: `${zsPG(n)}的兩個隊友在哪裡？`, any: 1, p: [a, b].map(x => [x.z, zsRm(x.n), `找到${zsPG(x.n)}了，還有一個`]), pre: z => ({ h: zsRm(c.byZ(z).n), c: z === p.z ? 'me' : '' }), mid: d => `<small>隔 3 格，<br>找第 4 格</small><b>${d.g.length}／2</b>`, y: n === '命宮' ? '命宮、財帛宮、官祿宮是一組：我是誰、我有什麼、我做什麼。' : `${zsPG(n)}、${zsPG(a.n)}、${zsPG(b.n)}是一組。`, n: '從黃色下一格開始數 1、2、3、4。' }; }), { take: '自己、對面、兩個隊友，加起來四格，就叫「三方四正」。' }),
  zsTap('四格一起讀小星', '現在來讀小星的「三方四正」。四格都點開，看看它們合起來說什麼！', () => { const c = zsMe(), L = [0, 6, 4, 8].map(i => c.pals[i]); return [{ q: '點開命宮、對面，還有兩個隊友。', any: 1, p: L.map(p => [p.z, zsIn(p), `${zsPG(p.n)}的${p.main.join('、')}：${p.main.map(s => zsLine(s, p.n)).join('')}`]), pre: z => { const p = c.byZ(z); return { h: `<span class="pn">${zsPN(p.n)}</span>`, c: p.i ? L.includes(p) ? '' : 'fade' : 'me' }; }, mid: d => `<b>${d.g.length}／4</b>`, y: '小星喜歡嘗試（貪狼）、做事有衝勁（七殺）、會改造東西（破軍），到外面還很有架勢（紫微）。適合自己闖一闖！', n: '命宮、遷移、財帛、官祿，就是這四格。' }]; }, { take: '單看一格像看一張照片，四格一起看，像看一段影片。', more: ['常聽到的組合', '<ul><li><b>殺破狼：</b>七殺、破軍、貪狼永遠在同一個三角形上。愛變化、愛闖。小星就是！</li><li><b>機月同梁：</b>天機、太陰、天同、天梁。細心、穩定、會照顧人。</li><li><b>紫府廉武相：</b>紫微、天府、廉貞、武曲、天相。有條理、會管事。</li><li><b>巨日：</b>巨門和太陽。愛說話、愛分享。</li></ul><p>每一種組合都有拿手的事，沒有哪一種比較高級。</p>'] }),
  zsPick('想一想', '最後兩題！', [
    { q: '小星想知道讀書的事，應該看哪裡？', o: ['先看官祿宮，再看對面和兩個隊友', '只看官祿宮一格就下結論'], a: 0, y: '先看主要的那一格，再參考另外三格。', n: '今天學的是「幾格」一起看？' },
    { q: '四格的說法好像互相矛盾，怎麼辦？', o: ['人本來就有很多樣子，看情況用', '一定是算錯了'], a: 0, y: '你在家和在學校，是不是也有點不一樣？', n: '你有沒有時候安靜、有時候很吵？' }],
    { take: '會看三方四正，就像大人那樣讀命盤了！' })
];

/* ---------- 第 12 課：時間走到哪一格 ---------- */
const zsAge = p => `${p.i < 8 ? `<b>${p.age[0]}～${p.age[1]}</b>` : ''}<span class="pn">${zsPN(p.n)}</span>`;
ZSTEP.Z12 = [
  zsWarm([{ q: '「三方四正」一共看幾格？', c: 'c3', o: ['4 格', '3 格', '12 格'], a: 0, y: '自己、對面、兩個隊友，共 4 格。', n: '三方加上自己。' }, { q: '小星是什麼局？', c: 'c3', o: ['土五局', '水二局', '火六局'], a: 0, y: '土五局，數字是 5。等一下就會用到這個 5！', n: '排紫微的時候，局數是 5。' }]),
  zsTap('大限：十年走一格', '人生像一段旅行，在每個房間住十年，這叫「大限」。從命宮出發，局數是幾，就從幾歲開始。', () => { const c = zsMe(); return [{ q: '小星是土五局，5 歲從命宮出發，往兄弟宮那邊走！', p: [0, 1, 2, 3].map(i => [c.pals[i].z, zsAge(c.pals[i]), `${c.pals[i].age[0]} 到 ${c.pals[i].age[1]} 歲，住在${zsPG(c.pals[i].n)}`]), pre: z => ({ h: `<span class="pn">${zsPN(c.byZ(z).n)}</span>`, c: c.byZ(z).i ? '' : 'me' }), mid: d => (d.dn ? '<b>40 年</b><small>走了四格</small>' : `<small>第 ${d.g.length + 1} 個</small><b>十年</b>`), y: '5 到 14 歲在命宮，15 到 24 歲在兄弟宮，一格一格走下去。', n: k => (k ? '往兄弟、夫妻、子女的方向走。' : '從命宮出發，就是黃色那一格。') }]; }, { take: '住在哪一宮，那十年就常常遇到那個主題。', more: ['往哪邊走，怎麼決定？', '<p>古時候的規則：陽年（甲丙戊庚壬）出生的男生、陰年（乙丁己辛癸）出生的女生，順時針走；另外兩種逆時針走。小星是甲年的女生，所以逆時針。</p><p>歲數用「虛歲」：出生那天就算 1 歲，每過一個農曆新年加 1 歲。</p><p>這裡也有不同說法。《紫微斗數全書》是從命宮的「隔壁」開始算，現在大部分的排盤從命宮開始。</p>'] }),
  zsTap('小星現在住哪裡？', '看著表，找出小星那時候住在哪一格！', () => { const c = zsMe(), at = a => c.pals.find(p => p.age[0] <= a && a <= p.age[1]); return [12, 18, 30].map(a => { const p = at(a); return { q: `小星虛歲 ${a} 歲，大限在哪一宮？`, p: [[p.z, zsAge(p)]], pre: z => ({ h: zsAge(c.byZ(z)) }), mid: `<small>虛歲</small><b>${a} 歲</b>`, y: `在${zsPG(p.n)}。${FPAL[p.n][3]}`, n: `找一找，哪一格的數字包住 ${a}？` }; }); }, { take: '大限說的是「主題」，不是「一定會發生的事」。就像這學期的主題是游泳，會不會游，還是看你有沒有練習。' }),
  zsTap('流年：一年走一格', '每一年也有自己的格子，叫「流年」。那一年是什麼動物，就看那個地支！', () => { const c = zsMe(); return [[2026, 6], [2027, 7], [2028, 8]].map(([y, z]) => ({ q: `${y} 年是${ZSZ[z][0]}年，流年在哪一格？`, p: [[z, zsAni(z) + `<span class="pn">${zsPN(c.byZ(z).n)}</span>`]], pre: w => ({ h: `${zsBr(w)}<span class="pn">${zsPN(c.byZ(w).n)}</span>` }), mid: `<span class="em">${ZSZ[z][1]}</span><b>${y}</b>`, y: `${ZSZ[z][0]}年看「${FTE.ZHI[z]}」。小星的這一格是${zsPG(c.byZ(z).n)}：${FPAL[c.byZ(z).n][3]}`, n: `${ZSZ[z][0]}的地支是「${FTE.ZHI[z]}」。` })); }, { take: '一年走一格，12 年走完一圈，跟十二生肖一樣。', more: ['流年也有貼紙', '<p>每一年的天干，也會再送出四張貼紙。例如 2026 年是丙年：天同化祿、天機化權、文昌化科、廉貞化忌。這是全部的人都一樣的。</p><p>命運好好玩的「流年」頁，會幫你算好。</p>'] }),
  zsPick('想一想', '最後兩題！', [
    { q: '2026 年，每個人的流年都在「午」這一格。大家的主題會一樣嗎？', o: ['不一樣，每個人的「午」是不同的宮', '一樣，因為格子一樣'], a: 0, y: '格子的名字一樣，可是住在那裡的宮和星星不同。', n: '「午」這一格，在你的命盤上是哪一宮？每個人都一樣嗎？' },
    { q: '今年走到官祿宮，可以怎麼做？', o: ['訂一個做得到的學習目標', '坐著等成績變好'], a: 0, y: '把它當成今年的小主題，自己動手做最有用。', n: '主題要靠誰來完成？' }],
    { take: '大限像十年的季節，流年像今年的天氣。看了天氣預報，還是要自己決定去哪裡玩！' })
];

/* ---------- 第 13 課：命盤小偵探 ---------- */
/* 阿樹也是編出來的人物：農曆癸巳年一月初六午時 */
let zsTreeC = null; const zsTree = () => zsTreeC || (zsTreeC = FTE.ziwei({ sex: 'm' }, { jDay: FTE.jdn(2013, 2, 15), hz: 6 }, 6));
ZSTEP.Z13 = [
  zsPick('讀命盤的順序', '來了一張新的命盤，是阿樹的！先想想，偵探要照什麼順序看？', [
    { q: '第一步看什麼？', c: 'c2', o: ['命宮的主星', '最後面的小星星'], a: 0, y: '先看命宮，那是主角。', n: '「我自己」是哪一格？' },
    { q: '看完命宮，接著看什麼？', c: 'c2', o: ['三方四正', '隨便挑一格'], a: 0, y: '對面和兩個隊友，一起看。', n: '第 11 課學的那四格。' },
    { q: '再來看什麼，可以知道哪裡特別明顯？', c: 'c2', o: ['四張貼紙', '格子的顏色'], a: 0, y: '祿、權、科、忌貼在哪裡，那裡就特別明顯。', n: '出生那一年送的禮物。' }], { take: '命宮、三方四正、四化，最後才看小星星和時間。記住這個順序，就不會眼花。' }),
  zsTap('六個線索', '開始辦案！阿樹是癸年、午時出生的男生。照線索，在他的命盤上找出來！', () => { const c = zsTree(), P = n => c.pals.find(p => p.n === n), I = p => zsIn(p, { hua: c.hua, aux: 1 }), pre = z => ({ h: I(c.byZ(z)), c: c.byZ(z).i ? '' : 'me' }), q = (q, p, y, n) => ({ q, p: [[p.z, I(p)]], pre, mid: '<b>阿樹</b><small>黃色是命宮</small>', y, n }), op = c.pals[6], hu = h => c.hua.find(x => x.h === h);
    return [q('線索一：阿樹的命宮是空的！要借哪一格來看？', op, `借遷移宮的${op.main.join('和')}：${op.main.map(s => zsLine(s, '命宮')).join('')}`, '空宮就看對面。'),
      q('線索二：想知道他怎麼讀書，看哪一格？', P('官祿'), `官祿宮是${P('官祿').main}：${zsLine(P('官祿').main[0], '官祿')}`, '找「官祿」。'),
      q('線索三：他和朋友怎麼相處？', P('僕役'), `交友宮是${P('僕役').main}：${zsLine(P('僕役').main[0], '僕役')}`, '找「交友」。'),
      q('線索四：找出「祿」的貼紙，哪一格比較順？', hu('祿').p, `${hu('祿').n}化祿在${zsPG(hu('祿').p.n)}：${fDot(FXHP[hu('祿').p.i][0])}`, '綠色的「祿」字。'),
      q('線索五：找出「忌」的貼紙，他會多花心思在哪裡？', hu('忌').p, `${hu('忌').n}化忌在${zsPG(hu('忌').p.n)}：${fDot(FXHP[hu('忌').p.i][3])}`, '紫色的「忌」字。'),
      q('線索六：馬年的時候，流年在哪一格？', c.byZ(6), `馬年看「午」，是${zsPG(c.byZ(6).n)}：${FPAL[c.byZ(6).n][3]}`, '上面那一排，左邊數來第二格就是「午」。')]; }, { take: '六個線索全部解開了！你會讀命盤了。' }),
  zsPick('說給阿樹聽', '偵探要怎麼把結果說給阿樹聽，最有幫助？', [
    { q: '命宮借到天機和太陰，可以說……', o: ['「你腦筋動得快，又很細心，可以把點子寫下來」', '「你想太多了，這是你的命」'], a: 0, y: '說優點，再加一個做得到的小建議。', n: '哪一句聽了會開心，又知道可以做什麼？' },
    { q: '阿樹問：「我以後會當什麼？」', o: ['「命盤沒辦法決定，你想試試什麼？」', '「命盤說你一定會當老師」'], a: 0, y: '未來是走出來的，不是算出來的。', n: '誰可以決定阿樹的未來？' }],
    { take: '好的偵探說話溫柔、不嚇人，而且會留下選擇。' }),
  zsPick('真的準嗎？', '最後，來想一個很重要的問題。', [
    { q: '「你有時候喜歡熱鬧，有時候想要安靜。」這句話準不準？', o: ['放在誰身上都很像', '只有我是這樣'], a: 0, y: '這叫「巴納姆效應」：說得很寬的話，大家都覺得在說自己。', n: '問問旁邊的人，他是不是也這樣？' },
    { q: '同一天、同一個時辰出生的兩個人，命盤一模一樣。他們的人生會一樣嗎？', o: ['不會，家庭、朋友和自己的選擇都不同', '會，每件事都一樣'], a: 0, y: '一樣的命盤，過出不一樣的人生。因為過日子的人是你！', n: '想想雙胞胎，他們什麼事都一樣嗎？' },
    { q: '學會看命盤，最好的用法是？', o: ['當成聊天和認識自己的遊戲', '用來決定要跟誰當朋友'], a: 0, y: '看著命盤聊聊「你覺得像不像」，就是最好玩的用法。', n: '哪一種不會傷害別人？' }],
    { take: '13 課全部完成，恭喜畢業！現在，去看看自己的命盤吧。' })
];

/* ---------- 星星圖鑑 ---------- */
let zsBk = 'zg';
FVIEW.zg = () => {
  zsBd1 = 0;
  zsBk = 'zg'; const G = (t, a, h) => `<div class="fcard"><h3>${t}</h3><p class="fsub">${a}</p>${h}</div>`, st = L => `<div class="zsg g4">${L.map(n => `<button data-zs="cd:${n}">${zsStTile(n)}</button>`).join('')}</div>`;
  return fTop('🃏 星星圖鑑', 'zl') + G('👑 紫微家', '6 顆，命盤上逆時針站。點一張看看。', st(ZSA)) + G('🏛️ 天府家', '8 顆，命盤上順時針站。', st(ZSB)) + G('🏘️ 12 宮', '12 個房間，12 件事。', `<div class="zsg g4">${FTE.PAL.map(n => `<button data-zs="cd:${n}">${zsRm(n)}</button>`).join('')}</div>`) + G('✨ 小星星', '14 顆配角。', `<div class="zsg g4">${zsXs.map(n => `<button data-zs="cd:${n}">${zsXt(n)}</button>`).join('')}</div>`) + G('🍀 四張貼紙', '出生那一年送的禮物。', `<div class="zsg g4">${[...zsHua].map(h => `<button data-zs="cd:化${h}">${zsHx(h)}</button>`).join('')}</div>`) + fFoot;
};
const zsAll = () => [...ZSA, ...ZSB, ...FTE.PAL, ...zsXs, ...[...zsHua].map(h => '化' + h)];
FVIEW.zc = n => {
  const A = zsAll(), i = A.indexOf(n); if (i < 0) return FVIEW.zg(); let h = '';
  if (ZSS[n]) { const x = FXZW[n]; h = `<div class="fcard ftype">${zsStBig(n)}<h4>👍 拿手的事</h4><ul>${x.good.map(t => `<li>${t}</li>`).join('')}</ul><h4>🌱 可以練習</h4><ul>${x.watch.map(t => `<li>${t}</li>`).join('')}</ul><h4>🏠 生活小例子</h4><p class="zsl">${x.ex}</p></div><div class="fcard"><h3>${n}住進不同的房間</h3>${FTE.PAL.map(p => fDl(`${FPAL[p][1]} ${zsPG(p)}`, zsLine(n, p))).join('')}</div>`; }
  else if (FPAL[n]) h = `<div class="fcard ftype">${zsRmBig(n)}<p class="ftip">時間走到這裡：${FPAL[n][3]}</p></div><div class="fcard"><h3>誰住在${zsPG(n)}？</h3>${FTE.ZW.map(s => `<div class="zsrow">${zsFig(s)}<p><b>${s}</b>${zsLine(s, n)}</p></div>`).join('')}</div>`;
  else if (ZSX[n]) h = `<div class="fcard ftype"><div class="em xl">${ZSX[n][0]}</div><h3>${n}</h3><p class="ftag">${ZSX[n][2]}</p><p>${fDot(FAUX[n])}</p><p class="fsub">${ZSXK[ZSX[n][1]].join('。')}。</p></div>`;
  else { const k = n[1]; h = `<div class="fcard ftype"><div class="em xl">${FHUA[k][0]}</div><h3>${n}</h3><p class="ftag">${FHUA[k][1]}</p><p>${ZSHM[k]}</p></div><div class="fcard"><h3>${n}貼在不同的房間</h3>${FTE.PAL.map((p, j) => fDl(`${FPAL[p][1]} ${zsPG(p)}`, fDot(FXHP[j][zsHua.indexOf(k)]))).join('')}</div>`; }
  return fTop('🃏 ' + (FPAL[n] ? zsPG(n) : n), 'zg') + h + `<div class="frow"><button class="fbtn b2" data-zs="cd:${A[(i - 1 + A.length) % A.length]}">⬅️ 上一張</button><button class="fbtn b2" data-zs="cd:${A[(i + 1) % A.length]}">下一張 ➡️</button></div>` + fFoot;
};
ZSCMD.cd = n => { S.tap(); fGoTo('zc:' + n); zsTop(); };

/* ---------- 名詞小字典 ---------- */
FVIEW.zw = () => fTop('📖 名詞小字典', 'zl') + `<div class="fcard"><p>看到不懂的詞，就來這裡找。</p>${ZSW.map(([w, z, t, k]) => `<div class="zswd"><h4>${zsZ(w, z)}</h4><p>${t}</p><button class="fln" data-zs="go:${k}">第 ${zsNo1(k)} 課有教 ›</button></div>`).join('')}</div>` + fFoot;

/* ---------- 看我的命盤：一步一步讀 ---------- */
/* 只用命運好好玩現在選到的那個人（fMe），這裡不存任何生日或命盤 */
FWHO.push('zm'); let zsG = 0, zsBd1 = 0;
function zsHome() { const v = zsBd1 ? 'zm' : 'all'; zsBd1 = 0; return v; } // 填完生日要去哪一頁（fam.js 會問）
const ZSGD = [
  ['🙂', '先找主角：命宮', c => [0], c => { const e = !c.pals[0].main.length; return `<p>黃色的是命宮，就是「我自己」。${e ? `這一格沒有主星，所以看對面遷移宮的${c.pals[6].main.join('、')}。` : `這裡住著${c.pals[0].main.join('和')}。`}</p>` + fZwBody(c, 0); }, 'Z6'],
  ['🔺', '四格一起看', c => [0, 6, 4, 8], c => `<p>命宮、對面的遷移宮，還有財帛宮和官祿宮。這四格合起來，最能看出你的樣子。</p>` + [6, 4, 8].map(i => fDl(`${FPAL[c.pals[i].n][1]} ${zsPG(c.pals[i].n)}`, zsWhoAt(c, i).map(s => zsLine(s, c.pals[i].n)).join(''))).join(''), 'Z11'],
  ['🎒', '我怎麼學習', c => [8], c => fZwBody(c, 8), 'Z3'], ['👥', '我和朋友', c => [7, 1], c => [7, 1].map(i => `<h4>${zsPG(c.pals[i].n)}</h4>` + fZwBody(c, i)).join(''), 'Z3'],
  ['🎈', '我怎麼讓自己開心', c => [10], c => fZwBody(c, 10), 'Z3'],
  ['🍀', '四張貼紙貼在哪裡', c => c.hua.filter(h => h.p).map(h => h.p.i), c => `<p>你是${FTE.GAN[c.yp.g]}年生的，四張貼紙貼在這裡：</p>` + c.hua.filter(h => h.p).map(h => fDl(`${FHUA[h.h][0]} ${h.n}化${h.h}，在${zsPG(h.p.n)}`, fDot(FXHP[h.p.i][zsHua.indexOf(h.h)]))).join(''), 'Z10'],
  ['🚶', '長大以後：身宮', c => [c.pals.find(p => p.body).i], c => { const p = c.pals.find(p => p.body); return `<p>身宮和${zsPG(p.n)}在同一格。${FXBODY[p.n]}</p>`; }, 'Z7'],
  ['🪜', '時間走到哪裡', c => { const n = zsNow(c); return [n.y.i, ...(n.d ? [n.d.i] : [])]; }, c => { const n = zsNow(c); return fDl(`📅 ${n.Y} 年流年，在${zsPG(n.y.n)}`, FPAL[n.y.n][3]) + (n.d ? fDl(`🪜 大限在${zsPG(n.d.n)}，虛歲 ${n.d.age[0]} 到 ${n.d.age[1]} 歲`, `這十年常遇到的主題是「${FPAL[n.d.n][0]}」。`) : c.pals[0].age ? `<p>大限從虛歲 ${c.pals[0].age[0]} 歲開始，還沒走到第一格，先看命宮就好。</p>` : '<p>大限往哪邊走，要先選排法。在「紫微斗數」那一頁的最下面可以選。</p>'); }, 'Z12']
];
const zsWhoAt = (c, i) => (c.pals[i].main.length ? c.pals[i].main : c.pals[(i + 6) % 12].main);
const zsNow = c => { const t = new Date(Date.now() + 288e5), L = FTE.lunar(FTE.jdn(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate())), Y = L ? L.y : t.getUTCFullYear(), a = Y - c.L.y + 1; return { Y, y: FTE.zwFlow(c, Y, 1).year, d: c.pals[0].age ? c.pals.find(p => p.age[0] <= a && a <= p.age[1]) : null }; };
FVIEW.zm = () => {
  const top = fTop('🔮 看我的命盤', 'zl'); if (!fMe) { zsG = 0; return top + `<div class="fcard fneed"><p>先輸入生日和時辰，再一步一步帶你讀自己的命盤。</p><button class="fbtn" data-zs="bd">✨ 輸入生日</button><p class="fsub">生日在這台裝置裡算。要不要記住，由你選。</p></div>` + fFoot; }
  const c = fCalc().zw; if (!c) return top + `<div class="fcard fneed"><p>看紫微命盤要知道出生的時辰。可以先問問家人，或到「紫微斗數」那一頁，把 12 個時辰都點點看。</p><button class="fbtn" data-fv="ziwei">🌌 打開紫微斗數</button></div>` + fFoot;
  zsG = Math.min(zsG, ZSGD.length - 1); const [e, t, on, body, k] = ZSGD[zsG], O = new Set(on(c)), last = zsG === ZSGD.length - 1;
  return top + `<div class="zsdots" aria-label="第 ${zsG + 1} 步，共 ${ZSGD.length} 步">${ZSGD.map((_, i) => `<i class="${i < zsG ? 'done' : i === zsG ? 'on' : ''}"></i>`).join('')}</div><div class="fcard zsst"><small>第 ${zsG + 1} 步，共 ${ZSGD.length} 步</small><h3>${e} ${t}</h3>${zsBd(z => { const p = c.byZ(z); return { h: zsIn(p, { hua: c.hua, aux: 1 }), c: (p.i ? '' : 'me ') + (O.has(p.i) ? 'sel' : 'fade') }; }, `<b>${FTE.gzName(c.yp)}年</b><small>農曆${c.L.leap ? '閏' : ''} ${c.L.m} 月 ${c.L.d} 日<br>${FTE.ZHI[c.hz]}時・${c.juN}</small>`)}<div class="zsrd">${body(c)}</div><button class="fln" data-zs="go:${k}">忘記了？第 ${zsNo1(k)} 課有教 ›</button><div class="frow">${zsG ? '<button class="fbtn b2" data-zs="gd:-1">⬅️ 上一步</button>' : ''}${last ? '<button class="fbtn" data-fv="ziwei">🌌 看完整的 12 宮</button>' : '<button class="fbtn" data-zs="gd:1">下一步 ➡️</button>'}</div></div><p class="fnote">這是用來聊天、認識自己的遊戲。覺得哪一句像、哪一句不像？跟家人說說看！</p>` + fFoot;
};
ZSCMD.bd = () => { zsBd1 = 1; hgBd1 = 0; nuBd1 = 0; const b = document.createElement('button'); b.dataset[fPid ? 'fa' : 'fv'] = fPid ? 'edit:' + fPid : 'form'; fClick({ target: b }); }; // 從這裡去填生日，填完就回到這裡
ZSCMD.gd = v => { S.tap(); zsG = Math.max(0, zsG + +v); fRender(); zsTop(); };
