/* 【fate/yi-more.js】易經學堂：L4～L11 的課、六十四卦卡片（資料在 yi-gua.js） */
const yjBy = b => YJG.find(g => g.b === b), yjTrn = b => b.split('').reverse().join(''), yjOpp = b => b.replace(/./g, c => 1 - c), yjFlip = (b, i) => b.slice(0, i) + (1 - b[i]) + b.slice(i + 1);
const yjFz = g => (g.u === g.d ? `${g.z} ㄨㄟˊ ${YJT[g.u].wz}` : `${YJT[g.u].wz} ${YJT[g.d].wz} ${g.z}`); // 全名的注音
/* 點一個一個看：I = [{ k, f 正面, b 詳細, s 小字 }] */
const yjSee = (t, o, I, x = {}) => Object.assign({ t, o, up: 1, init: d => { d.s = []; d.k = null; d.I = typeof I === 'function' ? I() : I; }, bot: d => 'k:' + d.I.find(z => !d.s.includes(z.k)).k,
  h: d => { const c = d.I.find(z => z.k === d.k); return `${c ? `<div class="fpts yjsee">${c.b}</div>` : ''}<div class="yjg8 ${x.g || ''}">${d.I.map(z => `<button data-yj="k:${z.k}" class="${d.k === z.k ? 'new' : d.s.includes(z.k) ? 'seen' : ''}">${z.f}${d.s.includes(z.k) && z.s ? `<small>${z.s}</small>` : ''}</button>`).join('')}</div><p class="fsub">看過 ${d.s.length} 個，共 ${d.I.length} 個</p>`; },
  c: (d, a, v) => { if (a !== 'k') return; S.tap(); d.k = v; if (!d.s.includes(v)) d.s.push(v); if (d.s.length === d.I.length && !yj.ok) yjOk(); } }, x);
/* 點圖上的地方（SVG 裡 data-yjs 的東西） */
window.addEventListener('click', e => { const t = e.target.closest && e.target.closest('#fate [data-yjs]'); if (t) yjClick(t.dataset.yjs); }, true);
/* 照順序點：I = [[圖, 字, 說明]] */
const yjOrder = (t, o, I, x = {}) => Object.assign({ t, o, init: d => { d.o = fShuf(I.map((_, i) => i)); d.n = 0; }, bot: d => 'o:' + d.n,
  h: d => `<div class="yjord">${I.slice(0, d.n).map((z, i) => `<p>${i + 1}. ${z[0]} <b>${z[1]}</b> <small>${z[2]}</small></p>`).join('')}</div>${yjMsg()}<div class="yjopt c2">${d.o.filter(i => i >= d.n).map(i => `<button data-yj="o:${i}">${I[i][0]} ${I[i][1]}</button>`).join('')}</div>`,
  c: (d, a, v) => { if (a !== 'o') return; if (+v === d.n) { d.n++; yjGood(''); if (d.n === I.length) yjOk(); } else yjNo(d.n ? `「${I[d.n - 1][1]}」的後面是什麼？` : '最早的是哪一個？'); } }, x);

/* ---------- L4：八卦一家人 ---------- */
const YJFAM = ['100', '010', '001', '011', '101', '110'], YJSZ = { '111': 1, '000': 1, '100': .92, '011': .92, '010': .76, '101': .76, '001': .6, '110': .6 };
const yjFace = k => `<span style="font-size:${46 * YJSZ[k]}px;line-height:1.1">${YJT[k].fam[1]}</span>`;
const YJBOD = { '111': [120, 40, 52, 34], '010': [70, 72, 17, 19], '101': [120, 64, 30, 11], '110': [120, 92, 20, 10], '001': [28, 206, 24, 24], '000': [120, 178, 36, 34], '011': [96, 246, 17, 30], '100': [94, 320, 26, 16] }; // 身體的位置：中心 x y、半徑
const yjKid = ok => `<svg viewBox="0 0 240 345" class="yjbody" role="img" aria-label="小朋友的身體">
  <g stroke="#7a4a2a" stroke-width="3" stroke-linejoin="round"><path d="M84 214h72l4 58h-34l-6-26l-6 26H80z" fill="#4a7bd0"/><path d="M86 270h26v44H86zM128 270h26v44h-26z" fill="#ffd9b8"/><path d="M68 332q-2-18 18-20h26v20zM172 332q2-18-18-20h-26v20z" fill="#e2542e"/><path d="M80 142Q52 168 34 198l14 14q22-20 38-34zM160 142q28 26 46 56l-14 14q-22-20-38-34z" fill="#ffd9b8"/><path d="M82 132q38-14 76 0l4 86H78z" fill="#ffcf3f"/><circle cx="30" cy="206" r="14" fill="#ffd9b8"/><circle cx="210" cy="206" r="14" fill="#ffd9b8"/><ellipse cx="70" cy="74" rx="11" ry="14" fill="#ffd0a8"/><ellipse cx="170" cy="74" rx="11" ry="14" fill="#ffd0a8"/><circle cx="120" cy="70" r="51" fill="#ffd9b8"/><path d="M70 62Q72 14 120 14t50 48q-14-20-34-22q-8 10-28 10q-24 0-38 12z" fill="#4a2f22"/></g>
  <g fill="#2b2350"><circle cx="102" cy="68" r="6"/><circle cx="138" cy="68" r="6"/></g><g fill="#ff9d9d" opacity=".7"><circle cx="86" cy="84" r="7"/><circle cx="154" cy="84" r="7"/></g><path d="M106 90q14 14 28 0z" fill="#d0445f" stroke="#7a4a2a" stroke-width="2.500"/><circle cx="120" cy="180" r="17" fill="#fff3c4"/>
  ${['111', '000', '011', '100', '001', '010', '101', '110'].map(k => { const [x, y, a, b] = YJBOD[k]; return [x, k === '010' || k === '001' || k === '011' || k === '100' ? 240 - x : null].filter(z => z != null).map(z => `<ellipse data-yjs="s:${k}" cx="${z}" cy="${y}" rx="${a}" ry="${b}" fill="${ok === k ? '#7be07b' : '#fff'}" fill-opacity="${ok === k ? .6 : 0}" stroke="${ok === k ? '#2f9a3c' : 'none'}" stroke-width="4" style="cursor:pointer"/>`).join(''); }).join('')}</svg>`;
YJSTEP.L4 = [
  yjWarm([{ q: '「離中虛」是哪一個？', c: 'c3', o: ['101', '010', '111'].map(b => yjL(b, 'm')), a: 0, y: '離是火，中間是空的。', n: '「虛」就是空空的，中間要斷開。' }, { q: '「艮」是什麼？', c: 'c3', o: ['山', '雷', '風'].map(w => { const k = YJO.find(z => YJT[z].w === w); return `${yjArt(k)}${w}`; }), a: 0, y: '艮覆碗，像一座山。', n: '艮覆碗：碗倒過來蓋著，像什麼？' }]),
  { t: '找出特別的線', o: '乾是爸爸，坤是媽媽。六個孩子都有一條「跟別人不一樣」的線，請你點出來！', init: d => { d.r = fShuf(YJFAM); d.n = 0; d.got = []; }, bot: d => (d.dn ? 'n' : 'l:' + yjOdd(d.r[d.n])),
    h: d => { const k = d.r[d.n], T = YJT[k]; return `<div class="yjfam">${['111', '000'].concat(d.got).map(z => `<div>${yjFace(z)}<b>${YJT[z].fam[0]}</b>${yjL(z, 'x')}</div>`).join('')}</div><h3>「${T.n}」哪一條不一樣？</h3>${yjTap(k, '', i => (d.dn && i === yjOdd(k) ? 'ok' : ''))}${d.dn ? `<p class="yjmsg">✅ ${yjFamWhy(k)}</p>${d.n < 5 ? '<button class="fbtn" data-yj="n">下一個孩子 ➡️</button>' : ''}` : yjMsg()}`; },
    c: (d, a, v) => { const k = d.r[d.n]; if (a === 'l' && !d.dn) { if (+v === yjOdd(k)) { d.dn = 1; d.got.push(k); yj.msg = ''; S.ok(); if (d.n === 5) yjOk(); } else yjNo('三條裡面，有兩條一樣，只有一條不一樣喔。'); } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; yj.msg = ''; } },
    take: '特別的那條是陽，就是兒子；是陰，就是女兒。在最下面是老大，中間是老二，最上面是老么。', more: ['為什麼最下面是老大？', '<p>因為線是從下面往上畫的，最下面那條最早出來，就像第一個出生的孩子。這是古書〈說卦傳〉裡的說法，它是《易經》十篇說明裡的一篇。</p>'] },
  yjPick('猜猜他是誰', '用剛剛學到的方法，看線找人！', () => fShuf(YJFAM).slice(0, 4).map(k => ({ q: '這是家裡的誰？', top: `<div style="margin:8px 0 12px">${yjL(k, 'm')}</div>`, c: 'c3', o: [YJT[k].fam[0], ...fShuf(YJFAM.filter(z => z !== k).map(z => YJT[z].fam[0])).slice(0, 2)], a: 0, y: `${YJT[k].n}：${yjFamWhy(k)}`, n: '先找不一樣的那條：是陽還是陰？在第幾層？' }))),
  yjSee('八卦動物園', '每個卦還有一隻代表動物，點開看看為什麼。', () => YJPURE.map(k => ({ k, f: `<span style="font-size:36px;line-height:1.15">${YJT[k].ani[1]}</span><span>${YJT[k].ani[0]}</span>`, s: YJT[k].n, b: `<div class="yjnm"><span style="font-size:70px;line-height:1.1">${YJT[k].ani[1]}</span>${yjL(k, 'm')}<div class="yjzs">${yjZ1(YJT[k].n, YJT[k].z)}</div></div><p><b>${YJT[k].n}是${YJT[k].ani[0]}</b>：${YJT[k].ani[2]}。</p>` })), { take: '古書〈說卦傳〉說：乾為馬、坤為牛、震為龍、巽為雞、坎為豕（豬）、離為雉（野雞）、艮為狗、兌為羊。' }),
  yjMem('動物翻牌', '把卦和牠的動物配成一對。', () => YJO.map(k => [`${yjL(k, 's')}<span>${YJT[k].n}</span>`, `<span class="emo">${YJT[k].ani[1]}</span><span>${YJT[k].ani[0]}</span>`, `${YJT[k].n}是${YJT[k].ani[0]}：${YJT[k].ani[2]}`]), { take: '八種動物都找到牠的卦了！' }),
  { t: '身體大集合', o: '八卦也在你身上！聽口令，點一點這位小朋友的身體，你也跟著摸摸看。', init: d => { d.r = fShuf(YJPURE); d.n = 0; }, bot: d => (d.dn ? 'n' : 'SVG:s:' + d.r[d.n]),
    h: d => { const k = d.r[d.n], T = YJT[k]; return `<small>第 ${d.n + 1} 個，共 8 個</small><h3>「${T.n}」在哪裡？</h3><p class="fsub">${d.dn ? '' : `提示：${T.bod[1]}`}</p>${yjKid(d.dn ? k : '')}${d.dn ? `<p class="yjmsg">✅ ${T.n}是${T.bod[0]}：${T.bod[1]}。</p>${d.n < 7 ? '<button class="fbtn" data-yj="n">下一個 ➡️</button>' : ''}` : yjMsg()}`; },
    c: (d, a, v) => { const k = d.r[d.n]; if (a === 's' && !d.dn) { if (v === k) { d.dn = 1; yj.msg = ''; S.ok(); if (d.n === 7) yjOk(); } else yjNo(`那裡是${YJT[v].bod[0]}。再看一次提示！`); } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; yj.msg = ''; } },
    take: '頭是乾、肚子是坤、腳是震、大腿是巽、耳朵是坎、眼睛是離、手是艮、嘴巴是兌。考考家人看看！' }
];
function yjOdd(k) { const n = [...k].filter(x => x === '1').length; return k.indexOf(n === 1 ? '1' : '0'); }
function yjFamWhy(k) { const i = yjOdd(k); return `不一樣的那條是${k[i] === '1' ? '陽，所以是兒子' : '陰，所以是女兒'}；在${['最下面，是老大', '中間，是老二', '最上面，是老么'][i]}。他是${YJT[k].fam[0]}！`; }

/* ---------- L5：八卦羅盤 ---------- */
const YJDIR = ['100', '011', '101', '000', '110', '111', '010', '001']; // 從東開始，照太陽走的方向轉一圈
const YJDW = { '100': ['🌅', '春天到了，轟隆一聲雷，把睡覺的種子叫醒。太陽從這裡出來。', '春天'], '011': ['🌿', '風輕輕吹，小草小樹都長得整整齊齊。', '春天要變夏天'], '101': ['☀️', '太陽最亮、最熱，什麼都看得清清楚楚。', '夏天'], '000': ['🌽', '大地媽媽努力照顧果實，讓它們長大。', '夏天要變秋天'], '110': ['🍇', '果實成熟了，大家開開心心，笑嘻嘻。', '秋天'], '111': ['🍂', '天氣變冷，陰和陽在這裡碰在一起。', '秋天要變冬天'], '010': ['❄️', '好冷！萬物忙了一年，回來休息，水也安靜了。', '冬天'], '001': ['🌄', '停一停。舊的一年結束，新的一年又要開始。', '冬天要變春天'] };
const YJCEL = { '001': [2, 0], '010': [1, 0], '111': [0, 0], '100': [2, 1], '110': [0, 1], '011': [2, 2], '101': [1, 2], '000': [0, 2] }; // 北在上：欄、列
const yjCom = (fn, up = 1) => { const c = Array(9).fill(''); for (const k in YJCEL) { const [x, y] = YJCEL[k], p = up ? y * 3 + x : (2 - y) * 3 + (2 - x); c[p] = fn(k); } c[4] = c[4] || `<div class="mid">${up ? '⬆️ 北' : '⬆️ 南'}</div>`; return `<div class="yjcom">${c.join('')}</div>`; };
YJSTEP.L5 = [
  yjWarm([{ q: '「震」是家裡的誰？', c: 'c3', o: ['大兒子', '小兒子', '大女兒'], a: 0, y: '震的陽在最下面，是大兒子。', n: '震仰盂：陽在最下面。' }, { q: '「離」是身體的哪裡？', c: 'c3', o: ['👁️ 眼睛', '👂 耳朵', '🖐️ 手'], a: 0, y: '離是火，會發光，眼睛看得到光。', n: '離是火，亮亮的。身體的哪裡看得到亮光？' }]),
  { t: '排羅盤', o: '從東邊開始，跟著太陽轉一圈，也剛好是一年四季。聽故事，猜猜是哪個卦！', init: d => { d.n = 0; d.o = yjTray(0); }, bot: d => 'p:' + YJDIR[d.n],
    h: d => { const k = YJDIR[d.n]; return yjCom(z => { const i = YJDIR.indexOf(z); return i < d.n ? `<div class="in">${yjL(z, 's')}<b>${YJT[z].n}</b><small>${YJT[z].dir[0]}</small></div>` : `<div class="${z === k ? 'now' : ''}"><b>？</b><small>${YJT[z].dir[0]}</small></div>`; }) + (k ? `<div class="fpts"><p><b>${YJT[k].dir[0]}・${YJDW[k][2]}</b><br>${YJDW[k][0]} ${YJDW[k][1]}</p></div>${yjMsg()}<div class="yjopt c3">${d.o.map(z => `<button data-yj="p:${z}">${yjL(z, 's')}${YJT[z].n}（${YJT[z].w}）</button>`).join('')}</div>` : ''); },
    c: (d, a, v) => { if (a !== 'p' || d.n > 7) return; const k = YJDIR[d.n]; if (v === k) { d.n++; yjGood(`✅ ${YJT[k].dir[0]}是${YJT[k].n}`); if (d.n > 7) { yj.msg = ''; yjOk(); } else d.o = yjTray(d.n); } else yjNo(`${YJT[v].n}是${YJT[v].w}，跟故事不太像。再想想！`); },
    take: '東是震、南是離、西是兌、北是坎，另外四個在角落。八卦就像一個大羅盤！', more: ['廟裡的八卦，為什麼南邊在上面？', '<p>現在的地圖把北放在上面。古時候的人習慣面向南邊，所以把南（離）畫在上面。兩種畫法只是轉了半圈，方向都一樣。</p><p>八卦有兩種排法。這裡學的叫「後天八卦」，照四季和方位排。另一種「先天八卦」，把天放在最上面、地放在最下面，相反的卦面對面。</p>'] },
  { t: '粉圓找寶藏', o: '粉圓只聽得懂八卦！看卦名，按對方向，帶粉圓走到寶藏。', init: d => { d.x = 2; d.y = 2; d.n = 0; d.p = yjPath(); d.tr = [[2, 2]]; }, bot: d => 'w:' + d.p[d.n],
    h: d => { const k = d.p[d.n], end = d.p.reduce(([x, y], z) => yjMv(x, y, z), [2, 2]); return `<div class="yjmap">${Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = Math.floor(i / 5), me = x === d.x && y === d.y; return `<div class="${d.tr.some(t => t[0] === x && t[1] === y) ? 'tr' : ''}">${me ? (k ? '🐶' : '🐶🎁') : x === end[0] && y === end[1] ? '🎁' : ''}</div>`; }).join('')}</div>${k ? `<h3>往「${YJT[k].n}」的方向走！</h3>${yjMsg()}${yjCom(z => `<button data-yj="w:${z}">${d.hint ? yjL(z, 'x') + YJT[z].n : ''}<small>${YJT[z].dir[0]}</small></button>`)}<button class="fln" data-yj="h">${d.hint ? '把羅盤收起來' : '💡 偷看羅盤'}</button>` : '<h3>🎉 找到寶藏了！</h3>'}`; },
    c: (d, a, v) => { if (a === 'h') { S.tap(); d.hint = !d.hint; } if (a === 'w' && d.n < d.p.length) { const k = d.p[d.n]; if (v === k) { [d.x, d.y] = yjMv(d.x, d.y, k); d.tr.push([d.x, d.y]); d.n++; yjGood(`✅ ${YJT[k].n}在${YJT[k].dir[0]}邊`); if (d.n === d.p.length) { yj.msg = ''; yjOk(); } } else yjNo(`那邊是「${YJT[v].n}」。想想剛剛的四季故事！`); } },
    take: '你會用八卦認方向了！' },
  yjPick('四季和方向', '最後考考你！', [
    { q: '太陽從哪裡升起？那邊是哪個卦？', c: 'c3', o: ['東，震', '西，兌', '北，坎'], a: 0, y: '東邊是震，春雷把大家叫醒。', n: '早上的太陽在哪一邊？' },
    { q: '夏天最熱，太陽最亮，是哪個卦？', c: 'c3', o: ['離', '坎', '艮'].map(n => { const k = YJO.find(z => YJT[z].n === n); return yjL(k, 's') + n; }), a: 0, y: '南邊、夏天、離火，都是亮亮熱熱的。', n: '夏天像火一樣熱。' },
    { q: '北邊的「坎」，是哪個季節？', c: 'c2', o: ['❄️ 冬天', '🌸 春天', '🍁 秋天', '🏖️ 夏天'], a: 0, y: '坎是水，在北邊，是安靜休息的冬天。', n: '北邊比較冷。' }], { take: '震東、離南、兌西、坎北。記住四個，其他四個就在它們中間。' })
];
function yjTray(n) { const k = YJDIR[n], L = YJDIR.slice(n + 1); return fShuf([k, ...fShuf(L.length > 1 ? L : YJDIR.filter(z => z !== k)).slice(0, 2)]); }
function yjMv(x, y, k) { const [a, b] = YJCEL[k]; return [x + a - 1, y + b - 1]; }
function yjPath() { for (;;) { const p = [], seen = ['2,2']; let x = 2, y = 2; for (let i = 0; i < 6; i++) { const o = YJDIR.filter(k => { const [a, b] = yjMv(x, y, k); return a >= 0 && a < 5 && b >= 0 && b < 5 && !seen.includes(a + ',' + b) && !p.includes(k); }); if (!o.length) break; const k = o[rnd(0, o.length - 1)];[x, y] = yjMv(x, y, k); seen.push(x + ',' + y); p.push(k); } if (p.length === 6) return p; } }

/* ---------- L6：疊出六十四卦 ---------- */
const yjRow = (cmd, cur) => `<div class="yjrow">${YJO.map(k => `<button data-yj="${cmd}:${k}" aria-pressed="${cur === k}">${YJT[k].e}<b>${YJT[k].w}</b></button>`).join('')}</div>`;
const yjNm = g => `<div class="yjfull">${yjZ(g.full, yjFz(g))}</div>`;
const yjSix = (g, cls = '') => `<div class="yjsix ${cls}"><div>${yjArt2(g.b)}</div><div>${yjL(g.b)}</div></div>`;
YJSTEP.L6 = [
  yjWarm([{ q: '「水」是哪一個？', c: 'c3', o: ['010', '110', '001'].map(b => yjL(b, 'm')), a: 0, y: '坎中滿，坎是水。', n: '坎中滿：中間要連起來。' }, { q: '六條線總共有幾種排法？', c: 'c3', o: ['64 種', '8 種', '100 種'], a: 0, y: '8 × 8 = 64！', n: '第 2 課算過：2、4、8、16、32……' }]),
  { t: '疊疊樂', o: '選一個放上面，選一個放下面，就變成一個新的卦！跟著任務疊疊看。', init: d => { d.u = '111'; d.d = '111'; d.n = 0; }, M: [['上面放「水」，下面放「雷」', g => g.full === '水雷屯'], ['讓「地」在上面，「天」跑到下面', g => g.full === '地天泰'], ['上面和下面放一樣的「火」', g => g.full === '離為火'], ['疊出「山地剝」', g => g.full === '山地剝']],
    bot: d => { const T = [['010', '100'], ['000', '111'], ['101', '101'], ['001', '000']][d.n]; return d.u !== T[0] ? 'u:' + T[0] : 'd:' + T[1]; },
    h: d => { const g = yjBy(d.d + d.u), M = YJSTEP.L6[1].M; return `${M[d.n] ? `<p class="ftip">🎯 任務 ${d.n + 1}／${M.length}：${M[d.n][0]}</p>` : ''}${yjSix(g)}${yjNm(g)}<p class="fsub">${g.e} ${g.t}</p>${yjMsg()}<h4>放上面</h4>${yjRow('u', d.u)}<h4>放下面</h4>${yjRow('d', d.d)}`; },
    c: (d, a, v) => { const M = YJSTEP.L6[1].M; if (a !== 'u' && a !== 'd') return; S.tap(); d[a] = v; yj.msg = ''; const g = yjBy(d.d + d.u); if (M[d.n] && M[d.n][1](g)) { d.n++; yjGood(`✅ 你疊出「${g.full}」了！`); if (d.n === M.length) yjOk(); } },
    take: '名字的念法是：先說上面，再說下面，最後說卦名。例如「水雷屯」，水在上，雷在下，卦名叫屯。', more: ['上下一樣的時候怎麼念？', '<p>兩個一樣的疊在一起，就用「為」：<b>乾為天、坤為地、坎為水、離為火、震為雷、艮為山、巽為風、兌為澤</b>。這八個也叫「八純卦」。</p><p>上面那三條線叫「上卦」或「外卦」，下面那三條叫「下卦」或「內卦」。</p>'] },
  yjPick('看圖猜名字', '看看上面是什麼、下面是什麼，它叫什麼卦？', () => fShuf(YJG.filter(g => g.u !== g.d)).slice(0, 5).map(g => { const w = yjBy(g.u + g.d), o = fShuf(YJG.filter(z => z !== g && z !== w && z.u !== z.d)); return { q: '這是哪一個卦？', top: yjSix(g), c: 'c3', o: [g.full, w.full, o[0].full], a: 0, y: `上面是${YJT[g.u].w}，下面是${YJT[g.d].w}，所以是「${g.full}」（${g.z}）。`, n: '先說上面，再說下面。' }; }), { take: '會看上下，六十四卦的名字就念得出一半了！' }),
  { t: '六十四卦大地圖', o: '往下找「下面」，往右找「上面」，交叉的那一格就是答案。', init: d => { d.r = fShuf(YJG).slice(0, 4).map(g => g.i); d.n = 0; }, bot: d => (d.dn ? 'n' : 'g:' + d.r[d.n]),
    h: d => { const g = YJG[d.r[d.n] - 1]; return `<small>第 ${d.n + 1} 個，共 4 個</small><h3>上面是「${YJT[g.u].w}」，下面是「${YJT[g.d].w}」</h3>${d.dn ? `<p class="yjmsg">✅ ${g.full}（${g.z}）：${g.e} ${g.t}</p>${d.n < 3 ? '<button class="fbtn" data-yj="n">下一個 ➡️</button>' : ''}` : yjMsg()}<div class="yj64w"><table class="yj64"><tr><th>下＼上</th>${YJO.map(u => `<th class="${d.no && u === g.u ? 'hl' : ''}">${YJT[u].e}<br>${YJT[u].w}</th>`).join('')}</tr>${YJO.map(l => `<tr><th class="${d.no && l === g.d ? 'hl' : ''}">${YJT[l].e}${YJT[l].w}</th>${YJO.map(u => { const z = yjBy(l + u); return `<td><button data-yj="g:${z.i}" class="${d.dn && z === g ? 'ok' : ''}">${z.n}</button></td>`; }).join('')}</tr>`).join('')}</table></div>`; },
    c: (d, a, v) => { if (a === 'g' && !d.dn) { if (+v === d.r[d.n]) { d.dn = 1; d.no = 0; yj.msg = ''; S.ok(); if (d.n === 3) yjOk(); } else { d.no = 1; yjNo(`那是「${YJG[v - 1].full}」。看看黃色的字，沿著直的和橫的找。`); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = d.no = 0; yj.msg = ''; } },
    take: '上面 8 種，下面 8 種，8 × 8 = 64，全部都在這張表裡！' }
];

/* ---------- 六條線的名字和位置（L11，基礎的最後一課） ---------- */
const YJTR = ['🌰', '🌱', '🌿', '🌳', '🍎', '🍂'], yjPosN = i => ['初', '二', '三', '四', '五', '上'][i];
YJSTEP.L11 = [
  yjWarm([{ q: '「水雷屯」的上面是什麼？', c: 'c2', o: ['水', '雷'], a: 0, y: '先說上面，再說下面。上面是水，下面是雷。', n: '名字的第一個字，就是上面那個。' }, { q: '六條線，要從哪一條開始數？', c: 'c2', o: ['最下面', '最上面'], a: 0, y: '線是從下面往上疊的，所以也從下面開始數。', n: '疊積木的時候，先放哪一塊？' }]),
  { t: '六個位置', o: '六條線就像一棵小樹慢慢長大。從最下面開始，每一條都點點看！', up: 1, init: d => { d.s = []; d.k = null; }, bot: d => 'l:' + [0, 1, 2, 3, 4, 5].find(i => !d.s.includes(i)),
    h: d => `${d.k == null ? '' : `<div class="fpts"><h4>${YJTR[d.k]} ${d.k === 0 ? '最下面第一條，叫「初」' : d.k === 5 ? '最上面第六條，叫「上」' : `第${'一二三四五'[d.k]}條，叫「${yjPosN(d.k)}」`}</h4><p>${YJPS[d.k]}</p></div>`}<div class="yjt six yjtr">${[0, 1, 2, 3, 4, 5].map(i => `<button class="${d.k === i ? 'sel' : ''}" data-yj="l:${i}" aria-label="第 ${i + 1} 條"><span>${YJTR[i]}</span><i></i><small>${d.s.includes(i) ? yjPosN(i) : '？'}</small></button>`).reverse().join('')}</div><p class="fsub">看過 ${d.s.length} 條，共 6 條</p>`,
    c: (d, a, v) => { if (a !== 'l') return; S.tap(); d.k = +v; if (!d.s.includes(+v)) d.s.push(+v); if (d.s.length === 6 && !yj.ok) yjOk(); },
    take: '從下往上是：初、二、三、四、五、上。越下面越像剛開始，越上面越像快結束。' },
  { t: '每條線的名字', o: '陽叫「九」，陰叫「六」。從下往上是：初、二、三、四、五、上。找出題目說的那條線！', init: d => { d.r = Array.from({ length: 6 }, (_, n) => { const g = YJG[rnd(0, 63)]; return [g.i, n]; }); d.r = d.r.map(([g], i) => [g, fShuf([0, 1, 2, 3, 4, 5])[0]]); d.r[0][1] = 0; d.r[1][1] = 5; d.n = 0; }, bot: d => (d.dn ? 'n' : 'l:' + d.r[d.n][1]),
    h: d => { const [gi, i] = d.r[d.n], g = YJG[gi - 1]; return `<small>第 ${d.n + 1} 題，共 6 題</small><h3>${g.full}，「${yjYao(g.b, i)}」是哪一條？</h3>${yjTapN(g.b, d.dn ? j => (j === i ? 'ok' : '') : () => '', d.dn)}${d.dn ? `<p class="yjmsg">✅ ${yjYao(g.b, i)}：${g.b[i] === '1' ? '九是陽' : '六是陰'}，在${i === 0 ? '最下面（初）' : i === 5 ? '最上面（上）' : '第' + '一二三四五'[i] + '條'}。</p>${d.n < 5 ? '<button class="fbtn" data-yj="n">下一題 ➡️</button>' : ''}` : yjMsg()}`; },
    c: (d, a, v) => { const [gi, i] = d.r[d.n], g = YJG[gi - 1]; if (a === 'l' && !d.dn) { if (+v === i) { d.dn = 1; yj.msg = ''; S.ok(); if (d.n === 5) yjOk(); } else yjNo(`那條叫「${yjYao(g.b, +v)}」。記得從最下面開始數。`); } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; yj.msg = ''; } },
    take: '看到「九三」，就知道是第三條，而且是陽。看到「初六」，就是最下面那條，是陰。', more: ['為什麼是九和六？', '<p>古人占卦的時候，會算出 6、7、8、9 四種數字。9 是會變的陽，6 是會變的陰，所以就用「九」和「六」叫它們。「三個銅板的祕密」那一課，會讓你自己丟丟看！</p><p>第一條叫「初九、初六」，中間叫「九二、六三」這樣，最上面叫「上九、上六」。</p>'] },
  yjPick('讀第一張卡', '學過的都用上，你會讀一張卡了！', () => { const g = YJG[18], top = yjSix(g); return [
    { q: '上面三條和下面三條，各是什麼？', top, o: ['上面是地，下面是澤', '上面是澤，下面是地'], a: 0, y: '所以它叫「地澤臨」。臨就是走近看看。', n: '三條都斷開的是坤，代表地。' },
    { q: '「初九」是哪一條？', top, o: ['最下面，連起來的那條', '最上面，斷開的那條'], a: 0, y: '初是最下面，九是陽，所以是連起來的。', n: '「初」是剛開始的意思，「九」是陽。' },
    { q: '第五條的位置，像什麼？', top, o: ['帶頭的人', '剛種下去的種子'], a: 0, y: '第五條是最好的位置，像帶頭的人，可以照顧大家。', n: '想想剛剛的小樹：第五條長出蘋果了。' }]; }, { take: '基礎都學會了！六十四張卡片打開了，去認識每一個卦吧！' })
];

/* ---------- L7：六條線的故事 ---------- */
const yjYao = (b, i) => { const n = b[i] === '1' ? '九' : '六'; return i === 0 ? '初' + n : i === 5 ? '上' + n : n + '二三四五'[i - 1]; };
const YJDRG = [
  ['潛龍勿用', '初九：潛龍勿用。', '小龍還很小，躲在深深的水底。外面有人喊：「快出來比賽飛！」', ['先在水底好好練功', '馬上衝出去比賽'], '時候還沒到，不急著表現，先把本事練好。'],
  ['見龍在田', '九二：見龍在田，利見大人。', '小龍長大一點，走到田裡，大家第一次看見牠。接下來呢？', ['去找厲害的老師學', '怕怕的，躲回水裡'], '大家看見你的本事了，這時最適合去請教好老師。（這裡的「見」念 ㄒㄧㄢˋ，是「出現」。）'],
  ['終日乾乾', '九三：君子終日乾乾，夕惕若，厲，無咎。', '龍整個白天都很努力。到了晚上，牠會……', ['想想今天哪裡可以更好', '覺得自己最棒，不練了'], '白天努力，晚上也提醒自己。這樣就算遇到危險，也不會出錯。（「無咎」就是不會出錯。）'],
  ['或躍在淵', '九四：或躍在淵，無咎。', '龍站在深水邊，想跳上天空，可是有點怕。', ['先跳跳看，不行就回水裡再練', '算了，永遠都不要試'], '試著往上跳，不行再回來準備。敢試，又不勉強，就不會錯。'],
  ['飛龍在天', '九五：飛龍在天，利見大人。', '哇！龍飛上天空了，大家都抬頭看牠。牠有這麼大的本事，要做什麼？', ['下一場雨，幫田裡的大家', '只管自己玩，不理別人'], '最厲害的時候，用本事幫助大家。'],
  ['亢龍有悔', '上九：亢龍有悔。', '龍想飛得更高、更高、再更高……空氣越來越少了！', ['夠高了，慢慢飛下來', '不管，還要再高'], '「亢」念 ㄎㄤˋ，是太高的意思。飛得太高會後悔，要知道什麼時候該停。']
];
const yjDrg = (n, ok) => { const P = [[96, 206], [62, 160], [140, 146], [84, 112], [130, 62], [84, 36]], [x, y] = P[Math.min(n, 5)]; return `<svg viewBox="0 0 220 240" class="yjdrg" role="img" aria-label="龍的故事"><rect width="220" height="240" fill="#a9dcff"/><rect width="220" height="46" fill="#5a78c8"/><g fill="#fff"><circle cx="30" cy="16" r="2"/><circle cx="176" cy="12" r="2"/><circle cx="198" cy="32" r="2"/><circle cx="58" cy="30" r="2"/></g><g fill="#fff" opacity=".95"><ellipse cx="42" cy="82" rx="30" ry="11"/><ellipse cx="60" cy="74" rx="20" ry="11"/><ellipse cx="190" cy="100" rx="26" ry="9"/><ellipse cx="178" cy="93" rx="16" ry="9"/></g><circle cx="196" cy="62" r="13" fill="#ffd93b" stroke="#ffb300" stroke-width="3"/><path d="M0 146Q60 128 120 144T220 140V240H0z" fill="#8bc34a"/><g stroke="#4f8a2c" stroke-width="3"><path d="M12 164v-10M24 168v-10M190 162v-10M204 166v-10M176 168v-10"/></g><path d="M0 188Q56 176 110 186T220 184V240H0z" fill="#2f86d8"/><path d="M0 188q14-9 27 0t27 0t27 0t27 0t27 0t27 0t27 0t31 0" fill="none" stroke="#cfeaff" stroke-width="4"/>${P.slice(0, n).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="#ffd93b" stroke="#c77a24" stroke-width="1.500"/>`).join('')}<text x="${x}" y="${y + 18 + Math.min(n, 5) * 1.5}" font-size="${46 + Math.min(n, 5) * 5}" text-anchor="middle" class="yjdrag">🐲</text></svg>`; };
YJSTEP.L7 = [
  yjWarm([{ q: '「水在上面，雷在下面」叫什麼？', c: 'c2', o: ['水雷屯', '雷水解'], a: 0, y: '先說上面，再說下面。屯念 ㄓㄨㄣ。', n: '先說上面的「水」。' }, { q: '兩個「天」疊在一起，叫什麼？', c: 'c2', o: ['乾為天', '天天天'], a: 0, y: '六條線全部是陽，就是乾卦。', n: '八純卦的念法要用「為」。' }]),
  { t: '乾卦的小龍', o: '每個卦的六條線，都像一個故事。乾卦六條都是陽，古人把它寫成一條龍長大的故事。幫小龍做決定吧！', init: d => { d.n = 0; d.s = fShuf([0, 1]); }, bot: d => (d.dn ? 'n' : 'c:0'),
    h: d => { const D = YJDRG[d.n]; return `<div class="yjsix">${yjDrg(d.n)}<div>${yjL('?'.repeat(6).replace(/\?/g, 'x').split('').map((_, i) => (i <= d.n - (d.dn ? 0 : 1) ? '1' : 'x')).join(''))}<b>${yjYao('111111', d.n)}</b></div></div><h3>${D[0]}</h3><p>${D[2]}</p>${d.dn ? `<div class="fpts" style="text-align:left"><p>📜 <b>${D[1]}</b></p><p>${D[4]}</p></div>${d.n < 5 ? '<button class="fbtn" data-yj="n">小龍長大了 ➡️</button>' : ''}` : `${yjMsg()}<div class="yjopt">${d.s.map(i => `<button data-yj="c:${i}">${D[3][i]}</button>`).join('')}</div>`}`; },
    c: (d, a, v) => { if (a === 'c' && !d.dn) { if (v === '0') { d.dn = 1; yj.msg = ''; S.ok(); if (d.n === 5) yjOk(); } else yjNo('嗯……小龍這樣做會怎麼樣？再想一想！'); } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.s = fShuf([0, 1]); yj.msg = ''; } },
    take: '同一條龍，在不同的時候，該做的事都不一樣。易經的每一條線，都在說「現在這個時候，怎麼做比較好」。', more: ['第七句：用九', '<p>乾卦六條都是陽，所以多了一句特別的話：「用九：見群龍無首，吉。」一群很厲害的龍在一起，誰都不搶著當老大，這樣最好。</p>'] },
  yjOrder('排出龍的故事', '小龍怎麼長大的？從最下面的初九開始，照順序點。', [['🌊', '潛龍勿用', '在水底練功'], ['🌾', '見龍在田', '走到田裡'], ['📖', '終日乾乾', '整天努力'], ['💦', '或躍在淵', '跳跳看'], ['☁️', '飛龍在天', '飛上天空'], ['🔝', '亢龍有悔', '飛太高了']], { take: '潛、見、乾乾、躍、飛、亢，你把一整個卦讀完了！' })
];
const yjTapN = (b, f, show) => `<div class="yjt six">${b.split('').map((x, i) => `<button class="${x === '1' ? 'y' : 'n'} ${f(i)}" data-yj="l:${i}" aria-label="第 ${i + 1} 條"><i></i><small>${show ? yjYao(b, i) : ''}</small></button>`).reverse().join('')}</div>`;

/* ---------- L8：成語 ---------- */
const yjCyQ = L => () => fShuf(L).map(i => { const C = YJCY[i], o = fShuf(YJCY.filter(z => z !== C)).slice(0, 2), g = YJG[C[4] - 1]; return { q: C[6], top: `<div class="yjbig">${C[5]}</div>`, o: [C[0], o[0][0], o[1][0]], a: 0, y: `<b>${C[0]}</b>（${C[1]}）：${C[2]}。<br>📜 ${C[3]}<br><small>${g.e} 第 ${g.i} 卦：${g.full}</small>`, n: '想想看，哪一個最像這個故事？' }; });
YJSTEP.L8 = [
  yjWarm([{ q: '「飛龍在天」是乾卦的第幾條？', c: 'c3', o: ['九五', '初九', '上九'], a: 0, y: '九五：飛龍在天，利見大人。', n: '不是最下面，也不是最上面。' }, { q: '「六二」是什麼線？', c: 'c2', o: ['第二條，是陰', '第六條，是陽'], a: 0, y: '六是陰，二是第二條。', n: '六代表陰，九代表陽。' }]),
  yjPick('成語小偵探（一）', '這些成語，都是從易經來的！看故事，猜成語。', yjCyQ([0, 1, 2, 3, 4]), { take: '自強不息、厚德載物、不速之客、虎視眈眈、突如其來，你早就會說易經了！' }),
  yjPick('成語小偵探（二）', '再來五個，有的比較難喔！', yjCyQ([5, 6, 7, 8, 9]), { take: '無妄之災、群龍無首、謙謙君子、匪夷所思、否極泰來，全部都從易經來。', more: ['現在的意思，跟古書一樣嗎？', '<p>有些變了。「群龍無首」在乾卦裡是好事：大家都很厲害，誰也不搶著帶頭。現在說「群龍無首」，是指沒有人帶頭，亂成一團。</p><p>「觀光」也是從易經來的！觀卦說「觀國之光」，本來是去別的國家看看好的地方，現在變成旅行。</p><p>「否極泰來」不是古書裡的一整句，是後來的人把「否」和「泰」兩個卦連起來說的。</p>'] }),
  yjMem('成語翻牌', '把成語和圖配成一對。', () => fShuf(YJCY).slice(0, 6).map(C => [`<span style="font-size:18px">${C[0].slice(0, 2)}<br>${C[0].slice(2)}</span>`, `<span class="emo">${C[5]}</span>`, `${C[0]}：${C[2]}`]), { take: '下次用到這些成語，可以跟別人說：這是易經裡來的喔！' })
];

/* ---------- L9：卦會變身 ---------- */
const YJMON = [['十一月', '冬至在這個月，白天最短。從這裡開始，白天慢慢變長', '🥣'], ['十二月', '還很冷，可是陽多了一條', '🧤'], ['正月', '過年了！三條陽在下面，就是春聯上的「三陽開泰」', '🧧'], ['二月', '春天打雷，花開了', '🌸'], ['三月', '陰只剩最上面一條', '🌤️'], ['四月', '全部都是陽，天氣熱起來了', '🌞'], ['五月', '夏至在這個月，白天最長。從這裡開始，白天慢慢變短', '🍉'], ['六月', '還很熱，可是陰多了一條', '🍧'], ['七月', '秋天來了，天地慢慢變涼', '🍃'], ['八月', '中秋節看月亮，風吹過大地', '🥮'], ['九月', '陽只剩最上面一條，葉子掉了', '🍂'], ['十月', '全部都是陰，大地準備休息', '🧣']];
YJSTEP.L9 = [
  yjWarm([{ q: '不用別人催，自己一直努力，叫什麼？', c: 'c2', o: ['自強不息', '不速之客'], a: 0, y: '天行健，君子以自強不息。', n: '「自」己變「強」。' }, { q: '「易」是什麼意思？', c: 'c2', o: ['變化', '容易忘記'], a: 0, y: '易就是變化，今天就來看卦怎麼變！', n: '第 1 課說過：太陽一走，陰陽就……' }]),
  { t: '倒過來看', o: '把卦倒過來會變成誰？六個都轉轉看，找出「怎麼轉都一樣」的卦。', up: 1, init: d => { d.L = [3, 27, 11, 29, 15, 61]; d.s = []; d.k = null; }, bot: d => 'r:' + d.L.find(i => !d.s.includes(i)),
    h: d => { const g = d.k && YJG[d.k - 1], t = g && yjBy(yjTrn(g.b)); return `${g ? `<div class="yjtrn"><div>${yjL(g.b, 'm')}<b>${g.n}</b></div><span>🔄</span><div class="${t === g ? 'same' : ''}">${yjL(t.b, 'm spin')}<b>${t.n}</b></div></div><p class="yjmsg">${t === g ? `⭐ 「${g.n}」倒過來還是「${g.n}」！` : `「${g.n}」倒過來，變成「${t.n}」（${t.z}）。`}</p>` : ''}<div class="yjopt c3">${d.L.map(i => { const z = YJG[i - 1], sm = yjTrn(z.b) === z.b, dn = d.s.includes(i); return `<button data-yj="r:${i}" class="${dn && sm ? 'ok' : ''}">${yjL(z.b, 's')}${z.n}${dn ? (sm ? ' ⭐' : ' 🔄') : ''}</button>`; }).join('')}</div>`; },
    c: (d, a, v) => { if (a !== 'r') return; S.tap(); d.k = +v; if (!d.s.includes(+v)) d.s.push(+v); if (d.s.length === d.L.length && !yj.ok) yjOk(); },
    take: '易經把倒過來的兩個卦排在一起，像屯和蒙。只有 8 個卦怎麼倒都一樣：乾、坤、頤、大過、坎、離、中孚、小過。', more: ['換個方向，看到的就不一樣', '<p>倒過來的卦叫「綜卦」，就像坐在桌子對面的人，看到的字是倒的。跟人想法不同時，換到他那邊看看，常常就懂了。</p><p>把陰陽全部換掉的叫「錯卦」，像乾和坤、坎和離。</p>'] },
  { t: '只能換一條線', o: '按一條線，把上面的卦變成目標。只能換一條喔！', init: d => { d.r = [[24, 19], [15, 2], [63, 37], [4, 7]]; d.n = 0; }, bot: d => (d.dn ? 'n' : 'l:' + [...YJG[d.r[d.n][0] - 1].b].findIndex((x, i) => x !== YJG[d.r[d.n][1] - 1].b[i])),
    h: d => { const [A, B] = d.r[d.n].map(i => YJG[i - 1]); return `<small>第 ${d.n + 1} 題，共 4 題</small><h3>把「${A.n}」變成「${B.n}」</h3><div class="yjchg"><div>${yjTapN(d.dn ? B.b : d.w != null ? yjFlip(A.b, d.w) : A.b, i => (d.dn && A.b[i] !== B.b[i] ? 'ok' : d.w === i ? 'hot' : ''), 0)}</div><div class="goal"><small>目標</small>${yjL(B.b, 'm')}<b>${B.n}</b></div></div>${d.dn ? `<p class="yjmsg">✅ ${yjYao(A.b, [...A.b].findIndex((x, i) => x !== B.b[i]))}一變，${A.e}${A.full}就變成${B.e}${B.full}！</p>${d.n < 3 ? '<button class="fbtn" data-yj="n">下一題 ➡️</button>' : ''}` : yjMsg()}`; },
    c: (d, a, v) => { const [A, B] = d.r[d.n].map(i => YJG[i - 1]); if (a === 'l' && !d.dn) { if (yjFlip(A.b, +v) === B.b) { d.dn = 1; d.w = null; yj.msg = ''; S.ok(); if (d.n === 3) yjOk(); } else { d.w = +v; yjNo(`這樣會變成「${yjBy(yjFlip(A.b, +v)).n}」。比一比，哪一條跟目標不一樣？`); } } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.w = null; yj.msg = ''; } },
    take: '只換一條線，就變成另一個卦。一個小小的改變，也會讓事情變得不一樣！', more: ['會變的線', '<p>會變的那條線叫「變爻」，變完的新卦叫「之卦」或「變卦」，「之」是「走到」的意思。擲銅板占卦時，就是看哪一條會變。</p>'] },
  { t: '一年 12 個月', o: '坤卦是農曆十月，全部都是陰。每過一個月，就從下面換一條線。陪它走完一年！', init: d => { d.b = '000000'; d.n = 0; }, bot: d => 'l:' + d.n % 6,
    h: d => { const g = yjBy(d.b), M = YJMON[(d.n + 11) % 12]; return `<div class="yjyr">${Array.from({ length: 12 }, (_, i) => `<i class="${i < d.n ? 'on' : ''}">${YJMON[i][0].replace('月', '')}</i>`).join('')}</div><div class="yjchg"><div>${yjTapN(d.b, () => '', 0)}</div><div class="goal"><div class="yjbig" style="font-size:46px">${M[2]}</div><b>農曆${M[0]}</b><div class="yjzs" style="font-size:34px">${yjZ(g.n, g.z)}</div></div></div><p>${M[1]}。</p>${yjMsg()}${yj.ok ? '' : `<p class="fsub">下個月是農曆${YJMON[d.n][0]}，要換哪一條？</p>`}`; },
    c: (d, a, v) => { if (a !== 'l' || d.n > 11) return; if (+v === d.n % 6) { d.b = yjFlip(d.b, +v); d.n++; yj.msg = ''; S.ok(); if (d.n === 12) yjOk(); } else yjNo(d.n < 6 ? '從最下面開始，往上找第一條還是陰的線。' : '從最下面開始，往上找第一條還是陽的線。'); },
    take: '陽從下面一條一條長出來，再一條一條變回陰。冬天過了是春天，夏天過了是秋天，一年就轉了一圈。', more: ['這 12 個卦有名字嗎？', `<p>叫「十二消息卦」。「消」是變少，「息」是長出來。</p><table class="yjtab">${YJMON.map((M, i) => { const b = i < 6 ? '1'.repeat(i + 1) + '0'.repeat(5 - i) : '0'.repeat(i - 5) + '1'.repeat(11 - i), g = yjBy(b); return `<tr><td>${M[2]} ${M[0]}</td><td>${yjL(b, 'x')}</td><td><b>${g.n}</b> <small>${g.z}</small></td></tr>`; }).join('')}</table><p>過年的春聯和賀卡常寫「三陽開泰」，就是因為正月是泰卦，下面有三條陽。</p>`] }
];

/* ---------- L10：三個銅板的祕密 ---------- */
const YJCN = { 6: ['老陰', '三個都是數字，陰到了底，會變成陽', 1], 7: ['少陽', '一個人頭、兩個數字，是陽，不會變', 3], 8: ['少陰', '兩個人頭、一個數字，是陰，不會變', 3], 9: ['老陽', '三個都是人頭，陽到了頂，會變成陰', 1] };
const yjCo = c => `<span class="yjco ${c ? 'h' : 't'}">${c ? '人' : '數'}</span>`;
YJSTEP.L10 = [
  yjWarm([{ q: '把哪一條換掉，「復」才會變成「臨」？', top: `<div style="margin:6px 0">${yjL('100000', 'm')}</div>`, c: 'c2', o: ['第二條', '最上面那條'], a: 0, y: '臨是最下面兩條都是陽。', n: '臨卦的陽，有下面兩條。' }, { q: '「上九」在哪裡？', c: 'c2', o: ['最上面，是陽', '最下面，是陰'], a: 0, y: '上是最上面，九是陽。', n: '「上」就是最上面。' }]),
  { t: '翻銅板', o: '古人丟三個銅板，決定一條線是陽還是陰。人頭算 3，數字算 2，三個加起來。點銅板可以翻面，找出全部 8 種排法！', init: d => { d.c = [1, 0, 0]; d.s = ['100']; }, bot: d => { for (let v = 0; v < 8; v++) { const t = [v & 1, v >> 1 & 1, v >> 2 & 1]; if (!d.s.includes(t.join(''))) return 'co:' + t.findIndex((x, i) => x !== d.c[i]); } },
    h: d => { const n = d.c.reduce((a, x) => a + 2 + x, 0); return `<div class="yjcos">${d.c.map((x, i) => `<button data-yj="co:${i}" class="yjco big ${x ? 'h' : 't'}" aria-label="第 ${i + 1} 個銅板：${x ? '人頭' : '數字'}">${x ? '人頭' : '數字'}<b>${x ? 3 : 2}</b></button>`).join('')}</div><h3>${d.c.map(x => x + 2).join(' + ')} = ${n}：${YJCN[n][0]}</h3><div class="yjbin">${[6, 7, 8, 9].map(k => `<div class="${k === n ? 'on' : ''}"><b>${k}</b><small>${YJCN[k][0]}</small>${yjL(k % 2 + '', 's')}${d.s.filter(s => [...s].reduce((a, x) => a + 2 + +x, 0) === k).map(s => `<p>${[...s].map(x => yjCo(+x)).join('')}</p>`).join('')}</div>`).join('')}</div><p class="fsub">找到 ${d.s.length} 種，共 8 種</p>`; },
    c: (d, a, v) => { if (a !== 'co') return; S.tap(); d.c[v] = 1 - d.c[v]; const k = d.c.join(''); if (!d.s.includes(k)) { d.s.push(k); if (d.s.length === 8) yjOk(); } },
    take: '8 種裡面，6 只有 1 種，7 有 3 種，8 有 3 種，9 只有 1 種。所以 7 和 8 最容易出現！', more: ['6、7、8、9 是什麼意思？', `<table class="yjtab">${[6, 7, 8, 9].map(k => `<tr><td><b>${k}</b></td><td>${yjL(k % 2 + '', 's')}</td><td><b>${YJCN[k][0]}</b><br>${YJCN[k][1]}</td></tr>`).join('')}</table><p>單數是陽，雙數是陰。有的人把人頭算 2、數字算 3，兩種都有人用，丟以前先說好就可以。</p>`] },
  { t: '丟丟看準不準', o: '先猜：丟很多次，哪個數字最少？猜完一口氣丟 100 次！', init: d => { d.g = null; d.c = { 6: 0, 7: 0, 8: 0, 9: 0 }; d.n = 0; }, bot: d => (d.g == null ? 'gu:69' : 'toss'),
    h: d => d.g == null ? `<h3>哪些數字會最少出現？</h3><div class="yjopt">${[['69', '6 和 9'], ['78', '7 和 8'], ['same', '四個都一樣多']].map(([k, t]) => `<button data-yj="gu:${k}">${t}</button>`).join('')}</div>` : `<p>你猜：<b>${{ 69: '6 和 9 最少', 78: '7 和 8 最少', same: '都一樣多' }[d.g]}</b></p><div class="fbars">${[6, 7, 8, 9].map(k => `<div><span>${k} ${YJCN[k][0]}</span><i><u style="width:${d.n ? d.c[k] / d.n * 200 : 0}%"></u></i><b>${d.c[k]} 次</b></div>`).join('')}</div><button class="fbtn" data-yj="toss">⚡ 丟 100 次</button><p class="fsub">總共丟了 ${d.n} 次</p>`,
    c: (d, a, v) => { if (a === 'gu') { S.tap(); d.g = v; } if (a === 'toss') { S.ok(); for (let i = 0; i < 100; i++) d.c[6 + rnd(0, 1) + rnd(0, 1) + rnd(0, 1)]++; d.n += 100; if (d.n >= 300 && !yj.ok) yjOk(); } },
    take: '丟越多次就越清楚：每 8 次裡，大約有 1 次 6、3 次 7、3 次 8、1 次 9。會變的線比較少見！', more: ['這叫什麼？', '<p>這叫「機率」。每次丟之前，沒有人知道會出現什麼；但是丟很多很多次，多少會慢慢固定。學校的數學課也會學到。</p>'] },
  { t: '看懂一個卦', o: '有人丟了六次，疊出「蒙」。紅色是會變的線，請你把它們換過來！', init: d => { d.b = '010001'; d.g = [1, 3]; }, bot: d => 'l:' + d.g.find(i => d.b[i] === '010001'[i]),
    h: d => { const A = YJG[3], g = yjBy(d.b), N = [8, 9, 8, 6, 8, 7]; return `<div class="yjchg"><div><small>原來：${A.e}${A.full}</small><div class="yjt six">${[...A.b].map((x, i) => `<div class="yjln ${x === '1' ? 'y' : 'n'} ${d.g.includes(i) ? 'red' : ''}"><i></i><small>${N[i]}</small></div>`).reverse().join('')}</div></div><div><small>換換看</small>${yjTapN(d.b, i => (d.g.includes(i) && d.b[i] !== A.b[i] ? 'ok' : ''), 0)}</div></div>${yj.ok ? `<h3>${A.e} 蒙 ➡️ ${g.e} ${g.n}</h3><p>${A.t}，變成${g.t}：學著學著，就進步了！</p>` : yjMsg()}`; },
    c: (d, a, v) => { if (a !== 'l' || yj.ok) return; if (!d.g.includes(+v)) return yjNo('這條沒有變。看看左邊，哪兩條是紅色的？'); if (d.b[v] !== '010001'[v]) return; d.b = yjFlip(d.b, +v); yj.msg = ''; S.ok(); if (d.g.every(i => d.b[i] !== '010001'[i])) yjOk(); },
    take: '先看原來的卦：現在是什麼情況。再看變完的卦：可以往哪裡走。' },
  yjPick('聰明用易經', '最後，想一想怎麼用易經。', [
    { q: '哪一個問題比較好？', o: ['我可以怎麼做，才會更好？', '我明天會不會考 100 分？'], a: 0, y: '易經是幫你想「可以怎麼做」。考幾分，要看你有沒有準備！', n: '銅板知道考卷的答案嗎？' },
    { q: '丟到看起來比較難的卦，怎麼辦？', o: ['當成小提醒，想想可以怎麼做', '完蛋了，什麼都不要做'], a: 0, y: '每一個卦都會變，難的卦也在教你方法。', n: '記得「易」是什麼意思嗎？' },
    { q: '很重要的事，要怎麼決定？', o: ['自己想清楚，再跟大人商量', '丟銅板決定就好'], a: 0, y: '對！銅板可以陪你想，做決定的是你和愛你的家人。', n: '銅板只是銅板，最懂你的人是誰？' }],
    { take: '你學會三個銅板的祕密了！易經教我們：世界一直在變，每個時候都有好的做法。' })
];

/* ---------- 六十四卦卡片：每 8 個一組，學會就點亮 ---------- */
const YJGR = ['開始和等待', '通和不通', '看清楚、整理好', '回來、養好自己', '站穩、照顧家', '放開、下決定', '換新、停一停', '圓滿、再出發'], yjGrp = n => YJG.slice(n * 8, n * 8 + 8);
YJGR.forEach((nm, n) => {
  const G = yjGrp(n), k = 'G' + (n + 1); YJL.push([k, G[0].e, `第 ${n * 8 + 1}～${n * 8 + 8} 卦`, `認識${G.map(g => g.n).join('、')}`, nm]);
  YJSTEP[k] = [
    yjSee('認識 8 張卡', '一張一張點開，看看圖，也看看故事。', () => G.map(g => ({ k: String(g.i), f: `<span style="font-size:30px;line-height:1.15">${g.e}</span><span>${g.n}</span>`, s: g.z, b: `${yjSix(g)}${yjNm(g)}<p class="ftag">${g.t}</p><p>${g.m}</p><p style="margin-top:6px">🎬 ${g.ex}</p>` })), { take: '8 張都看過了！接下來玩遊戲，把它們點亮。' }),
    { t: '疊回去', o: '看名字，把上面和下面放對。', init: d => { d.r = fShuf(G).slice(0, 4).map(g => g.i); d.n = 0; d.u = d.d = null; }, bot: d => { const g = YJG[d.r[d.n] - 1]; return d.dn ? 'n' : d.u !== g.u ? 'u:' + g.u : 'd:' + g.d; },
      h: d => { const g = YJG[d.r[d.n] - 1]; return `<small>第 ${d.n + 1} 個，共 4 個</small>${yjNm(g)}<p class="fsub">${g.e} ${g.t}</p><div class="yjsix"><div class="yjslot">${d.u ? yjArt(d.u) : '<div>上面？</div>'}${d.d ? yjArt(d.d) : '<div>下面？</div>'}</div><div>${yjL((d.d || 'xxx') + (d.u || 'xxx'))}</div></div>${d.dn ? `<p class="yjmsg">✅ ${g.full}，疊好了！</p>${d.n < 3 ? '<button class="fbtn" data-yj="n">下一個 ➡️</button>' : ''}` : `${yjMsg()}<h4>放上面</h4>${yjRow('u', d.u)}<h4>放下面</h4>${yjRow('d', d.d)}`}`; },
      c: (d, a, v) => { const g = YJG[d.r[d.n] - 1]; if ((a === 'u' || a === 'd') && !d.dn) { if (v === g[a]) { d[a] = v; yj.msg = ''; S.ok(); if (d.u && d.d) { d.dn = 1; if (d.n === 3) yjOk(); } } else yjNo(g.u === g.d ? '「為」的意思是上面和下面一樣。' : `名字的第一個字是上面，第二個字是下面。`); } if (a === 'n' && d.dn) { S.tap(); d.n++; d.dn = 0; d.u = d.d = null; yj.msg = ''; } } },
    yjPick('生活小故事', '這個故事最像哪一張卡？', () => fShuf(G).slice(0, 4).map(g => { const o = fShuf(G.filter(z => z !== g)).slice(0, 2); return { q: g.ex, top: '<div class="yjbig" style="font-size:44px">🎬</div>', c: 'c3', o: [g, ...o].map(z => `<span style="font-size:30px">${z.e}</span><br>${z.n}<br><small>${z.t}</small>`), a: 0, y: `「${g.n}」${g.t}：${g.m}`, n: '看看卡片上的小字，哪一個最像？' }; })),
    yjMem('翻牌配對', '把卦名和它的圖配成一對，這 8 張卡就點亮了！', () => G.map(g => [`${yjL(g.b, 'x')}<span>${g.n}</span>`, `<span class="emo">${g.e}</span><small>${g.t}</small>`, `${g.n}（${g.z}）：${g.t}`]), { take: `「${G.map(g => g.n).join('、')}」都點亮了！` })
  ];
});
{ const m = YJL.filter(x => YJST.m.includes(x[0])); YJL.splice(YJL.indexOf(m[0]), m.length); YJL.push(...m); } // 順序：基礎 → 乾卦 → 六十四卦 8 組 → 更多玩法
const yjLit = (i, s = yjGet()) => !!s.l['G' + Math.ceil(i / 8)];
let yjBk = 'yg';
FVIEW.yg = () => {
  const s = yjGet(), n = YJGR.filter((_, i) => s.l['G' + (i + 1)]).length * 8; let h = fTop('🃏 六十四卦卡片', 'yl') + `<div class="fcard"><h3>點亮了 ${n} 張，共 64 張</h3><div class="fprog"><u style="width:${n / 64 * 100}%"></u></div><p data-yv>「卦」就是六條線疊成的圖，易經有 64 個，每一個都在說一種情況。每張卡都可以先點開看。玩完一組，8 張就會亮起來。</p></div>` + yjWarn();
  h += YJGR.map((nm, i) => { const k = 'G' + (i + 1), st = s.l[k]; return `<div class="fcard yjgp ${st ? 'lit' : ''}"><div class="yjgh"><b>${nm}</b><button class="fbtn" data-yj="go:${k}">${st ? '⭐'.repeat(st) + ' 再玩' : '🎮 點亮這 8 張'}</button></div><div class="yjg8">${yjGrp(i).map(g => `<button data-yj="card:${g.i}"><span class="em">${g.e}</span>${yjL(g.b, 'x')}<span>${g.n}</span></button>`).join('')}</div></div>`; }).join('');
  return h + fFoot;
};
FVIEW.yc = a => {
  const g = YJG[Math.min(64, Math.max(1, +a || 1)) - 1], t = yjBy(yjTrn(g.b)), o = yjBy(yjOpp(g.b)), cy = YJCY.filter(c => c[4] === g.i), chg = z => `<div class="yjtr2"><div>${yjL(g.b, 'm')}<b>${g.e} ${g.n}</b></div><span>➡️</span>${z === g ? `<div>${yjL(z.b, 'm')}<b>${z.e} ${z.n}</b></div>` : `<button data-yj="card:${z.i}">${yjL(z.b, 'm')}<b>${z.e} ${z.n}</b><small>看這張卡 ›</small></button>`}</div>`;
  let h = `<div class="ftop"><button class="fbk" data-yj="back">⬅️ ${yjBk === 'yi' ? '回擲銅板' : yjBk === 'yl' ? '學堂' : '全部卡片'}</button><b>第 ${g.i} 卦</b></div>${yjWarn()}`;
  h += `<article class="fcard ftype"><div class="fbig" style="font-size:48px">${g.e}</div>${yjSix(g)}${yjNm(g)}<p class="fsub">「卦」就是六條線疊成的圖，每一個卦都在說一種情況。</p><p class="ftag">${g.t}</p><p>${g.m}</p><p class="ftip">🎯 ${FYI[g.i - 1].a}</p></article>`;
  const sec = (e, tt, s, b, op) => `<details class="fcard fdp"${op ? ' open' : ''}><summary><i>${e}</i><span><b>${tt}</b><small>${s}</small></span></summary><div class="fdb">${b}</div></details>`;
  h += sec('🎬', '生活小例子', '這一卦在生活裡長什麼樣子', `<p>${g.ex}</p><p class="ftip">💭 想一想：${g.q}</p>`, 1);
  h += sec('📜', '古書怎麼說', '兩千多年前的原文和白話', `<h4>看圖想道理（大象傳）</h4><p class="yjnote">古人看著上下兩張圖，想出做人的道理。「君子」是品格好的人。</p><p class="yjold">${g.x}</p><p>${g.xm}</p><h4>這一卦的話（卦辭）</h4><p class="yjnote">每一卦最前面的一句話。「亨」是順利，「貞」是走正路，「利」是適合，「無咎」是不會出錯。</p><p class="yjold">${g.g}</p><p>${g.gm}</p><p class="fsub">白話是我們自己寫的，挑小朋友看得懂的意思來說。</p>`);
  yjLb = g.b; yjLi = 0; yjLg = g.i;
  h += sec('🧱', '它是怎麼疊的', '點每一條線，看它在說什麼', `<p data-yv>「卦」就是六條線疊成的圖，像疊積木，從最下面開始往上疊。</p>${yjKey()}<p class="yjpr" data-yv>👆 點一條線，看看它在說什麼</p>${yjLad(g)}${g.i < 3 ? `<button class="yjuse" id="yjUse" data-yj="ln:6" aria-pressed="false">⭐ 還有一句：${g.i === 1 ? '用九' : '用六'}</button>` : ''}<div class="yjtell" id="yjTell" data-yv>${yjTell()}</div><h4 data-yv>兩張圖合起來看</h4><p data-yv>${g.c}</p><p class="fsub">每條線的白話是我們自己寫的，挑小朋友看得懂的意思來說。為什麼用「九」和「六」？「六條線的名字和位置」那一課有說明。</p>`);
  if (cy.length) h += sec('💬', '從這一卦來的成語', cy.map(c => c[0]).join('、'), cy.map(c => `<p><b>${c[0]}</b>（${c[1]}）</p><p>${c[2]}。<br>📜 ${c[3]}</p>`).join(''));
  h += sec('🔄', '它會變成誰', '把六條線動一動，就變成另一張卡', `<h4 data-yv>玩法一：上下顛倒</h4><p data-yv>把整疊線倒過來，最下面的變成最上面。${t === g ? `「${g.full}」倒過來還是自己！64 張卡裡，只有 8 張這樣。` : `「${g.full}」就變成「${t.full}」。`}</p>${chg(t)}<h4 data-yv>玩法二：每一條都換</h4><p data-yv>連起來的換成斷開的，斷開的換成連起來的。「${g.full}」就變成「${o.full}」。</p>${chg(o)}`);
  h += `<div class="frow"><button class="fbtn b2" data-yj="card:${g.i === 1 ? 64 : g.i - 1}">⬅️ 上一卦</button><button class="fbtn b2" data-yj="card:${g.i === 64 ? 1 : g.i + 1}">下一卦 ➡️</button></div>`;
  return h + fFoot;
};
const yjCard = v => { const [i, from] = v.split(':'); if (from) yjBk = from; else if (!fV.startsWith('yc')) yjBk = fV === 'yl' ? 'yl' : fV === 'yi' ? 'yi' : 'yg'; S.tap(); fGoTo('yc:' + i); };
const yjDay = () => { const d = new Date(), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); return YJG[(n * 27 + 11) % 64]; }; // 今日一卦：每天換一個，64 天不重複

/* ---------- 六條線：卡片裡「它是怎麼疊的」、學堂的「六條線是什麼」 ---------- */
const YJPS = ['剛開始，力氣還小，先別急著衝。', '站穩了，把自己的事做好。', '走到下面三條的最上面，快要換地方了，容易太急，要小心。', '剛走進上面三條，離帶頭的人很近，做事要多想一下。', '最好的位置，像帶頭的人，可以照顧大家。', '走到最高的地方了，該想想怎麼停下來。']; // 六個位置（照〈繫辭傳〉「二多譽、四多懼、三多凶、五多功」的意思，用白話寫）
let yjLb = '111111', yjLi = 0, yjLg = 0; // 現在這疊線、點到第幾條（6 是用九、用六）、第幾卦（0 是「六條線是什麼」那一頁）
const yjKey = () => `<div class="yjkey" data-yv><p>${yjL('1', 's')}<span>連起來的線是<b>陽</b>：亮、暖、動。</span></p><p>${yjL('0', 's')}<span>斷開的線是<b>陰</b>：暗、涼、靜。</span></p></div>`;
const yjTell = () => { const Y = yjLg && YJYAO[yjLg - 1][yjLi], own = Y ? `<p class="yjold s">📜 ${Y[0]}</p><p>${Y[1]}</p>` : ''; if (yjLi === 6) { const k = yjLg === 1; return `<h4>${k ? '用九' : '用六'}</h4><p>六條線全部都是${k ? '陽' : '陰'}，所以多了一句特別的話，叫「${k ? '用九' : '用六'}」。</p>${own}`; } const x = yjLb[yjLi] === '1', n = yjYao(yjLb, yjLi), N = '一二三四五六'[yjLi], c = x ? '九' : '六'; return `<h4>${n}</h4><p>${yjLi === 0 ? '最下面的第一條' : yjLi === 5 ? '最上面的第六條' : `從下面數來第${N}條`}。${x ? '線是連起來的，是陽，陽叫「九」' : '線是斷開的，是陰，陰叫「六」'}。${yjLi === 0 ? '第一條叫「初」' : yjLi === 5 ? '最上面叫「上」' : `排在第${N}`}，所以叫「${n}」。</p>${own || `<p>這個位置像是：${YJPS[yjLi]}</p>`}`; };
const yjLad = g => `<div class="yjlad"><div class="yjt six" id="yjLad">${yjLns()}</div><div class="yjhf"><div>${g ? `<small>上面三條</small>${yjArt(g.u)}<b>${YJT[g.u].w}</b><small>（${YJT[g.u].n}）</small>` : '<b>上面三條</b>'}</div><div>${g ? `<small>下面三條</small>${yjArt(g.d)}<b>${YJT[g.d].w}</b><small>（${YJT[g.d].n}）</small>` : '<b>下面三條</b>'}</div></div></div>`;
const yjLns = () => [...yjLb].map((x, i) => `<button class="${x === '1' ? 'y' : 'n'} ${i === yjLi ? 'sel' : ''}" data-yj="ln:${i}" aria-pressed="${i === yjLi}" aria-label="${yjYao(yjLb, i)}：${x === '1' ? '陽，連起來' : '陰，斷開'}"><i></i><small>${yjYao(yjLb, i)}</small></button>`).reverse().join('');
const yjLnGo = () => { $('yjLad').innerHTML = yjLns(); const x = $('yjUse'); if (x) x.setAttribute('aria-pressed', yjLi === 6); $('yjTell').innerHTML = yjTell(); yvPut(); };
const yjLnClick = v => { S.tap(); yjLi = +v; yjLnGo(); };
const yjLnFlip = () => { S.tap(); yjLb = yjFlip(yjLb, yjLi); yjLnGo(); };
FVIEW.yn = () => { yjLi = yjLg = 0; yjLb = '111111'; return fTop('📏 六條線是什麼', 'yl') + `<div class="fcard"><h3 data-yv>兩種線</h3><p data-yv>易經的圖，全部都用兩種線排出來。</p>${yjKey()}<h3 data-yv>九和六</h3><p data-yv>古人幫線取名字：陽叫「九」，陰叫「六」。所以看到「九」就知道是連起來的線，看到「六」就知道是斷開的線。</p></div>
  <div class="fcard"><h3 data-yv>六個位置</h3><p data-yv>六條線從下往上數，叫做初、二、三、四、五、上。就像一棵小樹長大，也像一件事從開始走到最後，每個位置都有自己的意思。</p><p class="yjpr" data-yv>👆 從最下面開始，一條一條點點看</p>${yjLad()}<div class="yjtell" id="yjTell" data-yv>${yjTell()}</div><button class="fbtn b2" data-yj="lf">🔄 把這條線換成另一種</button></div>
  <div class="fcard"><h3 data-yv>每張卡的線</h3><p data-yv>打開一張卦的卡片，點「它是怎麼疊的」，就可以點每一條線，看它叫什麼名字、在說什麼。</p><button class="fbtn" data-fv="yg">🃏 去看卡片</button></div>` + fFoot; };
YJSTEP.L1.unshift(yjSee('易經是什麼', '先認識一下這本書！三張圖都點點看。', [
  { k: 'a', f: '<span class="em">📖</span><span>一本老書</span>', b: '<h4>📖 一本很老的書</h4><p>《易經》大約三千年前就有了，比你阿公的阿公還要老很多很多！</p>' },
  { k: 'b', f: '<span class="em">🔄</span><span>講變化</span>', b: '<h4>🔄 「易」就是變化</h4><p>白天會變晚上，小樹會變大樹。古人看著這些變化，想出很多好方法。</p>' },
  { k: 'c', f: '<span class="em">🃏</span><span>64 張圖</span>', b: '<h4>🃏 裡面有 64 張圖</h4><p>每張圖都是六條線疊成的，叫做「卦」。每一個卦都在說一種情況，和可以怎麼做。</p>' }], { g: 'g3', take: '易經用 64 張圖，告訴我們世界怎麼變、可以怎麼做。我們從最簡單的線開始學！' }));
