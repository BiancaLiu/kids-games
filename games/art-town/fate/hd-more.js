/* 【fate/hd-more.js】人類圖學堂：第 8～13 課、圖鑑、名詞小字典、一步一步讀自己的人類圖 */
/* 13 個天體：[圖, 名字, 說什麼] */
const HGB = {
  Sun: ['☀️', '太陽', '最重要的一個，說的是你最亮的樣子。'], Earth: ['🌍', '地球', '永遠在太陽的正對面，說的是你怎麼站得穩。'], Moon: ['🌙', '月亮', '走得最快，說的是什麼會推著你動。'],
  NNode: ['🔼', '北交點', '月亮走的路和太陽走的路交叉的地方，不是真的星星。說的是你長大以後喜歡的環境。'], SNode: ['🔽', '南交點', '在北交點的正對面，也不是真的星星。說的是你小時候熟悉的環境。'],
  Mercury: ['✉️', '水星', '說的是你怎麼講話、怎麼跟別人分享。'], Venus: ['💐', '金星', '說的是你在乎什麼、喜歡什麼。'], Mars: ['🏃', '火星', '說的是還在長大、要慢慢學會用的力氣。'], Jupiter: ['🎈', '木星', '說的是你心裡的規則，照著做會越來越順。'], Saturn: ['🪐', '土星', '說的是要慢慢練習的功課。'],
  Uranus: ['💡', '天王星', '說的是你特別、跟別人不一樣的地方。'], Neptune: ['🔱', '海王星', '說的是還看不清楚、要慢慢發現的地方。'], Pluto: ['🌑', '冥王星', '說的是心裡很深的力量。']
};
const hgTw = ms => new Date(ms + 288e5), hgDay = ms => { const t = hgTw(ms); return `${t.getUTCMonth() + 1} 月 ${t.getUTCDate()} 日`; };
const hgSunAt = (ms, deg) => { const want = FTE.md(FTE.sunLon(ms) - deg, 360); let t = ms - deg * 1.0147 * 864e5; for (let i = 0; i < 8; i++) t += (FTE.md(want - FTE.sunLon(t) + 180, 360) - 180) / .98564736 * 864e5; return t; }; // 太陽往回走幾度的那一刻
/* 兩排數字：紅色出生前、黑色出生時 */
const hgTab = (hd, K = FTE.BODIES) => `<table class="hgnum"><tr><th class="d">出生前</th><th></th><th class="p">出生時</th></tr>${K.map(b => `<tr><td class="d">${hd.D[b].g}.${hd.D[b].l}</td><td>${HGB[b][0]} ${HGB[b][1]}</td><td class="p">${hd.P[b].g}.${hd.P[b].l}</td></tr>`).join('')}</table>`;

/* ---------- 第 8 課：天空的 64 格 ---------- */
HGSTEP.H8 = [
  hgWarm([{ q: '情緒燈和體力燈都亮著，要先聽誰的？', c: 'c2', o: ['情緒燈', '體力燈'], a: 0, y: '情緒燈排在第一個。', n: '順序是情緒、體力、直覺、決心、方向。' }, { q: '「閘門」一共有幾個？', c: 'c3', o: ['9 個', '36 個', '64 個'], keep: 1, a: 2, y: '64 個，跟易經的卦一樣多。', n: '9 是燈，36 是線。' }]),
  hgMeet('13 個天體', '人類圖要看 13 個天體在哪裡。一個一個認識！', Object.keys(HGB), k => `<div class="em xl">${HGB[k][0]}</div><h3>${HGB[k][1]}</h3><p>${HGB[k][2]}</p>`, k => `<span class="em">${HGB[k][0]}</span><b>${HGB[k][1]}</b>`, { g: 'g4', take: '太陽和地球最重要，再來是月亮。其他的像配角，說得比較小聲。' }),
  { t: '推著太陽走', o: '天空的一圈分成 64 格，一格就是一個閘門。推著太陽往前走，數數看，幾天會走到下一格？', init: d => { let t = Date.UTC(2026, 2, 1), g = FTE.gate(FTE.sunLon(t)).g; while (FTE.gate(FTE.sunLon(t)).g === g) t += 72e5; d.t = t; d.n = 0; d.c = 0; },
    h: d => { const L = FTE.sunLon(d.t), g = FTE.gate(L); return `${hgWheel(L)}<h3>${hgDay(d.t)}，太陽在第 ${g.g} 號</h3><p class="fpts hgone">${d.w || `這一格走了 ${d.n} 天。`}</p>${hg.ok ? '' : '<button class="fbtn b2" data-hg="d">☀️ 過一天</button>'}`; },
    bot: () => 'd',
    c: (d, a) => { if (a !== 'd' || hg.ok) return; const g = FTE.gate(FTE.sunLon(d.t)).g; d.t += 864e5; d.n++; d.w = ''; const g2 = FTE.gate(FTE.sunLon(d.t)).g; if (g2 !== g) { d.w = `走了 ${d.n} 天，進到第 ${g2} 號閘門了！`; d.n = 0; d.c++; if (d.c === 2) hgOk(); else S.ok(); } else S.tap(); },
    take: '太陽大約 6 天走一格，一年剛好走完 64 格。所以同一個禮拜出生的人，太陽常常在同一格。', more: ['為什麼號碼跳來跳去？', '<p>易經的 64 卦有很多種排法。人類圖用的是其中一種圓圈的排法，所以走到隔壁一格，號碼不一定是下一個數字。</p>'] },
  hgPick('地球在哪裡？', '地球永遠在太陽的正對面。看看輪盤，找出地球那一格！', () => fShuf([15, 75, 140, 200, 262, 330]).slice(0, 3).map(L => { const s = FTE.gate(L).g, e = FTE.gate(L + 180).g, W = FTE.WHEEL, i = W.indexOf(e); return { q: `太陽在第 ${s} 號，地球在第幾號？`, top: hgWheel(L, { earth: 'n', mid: ' ' }), c: 'c3', o: [e, W[(i + 16) % 64], W[(i + 52) % 64]].map(n => n + ' 號'), a: 0, y: `太陽 ${s} 號，地球 ${e} 號，永遠面對面。`, n: '順著虛線，穿過中間，走到對面去。' }; }), { take: '知道太陽，就知道地球。這兩個最重要的號碼，永遠是一對。' }),
  hgPick('誰走得快？', '每個天體走路的速度都不一樣。', [
    { q: '哪一個走得最快？', c: 'c3', o: ['🌙 月亮', '☀️ 太陽', '🌑 冥王星'], a: 0, y: '月亮大約 10 個小時就走一格！', n: '哪一個，每天晚上看起來都不一樣？' },
    { q: '哪一個走得最慢？', c: 'c3', o: ['🌑 冥王星', '☀️ 太陽', '🌙 月亮'], a: 0, y: '冥王星要好幾年才走一格，所以同班同學的冥王星常常在一樣的地方。', n: '它離太陽好遠好遠。' },
    { q: '一格裡面還會再分成幾小格？', c: 'c3', o: ['2 小格', '6 小格', '12 小格'], keep: 1, a: 1, y: '六小格，一小格叫一條「爻」。看到 13.5，就是第 13 號閘門、第 5 爻。', n: '易經的一個卦有幾條線？' }], { take: '月亮走得快，所以同一天出生的人，差幾個小時，圖也可能不一樣。' })
];

/* ---------- 第 9 課：兩個時間 ---------- */
HGSTEP.H9 = [
  hgWarm([{ q: '太陽走一格大約要幾天？', c: 'c3', o: ['1 天', '6 天', '30 天'], keep: 1, a: 1, y: '大約 6 天。', n: '上一課推著太陽走，數了幾天？' }, { q: '看到「13.5」，5 是什麼意思？', c: 'c2', o: ['第 5 爻', '第 5 顆燈'], a: 0, y: '點的前面是閘門，後面是爻。', n: '一格再分成六小格。' }]),
  { t: '太陽倒著走', o: '人類圖要看兩個時間。一個是出生那一刻，另一個要讓太陽倒著走 88 度。小星是 2 月 6 日出生的，幫他倒轉！', init: d => { d.n = 0; },
    h: d => { const b = HGME['小星'][1], t = d.n ? hgSunAt(b, d.n * 11) : b, L = FTE.sunLon(t), L0 = FTE.sunLon(b); return `${hgWheel(L, { arc: d.n ? [L, L0] : 0, mark: d.n ? [[L0, '👶', 98, 26]] : [], mid: ' ' })}<h3>${hgDay(t)}</h3><p class="fpts hgone">${d.n === 8 ? '到了！這是小星的第二個時間。' : d.n ? `已經倒走 ${d.n * 11} 度。` : '這是小星出生的那一刻。'}</p>${hg.ok ? '' : '<button class="fbtn b2" data-hg="r">⏪ 倒走 11 度</button>'}`; },
    bot: () => 'r', c: (d, a) => { if (a !== 'r' || hg.ok) return; S.tap(); d.n++; if (d.n === 8) hgOk(); },
    take: '倒走 88 度，大約是出生前三個月。那時候小星還在媽媽的肚子裡！', more: ['為什麼是 88 度？', '<p>這是發明的人規定的，他沒有拿出科學的證明。繞一圈是 360 度，88 度大約要走 88 天，會差個幾天，因為太陽看起來有時候走快一點，有時候走慢一點。</p>'] },
  hgSort('黑色和紅色', '兩個時間，寫成兩種顏色。黑色說的是自己知道的樣子，紅色說的是別人先發現的樣子。', [['p', '⚫ 黑色<br>自己知道的我'], ['d', '🔴 紅色<br>別人先發現的我']], () => fShuf([['我知道自己喜歡安安靜靜地看書。', 'p', '自己知道的，是黑色。'], ['朋友說：「你走路都會跳耶！」我都沒發現。', 'd', '別人先發現的，是紅色。'], ['我一直都想當第一個試的人。', 'p', '自己心裡知道，是黑色。'], ['阿嬤說：「你跟你爸爸小時候一模一樣。」', 'd', '別人看出來的，是紅色。'], ['我很清楚自己怕黑。', 'p', '自己很清楚，是黑色。'], ['老師說：「你一專心，就會咬嘴唇。」', 'd', '自己沒注意到，是紅色。']]), { no: '這件事是誰先知道的？自己，還是別人？', take: '黑色叫「個性」，用出生時算。紅色叫「設計」，用出生前算。兩個加起來才是一個人。' }),
  hgPick('看懂兩排數字', '這是小星的數字表。左邊紅色，右邊黑色。找找看！', [
    { q: '小星「出生時」的太陽，在哪一格？', top: hgTab(hgKid('小星'), ['Sun', 'Earth', 'Moon']), c: 'c3', o: ['13.5', '43.1', '7.5'], a: 0, y: '黑色的太陽是 13.5：第 13 號閘門，第 5 爻。', n: '出生時是黑色，在右邊那一排。' },
    { q: '小星「出生前」的太陽，在哪一格？', top: hgTab(hgKid('小星'), ['Sun', 'Earth', 'Moon']), c: 'c3', o: ['43.1', '13.5', '37.3'], a: 0, y: '紅色的太陽是 43.1：第 43 號閘門，第 1 爻。', n: '出生前是紅色，在左邊那一排。' },
    { q: '一個時間看 13 個天體，兩個時間一共有幾個數字？', c: 'c3', o: ['13 個', '26 個', '64 個'], keep: 1, a: 1, y: '13 加 13，一共 26 個數字。', n: '13 加 13 等於多少？' }], { take: '別人看到的人類圖，旁邊那兩排密密麻麻的數字，你看得懂了！', more: ['小星全部的 26 個數字', hgTab(hgKid('小星'))] })
];

/* ---------- 第 10 課：自己拼一張圖 ---------- */
HGSTEP.H10 = [
  { t: '放上數字', o: '開始拼小星的圖！點每一個天體，把它的兩個號碼放上去。黑色是出生時，紅色是出生前。', init: d => { d.s = []; d.k = null; },
    h: d => { const H = hgKid('小星'), g = {}; for (const b of d.s) { const p = H.P[b].g, q = H.D[b].g; g[p] = g[p] && g[p] !== 'P' ? 'B' : 'P'; g[q] = g[q] && g[q] !== 'D' ? 'B' : 'D'; } return `<p class="fpts hgone">${d.k ? `${HGB[d.k][1]}：黑色 ${H.P[d.k].g} 號，紅色 ${H.D[d.k].g} 號。` : '先點太陽。'}</p>${hgMap({ g, num: 1, size: 'mid' })}<div class="hgg g5 t">${FTE.BODIES.map(b => `<button data-hg="b:${b}" class="${d.k === b ? 'new' : d.s.includes(b) ? 'seen' : ''}"><span class="em">${HGB[b][0]}</span><b>${HGB[b][1]}</b></button>`).join('')}</div>`; },
    bot: d => 'b:' + FTE.BODIES.find(b => !d.s.includes(b)), c: (d, a, v) => { if (a !== 'b') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === 13 && !hg.ok) hgOk(); },
    take: '26 個號碼都放好了。有的號碼重複，所以小星一共有 20 個不同的閘門。黑紅相間的線，是兩種顏色都有。' },
  hgFind('找接通的線', '再來，找出兩頭都有顏色的線！', () => ({ on: hgKid('小星').gates, l: fShuf([[23, 43], [28, 38], [39, 55], [7, 31], [24, 61], [37, 40], [44, 26].sort((a, b) => a - b), [21, 45]]) }), { take: '一共三條線接通了，其他的都是半條線。' }),
  hgTap('點亮燈', '接通的線會變成黃色。把黃線兩邊的燈都點亮！', () => { const H = hgKid('小星'); return [{ q: '點亮五顆燈', any: 1, p: HGCK.filter(c => H.def.has(c)).map(c => [c, hgLn(c) + '亮了']), map: got => ({ on: got, g: hgGs(H), ch: H.ch }), y: '五顆燈都亮了，小星的圖完成！', n: '這顆燈旁邊沒有黃色的線。找找看黃線走到哪裡。' }]; }, { take: '數字、線、燈，三個步驟，一張人類圖就畫好了。' }),
  hgPick('看看是哪一型', '圖畫好了，最後來讀它！', () => { const H = hgKid('小星'), top = hgFull(H, { size: 'mid' }); return [
    { q: '小星的體力燈亮了嗎？', top, c: 'c2', keep: 1, o: ['亮了', '沒有亮'], a: 1, y: '體力燈是白的，沒有亮，所以不是生產者。', n: '電池圖案，在肚子的地方。' },
    { q: '有力氣的燈，有沒有一路接到說話燈？', top, c: 'c2', keep: 1, o: ['有接到', '沒有接到'], a: 1, y: '說話燈只接到想法燈，想法燈沒有力氣。', n: '順著說話燈的黃線走，走到哪一顆燈？' },
    { q: '所以小星是哪一型？', top, c: 'c3', o: ['投射者', '顯示者', '反映者'], a: 0, y: '小星是投射者，等別人來問，說的話最有用。', n: '有燈亮、體力燈沒亮、也沒接到說話燈。' },
    { q: '小星做決定，要聽誰的？', top, c: 'c2', o: ['情緒燈，等心情平靜', '體力燈，聽第一個反應'], a: 0, y: '情緒燈亮著，它第一個說話。', n: '順序的第一個是誰？它亮著嗎？' }]; }, { take: '你自己拼好一張人類圖，還讀懂了！電腦也是照這些步驟算的，只是算得比較快。' })
];

/* ---------- 第 11 課：六條爻、人生角色 ---------- */
const hgLBig = l => `<div class="em xl">${FHDLINE[l][0]}</div><h3>${l} 爻：${FHDLINE[l][1]}</h3><p class="ftag">${FHDLINE[l][2]}</p><p>住在 ${HGLN[l][1]}。他${HGLN[l][2]}。</p><p class="fsub">老師們叫它「${HGLN[l][0]}」。</p>`;
const hgLT = l => `<span class="em">${FHDLINE[l][0]}</span><b>${l} 爻 ${FHDLINE[l][1]}</b>`;
HGSTEP.H11 = [
  hgWarm([{ q: '拼人類圖，第一步做什麼？', c: 'c2', o: ['放上 26 個數字', '先把燈全部點亮'], a: 0, y: '先放數字，再找線，再點燈。', n: '要先有號碼，才知道哪條線接通。' }, { q: '紅色的數字，是什麼時候的？', c: 'c2', o: ['出生前', '長大以後'], a: 0, y: '出生前大約三個月。', n: '太陽倒著走 88 度。' }]),
  hgMeet('六層樓的房子', '一個閘門有六條爻，像一棟六層樓的房子，每一層住的人都不一樣。從 1 樓開始拜訪！', ['6', '5', '4', '3', '2', '1'], hgLBig, hgLT, { g: 'hs', bot: d => 'k:' + ['1', '2', '3', '4', '5', '6'].find(k => !d.s.includes(k)), take: '1 樓打地基，2 樓自己玩，3 樓試試看，4 樓交朋友，5 樓幫忙修，6 樓看得遠。', more: ['名字怎麼有一點嚇人？', '<p>老師們用的名字是「研究者、隱士、烈士、機會主義者、異端者、人生典範」。像「烈士」聽起來很可怕，其實是說「不怕失敗，一直試」。所以我們取了比較好懂的名字。</p>'] }),
  hgMem('翻牌配對', '把爻和它的特色配成一對。', () => [1, 2, 3, 4, 5, 6].map(l => [`<span class="em">${FHDLINE[l][0]}</span><small class="big">${l} 爻</small>`, `<small class="big">${FHDLINE[l][2]}</small>`, `${l} 爻是${FHDLINE[l][1]}，${FHDLINE[l][2]}。`]), { take: '看圖想故事，就會記得哪一層住了誰。' }),
  hgPick('兩個太陽', '「人生角色」就是兩個太陽的爻。先寫黑色的，再寫紅色的！', () => ['小星', '阿福', '小虎'].map(n => { const H = hgKid(n), [a, b] = [H.P.Sun.l, H.D.Sun.l], o = [`${a}/${b}`, `${b}/${a}`, `${a}/${a === 6 || b === 3 ? 4 : 3}`]; return { q: `${HGME[n][0]} ${n}的人生角色是什麼？`, top: hgTab(H, ['Sun']), c: 'c3', o, a: 0, y: `黑色太陽第 ${a} 爻，紅色太陽第 ${b} 爻，合起來是 ${a}/${b}。`, n: '看點後面的數字。先寫右邊黑色的，再寫左邊紅色的。' }; }), { take: '前面的數字，自己比較知道。後面的數字，常常是別人先發現。' }),
  hgPick('猜猜人生角色', '看看小故事，想想是哪兩層樓的人！', () => fShuf(Object.keys(FXPROF)).slice(0, 4).map(k => { const [a, b] = k.split('/'), L = fShuf(Object.keys(FXPROF).filter(x => !x.includes(a) && !x.includes(b))); return { q: `${FXPROF[k][0]}。${FXPROF[k][1]}`, c: 'c3', o: [k, ...L.slice(0, 2)].map(x => `<b>${x}</b><br><small>${x.split('/').map(l => FHDLINE[l][0]).join(' ')}</small>`), a: 0, y: `是 ${k}：${FHDLINE[a][1]}加上${FHDLINE[b][1]}。`, n: '看看圖案，哪一組比較像故事裡的人？' }; }), { take: '人生角色一共有 12 種。像演戲的角色，可是劇本是你自己寫的！', more: ['12 種人生角色', `<table class="hgtab">${Object.keys(FXPROF).map(k => `<tr><td><b>${k}</b></td><td>${FXPROF[k][0]}</td></tr>`).join('')}</table>`] })
];

/* ---------- 第 12 課：兩個人在一起 ---------- */
const hgPairQ = () => { // 小星有一半、只有一個人有另一半的線
  const A = hgKid('小星'), out = []; for (const c of FTE.CH) for (const [a, b] of [c, [c[1], c[0]]]) if (A.gates.has(a) && !A.gates.has(b)) { const w = hgKids.filter(n => n !== '小星' && hgKid(n).gates.has(b)); if (w.length === 1) out.push([c, a, b, w[0]]); }
  return fShuf(out).slice(0, 4).map(([c, a, b, w]) => ({ q: `小星有 ${a} 號，還少 ${b} 號。誰可以幫忙接通？`, top: hgWire(c, new Set([a])), c: 'c2', o: [w, ...fShuf(hgKids.filter(n => n !== '小星' && n !== w))].slice(0, 4).map(n => `<span class="em">${HGME[n][0]}</span><br><b>${n}</b><br><small>有 ${[...hgKid(n).gates].includes(b) ? b : [...hgKid(n).gates].filter(g => !A.gates.has(g) && g !== b)[n.charCodeAt(1) % 7]} 號</small>`), a: 0, y: `${w}有 ${b} 號！兩個人在一起，${hgLn(FTE.GC[c[0]])}和${hgLn(FTE.GC[c[1]])}就接通了。`, n: `找一找，誰有 ${b} 號？` }));
};
HGSTEP.H12 = [
  hgWarm([{ q: '只有一頭有閘門的線，叫什麼？', c: 'c2', o: ['半條線', '壞掉的線'], a: 0, y: '半條線，它在等另一半。', n: '第 4 課說過，它沒有壞。' }, { q: '人生角色 5/1，前面的 5 是哪一個太陽？', c: 'c2', o: ['黑色，出生時', '紅色，出生前'], a: 0, y: '先寫黑色，再寫紅色。', n: '前面的數字，自己比較知道。' }]),
  hgPick('找另一半', '小星身上有好幾條半條線。看看哪個朋友有另一半！', hgPairQ, { take: '你有一半，我有一半，在一起就接通了。老師們說，這像磁鐵互相吸住。' }),
  hgTap('兩張圖疊起來', '小星和阿福一起玩，兩張圖疊在一起。綠色是小星的，藍色是阿福的。', () => { const A = hgKid('小星'), B = hgKid('阿福'), g = {}; for (const n of A.gates) g[n] = '#3fa34d'; for (const n of B.gates) g[n] = g[n] ? '#8a5bd0' : '#2f8fe0'; const has = n => A.gates.has(n) || B.gates.has(n), ch = FTE.CH.filter(c => has(c[0]) && has(c[1])), on = new Set(ch.flatMap(c => c.map(n => FTE.GC[n]))), nw = HGCK.filter(c => on.has(c) && !A.def.has(c)); return [{ q: '小星自己有五顆燈。跟阿福在一起，多亮了哪兩顆？', any: 1, p: nw.map(c => [c, `${hgLn(c)}，是跟阿福在一起才亮的`]), map: got => ({ on: new Set([...A.def, ...got]), g, ch }), y: `${nw.map(hgLn).join('和')}亮了！人類圖的說法是，跟阿福在一起的時候，小星會比較有精神。`, n: '找還沒有亮，可是旁邊有黃線的燈。' }]; }, { take: '兩個人都有的線是紫色。分開以後，每個人又會變回自己的樣子。', more: ['新接通的線是哪幾條？', '<p>13 和 33：小星有 13 號，阿福有 33 號，方向燈和說話燈接通了。</p><p>32 和 54：小星有 32 號，阿福有 54 號，直覺燈和動力燈多了一條線。</p>'] }),
  hgSort('怎麼說比較好？', '知道朋友的圖以後，說話要小心。分分看！', [[1, '👍 可以這樣說'], [0, '✋ 先停一下']], () => fShuf([['「你心情亮亮的，我們等你平靜了再決定。」', 1, '懂得等朋友，很貼心。'], ['「你是反映者，所以不能當隊長。」', 0, '不可以用圖來限制別人。'], ['「跟你一起玩，我覺得好有精神！」', 1, '說出自己的感覺，朋友會很開心。'], ['「我們的圖不合，不要當朋友了。」', 0, '朋友合不合，要相處才知道。'], ['「你想先想一想，還是現在說？」', 1, '用問的，讓朋友自己選。'], ['「我知道你的生日，我要告訴全班。」', 0, '生日是別人的秘密，要先問過他。']]), { no: '如果有人這樣對你說，你會舒服嗎？', take: '先問、不限制、不說出去。這三件事，比圖還重要。' }),
  hgPick('想一想', '兩題小測驗！', [
    { q: '兩個人的圖一條線都沒接上，還可以當好朋友嗎？', o: ['當然可以', '不可以'], a: 0, y: '好朋友靠的是一起玩、互相幫忙，不是靠圖。', n: '你會因為一張圖，就不跟好朋友玩嗎？' },
    { q: '想看朋友的圖，要先做什麼？', o: ['先問他和他的爸爸媽媽可不可以', '偷偷去問他的生日'], a: 0, y: '生日和出生時間是個人資料，要先問過才可以。', n: '生日是誰的秘密？' }], { take: '可以跟家人一起看看彼此的圖，聊聊哪裡像、哪裡不像，會很好笑喔。' })
];

/* ---------- 第 13 課：小偵探 ---------- */
const HGFOR = ['你有時候喜歡熱鬧，有時候想要安靜。', '你有一些本事，還沒有完全拿出來用。', '別人說你做得好，你會很開心。', '你有時候會擔心，自己做得對不對。', '你不喜歡被管太多，喜歡有一點自由。', '你對朋友很好，可是也會想要自己的時間。'];
HGSTEP.H13 = [
  hgPick('讀圖的順序', '來了一張新的圖！先想想，偵探要照什麼順序讀？', [
    { q: '第一個看什麼？', c: 'c2', o: ['類型', '最小的號碼'], a: 0, y: '先看類型，知道他怎麼做最順。', n: '五個燈籠寶寶，先找他是哪一個。' },
    { q: '知道類型以後，再看什麼？', c: 'c2', o: ['內在權威', '圖的顏色漂不漂亮'], a: 0, y: '看哪一顆燈先說話，就知道怎麼做決定。', n: '怎麼開始，再來是怎麼決定。' },
    { q: '再來看什麼？', c: 'c2', o: ['亮的燈、接通的線和人生角色', '他住在哪裡'], a: 0, y: '最後才看小地方。', n: '哪一個是圖上看得到的？' }], { take: '類型、權威、燈和線，最後是人生角色。照順序就不會眼花。' }),
  hgPick('六個線索', '開始辦案！這是阿福的圖。解開六個線索！', () => { const H = hgKid('阿福'), top = hgFull(H, { num: 1, size: 'mid' }); return [
    { q: '線索一：阿福亮了幾顆燈？', top, c: 'c3', keep: 1, o: ['2 顆', '4 顆', '6 顆'], a: 1, y: '方向、體力、直覺、動力，一共四顆。', n: '數一數黃色的燈。' },
    { q: '線索二：他是哪一型？', top, c: 'c3', o: ['生產者', '顯示生產者', '投射者'], a: 0, y: '體力燈亮著，沒有接到說話燈，就是生產者。', n: '體力燈亮了。說話燈亮了嗎？' },
    { q: '線索三：他怎麼做最順？', top, o: ['等心裡「嗯！」一聲再做', '等將近一個月', '先說一聲就衝'], a: 0, y: '生產者等待回應，有感覺就會越做越有力。', n: '想想生產者的順路。' },
    { q: '線索四：他做決定，先聽哪一顆燈？', top, c: 'c2', o: ['體力燈', '直覺燈', '情緒燈', '方向燈'], a: 0, y: '情緒燈沒亮，第二個就是體力燈。', n: '順序是情緒、體力、直覺、決心、方向。' },
    { q: '線索五：2 號和 14 號接通了，這條線的本事是什麼？', top: hgWire([2, 14], new Set([2, 14])), o: [FHDCH['2-14'], FHDCH['33-13'] || FHDCH['13-33'], FHDCH['9-52']], a: 0, y: `這條線連著方向燈和體力燈：${FHDCH['2-14']}。`, n: '一邊是方向，一邊是體力。' },
    { q: '線索六：他的人生角色是什麼？', top: hgTab(H, ['Sun']), c: 'c3', o: ['4/1', '1/4', '4/4'], a: 0, y: `4/1，${FXPROF['4/1'][0]}。`, n: '先看黑色太陽的爻，再看紅色的。' }]; }, { take: '六個線索全部解開！你會讀人類圖了。' }),
  hgPick('說給阿福聽', '偵探要怎麼說，才會幫到阿福？', [
    { q: '阿福是生產者，可以跟他說……', o: ['「你做喜歡的事會很有精神，可以先問問自己想不想。」', '「你一輩子都要等，不可以自己開始。」'], a: 0, y: '說優點，再加一個可以試試看的小方法。', n: '哪一句聽了會開心？' },
    { q: '阿福問：「我長大會當什麼？」', o: ['「圖沒辦法決定，你想試試什麼？」', '「圖說你一定會當廚師。」'], a: 0, y: '未來是走出來的，不是算出來的。', n: '誰可以決定阿福的未來？' }], { take: '好的偵探說話溫柔、不嚇人，而且讓別人自己選。' }),
  { t: '神準實驗', o: '最後來做一個實驗！下面六句話，覺得像你就按「像我」，不像就按「不像」。', init: d => { d.n = 0; d.y = 0; },
    h: d => (d.n < 6 ? `<small>第 ${d.n + 1} 句，共 6 句</small><h3 class="hgsay">${HGFOR[d.n]}</h3><div class="hgopt c2"><button data-hg="v:1">👍 像我</button><button data-hg="v:0">👎 不像</button></div>` : `<div class="em xl">🎩</div><h3>你按了 ${d.y} 次「像我」</h3><p class="fpts">秘密是：這六句話不是用生日算的！每個人看到的都一模一樣。</p>`),
    bot: () => 'v:1', c: (d, a, v) => { if (a !== 'v' || d.n > 5) return; S.tap(); d.y += +v; d.n++; if (d.n === 6) hgOk(); },
    take: '很多人都會覺得好準，因為這些話放在誰身上都有一點像。這叫「巴納姆效應」。', more: ['真的有人做過這個實驗', '<p>1948 年，一位叫佛瑞的心理學老師，發給每個學生一張「你的個性分析」，請他們打分數。滿分 5 分，平均打了 4 分多。其實，每個人拿到的都是同一張。</p><p>所以聽到「好準喔」的時候，可以想一想：這句話，放在別人身上是不是也很像？</p>'] },
  hgPick('畢業考', '最後兩題！', [
    { q: '學會看人類圖，最好的用法是？', o: ['跟家人聊聊「你覺得像不像」', '決定要跟誰當朋友'], a: 0, y: '一起聊天、更認識彼此，就是最好的用法。', n: '哪一種不會讓別人難過？' },
    { q: '圖上說的跟你不一樣，怎麼辦？', o: ['沒關係，相信自己', '改變自己，變得跟圖一樣'], a: 0, y: '你比任何一張圖都還要豐富。', n: '誰最懂你？' }], { take: '13 課全部完成，恭喜畢業！現在，去看看自己的人類圖吧。' })
];

/* ---------- 圖鑑 ---------- */
/* 卡片代號：t類型、c中心、a權威、l爻、w通道、g閘門 */
const hgChK = FTE.CH.map(c => c.join('-')), hgAll = () => [...HGTK.map(k => 't' + k), ...HGCK.map(k => 'c' + k), ...HGA.map(x => 'a' + x[0]), ...[1, 2, 3, 4, 5, 6].map(l => 'l' + l), ...hgChK.map(k => 'w' + k), ...Array.from({ length: 64 }, (_, i) => 'g' + (i + 1))];
const hgChs = g => FTE.CH.filter(c => c.includes(g));
FVIEW.hg = () => {
  hgBd1 = 0; const G = (t, a, h) => `<div class="fcard"><h3>${t}</h3><p class="fsub">${a}</p>${h}</div>`, B = (k, h) => `<button data-hg="cd:${k}">${h}</button>`;
  return fTop('🃏 人類圖圖鑑', 'hl') + G('🏮 五種類型', '點一張看看。', `<div class="hgg g5">${HGTK.map(k => B('t' + k, hgTT(k))).join('')}</div>`) + G('💡 九顆燈', '九個中心，亮和沒亮都有說明。', `<div class="hgg">${HGCK.map(c => B('c' + c, hgCT(c))).join('')}</div>`) + G('🔔 七種做決定的方法', '老師們叫「內在權威」。', `<div class="hgg g4">${HGA.map(x => B('a' + x[0], hgAT(x[0]))).join('')}</div>`) + G('🏠 六條爻', '六層樓，住了六種人。', `<div class="hgg">${[1, 2, 3, 4, 5, 6].map(l => B('l' + l, hgLT(l))).join('')}</div>`)
    + G('🔗 36 條通道', '每一條線是一種本事。', `<div class="hgwl">${FTE.CH.map(c => B('w' + c.join('-'), `<b>${c.join('、')}</b><span>${HGC[FTE.GC[c[0]]][1]}${HGC[FTE.GC[c[1]]][1]}</span><small>${FHDCH[c.join('-')]}</small>`)).join('')}</div>`) + G('🚪 64 個閘門', '找找自己的號碼。', `<div class="hggl">${FXGATE.slice(1).map((t, i) => B('g' + (i + 1), `<b>${i + 1}</b><small>${HGC[FTE.GC[i + 1]][1]}</small>`)).join('')}</div>`) + fFoot;
};
const hgGrp = n => { const A = hgAll(); return A.filter(x => x[0] === n[0]); };
FVIEW.hc = n => {
  const A = n && hgAll().includes(n) ? hgGrp(n) : null; if (!A) return FVIEW.hg(); const i = A.indexOf(n), k = n.slice(1); let h = '', t = '';
  if (n[0] === 't') { const x = FXHD[k], f = FHD[k], s = HGT[k]; t = f[0]; h = `<div class="fcard ftype">${hgTBig(k)}<h4>👣 怎麼做最順：${s[0]}</h4><p class="hgl">${HGWAY[k]}</p><h4>👍 拿手的事</h4><ul>${x.good.map(v => `<li>${v}</li>`).join('')}</ul><h4>🌱 可以練習</h4><ul>${x.watch.map(v => `<li>${v}</li>`).join('')}</ul><h4>🏠 生活小例子</h4><p class="hgl">${x.ex}</p></div><div class="fcard"><h3>怎麼從圖上看出來？</h3><p>${HGQY[k]}</p>${hgFull(hgKid(s[6]), { size: 'mid' })}<p class="fsub">這是${s[6]}的圖。</p></div>`; }
  else if (n[0] === 'c') { t = hgLn(k); h = `<div class="fcard ftype">${hgCBig(k)}<h4>💡 燈亮著的時候</h4><p class="hgl">${FXCEN[k][0]}</p><h4>🤍 燈沒亮的時候</h4><p class="hgl">${FXCEN[k][1]}</p></div><div class="fcard"><h3>${t}在哪裡？</h3>${hgMap({ on: new Set([k]), wire: 0, size: 'mid' })}<p class="fsub">這顆燈上有 ${FTE.CEN[k].length} 個閘門：${FTE.CEN[k].slice().sort((a, b) => a - b).join('、')}。</p></div>`; }
  else if (n[0] === 'a') { t = hgAx(k)[1]; h = `<div class="fcard ftype">${hgABig(k)}</div>`; }
  else if (n[0] === 'l') { t = k + ' 爻'; h = `<div class="fcard ftype">${hgLBig(k)}</div><div class="fcard"><h3>有 ${k} 爻的人生角色</h3>${Object.keys(FXPROF).filter(p => p.includes(k)).map(p => fDl(p + '：' + FXPROF[p][0], FXPROF[p][1])).join('')}</div>`; }
  else if (n[0] === 'w') { const c = k.split('-').map(Number); t = '通道 ' + k; h = `<div class="fcard ftype">${hgWire(c, new Set(c))}<h3>${FHDCH[k]}</h3><h4>這個本事可以這樣用</h4><p class="hgl">${FXCH[k]}。</p><h4>兩頭的閘門是哪兩個？</h4>${c.map(g => fDl(`第 ${g} 號閘門`, `${FXGATE[g]}。`)).join('')}</div>`; }
  else { const g = +k, L = hgChs(g); t = `第 ${g} 號閘門`; h = `<div class="fcard ftype"><div class="hgbn">${g}</div><h3>${FXGATE[g]}</h3><p>這個閘門在${hgLn(FTE.GC[g])}上。</p><h4>它的另一半，還有接通以後的本事</h4>${L.map(c => fDl(`第 ${c[0] === g ? c[1] : c[0]} 號閘門`, `${FHDCH[c.join('-')]}。`)).join('')}</div>`; }
  return fTop('🃏 ' + t, 'hg') + h + `<div class="frow"><button class="fbtn b2" data-hg="cd:${A[(i - 1 + A.length) % A.length]}">⬅️ 上一張</button><button class="fbtn b2" data-hg="cd:${A[(i + 1) % A.length]}">下一張 ➡️</button></div>` + fFoot;
};
HGCMD.cd = n => { S.tap(); fGoTo('hc:' + n); hgTop(); };

/* ---------- 名詞小字典 ---------- */
FVIEW.hw = () => fTop('📖 名詞小字典', 'hl') + `<div class="fcard"><p>看到不懂的詞，就來這裡找。</p>${HGW.map(([w, z, t, k]) => `<div class="hgwd"><h4>${hgZ(w, z)}</h4><p>${t}</p><button class="fln" data-hg="go:${k}">第 ${hgNo1(k)} 課有教 ›</button></div>`).join('')}</div>` + fFoot;

/* ---------- 看我的人類圖：一步一步讀 ---------- */
/* 只用命運好好玩現在選到的那個人（fMe），這裡不存任何生日或圖 */
FWHO.push('hm'); let hgG = 0, hgBd1 = 0;
function hgHome() { const v = hgBd1 ? 'hm' : 'all'; hgBd1 = 0; return v; } // 填完生日要去哪一頁（fam.js 會問）
const HGGD = [
  ['🏮', '我是哪一型', H => `<div class="hgres">${hgFig(H.type)}</div><h3>${FHD[H.type][0]}</h3><p>${HGQY[H.type]}</p><p>${FHD[H.type][4]}</p>`, 'H5'],
  ['👣', '我怎麼做最順', H => `<p><b>${HGT[H.type][0]}：</b>${HGT[H.type][1]}。</p><p>${HGWAY[H.type]}</p>${fDl('😊 走得很順的時候，心裡的感覺', `${HGT[H.type][2]}。`)}${fDl('😣 好像卡住的時候，心裡的感覺', `${HGT[H.type][3]}。這時候停一下，換條路。`)}`, 'H6'],
  ['🔔', '我怎麼做決定', H => `<h3>${FHDAUTH[H.auth][0]} ${hgAx(H.auth)[1]}</h3><p>${FHDAUTH[H.auth][2]}</p><p>${FXAUTH[H.auth]}</p>`, 'H7'],
  ['💡', '我亮著的燈', H => (H.def.size ? `<p>你亮了 ${H.def.size} 顆燈，這些是你固定的樣子。</p>` + HGCK.filter(c => H.def.has(c)).map(c => fDl(`${HGC[c][1]} ${hgLn(c)}`, FXCEN[c][0])).join('') : '<p>你一顆燈都沒亮，像一面乾淨的鏡子，很會感覺身邊的人。</p>'), 'H3'],
  ['🤍', '我沒亮的燈', H => (H.def.size < 9 ? '<p>這些地方會跟著身邊的人變，也最會學習。</p>' + HGCK.filter(c => !H.def.has(c)).map(c => fDl(`${HGC[c][1]} ${hgLn(c)}`, FXCEN[c][1])).join('') : '<p>你九顆燈都亮著，很少見。你有很穩的樣子，也記得聽聽別人的想法。</p>'), 'H3'],
  ['🔗', '我接通的線', H => (H.ch.length ? `<p>你有 ${H.ch.length} 條線接通了，${H.ch.length > 1 ? '每一條都是一種本事' : '這是你的一種本事'}。</p>` + H.ch.map(c => { const k = c.join('-'); return fDl(`<span class="hgnq">${k}</span> ${FHDCH[k]}`, FXCH[k] + '。'); }).join('') : '<p>你沒有接通的線，都是半條線。跟不同的人在一起，會接通不一樣的線。</p>'), 'H4'],
  ['🎭', '我的人生角色', H => { const [a, b] = H.prof.split('/'), p = FXPROF[H.prof]; return hgTab(H, ['Sun']) + `<h3>${H.prof}${p ? '：' + p[0] : ''}</h3>${p ? `<p>${p[1]}</p>` : ''}${fDl(`${FHDLINE[a][0]} ${a} 爻，自己知道的`, fDot(FHDLINE[a][2]))}${fDl(`${FHDLINE[b][0]} ${b} 爻，別人先發現的`, fDot(FHDLINE[b][2]))}`; }, 'H11'],
  ['☀️', '我的太陽和地球', H => { const s = H.P.Sun.g, e = H.P.Earth.g; return fDl(`☀️ 太陽，說的是你最亮的小本事<span class="hgnq">（第 ${s} 號）</span>`, `${FXGATE[s]}。`) + fDl(`🌍 地球，說的是什麼讓你站得穩<span class="hgnq">（第 ${e} 號）</span>`, `${FXGATE[e]}。`) + hgMore('全部的 26 個數字', hgTab(H)); }, 'H8']
];
FVIEW.hm = () => {
  const top = fTop('🔮 看我的人類圖', 'hl'); if (!fMe) { hgG = 0; return top + `<div class="fcard fneed"><p>先輸入生日、時間和出生的地方，再一步一步帶你讀自己的圖。</p><button class="fbtn" data-hg="bd">✨ 輸入生日</button><p class="fsub">生日在這台裝置裡算。要不要記住，由你選。</p></div>` + fFoot; }
  const r = fCalc(), H = r.hd; hgG = Math.min(hgG, HGGD.length - 1); const [e, t, body, k] = HGGD[hgG], last = hgG === HGGD.length - 1;
  return top + (fMe.noHour ? `<div class="fcard hgnoh"><p>⏰ 還不知道幾點出生，先用中午 12 點算，只能參考。<span class="hgnq">${r.scan.type.length > 1 ? `這一天裡，${r.scan.type.map(([q, n]) => `${FHD[q][0]}佔 ${n}%`).join('，')}。` : `這一整天出生的人都是${FHD[r.scan.type[0][0]][0]}，所以類型不會變。`}</span></p></div>` : '') + `<div class="hgdots" aria-label="第 ${hgG + 1} 步，共 ${HGGD.length} 步">${HGGD.map((_, i) => `<i class="${i < hgG ? 'done' : i === hgG ? 'on' : ''}"></i>`).join('')}</div><div class="fcard hgst"><small>第 ${hgG + 1} 步，共 ${HGGD.length} 步</small><h3>${e} ${t}</h3>${hgG === 6 || hgG === 7 ? '' : hgFull(H, { size: 'mid', cls: c => (hgG === 2 && hgAx(H.auth)[2] === c ? 'hot' : hgG === 3 && !H.def.has(c) || hgG === 4 && H.def.has(c) ? 'fade' : '') })}<div class="hgrd">${body(H)}</div><button class="fln" data-hg="go:${k}">忘記了？第 ${hgNo1(k)} 課有教 ›</button><div class="frow">${hgG ? '<button class="fbtn b2" data-hg="gd:-1">⬅️ 上一步</button>' : ''}${last ? '<button class="fbtn" data-fv="hd">🧬 看完整的說明</button>' : '<button class="fbtn" data-hg="gd:1">下一步 ➡️</button>'}</div></div><p class="fnote">這是用來聊天、認識自己的遊戲。覺得哪一句像、哪一句不像？跟家人說說看！</p>` + fFoot;
};
HGCMD.bd = () => { hgBd1 = 1; zsBd1 = 0; nuBd1 = 0; const b = document.createElement('button'); b.dataset[fPid ? 'fa' : 'fv'] = fPid ? 'edit:' + fPid : 'form'; fClick({ target: b }); }; // 從這裡去填生日，填完就回到這裡
HGCMD.gd = v => { S.tap(); hgG = Math.max(0, hgG + +v); fRender(); hgTop(); };
