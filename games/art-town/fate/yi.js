/* 【fate/yi.js】易經學堂：學堂首頁、每一課怎麼玩（文字和圖在 yi-data.js） */
/* 存檔：kg_world.yi = { l: { 課: 幾顆星 }, h: 看會的卦（64 個 0/1）, p: [學到哪一課, 哪一步] }；
   第一次學完一課的 5 金幣記在帳本（why 'yi'，ref 是課的代號）。兩台裝置各學各的時，帳本會合起來，所以「學完了沒」兩邊都看。 */
const YJPAY = 5, YJSTEP = {}; // 課的代號 → 步驟
let yj = null, yjT = 0;
const yjGet = () => { const y = world().yi || {}, l = Object.assign({}, y.l), L = ledger(); for (const k in L) if (L[k].why === 'yi' && L[k].ref && !l[L[k].ref]) l[L[k].ref] = 1; return { l, h: y.h || '', p: y.p || null }; };
const yjSave = f => { const w = world(), y = w.yi = w.yi || {}; y.l = y.l || {}; f(y); saveWorld(w); };
const yjPaid = r => Object.values(ledger()).some(e => e.why === 'yi' && e.ref === r);
const yjReady = k => !!YJSTEP[k], yjNextL = () => { const s = yjGet(); return (YJL.find(x => !s.l[x[0]]) || [])[0]; };
const yjLs = () => YJL.filter(x => x[0][0] === 'L');

/* ---------- 小零件 ---------- */
const yjL = (b, cls = '') => `<div class="yjl ${cls}" role="img" aria-label="${yjSay(b)}">${b.split('').map(x => `<i class="${x === '1' ? 'y' : x === '0' ? 'n' : 'q'}"></i>`).reverse().join('')}</div>`; // 一疊線（b 從下往上）
const yjSay = b => '從下往上：' + b.split('').map(x => (x === '1' ? '陽' : x === '0' ? '陰' : '空')).join('、');
const yjArt = (k, cls = '') => `<svg viewBox="0 0 200 100" class="yjart ${cls}" role="img" aria-label="${YJT[k].w}">${YJART[k]}</svg>`;
const yjArt2 = (b, cls = '') => `<svg viewBox="0 0 200 204" class="yjart ${cls}" role="img" aria-label="上面是${YJT[b.slice(3)].w}，下面是${YJT[b.slice(0, 3)].w}"><g>${YJART[b.slice(3)]}</g><svg y="104" width="200" height="100" viewBox="0 0 200 100">${YJART[b.slice(0, 3)]}</svg><rect y="100" width="200" height="4" fill="#fff"/></svg>`;
const yjZ1 = (c, z) => { const t = (z.match(/[ˊˇˋ˙]/) || [''])[0], s = z.replace(/[ˊˇˋ˙]/g, ''); return `<span class="yjz"><b>${c}</b><span>${t === '˙' ? '<i>˙</i>' : ''}${[...s].map(x => `<i>${x}</i>`).join('')}</span>${t && t !== '˙' ? `<u>${t}</u>` : ''}</span>`; };
const yjZ = (w, z) => { const Z = z.split(' '); return [...w].map((c, i) => yjZ1(c, Z[i] || '')).join(''); }; // 國字右邊放注音
const yjOwl = t => `<div class="yjowl">${FOWL}<p>${t}</p></div>`;
const yjMore = (t, h) => `<details class="fhow"><summary>🔎 ${t}</summary><div>${h}</div></details>`;

/* ---------- 每一步怎麼玩：做好幾種「玩法」，每一課拿來組合 ---------- */
/* 步驟 = { t 標題, o 老師說的話, init(d), h(d) 畫面, c(d, 指令, 值) 點了以後, take 學到什麼, more: [標題, 內容] } */
const yjOk = () => { yj.ok = 1; S.win(); }, yjNo = m => { yj.miss++; yj.msg = m; S.no(); }, yjGood = m => { yj.msg = m; yj.gd = 1; S.ok(); };
/* 玩法一：選一選。R = [{ q 題目, top 圖, o 選項, a 第幾個對, y 為什麼, n 選錯時的提示 }] */
const yjPick = (t, o, R, x = {}) => Object.assign({ t, o, init: d => { d.r = (typeof R === 'function' ? R() : R).map(q => ({ q, s: q.keep ? q.o.map((_, i) => i) : fShuf(q.o.map((_, i) => i)) })); d.n = 0; d.no = []; },
  h: d => { const { q, s } = d.r[d.n], dn = d.dn; return `${d.r.length > 1 ? `<small>第 ${d.n + 1} 題，共 ${d.r.length} 題</small>` : ''}${q.top || ''}<h3>${q.q}</h3><div class="yjopt ${q.c || ''}">${s.map(i => `<button data-yj="a:${i}"${dn ? ' disabled' : ''} class="${dn && i === q.a ? 'ok' : d.no.includes(i) ? 'no' : ''}">${q.o[i]}</button>`).join('')}</div>${dn ? `<p class="yjmsg">✅ ${q.y}</p>${d.n < d.r.length - 1 ? '<button class="fbtn" data-yj="n">下一題 ➡️</button>' : ''}` : yjMsg()}`; },
  c: (d, a, v) => { const { q } = d.r[d.n]; if (a === 'a' && !d.dn) { if (+v === q.a) { d.dn = 1; S.ok(); if (d.n === d.r.length - 1) yjOk(); } else if (!d.no.includes(+v)) { d.no.push(+v); yjNo(q.n || '再看一次，你可以的！'); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.no = []; yj.msg = ''; } } }, x);
/* 玩法二：分兩籃。I = [[圖, 字, 1 陽 0 陰, 為什麼]] */
const yjSort = (t, o, I, x = {}) => Object.assign({ t, o, init: d => { d.q = fShuf(typeof I === 'function' ? I() : I); d.n = 0; },
  h: d => { const q = d.q[d.n]; if (!q) return `<div class="yjbig">🎉</div><h3>${d.q.length} 個都分好了！</h3><div class="yjbsk">${[1, 0].map(k => `<div class="fpts"><h4>${k ? '陽' : '陰'}</h4><p>${d.q.filter(z => z[2] === k).map(z => z[0] + z[1]).join('、')}</p></div>`).join('')}</div>`; return `<small>第 ${d.n + 1} 個，共 ${d.q.length} 個</small><div class="yjbig">${q[0]}</div><h3>${q[1]}</h3>${yjMsg()}<div class="yjbsk"><button class="y" data-yj="b:1">陽<small>亮、暖、動</small></button><button class="n" data-yj="b:0">陰<small>暗、涼、靜</small></button></div>`; },
  c: (d, a, v) => { const q = d.q[d.n]; if (a !== 'b' || !q) return; if (+v === q[2]) { d.n++; yjGood(`✅ ${q[1]}：${q[3]}`); if (d.n === d.q.length) { yj.msg = ''; yjOk(); } } else yjNo(`想想看：${q[3]}`); } }, x);
/* 玩法三：照題目疊線。B = [{ q 題目, b 答案, y 為什麼, top }] */
const yjBuild = (t, o, B, x = {}) => Object.assign({ t, o, init: d => { d.r = typeof B === 'function' ? B() : B; d.n = 0; d.b = yjMess(d.r[0].b); },
  h: d => { const q = d.r[d.n], six = q.b.length > 3; return `${d.r.length > 1 ? `<small>第 ${d.n + 1} 個，共 ${d.r.length} 個</small>` : ''}${q.top || ''}<h3>${q.q}</h3>${yjTap(d.b, six ? 'six' : '', d.dn ? () => 'ok' : i => (d.hint && d.b[i] !== q.b[i] ? 'hot' : ''))}${d.dn ? `<p class="yjmsg">✅ ${q.y}</p>${d.n < d.r.length - 1 ? '<button class="fbtn" data-yj="n">下一個 ➡️</button>' : ''}` : yjMsg() + '<button class="fbtn" data-yj="ck">👌 我排好了</button>'}`; },
  c: (d, a, v) => { const q = d.r[d.n]; if (a === 'l' && !d.dn) { S.tap(); d.b = d.b.split('').map((z, i) => (i === +v ? 1 - z : z)).join(''); d.hint = 0; yj.msg = ''; } if (a === 'ck' && !d.dn) { if (d.b === q.b) { d.dn = 1; yj.msg = ''; S.ok(); if (d.n === d.r.length - 1) yjOk(); } else { d.hint = 1; yjNo('粉紅色框框的線，再按一下看看'); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = d.hint = 0; yj.msg = ''; d.b = yjMess(d.r[d.n].b); } } }, x);
const yjMess = b => { let r; do r = b.split('').map(() => rnd(0, 1)).join(''); while (r === b); return r; };
const YJPOS = { 3: ['最下面', '中間', '最上面'], 6: ['第 1 條', '第 2 條', '第 3 條', '第 4 條', '第 5 條', '第 6 條'], 1: [''] };
const yjTap = (b, cls, f = () => '', cmd = 'l') => `<div class="yjt ${cls}">${b.split('').map((x, i) => `<button class="${x === '1' ? 'y' : 'n'} ${f(i)}" data-yj="${cmd}:${i}" aria-label="${YJPOS[b.length][i]}：${x === '1' ? '陽' : '陰'}"><i></i><small>${YJPOS[b.length][i]}</small></button>`).reverse().join('')}</div>`; // 可以按的線
/* 玩法四：翻牌配對。P = [[牌 A, 牌 B, 配到時說什麼]] */
const yjMem = (t, o, P, x = {}) => Object.assign({ t, o, init: d => { d.p = typeof P === 'function' ? P() : P; d.k = fShuf(d.p.flatMap((_, i) => [[i, 0], [i, 1]])); d.up = []; d.got = []; },
  h: d => `<div class="yjmem">${d.k.map(([i, s], n) => { const g = d.got.includes(i), u = g || d.up.includes(n); return `<button data-yj="f:${n}" class="${g ? 'got' : u ? 'up' : ''}"${u ? ' disabled' : ''} aria-label="${u ? '翻開的牌' : '第 ' + (n + 1) + ' 張牌'}">${u ? d.p[i][s] : '☯️'}</button>`; }).join('')}</div>${yjMsg() || '<p class="yjmsg"></p>'}`,
  c: (d, a, v) => { if (a !== 'f' || d.up.length > 1) return; S.tap(); d.up.push(+v); if (d.up.length < 2) { yj.msg = ''; return; } const [p, q] = d.up.map(n => d.k[n][0]); if (p === q) { d.got.push(p); d.up = []; yjGood('✅ ' + d.p[p][2]); if (d.got.length === d.p.length) yjOk(); } else { yj.msg = '記住它們的位置，再試一次'; yj.gd = 1; const D = d; setTimeout(() => { if (yj && yj.d === D && D.up.length > 1) { D.up = []; if (fV === 'yls') fRender(true); } }, 1100); } } }, x);
const yjMsg = () => (yj.msg ? `<p class="yjmsg ${yj.gd ? '' : 'bad'}" role="status">${yj.msg}</p>` : '<p class="yjmsg"></p>');
/* 暖身：先想起上一課 */
const yjWarm = R => yjPick('暖身', '先想一想上一課學的！', R);

/* ---------- 第 1 課：陰和陽 ---------- */
const yjSun = x => { // x：太陽在哪裡（0 左～1 右）
  const sx = 40 + x * 280, sy = 86 - Math.sin(Math.PI * (.08 + x * .84)) * 58, L = x < .5, mid = Math.abs(x - .5) < .08, br = '#8ed063', dk = '#47658a';
  return `<rect width="360" height="230" fill="#bfe6ff"/><circle cx="${sx}" cy="${sy}" r="34" fill="#ffe98a" opacity=".6"/><circle cx="${sx}" cy="${sy}" r="22" fill="#ffd12e" stroke="#ff9f1a" stroke-width="4"/><path d="M0 206h360v24H0z" fill="#9fd070"/><path d="M180 62L56 208h124z" fill="${L || mid ? br : dk}"/><path d="M180 62l124 146H180z" fill="${!L || mid ? br : dk}"/><path d="M180 62l-22 26l12 7l10-8l10 8l12-7z" fill="#fff"/><g font-size="30" font-weight="900" text-anchor="middle" fill="#fff" stroke="#24406b" stroke-width="5" paint-order="stroke"><text x="134" y="176">${mid ? '亮' : L ? '陽' : '陰'}</text><text x="226" y="176">${mid ? '亮' : L ? '陰' : '陽'}</text></g><g font-size="26" text-anchor="middle"><text x="96" y="222">${L || mid ? '🌻' : '🍄'}</text><text x="264" y="222">${!L || mid ? '🌻' : '🍄'}</text></g>`;
};
YJSTEP.L1 = [
  { t: '搬太陽', o: '把太陽拉到左邊、再拉到右邊，看看山的哪一面會亮？', init: d => { d.x = .5; d.s = [0, 0]; },
    h: d => `<svg viewBox="0 0 360 230" class="yjsun" id="yjSun" role="img" aria-label="山和太陽，可以拉動太陽">${yjSun(d.x)}</svg><div class="frow"><button class="fbtn b2" data-yj="sun:.1">⬅️ 太陽到左邊 ${d.s[0] ? '✅' : ''}</button><button class="fbtn b2" data-yj="sun:.9">太陽到右邊 ➡️ ${d.s[1] ? '✅' : ''}</button></div>`,
    c: (d, a, v) => { if (a !== 'sun') return; d.x = +v; if (d.x < .4) d.s[0] = 1; if (d.x > .6) d.s[1] = 1; S.tap(); if (!yj.ok && d.s[0] && d.s[1]) yjOk(); },
    take: '曬得到太陽的那一面叫「陽」，曬不到的那一面叫「陰」。太陽一走，陰和陽就換邊了！', more: ['為什麼古人這樣想？', '<p>「陽」本來是說山曬得到太陽、亮亮的那一面，「陰」是背著太陽、暗暗的那一面。後來，大家把兩兩一組的事都叫做陰和陽，像白天和晚上、動和靜。</p><p>同一個地方，早上可能是陽，下午就變成陰，所以陰陽一直在變。</p>'] },
  yjSort('分籃子', '亮的、暖的、會動的放進「陽」；暗的、涼的、安靜的放進「陰」。', [['☀️', '白天', 1, '白天很亮'], ['🌙', '晚上', 0, '晚上很暗'], ['🔥', '熱熱的火', 1, '火又亮又暖'], ['❄️', '冰冰的雪', 0, '雪很冰'], ['🏃', '跑步', 1, '跑步一直在動'], ['😴', '睡覺', 0, '睡覺很安靜'], ['🏖️', '夏天', 1, '夏天很熱'], ['⛄', '冬天', 0, '冬天很冷'], ['📣', '大聲喊', 1, '大聲把力氣送出去'], ['🤫', '輕輕聽', 0, '安靜把聲音收進來']],
    { take: '陽是往外送：亮、暖、動。陰是往裡收：暗、涼、靜。' }),
  { t: '變線條', o: '古人用一條線代表陽或陰。按一下線，它就會變！幫每張圖排好線。', init: d => { d.i = [['☀️', '白天', 1], ['😴', '睡覺', 0], ['🌙', '晚上', 0], ['🏃', '跑步', 1]]; d.b = [0, 1, 1, 0]; },
    h: d => `<div class="yjwho"><div>${yjL('1', 'm')}</div><p><b>連起來</b>的是陽，叫「陽爻」<small>（爻念 ㄧㄠˊ）</small></p><div>${yjL('0', 'm')}</div><p><b>斷開</b>的是陰，叫「陰爻」</p></div><hr>${d.i.map(([e, t], i) => `<div class="yjt" style="width:300px"><button class="${d.b[i] ? 'y' : 'n'} ${yj.ok ? 'ok' : d.bad && d.b[i] !== d.i[i][2] ? 'hot' : ''}" data-yj="l:${i}" aria-label="${t}：${d.b[i] ? '陽' : '陰'}"><span style="font-size:32px">${e}</span><b style="width:52px">${t}</b><i></i></button></div>`).join('')}${yj.ok ? '' : yjMsg() + '<button class="fbtn" data-yj="ck">👌 我排好了</button>'}`,
    c: (d, a, v) => { if (yj.ok) return; if (a === 'l') { S.tap(); d.b[v] = 1 - d.b[v]; d.bad = 0; yj.msg = ''; } if (a === 'ck') { if (d.b.every((x, i) => x === d.i[i][2])) yjOk(); else { d.bad = 1; yjNo('粉紅色框框的，再想一次'); } } },
    take: '連起來的線是陽爻，斷開的線是陰爻。易經裡全部的圖，都是用這兩種線排出來的！' },
  { t: '找小圓點', o: '這叫太極圖。白色裡面藏了什麼？黑色裡面又藏了什麼？把兩個小圓點都找出來。', init: d => { d.s = [0, 0]; },
    h: d => `<svg viewBox="0 0 200 200" class="yjart" style="max-width:260px;margin:0 auto 8px" id="yjTai" role="img" aria-label="太極圖"><circle cx="100" cy="100" r="96" fill="#fffdf3" stroke="#2b2350" stroke-width="5"/><path d="M100 4a96 96 0 0 1 0 192a48 48 0 0 1 0-96a48 48 0 0 0 0-96z" fill="#2b2350"/><circle cx="100" cy="52" r="15" fill="#2b2350" stroke="${d.s[0] ? '#ffb300' : 'none'}" stroke-width="8"/><circle cx="100" cy="148" r="15" fill="#fffdf3" stroke="${d.s[1] ? '#ffb300' : 'none'}" stroke-width="8"/></svg><p class="yjmsg">${d.s[0] ? '⚫ 白色裡有一點黑：陽裡面有陰。' : ''} ${d.s[1] ? '⚪ 黑色裡有一點白：陰裡面有陽。' : ''}</p>`,
    c: (d, a, v) => { if (a !== 'dot') return; if (!d.s[v]) { d.s[v] = 1; S.ok(); } if (!yj.ok && d.s[0] && d.s[1]) yjOk(); },
    take: '陽裡面有一點陰，陰裡面有一點陽。就像大熱天也有涼涼的樹蔭，安靜的晚上也有亮亮的星星。' },
  yjPick('想一想', '最後三題，看看你學會了沒？', [
    { q: '陰是「不好」的意思嗎？', o: ['不是，陰和陽都需要', '是，陽才是好的'], a: 0, y: '沒有晚上就不能好好睡覺。陰和陽一樣重要！', n: '想想看：如果永遠都是白天，會怎麼樣？' },
    { q: '哪一條是「陽爻」？', o: [yjL('1', 'm'), yjL('0', 'm')], c: 'c2', a: 0, y: '連起來的就是陽爻。', n: '陽爻是連起來的喔。' },
    { q: '你玩了好久，現在該休息了。這是從……', o: ['陽變成陰', '陰變成陽'], c: 'c2', a: 0, y: '動完了要靜，休息夠了又能動。這就是易經的「易」：變化！', n: '玩是「動」，休息是「靜」。' }],
    { take: '「易」就是變化。易經這本書，就是古人用陰和陽來看世界怎麼變。', more: ['《易經》是一本什麼書？', '<p>《易經》是中國很古老的書，最早的部分大約是三千年前的周朝留下來的，所以也叫《周易》。後來的人又寫了十篇說明，叫做《易傳》。</p><p>以前的人拿它來占卜，就是問問看以後會怎麼樣。他們也拿它來想道理：遇到什麼情況，可以怎麼做比較好。我們這裡學的是它的圖案、故事和想法。</p>'] })
];

/* ---------- 第 2 課：線疊起來變八卦 ---------- */
const yjStack = (n, all, tile, o) => ({ init: d => { d.b = ''; d.s = []; },
  h: d => { const f = d.b.length === n; return `<div class="yjg8 ${n === 2 ? 'yj4' : ''}">${all.map(b => (d.s.includes(b) ? `<div class="${f && d.b === b ? 'new' : 'seen'}">${tile(b)}</div>` : '<div class="e">？</div>')).join('')}</div><p class="fsub">找到 ${d.s.length} 個，共 ${all.length} 個</p><div class="yjstk">${[...d.b].map(x => `<i class="${x === '1' ? 'y' : 'n'}"></i>`).reverse().join('')}</div>${yjMsg()}${yj.ok ? '' : f ? '<button class="fbtn" data-yj="again">🧹 清掉，再疊一個</button>' : `<div class="yjadd"><button class="y" data-yj="add:1"><i></i>加一條陽</button><button class="n" data-yj="add:0"><i></i>加一條陰</button></div>`}`; },
  c: (d, a, v) => { if (a === 'again') { S.tap(); d.b = ''; yj.msg = ''; } if (a === 'add' && d.b.length < n) { S.tap(); yj.msg = ''; d.b += v; if (d.b.length === n) { if (d.s.includes(d.b)) { yj.msg = '這個找過了。換一種排法試試看！'; yj.gd = 1; } else { d.s.push(d.b); yjGood(o(d.b)); if (d.s.length === all.length) yjOk(); } } } } });
YJSTEP.L2 = [
  yjWarm([{ q: '太陽出來了，要用哪一條線？', top: '<div class="yjbig">🌞</div>', c: 'c2', o: [yjL('1', 'm'), yjL('0', 'm')], a: 0, y: '亮亮的太陽是陽，用連起來的線。', n: '太陽又亮又暖，是陽還是陰？' }, { q: '「易」是什麼意思？', c: 'c2', o: ['變化', '不變'], a: 0, y: '世界一直在變，這就是「易」。', n: '想想太陽從左邊走到右邊。' }]),
  Object.assign(yjStack(2, ['01', '11', '10', '00'], b => `${yjL(b, 's')}<span>${YJ4[b][3]} ${YJ4[b][0]}</span><small>${YJ4[b][2]}</small>`, b => `✅ 找到「${YJ4[b][0]}」：${YJ4[b][4]}。`), { t: '疊兩層', o: '像疊積木一樣，從下面往上疊兩條線。總共有幾種？全部找出來！', take: '兩條線有 4 種，叫做「四象」。它們剛好可以代表春、夏、秋、冬。', more: ['四象的四個名字', `<table class="yjtab">${['01', '11', '10', '00'].map(b => `<tr><td>${yjL(b, 's')}</td><td><b>${YJ4[b][0]}</b><br><small>${YJ4[b][1]}</small></td><td>${YJ4[b][3]} ${YJ4[b][2]}</td><td>${YJ4[b][4]}</td></tr>`).join('')}</table><p>這裡的「少」念 ㄕㄠˋ，是「年輕、剛開始」的意思。「太陽、太陰」也有人叫「老陽、老陰」。</p>`] }),
  Object.assign(yjStack(3, YJO, b => `${yjL(b, 's')}<span>${YJT[b].n}</span><small>${YJT[b].e} ${YJT[b].w}</small>`, b => `✅ 找到「${YJT[b].n}」，它代表${YJT[b].w}！`), { t: '疊三層', o: '再多疊一層！三條線有好多種，你能全部找出來嗎？', take: '線疊成的圖，就叫「卦」。三條線剛好有 8 種，就是「八卦」！每一個都代表一種大自然的東西。', more: ['找不齊的時候，有一個好方法', '<p>先決定最下面那條，再換中間，最後換上面。照順序一個一個換，就不會漏掉。</p><p>最下面是陽的有 4 個，最下面是陰的也有 4 個，加起來就是 8 個。</p>'] }),
  yjPick('猜一猜', '多一條線，就會變成兩倍。你猜得到嗎？', [
    { q: '1 條線有 2 種，2 條有 4 種，3 條有 8 種。那 4 條線呢？', c: 'c3', o: ['12 種', '16 種', '10 種'], a: 1, y: '8 種每一種上面，都可以再加陽或陰，所以 8 × 2 = 16！', n: '8 種裡的每一種，上面都可以再加一條陽，或加一條陰。' },
    { q: '6 條線會有幾種？', top: '<p class="fadd">2 → 4 → 8 → 16 → 32 → <b>？</b></p>', c: 'c3', o: ['40', '64', '36'], a: 1, y: '32 × 2 = 64。六條線疊成的圖有 64 種，這就是有名的「六十四卦」！', n: '32 的兩倍是多少？' },
    { q: '疊線的時候，要從哪裡開始？', c: 'c2', o: ['最下面', '最上面'], a: 0, y: '像小樹從土裡長出來，也像蓋房子，都是從下面開始。', n: '蓋房子的時候，會先蓋屋頂嗎？' }],
    { take: '每多一條線，種類就變兩倍。易經的線，都是從下面往上數。', more: ['跟電腦有什麼關係？', '<p>電腦裡只有 0 和 1，也是用兩種東西排出全部的字、圖和遊戲。</p><p>三百多年前，德國的數學家萊布尼茲在研究只用 0 和 1 的算法，有朋友從中國寄六十四卦的圖給他看，他發現兩個排起來好像！</p>'] })
];

/* ---------- 第 3 課：八個大自然朋友 ---------- */
const yjBig = k => { const T = YJT[k]; return `${yjArt(k, 'big')}<div class="yjnm"><div class="yjzs">${yjZ1(T.n, T.z)}</div>${yjL(k, 'm')}<div><b>${T.n}是${T.w}</b><br>${fEn(T.en, T.w, T.e)}</div></div><p>${T.why}</p><p class="ftag">口訣：${T.s}</p>`; };
YJSTEP.L3 = [
  yjWarm([{ q: '三條線可以疊出幾種？', c: 'c3', o: ['6 種', '8 種', '3 種'], a: 1, y: '8 種，就是八卦！', n: '2 × 2 × 2 是多少？' }, { q: '哪一個「全部都是陽」？', c: 'c3', o: ['111', '000', '010'].map(b => yjL(b, 'm')), a: 0, y: '三條都連起來，它叫「乾」，代表天。', n: '陽是連起來的線。' }]),
  { t: '認識新朋友', o: '點每一張圖，看看它的線為什麼長這樣。八個都要認識喔！', init: d => { d.s = []; d.k = null; },
    h: d => `${d.k ? `<div class="fpts" style="margin-bottom:10px">${yjBig(d.k)}</div>` : ''}<div class="yjg8">${YJPURE.map(k => `<button data-yj="k:${k}" class="${d.k === k ? 'new' : d.s.includes(k) ? 'seen' : ''}">${yjArt(k)}<span>${YJT[k].w} ${d.s.includes(k) ? YJT[k].n : ''}</span></button>`).join('')}</div><p class="fsub">認識了 ${d.s.length} 個，共 8 個</p>`,
    c: (d, a, v) => { if (a !== 'k') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === 8 && !yj.ok) yjOk(); }, up: 1,
    take: '天、地、雷、水、山、風、火、澤，八個朋友都認識了！', more: ['「澤」是什麼？', '<p>澤是水比較淺、水面平平靜靜的池塘或沼澤，像有荷花的水池。「坎」的水會一直流，像河；「兌」的澤停在那裡，像池塘。</p>'] },
  yjBuild('念口訣，疊出來（一）', '古人編了口訣幫忙記。照口訣，把線按成對的樣子！', () => ['111', '000', '101', '010'].map(k => ({ q: YJT[k].s, b: k, y: `這是${YJT[k].n}，${YJT[k].w}。${YJT[k].why}`, top: `<p class="fsub">${{ '111': '三條都連起來', '000': '斷成六小段', '101': '中間是空的（斷開）', '010': '中間是滿的（連起來）' }[k]}</p>` })), { take: '乾三連、坤六斷、離中虛、坎中滿。乾和坤相反，離和坎也相反！' }),
  yjBuild('念口訣，疊出來（二）', '剩下四個！想想碗的樣子。', () => ['100', '001', '110', '011'].map(k => ({ q: YJT[k].s, b: k, y: `這是${YJT[k].n}，${YJT[k].w}。${YJT[k].why}`, top: { '100': `<p class="fsub">「盂」念 ㄩˊ，是裝東西的碗。仰盂：碗口朝上</p>`, '001': '<p class="fsub">覆碗：碗倒過來蓋著</p>', '110': '<p class="fsub">上面有缺口</p>', '011': '<p class="fsub">下面斷開</p>' }[k] })), { take: '震仰盂、艮覆碗、兌上缺、巽下斷。震倒過來就是艮，兌倒過來就是巽！', more: ['把八句口訣連起來念', `<p class="fpoem">${['乾三連，坤六斷，', '震仰盂，艮覆碗，', '離中虛，坎中滿，', '兌上缺，巽下斷。'].join('<br>')}</p><p>這叫「八卦取象歌」，是宋朝的朱熹放在書裡的。多念幾次，八個卦的樣子就記住了。</p>`] }),
  yjPick('看圖找線', '看到大自然的圖，選出它的卦。', () => fShuf(YJO).slice(0, 5).map(k => { const o = fShuf(YJO.filter(x => x !== k)).slice(0, 3); return { q: `「${YJT[k].w}」是哪一個？`, top: yjArt(k, 'big'), c: 'c4', o: [k, ...o].map(b => yjL(b, 's')), a: 0, y: `${YJT[k].s}，${YJT[k].n}就是${YJT[k].w}。`, n: `想想口訣：${YJT[k].s.slice(1)}` }; })),
  yjMem('翻牌配對', '每次翻兩張：把「卦」和「大自然」配成一對。', () => YJO.map(k => [`${yjL(k, 's')}<span>${YJT[k].n}</span>`, `${yjArt(k)}<span>${YJT[k].w}</span>`, `${YJT[k].n}是${YJT[k].w}，${YJT[k].s}。`]), { take: '你已經認得八卦了！以後看到廟裡的八卦圖，可以念給大家聽。' })
];

/* ---------- 學堂首頁、上課的畫面 ---------- */
/* 基礎學完了嗎？沒學完先不打開卡片；大人可以按一下直接看（只記到關掉網頁為止）。舊的第 7 課教過線的名字，學過就算 */
let yjAdult = 0;
const yjLack = (s = yjGet()) => (Object.keys(s.l).some(k => k[0] === 'G') ? undefined : YJST.b.find(k => !s.l[k] && !(k === 'L11' && s.l.L7)));
const yjNo1 = k => yjLs().findIndex(x => x[0] === k) + 1;
const yjWarn = () => { const k = yjLack(), L = k && YJL.find(x => x[0] === k); return L ? `<button class="yjwarn" data-yj="go:${k}"><i>🔰</i><span><b>看不懂沒關係，先學基礎就會了</b><small>去學第 ${yjNo1(k)} 課：${L[2]}</small></span><u>›</u></button>` : ''; };
FVIEW.yl = () => {
  const s = yjGet(), nx = yjNextL(), n = yjLs().filter(x => s.l[x[0]]).length, G = yjDay(), lit = YJGR.filter((_, i) => s.l['G' + (i + 1)]).length * 8, lack = yjLack(s), open = !lack || yjAdult; yj = null;
  const les = k => { const [, e, t, a, b] = YJL.find(x => x[0] === k), st = s.l[k], ok = open || st || YJST.b.includes(k), at = s.p && s.p[0] === k && s.p[1] > 0 && !st; return `<button class="yjles ${!ok ? 'lock' : k === nx ? 'next' : st ? 'done' : ''}" data-yj="go:${k}"${ok ? '' : ' disabled'}><i>${e}</i><span><small>第 ${yjNo1(k)} 課</small><b>${t}</b><small>${a}</small><em>🎮 ${b}</em></span><u>${!ok ? '🔒' : st ? '⭐'.repeat(st) : k === nx ? (at ? '接著學' : '開始') : '›'}</u></button>`; };
  const door = (v, e, t, a, c = '') => `<button class="yjdoor ${c}" ${v}${open ? '' : ' disabled'}><i>${e}</i><span>${t}<small>${a}</small></span><u>${open ? '›' : '🔒'}</u></button>`, stg = (i, t, a) => `<div class="yjstg"><i>${i}</i><div data-yv><h3>${t}</h3><p>${a}</p></div></div>`, bn = YJST.b.filter(k => s.l[k]).length;
  let h = fTop('☯️ 易經學堂') + `<div class="fcard yjhero">${FOWL}<div><h3>跟貓頭鷹老師一起學易經</h3><p>不用背，用玩的！先學會基礎，再認識每一個卦。</p>${n ? `<p><b>學完 ${n} 課，共 ${yjLs().length} 課</b></p>` : ''}</div></div>`;
  h += stg(1, '先學基礎', '認識兩種線、八卦，和六條線怎麼疊、怎麼念。') + `<div class="yjpath">${YJST.b.map(les).join('')}</div><button class="yjdoor" data-fv="yn"><i>📏</i><span><b>六條線是什麼</b><small>忘記的時候來查：陰陽、九和六、六個位置</small></span><u>›</u></button>`;
  h += stg(2, '認識每一個卦', lack ? '學完上面 5 課基礎，這裡就會打開。' : '先看乾卦的小龍，再一張一張認識六十四卦。') + (open ? '' : `<button class="fln yjad" data-yj="adult">👪 我是大人，直接看卡片</button>`) + (open && lack ? yjWarn() : '') + `<div class="yjpath">${YJST.g.map(les).join('')}</div>` + door('data-fv="yg"', '🃏', '<b>六十四卦卡片</b>', `點亮了 ${lit} 張，共 64 張`, nx && nx[0] === 'G' ? 'next' : '') + door(`data-yj="card:${G.i}"`, G.e, `<small>今日一卦</small><b>${G.full}</b>`, G.t, 'day');
  h += stg(3, '更多玩法', '八卦的家人和方向、易經的成語，還有卦的變身和銅板。') + `<div class="yjpath">${YJST.m.map(les).join('')}</div>` + door('data-fv="yi"', '🪙', '<b>易經擲銅板</b>', '丟六次，看看是哪一卦');
  h += `<details class="fhow fcard"><summary>👪 給大人：這裡教什麼</summary><div><ul><li>先學 5 課基礎，再看六十四卦的卡片，會比較看得懂。大人想直接看卡片，按上面的「直接看卡片」就可以。</li><li>一課大約 3 到 5 分鐘，可以隨時離開，下次從同一步接著學。</li><li>第一次學完一課有 ${YJPAY} 金幣，可以一直重玩。六十四卦卡片每點亮 8 張，也有 ${YJPAY} 金幣。</li><li>卦名的注音、上下卦對過教育部《重編國語辭典修訂本》。古書原文用兩份不同來源的文字比對過。八卦代表的家人、動物、身體和方位，來自〈說卦傳〉。白話說明是我們自己寫的。</li><li>這裡把易經當成文化、圖形和想事情的方法來學，不拿來算命。</li><li>每一頁會自己從頭念到尾，右上角的按鈕可以停或再念一次。聲音是台灣腔的中文錄音，由電腦合成，念法照教育部《重編國語辭典修訂本》。</li></ul></div></details>`;
  return h + fFoot;
};
FVIEW.yls = () => {
  if (!yj) return FVIEW.yl(); const L = YJL.find(x => x[0] === yj.k), P = YJSTEP[yj.k], hm = yj.k[0] === 'G' ? 'yg' : 'yl';
  if (yj.end) { const nx = yjNextL(), N = YJL.find(x => x[0] === nx); return fTop('☯️ ' + L[2], hm) + `<div class="fcard yjst yjend"><div class="yjbig">${L[1]}</div><h3>${hm === 'yg' ? '點亮 8 張卡片！' : `「${L[2]}」學會了！`}</h3><div class="yjstars">${'⭐'.repeat(yj.end)}</div><p>${yj.got ? `<b>得到 ${yj.got} 金幣！</b>` : '這一課的金幣已經領過了，重玩一樣很棒。'}</p><p class="ftip">📌 ${L[3]}</p>${N ? `<button class="fbtn fwide" data-yj="go:${nx}">${N[0][0] === 'L' ? '下一課：' : '再點亮：'}${N[1]} ${N[2]}</button>` : ''}<button class="fbtn b2 fwide" data-fv="${hm}">${hm === 'yg' ? '看全部卡片' : '回學堂'}</button></div>`; }
  const p = P[yj.i], take = yj.ok ? `<div class="yjtake"><p>💡 ${p.take || '答對了，真棒！'}</p></div>${p.more ? yjMore(...p.more) : ''}<button class="fbtn fwide" data-yj="next">${yj.i < P.length - 1 ? '下一步 ➡️' : '🎉 完成這一課'}</button>` : '';
  return fTop(`${L[1]} ${L[2]}`, hm) + `<div class="yjdots" aria-label="第 ${yj.i + 1} 步，共 ${P.length} 步">${P.map((_, i) => `<i class="${i < yj.i ? 'done' : i === yj.i ? 'on' : ''}"></i>`).join('')}</div><div class="fcard yjst">${yjOwl(p.o)}${p.h(yj.d)}${take}</div>`;
};
function yjGo(k) { const s = yjGet(), P = YJSTEP[k]; if (!P) return; yj = { k, i: s.p && s.p[0] === k && !s.l[k] ? Math.min(s.p[1], P.length - 1) : 0, m: 0 }; yjStart(); fGoTo('yls'); yjTop(); }
const yjTop = () => { const e = document.querySelector('#fate .ftop'), b = document.querySelector('header'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + scrollY - (b && getComputedStyle(b).position === 'sticky' ? b.offsetHeight : 0) - 8)); };
function yjStart() { const p = YJSTEP[yj.k][yj.i]; yj.d = {}; yj.ok = 0; yj.miss = 0; yj.msg = ''; yj.gd = 0; if (p.init) p.init(yj.d); }
function yjClick(s) {
  const i = s.indexOf(':'), a = i < 0 ? s : s.slice(0, i), v = i < 0 ? '' : s.slice(i + 1);
  if (a === 'yv') return yvClick();
  if (a === 'ln') return yjLnClick(v);
  if (a === 'lf') return yjLnFlip();
  if (a === 'adult') { S.tap(); yjAdult = 1; return fRender(true); }
  if (a === 'card') return yjCard(v);
  if (a === 'back') { S.tap(); return fGoTo(yjBk); }
  if (a === 'go') { S.tap(); return yjGo(v); }
  if (!yj || fV !== 'yls') return;
  if (a === 'next') {
    if (!yj.ok) return; S.tap(); yj.m += yj.miss; const P = YJSTEP[yj.k];
    if (yj.i < P.length - 1) { yj.i++; const k = yj.k, n = yj.i; yjSave(y => { if (!y.l[k]) y.p = [k, n]; }); yjStart(); fRender(); return yjTop(); }
    const st = yj.m <= 3 ? 3 : yj.m <= 8 ? 2 : 1, k = yj.k, paid = yjPaid(k); yjSave(y => { y.l[k] = Math.max(y.l[k] || 0, st); if (y.p && y.p[0] === k) delete y.p; });
    if (!paid) { addLed('yi', { coin: YJPAY }, k); yj.got = YJPAY; } yj.end = st; S.win(); confetti(['☯️', '⭐', '🎉', '💰']); fRender(); return yjTop();
  }
  const was = yj.ok; yj.gd = 0; const p = YJSTEP[yj.k][yj.i]; p.c(yj.d, a, v); fRender(true);
  if (yj.ok && !was || a === 'n' || p.up) { const e = document.querySelector(yj.ok && !was ? '#fate .yjtake' : '#fate .yjst'); if (e) { const r = e.getBoundingClientRect(); if (yj.ok && !was ? r.bottom > innerHeight - 90 : r.top < 100) e.scrollIntoView({ block: yj.ok && !was ? 'center' : 'start', behavior: 'smooth' }); } }
}
/* 拉太陽、點太極圖的小圓點（不是按鈕，自己算位置） */
{ let on = 0; const mv = e => { const g = $('yjSun'); if (!g || !yj) return; const r = g.getBoundingClientRect(), x = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width * 360 - 40) / 280)); yj.d.x = x; g.innerHTML = yjSun(x); if (x < .38) yj.d.s[0] = 1; if (x > .62) yj.d.s[1] = 1; };
  window.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('#yjSun'); if (t && yj) { on = 1; try { t.setPointerCapture(e.pointerId); } catch (x) {} mv(e); } }, true);
  window.addEventListener('pointermove', e => { if (on) mv(e); }, true);
  const up = () => { if (!on) return; on = 0; if (yj && yj.d.s && $('yjSun')) { if (!yj.ok && yj.d.s[0] && yj.d.s[1]) yjOk(); else S.tap(); fRender(true); } };
  window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
  window.addEventListener('click', e => { const t = e.target.closest && e.target.closest('#yjTai'); if (!t || !yj) return; const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 200, y = (e.clientY - r.top) / r.height * 200; [[100, 52], [100, 148]].forEach(([a, b], i) => { if (Math.hypot(x - a, y - b) < 30) yjClick('dot:' + i); }); }, true); }
/* 大廳的入口 */
const yjDoor = () => { const s = yjGet(), n = yjLs().filter(x => s.l[x[0]]).length, nx = YJL.find(x => x[0] === yjNextL()); return `<h3 class="fh">☯️ 易經學堂 <small>邊玩邊學，不用生日</small></h3><button class="yjdoor" data-fv="yl"><i>☯️</i><span><b>${n ? '接著學易經' : '來學易經'}</b><small>${nx ? `${n ? (n === yjLs().length ? '課都學完了！卡片：' : `學完 ${n} 課了，下一課：`) : '第 1 課：'}${nx[0][0] === 'G' ? '六十四卦卡片 ' : ''}${nx[2]}` : '課都學完了，再來複習'}</small></span><u>›</u></button>`; };
window.yjTest = { st: () => yj, go: yjGo, steps: YJSTEP, start: i => { yj.i = i; yjStart(); fRender(); }, get: yjGet, en: () => YJO.map(k => YJT[k].en) };
