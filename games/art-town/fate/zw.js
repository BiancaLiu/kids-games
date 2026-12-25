/* 【fate/zw.js】紫微學堂：學堂首頁、上課的畫面、玩法和第 1～6 課（文字在 zw-data.js，圖在 zw-pics.js） */
/* 存檔：kg_world.zw = { l: { 課: 幾顆星 }, p: [學到哪一課, 哪一步] }；第一次學完一課的 5 金幣記在帳本（why 'zw'，ref 是課的代號）。
   兩台裝置各學各的時，帳本會合起來，所以「學完了沒」兩邊都看。
   這裡只記學到哪一課。生日、自己的命盤一律用命運好好玩原本的 fMe，不另外存，也不能放進 kg_world（規則在 fate/fate.js 最上面）。 */
const ZSPAY = 5, ZSTEP = {}; // 課的代號 → 步驟
let zs = null, zsAd = 0;
const zsGet = () => { const y = world().zw || {}, l = Object.assign({}, y.l), L = ledger(); for (const k in L) if (L[k].why === 'zw' && L[k].ref && !l[L[k].ref]) l[L[k].ref] = 1; return { l, p: y.p || null }; };
const zsSave = f => { const w = world(), y = w.zw = w.zw || {}; y.l = y.l || {}; f(y); saveWorld(w); };
const zsPaid = r => Object.values(ledger()).some(e => e.why === 'zw' && e.ref === r);
const zsLs = k => ZSL.find(x => x[0] === k), zsNo1 = k => ZSL.findIndex(x => x[0] === k) + 1, zsNext = () => { const s = zsGet(); return (ZSL.find(x => ZSTEP[x[0]] && !s.l[x[0]]) || [])[0]; };

/* ---------- 小零件 ---------- */
const zsZ1 = (c, z) => { const t = (z.match(/[ˊˇˋ˙]/) || [''])[0], s = z.replace(/[ˊˇˋ˙]/g, ''); return `<span class="zsz"><b>${c}</b><span>${t === '˙' ? '<i>˙</i>' : ''}${[...s].map(x => `<i>${x}</i>`).join('')}</span>${t && t !== '˙' ? `<u>${t}</u>` : ''}</span>`; };
const zsZ = (w, z) => { const Z = z.split(' '); return `<span class="zszs">${[...w].map((c, i) => zsZ1(c, Z[i] || '')).join('')}</span>`; }; // 國字右邊放注音
const zsOwl = t => `<div class="zsowl">${FOWL}<p>${t}</p></div>`;
const zsMore = (t, h) => `<details class="fhow"><summary>🔎 ${t}</summary><div>${h}</div></details>`;
const zsPN = n => (n === '僕役' ? '交友' : n), zsPG = n => (n === '命宮' ? '命宮' : zsPN(n) + '宮'); // 畫面上的宮名
const zsMsg = () => `<p class="zsmsg ${zs.msg && !zs.gd ? 'bad' : ''}" role="status">${zs.msg || ''}</p>`;
/* 一張 4×4 的命盤。f(z) → { h 內容, c 樣式, cmd 按了做什麼 }，z 是地支 0 子～11 亥；中間放 mid */
const zsBd = (f, mid = '', cls = '') => `<div class="zsbd ${cls}">${FZPOS.map(([r, c], z) => { const x = f(z) || {}, a = `class="zsc ${x.c || ''}" style="grid-area:${r}/${c}"`; return x.cmd ? `<button ${a} data-zs="${x.cmd}" aria-label="${x.a || FTE.ZHI[z] + '的格子'}">${x.h || ''}</button>` : `<div ${a}>${x.h || ''}</div>`; }).join('')}<div class="zsmid">${mid}</div></div>`;
/* 練習用的「小星」的命盤（zw-data.js 的 ZSME），h 換時辰 */
const zsMeC = {}, zsMe = (hz = 8) => zsMeC[hz] || (zsMeC[hz] = FTE.ziwei({ sex: ZSME.sex }, { jDay: FTE.jdn(ZSME.y, ZSME.m, ZSME.d), hz }, hz));
/* 命盤的一格：主星、（四化）、（小星星）、宮名 */
const zsIn = (p, o = {}) => { const hu = n => { const x = o.hua && o.hua.find(q => q.n === n); return x ? `<sup class="h${'祿權科忌'.indexOf(x.h)}">${x.h}</sup>` : ''; }; return `<span class="mn">${o.main === 0 ? '' : p.main.map(s => s + hu(s)).join('<br>') || '<i>空的</i>'}</span>${o.aux ? `<span class="ax">${p.aux.map(s => s + hu(s)).join(' ')}</span>` : ''}<span class="pn">${o.name === 0 ? '？' : zsPN(p.n)}</span>`; };

/* ---------- 每一步怎麼玩 ---------- */
/* 步驟 = { t 標題, o 老師說的話, init(d), h(d) 畫面, c(d, 指令, 值) 點了以後, take 學到什麼, more: [標題, 內容] } */
const zsOk = () => { zs.ok = 1; S.win(); }, zsNo = m => { zs.miss++; zs.msg = m; zs.gd = 0; S.no(); }, zsGood = m => { zs.msg = m; zs.gd = 1; S.ok(); };
const zsCnt = (d, w = '題') => (d.r.length > 1 ? `<small>第 ${d.n + 1} ${w}，共 ${d.r.length} ${w}</small>` : '');
const zsNxt = (d, w) => (d.n < d.r.length - 1 ? `<button class="fbtn" data-zs="n">${w} ➡️</button>` : '');
/* 選一選。R = [{ q 題目, top 圖, o 選項, a 第幾個對, y 為什麼, n 選錯時的提示, c 幾欄, keep 不要洗牌 }] */
const zsPick = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = (typeof R === 'function' ? R() : R).map(q => ({ q, s: q.keep ? q.o.map((_, i) => i) : fShuf(q.o.map((_, i) => i)) })); d.n = 0; d.no = []; },
  h: d => { const { q, s } = d.r[d.n], dn = d.dn; return `${zsCnt(d)}${q.top || ''}<h3>${q.q}</h3><div class="zsopt ${q.c || ''}">${s.map(i => `<button data-zs="a:${i}"${dn ? ' disabled' : ''} class="${dn && i === q.a ? 'ok' : d.no.includes(i) ? 'no' : ''}">${q.o[i]}</button>`).join('')}</div>${dn ? `<p class="zsmsg">✅ ${q.y}</p>${zsNxt(d, '下一題')}` : zsMsg()}`; },
  bot: d => (d.dn ? 'n' : 'a:' + d.r[d.n].q.a),
  c: (d, a, v) => { const { q } = d.r[d.n]; if (a === 'a' && !d.dn) { if (+v === q.a) { d.dn = 1; zs.msg = ''; S.ok(); if (d.n === d.r.length - 1) zsOk(); } else if (!d.no.includes(+v)) { d.no.push(+v); zsNo(q.n || '再看一次，你可以的！'); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.no = []; zs.msg = ''; } } }, x);
/* 翻牌配對。P = [[牌 A, 牌 B, 配到時說什麼]] */
const zsMem = (t, o, P, x = {}) => Object.assign({ t, o, init: d => { d.p = typeof P === 'function' ? P() : P; d.k = fShuf(d.p.flatMap((_, i) => [[i, 0], [i, 1]])); d.up = []; d.got = []; },
  h: d => `<div class="zsmem">${d.k.map(([i, s], n) => { const g = d.got.includes(i), u = g || d.up.includes(n); return `<button data-zs="f:${n}" class="${g ? 'got' : u ? 'up' : ''}"${u ? ' disabled' : ''} aria-label="${u ? '翻開的牌' : '第 ' + (n + 1) + ' 張牌'}">${u ? d.p[i][s] : '🌟'}</button>`; }).join('')}</div>${zsMsg()}`,
  bot: d => (d.up.length > 1 ? '' : 'f:' + d.k.findIndex(([i], n) => !d.got.includes(i) && !d.up.includes(n) && (d.up.length ? i === d.k[d.up[0]][0] : 1))),
  c: (d, a, v) => { if (a !== 'f' || d.up.length > 1) return; S.tap(); d.up.push(+v); if (d.up.length < 2) { zs.msg = ''; return; } const [p, q] = d.up.map(n => d.k[n][0]); if (p === q) { d.got.push(p); d.up = []; zsGood('✅ ' + d.p[p][2]); if (d.got.length === d.p.length) zsOk(); } else { zs.msg = '記住它們的位置，再試一次'; zs.gd = 1; const D = d; setTimeout(() => { if (zs && zs.d === D && D.up.length > 1) { D.up = []; if (fV === 'zls') fRender(true); } }, 1100); } } }, x);
/* 一個一個認識：L 是代號，card(k) 大卡片，tile(k) 小圖 */
const zsMeet = (t, o, L, card, tile, x = {}) => Object.assign({ t, o, init: d => { d.s = []; d.k = null; },
  h: d => `${d.k ? `<div class="fpts zsbig">${card(d.k)}</div>` : ''}<div class="zsg ${x.g || ''}">${L.map(k => `<button data-zs="k:${k}" class="${d.k === k ? 'new' : d.s.includes(k) ? 'seen' : ''}">${tile(k, d.s.includes(k))}</button>`).join('')}</div><p class="fsub">認識了 ${d.s.length} 個，共 ${L.length} 個</p>`,
  bot: d => 'k:' + L.find(k => !d.s.includes(k)),
  c: (d, a, v) => { if (a !== 'k') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === L.length && !zs.ok) zsOk(); }, up: 1 }, x);
/* 照順序點命盤上的格子。R = [{ q 題目, p: [[地支, 按對以後格子裡出現什麼, 說什麼]], pre(z) 原本就有的東西, mid 中間, y 做完說什麼, n(第幾步) 按錯的提示, any 不管順序 }] */
const zsTap = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = typeof R === 'function' ? R() : R; d.n = 0; d.i = 0; d.g = []; },
  h: d => { const q = d.r[d.n], P = q.p; return `${zsCnt(d)}<h3>${q.q}</h3>${zsBd(z => { const k = P.map((e, i) => i).filter(i => P[i][0] === z && d.g.includes(i)).pop(), b = (q.pre && q.pre(z)) || {}; return k != null ? { h: q.add ? (b.h || '') + P[k][1] : P[k][1], c: 'on ' + (k === d.g[d.g.length - 1] ? 'new' : ''), cmd: d.dn ? '' : 'z:' + z } : { h: b.h, c: (b.c || '') + (d.hint && zsWant(d).some(i => P[i][0] === z) ? ' hot' : ''), cmd: d.dn ? '' : 'z:' + z, a: b.a }; }, typeof q.mid === 'function' ? q.mid(d) : q.mid || `<b>${d.g.length}／${P.length}</b>`, q.cls)}${d.dn ? `<p class="zsmsg">✅ ${q.y}</p>${zsNxt(d, '下一個')}` : zsMsg()}`; },
  bot: d => (d.dn ? 'n' : 'z:' + d.r[d.n].p[zsWant(d)[0]][0]),
  c: (d, a, v) => { const q = d.r[d.n]; if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = d.hint = d.bad = 0; d.g = []; zs.msg = ''; return; } if (a !== 'z' || d.dn) return; const w = zsWant(d), i = w.find(i => q.p[i][0] === +v);
    if (i == null) { if (d.g.some(j => q.p[j][0] === +v) && q.any) return; d.bad = (d.bad || 0) + 1; if (d.bad > 1) d.hint = 1; return zsNo((typeof q.n === 'function' ? q.n(d.g.length) : q.n) || '不是這一格，再找找看。'); }
    d.g.push(i); d.bad = d.hint = 0; if (d.g.length === q.p.length) { d.dn = 1; zs.msg = ''; S.ok(); if (d.n === d.r.length - 1) zsOk(); } else { zs.msg = q.p[i][2] ? '✅ ' + q.p[i][2] : ''; zs.gd = 1; S.tap(); } } }, x);
const zsWant = d => { const q = d.r[d.n]; return q.any ? q.p.map((_, i) => i).filter(i => !d.g.includes(i)) : [d.g.length]; };
/* 暖身：先想起上一課 */
const zsWarm = R => zsPick('暖身', '先想一想上一課學的！', R);

/* ---------- 第 1 課：天上的皇宮 ---------- */
const ZSKY = [[50, 50, 1], [22, 30], [70, 22], [80, 60], [34, 74], [60, 80], [16, 56], [42, 18], [66, 42]];
const zsSkyH = d => `<div class="zssky"><div class="zsrot" id="zsRot" style="transform:rotate(${d.r}deg)">${ZSKY.map(([x, y, me], i) => `<button data-zs="st:${i}" class="${me ? 'me' : ''} ${zs.ok && me ? 'got' : ''} ${d.no.includes(i) ? 'no' : ''}" style="left:${x}%;top:${y}%" aria-label="第 ${i + 1} 顆星"><svg viewBox="-12 -12 24 24">${zsStar(0, 0, me ? 9 : 6 + i % 3 * 1.5, me && zs.ok ? '#ffd45e' : '#fff')}</svg></button>`).join('')}</div><svg viewBox="0 0 360 60" class="zshill" aria-hidden="true"><path d="M0 60V34Q60 6 130 30T270 22T360 30V60Z" fill="#120c2a"/><path d="M168 30v-14l12-9 12 9v14z" fill="#251a4b"/><rect x="175" y="19" width="10" height="11" fill="#ffd45e"/></svg></div>`;
const zsDipH = d => `<div class="zssky dip"><svg viewBox="0 0 390 270" class="zsln" aria-hidden="true"><polyline points="${ZSDIP.slice(0, d.i).map(s => s[1] + ',' + s[2]).join(' ')}" fill="none" stroke="#ffd45e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${ZSDIP.map((s, i) => `<button data-zs="dp:${i}" class="${i < d.i ? 'got' : i === d.i && d.hint ? 'hot' : ''}" style="left:${s[1] / 3.9}%;top:${s[2] / 2.7}%" aria-label="第 ${i + 1} 顆"><svg viewBox="-12 -12 24 24">${zsStar(0, 0, 9, i < d.i ? '#ffd45e' : '#fff')}</svg><span>${i < d.i ? s[0] : i + 1}</span></button>`).join('')}</div>`;
const ZSFAM = [['m', '🌟', '天空中間的 3 顆', '紫微是天帝，太陽是白天的太陽，太陰是晚上的月亮。'], ['n', '🥄', '北斗的 5 顆', '北斗七星裡，有 5 顆當了主星。另外兩顆「祿存」和「文曲」是小星星。'], ['s', '🏹', '南斗的 6 顆', '南邊的天空也有六顆星，排起來像一支小勺子，叫「南斗」。']];
ZSTEP.Z1 = [
  { t: '轉動星空', o: '晚上看星星，過幾個小時再看，星星的位置會轉。按按鈕讓時間往前走，找出那顆「不會跑」的星星！', init: d => { d.r = 0; d.t = 0; d.no = []; },
    h: d => `${zsSkyH(d)}<button class="fbtn b2" data-zs="rot">⏩ 過三個小時</button>${zs.ok ? '' : d.t > 1 ? '<h3>哪一顆一直沒有動？點它！</h3>' : '<p class="fsub">多按幾次，仔細看。</p>'}${zsMsg()}`,
    bot: d => (d.t < 2 ? 'rot' : 'st:0'),
    c: (d, a, v) => { if (a === 'rot') { S.tap(); d.r -= 45; d.t++; const e = $('zsRot'); if (e && d.t !== 2) { e.style.transform = `rotate(${d.r}deg)`; return 1; } } if (a === 'st' && !zs.ok) { if (d.t < 2) { zs.msg = '先按「過三個小時」，看看誰沒有動。'; zs.gd = 1; } else if (+v === 0) { zs.msg = ''; zsOk(); } else { d.no.push(+v); zsNo('這顆會跑喔。再轉一次，找中間那顆。'); } } },
    take: '整片天空好像繞著中間轉。古人想：這裡一定是天帝住的皇宮！他們把這裡叫做「紫微垣」，紫微星就是皇宮的主人。', more: ['「紫微垣」是什麼？', `<p>「垣」念 ㄩㄢˊ，是圍牆的意思。古時候的人把北邊天空的中間想成天帝的皇宮，旁邊兩排星星像圍牆和大臣。北京的「紫禁城」，名字裡的「紫」也是從這裡來的。</p><p>天空會轉，其實是因為地球自己在轉。現在的北極星叫「勾陳一」。古時候靠近中間的亮星是另一顆，因為地球的軸會很慢、很慢地搖。</p>`] },
  { t: '連北斗七星', o: '從 1 到 7，把星星連起來。它們像一支大勺子，「斗」就是舀東西的勺子！', init: d => { d.i = 0; },
    h: d => zsDipH(d) + zsMsg(), bot: d => 'dp:' + d.i,
    c: (d, a, v) => { if (a !== 'dp' || zs.ok || +v < d.i) return; if (+v !== d.i) { d.hint = 1; return zsNo(`先找第 ${d.i + 1} 顆。`); } d.hint = 0; d.i++; S.tap(); zs.msg = `第 ${d.i} 顆叫「${ZSDIP[d.i - 1][0]}」`; zs.gd = 1; if (d.i === 7) { zs.msg = ''; zsOk(); } },
    take: '貪狼、巨門、祿存、文曲、廉貞、武曲、破軍，這是古書給北斗七星取的名字。這七個名字，等一下都會住進命盤裡！', more: ['北斗七星有兩組名字', `<table class="zstab"><tr><th>第幾顆</th><th>命理的名字</th><th>天文的名字</th></tr>${ZSDIP.map((s, i) => `<tr><td>${i + 1}</td><td>${s[0]}</td><td>${s[3]}</td></tr>`).join('')}</table>`] },
  { t: '三個星星家', o: '命盤上最重要的星有 14 顆，叫「主星」。它們從三個地方來，每一家都點點看！', init: d => { d.s = []; d.k = null; },
    h: d => `<div class="zsfam">${ZSFAM.map(([k, e, t, x]) => `<button data-zs="fm:${k}" class="${d.k === k ? 'new' : d.s.includes(k) ? 'seen' : ''}"><i>${e}</i><b>${t}</b></button>`).join('')}</div>${d.k ? `<div class="fpts"><div class="zsppl">${FTE.ZW.filter(n => ZSS[n][1] === d.k).sort((a, b) => ZSS[a][2] - ZSS[b][2]).map(n => `<div>${zsFig(n)}<small>${n}</small></div>`).join('')}</div><p>${ZSFAM.find(x => x[0] === d.k)[3]}</p></div>` : ''}`,
    bot: d => 'fm:' + ZSFAM.map(x => x[0]).find(k => !d.s.includes(k)),
    c: (d, a, v) => { if (a !== 'fm') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === 3 && !zs.ok) zsOk(); }, up: 1,
    take: '3 加 5 加 6，一共 14 顆主星。第 4 課和第 5 課，會一個一個認識它們。' },
  { t: '換時間，換房間', o: '這就是「命盤」：12 個房間，星星住在裡面。同一天出生，時間不一樣會怎樣？換三個時間看看！', init: d => { d.s = []; d.z = 8; },
    h: d => { const c = zsMe(d.z); return `<div class="fseg wrap3">${[[4, '🌅 早上 8 點'], [6, '☀️ 中午'], [10, '🌙 晚上 8 點']].map(([z, t]) => `<button data-zs="hz:${z}" aria-pressed="${d.z === z}">${t}</button>`).join('')}</div>${zsBd(z => { const p = c.byZ(z); return { h: zsIn(p), c: p.i ? '' : 'me' }; }, '<b>小星的命盤</b><small>黃色是命宮，<br>就是「我自己」</small>')}<p class="fsub">試了 ${d.s.length} 個時間，共 3 個</p>`; },
    bot: d => 'hz:' + [4, 6, 10].find(z => !d.s.includes(z)),
    c: (d, a, v) => { if (a !== 'hz') return; S.tap(); d.z = +v; if (!d.s.includes(+v)) d.s.push(+v); if (d.s.length === 3 && !zs.ok) zsOk(); },
    take: '出生的時間不同，命宮的位置和裡面的星星也不同。所以紫微斗數要知道年、月、日，還有幾點出生。', more: ['小星是誰？', '<p>小星是我們編出來練習用的人，不是真的小朋友。學會看小星的命盤，就能看自己的了。</p><p>「斗數」的「斗」是北斗、南斗，「數」是計算。合起來就是「用星星來算」。</p>'] },
  zsPick('想一想', '最後三題！', [
    { q: '命盤裡的紫微星，是用望遠鏡看到的那顆星嗎？', o: ['不是，它是一個符號', '是，晚上看得到它在動'], a: 0, y: '命盤是用生日「算」出來的，不是看天空畫的。裡面的星，大多是借用星星的名字。', n: '想想看：命盤是看天空畫的，還是用生日算的？' },
    { q: '命盤一共有幾個房間？', c: 'c3', o: ['7 個', '12 個', '14 個'], a: 1, y: '12 個房間，住 14 顆主星。所以有的房間住兩顆，有的房間是空的！', n: '再想想剛剛那張圖，一圈有幾格？' },
    { q: '要算紫微斗數，需要知道什麼？', o: ['出生的年、月、日和時間', '最喜歡的顏色'], a: 0, y: '年、月、日、時，四個都要。', n: '剛剛換了什麼，星星就搬家了？' }],
    { take: '紫微斗數是古時候的人認識自己的一種方法。它很有故事，可是不是科學，所以我們用玩的心情來學。', more: ['紫微斗數從哪裡來？', '<p>傳說是一千多年前，宋朝一位叫「陳摶」（ㄊㄨㄢˊ）的隱士發明的。不過學者找不到證據，到底誰發明的，現在還不清楚。</p><p>目前看得到最早的書，是明朝 1607 年收進《續道藏》的《紫微斗數》，沒有寫作者是誰。另一本很有名的《紫微斗數全書》掛著陳摶的名字，前面的序也被學者發現是後來的人加上去的。</p><p>也沒有科學研究證明，生日可以算出一個人的個性或未來。</p>'] })
];

/* ---------- 第 2 課：12 個格子和時辰 ---------- */
const zsAni = (z, big) => `<span class="em">${ZSZ[z][1]}</span><span class="zh">${FTE.ZHI[z]}</span>${big ? `<small>${ZSZ[z][2]}</small>` : ''}`;
const zsClock = h => { const a = (h % 12) * 30 - 90, x = (100 + Math.cos(a * Math.PI / 180) * 42).toFixed(1), y = (100 + Math.sin(a * Math.PI / 180) * 42).toFixed(1), n = h < 5 || h > 18; return `<svg viewBox="0 0 200 200" class="zsclk" role="img" aria-label="時鐘，${zsHr(h)}"><circle cx="100" cy="100" r="92" fill="${n ? '#2b2f63' : '#fff6d8'}" stroke="${n ? '#8d95e0' : '#ffb02e'}" stroke-width="8"/><g font-size="20" font-weight="800" text-anchor="middle" fill="${n ? '#fff' : '#4b3a8c'}">${Array.from({ length: 12 }, (_, i) => { const t = (i + 1) * 30 - 90; return `<text x="${(100 + Math.cos(t * Math.PI / 180) * 70).toFixed(1)}" y="${(107 + Math.sin(t * Math.PI / 180) * 70).toFixed(1)}">${i + 1}</text>`; }).join('')}</g><path d="M100 100L${x} ${y}" stroke="#ef6a3a" stroke-width="9" stroke-linecap="round"/><path d="M100 100V44" stroke="${n ? '#fff' : '#4b3a8c'}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${n ? '#fff' : '#4b3a8c'}"/><text x="100" y="142" font-size="26" text-anchor="middle">${n ? '🌙' : '☀️'}</text></svg>`; };
const zsHr = h => (h < 5 ? '半夜 ' : h < 11 ? '早上 ' : h < 13 ? '中午 ' : h < 18 ? '下午 ' : '晚上 ') + (h % 12 || 12) + ' 點';
ZSTEP.Z2 = [
  zsWarm([{ q: '天空一直轉，誰好像沒有動？', c: 'c2', o: ['紫微垣那邊的星', '北斗七星'], a: 0, y: '北邊天空的中間，就是天帝的皇宮「紫微垣」。', n: '想想第一課轉動星空時，中間那一顆。' }, { q: '命盤上一格一格的東西，像什麼？', c: 'c2', o: ['12 個房間', '12 顆星星'], a: 0, y: '一格就是一個房間，星星住在裡面。', n: '星星住在哪裡？' }]),
  zsMeet('12 個老名字', '古人用 12 個字來記時間，叫「地支」，每個字都配一隻動物。全部點點看！', FTE.ZHI.split('').map((_, z) => String(z)), z => `<div class="em xl">${ZSZ[z][1]}</div><h3>${zsZ(FTE.ZHI[z], ZSZ[z][2])}</h3><p>${FTE.ZHI[z]}是${ZSZ[z][0]}。</p>`, z => zsAni(z), { g: 'g4', take: '子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥。跟十二生肖的順序一模一樣！', more: ['有三個字長得很像', '<p><b>巳</b>（ㄙˋ）是蛇，左上角封起來。<b>已</b>（ㄧˇ）是「已經」，封一半。<b>己</b>（ㄐㄧˇ）是「自己」，沒有封。</p><p><b>戌</b>（ㄒㄩ）是狗，裡面有一橫。<b>戊</b>（ㄨˋ）裡面沒有東西，<b>戍</b>（ㄕㄨˋ）裡面是一點。</p>'] }),
  zsTap('幫動物找座位', '命盤的 12 格，每一格都有固定的名字。順時針走，跟時鐘一樣的方向，幫動物坐回位子！', [{ q: '老鼠坐在下面。接著按照順序，一個一個坐！', p: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(z => [z, zsAni(z), `${ZSZ[z][0]}坐好了，這一格叫「${FTE.ZHI[z]}」`]), pre: z => (z ? {} : { h: zsAni(0), c: 'on' }), mid: d => { const z = d.g.length + 1; return z < 12 ? `<small>下一個</small><span class="em">${ZSZ[z][1]}</span><b>${ZSZ[z][0]}</b>` : '<b>坐好了！</b>'; }, y: '12 格都有名字了。這些名字永遠不會動。', n: '順時針，往旁邊走一格就好。' }], { take: '左邊最下面是「寅」。從寅往上走，再往右、往下，繞一圈，就是命盤的順序。', more: ['為什麼要記住寅？', '<p>第 7 課要自己找命宮的時候，就是從「寅」這一格開始數。農曆一月也叫「寅月」。</p>'] }),
  zsTap('格子在哪裡？', '現在把動物藏起來。你還記得位子嗎？', () => [2, 6, ...fShuf([0, 3, 5, 8, 9, 11]).slice(0, 3)].map(z => ({ q: `${ZSZ[z][1]} 「${FTE.ZHI[z]}」是哪一格？`, p: [[z, zsAni(z)]], pre: w => (w === 0 && z !== 0 || w === 4 ? { h: zsAni(w), c: 'dim' } : {}), mid: '<small>看著提示的格子，<br>順時針數一數</small>', y: `答對了！這一格是「${FTE.ZHI[z]}」。`, n: '從已經有動物的那一格開始，順時針數。' })), { take: '不用硬背。只要記得「左下角是寅」，其他的慢慢數就好。' }),
  zsPick('現在是什麼時辰？', '古人把一天分成 12 段，一段叫一個「時辰」，就是兩個小時。看時鐘，選出時辰！', () => [[8, 4], [12, 6], [0, 0], ...fShuf([[16, 8], [18, 9], [6, 3], [20, 10]]).slice(0, 2)].map(([h, z]) => { const o = [z, ...fShuf([...Array(12).keys()].filter(x => x !== z && Math.abs(x - z) > 1)).slice(0, 2)]; return { q: `${zsHr(h)}是哪個時辰？`, top: zsClock(h), c: 'c3', o: o.map(x => `<span class="em">${ZSZ[x][1]}</span><br>${FTE.ZHI[x]}時<br><small>${ZSZ[x][3]}</small>`), a: 0, y: `${ZSZ[z][3]}是${FTE.ZHI[z]}時：${ZSZ[z][4]}。`, n: '看看選項下面寫的時間，找一找。' }; }), { take: '中午是「午」時，所以叫「中午」。中午以前叫「上午」，以後叫「下午」，都是從這裡來的！', more: ['12 個時辰的表', `<table class="zstab">${ZSZ.map((x, z) => `<tr><td>${x[1]} <b>${FTE.ZHI[z]}時</b></td><td>${x[3]}</td></tr>`).join('')}</table><p>半夜 11 點到 12 點很特別。有的老師說這已經算下一天，有的說還是同一天，所以這時候出生的人，命盤會有兩種排法。</p>`] }),
  zsPick('想一想', '紫微斗數用的是「農曆」，也就是看月亮的日曆。', [
    { q: '農曆十五的月亮，是什麼樣子？', c: 'c2', o: ['<span class="em">🌕</span><br>圓圓的', '<span class="em">🌑</span><br>看不見'], a: 0, y: '農曆十五前後月亮最圓，像中秋節就是八月十五。', n: '想想中秋節的月亮。' },
    { q: '早上 9 點半出生，是哪個時辰？', c: 'c3', o: ['辰時', '巳時', '午時'], keep: 1, a: 1, y: '早上 9 點到 11 點都是巳時。', n: '辰時是 7 點到 9 點，再過去一個。' },
    { q: '哪一件事「永遠不會變」？', o: ['「午」這一格在上面', '命宮在哪一格'], a: 0, y: '格子的名字（地支）不會動。命宮在哪一格，每個人不一樣。', n: '換了出生時間，誰會搬家？' }],
    { take: '格子的名字不會動，會動的是「宮」和「星星」。下一課來看 12 個宮！' })
];

/* ---------- 第 3 課：12 個房間 ---------- */
const zsRm = n => `<span class="em">${FPAL[n][1]}</span><b>${zsPN(n)}</b>`;
const zsRmBig = n => `<div class="em xl">${FPAL[n][1]}</div><h3>${zsZ(n === '命宮' ? '命宮' : zsPN(n), ZSP[n])}</h3><p class="ftag">${FPAL[n][0]}</p><p>講的是${FPAL[n][2]}。</p><p class="fsub">${ZSPX[n]}</p>`;
ZSTEP.Z3 = [
  zsWarm([{ q: '左邊最下面那一格叫什麼？', c: 'c3', o: ['寅', '午', '子'], a: 0, y: '左下角是寅，老虎的位子。', n: '是老虎的位子。' }, { q: '一個時辰是多久？', c: 'c3', o: ['1 小時', '2 小時', '3 小時'], keep: 1, a: 1, y: '一天 24 小時，分成 12 個時辰，一個就是 2 小時。', n: '24 小時分成 12 份。' }]),
  zsMeet('逛一逛 12 個房間', '命盤把生活分成 12 件事，一件事一個房間，這種房間叫「宮」。每一間都進去看看！', FTE.PAL, zsRmBig, n => zsRm(n), { g: 'g4', take: '自己、兄弟、搭檔、作品、錢、作息、旅行、朋友、學習、家、心情、長輩。你的生活都在裡面了！', more: ['大人和小朋友看的不一樣', '<p>這些名字是古時候的大人取的，所以有「夫妻」「子女」「官祿」。小朋友還用不到的，先用我們寫的意思來想，長大再看大人的意思。</p>'] }),
  zsMem('翻牌配對', '每次翻兩張，把「宮的名字」和「它在講什麼」配成一對。', () => fShuf(FTE.PAL.slice(1)).slice(0, 5).concat(['命宮']).map(n => [`<b>${zsPG(n)}</b>`, `<span class="em">${FPAL[n][1]}</span><small>${FPAL[n][0]}</small>`, `${zsPG(n)}講的是${FPAL[n][2]}。`]), { take: '名字有點難，沒關係，看圖就會慢慢記起來。' }),
  zsTap('房間的順序', '12 宮從命宮開始，要「逆時針」排，跟時鐘相反的方向。', [{ q: '幫小星把 12 個宮排好！', p: FTE.PAL.slice(1).map((n, i) => [(6 - i - 1 + 12) % 12, zsRm(n), `${zsPG(n)}：${FPAL[n][0]}`]), pre: z => (z === 6 ? { h: zsRm('命宮'), c: 'me' } : {}), mid: d => { const n = FTE.PAL[d.g.length + 1]; return n ? `<small>下一個</small><span class="em">${FPAL[n][1]}</span><b>${zsPG(n)}</b>` : '<b>排好了！</b>'; }, y: '不管命宮在哪一格，後面的順序都一樣。', n: '跟時鐘相反的方向，往旁邊走一格。' }], { take: '格子的名字順時針，宮的順序逆時針，兩個方向相反。命宮找到了，其他 11 宮就自動排好！', more: ['12 宮的順序怎麼背？', `<p class="zspoem">命宮　兄弟　夫妻　子女<br>財帛　疾厄　遷移　交友<br>官祿　田宅　福德　父母</p><p>三個一組或四個一組念，多念幾次就熟了。</p>`] }),
  zsPick('這件事看哪一宮？', '小星有好多事想知道。幫忙找到對的房間！', () => fShuf(ZSASK).slice(0, 6).map(([t, n]) => { const near = { 子女: ['福德'], 福德: ['子女', '疾厄'], 疾厄: ['福德'], 兄弟: ['僕役'], 僕役: ['兄弟', '夫妻'], 夫妻: ['僕役', '兄弟'] }[n] || []; return { q: t, c: 'c2', o: [n, ...fShuf(FTE.PAL.filter(x => x !== n && !near.includes(x))).slice(0, 3)].map(x => `<span class="em">${FPAL[x][1]}</span><br>${zsPG(x)}`), a: 0, y: `看${zsPG(n)}，它講的是${FPAL[n][2]}。`, n: '看看圖，哪一個最像這件事？' }; }), { take: '以後看命盤，先想「我想知道什麼事」，再去看那一格。' }),
  zsPick('誰會搬家？', '最後兩題，小心想！', [
    { q: '小星早上出生，命宮在「戌」。如果改成晚上出生呢？', top: `<div class="zstwo">${[4, 10].map(h => { const c = zsMe(h); return `<div><small>${h === 4 ? '🌅 早上 8 點' : '🌙 晚上 8 點'}</small>${zsBd(z => ({ h: `<span class="zh">${FTE.ZHI[z]}</span>`, c: c.byZ(z).i ? '' : 'me' }), '', 'mini')}</div>`; }).join('')}</div>`, o: ['命宮會換到別的格子', '「戌」這個字會換到別的格子'], a: 0, y: '字留在原位，命宮搬到別格去了。', n: '看看上面兩張圖，黃色的是命宮。哪一個換了位置？' },
    { q: '看到「疾厄宮」，應該怎麼想？', o: ['想想我的作息，不舒服就看醫生', '用它決定要不要看醫生'], a: 0, y: '命盤不能看病。身體的事，永遠問爸媽和醫生。', n: '身體不舒服，誰最能幫你？' }],
    { take: '房間都認識了。接下來，要請星星住進來囉！' })
];

/* ---------- 第 4、5 課：14 顆主星 ---------- */
const ZSFM = { m: '天空的中間', n: '北斗', s: '南斗' };
const zsStBig = n => { const s = ZSS[n], w = FZW[n], x = FXZW[n]; return `${zsFig(n, 'big')}<h3>${zsZ(n, s[0])}</h3><p class="ftag">${w.tag}</p><p class="zssay">${s[6]}</p><p>${w.desc}</p><p class="fsub">來自${ZSFM[s[1]]}${s[2] ? `的第 ${s[2]} 顆星` : ''}，五行屬「${s[3]}」。古書給它的字是「${s[4]}」：${s[5]}。</p>`; };
const zsStTile = n => zsFig(n) + `<b>${n}</b>`;
const zsWho = k => () => fShuf(ZSWHO[k]).slice(0, 6).map(([t, n]) => { const L = k === 'Z4' ? ZSA : ZSB; return { q: t, c: 'c2', o: [n, ...fShuf(L.filter(x => x !== n)).slice(0, 3)].map(zsStTile), a: 0, y: `是${n}！${FZW[n].tag}。`, n: `提示：他常說${ZSS[n][6]}` }; });
const zsWord = L => () => L.map(n => [zsStTile(n), `<span class="zh">${ZSS[n][4]}</span><small>${ZSS[n][5]}</small>`, `${n}的字是「${ZSS[n][4]}」：${ZSS[n][5]}。`]);
ZSTEP.Z4 = [
  zsWarm([{ q: '「官祿宮」講的是什麼？', c: 'c2', o: ['學習和工作', '家和房間'], a: 0, y: '官祿宮看讀書和做事的方法。', n: '它的圖是書包喔。' }, { q: '「我自己」是哪一宮？', c: 'c3', o: ['命宮', '田宅宮', '遷移宮'], a: 0, y: '命宮是主角，第一個看它。', n: '整張命盤的主角。' }]),
  zsMeet('認識紫微家', '紫微是隊長，後面跟著五位隊員。點他們的圖，聽他們說話！', ZSA, zsStBig, zsStTile, { g: 'g3', take: '紫微愛安排、天機愛想、太陽愛幫忙、武曲說到做到、天同很開心、廉貞講原則。', more: ['「五行」是什麼？', '<p>古人把東西分成五種：木、火、土、金、水，叫做「五行」。每顆星都配一種，像天機屬木，會一直長、一直想；太陽屬火，又亮又熱。</p>'] }),
  zsPick('猜猜他是誰？', '聽聽這些小故事，是哪一位？', zsWho('Z4'), { take: '記不住名字也沒關係，先記住他們的樣子和愛說的話。' }),
  zsMem('古書給的一個字', '古書用一個字，說出每顆星的特色。翻牌把他們配成一對！', zsWord(ZSA), { g: 'g3', take: '尊、善、貴、財、福、囚。一個字就能記住一顆星。', more: ['「囚」是不好的意思嗎？', '<p>「囚」是關起來。古書說廉貞的力氣很強，像火一樣，要用規矩把它圍好，才會變成溫暖的火爐。現在很多老師也這樣解釋：不是壞，是提醒。</p><p>古書寫得很短、很重，我們看的時候，把它想成「提醒」就好。</p>'] }),
  zsPick('想一想', '每顆星都有拿手的事，也有要練習的事。', [
    { q: '太陽一直幫別人，自己好累。他可以練習什麼？', o: ['先問自己有沒有力氣', '以後都不要幫忙'], a: 0, y: '會照顧自己，才能照亮別人更久。', n: '想個不用太極端的辦法。' },
    { q: '天機想了十種方法，還是沒開始做。他可以……', o: ['先做做看第一種', '再想十種'], a: 0, y: '先動手，邊做邊改，點子才會變成真的。', n: '想太多的時候，要先做什麼？' },
    { q: '小星的命宮沒有太陽，表示他不會幫助別人嗎？', o: ['不是，每個人都可以學', '對，他不會'], a: 0, y: '星星只是一種說故事的方法。你想變成什麼樣子，自己可以練習！', n: '你也有不只一種樣子，對不對？' }],
    { take: '紫微家 6 顆星完成！下一課認識天府家的 8 顆。' })
];
ZSTEP.Z5 = [
  zsWarm([{ q: '「等一下！我又想到第三種方法了。」這是誰？', c: 'c3', o: ['天機', '武曲', '天同'].map(zsStTile), a: 0, y: '天機最愛動腦筋。', n: '他戴著眼鏡，拿著羽毛扇。' }, { q: '紫微的字是哪一個？', c: 'c3', o: ['尊', '福', '財'], a: 0, y: '「尊」，因為它是天帝的星。', n: '他頭上戴著皇冠。' }]),
  zsMeet('認識天府家', '天府是另一位隊長，後面跟著七位隊員。點他們的圖認識一下！', ZSB, zsStBig, zsStTile, { g: 'g4', take: '天府會準備、太陰很細心、貪狼愛嘗試、巨門愛問、天相公平、天梁可靠、七殺勇敢、破軍愛改變。', more: ['名字聽起來好可怕？', '<p>「七殺」「破軍」「貪狼」聽起來很兇，其實它們是北斗、南斗星星的古老名字。七殺是勇敢的將軍，破軍是會創新的人，貪狼是多才多藝的人。</p>'] }),
  zsPick('猜猜他是誰？', '聽聽這些小故事，是哪一位？', zsWho('Z5')),
  zsMem('古書給的一個字', '這一家有八個字，先翻其中六個來配對！', () => fShuf(zsWord(ZSB)()).slice(0, 6), { take: '庫、富、桃花、暗、印、蔭、將、耗。', more: ['八個字全部看一次', `<table class="zstab">${ZSB.map(n => `<tr><td><b>${n}</b></td><td>${ZSS[n][4]}</td><td>${ZSS[n][5]}</td></tr>`).join('')}</table><p>「七殺」的字，不同的書寫法不太一樣，多半都說它像「將軍」。</p>`] }),
  zsPick('誰是哪一家？', '隊長是紫微，還是天府？', () => fShuf(FTE.ZW.slice()).slice(0, 5).map(n => { const A = ZSA.includes(n); return { q: `${n}是哪一家的？`, top: zsFig(n, 'mid'), c: 'c2', keep: 1, o: ['👑 紫微家', '🏛️ 天府家'], a: A ? 0 : 1, y: A ? '紫微家：紫微、天機、太陽、武曲、天同、廉貞。' : '天府家：天府、太陰、貪狼、巨門、天相、天梁、七殺、破軍。', n: '紫微家有 6 位，天府家有 8 位。再想想！' }; }), { take: '為什麼要分兩家？因為排命盤的時候，兩家各走各的方向。第 8 課就會玩到！' }),
  zsPick('想一想', '最後兩題！', [
    { q: '哪一顆是「壞星星」？', o: ['沒有壞星星', '七殺', '破軍'], c: 'c3', a: 0, y: '每一顆都有優點，也有要練習的事。', n: '七殺很勇敢，破軍很有創意。他們壞嗎？' },
    { q: '朋友說「你有貪狼，所以你很貪心」，你可以說……', o: ['「貪狼是多才多藝、愛嘗試的意思」', '「對，我改不了」'], a: 0, y: '名字是古人取的，不能用來笑別人，也不用拿來笑自己。', n: '想想貪狼的樣子：他學了好多才藝！' }],
    { take: '14 顆主星全部認識了！在「星星圖鑑」可以隨時再看他們。' })
];

/* ---------- 第 6 課：讀懂一格 ---------- */
const zsLine = (s, n) => fDot(FXZP[s][FTE.PAL.indexOf(n)]);
ZSTEP.Z6 = [
  zsWarm([{ q: '哪一位是天梁？', c: 'c3', o: ['天梁', '天相', '巨門'].map(n => zsFig(n)), a: 0, y: '天梁像大樹，會照顧大家。', n: '頭上有葉子的那一位。' }, { q: '「田宅宮」講的是什麼？', c: 'c2', o: ['家和房間', '錢和東西'], a: 0, y: '田宅宮就是你的家。', n: '「宅」就是房子。' }]),
  { t: '星星加房間', o: '一顆星住進一個房間，就變成一句話。選一顆星、選一個房間，拼出三句看看！', init: d => { d.a = '天機'; d.b = '官祿'; d.s = []; d.L = ['天機', '太陰', '貪狼', '天梁', '七殺', '天同']; d.R = ['命宮', '僕役', '官祿', '田宅', '福德', '遷移']; },
    h: d => `<div class="zspk">${d.L.map(n => `<button data-zs="sa:${n}" aria-pressed="${d.a === n}">${zsStTile(n)}</button>`).join('')}</div><div class="zspk r">${d.R.map(n => `<button data-zs="sb:${n}" aria-pressed="${d.b === n}">${zsRm(n)}</button>`).join('')}</div><div class="fpts zssum"><p class="ftag">${d.a}　＋　${zsPG(d.b)}</p><p>${zsLine(d.a, d.b)}</p></div>${zs.ok ? '' : `<button class="fbtn" data-zs="keep"${d.s.includes(d.a + d.b) ? ' disabled' : ''}>📌 收下這一句（${d.s.length}／3）</button>`}`,
    bot: d => { if (!d.s.includes(d.a + d.b)) return 'keep'; const n = d.L.find(n => !d.s.includes(n + d.b)); return 'sa:' + n; },
    c: (d, a, v) => { if (a === 'sa') { S.tap(); d.a = v; } if (a === 'sb') { S.tap(); d.b = v; } if (a === 'keep' && !d.s.includes(d.a + d.b)) { d.s.push(d.a + d.b); S.ok(); if (d.s.length === 3) zsOk(); } },
    take: '房間說的是「哪一件事」，星星說的是「用什麼方式做」。同一顆天機，在官祿宮是動腦讀書，在田宅宮就是愛換擺設！' },
  zsTap('在命盤上找一找', '這是小星完整的命盤。照題目，點出正確的格子！', () => { const c = zsMe(), P = n => c.pals.find(p => p.n === n), pre = z => { const p = c.byZ(z); return { h: zsIn(p), c: p.i ? '' : 'me' }; }, q = (q, p, y, n) => ({ q, p: [[p.z, zsIn(p)]], pre, mid: '<b>小星</b><small>黃色是命宮</small>', y, n });
    return [q('小星的命宮在哪裡？', P('命宮'), '命宮住著貪狼：興趣廣、學得快，喜歡嘗試。', '找黃色的那一格。'), q('紫微星住在哪一宮？', c.pals.find(p => p.main.includes('紫微')), '紫微在遷移宮：出門在外很有架勢，別人容易請他幫忙拿主意。', '找「紫微」兩個字。'), q('想知道小星怎麼讀書，要看哪一格？', P('官祿'), '官祿宮住著七殺：定一個大目標，自己排進度最有勁。', '學習看「官祿」宮。'), q('小星和朋友怎麼相處，看哪一格？', P('僕役'), '交友宮住著天機：朋友常來問他怎麼辦，他是大家的小軍師。', '朋友看「交友」宮。')]; }, { take: '看命盤就是兩步：先找房間，再看誰住在裡面。' }),
  zsTap('空房間怎麼辦？', '小星有兩個房間沒有主星，這叫「空宮」。沒有主星，就去看「對面」那一格！', () => { const c = zsMe(), pre = z => { const p = c.byZ(z); return { h: zsIn(p), c: p.main.length ? '' : 'emp' }; }; return ['子女', '疾厄'].map(n => { const p = c.pals.find(x => x.n === n), q = c.pals[(p.i + 6) % 12]; return { q: `${zsPG(n)}是空的。它的對面是哪一格？`, p: [[q.z, zsIn(q)]], pre, mid: `<small>從${zsPG(n)}<br>穿過正中間</small>`, y: `對面是${zsPG(q.n)}，住著${q.main.join('和')}。所以借${q.main.join('和')}來看${zsPG(n)}：${zsLine(q.main[0], n)}`, n: '對面就是穿過正中間，剛好隔 6 格。' }; }); }, { take: '空宮不是不好，也不是少了什麼。它像一間還沒擺家具的房間，很會學對面的優點。', more: ['為什麼會有空宮？', '<p>主星有 14 顆，房間有 12 間，可是有的房間會住兩顆。所以很多人的命盤都有空宮，非常平常。</p>'] }),
  zsPick('兩顆星住一起', '有的房間住兩顆主星，要怎麼看？', [
    { q: '小星的夫妻宮住著廉貞和天府。怎麼看比較好？', o: ['兩顆都看，合起來想', '選喜歡的那一顆就好'], a: 0, y: '兩種樣子都有：講道理，也喜歡安定、一起計畫。', n: '兩個人都住在裡面喔。' },
    { q: '小星的命宮是貪狼，喜歡嘗試。哪一句說得比較好？', o: ['「你喜歡嘗試新東西，選一兩樣練久一點，會更厲害」', '「你以後一定做什麼都半途而廢」'], a: 0, y: '好的說法會給建議，不會嚇人，也不會說「一定」。', n: '哪一句聽了會想努力？' },
    { q: '命盤說的跟你不一樣，誰比較準？', c: 'c2', o: ['我自己', '命盤'], a: 0, y: '最懂你的人是你自己。命盤只是一個聊天的開頭。', n: '誰跟你相處最久？' }],
    { take: '基礎學完了！你已經看得懂命盤的主要部分。', more: ['看命盤時，記住三件事', '<ul><li>聽到「一定會」「不准」這種話，先打個問號。</li><li>不用命盤決定看病、花錢，或要不要跟誰當朋友。</li><li>很多句子放在誰身上都有點像，所以常常會覺得「好準」。</li></ul>'] })
];

/* ---------- 學堂首頁、上課的畫面 ---------- */
const zsLack = (s = zsGet()) => ZSST.a.find(k => !s.l[k]); // 基礎還沒學完的第一課
const zsDoor = (v, e, t, a, c = '', off = 0) => `<button class="zsdoor ${c}" ${v}${off ? ' disabled' : ''}><i>${e}</i><span><b>${t}</b><small>${a}</small></span><u>${off ? '🔒' : '›'}</u></button>`;
FVIEW.zl = () => {
  zsBd1 = 0; const s = zsGet(), nx = zsNext(), n = ZSL.filter(x => s.l[x[0]]).length, lack = zsLack(s), open = !lack || zsAd; zs = null;
  const les = k => { const [, e, t, a, b] = zsLs(k), st = s.l[k], soon = !ZSTEP[k], ok = !soon && (open || st || ZSST.a.includes(k)), at = s.p && s.p[0] === k && s.p[1] > 0 && !st; return `<button class="zsles ${!ok ? 'lock' : k === nx ? 'next' : st ? 'done' : ''}" data-zs="go:${k}"${ok ? '' : ' disabled'}><i>${e}</i><span><small>第 ${zsNo1(k)} 課</small><b>${t}</b><small>${a}</small><em>🎮 ${b}</em></span><u>${soon ? '還在做' : !ok ? '🔒' : st ? '⭐'.repeat(st) : k === nx ? (at ? '接著學' : '開始') : '›'}</u></button>`; };
  const stg = (i, t, a) => `<div class="zsstg"><i>${i}</i><div><h3>${t}</h3><p>${a}</p></div></div>`, path = L => `<div class="zspath">${L.map(les).join('')}</div>`;
  let h = fTop('🌌 紫微學堂') + `<div class="fcard zshero"><div class="zsduo">${zsFig('紫微')}${zsFig('天府')}</div><div><h3>一起學會看紫微命盤</h3><p>不用背，用玩的！從認識星星開始，一直學到看懂自己的命盤。</p>${n ? `<p><b>學完 ${n} 課，共 ${ZSL.length} 課</b></p>` : ''}</div></div>`;
  h += stg(1, '先學基礎', '認識格子、12 個房間和 14 顆主星，學會讀一格。') + path(ZSST.a);
  if (FVIEW.zg) h += zsDoor('data-fv="zg"', '🃏', '星星圖鑑', '14 顆主星、12 宮和小星星，忘記了就來查');
  if (FVIEW.zw) h += zsDoor('data-fv="zw"', '📖', '名詞小字典', '命宮、四化、大限……一句話說清楚');
  h += stg(2, '自己排命盤', lack ? '學完上面 6 課，這裡就會打開。' : '命宮怎麼找？星星怎麼站？自己動手排。') + (open ? '' : '<button class="fln zsad" data-zs="adult">👪 我是大人，直接打開</button>') + path(ZSST.b);
  h += stg(3, '讀整張命盤', '四格一起看，再看時間走到哪裡。') + path(ZSST.c);
  if (FVIEW.zm) h += zsDoor('data-fv="zm"', '🔮', '看我的命盤', fMe ? '一步一步，帶你讀自己的命盤' : '先輸入生日，再一步一步帶你讀', 'day');
  h += `<details class="fhow fcard"><summary>👪 給大人：這裡教什麼</summary><div><ul><li>一課大約 3 到 6 分鐘，可以隨時離開，下次從同一步接著學。第一次學完一課有 ${ZSPAY} 金幣，可以一直重玩。</li><li>排法和《紫微斗數全書》的口訣核對過，也和現成的排盤程式比過。不同門派說法不同的地方，會在那一課寫出來。</li><li>歷史的部分參考《成大中文學報》第 75 期的研究：目前看得到最早的書是 1607 年的《續道藏》本，作者不明。</li><li>星星和 12 宮的白話是我們自己寫的，沒有請命理老師看過。</li><li>這裡把紫微斗數當成文化和認識自己的遊戲，不寫生病、意外、壽命或破財的預言。練習用的「小星」是編出來的人物。</li><li>這裡只會記住學到哪一課。生日照「命運好好玩」原本的方式處理，不會另外存。</li></ul></div></details>`;
  return h + fFoot;
};
FVIEW.zls = () => {
  if (!zs) return FVIEW.zl(); const L = zsLs(zs.k), P = ZSTEP[zs.k];
  if (zs.end) { const nx = zsNext(), N = nx && zsLs(nx); return fTop('🌌 ' + L[2], 'zl') + `<div class="fcard zsst zsend"><div class="em xl">${L[1]}</div><h3>「${L[2]}」學會了！</h3><div class="zsstars">${'⭐'.repeat(zs.end)}</div><p>${zs.got ? `<b>得到 ${zs.got} 金幣！</b>` : '這一課的金幣已經領過了，重玩一樣很棒。'}</p><p class="ftip">📌 ${L[5]}</p>${N ? `<button class="fbtn fwide" data-zs="go:${nx}">下一課：${N[1]} ${N[2]}</button>` : FVIEW.zm ? '<button class="fbtn fwide" data-fv="zm">🔮 看我的命盤</button>' : ''}<button class="fbtn b2 fwide" data-fv="zl">回學堂</button></div>`; }
  const p = P[zs.i], take = zs.ok ? `<div class="zstake"><p>💡 ${p.take || '答對了，真棒！'}</p></div>${p.more ? zsMore(...p.more) : ''}<button class="fbtn fwide" data-zs="next">${zs.i < P.length - 1 ? '下一步 ➡️' : '🎉 完成這一課'}</button>` : '';
  return fTop(`${L[1]} ${L[2]}`, 'zl') + `<div class="zsdots" aria-label="第 ${zs.i + 1} 步，共 ${P.length} 步">${P.map((_, i) => `<i class="${i < zs.i ? 'done' : i === zs.i ? 'on' : ''}"></i>`).join('')}</div><div class="fcard zsst">${zsOwl(p.o)}${p.h(zs.d)}${take}</div>`;
};
function zsGo(k) { const s = zsGet(), P = ZSTEP[k]; if (!P) return; zs = { k, i: s.p && s.p[0] === k && !s.l[k] ? Math.min(s.p[1], P.length - 1) : 0, m: 0 }; zsStart(); fGoTo('zls'); zsTop(); }
const zsTop = () => { const e = document.querySelector('#fate .ftop'), b = document.querySelector('header'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) - 8)); };
function zsStart() { const p = ZSTEP[zs.k][zs.i]; zs.d = {}; zs.ok = 0; zs.miss = 0; zs.msg = ''; zs.gd = 0; if (p.init) p.init(zs.d); }
function zsClick(s) {
  const i = s.indexOf(':'), a = i < 0 ? s : s.slice(0, i), v = i < 0 ? '' : s.slice(i + 1);
  if (a === 'adult') { S.tap(); zsAd = 1; return fRender(true); }
  if (a === 'go') { S.tap(); return zsGo(v); }
  if (ZSCMD[a]) return ZSCMD[a](v);
  if (!zs || fV !== 'zls') return;
  if (a === 'next') {
    if (!zs.ok) return; S.tap(); zs.m += zs.miss; const P = ZSTEP[zs.k], k = zs.k;
    if (zs.i < P.length - 1) { zs.i++; const n = zs.i; zsSave(y => { if (!y.l[k]) y.p = [k, n]; }); zsStart(); fRender(); return zsTop(); }
    const st = zs.m < 4 ? 3 : zs.m < 10 ? 2 : 1; zs.got = 0; if (!zsPaid(k)) { zs.got = ZSPAY; addLed('zw', { coin: ZSPAY }, k); }
    zsSave(y => { y.l[k] = Math.max(st, y.l[k] || 0); delete y.p; }); zs.end = st; S.win(); confetti(['🌟', '⭐', '✨']); fRender(); return zsTop();
  }
  const p = ZSTEP[zs.k][zs.i], was = zs.ok; if (p.c && p.c(zs.d, a, v)) return; fRender(true);
  if (!was && zs.ok) { const t = document.querySelector('#fate .zstake'); if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else if (p.up) { const t = document.querySelector('#fate .zsbig,#fate .zsst .fpts'); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
const ZSCMD = {}; // 其他頁面的按鈕（zw-more.js）
window.zsTest = { st: () => zs, steps: ZSTEP, go: zsGo, me: zsMe, fv: v => fGoTo(v), all: () => zsAll(), set: f => { fF = Object.assign(fDef(), f); fSubmit(0); fF = null; }, step: n => { zsG = n; }, zw: () => fCalc().zw };
/* 大廳和紫微斗數那一頁的入口 */
const zsHall = () => { const n = ZSL.filter(x => zsGet().l[x[0]]).length; return zsDoor('data-fv="zl"', '🌌', '紫微學堂', n ? `學完 ${n} 課，共 ${ZSL.length} 課` : '跟 14 顆星一起玩，學會看命盤'); };
