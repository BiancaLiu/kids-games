/* 【fate/nu-more.js】生命靈數學堂：第 6～13 課、數字圖鑑、名詞小字典、一步一步看自己的生命靈數 */
const nuRt = n => (n % 9 || 9); // 一直加到剩一位數，跟除以 9 的餘數一樣（餘 0 就是 9）
const nuLine = q => nuEq(nuFlat(q), nuSum(q)), nuGift = s => (s > 9 ? nuSpl(s).filter((n, i, A) => n && A.indexOf(n) === i) : []); // 天賦數：總和的兩個數字，0 不算、一樣的算一次

/* ---------- 第 6 課：三個重要的數字 ---------- */
const NUTRI = { d: ['📅', '生日數', '只看幾號出生', '小月是 18 號出生的，1 加 8 等於 9。他的生日數是 9。', '老師說，這是別人第一眼看到的樣子。'], g: ['🎒', '天賦數', '還沒拆開的總和', '小月全部加起來是 23。還沒拆開的 2 和 3，就是他的天賦數。', '老師說，這是背在身上的小本事。'], l: ['🏠', '生命靈數', '最後的答案', '23 再拆開，2 加 3 等於 5。小月的生命靈數是 5。', '老師說，這是最常用到的力量。'] };
NUSTEP.N6 = [
  nuWarm([{ q: '總和是 38，拆開加一次是多少？', c: 'c3', o: ['11', '10', '12'], a: 0, y: '3 加 8 等於 11，是特別的數！', n: '3 加 8，用手指算算看。' }, { q: '在「命運好好玩」裡，加到 22 會怎麼樣？', c: 'c2', o: ['停下來', '繼續加'], a: 0, y: '我們停在 22。別的老師可能會繼續加。', n: '這裡用的是哪一種規則呢？' }]),
  nuMeet('打開小月的生日', '一個生日裡，藏著三個重要的數字。點開看，小月的三個數字是怎麼來的！', ['d', 'g', 'l'], k => { const x = NUTRI[k], q = nuKid('小月'); return `<div class="em xl">${x[0]}</div><h3>${x[1]}：${x[2]}</h3>${nuDate(q, (i, n) => nuBall(n, k === 'd' && i < 5 ? 'dim' : ''))}<p>${x[3]}</p><p class="fsub">${x[4]}</p>`; }, k => `<span class="em">${NUTRI[k][0]}</span><b>${NUTRI[k][1]}</b>`, { take: '生日數看幾號，天賦數看總和，生命靈數看最後的答案。' }),
  nuPick('幫他們找找看', '換你來找！看著算式，把三個數字找出來。', () => [['阿福', 'd'], ['小虎', 'g'], ['小雨', 'l'], ['小星', 'g']].map(([w, k]) => { const q = nuKid(w), s = nuSum(q), T = { d: [String(nuRt(q[2])), String(s), '1'], g: [nuSpl(s).join(' 和 '), nuSpl(s).map(n => n + 2).join(' 和 '), '0 和 ' + nuRt(s)], l: [String(nuRt(s)), String(s), String(nuRt(s) - 1)] }[k]; return { q: `${w}的${NUTRI[k][1]}是多少？`, top: `<p class="nuwhon">${nuWho(w)}</p>${nuDate(q)}${nuLine(q)}`, c: 'c3', o: T, a: 0, y: { d: `${q[2]} 號出生，${q[2] > 9 ? nuSpl(q[2]).join(' 加 ') + ' 等於 ' + nuRt(q[2]) : '本來就是一位數'}，生日數是 ${nuRt(q[2])}。`, g: `總和是 ${s}，所以天賦數是 ${nuSpl(s).join(' 和 ')}。`, l: `${nuSpl(s).join(' 加 ')} 等於 ${nuRt(s)}，生命靈數是 ${nuRt(s)}。` }[k], n: { d: '只要看「日」那一段的彈珠。', g: '總和還沒拆開的時候，是哪兩個數字？', l: '把總和拆開，再加一次。' }[k] }; }), { take: '三個都找得出來，你已經會看一個生日的重點了！' }),
  nuCatch('月曆大搜查', '這是一整個月的月曆。同一個生日數的日子，會排成什麼樣子？全部抓出來看看！', () => { const n = rnd(1, 9), A = Array.from({ length: 31 }, (_, i) => i + 1); return { q: `哪幾天出生，生日數是 ${n}？`, L: A, ok: v => nuRt(v) === n, y: v => (v > 9 ? `${nuSpl(v).join(' 加 ')} 等於 ${FTE.digits(v)}${FTE.digits(v) > 9 ? `，再拆開加一次就是 ${n}` : ''}。` : `${v} 號，就是 ${v}。`), noY: v => `${v > 9 ? nuSpl(v).join(' 加 ') + ' 等於 ' + FTE.digits(v) + (FTE.digits(v) > 9 ? '，再加一次是 ' + nuRt(v) : '') : v + ' 號就是 ' + v}，這次要找的不是它。` }; }, { g: 'cal', take: '發現了嗎？每一個都比前一個多 9！這是數字 9 的秘密，第 11 課會用來變魔術。' }),
  nuPick('想一想', '三題小測驗！', [
    { q: '同一天生日的兩個人，生日數一樣嗎？', o: ['一樣，因為都是同一號', '不一樣'], a: 0, y: '生日數只看幾號，所以全班同一號出生的人都一樣。', n: '生日數是看哪一段彈珠？' },
    { q: '雙胞胎的三個數字都一樣，他們的個性會一樣嗎？', o: ['不一定，每個人都不一樣', '一定一模一樣'], a: 0, y: '雙胞胎也有自己喜歡的東西。數字說不完一個人。', n: '你認識的雙胞胎，喜歡的東西都一樣嗎？' },
    { q: '總和是 20，天賦數是什麼？', c: 'c2', o: ['2，0 不算', '20 個天賦'], a: 0, y: '0 沒有自己的寶寶，所以只看 2。', n: '拆成 2 和 0。有 0 號寶寶嗎？' }], { take: '接下來，要把生日裡的每一顆彈珠，都放進九宮格！' })
];

/* ---------- 第 7 課：九宮格 ---------- */
/* 把彈珠放進格子。R = [{ who, q, hide 格子不寫數字 }] */
const nuPut = (t, o, R, x = {}) => { const set = d => { const q = d.r[d.n]; Object.assign(d, { L: nuFlat(q.q), i: 0, ct: Array(10).fill(0), dn: 0, bad: 0 }); };
  return Object.assign({ t, o, init: d => { d.r = R; d.n = 0; set(d); },
    h: d => { const q = d.r[d.n], v = d.L[d.i]; return `${nuCnt(d)}<h3>${nuWho(q.who)}的生日</h3>${nuDate(q.q, (i, n) => nuBall(n, i < d.i ? 'gone' : i === d.i ? 'now' : ''))}${d.dn ? '' : `<p class="fsub">${v ? `${v} 的彈珠，要放進哪一格？` : '這一顆是 0，要放去哪裡？'}</p>`}${nuGrid(d.ct, { cmd: !d.dn, hide: q.hide, cls: n => (!d.dn && d.bad > 1 && n === v ? 'hot' : '') })}${d.dn ? '' : `<button class="nuzero ${d.bad > 1 && !v ? 'hot' : ''}" data-nu="c:0">🧺 0 的籃子${d.ct[0] ? `，有 ${d.ct[0]} 顆` : ''}</button>`}${d.dn ? `<p class="numsg">✅ ${q.who}亮了 ${NU9.filter(n => d.ct[n]).length} 格！</p>${nuNxt(d, '下一個')}` : nuMsg()}`; },
    bot: d => (d.dn ? 'n' : 'c:' + d.L[d.i]),
    c: (d, a, v) => { v = +v; if (a === 'n' && d.dn) { S.tap(); d.n++; nu.msg = ''; return set(d); } if (a !== 'c' || d.dn) return; const w = d.L[d.i]; if (v !== w) { d.bad++; return nuNo(w ? (d.r[d.n].hide ? '不是這一格。從左上角開始，一格一格數數看。' : `這一格是 ${v || '0 的籃子'}，再找找 ${w} 在哪裡。`) : '0 沒有自己的格子，放進下面的籃子。'); }
      d.ct[v]++; d.i++; d.bad = 0; nuGood(v ? (d.ct[v] > 1 ? `${v} 有 ${d.ct[v]} 顆了，這一格更亮！` : `${v} 亮了，力量是${NUB[v][2]}。`) : '0 放進籃子，不點亮格子。'); if (d.i === d.L.length) { d.dn = 1; nu.msg = ''; if (d.n === d.r.length - 1) nuOk(); } } }, x); };
NUSTEP.N7 = [
  nuWarm([{ q: '27 號出生的人，生日數是多少？', c: 'c3', o: ['9', '7', '27'], a: 0, y: '2 加 7，等於 9。', n: '生日數只看幾號，拆開加起來。' }, { q: '還沒拆開的總和，叫什麼數？', c: 'c2', o: ['天賦數', '生日數'], a: 0, y: '總和是 23，天賦數就是 2 和 3。', n: '背在身上的小本事，是哪一個？' }]),
  nuPut('把彈珠放進格子', '九宮格有三排，每排三格，住著 1 到 9。把小星的彈珠，一顆一顆放進去！', [{ who: '小星', q: nuKid('小星') }, { who: '阿福', q: nuKid('阿福') }], { take: '生日裡有的數字，那一格就會亮。0 沒有格子，放在籃子裡就好。', more: ['別的地方看到的九宮格，為什麼長得不一樣？', '<p>我們的格子是橫的數：第一排 1、2、3。有些老師是直的數：第一排 1、4、7。放法不同，亮的數字一樣。</p><p>有些老師還會把天賦數、生命靈數和星座的數字也放進去，亮的格子就會變多。我們只放生日裡真的有的數字。</p>'] }),
  nuPut('蓋住數字', '這次數字蓋起來了！記得每一格住著誰嗎？從左上角開始數，就找得到。', [{ who: '小月', q: nuKid('小月'), hide: 1 }], { take: '你記住九宮格了！第一排 1、2、3，第二排 4、5、6，第三排 7、8、9。' }),
  nuPick('看圖猜人', '看看亮了哪幾格，猜猜這是誰的九宮格？', () => fShuf(NUKID).slice(0, 3).map(w => ({ q: '這是誰的九宮格？', top: nuGrid(nuCt(nuKid(w)), { size: 'sm' }), o: [w, ...fShuf(NUKID.filter(x => x !== w)).slice(0, 2)].map(k => { const q = nuKid(k); return `${nuWho(k)}<small>${q[0]} 年 ${q[1]} 月 ${q[2]} 日</small>`; }), a: 0, y: `是${w}，亮的是 ${NU9.filter(n => nuCt(nuKid(w))[n]).join('、')}。`, n: '先找亮得最特別的一格，再看看誰的生日有那個數字。' })), { take: '九宮格就像生日的照片，一眼就看到有哪些數字。' }),
  nuPick('想一想', '三題小測驗！', [
    { q: '五個小朋友的九宮格，2 都亮了。為什麼？', o: ['因為他們都是 2000 年以後出生，年份第一個字就是 2', '因為他們都很喜歡合作'], a: 0, y: '是日曆的關係！現在的小朋友，每個人都有 2。', n: '看看他們的出生年，第一個數字是什麼？' },
    { q: '爸爸媽媽大多是 19 幾幾年出生的，他們一定會亮哪兩格？', c: 'c3', o: ['1 和 9', '2 和 0', '3 和 6'], a: 0, y: '年份開頭是 19，所以 1 和 9 一定亮。', n: '19 拆開是哪兩個數字？' },
    { q: '同一個數字有三顆，代表什麼？', o: ['老師說那種力量比較多，可以多用，也要記得轉小一點', '代表會中獎'], a: 0, y: '還記得力量轉盤嗎？剛剛好最好。', n: '想想第 4 課的轉盤。' }], { take: '知道格子為什麼會亮，就不會隨便被嚇到。你越來越像偵探了！' })
];

/* ---------- 第 8 課：八條連線 ---------- */
const nuLk = l => l[0].join('-'), nuLi = k => FXLINE.find(l => nuLk(l) === k), nuLT = k => `${nuLnI(nuLi(k)[0])}<b>${nuLi(k)[1]}</b>`;
const nuLB = k => { const l = nuLi(k); return `${nuGrid(NU9.reduce((c, n) => (l[0].includes(n) ? (c[n] = 1) : 0, c), Array(10).fill(0)), { size: 'sm', ln: [l[0]], name: 1 })}<h3>${l[1]}：${l[0].join('、')}</h3><p>${l[2]}。</p>`; };
/* 找連線。R = [誰] */
const nuFindL = (t, o, R, x = {}) => { const set = d => { d.ct = nuCt(nuKid(d.r[d.n])); d.need = nuLns(d.ct).map(nuLk); d.g = []; d.no = []; d.dn = 0; };
  return Object.assign({ t, o, init: d => { d.r = R; d.n = 0; set(d); },
    h: d => `${nuCnt(d, '個')}<h3>${nuWho(d.r[d.n])}有 ${d.need.length} 條連線</h3>${nuGrid(d.ct, { ln: d.g.map(k => nuLi(k)[0]) })}${d.dn ? '' : nuMsg()}<div class="nulns">${FXLINE.map(l => { const k = nuLk(l), g = d.g.includes(k); return `<button data-nu="w:${k}" class="${g ? 'got' : d.no.includes(k) ? 'no' : ''}"${g || d.dn ? ' disabled' : ''}>${nuLnI(l[0])}<small>${l[0].join(' ')}</small></button>`; }).join('')}</div>${d.dn ? `<p class="numsg">✅ 全部找到了！${d.r[d.n]}有${d.need.map(k => nuLi(k)[1]).join('、')}。</p>${nuNxt(d, '下一個')}` : ''}`,
    bot: d => (d.dn ? 'n' : 'w:' + d.need.find(k => !d.g.includes(k))),
    c: (d, a, v) => { if (a === 'n' && d.dn) { S.tap(); d.n++; nu.msg = ''; return set(d); } if (a !== 'w' || d.dn || d.g.includes(v)) return; const l = nuLi(v), off = l[0].filter(n => !d.ct[n]); if (off.length) { if (!d.no.includes(v)) d.no.push(v); return nuNo(`${off.join(' 和 ')} 沒有亮，還連不起來。`); } d.g.push(v); nuGood(`✅ ${l[1]}連起來了！${l[2]}。`); if (d.g.length === d.need.length) { d.dn = 1; if (d.n === d.r.length - 1) nuOk(); } } }, x); };
NUSTEP.N8 = [
  nuWarm([{ q: '九宮格正中間住著誰？', c: 'c3', o: ['5', '1', '9'], a: 0, y: '第二排是 4、5、6，正中間是 5。', n: '從左上角開始，1、2、3，換一排再數。' }, { q: '生日裡的 0 要放哪裡？', c: 'c2', o: ['旁邊的籃子', '正中間'], a: 0, y: '0 沒有自己的格子。', n: '九宮格裡住的是 1 到 9。' }]),
  nuMeet('認識八條線', '三格連成一直線，三格都亮，就會多一種本事。一共八條，都點點看！', FXLINE.map(nuLk), nuLB, nuLT, { g: 'g4', take: '橫的三條、直的三條、斜的兩條，加起來八條。', more: ['跟圈圈叉叉一樣嗎？', '<p>一樣！圈圈叉叉也是在九格裡找三個連成一線，贏的方法剛好也是八種。</p><p>線的名字，每位老師說的不太一樣。這裡的名字是我們挑大家常說的意思寫的。</p>'] }),
  nuFindL('接上連線', '誰的九宮格有連線？亮的格子連成一條，就按下面的小圖。', ['阿福', '小月', '爺爺'], { take: '爺爺的 1、2、3、5、7、9 都亮了，所以一個人就有三條線！' }),
  nuPick('是哪一條線？', '讀一讀他們的本事，猜猜是哪一條線！', () => fShuf(FXLINE.map(nuLk)).slice(0, 4).map(k => ({ q: nuLi(k)[2] + '。這是哪一條線？', c: 'c2', o: [k, ...fShuf(FXLINE.map(nuLk).filter(j => j !== k)).slice(0, 3)].map(nuLT), a: 0, y: `是${nuLi(k)[1]}，住著 ${nuLi(k)[0].join('、')}。`, n: '看看線的名字，哪一個跟這句話最像？' })), { take: '線的名字就是提示。忘記了，可以去數字圖鑑查。' }),
  nuPick('想一想', '三題小測驗！', [
    { q: '小星一條線都沒有，是不是比較差？', o: ['不是，只是他的數字沒有排成一直線', '是，要多買幾條線'], a: 0, y: '小星亮了 1、2、4、6，只是剛好沒有排成一線。', n: '線是排出來的，不是考試的分數。' },
    { q: '沒有「人緣線」的人，交得到朋友嗎？', o: ['當然交得到', '交不到'], a: 0, y: '朋友是一起玩、互相幫忙來的。', n: '你的好朋友，是因為連線才跟你玩嗎？' },
    { q: '1、5、9 是哪一種線？', c: 'c3', o: ['斜的', '橫的', '直的'], a: 0, y: '從左上角到右下角，斜斜的一條。', n: '1 在左上角，9 在右下角。' }], { take: '有線很好，沒線也很好。下一課，來看看還沒亮的格子。' })
];

/* ---------- 第 9 課：還沒亮的格子 ---------- */
NUSTEP.N9 = [
  nuWarm([{ q: '九宮格裡一共有幾條連線？', c: 'c3', o: ['8 條', '3 條', '9 條'], a: 0, y: '橫的三條、直的三條、斜的兩條。', n: '橫的、直的、斜的，加起來。' }, { q: '1、2、3 都亮了，是哪一條線？', c: 'c2', o: ['表達線', '好運線'], a: 0, y: '想得到，也說得出來。', n: '第一排的線。3 號寶寶最愛畫畫和說話。' }]),
  nuPick('每個人都有沒亮的格子', '沒有亮的格子，老師叫它「空缺數」。先來解開一個秘密！', [
    { q: '小月有幾格沒有亮？', top: nuGrid(nuCt(nuKid('小月')), { size: 'sm' }), c: 'c3', o: ['4 格', '2 格', '9 格'], a: 0, y: '3、5、6、9 沒有亮，一共四格。', n: '數一數灰色的格子。' },
    { q: '一個生日，最多有幾個數字？', top: '<div class="nubg">1987 年 12 月 30 日</div>', c: 'c3', o: ['8 個', '9 個', '12 個'], a: 0, y: '年份 4 個，月份最多 2 個，日子最多 2 個，一共 8 個。', n: '年份有 4 個。月和日最多各有幾個？' },
    { q: '最多只有 8 個數字，可是格子有 9 格。會發生什麼事？', o: ['每個人都至少有一格沒亮', '有人可以全部點亮'], a: 0, y: '8 顆彈珠，不可能放滿 9 個格子。所以每個人都有空缺！', n: '8 個小朋友坐 9 張椅子，會怎麼樣？' }], { take: '全世界的人，都至少有一格沒亮。這是用數學想出來的，百分之百是真的！' }),
  nuMeet('九張任務卡', '沒亮的格子，可以當成小小的練習。每一格有一張任務卡，點開看看！', NU9, n => `${nuFig(n, 'mid')}<h3>${n} 號任務：練習${NUB[n][2]}</h3><p>${NUTASK[n]}</p>`, n => `<b class="nuk">${n}</b><small>${NUB[n][2]}</small>`, { take: '挑一張最想玩的，今天就可以試試看！亮的格子也可以練。' }),
  nuSort('怎麼說比較好？', '看到別人沒亮的格子，說話要小心。分分看！', [[1, '👍 可以這樣說'], [0, '✋ 先停一下']], () => fShuf([['「你沒有 8，所以你長大沒有錢。」', 0, '這是嚇人的話，而且沒有證據。'], ['「你沒有 7，要不要一起查一個為什麼？」', 1, '找他一起玩，聽了就開心。'], ['「你缺 6，所以你不愛家人。」', 0, '愛不愛家人，跟格子沒有關係。'], ['「每個人都有沒亮的格子，我也有！」', 1, '說得對，這是數學證明的。'], ['「要花錢買這個，才能補你的 4。」', 0, '有人想用這個賣東西，要先告訴爸爸媽媽。'], ['「你想練習哪一格？」', 1, '讓他自己選，很尊重他。']]), { no: '如果有人這樣對你說，你會開心，還是會害怕？', take: '會讓人害怕，或叫你花錢的話，先停下來，告訴爸爸媽媽。' }),
  nuPick('想一想', '兩題小測驗！', [
    { q: '沒有亮 3，可以當畫家嗎？', o: ['可以，喜歡就去畫', '不可以'], a: 0, y: '畫得好不好，看你有沒有常常畫。', n: '是格子在畫畫，還是你在畫畫？' },
    { q: '「空缺數」最好的用法是什麼？', o: ['當成一個可以練習的小任務', '拿來笑別人'], a: 0, y: '每天練一點點，比什麼格子都有用。', n: '哪一種用法，會讓大家都開心？' }], { take: '沒亮的格子不是缺點，是還沒玩過的遊戲。' })
];

/* ---------- 第 10 課：九年一圈 ---------- */
const NUEY = 2027, nuYT = n => `<span class="em">${NUYE[n]}</span><b>第 ${n} 年</b>`, nuYB = n => `<div class="em xl">${NUYE[n]}</div><h3>第 ${n} 年：${FNYEAR[n][1]}</h3><p>${NUYR[n]}</p>`;
const nuYAdd = (w, x = {}) => { const [, m, d] = nuKid(w); return Object.assign({ who: w, q: [NUEY, m, d], t: `${nuWho(w)}的 ${NUEY} 年，配上生日的 ${m} 月 ${d} 日`, end: v => `${w}的 ${NUEY} 年是第 ${v} 年「${FNYEAR[v][1]}」。${NUYR[v]}` }, x); };
NUSTEP.N10 = [
  nuWarm([{ q: '為什麼每個人都有沒亮的格子？', o: ['生日最多 8 個數字，格子有 9 個', '因為大家都不夠努力'], a: 0, y: '這是數學，跟努力沒有關係。', n: '想想 8 顆彈珠和 9 個格子。' }]),
  { t: '走九年', o: '老師說，每九年會走一圈，就像種一棵果樹。從第 1 年開始，一年一年往前走！', init: d => { d.y = 1; d.s = [1]; },
    h: d => `${nuWheel(d.y, d.s)}<div class="fpts nubig"><h3>${NUYE[d.y]} 第 ${d.y} 年：${FNYEAR[d.y][1]}</h3><p>${NUYR[d.y]}</p></div>${nu.ok ? '' : `<button class="fbtn fwide" data-nu="y">${d.y < 9 ? '走到下一年 ➡️' : '再走一步，會去哪裡？'}</button>`}`,
    bot: () => 'y', c: (d, a) => { if (a !== 'y' || nu.ok) return; S.tap(); d.y = d.y % 9 + 1; if (d.s.length === 9) nuOk(); else d.s.push(d.y); },
    take: '走完第 9 年，又回到第 1 年，再種新的種子。每九年一圈，一直走下去。' },
  nuMem('翻牌配對', '哪一年適合做什麼？把它們配成一對。', () => fShuf(NU9).slice(0, 6).map(n => [nuYT(n), `<small class="big">${FNYEAR[n][1]}</small>`, `第 ${n} 年是${FNYEAR[n][1]}：${NUYR[n]}`]), { take: '種下去、慢慢長、開花、結果、分給大家，九年就像一棵果樹。' }),
  nuAdd('算算看 2027 年', '把 2027，加上生日的月和日，就是那一年走到第幾年。出生的年份，這次不用加！', () => [nuYAdd('小雨'), nuYAdd('小虎', { own: 1 }), nuYAdd('小星', { own: 1 })], { take: '流年數用「今年的年份」，加上生日的月和日。這個一定加到剩一位數。', more: ['什麼時候換下一年？', '<p>大部分的說法，是每年 1 月 1 日一起換。也有老師說，要等到自己生日那天才換。我們用 1 月 1 日。</p><p>「命運好好玩」八字那邊的流年，是從立春開始換，大約在 2 月 4 日。那是另外一套算法，兩個不一樣。</p>'] }),
  nuPick('想一想', '三題小測驗！', [
    { q: '小雨今年走到第 5 年，明年是第幾年？', c: 'c3', o: ['第 6 年', '第 4 年', '第 1 年'], a: 0, y: '每過一年，就往前走一步。', n: '往前走一步，5 的下一個是多少？' },
    { q: '走到第 9 年，下一年呢？', c: 'c3', o: ['第 1 年', '第 10 年', '第 8 年'], a: 0, y: '九年一圈，再從 1 開始。', n: '輪子上有 10 嗎？' },
    { q: '第 4 年是「打地基」。這一年可以去旅行嗎？', o: ['當然可以', '不行，只能待在家'], a: 0, y: '主題是拿來想一想的，不是規定。', n: '誰可以決定你們家要不要去旅行？' }], { take: '每年的主題，可以當成給自己的新年願望。' })
];

/* ---------- 第 11 課：數字 9 的魔術 ---------- */
/* 拿走 9：點幾顆彈珠湊成 9，它們就不見。剩下湊不出 9 的，就是答案 */
const nuHas9 = L => { const s = new Set([0]); for (const n of L) for (const v of [...s]) s.add(v + n); return s.has(9) || L.includes(0); };
const nuMake9 = L => { if (L.includes(0)) return [L.indexOf(0)]; let best = null; for (let m = 1; m < 1 << L.length; m++) { let s = 0; const I = []; for (let i = 0; i < L.length; i++) if (m >> i & 1) { s += L[i]; I.push(i); } if (s === 9 && (!best || I.length < best.length)) best = I; } return best; };
const nuNine = (t, o, R, x = {}) => { const set = d => { d.L = nuFlat(nuKid(d.r[d.n])).map((n, i) => ({ n, i, off: 0 })); d.s = []; d.dn = 0; }, left = d => d.L.filter(b => !b.off);
  const end = d => { const A = left(d).map(b => b.n).sort((x, y) => x - y), s = A.reduce((a, b) => a + b, 0), w = d.r[d.n], k = nuRt(nuSum(nuKid(w))); d.dn = 1; d.y = !A.length ? `全部拿光了！剩下 0 顆的時候，答案就是 9。${w}是 9 號。` : `剩下 ${A.join('、')}，${A.length > 1 ? `加起來是 ${s}${s > 9 ? `，拆開再加是 ${k}` : ''}。` : ''}${w}是 ${k} 號，跟以前算的一樣！`; nu.msg = ''; if (d.n === d.r.length - 1) nuOk(); };
  return Object.assign({ t, o, init: d => { d.r = R; d.n = 0; set(d); },
    h: d => { const s = d.s.reduce((a, i) => a + d.L[i].n, 0); return `${nuCnt(d, '個')}<h3>${nuWho(d.r[d.n])}的彈珠</h3><div class="nupile">${d.L.map(b => nuBall(b.n, (b.off ? 'gone' : '') + (d.s.includes(b.i) ? ' pick' : ''), d.dn ? '' : 'b:' + b.i, b.off)).join('')}</div>${d.dn ? `<p class="numsg">✅ ${d.y}</p>${nuNxt(d, '下一個')}` : `<p class="fsub">${d.s.length ? `手上有 ${s}，還差 ${9 - s} 就是 9` : '點幾顆彈珠，湊成 9 就會飛走。0 點一下就不見。'}</p>${nuMsg()}`}`; },
    bot: d => { if (d.dn) return 'n'; const A = left(d).filter(b => !d.s.includes(b.i)), s = d.s.reduce((a, i) => a + d.L[i].n, 0); if (!s) return 'b:' + left(d)[nuMake9(left(d).map(b => b.n))[0]].i; for (let m = 1; m < 1 << A.length; m++) { let t = s; let f = null; for (let i = 0; i < A.length; i++) if (m >> i & 1) { t += A[i].n; f = f || A[i]; } if (t === 9) return 'b:' + f.i; } return 'b:' + d.s[0]; },
    c: (d, a, v) => { v = +v; if (a === 'n' && d.dn) { S.tap(); d.n++; nu.msg = ''; return set(d); } if (a !== 'b' || d.dn || d.L[v].off) return; const b = d.L[v]; if (d.s.includes(v)) { S.tap(); d.s = d.s.filter(i => i !== v); return; }
      if (!b.n) { b.off = 1; nuGood('0 不見了，總數沒有變。'); if (!nuHas9(left(d).map(q => q.n))) end(d); return; }
      const s = d.s.reduce((p, i) => p + d.L[i].n, 0) + b.n; if (s > 9) { d.s = []; return nuNo(`變成 ${s}，超過 9 了。放回去，換別的試試看。`); } d.s.push(v); S.tap(); nu.msg = '';
      if (s === 9) { const A = d.s.map(i => d.L[i].n); d.s.forEach(i => { d.L[i].off = 1; }); d.s = []; nuGood(`${A.sort((x, y) => x - y).join(' 加 ')}，湊成 9，飛走了！`); if (!nuHas9(left(d).map(q => q.n))) end(d); } } }, x); };
NUSTEP.N11 = [
  nuWarm([{ q: '小月第 9 年的下一年，是第幾年？', c: 'c3', o: ['第 1 年', '第 10 年', '第 9 年'], a: 0, y: '走完 9，就回到 1。', n: '九年一圈喔。' }]),
  nuMeet('9 的家人', '九九乘法表裡，9 的那一排有個秘密。每一個都點開，把兩個數字加起來看看！', NU9, n => `<div class="nubg">9 × ${n} = ${9 * n}</div><h3>${n === 1 ? '9 就是 9' : `${nuSpl(9 * n).join(' + ')} = 9`}</h3>`, n => `<b class="nuk">${9 * n}</b>`, { take: '9 的家人，兩個數字加起來都是 9！', more: ['為什麼會這樣？', '<p>數字多 9，就是十位多 1、個位少 1。例如 18 變成 27：1 變 2，8 變 7。一個多一，一個少一，加起來就不會變。</p>'] }),
  nuNine('把 9 拿走', '新的算法來了！湊成 9 的彈珠可以直接拿走，剩下的就是答案。試試看！', ['小月', '小雨', '小虎'], { take: '先把 9 拿走，再加剩下的，又快又準。拿光了，答案就是 9。', more: ['為什麼可以拿走 9？', '<p>因為多了 9，或少了 9，最後加出來的一位數都一樣。數學家很早就會用這個方法檢查加法有沒有算錯，叫做「去九法」。</p>'] }),
  nuPick('兩條路，同一個家', '年、月、日先各自加，還是全部一起加？兩條路都走走看，會到同一個地方嗎？', [
    { q: '小月全部一起加：2+0+1+4+7+1+8 = 23，再拆開，是多少？', c: 'c3', o: ['5', '6', '23'], a: 0, y: '2 加 3，等於 5。', n: '把 23 拆成 2 和 3。' },
    { q: '小月先各自加：2014 變成 7，7 月是 7，18 日變成 9。7 + 7 + 9 = 23，再拆開，是多少？', c: 'c3', o: ['5', '7', '9'], a: 0, y: '也是 5！兩條路到了同一個家。', n: '一樣把 23 拆開加起來。' },
    { q: '2019 年 2 月 26 日出生的人：一起加是 22，各自加是 13。拆開以後呢？', o: ['都是 4', '一個 4，一個 5'], a: 0, y: '2 加 2 是 4，1 加 3 也是 4。加到一位數，兩條路永遠一樣。', n: '22 拆開加起來，13 也拆開加起來。' }], { take: '一直加到一位數，不管怎麼加都一樣。會不一樣的，只有要不要停在 11、22、33。' }),
  { t: '猜數字魔術', o: '換我變魔術！我先把答案寫在信封裡。你用上下的箭頭，選一個兩位數。', init: d => { d.a = rnd(2, 9); d.b = rnd(0, 9); d.p = 0; d.no = []; },
    h: d => { const v = d.a * 10 + d.b, s = d.a + d.b, r = v - s, op = d.op || []; return `<div class="nuenv ${d.p > 2 ? 'open' : ''}">${d.p > 2 ? '<b>9</b>' : '✉️'}</div>${d.p ? '' : `<div class="nudig">${[['a', d.a], ['b', d.b]].map(([k, x]) => `<div><button data-nu="u:${k}" aria-label="加一">🔼</button><b>${x}</b><button data-nu="d:${k}" aria-label="減一">🔽</button></div>`).join('')}</div><button class="fbtn fwide" data-nu="s">選好了，就是 ${v}！</button>`}${d.p === 1 ? `<div class="nubg">${v} − ${d.a} − ${d.b} = ？</div><h3>減掉自己的兩個數字，是多少？</h3><div class="nuopt c3">${op.map(x => `<button data-nu="k:${x}" class="${d.no.includes(x) ? 'no' : ''}">${x}</button>`).join('')}</div>${nuMsg()}` : ''}${d.p === 2 ? `<h3>答案是 ${r}。把 ${r} 的兩個數字加起來，然後打開信封！</h3><button class="fbtn fwide" data-nu="o">✨ 打開信封</button>` : ''}${d.p > 2 ? `<h3>${r > 9 ? nuSpl(r).join(' 加 ') + ' 等於 9' : '9 就是 9'}，我猜對了！</h3>` : ''}${d.p > 2 && !nu.ok ? '' : ''}`; },
    bot: d => ['s', 'k:' + (d.a * 9), 'o'][d.p] || '',
    c: (d, a, v) => { if (!d.p && (a === 'u' || a === 'd')) { S.tap(); const lo = v === 'a' ? 1 : 0, n = 10 - lo; d[v] = (d[v] - lo + (a === 'u' ? 1 : n - 1)) % n + lo; return; } if (!d.p && a === 's') { S.tap(); d.p = 1; const r = d.a * 9; d.op = fShuf([r, r + 1, r > 10 ? r - 10 : r + 10]); return; }
      if (d.p === 1 && a === 'k') { if (+v !== d.a * 9) { d.no.push(+v); return nuNo(`一步一步來，先減掉 ${d.b}，再減掉 ${d.a}。`); } nu.msg = ''; S.ok(); d.p = 2; return; } if (d.p === 2 && a === 'o') { d.p = 3; nuOk(); } },
    take: '不管選哪個兩位數，減掉自己的兩個數字，一定會變成 9 的家人。回家變給爸爸媽媽看！', more: ['魔術的秘密', '<p>47 就是 4 個十，加上 7。減掉 7，剩下 40。再減掉 4，剩下 36，剛好是 4 個 9。</p><p>不管十位是多少，最後都會剩下那麼多個 9。所以信封裡永遠寫 9 就對了。</p>'] },
  nuPick('想一想', '兩題小測驗！', [
    { q: '生日裡有一個 9，可以直接拿走嗎？', o: ['可以，答案不會變', '不可以，會算錯'], a: 0, y: '多 9 或少 9，最後的一位數都一樣。', n: '剛剛湊成 9 的彈珠，去哪裡了？' },
    { q: '這一課教的，是真的數學，還是遊戲的說法？', o: ['是真的數學，每次都對', '是遊戲的說法'], a: 0, y: '拿走 9 永遠都對。至於「5 號愛冒險」，那才是遊戲的說法。', n: '信封裡的 9，有沒有猜錯過？' }], { take: '分得清楚哪些是真的、哪些是說法，你就是很棒的數字高手。' })
];

/* ---------- 第 12 課：英文字母 ---------- */
const nuAbN = c => NUAB.findIndex(s => s && s.includes(c)), nuTile = (c, cls = '') => `<i class="nulet b${nuAbN(c)} ${cls}"><b>${c}</b><small>${nuAbN(c)}</small></i>`;
const NUSP = [['CAT', '貓', '🐱'], ['DOG', '狗', '🐶'], ['SUN', '太陽', '☀️'], ['MOON', '月亮', '🌙'], ['FISH', '魚', '🐟'], ['STAR', '星星', '⭐'], ['BOOK', '書', '📖'], ['CAKE', '蛋糕', '🎂']];
/* 拼單字算數字。R = [[單字, 中文, 圖]] */
const nuWordAdd = (t, o, R, x = {}) => { const set = d => { d.g = 0; d.dn = 0; d.no = []; const w = d.r[d.n][0], s = [...w].reduce((a, c) => a + nuAbN(c), 0); d.sum = s; };
  return Object.assign({ t, o, init: d => { d.r = R(); d.n = 0; set(d); },
    h: d => { const [w, z, e] = d.r[d.n], k = nuRt(d.sum), c = w[d.g]; return `${nuCnt(d, '個')}<div class="em xl">${e}</div><h3>${w}，${z}的英文</h3><div class="nuwd">${[...w].map((c, i) => (i < d.g ? nuTile(c) : `<i class="nulet ${i === d.g ? 'now' : ''}"><b>${c}</b><small>？</small></i>`)).join('')}</div>${d.dn ? nuEq([...w].map(nuAbN), d.sum) + (d.sum > 9 ? nuEq(nuSpl(d.sum), FTE.digits(d.sum)) + (FTE.digits(d.sum) > 9 ? nuEq(nuSpl(FTE.digits(d.sum)), k) : '') : '') + `<p class="numsg">✅ ${z}的英文是 ${k} 號，跟${NUB[k][0]}一樣！</p>${nuNxt(d, '下一個')}` : `<p class="fsub">${c} 是幾號？看看下面的表。</p>${nuMsg()}<div class="nuab">${NU9.map(n => `<button data-nu="k:${n}" class="b${n}"><b>${n}</b><span>${[...NUAB[n]].join(' ')}</span></button>`).join('')}</div>`}`; },
    bot: d => (d.dn ? 'n' : 'k:' + nuAbN(d.r[d.n][0][d.g])),
    c: (d, a, v) => { if (a === 'n' && d.dn) { S.tap(); d.n++; nu.msg = ''; return set(d); } if (a !== 'k' || d.dn) return; const c = d.r[d.n][0][d.g]; if (+v !== nuAbN(c)) return nuNo(`這個字母不在 ${v} 那一格，再找找看。`); d.g++; nuGood(`找到了，這個字母是 ${v} 號！`); if (d.g === d.r[d.n][0].length) { d.dn = 1; nu.msg = ''; if (d.n === d.r.length - 1) nuOk(); } } }, x); };
NUSTEP.N12 = [
  nuWarm([{ q: '湊成多少的彈珠，可以拿走？', c: 'c3', o: ['9', '10', '5'], a: 0, y: '9 拿走，答案不會變。', n: '信封裡寫的是哪個數字？' }]),
  nuMeet('字母排排站', '第一個字母是 1，第二個是 2，一直排到第九個是 9。第十個又從 1 開始！點開看，每一號有哪些字母。', NU9, n => `<div class="nuwd big">${[...NUAB[n]].map(c => nuTile(c)).join('')}</div><h3>${n} 號字母有 ${NUAB[n].length} 個</h3><p>就是第 ${[...NUAB[n]].map(c => c.charCodeAt(0) - 64).join('、第 ').replace(/、(?!.*、)/, '和')} 個字母。</p>`, n => `<b class="nuk">${n}</b><small>${[...NUAB[n]].join(' ')}</small>`, { take: '英文有 26 個字母，1 到 8 號各有三個，9 號只有兩個。', more: ['每個地方都這樣排嗎？', '<p>這種照順序排的方法最常見，老師叫它「畢達哥拉斯式」。還有一種叫「迦勒底式」，照聲音來排，只用到 1 到 8，所以同一個字算出來會不一樣。</p>'] }),
  nuWordAdd('單字變數字', '來算英文單字！看表找出每個字母是幾號，全部加起來。', () => [NUSP[0], ...fShuf(NUSP.slice(1)).slice(0, 2)], { take: '每個英文單字都有一個數字。不過，換一種語言，貓就不是同一個數字了！' }),
  { t: '自己拼一個', o: '換你拼！可以拼自己的英文名字，或喜歡的東西。拼好按「算算看」。', init: d => { d.w = ''; d.dn = 0; },
    h: d => { const s = [...d.w].reduce((a, c) => a + nuAbN(c), 0), k = nuRt(s); return `<div class="nuwd">${[...d.w].map(c => nuTile(c)).join('') || '<small>點下面的字母開始拼</small>'}</div>${d.dn ? nuEq([...d.w].map(nuAbN), s) + (s > 9 ? `<p class="fsub">拆開再加，最後是 ${k}。</p>` : '') + `<div class="nures">${nuFig(k)}</div><p class="numsg">✅ 你拼的字是 ${k} 號！</p><button class="fbtn b2" data-nu="z">再拼一個</button>` : `${nuMsg()}<div class="nukey">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => `<button data-nu="l:${c}">${c}</button>`).join('')}<button data-nu="x" class="w">⌫ 擦掉</button></div><button class="fbtn fwide" data-nu="s"${d.w.length > 1 ? '' : ' disabled'}>🧮 算算看</button>`}`; },
    bot: d => (d.w.length < 3 ? 'l:' + 'SKY'[d.w.length] : 's'),
    c: (d, a, v) => { if (a === 'z') { S.tap(); d.w = ''; d.dn = 0; return; } if (d.dn) return; if (a === 'l') { if (d.w.length >= 10) return nuNo('最多十個字母，先算算看吧！'); S.tap(); nu.msg = ''; d.w += v; } if (a === 'x') { S.tap(); nu.msg = ''; d.w = d.w.slice(0, -1); } if (a === 's' && d.w.length > 1) { d.dn = 1; nu.msg = ''; if (nu.ok) S.ok(); else nuOk(); } },
    take: '你拼的字只在這一頁，離開就會不見，不會存起來。' },
  nuPick('想一想', '兩題小測驗！', [
    { q: '把名字改成別的英文，個性會變嗎？', o: ['不會，你還是你', '會，馬上變成另一個人'], a: 0, y: '名字換了，數字換了，你沒有換。', n: '如果叫你的綽號，你會變成別人嗎？' },
    { q: '第十個字母 J，為什麼又是 1？', o: ['9 後面沒有 10 號，所以從 1 再開始', '因為它長得像 1'], a: 0, y: '它是第 10 個字母，1 加 0 等於 1，剛好也對！', n: '把 10 拆開，加加看。' }], { take: '數字、字母都會玩了。最後一課，來當數字小偵探！' })
];

/* ---------- 第 13 課：小偵探 ---------- */
NUSTEP.N13 = [
  nuPick('先看哪裡？', '來了一個新的生日！偵探要照什麼順序看？', [
    { q: '第一步做什麼？', c: 'c2', o: ['全部加起來，找生命靈數', '先猜他有沒有錢'], a: 0, y: '先找出最後的答案，認識他的數字寶寶。', n: '我們第 2 課學的是什麼？' },
    { q: '再來看什麼？', c: 'c2', o: ['生日數和天賦數', '他住在哪裡'], a: 0, y: '三個重要的數字先看完。', n: '一個生日裡有三個重要的數字。' },
    { q: '最後看什麼？', c: 'c2', o: ['九宮格、連線和今年', '他的電話號碼'], a: 0, y: '看哪些亮、哪些連成線，再看今年走到哪裡。', n: '哪一個是用生日就看得到的？' }], { take: '先看三個數字，再看九宮格，最後看今年。照順序就不會亂。' }),
  nuPick('六個線索', '開始辦案！這是小月的生日。解開六個線索！', () => { const q = nuKid('小月'), top = `${nuDate(q)}${nuLine(q)}`, g = nuGrid(nuCt(q), { size: 'sm' }); return [
    { q: '線索一：小月的生命靈數是幾號？', top, c: 'c3', o: [5, 3, 7].map(nuT), a: 0, y: '23 拆開，2 加 3 等於 5，是風箏寶寶。', n: '把 23 拆開加起來。' },
    { q: '線索二：他的生日數是多少？', top, c: 'c3', o: ['9', '8', '1'], a: 0, y: '18 號，1 加 8 等於 9，是禮物寶寶。', n: '只看幾號出生。' },
    { q: '線索三：他的天賦數是什麼？', top, c: 'c3', o: ['2 和 3', '1 和 8', '7 和 9'], a: 0, y: '總和 23，還沒拆開的 2 和 3，是合作和表達。', n: '總和是多少？' },
    { q: '線索四：他有哪一條連線？', top: g, c: 'c2', o: ['1-4-7', '1-2-3', '3-6-9', '4-5-6'].map(nuLT), a: 0, y: '1、4、7 都亮了，是行動線。', n: '看看哪三格都亮了，又排成一直線。' },
    { q: '線索五：哪一格沒有亮，可以當任務？', top: g, c: 'c3', o: ['3', '7', '8'], a: 0, y: '3 還沒亮，可以練習把開心的事畫下來。', n: '找灰色的格子。' },
    { q: '線索六：2027 年加上 7 月 18 日，一共是 27。他走到第幾年？', c: 'c3', o: ['第 9 年', '第 7 年', '第 1 年'], a: 0, y: '2 加 7 等於 9，是整理和分享的一年。', n: '27 拆開加起來。' }]; }, { take: '六個線索全部解開！你會讀一個生日了。' }),
  nuPick('說給小月聽', '偵探要怎麼說，才會幫到小月？', [
    { q: '小月是 5 號，可以跟他說……', o: ['「你喜歡新鮮的事嗎？這個星期想試什麼？」', '「你是 5 號，一定坐不住。」'], a: 0, y: '用問的，讓他自己說像不像。', n: '哪一句，聽了會想繼續聊？' },
    { q: '小月問：「我長大會當什麼？」', o: ['「數字不知道，你想試試什麼？」', '「你是 5 號，一定會當導遊。」'], a: 0, y: '未來是走出來的，不是加出來的。', n: '誰可以決定小月的未來？' }], { take: '好的偵探說話溫柔、不嚇人，而且讓別人自己選。' }),
  { t: '諾貝爾獎實驗', o: '有一位老師想知道，會得諾貝爾獎的人，是不是某個數字特別多？他查了 806 位得主的生日。你先猜猜看！', init: d => { d.k = 0; },
    h: d => (d.k ? `<h3>答案揭曉！</h3><div class="nubar" role="img" aria-label="九個數字的人數：${NUNOB.map((v, i) => `${i + 1} 號 ${v} 人`).join('，')}">${NUNOB.map((v, i) => `<div class="${d.k === i + 1 ? 'my' : ''}"><b>${v}</b><i class="b${i + 1}" style="height:${v}px"></i><span>${i + 1}</span></div>`).join('')}</div><p class="fpts">你猜 ${d.k} 號，有 ${NUNOB[d.k - 1]} 個人。九個數字都有人得獎，人數差不多，沒有哪一個特別多。</p>` : `<h3>哪一個數字的人最多？</h3><div class="nug">${NU9.map(n => `<button data-nu="v:${n}">${nuT(n)}</button>`).join('')}</div>`),
    bot: () => 'v:5', c: (d, a, v) => { if (a !== 'v' || d.k) return; d.k = +v; nuOk(); },
    take: '有一點高高低低，是碰運氣就會有的，像丟骰子一樣。生日的數字，不會決定誰能得獎。', more: ['這個研究在哪裡？', '<p>是美國克里夫蘭州立大學的一位老師在 2017 年寫的。他算了 1901 年到 2010 年的得主，結果跟碰運氣沒有分別。</p>'] },
  { t: '抽籤實驗', o: '最後一個實驗！我抽三張小卡給你。覺得像你就按「像我」，不像就按「不像」。', init: d => { d.L = fShuf(NU9).slice(0, 3); d.n = 0; d.y = 0; },
    h: d => (d.n < 3 ? `<small>第 ${d.n + 1} 張，共 3 張</small><h3 class="nusay">你${NUB[d.L[d.n]][4]}。</h3><div class="nuopt c2"><button data-nu="v:1">👍 像我</button><button data-nu="v:0">👎 不像</button></div>` : `<div class="em xl">🎲</div><h3>你按了 ${d.y} 次「像我」</h3><p class="fpts">秘密是：這三張是隨便抽的，跟你的生日一點關係都沒有！</p><p class="fsub">剛剛抽到的是 ${d.L.join('、')} 號。</p>`),
    bot: () => 'v:1', c: (d, a, v) => { if (a !== 'v' || d.n > 2) return; S.tap(); d.y += +v; d.n++; if (d.n === 3) nuOk(); },
    take: '好聽的話，放在誰身上都有一點像。所以覺得「好準」的時候，記得想一想這個實驗。' },
  nuPick('畢業考', '最後兩題！', [
    { q: '學會生命靈數，最好的用法是？', o: ['跟家人算一算，聊聊像不像', '決定要跟誰當朋友'], a: 0, y: '一起算、一起聊，就是最好的用法。', n: '哪一種不會讓別人難過？' },
    { q: '這 13 課裡，哪一樣是真的，可以帶著走？', o: ['加法、9 的秘密，還有先問「怎麼算的」', '8 號會變有錢'], a: 0, y: '這些本事，在哪裡都用得到。', n: '哪一樣，每次試都會對？' }], { take: '13 課全部完成，恭喜畢業！現在，去看看自己的生命靈數吧。' })
];

/* ---------- 數字圖鑑 ---------- */
/* 卡片代號：n 數字、l 連線、y 九年、a 字母 */
const NUN12 = [...NU9, ...NUM3], nuAll = () => [...NUN12.map(n => 'n' + n), ...FXLINE.map(l => 'l' + nuLk(l)), ...NU9.map(n => 'y' + n)];
FVIEW.ng = () => {
  nuBd1 = 0; const G = (t, a, h) => `<div class="fcard"><h3>${t}</h3><p class="fsub">${a}</p>${h}</div>`, B = (k, h) => `<button data-nu="cd:${k}">${h}</button>`;
  return fTop('🃏 數字圖鑑', 'nl') + G('🔵 數字寶寶', '九個寶寶，還有三個特別的數。', `<div class="nug">${NUN12.map(n => B('n' + n, nuT(n))).join('')}</div>`) + G('🔗 八條連線', '三格都亮，就連成一條。', `<div class="nug g4">${FXLINE.map(l => B('l' + nuLk(l), nuLT(nuLk(l)))).join('')}</div>`) + G('🎡 九年一圈', '每一年有一個主題。', `<div class="nug">${NU9.map(n => B('y' + n, nuYT(n) + `<small>${FNYEAR[n][1]}</small>`)).join('')}</div>`)
    + G('🔤 英文字母表', '字母從 1 排到 9，再從 1 開始。', `<div class="nuab">${NU9.map(n => `<div class="b${n}"><b>${n}</b><span>${[...NUAB[n]].join(' ')}</span></div>`).join('')}</div>`) + fFoot;
};
FVIEW.nc = k => {
  const A = k && nuAll().includes(k) ? nuAll().filter(x => x[0] === k[0]) : null; if (!A) return FVIEW.ng(); const i = A.indexOf(k), v = k.slice(1); let h, t;
  if (k[0] === 'n') { const n = +v, o = FNUM[n], x = FXNUM[NUN12.indexOf(n)], L = nuLns(Array(10).fill(1)).filter(l => l[0].includes(n)); t = `${n} 號`; h = `<div class="fcard ftype">${nuBigC(n)}${fEn(o.en, o.n, o.e)}<p>${o.tag}。${o.desc}</p>${n < 10 ? `<h4>✨ 剛剛好的時候</h4><p class="nul">${NUB[n][4]}。</p><h4>🔥 太用力的時候</h4><p class="nul">${NUB[n][5]}。可以試試：${NUB[n][6]}</p>` : `<h4>🧮 怎麼來的？</h4><p class="nul">生日加起來，加到 ${n} 就停。繼續加會變成 ${FTE.digits(n)} 號。</p>`}<h4>👍 拿手的事</h4><ul>${x.good.map(g => `<li>${g}</li>`).join('')}</ul><h4>🏠 生活小例子</h4><p class="nul">${x.ex}</p></div>${n < 10 ? `<div class="fcard"><h3>有 ${n} 的連線</h3><div class="nug g4">${L.map(l => `<button data-nu="cd:l${nuLk(l)}">${nuLT(nuLk(l))}</button>`).join('')}</div><h3>${n} 號任務卡</h3><p>${NUTASK[n]}</p></div>` : ''}`; }
  else if (k[0] === 'l') { const l = nuLi(v); t = l[1]; h = `<div class="fcard ftype">${nuLB(v)}<h4>三個寶寶一起合作</h4>${l[0].map(n => fDl(nuNm(n), `力量是${NUB[n][2]}。`)).join('')}</div>`; }
  else { const n = +v, Y = FNYEAR[n]; t = `第 ${n} 年`; h = `<div class="fcard ftype">${nuWheel(n)}${nuYB(n)}<h4>🎯 可以試試</h4>${fUl(Y[3])}</div>`; }
  return fTop('🃏 ' + t, 'ng') + h + `<div class="frow"><button class="fbtn b2" data-nu="cd:${A[(i - 1 + A.length) % A.length]}">⬅️ 上一張</button><button class="fbtn b2" data-nu="cd:${A[(i + 1) % A.length]}">下一張 ➡️</button></div>` + fFoot;
};
NUCMD.cd = n => { S.tap(); fGoTo('nc:' + n); nuTop(); };

/* ---------- 名詞小字典 ---------- */
FVIEW.nw = () => fTop('📖 名詞小字典', 'nl') + `<div class="fcard"><p>看到不懂的詞，就來這裡找。</p>${NUWD.map(([w, z, t, k]) => `<div class="nuwdr"><h4>${nuZ(w, z)}</h4><p>${t}</p><button class="fln" data-nu="go:${k}">第 ${nuNo1(k)} 課有教 ›</button></div>`).join('')}</div>` + fFoot;

/* ---------- 看我的生命靈數：一步一步讀 ---------- */
/* 只用命運好好玩現在選到的那個人（fMe），這裡不存任何生日或數字 */
FWHO.push('nm'); let nuG = 0, nuBd1 = 0;
function nuHome() { const v = nuBd1 ? 'nm' : 'all'; nuBd1 = 0; return v; } // 填完生日要去哪一頁（fam.js 會問）
const nuMeQ = () => [fMe.y, fMe.m, fMe.d];
const NUGD = [
  ['🧮', '把我的生日加起來', q => { const s = nuSum(q), L = nuLife(q); let h = nuDate(q) + nuLine(q), v = s; while (v > 9 && !nuBig(v)) { const w = FTE.digits(v); h += nuEq(nuSpl(v), w); v = w; } return h + `<p>${nuBig(L.n) ? `加到 ${L.n} 就停，這是特別的數。繼續加會變成 ${L.r}。` : `最後的答案是 ${L.n}。`}</p>`; }, 'N2'],
  ['🏠', '我的生命靈數', q => { const n = nuLife(q).n; return `<div class="nures">${nuFig(n)}</div><h3>${nuNm(n)}</h3><p class="ftag">${FNUM[n].tag}</p><p>${FNUM[n].desc}</p>${nuBig(n) ? `<p>你也有 ${FTE.digits(n)} 號${NUB[FTE.digits(n)][0]}的樣子。${FNUM[FTE.digits(n)].desc}</p>` : ''}`; }, 'N3'],
  ['⚖️', '我的力量轉盤', q => { const n = nuLife(q).r; return fDl('✨ 剛剛好的時候', NUB[n][4] + '。') + fDl('🔥 太用力的時候', NUB[n][5] + '。') + fDl('🎯 可以試試', NUB[n][6]); }, 'N4'],
  ['🎂', '生日數和天賦數', q => { const s = nuSum(q), G = nuGift(s); return fDl(`📅 生日數是 ${nuRt(q[2])}`, `你是 ${q[2]} 號出生的：${FXDAY[q[2] - 1]}。`) + (G.length ? fDl(`🎒 天賦數是 ${G.join(' 和 ')}`, G.map(n => `${n} 的力量是${NUB[n][2]}`).join('，') + '。') : fDl('🎒 天賦數', '你的總和只有一位數，不用拆開，所以沒有天賦數。這樣的生日很少見。')); }, 'N6'],
  ['🔢', '我的九宮格', q => { const c = nuCt(q), on = NU9.filter(n => c[n]); return nuGrid(c, { name: 1 }) + `<p>你亮了 ${on.length} 格。</p>` + on.map(n => fDl(`${n} ${NUB[n][2]}${c[n] > 1 ? `，有 ${c[n]} 顆` : ''}`, c[n] > 1 ? FXN9[n - 1][1] + '。' : NUB[n][4] + '。')).join(''); }, 'N7'],
  ['🔗', '我的連線', q => { const c = nuCt(q), L = nuLns(c); return nuGrid(c, { ln: L.map(l => l[0]) }) + (L.length ? `<p>你有 ${L.length} 條連線。</p>` + L.map(l => fDl(`${l[0].join('、')} ${l[1]}`, l[2] + '。')).join('') : '<p>這次沒有排成一直線，沒關係，很多人都這樣。看看哪幾格最亮就好。</p>'); }, 'N8'],
  ['🌱', '挑一個小任務', q => { const c = nuCt(q), M = NU9.filter(n => !c[n]); return `<p>每個人都有沒亮的格子。你有 ${M.length} 格，挑一個喜歡的來玩！</p>` + M.map(n => fDl(`${n} ${NUB[n][2]}`, NUTASK[n])).join(''); }, 'N9'],
  ['🎡', '今年走到哪裡', q => { const y = new Date().getFullYear(), n = FTE.yearNo(q[1], q[2], y); return nuWheel(n) + `<p class="fsub nusk">${y} 年，加上 ${q[1]} 月 ${q[2]} 日。</p><h3>${NUYE[n]} 第 ${n} 年：${FNYEAR[n][1]}</h3><p>${NUYR[n]}</p><h4>🎯 可以試試</h4>${fUl(FNYEAR[n][3])}<p>明年會走到第 ${n % 9 + 1} 年「${FNYEAR[n % 9 + 1][1]}」。</p>`; }, 'N10']
];
FVIEW.nm = () => {
  const top = fTop('🔮 看我的生命靈數', 'nl'); if (!fMe) { nuG = 0; return top + `<div class="fcard fneed"><p>先輸入生日，再一步一步帶你看自己的數字。</p><button class="fbtn" data-nu="bd">✨ 輸入生日</button><p class="fsub">生日在這台裝置裡算。要不要記住，由你選。生命靈數只用到年、月、日。</p></div>` + fFoot; }
  nuG = Math.min(nuG, NUGD.length - 1); const [e, t, body, k] = NUGD[nuG], last = nuG === NUGD.length - 1;
  return top + `<div class="nudots" aria-label="第 ${nuG + 1} 步，共 ${NUGD.length} 步">${NUGD.map((_, i) => `<i class="${i < nuG ? 'done' : i === nuG ? 'on' : ''}"></i>`).join('')}</div><div class="fcard nust"><small>第 ${nuG + 1} 步，共 ${NUGD.length} 步</small><h3>${e} ${t}</h3><div class="nurd">${body(nuMeQ())}</div><button class="fln" data-nu="go:${k}">忘記了？第 ${nuNo1(k)} 課有教 ›</button><div class="frow">${nuG ? '<button class="fbtn b2" data-nu="gd:-1">⬅️ 上一步</button>' : ''}${last ? '<button class="fbtn" data-fv="num">🔢 看完整的說明</button>' : '<button class="fbtn" data-nu="gd:1">下一步 ➡️</button>'}</div></div><p class="fnote">這是用來聊天、認識自己的遊戲。覺得哪一句像、哪一句不像？跟家人說說看！</p>` + fFoot;
};
NUCMD.bd = () => { nuBd1 = 1; hgBd1 = 0; zsBd1 = 0; const b = document.createElement('button'); b.dataset[fPid ? 'fa' : 'fv'] = fPid ? 'edit:' + fPid : 'form'; fClick({ target: b }); }; // 從這裡去填生日，填完就回到這裡
NUCMD.gd = v => { S.tap(); nuG = Math.max(0, nuG + +v); fRender(); nuTop(); };
