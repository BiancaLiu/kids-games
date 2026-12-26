/* 【psy/log.js】心理學好好玩「我的紀錄」：每玩一次存一筆，可以存很多次，也可以回頭看每一次的結果 */
/* 存在這台裝置的 kg_psy_log（不進小鎮存檔，也不上雲端）：[{ i 代號, t 開始的時間, u 最後的時間, k 課, c 哪個孩子（有登入才有）, r 小實驗的結果, z [小測驗第一次就答對幾題, 一共幾題], s 做完幾關, f 做到最後 1 }]
   從第一關開始、學完以後再玩、或重玩做過的那一關，都是新的一筆；中途離開再「接著玩」，接在同一筆。最多 PSLMAX 筆，滿了才丟最舊的。
   心情、呼吸、可以陪我的人這三課只記哪一天玩過和小測驗答對幾題，不記孩子選了什麼。
   加新的一課，有結果要給孩子回頭看：在 PSRR 加一行 r => [[名字, 結果], …]；要畫「每一次」的長條圖再加 PSRM。 */
const PSLK = 'kg_psy_log', PSLMAX = 2000, PSLPG = 20;
let psLK = '', psLN = PSLPG, psLI = 0; // 正在看哪一課的紀錄、看幾筆、正在玩的這一筆
const psLKid = () => get('cloud_kid', '') || '';
const psLAll = () => { const L = get(PSLK, []); return Array.isArray(L) ? L : []; };
const psLSee = k => { const c = psLKid(); return psLAll().filter(e => PSL[e.k] && (!k || e.k === k) && (!e.c || e.c === c)); };
const psLPut = f => { const L = psLAll(); let e = L.find(e => e.i === psLI); if (!e) { const t = Date.now(); psLI = L.reduce((m, e) => Math.max(m, e.i), 0) + 1; e = { i: psLI, t, u: t, k: psK, r: null, s: 0 }; const c = psLKid(); if (c) e.c = c; L.push(e); } f(e); e.u = Date.now(); while (L.length > PSLMAX) L.shift(); put(PSLK, L); return e; };
/* 按了「開始玩」：接著上次沒玩完的那一筆，或開新的一筆 */
const psLGo = (k, n) => { const e = psLSee(k).pop(); psLI = e && !e.f && n > 0 && e.s <= n ? e.i : 0; };
const psLSet = v => psLPut(e => { e.r = JSON.parse(JSON.stringify(v)); });
const psLQuiz = (ok, n) => psLPut(e => { const z = e.z || [0, 0]; e.z = [z[0] + ok, z[1] + n]; });
const psLStep = () => psLPut(e => { e.s = Math.max(e.s, psN + 1); if (psN >= PSL[psK].st.length - 1) e.f = 1; });

const psSec = (t, n = 2) => (t / 1000).toFixed(n) + ' 秒', psAv = a => a.reduce((x, y) => x + y, 0) / a.length, psTr = (k, t) => (PSL[k].T[t] || '');
const psLDf = r => Math.round((psAv(r.l) / 180 - 1) * 100), psDrR = r => { const Y = PSDR.flatMap(d => d[1]), K = Object.keys(r); return [K.filter(w => !!r[w] === Y.includes(w)).length, K.length, PSDR.filter(d => r[d[0]]).length]; };
const PSRR = {
  base: r => r.rt && [['平均', psSec(psAv(r.rt))], ['最快', psSec(Math.min(...r.rt))]],
  line: r => [r.g != null && ['先猜', psTr('line', ['a1a', 'a1b', 'a1c'][r.g])], r.l && ['你調的線', psLDf(r) ? `比真的${psLDf(r) > 0 ? '長' : '短'} ${Math.abs(psLDf(r))}%` : '和真的一樣長']],
  stroop: r => [r.a && ['看星星', psSec(psAv(r.a.t))], r.b && ['看字', psSec(psAv(r.b.t))]],
  change: r => [r.a && ['有灰色', psSec(psAv(r.a), 1)], r.b && ['沒有灰色', psSec(psAv(r.b), 1)]],
  swit: r => [r.a && ['一種一種', psSec(r.a.t, 1)], r.b && ['換來換去', psSec(r.b.t, 1)]],
  span: r => [r.g != null && ['先猜', psTr('span', ['a1a', 'a1b', 'a1c'][r.g])], r.n != null && ['一次記住', `${r.n} 個`]],
  drm: r => { const [a, n, h] = psDrR(r); return n && [['答對', `${a} 個，一共 ${n} 個`], ['被騙的詞', `${h} 個`]]; },
  test: r => r.s && [['再看一次', `記得 ${r.s.r} 隻`], ['考自己', `記得 ${r.s.t} 隻`]],
  mirror: r => r.map && r.filter(Boolean).map((m, i) => [`第 ${i + 1} 顆星星`, `${psSec(m.t, 0)}，出去 ${m.o} 次`]),
  asch: r => { const g = r.filter && r.filter(g => g[1] != null); return g && g.length && [['朋友選錯時', `跟著選 ${g.filter(x => x[2] === x[1]).length} 次，一共 ${g.length} 次`]]; },
  wait: r => typeof r === 'number' && [['覺得比較久', psTr('wait', ['c1a', 'c1b', 'c1c'][r])]],
  rule: r => r.n && [['試了', `${r.n} 組`], ['會亮的', `${r.y} 組`]],
  luck: r => r.map && [['你編的，最長連續', `${r[0]} 次`], ['真的丟，最長連續', `${r[1]} 次`]],
  plan: r => [r.ok != null && ['看到香蕉', `記得按星星 ${r.ok} 次，一共 2 次`], r.a && r.b && ['計畫卡', `如果${r.a}，就${r.b}`]],
  mine: r => r.n && r.n.some(Boolean) && PSRQ[r.k] && [['研究', psTr('mine', r.k)]].concat(PSRQ[r.k].o.map((o, i) => [o[0], `${r.n[i]} 人`]))
};
/* 每一次畫一條：[標題, 這一筆的數字, 怎麼寫] */
const PSRM = {
  base: ['平均要多久才按下去', r => r.rt && psAv(r.rt), v => psSec(v)], stroop: ['看字的時候，平均要幾秒', r => r.b && psAv(r.b.t), v => psSec(v)], change: ['有灰色的時候，平均找幾秒', r => r.a && psAv(r.a), v => psSec(v, 1)],
  swit: ['換來換去，花了幾秒', r => r.b && r.b.t, v => psSec(v, 1)], span: ['一次記住幾個', r => r.n, v => `${v} 個`], drm: ['答對幾個', r => psDrR(r)[1] && psDrR(r)[0], v => `${v} 個`], test: ['考自己，記得幾隻', r => r.s && r.s.t, v => `${v} 隻`],
  mirror: ['第三顆星星，花了幾秒', r => r[2] && r[2].t, v => psSec(v, 0)]
};
const psLRow = e => { let R = []; try { R = (e.r != null && PSRR[e.k] && PSRR[e.k](e.r)) || []; } catch (x) {} R = R.filter(Boolean); if (e.z) R.push(['小測驗', `第一次就答對 ${e.z[0]} 題，一共 ${e.z[1]} 題`]); R.push(['玩到', e.f ? '全部做完了' : e.s ? `第 ${e.s} 關` : '做到一半']); return R; };
const psLTb = e => `<dl class="pslr">${psLRow(e).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
const psLDay = t => { const d = new Date(t), n = new Date(); return `${d.getFullYear() === n.getFullYear() ? '' : d.getFullYear() + ' 年 '}${d.getMonth() + 1} 月 ${d.getDate()} 日`; };
const psLTm = t => { const d = new Date(t), h = d.getHours(); return `${h < 12 ? '上午' : '下午'} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
const psBars = (R, o = {}) => { const m = o.max || Math.max(...R.map(r => r[1]), .001); return `<div class="psbars">${R.map(r => `<div><span>${r[0]}</span><em><i style="width:${Math.max(3, r[1] / m * 100).toFixed(1)}%;background:${r[2] || 'var(--pc)'}"></i></em><b>${r[3] != null ? r[3] : r[1]}</b></div>`).join('')}</div>`; };

/* 全部的紀錄：一課一格，最近玩的在上面。點進去看那一課的每一次 */
function psLogPg() {
  const top = (to, lab) => `<div class="pstop"><button class="psbk" data-ps="${to}">⬅ ${lab}</button>${psVB()}</div>`; if (psLK && !PSL[psLK]) psLK = '';
  if (!psLK) { const A = psLSee(), M = {}; A.forEach(e => (M[e.k] = M[e.k] || []).push(e)); const K = Object.keys(M).sort((a, b) => M[b][M[b].length - 1].u - M[a][M[a].length - 1].u);
    return top('hall', '大廳') + `<div class="pshero">${psWho(A.length ? 'love' : 'smile')}<div><h2>我的紀錄${A.length ? `（${A.length} 次）` : ''}</h2>${psP(A.length ? 'lg' : 'lg0')}${A.length ? psP('lg2') : ''}</div></div><div class="pscol">${K.map(k => `<button class="pslk" data-ps="log:${k}" style="--pc:${psCol(k)}"><span class="psart">${PSL[k].art()}</span><span><b>${PSNM[k]}</b><small>玩過 ${M[k].length} 次</small><small>上次 ${psLDay(M[k][M[k].length - 1].u)}</small></span><i>▶</i></button>`).join('')}</div>`; }
  const k = psLK, A = psLSee(k), m = PSRM[k], B = m ? A.map((e, i) => { let v; try { v = e.r != null && m[1](e.r); } catch (x) {} return [i + 1, v]; }).filter(b => typeof b[1] === 'number' && isFinite(b[1])).slice(-10) : [];
  return top('log', '全部紀錄') + `<div class="pshero">${psWho('love')}<div><h2>${PSNM[k]}</h2>${psP(A.length ? 'lgk' : 'lg0')}</div></div>${B.length > 1 ? `<section class="psbox"><h3>${m[0]}</h3>${psBars(B.map(b => [`第 ${b[0]} 次`, b[1], null, m[2](b[1])]))}</section>` : ''}
    <div class="pscol">${A.map((e, i) => [e, i + 1]).reverse().slice(0, psLN).map(([e, n]) => `<article class="pslg"><h3>第 ${n} 次<small>${psLDay(e.t)} ${psLTm(e.t)}</small></h3>${psLTb(e)}</article>`).join('')}</div>${A.length > psLN ? `<button class="psbtn b3 wide" data-ps="logm">看更早的紀錄（還有 ${A.length - psLN} 次）</button>` : ''}<button class="psbtn wide" data-ps="open:${k}">再玩一次 ▶</button>`;
}
/* 做完一課：這一次的結果 */
const psLFin = () => { const A = psLSee(psK), e = A.find(e => e.i === psLI); return e ? `<div class="psbox pslg"><h3>📊 這一次的結果<small>第 ${A.length} 次</small></h3>${psLTb(e)}${psP('fin2')}<button class="psbtn b3" data-ps="log:${psK}">看每一次的紀錄</button></div>` : ''; };
