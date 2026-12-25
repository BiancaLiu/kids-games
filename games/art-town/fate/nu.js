/* 【fate/nu.js】生命靈數學堂：學堂首頁、上課的畫面、玩法和第 1～5 課（文字在 nu-data.js，圖在 nu-pics.js） */
/* 存檔：kg_world.nu = { l: { 課: 幾顆星 }, p: [學到哪一課, 哪一步] }；第一次學完一課的 5 金幣記在帳本（why 'nu'，ref 是課的代號）。
   兩台裝置各學各的時，帳本會合起來，所以「學完了沒」兩邊都看。
   這裡只記學到哪一課。生日一律用命運好好玩原本的 fMe，不另外存，也不能放進 kg_world（規則在 fate/fate.js 最上面）。
   算法跟 fate/engine.js 一樣：FTE.lifeNo（每個數字全部加起來，加到 11、22、33 就停）、FTE.yearNo（流年，一定加到一位數）。 */
const NUPAY = 5, NUSTEP = {}; // 課的代號 → 步驟
let nu = null, nuAd = 0;
const nuGet = () => { const y = world().nu || {}, l = Object.assign({}, y.l), L = ledger(); for (const k in L) if (L[k].why === 'nu' && L[k].ref && !l[L[k].ref]) l[L[k].ref] = 1; return { l, p: y.p || null }; };
const nuSave = f => { const w = world(), y = w.nu = w.nu || {}; y.l = y.l || {}; f(y); saveWorld(w); };
const nuPaid = r => Object.values(ledger()).some(e => e.why === 'nu' && e.ref === r);
const nuLs = k => NUL.find(x => x[0] === k) || NUX[k], nuNo1 = k => NUL.findIndex(x => x[0] === k) + 1, nuNext = () => { const s = nuGet(); return (NUL.find(x => NUSTEP[x[0]] && !s.l[x[0]]) || [])[0]; };

/* ---------- 小零件 ---------- */
const nuZ1 = (c, z) => { const t = (z.match(/[ˊˇˋ˙]/) || [''])[0], s = z.replace(/[ˊˇˋ˙]/g, ''); return `<span class="nuz"><b>${c}</b><span>${t === '˙' ? '<i>˙</i>' : ''}${[...s].map(x => `<i>${x}</i>`).join('')}</span>${t && t !== '˙' ? `<u>${t}</u>` : ''}</span>`; };
const nuZ = (w, z) => { const Z = z.split(' '); return `<span class="nuhg">${[...w].map((c, i) => nuZ1(c, Z[i] || '')).join('')}</span>`; }; // 國字右邊放注音
const nuOwl = t => `<div class="nuowl">${FOWL}<p>${t}</p></div>`;
const nuMore = (t, h) => `<details class="fhow"><summary>🔎 ${t}</summary><div>${h}</div></details>`;
const nuMsg = () => `<p class="numsg ${nu.msg && !nu.gd ? 'bad' : ''}" role="status">${nu.msg || ''}</p>`;

/* ---------- 每一步怎麼玩 ---------- */
/* 步驟 = { t 標題, o 老師說的話, init(d), h(d) 畫面, c(d, 指令, 值) 點了以後, bot(d) 自動測試按哪裡, take 學到什麼, more: [標題, 內容] } */
const nuOk = () => { nu.ok = 1; S.win(); }, nuNo = m => { nu.miss++; nu.msg = m; nu.gd = 0; S.no(); }, nuGood = m => { nu.msg = m; nu.gd = 1; S.ok(); };
const nuCnt = (d, w = '題') => (d.r.length > 1 ? `<small>第 ${d.n + 1} ${w}，共 ${d.r.length} ${w}</small>` : '');
const nuNxt = (d, w) => (d.n < d.r.length - 1 ? `<button class="fbtn" data-nu="n">${w} ➡️</button>` : '');
/* 選一選。R = [{ q 題目, top 圖, o 選項, a 第幾個對, y 為什麼, n 選錯時的提示, c 幾欄, keep 不要洗牌 }] */
const nuPick = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = (typeof R === 'function' ? R() : R).map(q => ({ q, s: q.keep ? q.o.map((_, i) => i) : fShuf(q.o.map((_, i) => i)) })); d.n = 0; d.no = []; },
  h: d => { const { q, s } = d.r[d.n], dn = d.dn; return `${nuCnt(d)}${q.top || ''}<h3>${q.q}</h3><div class="nuopt ${q.c || ''}">${s.map(i => `<button data-nu="a:${i}"${dn ? ' disabled' : ''} class="${dn && i === q.a ? 'ok' : d.no.includes(i) ? 'no' : ''}">${q.o[i]}</button>`).join('')}</div>${dn ? `<p class="numsg">✅ ${q.y}</p>${nuNxt(d, '下一題')}` : nuMsg()}`; },
  bot: d => (d.dn ? 'n' : 'a:' + d.r[d.n].q.a),
  c: (d, a, v) => { const { q } = d.r[d.n]; if (a === 'a' && !d.dn) { if (+v === q.a) { d.dn = 1; nu.msg = ''; S.ok(); if (d.n === d.r.length - 1) nuOk(); } else if (!d.no.includes(+v)) { d.no.push(+v); nuNo(q.n || '再看一次，你可以的！'); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.no = []; nu.msg = ''; } } }, x);
/* 翻牌配對。P = [[牌 A, 牌 B, 配到時說什麼]] */
const nuMem = (t, o, P, x = {}) => Object.assign({ t, o, init: d => { d.p = typeof P === 'function' ? P() : P; d.k = fShuf(d.p.flatMap((_, i) => [[i, 0], [i, 1]])); d.up = []; d.got = []; },
  h: d => `<div class="numem">${d.k.map(([i, s], n) => { const g = d.got.includes(i), u = g || d.up.includes(n); return `<button data-nu="f:${n}" class="${g ? 'got' : u ? 'up' : ''}"${u ? ' disabled' : ''} aria-label="${u ? '翻開的牌' : '第 ' + (n + 1) + ' 張牌'}">${u ? d.p[i][s] : '🌟'}</button>`; }).join('')}</div>${nuMsg()}`,
  bot: d => (d.up.length > 1 ? '' : 'f:' + d.k.findIndex(([i], n) => !d.got.includes(i) && !d.up.includes(n) && (d.up.length ? i === d.k[d.up[0]][0] : 1))),
  c: (d, a, v) => { if (a !== 'f' || d.up.length > 1) return; S.tap(); d.up.push(+v); if (d.up.length < 2) { nu.msg = ''; return; } const [p, q] = d.up.map(n => d.k[n][0]); if (p === q) { d.got.push(p); d.up = []; nuGood('✅ ' + d.p[p][2]); if (d.got.length === d.p.length) nuOk(); } else { nu.msg = '記住它們的位置，再試一次'; nu.gd = 1; const D = d; setTimeout(() => { if (nu && nu.d === D && D.up.length > 1) { D.up = []; if (fV === 'nls') fRender(true); } }, 1100); } } }, x);
/* 一個一個認識：L 是代號，card(k) 大卡片，tile(k) 小圖 */
const nuMeet = (t, o, L, card, tile, x = {}) => Object.assign({ t, o, init: d => { d.s = []; d.k = null; },
  h: d => `${d.k ? `<div class="fpts nubig">${card(d.k)}</div>` : ''}<div class="nug ${x.g || ''}">${L.map(k => `<button data-nu="k:${k}" class="${d.k === k ? 'new' : d.s.includes(k) ? 'seen' : ''}">${tile(k, d.s.includes(k))}</button>`).join('')}</div><p class="fsub">認識了 ${d.s.length} 個，共 ${L.length} 個</p>`,
  bot: d => 'k:' + L.find(k => !d.s.includes(k)),
  c: (d, a, v) => { if (a !== 'k') return; S.tap(); v = L.find(x => String(x) === v); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === L.length && !nu.ok) nuOk(); }, up: 1 }, x);
/* 暖身：先想起上一課 */
const nuWarm = R => nuPick('暖身', '先想一想上一課學的！', R);
/* 分籃子。B = [[代號, 籃子上的字]]，L = [[句子, 哪一籃, 為什麼]] */
const nuSort = (t, o, B, L, x = {}) => Object.assign({ t, o, init: d => { d.l = typeof L === 'function' ? L() : L; d.n = 0; d.c = {}; },
  h: d => { const q = d.l[d.n]; return `${q ? `<small>第 ${d.n + 1} 句，共 ${d.l.length} 句</small><h3 class="nusay">${q[0]}</h3>` : '<h3>全部分好了！</h3>'}<div class="nubk${B.length > 2 ? ' c3' : ''}">${B.map(([k, w]) => `<button data-nu="b:${k}"${q ? '' : ' disabled'}><span>${w}</span><small aria-hidden="true">🧺 × ${d.c[k] || 0}</small></button>`).join('')}</div>${nuMsg()}`; },
  bot: d => 'b:' + d.l[d.n][1],
  c: (d, a, v) => { const q = d.l[d.n]; if (a !== 'b' || !q) return; if (v !== String(q[1])) return nuNo(x.no || '再讀一次，換另一籃看看。'); d.c[v] = (d.c[v] || 0) + 1; d.n++; nuGood('✅ ' + q[2]); if (d.n === d.l.length) nuOk(); } }, x);
/* 加加看。R = [{ who 誰, q: [年,月,日], t 標題, own 自己算總和（不收集彈珠）, stop 加到 11、22、33 要不要停, end(答案, 誰) 最後說什麼 }] */
const nuSpl = n => String(n).split('').map(Number), nuSum = q => nuFlat(q).reduce((a, b) => a + b, 0), nuBig = n => NUM3.includes(n);
const nuKid = n => NUME[n].slice(1), nuWho = n => `${NUME[n][0]} ${n}`, nuLife = q => FTE.lifeNo(...q);
const nuRnd = () => [rnd(1950, 2025), rnd(1, 12), rnd(1, 28)];
const nuEq = (A, s) => `<p class="nueq">${A.join(' + ')} = <b>${s}</b></p>`;
const nuAdd = (t, o, R, x = {}) => {
  const set = d => { const q = d.r[d.n]; Object.assign(d, { L: nuFlat(q.q), g: [], w: [], dn: 0, no: [], log: '' }); d.sum = d.L.reduce((a, b) => a + b, 0); d.ph = q.own ? 'o' : 't'; if (q.own) d.op = fShuf([d.sum, d.sum + 1, d.sum - 1, d.sum + (d.sum > 12 ? -2 : 2)]); };
  const after = (d, v) => { const q = d.r[d.n]; d.cur = v; d.no = []; if (v < 10) return fin(d, v); d.ph = nuBig(v) && q.stop ? 's' : 'k'; };
  const fin = (d, v) => { const q = d.r[d.n]; d.dn = 1; d.ph = ''; d.ans = v; nu.msg = ''; S.ok(); d.y = q.end ? q.end(v, q.who, d) : `${q.who ? q.who + '的' : ''}生命靈數是 ${v} 號，${NUB[v][0]}！`; if (d.n === d.r.length - 1) nuOk(); };
  return Object.assign({ t, o, init: d => { d.r = typeof R === 'function' ? R() : R; d.n = 0; set(d); },
    h: d => { const q = d.r[d.n], tot = d.g.reduce((a, i) => a + d.L[i], 0), [a, b] = nuSpl(d.cur || 0);
      return `${nuCnt(d)}<h3>${q.t || `${NUME[q.who][0]} ${q.who}的生日`}</h3>${nuDate(q.q, (i, n) => nuBall(n, d.g.includes(i) ? 'gone' : '', d.ph === 't' ? 'b:' + i : '', d.g.includes(i)))}`
        + (d.ph === 't' ? `<p class="fsub">一顆一顆點，把彈珠收進罐子裡。</p><div class="nujar"><span>${d.g.map(i => nuBall(d.L[i], 'sm')).join('') || '<small>罐子是空的</small>'}</span><b>${tot}</b></div>${nuMsg()}` : '') + d.log
        + (d.ph === 'o' ? `<h3>全部加起來是多少？</h3><div class="nuopt c4">${d.op.map(v => `<button data-nu="s:${v}" class="${d.no.includes(v) ? 'no' : ''}">${v}</button>`).join('')}</div>${nuMsg()}` : '')
        + (d.ph === 's' ? `<div class="nust2"><h3>加到 ${d.cur} 了，這是特別的數！</h3><p>要停在這裡，還是繼續加？兩種都可以選。</p><div class="nuopt c2"><button data-nu="e:1">✋ 停在 ${d.cur}</button><button data-nu="e:0">➕ 繼續加</button></div></div>` : '')
        + (d.ph === 'k' ? `<h3>${d.cur} 拆成 ${nuBall(a, 'sm')} 和 ${nuBall(b, 'sm')}，加起來是多少？</h3><div class="nupad">${Array.from({ length: 12 }, (_, i) => `<button data-nu="k:${i + 1}" class="${d.no.includes(i + 1) ? 'no' : ''}">${i + 1}</button>`).join('')}</div>${nuMsg()}` : '')
        + (d.dn ? `<div class="nures">${nuFig(d.ans)}</div><p class="numsg">✅ ${d.y}</p>${nuNxt(d, q.nx || '下一個')}` : ''); },
    bot: d => (d.dn ? 'n' : d.ph === 't' ? 'b:' + d.L.findIndex((_, i) => !d.g.includes(i)) : d.ph === 'o' ? 's:' + d.sum : d.ph === 's' ? 'e:' + (d.n % 2) : 'k:' + nuSpl(d.cur).reduce((a, b) => a + b, 0)),
    c: (d, a, v) => { v = +v;
      if (a === 'n' && d.dn) { S.tap(); d.n++; nu.msg = ''; return set(d); }
      if (a === 'b' && d.ph === 't' && !d.g.includes(v)) { d.g.push(v); if (d.L[v]) nuGood(''); else nuGood('0 加進來，罐子裡一樣多。'); if (d.g.length === d.L.length) { d.log = nuEq(d.g.map(i => d.L[i]), d.sum); nu.msg = ''; after(d, d.sum); } }
      if (a === 's' && d.ph === 'o') { if (v !== d.sum) { if (!d.no.includes(v)) d.no.push(v); return nuNo('差一點點！一顆一顆慢慢加，再試一次。'); } nuGood(''); d.log = nuEq(d.L, d.sum); after(d, d.sum); }
      if (a === 'e' && d.ph === 's') { d.stp = v; if (v) { return fin(d, d.cur); } S.tap(); d.ph = 'k'; }
      if (a === 'k' && d.ph === 'k') { const s = nuSpl(d.cur).reduce((x, y) => x + y, 0); if (v !== s) { if (!d.no.includes(v)) d.no.push(v); return nuNo(`再算一次，${nuSpl(d.cur).join(' 加 ')} 是多少呢？`); } nuGood(''); d.log += nuEq(nuSpl(d.cur), s); after(d, s); } } }, x);
};
/* 抓數字：L 是一堆數字，ok(n) 對不對，y(n) 抓對說什麼，no(n) 抓錯說什麼 */
const nuCatch = (t, o, F, x = {}) => Object.assign({ t, o, init: d => { Object.assign(d, F()); d.g = []; d.no = []; d.need = d.L.filter(d.ok).length; },
  h: d => `${d.q ? `<h3>${d.q}</h3>` : ''}<p class="fsub">抓到 ${d.g.length} 個，共 ${d.need} 個</p><div class="nucat ${x.g || ''}">${d.L.map(n => { const k = d.g.includes(n); return `<button data-nu="g:${n}" class="${k ? 'got' : d.no.includes(n) ? 'no' : ''}"${k ? ' disabled' : ''}>${n}</button>`; }).join('')}</div>${nuMsg()}`,
  bot: d => 'g:' + d.L.find(n => d.ok(n) && !d.g.includes(n)),
  c: (d, a, v) => { v = +v; if (a !== 'g' || d.g.includes(v)) return; if (!d.ok(v)) { if (!d.no.includes(v)) d.no.push(v); return nuNo(d.noY(v)); } d.g.push(v); nuGood('✅ ' + d.y(v)); if (d.g.length === d.need) nuOk(); } }, x);

/* ---------- 第 1 課：生命靈數是什麼 ---------- */
const NUOLD = { a: ['📐', '兩千五百年前', '古希臘的畢達哥拉斯', '他很喜歡數字，覺得數字裡藏著世界的秘密。不過，沒有證據說他用生日算過個性。'], b: ['📚', '一百多年前', '美國的巴利葉特太太', '她寫了好幾本書，教大家用數字認識自己。現在常見的玩法，大約從這個時候開始流行。'], c: ['🎂', '現在', '很多國家的人', '大家把西元生日的數字加起來，找出一個代表自己的數字，再拿來聊天。'] };
NUSTEP.N1 = [
  nuMeet('三個小故事', '生命靈數，就是用生日的數字玩的遊戲。它是從哪裡來的？三個故事都點開看！', Object.keys(NUOLD), k => { const x = NUOLD[k]; return `<div class="em xl">${x[0]}</div><h3>${x[1]}，${x[2]}</h3><p>${x[3]}</p>`; }, k => `<span class="em">${NUOLD[k][0]}</span><b>${NUOLD[k][1]}</b>`, { take: '喜歡數字的人很早就有。用生日加總的玩法，大約是一百多年前才流行的。', more: ['為什麼有人說它是畢達哥拉斯發明的？', '<p>畢達哥拉斯很有名，所以很多書都說是他發明的。可是研究的人找不到證據，說他的學生用生日算過命。</p>'] }),
  nuSort('用得到，還是用不到？', '算生命靈數，要準備什麼？把每一樣放進對的籃子！', [[1, '🧮 用得到'], [0, '🙅 用不到']], () => fShuf([['西元幾年出生', 1, '年份的每個數字都要加。'], ['幾月出生', 1, '月份也要加。'], ['幾號出生', 1, '日子也要加。'], ['幾點幾分出生', 0, '生命靈數不看時間。'], ['家裡的電話號碼', 0, '電話號碼不用，也不要告訴陌生人。'], ['最喜歡的顏色', 0, '顏色不是數字，加不起來。']]), { no: '想一想：生日蛋糕那一天，日曆上會寫什麼？', take: '只要西元的年、月、日就夠了。' }),
  nuPick('民國換成西元', '台灣的生日常常寫民國。記住一個小秘訣：民國加上 1911，就是西元！', [
    { q: '小星是民國 103 年出生的，西元是哪一年？', top: '<div class="nubg">103 + 1911 = ？</div>', c: 'c3', o: ['2014 年', '2010 年', '1911 年'], a: 0, y: '103 加 1911，等於 2014。', n: '先算 100 加 1911，再加 3。' },
    { q: '阿福是民國 102 年出生的，西元是哪一年？', top: '<div class="nubg">102 + 1911 = ？</div>', c: 'c3', o: ['2013 年', '2103 年', '2011 年'], a: 0, y: '102 加 1911，等於 2013。', n: '小星是 2014 年，阿福比小星早一年。' },
    { q: '反過來想！西元 2015 年是民國幾年？', top: '<div class="nubg">2015 − 1911 = ？</div>', c: 'c3', o: ['民國 104 年', '民國 115 年', '民國 94 年'], a: 0, y: '2015 減 1911，等於 104。', n: '民國 103 年是 2014 年，再多一年呢？' }], { take: '生命靈數用的是西元。生日寫民國的，先加 1911 再開始算。', more: ['如果用民國來加，會怎麼樣？', '<p>答案會變得不一樣，因為用的數字不同。這也告訴我們一件事：這些數字是人訂出來的，換一種日曆，答案就會換。</p>'] }),
  nuPick('想一想', '三題小測驗！', [
    { q: '生命靈數是用什麼算的？', o: ['西元生日的數字', '自己最喜歡的數字'], a: 0, y: '把年、月、日的數字都加起來。', n: '剛剛放進「用得到」籃子的是什麼？' },
    { q: '科學家證明生命靈數是準的嗎？', o: ['沒有，所以我們當成遊戲來玩', '有，每個人都一定準'], a: 0, y: '有人做過研究，找不到生日數字會決定什麼的證據。最後一課會帶你看。', n: '如果換成民國，答案就不一樣了，想想看。' },
    { q: '學生命靈數，可以練到什麼真的本事？', o: ['加法', '飛起來'], a: 0, y: '每算一個生日，就練習一次加法！', n: '我們要把好多數字加起來喔。' }], { take: '一邊玩，一邊把加法練得又快又準。下一課就開始加！' })
];

/* ---------- 第 2 課：把生日加起來 ---------- */
NUSTEP.N2 = [
  nuPick('拆開兩位數', '超過 9 的數字有兩格。左邊叫十位，右邊叫個位。先練習把它拆開！', [
    { q: '15 可以拆成哪兩個數字？', top: `<div class="nubg">15</div>`, c: 'c3', o: ['1 和 5', '10 和 5', '7 和 8'], a: 0, y: '左邊是 1，右邊是 5。', n: '看左邊那一格寫什麼，右邊那一格寫什麼。' },
    { q: '23 拆開以後，加起來是多少？', top: `<div class="nubg">23</div>`, c: 'c3', o: ['5', '6', '23'], a: 0, y: '2 加 3，等於 5。', n: '先拆成 2 和 3，再加起來。' },
    { q: '10 拆開以後，加起來是多少？', top: `<div class="nubg">10</div>`, c: 'c3', o: ['1', '10', '0'], a: 0, y: '1 加 0，還是 1。', n: '拆成 1 和 0。加 0 會變多嗎？' }], { take: '拆成左邊和右邊，再加起來。這一招等一下一直會用到！' }),
  nuAdd('收集彈珠', '這是小星的生日。每個數字都是一顆彈珠，全部收進罐子裡，看看一共是多少！', [{ who: '小星', q: nuKid('小星') }, { who: '阿福', q: nuKid('阿福') }], { take: '先全部加起來。超過 9 就拆開，再加一次，直到剩下一位數。' }),
  nuMem('翻牌配對', '左右兩格加起來，會變成多少？把它們配成一對！', () => fShuf([10, 12, 13, 14, 15, 16, 17, 18, 21, 23, 25, 30]).reduce((A, n) => (A.length < 6 && !A.some(m => FTE.digits(m) === FTE.digits(n)) ? A.concat(n) : A), []).map(n => [`<b class="nuk">${n}</b>`, nuBall(FTE.digits(n)), `${n} 拆開是 ${nuSpl(n).join(' 加 ')}，等於 ${FTE.digits(n)}。`]), { take: '看到兩位數，馬上就知道會變成幾號，你好厲害！' }),
  nuAdd('自己加加看', '這次先不收彈珠，自己算算看！可以用手指，也可以拿紙筆。', [{ who: '小虎', q: nuKid('小虎'), own: 1 }, { who: '小月', q: nuKid('小月'), own: 1 }, { who: '小雨', q: nuKid('小雨'), own: 1 }], { take: '五個小朋友都算好了：小星 6 號、阿福 4 號、小雨 9 號、小虎 3 號、小月 5 號。', more: ['算得更快的方法', '<p>先找加起來是 10 的好朋友，例如 7 和 3、8 和 2。湊成 10 以後，再加剩下的，就不容易算錯。</p>'] }),
  nuPick('想一想', '三題小測驗！', [
    { q: '生日裡的 0 要怎麼辦？', o: ['加 0 不會變，可以跳過', '遇到 0 就全部重來'], a: 0, y: '0 加進來，總數一樣多。', n: '罐子裡放進 0 顆彈珠，會變多嗎？' },
    { q: '全部加起來是 19，接下來呢？', c: 'c2', o: ['1 + 9 = 10，再 1 + 0 = 1', '19 就是答案'], a: 0, y: '有時候要拆兩次。加到剩一位數才停。', n: '10 還是兩位數，要再拆一次喔。' },
    { q: '先加月日，再加年，答案會不一樣嗎？', o: ['不會，加法換順序，答案一樣', '會，一定要從年開始'], a: 0, y: '加法可以換順序。所以可以先挑好算的加。', n: '3 加 5，和 5 加 3，有沒有一樣？' }], { take: '你會算生命靈數了！想多練習，可以去學堂的「加法練習場」。' })
];

/* ---------- 第 3 課：九個數字寶寶 ---------- */
const nuT = n => `${nuFig(n)}<b>${n} 號</b>`, nuNm = n => `${n} 號${NUB[n][0]}`;
const nuBigC = n => `${nuFig(n, 'big')}<h3>${nuNm(n)}</h3><p class="ftag">力量是「${NUB[n][2]}」</p><p>${NUB[n][3]}</p>`;
NUSTEP.N3 = [
  nuWarm([{ q: '總和是 14，會變成幾號？', c: 'c3', o: ['5 號', '4 號', '14 號'], a: 0, y: '1 加 4，等於 5。', n: '把 14 拆成 1 和 4。' }, { q: '民國加上多少，就是西元？', c: 'c3', o: ['1911', '2000', '100'], a: 0, y: '民國 100 年，就是西元 2011 年。', n: '民國 103 年是西元 2014 年。' }]),
  nuMeet('認識九個寶寶', '每個數字都有一個寶寶，每個寶寶有一種力量。全部點點看！', NU9, nuBigC, nuT, { take: '九個寶寶都打過招呼了！看他們手上拿什麼，就會想起他的力量。', more: ['寶寶是哪裡來的？', '<p>寶寶的樣子和名字，是我們自己畫、自己取的。每個數字代表什麼，用的是大部分老師都有的說法。</p>'] }),
  nuMem('翻牌配對', '把寶寶和他的力量配成一對。', () => fShuf(NU9).slice(0, 6).map(n => [nuFig(n), `<b class="nuw">${NUB[n][2]}</b>`, `${nuNm(n)}的力量是${NUB[n][2]}。`]), { take: '1 主見、2 合作、3 表達、4 條理、5 變化、6 照顧、7 思考、8 目標、9 分享。' }),
  nuPick('這句話是誰說的？', '聽聽看，這句話最像哪一個寶寶說的？', () => { const L = fShuf(NUWHO).reduce((A, x) => (A.length < 6 && !A.some(y => y[1] === x[1]) ? A.concat([x]) : A), []); return L.map(([s, n]) => ({ q: s, c: 'c2', o: [n, ...fShuf(NU9.filter(m => m !== n)).slice(0, 3)].map(nuT), a: 0, y: `是${nuNm(n)}，他的力量是${NUB[n][2]}。`, n: '看看他們手上拿的東西，再想一想。' })); }, { take: '這些話，你自己是不是也說過好幾句？每個人身上，九種力量都有一點。' }),
  nuPick('想一想', '三題小測驗！', [
    { q: '手上拿著放大鏡，喜歡問為什麼的是誰？', c: 'c3', o: [7, 3, 8].map(nuT), a: 0, y: '7 號找答案寶寶，力量是思考。', n: '放大鏡是拿來找東西的。' },
    { q: '8 號比 1 號厲害嗎？', o: ['沒有，數字大小不是分數', '對，數字越大越厲害'], a: 0, y: '這裡的數字像名字，不像考試的分數。', n: '1 號帶頭，8 號訂目標，誰比較厲害呢？' },
    { q: '小月是 5 號，她可以喜歡安靜看書嗎？', o: ['當然可以', '不可以，5 號一定要到處跑'], a: 0, y: '數字不能規定你喜歡什麼。', n: '誰可以決定小月喜歡什麼？' }], { take: '數字是聊天的開頭。你像不像那個寶寶，你自己最知道。' })
];

/* ---------- 第 4 課：每個數字都有兩面 ---------- */
NUSTEP.N4 = [
  nuWarm(() => fShuf(NU9).slice(0, 2).map(n => ({ q: `${nuNm(n)}的力量是什麼？`, top: `<div class="nures">${nuFig(n)}</div>`, c: 'c3', o: [n, ...fShuf(NU9.filter(m => m !== n)).slice(0, 2)].map(m => NUB[m][2]), a: 0, y: `${n} 號的力量是${NUB[n][2]}。`, n: '看看他手上拿什麼。' }))),
  { t: '力量轉盤', o: '每種力量都有一個轉盤。轉太小、剛剛好、轉太大，會變成什麼樣子？三個寶寶都試試看！', init: d => { d.L = fShuf([1, 2, 3, 6, 8]).slice(0, 3); d.n = 0; d.v = 0; d.s = []; },
    h: d => { const n = d.L[d.n], T = ['轉太小', '剛剛好', '轉太大'], X = ['力量睡著了，大家都看不到他的本事。', NUB[n][4] + '，大家都喜歡跟他在一起。', NUB[n][5] + '，自己和別人都有點累。']; return `<small>第 ${d.n + 1} 個，共 3 個</small><div class="nudial v${d.v}">${nuFig(n)}</div><h3>${nuNm(n)}</h3><div class="nuopt c3">${T.map((t, i) => `<button data-nu="v:${i + 1}" class="${d.v === i + 1 ? 'on' : ''}">${['🔅', '✨', '🔥'][i]}<br>${t}</button>`).join('')}</div>${d.v ? `<p class="fpts nuone">${X[d.v - 1]}</p>` : ''}${d.s.length === 3 && d.n < 2 ? '<button class="fbtn" data-nu="n">下一個寶寶 ➡️</button>' : ''}`; },
    bot: d => (d.s.length === 3 && d.n < 2 ? 'n' : 'v:' + [1, 2, 3].find(i => !d.s.includes(i))),
    c: (d, a, v) => { if (a === 'v') { S.tap(); d.v = +v; if (!d.s.includes(+v)) d.s.push(+v); if (d.n === 2 && d.s.length === 3 && !nu.ok) nuOk(); } if (a === 'n' && d.s.length === 3 && d.n < 2) { S.tap(); d.n++; d.v = 0; d.s = []; } },
    take: '同一種力量，剛剛好就是優點，太大就會累。你可以自己轉小一點。' },
  nuSort('剛剛好，還是太用力？', '讀一讀寶寶做的事，放進對的籃子。', [[1, '✨ 剛剛好'], [0, '🔥 太用力']], () => { const L = fShuf(NU9).slice(0, 8); return L.map((n, i) => [`${n} 號寶寶${i % 2 ? NUB[n][5] : NUB[n][4]}`, i % 2 ? 0 : 1, i % 2 ? `${NUB[n][2]}的力量轉太大了，轉小一點就好。` : `這就是${NUB[n][2]}的好地方。`]); }, { no: '想一想：這樣做，自己和別人會不會累？', take: '每個數字都有兩面，九個都一樣。' }),
  nuPick('幫寶寶想辦法', '寶寶太用力了，可以怎麼做？', () => fShuf(NU9).slice(0, 4).map(n => ({ q: `${n} 號寶寶${NUB[n][5]}，可以怎麼做？`, top: `<div class="nures">${nuFig(n)}</div>`, o: [n, ...fShuf(NU9.filter(m => m !== n)).slice(0, 2)].map(m => NUB[m][6]), a: 0, y: '這個方法很好，馬上就可以試試看！', n: '哪一個方法，剛好可以解決他遇到的事？' })), { take: '這些小方法，不管你是幾號都可以用。' }),
  nuPick('想一想', '三題小測驗！', [
    { q: '有人說 4 不吉利，這是真的嗎？', o: ['只是聲音聽起來像另一個字', '是真的，4 會帶來壞事'], a: 0, y: '在別的國家，4 只是一個普通的數字。這裡的 4 號，是很可靠的積木寶寶。', n: '把 4 念出來，聽聽看像什麼。' },
    { q: '最好的數字是幾號？', o: ['沒有最好的，每個都有兩面', '8 號，因為會賺大錢'], a: 0, y: '每個數字都有好用的地方，也有要小心的地方。', n: '剛剛九個寶寶，有沒有哪個只有優點？' },
    { q: '有人跟你說：「你是 5 號，所以你一定沒耐心。」可以怎麼回答？', o: ['「耐心可以練習，我正在練。」', '「對，我沒救了。」'], a: 0, y: '數字不能決定你會不會變。練習才會。', n: '哪一句話，會讓你更有力氣？' }], { take: '沒有好數字，也沒有壞數字。' })
];

/* ---------- 第 5 課：11、22、33 ---------- */
NUSTEP.N5 = [
  nuWarm([{ q: '力量轉得太大，可以怎麼辦？', c: 'c2', o: ['轉小一點', '把寶寶換掉'], a: 0, y: '剛剛好，就是優點。', n: '想想那個轉盤。' }, { q: '總和是 22，拆開加起來是多少？', c: 'c3', o: ['4', '22', '2'], a: 0, y: '2 加 2，等於 4。等一下會看到，22 有一點特別！', n: '拆成 2 和 2。' }]),
  nuMeet('三個特別的數', '兩格長得一模一樣的數，看起來很特別。有些老師叫它們「卓越數」。點開看看！', NUM3, n => `${nuFig(n, 'big')}<h3>${nuNm(n)}</h3><p class="ftag">力量是「${NUB[n][2]}」</p><p>${NUB[n][3]}</p><p class="fsub">${nuSpl(n).join(' 加 ')} 等於 ${FTE.digits(n)}，所以他也有 ${FTE.digits(n)} 號${NUB[FTE.digits(n)][0]}的樣子。</p>`, nuT, { take: '11 裡面藏著 2，22 裡面藏著 4，33 裡面藏著 6。' }),
  nuCatch('抓出特別的數', '生日加起來，如果中間出現 11、22、33，就是特別的數。把會變成特別數的，全部抓出來！', () => ({ q: '哪些總和，會加到 11、22 或 33？', L: fShuf([11, 22, 33, 29, 38, 47, ...fShuf([10, 12, 15, 18, 20, 24, 26, 31, 35]).slice(0, 6)]), ok: n => nuBig(n) || nuBig(FTE.digits(n)), y: n => (nuBig(n) ? `${n} 自己就是特別的數。` : `${nuSpl(n).join(' 加 ')} 等於 ${FTE.digits(n)}，抓到了！`), noY: n => `${nuSpl(n).join(' 加 ')} 等於 ${FTE.digits(n)}，不是特別的數。` }), { take: '29、38、47 要拆開一次才看得出來，因為它們都會變成 11。' }),
  nuAdd('停，還是不停？', '這三個人的生日，都會加到特別的數。加到了，你要停下來，還是繼續加？', [['小安', 1], ['小杰', 1], ['林媽媽', 1]].map(([w]) => ({ who: w, q: nuKid(w), stop: 1, own: w !== '小安', end: (v, k, d) => { const s = NUM3.includes(v) ? v : d.sum; return NUM3.includes(v) ? `停在 ${v}，${k}就是 ${v} 號${NUB[v][0]}。繼續加的老師會說是 ${FTE.digits(v)} 號。` : `繼續加，${k}就是 ${v} 號${NUB[v][0]}。停下來的老師會說是 ${s} 號。`; } })), { take: '兩種算法都有人用，沒有誰對誰錯。在「命運好好玩」裡，我們加到 11、22、33 就停。', more: ['為什麼老師們說的不一樣？', '<p>因為這是人訂的規則，就像撲克牌，每一家玩法有一點不同。</p><p>還有一種算法，是年、月、日先各自加到一位數，再合起來。這樣有時候會遇到特別的數，有時候不會。我們把 1950 年到 2026 年的每一天都算過，大約每八天就有一天，兩種算法的答案寫得不一樣。</p>'] }),
  nuPick('想一想', '最後三題，基礎就學完了！', [
    { q: '11 號比 2 號厲害嗎？', o: ['沒有，只是老師的規則不同', '對，兩位數比較厲害'], a: 0, y: '同一個人，有的老師說是 11 號，有的說是 2 號。人沒有變。', n: '換一位老師，這個人就變厲害了嗎？' },
    { q: '2010 年到 2019 年出生的小朋友，會不會加到 33？', o: ['不會，最多只能加到 32', '會，很多人都是 33'], a: 0, y: '數字最大的那一天，是 2019 年 9 月 29 日，加起來是 32。', n: '試試看最大的那一天：2019 年 9 月 29 日。' },
    { q: '網路上兩個網站，說你的數字不一樣，怎麼辦？', o: ['看看它們是怎麼算的', '一直找，找到最好聽的'], a: 0, y: '先問「怎麼算的」，這是很聰明的習慣。', n: '答案不一樣，是不是算法不一樣？' }], { take: '基礎學完了！你會加、會看九個數字，也知道 11、22、33 是怎麼回事。接下來，要把一個生日整個打開來看！' })
];

/* 加法練習場：隨便出的生日，不算課、沒有金幣 */
NUSTEP.P = [nuAdd('加法練習場', '五個生日，都是隨便出的。算算看，會遇到誰？', () => Array.from({ length: 5 }, (_, i) => { const q = nuRnd(); return { q, t: `${q[0]} 年 ${q[1]} 月 ${q[2]} 日`, own: i > 1, stop: 1, end: (v, k, d) => (NUM3.includes(v) ? `停在 ${v}，是 ${v} 號${NUB[v][0]}。繼續加就是 ${FTE.digits(v)} 號。` : `是 ${v} 號${NUB[v][0]}！`) }; }), { take: '五個都算出來了，你的加法越來越快！' })];

/* ---------- 學堂首頁、上課的畫面 ---------- */
const nuLack = (s = nuGet()) => NUST.a.find(k => !s.l[k]); // 基礎還沒學完的第一課
const nuDoor = (v, e, t, a, c = '', off = 0) => `<button class="nudoor ${c}" ${v}${off ? ' disabled' : ''}><i>${e}</i><span><b>${t}</b><small>${a}</small></span><u>${off ? '🔒' : '›'}</u></button>`;
function nuGo(k) { const s = nuGet(), P = NUSTEP[k]; if (!P) return; nu = { k, i: s.p && s.p[0] === k && !s.l[k] ? Math.min(s.p[1], P.length - 1) : 0, m: 0 }; nuStart(); fGoTo('nls'); nuTop(); }
const nuTop = () => { const e = document.querySelector('#fate .ftop'), b = document.querySelector('header'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) - 8)); };
function nuStart() { const p = NUSTEP[nu.k][nu.i]; nu.d = {}; nu.ok = 0; nu.miss = 0; nu.msg = ''; nu.gd = 0; if (p.init) p.init(nu.d); }
function nuClick(s) {
  const i = s.indexOf(':'), a = i < 0 ? s : s.slice(0, i), v = i < 0 ? '' : s.slice(i + 1);
  if (a === 'adult') { S.tap(); nuAd = 1; return fRender(true); }
  if (a === 'go') { S.tap(); return nuGo(v); }
  if (NUCMD[a]) return NUCMD[a](v);
  if (!nu || fV !== 'nls') return;
  if (a === 'next') {
    if (!nu.ok) return; S.tap(); nu.m += nu.miss; const P = NUSTEP[nu.k], k = nu.k;
    if (nu.i < P.length - 1) { nu.i++; const n = nu.i; if (!NUX[k]) nuSave(y => { if (!y.l[k]) y.p = [k, n]; }); nuStart(); fRender(); return nuTop(); }
    const st = nu.m < 4 ? 3 : nu.m < 10 ? 2 : 1; nu.got = 0; if (!NUX[k] && !nuPaid(k)) { nu.got = NUPAY; addLed('nu', { coin: NUPAY }, k); }
    if (!NUX[k]) nuSave(y => { y.l[k] = Math.max(st, y.l[k] || 0); delete y.p; }); nu.end = st; S.win(); confetti(['🌟', '⭐', '✨']); fRender(); return nuTop();
  }
  const p = NUSTEP[nu.k][nu.i], was = nu.ok; if (p.c && p.c(nu.d, a, v)) return; fRender(true);
  if (!was && nu.ok) { const t = document.querySelector('#fate .nutake'); if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else if (p.up) { const t = document.querySelector('#fate .nubig,#fate .nust .fpts'); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
FVIEW.nl = () => {
  nuBd1 = 0; const s = nuGet(), nx = nuNext(), n = NUL.filter(x => s.l[x[0]]).length, lack = nuLack(s), open = !lack || nuAd; nu = null;
  const les = k => { const [, e, t, a, b] = nuLs(k), st = s.l[k], soon = !NUSTEP[k], ok = !soon && (open || st || NUST.a.includes(k)), at = s.p && s.p[0] === k && s.p[1] > 0 && !st; return `<button class="nules ${!ok ? 'lock' : k === nx ? 'next' : st ? 'done' : ''}" data-nu="go:${k}"${ok ? '' : ' disabled'}><i>${e}</i><span><small>第 ${nuNo1(k)} 課</small><b>${t}</b><small>${a}</small><em>🎮 ${b}</em></span><u>${soon ? '還在做' : !ok ? '🔒' : st ? '⭐'.repeat(st) : k === nx ? (at ? '接著學' : '開始') : '›'}</u></button>`; };
  const stg = (i, t, a) => `<div class="nustg"><i>${i}</i><div><h3>${t}</h3><p>${a}</p></div></div>`, path = L => `<div class="nupath">${L.map(les).join('')}</div>`;
  let h = fTop('🧮 生命靈數學堂') + `<div class="fcard nuhero"><div class="nuduo">${nuFig(3)}${nuFig(7)}</div><div><h3>一起玩生日的數字</h3><p>把生日的數字加起來，會遇到哪一個數字寶寶？邊玩邊練加法，一直學到看懂自己的數字。</p>${n ? `<p><b>學完 ${n} 課，共 ${NUL.length} 課</b></p>` : ''}</div></div>`;
  h += stg(1, '先學基礎', '學會把生日加起來，再認識九個數字寶寶。') + path(NUST.a);
  h += nuDoor('data-nu="go:P"', '🏃', '加法練習場', '每次五個新的生日，算算看是幾號');
  if (FVIEW.ng) h += nuDoor('data-fv="ng"', '🃏', '數字圖鑑', '數字寶寶、八條連線、九年和英文字母，忘記了就來查');
  if (FVIEW.nw) h += nuDoor('data-fv="nw"', '📖', '名詞小字典', '天賦數、九宮格、流年，一句話說清楚');
  h += stg(2, '打開一個生日', lack ? '學完上面 5 課，這裡就會打開。' : '點亮九宮格、連成線，再看看今年走到哪裡。') + (open ? '' : '<button class="fln nuad" data-nu="adult">👪 我是大人，直接打開</button>') + path(NUST.b);
  h += stg(3, '數字高手', '學會數字 9 的魔術，最後當小偵探。') + path(NUST.c);
  if (FVIEW.nm) h += nuDoor('data-fv="nm"', '🔮', '看我的生命靈數', fMe ? '一步一步，帶你看自己的數字' : '先輸入生日，再一步一步帶你讀', 'day');
  h += `<details class="fhow fcard"><summary>👪 給大人：這裡教什麼</summary><div><ul><li>一課大約 3 到 6 分鐘，可以隨時離開，下次從同一步接著學。第一次學完一課有 ${NUPAY} 金幣，可以一直重玩。</li><li>會練到的數學：加法、十位和個位、民國換西元、9 的倍數。這些是真的數學。</li><li>用的算法：西元生日的每個數字全部加起來，加到 11、22、33 就停，跟「命運好好玩」原本的一樣。有些老師會先把年、月、日各自加好，或是一定加到一位數，答案的寫法可能不同。</li><li>九宮格只點亮生日裡有的數字。有些老師會再加上天賦數、生命靈數和星座的數字，格子的排法也有直的和橫的。</li><li>生命靈數沒有科學證據證明它準。2017 年有一篇研究看了 806 位諾貝爾獎得主的生日，九個數字的人數跟碰運氣差不多。這裡把它當成認識自己和聊天的遊戲。</li><li>數字寶寶的圖、名字和所有說明，都是我們自己畫、自己寫的，沒有請生命靈數老師看過。</li><li>練習用的小朋友和大人，都是編出來的人物。</li><li>這裡只會記住學到哪一課。生日照「命運好好玩」原本的方式處理，不會另外存。</li></ul></div></details>`;
  return h + fFoot;
};
FVIEW.nls = () => {
  if (!nu) return FVIEW.nl(); const L = nuLs(nu.k), P = NUSTEP[nu.k];
  if (nu.end && NUX[nu.k]) return fTop('🏃 加法練習場', 'nl') + `<div class="fcard nust nuend"><div class="em xl">🎉</div><h3>五個都算出來了！</h3><div class="nustars">${'⭐'.repeat(nu.end)}</div><p class="ftip">📌 ${L[5]}</p><button class="fbtn fwide" data-nu="go:P">再玩五個</button><button class="fbtn b2 fwide" data-fv="nl">回學堂</button></div>`;
  if (nu.end) { const nx = nuNext(), N = nx && nuLs(nx); return fTop('🧮 ' + L[2], 'nl') + `<div class="fcard nust nuend"><div class="em xl">${L[1]}</div><h3>「${L[2]}」學會了！</h3><div class="nustars">${'⭐'.repeat(nu.end)}</div><p>${nu.got ? `<b>得到 ${nu.got} 金幣！</b>` : '這一課的金幣已經領過了，重玩一樣很棒。'}</p><p class="ftip">📌 ${L[5]}</p>${N ? `<button class="fbtn fwide" data-nu="go:${nx}">下一課：${N[1]} ${N[2]}</button>` : FVIEW.nm ? '<button class="fbtn fwide" data-fv="nm">🔮 看我的生命靈數</button>' : ''}<button class="fbtn b2 fwide" data-fv="nl">回學堂</button></div>`; }
  const p = P[nu.i], take = nu.ok ? `<div class="nutake"><p>💡 ${p.take || '答對了，真棒！'}</p></div>${p.more ? nuMore(...p.more) : ''}<button class="fbtn fwide" data-nu="next">${nu.i < P.length - 1 ? '下一步 ➡️' : '🎉 完成這一課'}</button>` : '';
  return fTop(`${L[1]} ${L[2]}`, 'nl') + `<div class="nudots" aria-label="第 ${nu.i + 1} 步，共 ${P.length} 步">${P.map((_, i) => `<i class="${i < nu.i ? 'done' : i === nu.i ? 'on' : ''}"></i>`).join('')}</div><div class="fcard nust">${nuOwl(p.o)}${p.h(nu.d)}${take}</div>`;
};
const NUCMD = {}; // 其他頁面的按鈕（nu-more.js）
window.nuTest = { st: () => nu, steps: NUSTEP, go: nuGo, kid: nuKid, fv: v => fGoTo(v), all: () => nuAll(), set: f => { fF = Object.assign(fDef(), f); fSubmit(0); fF = null; }, step: n => { nuG = n; }, life: () => fCalc().life };
/* 大廳和生命靈數那一頁的入口 */
const nuHall = () => { const n = NUL.filter(x => nuGet().l[x[0]]).length; return nuDoor('data-fv="nl"', '🧮', '生命靈數學堂', n ? `學完 ${n} 課，共 ${NUL.length} 課` : '把生日加起來，認識九個數字寶寶'); };
