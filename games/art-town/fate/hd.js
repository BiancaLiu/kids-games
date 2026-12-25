/* 【fate/hd.js】人類圖學堂：學堂首頁、上課的畫面、玩法和第 1～7 課（文字在 hd-data.js，圖在 hd-pics.js） */
/* 存檔：kg_world.hd = { l: { 課: 幾顆星 }, p: [學到哪一課, 哪一步] }；第一次學完一課的 5 金幣記在帳本（why 'hd'，ref 是課的代號）。
   兩台裝置各學各的時，帳本會合起來，所以「學完了沒」兩邊都看。
   這裡只記學到哪一課。生日、自己的圖一律用命運好好玩原本的 fMe，不另外存，也不能放進 kg_world（規則在 fate/fate.js 最上面）。 */
const HGPAY = 5, HGSTEP = {}; // 課的代號 → 步驟
let hg = null, hgAd = 0;
const hgGet = () => { const y = world().hd || {}, l = Object.assign({}, y.l), L = ledger(); for (const k in L) if (L[k].why === 'hd' && L[k].ref && !l[L[k].ref]) l[L[k].ref] = 1; return { l, p: y.p || null }; };
const hgSave = f => { const w = world(), y = w.hd = w.hd || {}; y.l = y.l || {}; f(y); saveWorld(w); };
const hgPaid = r => Object.values(ledger()).some(e => e.why === 'hd' && e.ref === r);
const hgLs = k => HGL.find(x => x[0] === k), hgNo1 = k => HGL.findIndex(x => x[0] === k) + 1, hgNext = () => { const s = hgGet(); return (HGL.find(x => HGSTEP[x[0]] && !s.l[x[0]]) || [])[0]; };

/* ---------- 小零件 ---------- */
const hgZ1 = (c, z) => { const t = (z.match(/[ˊˇˋ˙]/) || [''])[0], s = z.replace(/[ˊˇˋ˙]/g, ''); return `<span class="hgz"><b>${c}</b><span>${t === '˙' ? '<i>˙</i>' : ''}${[...s].map(x => `<i>${x}</i>`).join('')}</span>${t && t !== '˙' ? `<u>${t}</u>` : ''}</span>`; };
const hgZ = (w, z) => { const Z = z.split(' '); return `<span class="hghg">${[...w].map((c, i) => hgZ1(c, Z[i] || '')).join('')}</span>`; }; // 國字右邊放注音
const hgOwl = t => `<div class="hgowl">${FOWL}<p>${t}</p></div>`;
const hgMore = (t, h) => `<details class="fhow"><summary>🔎 ${t}</summary><div>${h}</div></details>`;
const hgMsg = () => `<p class="hgmsg ${hg.msg && !hg.gd ? 'bad' : ''}" role="status">${hg.msg || ''}</p>`;

/* ---------- 每一步怎麼玩 ---------- */
/* 步驟 = { t 標題, o 老師說的話, init(d), h(d) 畫面, c(d, 指令, 值) 點了以後, bot(d) 自動測試按哪裡, take 學到什麼, more: [標題, 內容] } */
const hgOk = () => { hg.ok = 1; S.win(); }, hgNo = m => { hg.miss++; hg.msg = m; hg.gd = 0; S.no(); }, hgGood = m => { hg.msg = m; hg.gd = 1; S.ok(); };
const hgCnt = (d, w = '題') => (d.r.length > 1 ? `<small>第 ${d.n + 1} ${w}，共 ${d.r.length} ${w}</small>` : '');
const hgNxt = (d, w) => (d.n < d.r.length - 1 ? `<button class="fbtn" data-hg="n">${w} ➡️</button>` : '');
/* 選一選。R = [{ q 題目, top 圖, o 選項, a 第幾個對, y 為什麼, n 選錯時的提示, c 幾欄, keep 不要洗牌 }] */
const hgPick = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = (typeof R === 'function' ? R() : R).map(q => ({ q, s: q.keep ? q.o.map((_, i) => i) : fShuf(q.o.map((_, i) => i)) })); d.n = 0; d.no = []; },
  h: d => { const { q, s } = d.r[d.n], dn = d.dn; return `${hgCnt(d)}${q.top || ''}<h3>${q.q}</h3><div class="hgopt ${q.c || ''}">${s.map(i => `<button data-hg="a:${i}"${dn ? ' disabled' : ''} class="${dn && i === q.a ? 'ok' : d.no.includes(i) ? 'no' : ''}">${q.o[i]}</button>`).join('')}</div>${dn ? `<p class="hgmsg">✅ ${q.y}</p>${hgNxt(d, '下一題')}` : hgMsg()}`; },
  bot: d => (d.dn ? 'n' : 'a:' + d.r[d.n].q.a),
  c: (d, a, v) => { const { q } = d.r[d.n]; if (a === 'a' && !d.dn) { if (+v === q.a) { d.dn = 1; hg.msg = ''; S.ok(); if (d.n === d.r.length - 1) hgOk(); } else if (!d.no.includes(+v)) { d.no.push(+v); hgNo(q.n || '再看一次，你可以的！'); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.no = []; hg.msg = ''; } } }, x);
/* 翻牌配對。P = [[牌 A, 牌 B, 配到時說什麼]] */
const hgMem = (t, o, P, x = {}) => Object.assign({ t, o, init: d => { d.p = typeof P === 'function' ? P() : P; d.k = fShuf(d.p.flatMap((_, i) => [[i, 0], [i, 1]])); d.up = []; d.got = []; },
  h: d => `<div class="hgmem">${d.k.map(([i, s], n) => { const g = d.got.includes(i), u = g || d.up.includes(n); return `<button data-hg="f:${n}" class="${g ? 'got' : u ? 'up' : ''}"${u ? ' disabled' : ''} aria-label="${u ? '翻開的牌' : '第 ' + (n + 1) + ' 張牌'}">${u ? d.p[i][s] : '🌟'}</button>`; }).join('')}</div>${hgMsg()}`,
  bot: d => (d.up.length > 1 ? '' : 'f:' + d.k.findIndex(([i], n) => !d.got.includes(i) && !d.up.includes(n) && (d.up.length ? i === d.k[d.up[0]][0] : 1))),
  c: (d, a, v) => { if (a !== 'f' || d.up.length > 1) return; S.tap(); d.up.push(+v); if (d.up.length < 2) { hg.msg = ''; return; } const [p, q] = d.up.map(n => d.k[n][0]); if (p === q) { d.got.push(p); d.up = []; hgGood('✅ ' + d.p[p][2]); if (d.got.length === d.p.length) hgOk(); } else { hg.msg = '記住它們的位置，再試一次'; hg.gd = 1; const D = d; setTimeout(() => { if (hg && hg.d === D && D.up.length > 1) { D.up = []; if (fV === 'hls') fRender(true); } }, 1100); } } }, x);
/* 一個一個認識：L 是代號，card(k) 大卡片，tile(k) 小圖 */
const hgMeet = (t, o, L, card, tile, x = {}) => Object.assign({ t, o, init: d => { d.s = []; d.k = null; },
  h: d => `${d.k ? `<div class="fpts hgbig">${card(d.k)}</div>` : ''}<div class="hgg ${x.g || ''}">${L.map(k => `<button data-hg="k:${k}" class="${d.k === k ? 'new' : d.s.includes(k) ? 'seen' : ''}">${tile(k, d.s.includes(k))}</button>`).join('')}</div><p class="fsub">認識了 ${d.s.length} 個，共 ${L.length} 個</p>`,
  bot: d => 'k:' + L.find(k => !d.s.includes(k)),
  c: (d, a, v) => { if (a !== 'k') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === L.length && !hg.ok) hgOk(); }, up: 1 }, x);
/* 暖身：先想起上一課 */
const hgWarm = R => hgPick('暖身', '先想一想上一課學的！', R);
/* 分籃子。B = [[代號, 籃子上的字]]，L = [[句子, 哪一籃, 為什麼]] */
const hgSort = (t, o, B, L, x = {}) => Object.assign({ t, o, init: d => { d.l = typeof L === 'function' ? L() : L; d.n = 0; d.c = {}; },
  h: d => { const q = d.l[d.n]; return `${q ? `<small>第 ${d.n + 1} 句，共 ${d.l.length} 句</small><h3 class="hgsay">${q[0]}</h3>` : '<h3>全部分好了！</h3>'}<div class="hgbk${B.length > 2 ? ' c3' : ''}">${B.map(([k, w]) => `<button data-hg="b:${k}"${q ? '' : ' disabled'}><span>${w}</span><small aria-hidden="true">🧺 × ${d.c[k] || 0}</small></button>`).join('')}</div>${hgMsg()}`; },
  bot: d => 'b:' + d.l[d.n][1],
  c: (d, a, v) => { const q = d.l[d.n]; if (a !== 'b' || !q) return; if (v !== String(q[1])) return hgNo(x.no || '再讀一次，換另一籃看看。'); d.c[v] = (d.c[v] || 0) + 1; d.n++; hgGood('✅ ' + q[2]); if (d.n === d.l.length) hgOk(); } }, x);
/* 在圖上點燈。R = [{ q 題目, p: [[燈, 說什麼, 線索]], any 不管順序, map: d => hgMap 的設定, y 做完說什麼, n 提示 }] */
const hgWant = d => { const q = d.r[d.n]; return q.any ? q.p.map((_, i) => i).filter(i => !d.g.includes(i)) : [d.g.length]; };
const hgTap = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = typeof R === 'function' ? R() : R; d.n = 0; d.g = []; },
  h: d => { const q = d.r[d.n], P = q.p, got = new Set(d.g.map(i => P[i][0])), w = !d.dn && !q.any && P[d.g.length]; return `${hgCnt(d)}<h3>${q.q}</h3>${w && w[2] ? `<p class="hgclue">${w[2]}</p>` : ''}${d.dn ? '' : hgMsg()}${hgMap(Object.assign({ cmd: c => (d.dn ? '' : 'c:' + c), cls: c => (d.hint && hgWant(d).some(i => P[i][0] === c) ? 'hot' : got.has(c) ? 'new' : '') }, q.map(got, d)))}${d.dn ? `<p class="hgmsg">✅ ${q.y}</p>${hgNxt(d, '下一題')}` : ''}`; },
  bot: d => (d.dn ? 'n' : 'c:' + d.r[d.n].p[hgWant(d)[0]][0]),
  c: (d, a, v) => { const q = d.r[d.n]; if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = d.hint = d.bad = 0; d.g = []; hg.msg = ''; return; } if (a !== 'c' || d.dn || d.g.some(j => q.p[j][0] === v)) return; const i = hgWant(d).find(i => q.p[i][0] === v);
    if (i == null) { d.bad = (d.bad || 0) + 1; if (d.bad > 1) d.hint = 1; return hgNo(q.n || '不是這一顆，再看看線索。'); }
    d.g.push(i); d.bad = d.hint = 0; if (d.g.length === q.p.length) { d.dn = 1; hg.msg = ''; S.ok(); if (d.n === d.r.length - 1) hgOk(); } else { hgGood(q.p[i][1] ? '✅ ' + q.p[i][1] : ''); } } }, x);
/* 一條線：左燈－閘門－閘門－右燈。on 有哪些閘門，cmd 閘門可不可以按 */
const hgWire = ([a, b], on, cmd) => { const A = FTE.GC[a], B = FTE.GC[b], ok = on.has(a) && on.has(b), L = c => `<span class="hglamp2 ${ok ? 'on' : ''}"><i>${HGC[c][1]}</i><b>${HGC[c][0]}</b></span>`, g = n => `<${cmd ? 'button data-hg="g:' + n + '"' : 'span'} class="hggt ${on.has(n) ? 'on' : ''}">${n}</${cmd ? 'button' : 'span'}>`; return `<div class="hgwr ${ok ? 'ok' : ''}">${L(A)}${g(a)}${g(b)}${L(B)}</div>`; };
/* 找出接通的線。R(d) = { on 有的閘門, l 要看的線 } */
const hgFind = (t, o, F, x = {}) => Object.assign({ t, o, init: d => { Object.assign(d, F()); d.g = []; d.no = []; d.need = d.l.filter(c => d.on.has(c[0]) && d.on.has(c[1])).length; },
  h: d => `<p class="fsub">找到 ${d.g.length} 條，共 ${d.need} 條</p><div class="hgws">${d.l.map((c, i) => { const k = d.g.includes(i), A = FTE.GC[c[0]], B = FTE.GC[c[1]]; return `<button data-hg="w:${i}" class="${k ? 'got' : d.no.includes(i) ? 'no' : ''}"${k ? ' disabled' : ''}><span>${HGC[A][1]}<b>${HGC[A][0]}</b></span><i class="${d.on.has(c[0]) ? 'on' : ''}">${c[0]}</i><i class="${d.on.has(c[1]) ? 'on' : ''}">${c[1]}</i><span>${HGC[B][1]}<b>${HGC[B][0]}</b></span></button>`; }).join('')}</div>${hgMsg()}`,
  bot: d => 'w:' + d.l.findIndex((c, i) => !d.g.includes(i) && d.on.has(c[0]) && d.on.has(c[1])),
  c: (d, a, v) => { if (a !== 'w' || d.g.includes(+v)) return; const c = d.l[+v]; if (!(d.on.has(c[0]) && d.on.has(c[1]))) { if (!d.no.includes(+v)) d.no.push(+v); return hgNo('這條只有一頭有顏色，另一頭是白的，還沒接通。'); } d.g.push(+v); hgGood(`✅ ${hgLn(FTE.GC[c[0]])}和${hgLn(FTE.GC[c[1]])}接通了。這條線的本事是「${FHDCH[c.join('-')]}」。`); if (d.g.length === d.need) hgOk(); } }, x);
/* 練習用的小朋友 */
const hgMeC = {}, hgKid = n => hgMeC[n] || (hgMeC[n] = FTE.humanDesign(HGME[n][1])), hgKids = Object.keys(HGME);
const hgLit = hd => HGCK.filter(c => hd.def.has(c)).map(hgLn).join('、') || '沒有燈亮著';

/* ---------- 第 1 課：人類圖是什麼 ---------- */
const HGOLD = { a: ['♈', '占星', '看太陽、月亮和星球走到哪裡', '人類圖用它來看：你出生的時候，天上的星球在哪裡。'], b: ['☯️', '易經', '中國的老書，有 64 個卦', '64 個卦變成了 64 個「閘門」。每個閘門是一種小本事。'], c: ['🪷', '脈輪', '印度的老說法，身體裡有七個能量的地方', '人類圖把七個改成九個，我們畫成九顆燈。'], d: ['🌳', '生命之樹', '猶太人的卡巴拉，一棵連來連去的樹', '樹枝的連法，變成把燈接起來的線，叫「通道」。'] };
HGSTEP.H1 = [
  hgMeet('四片拼圖', '人類圖是用四種很老的智慧，拼成的一張新圖。一片一片點開看！', Object.keys(HGOLD), k => { const x = HGOLD[k]; return `<div class="em xl">${x[0]}</div><h3>${x[1]}</h3><p class="ftag">${x[2]}</p><p>${x[3]}</p>`; }, k => `<span class="em">${HGOLD[k][0]}</span><b>${HGOLD[k][1]}</b>`, { g: 'g4', take: '四片拼起來，就是「人類圖」。它很新，1987 年才開始有，跟很多爸爸媽媽的年紀差不多。', more: ['誰想出來的？', '<p>人類圖是一位加拿大人想出來的。他後來把名字改成「拉・烏盧・胡」。他說，1987 年他住在西班牙的小島上，聽到一個聲音，連續教了他八天八夜。</p><p>這是他自己說的故事，沒有辦法證明。百科全書把人類圖歸在「偽科學」，意思是聽起來像科學，但是沒有經過科學的檢查。</p>'] }),
  hgMem('翻牌配對', '每次翻兩張，把老智慧和它變成的東西配成一對。', () => Object.keys(HGOLD).map(k => [`<span class="em">${HGOLD[k][0]}</span><small class="big">${HGOLD[k][1]}</small>`, { a: '<span class="em">🔭</span><small class="big">星球在哪裡</small>', b: '<span class="em">🚪</span><small class="big">64 個閘門</small>', c: '<span class="em">🏮</span><small class="big">九顆燈</small>', d: '<span class="em">🔗</span><small class="big">36 條通道</small>' }[k], { a: '占星告訴我們星球走到哪裡。', b: '易經的 64 卦，變成 64 個閘門。', c: '脈輪變成九顆燈。', d: '生命之樹變成連接的線。' }[k]]), { take: '燈、線、閘門，這三樣東西，後面會一個一個玩。' }),
  { t: '五個小朋友的圖', o: '這就是人類圖！亮起來的燈是黃色的。把五個小朋友的圖都點開，看看哪裡不一樣。', init: d => { d.s = []; d.k = null; },
    h: d => `<div class="hgkid">${hgKids.map(n => `<button data-hg="p:${n}" aria-pressed="${d.k === n}" class="${d.s.includes(n) ? 'seen' : ''}"><i>${HGME[n][0]}</i><b>${n}</b></button>`).join('')}</div>${d.k ? `<p class="fpts hgone">${d.k}亮了 ${hgKid(d.k).def.size} 顆燈。</p>${hgFull(hgKid(d.k), { size: 'mid' })}` : '<p class="fsub">先點一個小朋友。</p>'}<p class="fsub">看了 ${d.s.length} 個，共 5 個</p>`,
    bot: d => 'p:' + hgKids.find(n => !d.s.includes(n)),
    c: (d, a, v) => { if (a !== 'p') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === 5 && !hg.ok) hgOk(); },
    take: '有人亮好幾顆，有人一顆都沒亮。每一張都不一樣，也沒有哪一張比較好。', more: ['這五個小朋友是誰？', '<p>他們是我們編出來練習用的人，不是真的小朋友。圖是真的用他們的「生日」算出來的。</p>'] },
  hgPick('要準備什麼？', '畫一張人類圖，要先知道什麼呢？', [
    { q: '哪一組才夠？', o: ['出生的年、月、日，還有幾點幾分', '名字和喜歡的顏色', '只要知道屬什麼動物'], a: 0, y: '星球一直在走，所以日期和時間都要知道。', n: '星球一直在動。要知道它們在哪裡，需要什麼？' },
    { q: '為什麼還要知道在哪裡出生？', o: ['因為每個地方的時鐘不一樣', '因為每個地方的食物不一樣'], a: 0, y: '台灣早上八點的時候，美國紐約還是前一天晚上。知道地方，才能換算成同一個時間。', n: '台灣是白天的時候，美國是什麼時候？' }],
    { take: '年、月、日、時間和地方，五樣都準備好，就能算出一張圖。', more: ['不知道幾點出生怎麼辦？', '<p>可以問爸爸媽媽，或看看出生證明書。真的不知道也沒關係，燈的樣子可能差一點點，當成好玩的就好。</p>'] }),
  hgPick('想一想', '最後三題！', [
    { q: '人類圖是古時候傳下來的嗎？', o: ['不是，1987 年以後才有', '是，三千年前就有了'], a: 0, y: '用的材料很老，可是拼起來的圖很新。', n: '老的是四片拼圖。拼好的圖呢？' },
    { q: '人類圖上有幾顆燈？', c: 'c3', o: ['7 顆', '9 顆', '64 顆'], keep: 1, a: 1, y: '九顆燈。下一課一顆一顆認識。', n: '比脈輪的七個，多了兩個。' },
    { q: '科學家證明人類圖是準的嗎？', o: ['沒有，所以我們當成遊戲來玩', '有，每個人都一定準'], a: 0, y: '沒有科學研究證明生日可以決定個性。像不像，你自己說了算。', n: '想想第一步裡，百科全書怎麼說它？' }],
    { take: '我們把人類圖當成一種有趣的聊天方法。最懂你的人，還是你自己。' })
];

/* ---------- 第 2 課：九顆燈 ---------- */
const hgCBig = c => { const x = HGC[c]; return `<div class="em xl">${x[1]}</div><h3>${hgLn(c)}</h3><p class="ftag">管的是${x[4]}</p><p>${x[5]}</p><p class="fsub">老師們叫它「${x[2]}」。${x[6] ? '它是有力氣的燈。' : ''}</p>${x[3] ? hgZ(x[2], x[3]) : ''}`; };
const hgCT = c => `<span class="em">${HGC[c][1]}</span><b>${HGC[c][0]}</b>`;
const HGWHERE = { head: '「靈感燈」掛在最上面，頭頂的地方。', ajna: '「想法燈」在靈感燈的下面，額頭的地方。', throat: '「說話燈」再下面一點，喉嚨的地方。', g: '「方向燈」在胸口的正中間。', heart: '「決心燈」小小的，在方向燈的右上角。', spleen: '「直覺燈」在最左邊。', solar: '「情緒燈」在最右邊，跟直覺燈面對面。', sacral: '「體力燈」在肚子的正中間。', root: '「動力燈」在最下面，坐下來會碰到椅子的地方。' };
HGSTEP.H2 = [
  hgWarm([{ q: '人類圖是用幾種老智慧拼起來的？', c: 'c3', o: ['2 種', '4 種', '10 種'], keep: 1, a: 1, y: '占星、易經、脈輪和生命之樹，一共四種。', n: '想想那四片拼圖。' }, { q: '圖上黃色發亮的，是什麼？', c: 'c2', o: ['亮起來的燈', '出生的日期'], a: 0, y: '黃色就是燈亮了。', n: '看小朋友的圖時，哪裡變黃了？' }]),
  hgMeet('認識九顆燈', '九顆燈，每一顆管一件事。全部點點看！', HGCK, hgCBig, hgCT, { take: '靈感、想法、說話、方向、決心、體力、情緒、直覺、動力。九顆都打過招呼了！', more: ['為什麼有兩個名字？', '<p>「靈感燈」「體力燈」是我們幫小朋友取的名字。老師和書上會說「頭頂中心」「薦骨中心」。兩種名字講的是同一個地方。</p><p>別的地方看到的人類圖，會把這九個中心畫成三角形、方塊和菱形，位置和我們的一樣。</p>'] }),
  hgTap('把燈掛上去', '看線索，把九顆燈掛到對的位置！', [{ q: '這一顆要掛在哪裡？', p: ['head', 'ajna', 'throat', 'g', 'heart', 'spleen', 'solar', 'sacral', 'root'].map(c => [c, hgLn(c) + '掛好了', HGWHERE[c]]), map: got => ({ on: got, wire: 0, pic: c => (got.has(c) ? HGC[c][1] : '？'), noName: 1, say: c => '第 ' + (HGCK.indexOf(c) + 1) + ' 個位置' }), y: '九顆燈都掛好了，好亮！', n: '不是這個位置，再讀一次線索。' }], { take: '從頭頂到最下面，中間排了六顆，旁邊還有三顆。位置記一點點就好，忘了可以查圖鑑。' }),
  hgMem('翻牌配對', '把燈和它管的事配成一對。', () => fShuf(HGCK).slice(0, 6).map(c => [hgCT(c), `<small class="big">${HGC[c][4]}</small>`, `${hgLn(c)}管的是${HGC[c][4]}。`]), { take: '看圖就會想起來：電池是體力，海浪是情緒，獎牌是決心。' }),
  hgTap('有力氣的燈', '九顆燈裡，有四顆會出力氣，叫「動力中心」。它們的圖是獎牌、電池、海浪和火山。把它們找出來！', [{ q: '點出四顆有力氣的燈', any: 1, p: [['heart', '決心燈，說到做到的力氣'], ['sacral', '體力燈，一直做下去的力氣'], ['solar', '情緒燈，心情也會推著你動'], ['root', '動力燈，快點開始的力氣']], map: got => ({ on: got, wire: 0 }), y: '決心、體力、情緒、動力，四顆都有力氣。', n: '這顆燈不會出力氣。找獎牌、電池、海浪和火山。' }], { take: '有力氣的燈很重要。第 5 課要找出是哪一型，就要靠它們！' }),
  hgPick('這是哪一顆燈？', '看看小朋友的一天，是哪一顆燈在工作？', () => fShuf(HGCK).slice(0, 6).map(c => ({ q: HGC[c][5], c: 'c2', o: [c, ...fShuf(HGCK.filter(x => x !== c && !(c === 'head' && x === 'ajna') && !(c === 'ajna' && x === 'head') && !(c === 'root' && x === 'sacral'))).slice(0, 3)].map(hgCT), a: 0, y: `是${hgLn(c)}，它管的是${HGC[c][4]}。`, n: '想想看，這件事跟什麼有關係？' })), { take: '每個人身上都有這九件事。燈亮不亮，下一課告訴你差在哪裡。' })
];

/* ---------- 第 3 課：亮和沒亮 ---------- */
const HGDAY = [['🏠', '自己在家', 0], ['⚽', '跟很有精神的朋友玩', 2], ['📚', '在安靜的圖書館', 1]];
HGSTEP.H3 = [
  hgWarm([{ q: '電池圖案的是哪一顆燈？', c: 'c3', o: ['體力燈', '說話燈', '靈感燈'], a: 0, y: '體力燈管的是做事情的電力。', n: '電池裡面裝的是什麼？' }, { q: '「想法燈」掛在哪裡？', c: 'c2', o: ['額頭的地方', '肚子的地方'], a: 0, y: '在靈感燈的下面，額頭的地方。', n: '我們用哪裡想事情？' }]),
  { t: '換一個地方', o: '阿福的體力燈亮著，小星的沒有亮。帶他們去三個地方，看看燈會怎麼變！', init: d => { d.s = []; d.k = 0; },
    h: d => { const v = HGDAY[d.k][2], on = d.s.length; return `<div class="hgtwo"><div><span class="hgbulb on"><i>🔋</i></span><b>🍙 阿福</b><small>體力燈亮著</small></div><div><span class="hgbulb l${on ? v : 0}"><i>🔋</i></span><b>⭐ 小星</b><small>體力燈沒亮</small></div></div>${on ? `<p class="fpts hgone">${['阿福跟平常一樣。小星安安靜靜的。', '阿福跟平常一樣。小星也安靜下來了。', '阿福跟平常一樣。小星突然變得好有精神，比阿福還亮！'][v]}</p>` : ''}<div class="hgkid c3">${HGDAY.map((x, i) => `<button data-hg="w:${i}" class="${d.s.includes(i) ? 'seen' : ''}" aria-pressed="${on && d.k === i ? 'true' : 'false'}"><i>${x[0]}</i><b>${x[1]}</b></button>`).join('')}</div>`; },
    bot: d => 'w:' + [0, 1, 2].find(i => !d.s.includes(i)),
    c: (d, a, v) => { if (a !== 'w') return; S.tap(); d.k = +v; if (!d.s.includes(+v)) d.s.push(+v); if (d.s.length === 3 && !hg.ok) hgOk(); },
    take: '人類圖的說法是：亮的燈，到哪裡都差不多。沒亮的燈，會跟著身邊的人變，有時候還會變得更亮。', more: ['老師們怎麼說？', '<p>燈亮著，叫「有定義」，圖上會塗顏色。燈沒亮，叫「開放」或「空白」，圖上是白色的。</p>'] },
  hgSort('是固定的，還是會變的？', '讀一讀小朋友說的話，放進對的籃子。', [[1, '💡 亮的燈<br>自己固定的樣子'], [0, '🤍 沒亮的燈<br>會跟著身邊的人變']], () => { const p = fShuf([0, 1, 2, 3, 4]).slice(0, 4); return fShuf(p.flatMap(i => [HGFIX[i * 2], HGFIX[i * 2 + 1]])).slice(0, 7).map(([t, k, c]) => [`「${t}」`, k, `這是${k ? '亮著的' : '沒亮的'}${hgLn(c)}。`]); }, { no: '想一想：他每次都一樣，還是要看跟誰在一起？', take: '亮的燈像自己家的燈，沒亮的燈像一扇窗，外面的光會照進來。' }),
  hgPick('這是誰的心情？', '沒亮的燈，常常會裝進別人的東西。這時候要問：「這是我的嗎？」', [
    { q: '弟弟在生氣。小虎本來好好的，也突然想生氣。小虎可以怎麼做？', o: ['先走開一下，看看氣還在不在', '跟弟弟一起大叫'], a: 0, y: '走開以後就不氣了，那可能是弟弟的氣，不是小虎的。', n: '哪一種可以分清楚是誰的心情？' },
    { q: '大家一直催：「快點快點！」小雨越來越急。可以怎麼做？', o: ['把要做的事寫下來，一件一件做', '全部同時做，越快越好'], a: 0, y: '那是大家的急，不一定要變成小雨的急。', n: '寫下來會不會比較清楚？' },
    { q: '同學都說要買一樣的鉛筆盒。小月也好想買，可以先問自己什麼？', o: ['「如果沒有人買，我還想要嗎？」', '「哪一個最貴？」'], a: 0, y: '沒有人買也想要，才是真的想要。', n: '哪一個問題是在問自己的心？' }], { take: '「這是我的，還是別人的？」這句話，不管燈有沒有亮，都很好用。' }),
  hgPick('想一想', '三題小測驗！', [
    { q: '燈沒有亮，是壞掉了嗎？', o: ['不是，是那裡很會學、很會感覺', '是，要趕快修好'], a: 0, y: '沒亮的燈，可以體會很多種不一樣的樣子。', n: '沒亮的燈像一扇窗，壞掉了嗎？' },
    { q: '亮的燈越多越好嗎？', o: ['不是，每一種都有自己的好', '是，九顆全亮才是第一名'], a: 0, y: '這不是比賽。亮的穩定，沒亮的有彈性。', n: '還記得一顆都沒亮的小月嗎？他很會感覺大家的心情。' },
    { q: '一個人的燈，明天會換成別顆亮嗎？', o: ['不會，圖是用出生的時間算的', '會，每天都換'], a: 0, y: '出生的時間不會變，所以圖也不會變。', n: '圖是用什麼算出來的？' }], { take: '亮和沒亮都很好。那燈到底為什麼會亮呢？下一課來接電線！' })
];

/* ---------- 第 4 課：閘門和通道 ---------- */
HGSTEP.H4 = [
  hgWarm([{ q: '哪一種燈，會跟著身邊的人變？', c: 'c2', o: ['沒亮的燈', '亮的燈'], a: 0, y: '沒亮的燈像一扇窗，會照進別人的光。', n: '小星的體力燈，去不同的地方會變。' }, { q: '哪一顆燈管「我是誰、要往哪裡走」？', c: 'c3', o: ['方向燈', '決心燈', '動力燈'], a: 0, y: '方向燈的圖是指南針。', n: '什麼東西可以指路？' }]),
  { t: '接電線', o: '兩顆燈中間有一條線，線的兩頭各有一個小門，叫「閘門」。把兩個門都打開，看看會怎樣！', init: d => { d.on = new Set(); d.n = 0; d.l = [[43, 23], [2, 14], [21, 45]]; },
    h: d => { const c = d.l[d.n], ok = c.every(x => d.on.has(x)); return `<small>第 ${d.n + 1} 條，共 3 條</small>${hgWire(c, d.on, 1)}<p class="hgmsg">${ok ? `接通了！${hgLn(FTE.GC[c[0]])}和${hgLn(FTE.GC[c[1]])}一起亮。` : c.some(x => d.on.has(x)) ? '只開了一個門，還沒有接通。' : '點一點有號碼的門。'}</p>${ok && d.n < 2 ? '<button class="fbtn" data-hg="n">下一條 ➡️</button>' : ''}`; },
    bot: d => { const c = d.l[d.n], g = c.find(x => !d.on.has(x)); return g ? 'g:' + g : 'n'; },
    c: (d, a, v) => { const c = d.l[d.n]; if (a === 'g' && !d.on.has(+v)) { d.on.add(+v); if (c.every(x => d.on.has(x))) { S.ok(); if (d.n === 2) hgOk(); } else S.tap(); } if (a === 'n' && d.n < 2) { S.tap(); d.n++; } },
    take: '兩個門都有，線才會接通，兩邊的燈就一起亮。接通的線叫「通道」。', more: ['閘門的號碼從哪裡來？', '<p>一共有 64 個閘門，號碼就是易經 64 卦的順序。乾卦是第 1 號，坤卦是第 2 號。學過易經學堂的話，會覺得很熟喔。</p>'] },
  hgPick('接通了嗎？', '看看有顏色的門，說說這條線有沒有接通。', () => fShuf([[[20, 34], [20, 34]], [[27, 50], [50]], [[5, 15], [5, 15]], [[37, 40], [37]], [[12, 22], []]]).slice(0, 4).map(([c, on]) => ({ q: '這條線接通了嗎？', top: hgWire(c, new Set(on)), c: 'c2', keep: 1, o: ['接通了', '還沒有'], a: on.length === 2 ? 0 : 1, y: on.length === 2 ? '兩頭的門都有顏色，接通了！' : on.length ? '只有一頭有顏色，叫「半條線」，還沒接通。' : '兩頭都是白的，沒有接通。', n: '兩個門都要有顏色才算數。' })), { take: '只有一頭的線，也不是沒有用。它在等另一半，第 12 課會用到！' }),
  hgFind('幫小星找線', '這是小星身上的線。有顏色的號碼，代表小星有那個門。把接通的線都找出來！', () => ({ on: hgKid('小星').gates, l: fShuf([[23, 43], [28, 38], [39, 55], [13, 33], [32, 54], [47, 64], [3, 60]]) }), { take: '小星有三條接通的線，所以想法、說話、直覺、情緒、動力，一共五顆燈亮了。' }),
  hgPick('想一想', '三題小測驗！', [
    { q: '一共有幾個閘門？', c: 'c3', o: ['36 個', '64 個', '100 個'], keep: 1, a: 1, y: '64 個閘門，跟易經的 64 卦一樣多。', n: '跟易經的卦一樣多。' },
    { q: '一顆燈要怎麼樣才會亮？', o: ['連著它的線，至少有一條接通', '自己想亮就會亮'], a: 0, y: '有線接通，兩邊的燈才會亮。', n: '剛剛接電線的時候，燈什麼時候亮起來？' },
    { q: '能不能只有一顆燈亮？', o: ['不能，線的兩邊會一起亮', '可以，隨便哪一顆都行'], a: 0, y: '一條線連著兩顆燈，所以要亮就是兩顆以上。', n: '一條線有幾頭？' }], { take: '64 個閘門，36 條通道，9 顆燈。人類圖的零件，你全部都認識了！' })
];

/* ---------- 第 5 課：五種類型 ---------- */
const hgTBig = k => { const f = FHD[k], x = HGT[k]; return `${hgFig(k, 'big')}<h3>${f[0]}</h3><p class="ftag">${f[2]}</p><p class="hgquo">${x[5]}</p><p>${f[4]}</p>`; };
const hgTT = k => hgFig(k) + `<b>${FHD[k][0]}</b>`;
const HGDOT = { G: '#ffb42e', MG: '#7ccf4a', P: '#5aa2f0', M: '#ee5a3a', R: '#a9a4e0' };
const hgCrowd = () => `<div class="hgcrowd" role="img" aria-label="一百個小朋友">${HGTK.flatMap(k => Array(HGT[k][4]).fill(k)).map(k => `<i style="background:${HGDOT[k]}"></i>`).join('')}</div><div class="hgleg">${HGTK.map(k => `<span><i style="background:${HGDOT[k]}"></i>${FHD[k][0]}</span>`).join('')}</div>`;
const HGQ = ['有沒有燈亮著？', '體力燈亮了嗎？', '有力氣的燈，有沒有一路接到說話燈？']; // 找類型的三個問題
const hgQa = hd => [hd.def.size > 0, hd.def.has('sacral'), /^M/.test(hd.type)], hgQn = (hd, i) => (i === 0 ? (hd.def.size ? 1 : -1) : i === 1 ? 2 : -1); // 下一個問題，-1 就是知道答案了
const HGQY = { G: '體力燈亮著，可是有力氣的燈沒有接到說話燈，就是生產者。', MG: '體力燈亮著，又一路接到說話燈，就是顯示生產者。', P: '體力燈沒亮，有力氣的燈也沒有接到說話燈，就是投射者。', M: '體力燈沒亮，可是有力氣的燈接到了說話燈，就是顯示者。', R: '一顆燈都沒亮，就是反映者。' };
HGSTEP.H5 = [
  hgWarm([{ q: '燈要亮，需要什麼？', c: 'c2', o: ['有一條接通的線', '按一下開關'], a: 0, y: '線的兩頭都有閘門，就會接通。', n: '想想接電線的遊戲。' }, { q: '哪一顆是有力氣的燈？', c: 'c3', o: ['體力燈', '靈感燈', '想法燈'], a: 0, y: '有力氣的燈是決心、體力、情緒、動力。', n: '圖案是電池的那一顆。' }]),
  hgMeet('認識五個燈籠寶寶', '人類圖把人分成五種「類型」。每一種都來打招呼！', HGTK, hgTBig, hgTT, { g: 'g5', take: '生產者很有續航力，顯示生產者動作快，投射者很會看，顯示者敢開頭，反映者會感覺。', more: ['是四種還是五種？', '<p>有的老師說四種，把顯示生產者也算在生產者裡面。有的老師說五種。兩種說法都有人用。</p>'] }),
  hgPick('一百個小朋友', '如果有一百個小朋友站在一起，一個圓點代表一個人。數數看！', [
    { q: '哪一種最多？', top: hgCrowd(), c: 'c3', o: ['生產者', '投射者', '反映者'], a: 0, y: '生產者和顯示生產者加起來，大約有 70 個！', n: '橘色和綠色的圓點好多。' },
    { q: '哪一種最少？', top: hgCrowd(), c: 'c3', o: ['反映者', '顯示者', '投射者'], a: 0, y: '一百個裡面，大約只有一個反映者。', n: '找找看，哪一種顏色只有一個圓點？' }], { take: '投射者大約 20 個，顯示者大約 9 個。少見不代表比較厲害，多也不代表普通。', more: ['這些數字怎麼來的？', '<p>我們用電腦隨便挑了兩萬個時間來算，結果跟人類圖老師們說的差不多：生產者（含顯示生產者）大約七成，投射者大約兩成，顯示者大約 9%，反映者大約 1%。</p>'] }),
  { t: '看燈找類型', o: '看著圖回答問題，就能找出是哪一型！五個小朋友都來試試。', init: d => { d.l = ['小月', '阿福', '小雨', '小虎', '小星']; d.n = 0; d.q = 0; },
    h: d => { const n = d.l[d.n], H = hgKid(n); return `<small>第 ${d.n + 1} 個，共 5 個</small><h3>${HGME[n][0]} ${n}</h3>${d.dn ? `<div class="hgres">${hgFig(H.type)}<p class="hgmsg">✅ ${HGQY[H.type]}</p></div>${d.n < 4 ? '<button class="fbtn" data-hg="n">下一個 ➡️</button>' : ''}` : `<h3 class="hgsay">${HGQ[d.q]}</h3>${hgMsg()}<div class="hgopt c2"><button data-hg="q:1">${d.q === 1 ? '亮了' : '有'}</button><button data-hg="q:0">${d.q === 1 ? '沒亮' : '沒有'}</button></div>`}${hgFull(H, { size: 'mid', cls: c => (!d.dn && d.q === 2 && HGC[c][6] && H.def.has(c) ? 'pow' : '') })}`; },
    bot: d => (d.dn ? 'n' : 'q:' + (hgQa(hgKid(d.l[d.n]))[d.q] ? 1 : 0)),
    c: (d, a, v) => { const H = hgKid(d.l[d.n]); if (a === 'n' && d.dn && d.n < 4) { S.tap(); d.n++; d.q = 0; d.dn = 0; hg.msg = ''; return; } if (a !== 'q' || d.dn) return; if (!!+v !== hgQa(H)[d.q]) return hgNo([`看看圖上，有沒有黃色的燈？`, '體力燈的圖是電池，在肚子的地方。', '有紅框的是有力氣的燈。順著黃色的線走，走得到說話燈嗎？'][d.q]); const x = hgQn(H, d.q); hg.msg = ''; if (x < 0) { d.dn = 1; S.ok(); if (d.n === 4) hgOk(); } else { d.q = x; hgGood('答對了，再看下一個問題。'); } },
    take: '先問有沒有燈亮，再問體力燈，最後問有力氣的燈有沒有接到說話燈。三個問題就找得到！' },
  hgPick('猜猜他是誰？', '聽聽這些小故事，比較像哪一型？', () => fShuf(HGWHO).slice(0, 6).map(([t, k]) => ({ q: t, c: 'c2', o: [k, ...fShuf(HGTK.filter(x => x !== k && !(k === 'G' && x === 'MG') && !(k === 'MG' && x === 'G'))).slice(0, 3)].map(hgTT), a: 0, y: `比較像${FHD[k][0]}。${FHD[k][2]}！`, n: `提示：他常說${HGT[k][5]}` })), { take: '故事只是舉例。真的人比故事複雜多了，每一型裡都有很多不一樣的人。' })
];

/* ---------- 第 6 課：做事的方法 ---------- */
const HGWAY = { G: '問他「想不想」，比叫他「去做」有用。等到心裡「嗯！」一聲，就會越做越有力。', MG: '心裡「嗯！」了再動手。動作很快，所以要先跟大家說一聲，做完回頭檢查漏掉的地方。', P: '不用急著給意見。別人來問「你覺得呢？」的時候，說出來的話最有用。', M: '他可以自己開始，不用等。只要先說「我等一下要做什麼」，別人就不會嚇一跳。', R: '小事自己決定就好。大事不要催他，讓他多看看、多問問，等將近一個月。' };
const HGNEXT = [
  ['小虎', '小虎想把客廳的椅子搬去做祕密基地。', ['先說：「我要借用椅子喔！」再搬', '不說話，直接搬走', '坐著等別人來邀請'], '顯示者先說一聲，路就會變順。', '他是顯示者，動手之前要做什麼？'],
  ['小星', '同學在堆高塔，一直倒。小星看出是哪裡歪了。', ['在旁邊看，等他問「怎麼辦？」再說', '馬上說：「你做錯了！」', '走過去幫他全部推倒'], '投射者等別人來問，說的話最有份量。', '他是投射者，等什麼最好？'],
  ['阿福', '媽媽說：「要不要學游泳？」阿福心裡「嗯！」了一聲。', ['跟媽媽說「要！」', '說「不要」，因為怕麻煩', '叫弟弟幫他決定'], '生產者心裡的「嗯！」就是答案。', '他是生產者，要聽哪裡的聲音？'],
  ['小月', '爸爸問小月，明年想不想換一個才藝班。', ['說：「我想多想幾天，再試上一次。」', '三秒鐘內決定', '丟銅板'], '反映者的大決定，慢慢來最清楚。', '他是反映者，大事要快還是慢？'],
  ['小雨', '小雨突然想到新玩法，好想馬上換遊戲。', ['先說：「我們換玩這個好不好？」再開始', '不說話，把大家的牌收走', '忍住，永遠不說'], '顯示生產者有感覺就動手，開始前說一聲，大家才跟得上。', '動手很快的人，最容易忘記什麼？']
];
HGSTEP.H6 = [
  hgWarm([{ q: '體力燈亮著，又一路接到說話燈，是哪一型？', o: ['顯示生產者', '投射者', '反映者'], a: 0, y: '有體力，又能馬上做出來，就是顯示生產者。', n: '名字裡有「生產者」，還多了兩個字。' }, { q: '一顆燈都沒亮的，是哪一型？', c: 'c3', o: ['反映者', '生產者', '顯示者'], a: 0, y: '像月亮一樣，會映出周圍的樣子。', n: '拿著鏡子的那一位。' }]),
  hgMeet('五條順路', '每一型都有做起來最順的方法，老師們叫它「策略」。點點看每一個寶寶怎麼做！', HGTK, k => `${hgFig(k, 'mid')}<h3>${FHD[k][0]}：${HGT[k][0]}</h3><p class="ftag">${HGT[k][1]}。</p><p>${HGWAY[k]}</p>`, hgTT, { g: 'g5', take: '顯示者先說一聲，生產者等有感覺，投射者等人來問，反映者等久一點。' }),
  hgPick('下一步怎麼做？', '幫五個小朋友選一條最順的路！', () => HGNEXT.map(([n, q, o, y, h]) => ({ q, top: `<div class="hgwho">${hgFig(hgKid(n).type)}<b>${HGME[n][0]} ${n}<small>${FHD[hgKid(n).type][0]}</small></b></div>`, o, a: 0, y, n: h })), { take: '同樣一件事，每個人順的方法不一樣。所以別人的方法，不一定適合你。' }),
  hgSort('順的感覺，卡住的感覺', '走對路，心裡會有一種感覺。走錯路，是另外一種。分分看！', [[1, '😊 走得很順'], [0, '😣 好像卡住了']], () => fShuf([['滿足：今天好充實，可以好好睡覺了！', 1, '滿足，是生產者走對路的感覺。'], ['挫敗：怎麼弄都弄不好，好想放棄。', 0, '挫敗，是提醒生產者停一下，想想這是不是自己想做的。'], ['成功：有人看見我的本事，謝謝我。', 1, '成功，是投射者走對路的感覺。'], ['苦澀：我說了那麼多，都沒有人懂。', 0, '苦澀，是提醒投射者，等人來問再說。'], ['平靜：沒有人攔著我，心裡靜靜的。', 1, '平靜，是顯示者走對路的感覺。'], ['憤怒：大家一直問、一直擋我！', 0, '憤怒，是提醒顯示者，下次先說一聲。'], ['驚喜：哇，今天又發現新的東西！', 1, '驚喜，是反映者走對路的感覺。'], ['失望：這裡讓我覺得不舒服。', 0, '失望，是提醒反映者，換個舒服的地方。']]), { no: '想一想，有這種感覺的時候，你會笑還是皺眉頭？', take: '卡住的感覺不是壞事，它像路上的牌子，提醒你停一下、換條路。', more: ['老師們的說法', '<p>走對路的感覺叫「標記」。卡住的感覺叫「非自己主題」，意思是「這條路可能不是你的」。</p>'] }),
  hgPick('想一想', '三題小測驗！', [
    { q: '「等待回應」是什麼都不做，坐著發呆嗎？', o: ['不是，是去看、去聽、去玩，等心裡有感覺', '是，一直坐著就好'], a: 0, y: '要有東西來到面前，心裡才會「嗯！」。所以要多看多玩。', n: '一直坐在房間裡，會有東西讓你「嗯！」嗎？' },
    { q: '投射者看到有人快要跌倒，要等他來問嗎？', o: ['不用，危險的時候馬上喊他', '要，等他問了再說'], a: 0, y: '安全的事最重要，看到危險就要馬上說。', n: '如果是你快要跌倒，希望他等嗎？' },
    { q: '如果難過或生氣了好多天，應該怎麼辦？', o: ['跟爸爸媽媽或老師說', '看人類圖就會好'], a: 0, y: '心裡一直不舒服，要找信任的大人說。人類圖幫不了這種忙。', n: '誰可以真的幫助你？' }], { take: '方法是拿來試試看的，不是規定。試了覺得好用，再留下來。' })
];

/* ---------- 第 7 課：內在權威 ---------- */
const hgAx = k => HGA.find(x => x[0] === k), hgAT = k => `<span class="em">${FHDAUTH[k][0]}</span><b>${hgAx(k)[1].replace('權威', '')}</b>`;
const hgABig = k => `<div class="em xl">${FHDAUTH[k][0]}</div><h3>${hgAx(k)[1]}</h3><p class="ftag">${FHDAUTH[k][1]}</p><p>${FHDAUTH[k][2]}</p><p>${FXAUTH[k]}</p>`;
const HGWAVE = [['今天', '朋友找小星去露營，他好興奮，好想馬上答應！', 26, '🤩'], ['明天', '睡了一覺，小星想到晚上會很黑，有一點擔心。', 92, '😟'], ['後天', '心情平平的。小星覺得還是想去，也想好要帶手電筒。', 58, '🙂']];
HGSTEP.H7 = [
  hgWarm([{ q: '顯示者做事之前，先做什麼最順？', c: 'c2', o: ['先說一聲', '先睡一覺'], a: 0, y: '先說一聲，別人就不會嚇一跳。', n: '「我要去蓋祕密基地囉！」' }, { q: '心裡一直卡卡的，像在告訴你什麼？', c: 'c2', o: ['停一下，換條路', '你不夠聰明'], a: 0, y: '卡住的感覺，像路上的牌子。', n: '它是提醒，不是在罵你。' }]),
  hgMeet('七種做決定的方法', '「內在權威」就是你做決定的時候，最可以聽的那個聲音。一共七種，都點點看！', HGA.map(x => x[0]), hgABig, hgAT, { g: 'g4', take: '有人要等心情平靜，有人聽第一個反應，有人要說出來才知道。沒有誰比較聰明。' }),
  hgTap('誰先說話？', '好幾顆燈都亮著，要聽誰的？人類圖有一個固定的順序，照著順序點點看！', [{ q: '照順序，點五顆燈', p: [['solar', '情緒燈第一個說話', '第 1 個：海浪圖案的情緒燈。'], ['sacral', '第二個是體力燈', '第 2 個：電池圖案的體力燈。'], ['spleen', '第三個是直覺燈', '第 3 個：星星圖案的直覺燈。'], ['heart', '第四個是決心燈', '第 4 個：獎牌圖案的決心燈。'], ['g', '第五個是方向燈', '第 5 個：指南針圖案的方向燈。']], map: got => ({ on: got, wire: 0 }), y: '情緒、體力、直覺、決心、方向。從第一個開始找，誰亮著就聽誰的。', n: '不是這一顆，看看上面寫的圖案。' }], { take: '情緒燈亮著，就先聽情緒的。情緒燈沒亮，再看體力燈，一個一個往下找。', more: ['都沒有的時候呢？', '<p>五顆都沒亮，但是上面的燈有亮，就是「無內在權威」，換個舒服的地方、跟不同的人聊聊會更清楚。</p><p>一顆燈都沒亮，就是「月亮權威」，大事等月亮走一圈。</p><p>方向燈還有一個條件：要接到說話燈才算。</p>'] }),
  hgPick('聽誰的？', '看看圖，照順序找，這個小朋友做決定要聽誰的？', () => fShuf(['小星', '阿福', '小雨', '小虎', '小月']).slice(0, 4).map(n => { const H = hgKid(n), k = H.auth; return { q: `${HGME[n][0]} ${n}要聽誰的？`, top: hgFull(H, { size: 'mid' }), c: 'c2', o: [k, ...fShuf(['solar', 'sacral', 'spleen', 'heart', 'moon'].filter(x => x !== k)).slice(0, 3)].map(hgAT), a: 0, y: k === 'moon' ? '一顆燈都沒亮，就等月亮走一圈。' : `照順序找，第一個亮著的是${hgLn(hgAx(k)[2])}，所以是${hgAx(k)[1]}。`, n: '順序是情緒、體力、直覺、決心、方向。第一個亮著的是誰？' }; }), { take: '你會找「內在權威」了！類型告訴你怎麼開始，權威告訴你怎麼決定。' }),
  { t: '等浪平一點', o: '小星是情緒權威，心情像海浪。朋友找他去露營，幫他等一等，看看三天的心情。', init: d => { d.n = 0; },
    h: d => { const w = HGWAVE[d.n]; return `<svg viewBox="0 0 320 130" class="hgwave" aria-hidden="true"><path d="M0 60Q40 -10 80 30T170 92T260 58T320 58V130H0Z" fill="#8fd0ff"/><path d="M0 74Q40 4 80 44T170 106T260 72T320 72V130H0Z" fill="#4b9fe8"/><text x="${[60, 160, 262][d.n]}" y="${w[2] + 6}" font-size="34" text-anchor="middle">${w[3]}</text></svg><h3>${w[0]}</h3><p>${w[1]}</p>${hg.ok ? '' : hgMsg() + `<div class="hgopt"><button data-hg="s">🌙 睡一覺再說</button><button data-hg="y">🙋 現在就決定</button></div>`}`; },
    bot: d => (d.n < 2 ? 's' : 'y'),
    c: (d, a) => { if (hg.ok) return; if (a === 's' && d.n < 2) { S.tap(); d.n++; hg.msg = ''; return; } if (a === 's') return hgNo('心情已經平了，可以決定囉！'); if (a === 'y') { if (d.n < 2) return hgNo(d.n ? '現在在浪的最低點，先不要急著說不。' : '現在在浪的最高點，先不要急著答應。'); hg.msg = ''; hgOk(); } },
    take: '太高興的時候不急著答應，太難過的時候不急著拒絕。這一招，每個人都可以試試看。' },
  hgPick('想一想', '最後三題，基礎就學完了！', [
    { q: '身體不舒服，要不要看醫生，聽誰的？', o: ['告訴爸爸媽媽，聽醫生的', '聽內在權威的'], a: 0, y: '身體的事，永遠問爸爸媽媽和醫生。', n: '誰最懂怎麼照顧生病的人？' },
    { q: '很重要的事，可以只聽自己的燈嗎？', o: ['先聽聽自己，再跟家人商量', '不用告訴任何人'], a: 0, y: '自己的感覺很重要，家人的意見也很重要。', n: '遇到大事，誰會陪你一起想？' },
    { q: '如果圖說的跟你的感覺不一樣呢？', c: 'c2', o: ['相信自己', '相信圖'], a: 0, y: '圖只是聊天的開頭，最懂你的人是你自己。', n: '誰跟你相處最久？' }], { take: '基礎學完了！燈、線、類型、策略、權威，你都認識了。接下來，自己動手畫一張圖！' })
];

/* ---------- 學堂首頁、上課的畫面 ---------- */
const hgLack = (s = hgGet()) => HGST.a.find(k => !s.l[k]); // 基礎還沒學完的第一課
const hgDoor = (v, e, t, a, c = '', off = 0) => `<button class="hgdoor ${c}" ${v}${off ? ' disabled' : ''}><i>${e}</i><span><b>${t}</b><small>${a}</small></span><u>${off ? '🔒' : '›'}</u></button>`;
function hgGo(k) { const s = hgGet(), P = HGSTEP[k]; if (!P) return; hg = { k, i: s.p && s.p[0] === k && !s.l[k] ? Math.min(s.p[1], P.length - 1) : 0, m: 0 }; hgStart(); fGoTo('hls'); hgTop(); }
const hgTop = () => { const e = document.querySelector('#fate .ftop'), b = document.querySelector('header'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) - 8)); };
function hgStart() { const p = HGSTEP[hg.k][hg.i]; hg.d = {}; hg.ok = 0; hg.miss = 0; hg.msg = ''; hg.gd = 0; if (p.init) p.init(hg.d); }
function hgClick(s) {
  const i = s.indexOf(':'), a = i < 0 ? s : s.slice(0, i), v = i < 0 ? '' : s.slice(i + 1);
  if (a === 'adult') { S.tap(); hgAd = 1; return fRender(true); }
  if (a === 'go') { S.tap(); return hgGo(v); }
  if (HGCMD[a]) return HGCMD[a](v);
  if (!hg || fV !== 'hls') return;
  if (a === 'next') {
    if (!hg.ok) return; S.tap(); hg.m += hg.miss; const P = HGSTEP[hg.k], k = hg.k;
    if (hg.i < P.length - 1) { hg.i++; const n = hg.i; hgSave(y => { if (!y.l[k]) y.p = [k, n]; }); hgStart(); fRender(); return hgTop(); }
    const st = hg.m < 4 ? 3 : hg.m < 10 ? 2 : 1; hg.got = 0; if (!hgPaid(k)) { hg.got = HGPAY; addLed('hd', { coin: HGPAY }, k); }
    hgSave(y => { y.l[k] = Math.max(st, y.l[k] || 0); delete y.p; }); hg.end = st; S.win(); confetti(['🌟', '⭐', '✨']); fRender(); return hgTop();
  }
  const p = HGSTEP[hg.k][hg.i], was = hg.ok; if (p.c && p.c(hg.d, a, v)) return; fRender(true);
  if (!was && hg.ok) { const t = document.querySelector('#fate .hgtake'); if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else if (p.up) { const t = document.querySelector('#fate .hgbig,#fate .hgst .fpts'); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
FVIEW.hl = () => {
  hgBd1 = 0; const s = hgGet(), nx = hgNext(), n = HGL.filter(x => s.l[x[0]]).length, lack = hgLack(s), open = !lack || hgAd; hg = null;
  const les = k => { const [, e, t, a, b] = hgLs(k), st = s.l[k], soon = !HGSTEP[k], ok = !soon && (open || st || HGST.a.includes(k)), at = s.p && s.p[0] === k && s.p[1] > 0 && !st; return `<button class="hgles ${!ok ? 'lock' : k === nx ? 'next' : st ? 'done' : ''}" data-hg="go:${k}"${ok ? '' : ' disabled'}><i>${e}</i><span><small>第 ${hgNo1(k)} 課</small><b>${t}</b><small>${a}</small><em>🎮 ${b}</em></span><u>${soon ? '還在做' : !ok ? '🔒' : st ? '⭐'.repeat(st) : k === nx ? (at ? '接著學' : '開始') : '›'}</u></button>`; };
  const stg = (i, t, a) => `<div class="hgstg"><i>${i}</i><div><h3>${t}</h3><p>${a}</p></div></div>`, path = L => `<div class="hgpath">${L.map(les).join('')}</div>`;
  let h = fTop('🏮 人類圖學堂') + `<div class="fcard hghero"><div class="hgduo">${hgFig('G')}${hgFig('P')}</div><div><h3>一起學會看人類圖</h3><p>身體裡住著九顆燈，哪幾顆是亮的？跟五個燈籠寶寶邊玩邊學，一直學到看懂自己的圖。</p>${n ? `<p><b>學完 ${n} 課，共 ${HGL.length} 課</b></p>` : ''}</div></div>`;
  h += stg(1, '先學基礎', '認識九顆燈、五種類型，還有做事和做決定的方法。') + path(HGST.a);
  if (FVIEW.hg) h += hgDoor('data-fv="hg"', '🃏', '人類圖圖鑑', '類型、九顆燈、36 條線和 64 個閘門，忘記了就來查');
  if (FVIEW.hw) h += hgDoor('data-fv="hw"', '📖', '名詞小字典', '閘門、通道、內在權威，一句話說清楚');
  h += stg(2, '自己拼一張圖', lack ? '學完上面 7 課，這裡就會打開。' : '號碼從哪裡來？燈怎麼點亮？自己動手拼。') + (open ? '' : '<button class="fln hgad" data-hg="adult">👪 我是大人，直接打開</button>') + path(HGST.b);
  h += stg(3, '讀整張圖', '兩個人的圖一起看，最後當小偵探。') + path(HGST.c);
  if (FVIEW.hm) h += hgDoor('data-fv="hm"', '🔮', '看我的人類圖', fMe ? '一步一步，帶你讀自己的圖' : '先輸入生日，再一步一步帶你讀', 'day');
  h += `<details class="fhow fcard"><summary>👪 給大人：這裡教什麼</summary><div><ul><li>一課大約 3 到 6 分鐘，可以隨時離開，下次從同一步接著學。第一次學完一課有 ${HGPAY} 金幣，可以一直重玩。</li><li>排圖的程式和網路上公開的例子核對過，類型、權威、人生角色和閘門都一樣。</li><li>人類圖是 1987 年以後才有的新系統，沒有科學證據證明它準。這裡把它當成認識自己和聊天的遊戲，不拿來決定健康、花錢或交朋友。</li><li>「靈感燈」「體力燈」這些名字、所有的圖和說明，都是我們自己畫、自己寫的，沒有請人類圖老師看過，也跟任何人類圖機構沒有關係。每個詞旁邊會寫老師們常用的說法。</li><li>練習用的五個小朋友是編出來的人物。</li><li>這裡只會記住學到哪一課。生日照「命運好好玩」原本的方式處理，不會另外存。</li></ul></div></details>`;
  return h + fFoot;
};
FVIEW.hls = () => {
  if (!hg) return FVIEW.hl(); const L = hgLs(hg.k), P = HGSTEP[hg.k];
  if (hg.end) { const nx = hgNext(), N = nx && hgLs(nx); return fTop('🏮 ' + L[2], 'hl') + `<div class="fcard hgst hgend"><div class="em xl">${L[1]}</div><h3>「${L[2]}」學會了！</h3><div class="hgstars">${'⭐'.repeat(hg.end)}</div><p>${hg.got ? `<b>得到 ${hg.got} 金幣！</b>` : '這一課的金幣已經領過了，重玩一樣很棒。'}</p><p class="ftip">📌 ${L[5]}</p>${N ? `<button class="fbtn fwide" data-hg="go:${nx}">下一課：${N[1]} ${N[2]}</button>` : FVIEW.hm ? '<button class="fbtn fwide" data-fv="hm">🔮 看我的人類圖</button>' : ''}<button class="fbtn b2 fwide" data-fv="hl">回學堂</button></div>`; }
  const p = P[hg.i], take = hg.ok ? `<div class="hgtake"><p>💡 ${p.take || '答對了，真棒！'}</p></div>${p.more ? hgMore(...p.more) : ''}<button class="fbtn fwide" data-hg="next">${hg.i < P.length - 1 ? '下一步 ➡️' : '🎉 完成這一課'}</button>` : '';
  return fTop(`${L[1]} ${L[2]}`, 'hl') + `<div class="hgdots" aria-label="第 ${hg.i + 1} 步，共 ${P.length} 步">${P.map((_, i) => `<i class="${i < hg.i ? 'done' : i === hg.i ? 'on' : ''}"></i>`).join('')}</div><div class="fcard hgst">${hgOwl(p.o)}${p.h(hg.d)}${take}</div>`;
};
const HGCMD = {}; // 其他頁面的按鈕（hd-more.js）
window.hgTest = { st: () => hg, steps: HGSTEP, go: hgGo, kid: hgKid, fv: v => fGoTo(v), all: () => hgAll(), set: f => { fF = Object.assign(fDef(), f); fSubmit(0); fF = null; }, step: n => { hgG = n; }, hd: () => fCalc().hd };
/* 大廳和人類圖那一頁的入口 */
const hgHall = () => { const n = HGL.filter(x => hgGet().l[x[0]]).length; return hgDoor('data-fv="hl"', '🏮', '人類圖學堂', n ? `學完 ${n} 課，共 ${HGL.length} 課` : '點亮身體裡的九顆燈，學會看人類圖'); };
