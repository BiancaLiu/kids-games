/* 【fate/deep.js】命運好好玩：每一種結果的詳細說明。上面一張重點，下面一項一項點開看；每一句都從這個人的命盤挑出來（文字在 data-deep.js、data-deep2.js） */
const fOpn = new Set(); // 打開了哪幾項（重畫時保持打開）；只在記憶體裡
window.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.fd; if (k) e.target.open ? fOpn.add(k) : fOpn.delete(k); }, true);
const fDl = (b, t) => t ? `<p class="fdl"><b>${b}</b>${t}</p>` : '', fUl = a => a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '', fDot = t => /[。！？]$/.test(t) ? t : t + '。';
/* 重點卡：是哪一型＋幾個從命盤來的重點 */
const fSum = (o, lab, pts = []) => `<article class="fcard ftype"><div class="fbig">${o.e}</div><div class="flab">${lab}</div><h3>${o.n}</h3>${o.en ? fEn(o.en, o.n, o.e) : ''}<p class="ftag">${o.tag}</p>${o.tr && o.tr.length ? fTr(o.tr) : ''}${o.say ? `<p class="fsent">${esc(o.say)} ${fHear(o.say, o.tag, o.e)}</p>` : ''}${pts.length ? `<div class="fpts"><h4>📌 先看重點</h4>${fUl(pts)}</div>` : ''}</article>`;
/* 一項一項點開：[代號, 圖, 標題, 一句預告, 內容] */
function fAcc(v, L) {
  L = L.filter(x => x && x[4]); const all = L.every(x => fOpn.has(v + ':' + x[0]));
  return `<div class="fdh"><h3 class="fh">🔎 點開看更多</h3><button class="fln" data-fa="dall:${v}:${all ? 0 : 1}">${all ? '全部收起來' : `全部打開（${L.length} 項）`}</button></div>` + L.map(([k, e, t, s, h]) => `<details class="fcard fdp" data-fd="${v}:${k}"${fOpn.has(v + ':' + k) ? ' open' : ''}><summary><i>${e}</i><span><b>${t}</b><small>${s}</small></span></summary><div class="fdb">${h}</div></details>`).join('');
}
const fAccAll = (v, on) => document.querySelectorAll('#fate .fdp').forEach(d => { d.open = !!+on; on === '1' ? fOpn.add(d.dataset.fd) : fOpn.delete(d.dataset.fd); });
/* 七個大家都有的項目。O：這一型（一個或兩個），X：優點、練習、家人、例子；q：從命盤來的補充 */
function fFacets(O, X, q = {}) {
  O = [].concat(O); X = [].concat(X); const cl = t => t.split(/[，。？！]/)[0]; const two = O.length > 1, nm = (o, t) => t ? two ? fDl(o.n, t) : `<p>${t}</p>` : '', uniq = a => [...new Set(a)], j = f => O.map((o, i) => nm(o, f(o, X[i]))).join('');
  return { self: ['self', '🙂', '個性', cl(O[0].desc), j(o => o.desc) + (q.self || '')],
    good: ['good', '🌟', '你的優點', X[0].good.slice(0, 2).map(x => x.split('，')[0]).join('、'), fUl(uniq(X.flatMap(x => x.good))) + (q.good || '')],
    watch: ['watch', '🌱', '可以練習的地方', cl(X[0].watch[0]), fUl(uniq(X.flatMap(x => x.watch))) + (q.watch || '') + (O[0].tip ? `<p class="ftip">💡 ${O.map(o => o.tip).filter(Boolean).join('；')}</p>` : '') + (O[0].more ? `<h4>🔋 累了的時候</h4>${j(o => o.more[2])}` : '')],
    learn: ['learn', '🎒', '學習和做事', O[0].more ? cl(O[0].more[0]) : '怎麼學最順', (O[0].more ? j(o => o.more[0]) : '') + (q.learn || '')],
    home: ['home', '👨‍👩‍👧', '朋友和家人', cl(X[0].home), (O[0].more ? `<h4>👫 朋友</h4>${j(o => o.more[1])}` : '') + `<h4>🏠 家人</h4>${j((o, x) => x.home)}` + (q.home || '')],
    act: ['act', '🎯', '適合你的活動', (O[0].tryIt || []).slice(0, 2).join('、'), fUl(uniq(O.flatMap(o => o.tryIt || []))) + (q.act || '') + (O[0].job ? `<h4>🧭 長大後可能喜歡的方向</h4><p>${uniq(O.map(o => o.job)).join('、')}</p>` : '')],
    ex: ['ex', '🎬', '生活小例子', '看看像不像你', j((o, x) => x.ex) + (q.ex || '') + '<p class="fsub">這是編出來的小故事，不一定發生過。像的話就笑一笑，不像也沒關係。</p>'] };
}

/* ---------- 八字 ---------- */
const FSEAN = ['春天', '夏天', '秋天', '冬天'], FPILN = ['年', '月', '日', '時'];
function fBzRead(o) { // 從八個字算出要說什麼
  const me = o.me, T = []; o.P.forEach((p, i) => { if (!p) return; if (i !== 2) T.push([i, 0, FTE.ten(me, p.g)]); T.push([i, 1, FTE.ten(me, FTE.HID[p.z][0])]); });
  const g = [0, 0, 0, 0, 0]; T.forEach(t => g[t[2] >> 1]++); const mx = Math.max(...g), top = g.indexOf(mx);
  let up = 0, all = 0; const E = FTE.elG(me); o.P.forEach((p, i) => { if (!p) return; const w = [[i === 2 ? 0 : 1, FTE.elG(p.g)], [i === 1 ? 2 : 1, FTE.elZ(p.z)]]; w.forEach(([n, e]) => { all += n; if (e === E || (e + 1) % 5 === E) up += n; }); });
  const r = up / all, pow = r >= .56 ? 0 : r >= .34 ? 1 : 2, rel = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const a = o.P[i], b = o.P[j]; if (!a || !b) continue; if (FTE.md(a.z + b.z, 12) === 1) rel.push([i, j, 'he']); else if (FTE.md(a.z - b.z, 12) === 6) rel.push([i, j, 'chong']); }
  return { T, g, top, mx, pow, rel, sea: Math.floor(o.k / 3), lo: o.cnt.indexOf(Math.min(...o.cnt)) };
}
const fNa = p => FXNA[p.i >> 1];
function fDeepBazi(r) {
  const o = r.bz, G = FGAN[o.me], R = fBzRead(o), GP = FXGRP[R.top], PW = FXPOW[R.pow], P = o.P, tz = i => FTE.ten(o.me, FTE.HID[P[i].z][0]), tg = i => FTE.ten(o.me, P[i].g), sea = FXSEA[o.me][R.sea], lo = FEL[R.lo];
  const none = FEL.filter((e, i) => !o.cnt[i]).map(e => e[0]), ty = Object.assign({}, G, { n: G.n + '日主' });
  const F = fFacets(ty, FXGAN[o.me], {
    self: `<h4>🍃 ${FSEAN[R.sea]}出生的${G.n}</h4><p>${sea}</p><h4>💭 心裡的樣子（日柱下面的「${FTE.ZHI[P[2].z]}」）</h4><p>${FXPOS[tz(2)][2]}</p>`,
    good: `<h4>${GP[1]} 最多的力量：${GP[0]}</h4><p>${GP[2]}</p>`,
    watch: `<h4>${GP[1]} ${GP[0]}比較多的時候</h4><p>${GP[4]}</p>`,
    learn: `<h4>📖 月柱是「${FTEN[tg(1)][0]}」，學習這樣最順</h4><p>${FTEN[tg(1)][3]}</p>${P[3] ? `<h4>🌅 時柱是「${FTEN[tg(3)][0]}」，以後的你</h4><p>${FXPOS[tg(3)][3]}</p>` : ''}`,
    home: `<h4>👵 小時候和長輩（年柱是「${FTEN[tg(0)][0]}」）</h4><p>${FXPOS[tg(0)][0]}</p>`,
    act: `<h4>${PW[1]} 你的${PW[0]}</h4><ul><li>${PW[3]}</li></ul><h4>${lo[1]} 補一點${lo[0]}</h4>${fUl(lo[6])}` });
  const pil = P.map((p, i) => { const X = FPILTX[i]; if (!p) return `<div class="fpx"><b>${X[0]}・${X[1]}</b><p>${X[2]}</p><p class="fsub">不知道時辰，先不看這一柱。</p></div>`; const a = i === 2 ? null : tg(i), z = tz(i); return `<div class="fpx"><b>${X[0]}・${X[1]} ${FTE.gzName(p)}</b><p>${X[2]}</p>${a == null ? `<p>上面的「${FTE.GAN[p.g]}」就是你自己，${G.tag}。</p>` : fDl(`上面「${FTE.GAN[p.g]}」：${FTEN[a][0]}`, FXPOS[a][i])}${fDl(`下面「${FTE.ZHI[p.z]}」：${FTEN[z][0]}`, a === z ? '上下是同一種，所以這一柱說的特別明顯。' : FXPOS[z][i])}${fDl(`合起來叫「${fNa(p)[0]}」`, fNa(p)[1] + '。')}</div>`; }).join('') + `<div class="fpx"><b>大運・流年</b><p>這兩根會一直換。<button class="fln" data-fv="run">🛤️ 看我的大運</button> <button class="fln" data-fv="year">📅 看我的流年</button></p></div>`;
  const by = {}; R.T.forEach(([i, z, t]) => (by[t] = by[t] || []).push(FPILN[i] + (z ? '柱下面' : '柱上面'))); const tens = Object.keys(by).sort((a, b) => by[b].length - by[a].length).map(t => `<div class="fpx"><b>${FTEN[t][1]} ${FTEN[t][0]} × ${by[t].length}</b><small class="fblk">在${by[t].join('、')}</small><p>${FTENX[t][0]}。${FTENX[t][1]}</p></div>`).join('');
  const lv = n => n === 0 ? 0 : n < 3 ? 1 : 2, mx = Math.max(...o.cnt), tot = o.cnt.reduce((a, b) => a + b, 0), cups = `<p class="fsub">${tot} 個字裡，木火土金水各有幾個。</p><div class="fcups">${FEL.map((e, i) => `<div><i style="--c:${e[3]};--h:${o.cnt[i] / mx * 100}%"></i><b>${e[1]} ${e[0]} ${o.cnt[i]}</b>${fHear(e[2], e[0], e[1])}</div>`).join('')}</div>${FEL.map((e, i) => fDl(`${e[1]} ${e[0]} ${o.cnt[i]} 個`, FXEL[i][lv(o.cnt[i])])).join('')}`;
  const pts = [`你是<b>${FSEAN[R.sea]}出生的${G.n}</b>：${sea}`, `最多的力量是<b>${GP[0]}</b>${GP[1]}，${PW[0]}${PW[1]}。`, none.length ? `八個字裡沒有<b>${none.join('、')}</b>，不代表不好，可以從生活裡補一點。` : '木火土金水<b>五種都有</b>，很多事都願意試試看。'];
  const relT = R.rel.length ? R.rel.map(([i, j, k]) => fDl(`${FPILN[i]}柱「${FTE.ZHI[P[i].z]}」和${FPILN[j]}柱「${FTE.ZHI[P[j].z]}」${k === 'he' ? '相合' : '相對'}`, `${FXPL[i]}、${FXPL[j]}，這${FXPAIR[k]}。`)).join('') : '<p>你的四個地支沒有特別相合，也沒有相對，各做各的，心情比較平穩。</p>';
  return { ty, pts, secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex,
    ['pil', '🏛️', '四根柱子，一根一根看', '小時候、學習、自己、長大後', pil],
    ['ten', '🎭', '你的十神', `最多的是${GP[0]}`, `<p class="fsub">十神是每個字跟你（日主）的關係，像故事裡的不同角色。</p>${tens}${R.g.map((n, i) => n ? '' : fDl(`${FXGRP[i][1]} 沒有「${FXGRP[i][0]}」`, FXGRP[i][3])).join('')}`],
    ['el', '🌈', '五行小水杯', FEL.map((e, i) => e[0] + o.cnt[i]).join(' '), cups],
    ['pow', PW[1], `你的力氣：${PW[0]}`, '像電池一樣，看看有多滿', `<p>${PW[2]}</p><p class="fsub">這裡用簡單的算法：數一數幫你的字有幾個，出生的月份算兩份。老師排盤會看得更細。</p>`],
    ['rel', '🤝', '四個地支的關係', R.rel.length ? `有 ${R.rel.length} 組特別的` : '各做各的，很平穩', relT]] };
}

/* ---------- 紫微斗數 ---------- */
const fPNm = p => p.n === '僕役' ? '交友宮' : p.n + (p.n.endsWith('宮') ? '' : '宮');
function fZwBody(c, i) { // 一格的完整說明
  const p = c.pals[i], F = FPAL[p.n], bor = !p.main.length, M = bor ? c.pals[(i + 6) % 12].main : p.main, hs = c.hua.filter(h => h.p === p);
  return `<p class="fsub">講的是${F[2]}。${p.body ? '這裡也是「身宮」，長大以後會越來越重要。' : ''}${bor ? `這一格沒有主星，看對面${fPNm(c.pals[(i + 6) % 12])}的星。` : ''}</p>${M.map(s => fDl(`${FZW[s].e} ${s}`, fDot(FXZP[s][i]))).join('')}${hs.map(h => fDl(`${FHUA[h.h][0]} ${h.n}化${h.h}`, fDot(FXHP[i]['祿權科忌'.indexOf(h.h)]))).join('')}${p.aux.length ? fDl('✨ 小星星', p.aux.map(a => `${a}（${FAUX[a]}）`).join('、') + '。') : ''}`;
}
function fDeepZw(r, c) {
  const m = fZwMain(c), O = m.s.map(s => Object.assign({}, FZW[s], { n: s + '星' })), X = m.s.map(s => FXZW[s]), at = n => c.pals.find(p => p.n === n), main = n => { const p = at(n); return p.main.length ? p.main : c.pals[(p.i + 6) % 12].main; }, say = (n, t) => `<h4>${FPAL[n][1]} ${fPNm(at(n))}：${t}</h4>${main(n).map(s => fDl(s, fDot(FXZP[s][at(n).i]))).join('')}`, hu = h => c.hua.find(x => x.h === h && x.p), lu = hu('祿'), ji = hu('忌'), bd = c.pals.find(p => p.body);
  const F = fFacets(O, X, {
    self: (O.length > 1 ? `<p>兩顆主星住在同一格，所以你兩種樣子都有，看情況換著用。</p>` : '') + (m.bor ? '<p>你的命宮沒有主星，像一間空房間，很會學別人的優點，所以借對面的星來看。</p>' : '') + `<h4>🎈 ${fPNm(at('福德'))}：心裡的你</h4>${main('福德').map(s => fDl(s, fDot(FXZP[s][at('福德').i]))).join('')}`,
    good: lu ? `<h4>🍀 比較順的地方：${FPAL[lu.p.n][0]}</h4><p>${fDot(FXHP[lu.p.i][0])}</p>` : '',
    watch: (ji ? `<h4>🎯 會多花心思的地方：${FPAL[ji.p.n][0]}</h4><p>${fDot(FXHP[ji.p.i][3])}</p>` : '') + say('疾厄', '作息和放鬆'),
    learn: say('官祿', '讀書和做事') + say('財帛', '東西和零用錢'),
    home: say('僕役', '朋友和團隊') + say('兄弟', '兄弟姊妹和同學') + say('父母', '長輩和老師') + say('田宅', '家和房間'),
    act: say('遷移', '出門在外') + say('子女', '玩和創作') });
  const pal = c.pals.map((p, i) => `<details class="fpd" data-fd="zwp:${i}"${fOpn.has('zwp:' + i) ? ' open' : ''}><summary><span>${FPAL[p.n][1]} <b>${fPNm(p)}</b>：${FPAL[p.n][0]}</span><small>${p.main.join('、') || '借對面 ' + c.pals[(i + 6) % 12].main.join('、')}</small></summary>${fZwBody(c, i)}</details>`).join('');
  const hua = c.hua.filter(h => h.p).map(h => `<div class="fpx"><b>${FHUA[h.h][0]} 化${h.h}：${h.n}在${fPNm(h.p)}</b><p>${FHUA[h.h][2]}。放在「${FPAL[h.p.n][0]}」：${fDot(FXHP[h.p.i]['祿權科忌'.indexOf(h.h)])}</p></div>`).join('');
  const d = new Date(Date.now() + 288e5), L = FTE.lunar(FTE.jdn(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())), age = L ? L.y - c.L.y + 1 : 0; let dx = '', dt = '選好排法就能看';
  if (c.pals[0].age) { const p = c.pals.find(q => q.age[0] <= age && age <= q.age[1]), q = p || c.pals[0], M = q.main.length ? q.main : c.pals[(q.i + 6) % 12].main; dt = p ? `虛歲 ${q.age[0]}～${q.age[1]}：${FPAL[q.n][0]}` : `虛歲 ${q.age[0]} 歲開始第一段`; dx = `<p>大限十年走一格。${p ? `你現在走到<b>${fPNm(q)}</b>，這十年「${FPAL[q.n][0]}」會是比較常出現的主題。` : `還沒走到第一段以前，先看命宮就好。`}</p><p>${FPAL[q.n][3]}</p>${M.map(s => fDl(`${FZW[s].e} ${s}`, fDot(FXZP[s][q.i]))).join('')}<div class="fdxs">${c.pals.slice().sort((a, b) => a.age[0] - b.age[0]).slice(0, 8).map(x => `<span class="${x === p ? 'on' : ''}"><small>${x.age[0]}～${x.age[1]}</small><b>${FPAL[x.n][1]}</b><small>${FPAL[x.n][0]}</small></span>`).join('')}</div>`; }
  const pts = [`命宮是<b>${m.s.join('、')}</b>：${m.s.map(s => FXZP[s][0]).join('；')}。`, lu ? `🍀 <b>${FPAL[lu.p.n][0]}</b>比較順：${fDot(FXHP[lu.p.i][0])}` : '', `讀書做事（官祿宮）有<b>${main('官祿').join('、')}</b>：${fDot(FXZP[main('官祿')[0]][8])}`].filter(Boolean);
  return { O, pts, secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex, ['pal', '🏘️', '12 宮，一格一格看', '從自己到長輩，每一格都寫給你', pal], ['hua', '🍀', '四化：四個特別的記號', c.hua.filter(h => h.p).map(h => '化' + h.h + '在' + FPAL[h.p.n][0]).slice(0, 2).join('、'), `<p class="fsub">出生那一年會讓四顆星變得特別明顯。</p>${hua}`], ['body', '🚶', '身宮和五行局', c.juN, `${fDl(`身宮在${fPNm(bd)}`, FXBODY[bd.n])}${fDl(c.juN, FXJU[c.ju].split('：')[1])}`], dx ? ['dx', '🪜', '大限：這十年走到哪一格', dt, dx] : null] };
}

/* ---------- 人類圖 ---------- */
function fDeepHd(r) {
  const H = r.hd, t = FHD[H.type], o = { n: t[0], e: t[1], en: t[3], tag: t[2], desc: t[4], tr: t[5].split(' '), tryIt: t[7], tip: t[8], say: t[9], more: FHDMORE[H.type] }, a = FHDAUTH[H.auth], pf = FXPROF[H.prof], [l1, l2] = H.prof.split('/').map(Number), on = c => H.def.has(c), cen = c => fDl(`${FHDCEN[c][1]} ${FHDCEN[c][0]}${on(c) ? '（亮）' : '（沒亮）'}`, FXCEN[c][on(c) ? 0 : 1]);
  const ch = H.ch.map(([x, y]) => [x + '-' + y, FHDCH[x + '-' + y], FXCH[x + '-' + y]]), sg = H.P.Sun.g, eg = H.P.Earth.g, F = fFacets(o, FXHD[H.type], {
    self: (pf ? `<h4>🎭 人生角色 ${H.prof}：${pf[0]}</h4><p>${pf[1]}</p>` : '') + `<h4>☀️ 太陽在第 ${sg} 號閘門</h4><p>你最亮的小本事是「${FXGATE[sg]}」，幫你站穩的是「${FXGATE[eg]}」。</p>`,
    good: ch.length ? `<h4>✨ 連起來的天賦</h4>${ch.slice(0, 3).map(c => fDl(c[1], c[2] + '。')).join('')}` : '',
    watch: `<h4>🌙 沒亮的燈，慢慢來就好</h4>${Object.keys(FHDCEN).filter(c => !on(c) && c !== 'throat' && c !== 'solar').slice(0, 3).map(cen).join('') || '<p>這幾顆燈你都亮著，很穩定，也記得聽聽別人不同的想法。</p>'}`,
    learn: cen('ajna') + cen('root') + `<h4>👣 做事的方法</h4><p>${t[6]}</p>`, home: `<h4>💬 說話和心情</h4>${cen('throat')}${cen('solar')}`,
    act: cen('sacral') });
  const gl = {}; [['P', '出生時'], ['D', '出生前']].forEach(([k, w]) => FTE.BODIES.forEach(b => { const g = H[k][b].g; (gl[g] = gl[g] || []).push(({ Earth: '地球', NNode: '北交點', SNode: '南交點' })[b] || FPLANET[b][1]); }));
  const wt = g => gl[g].reduce((n, b) => n + (b === '太陽' ? 9 : b === '地球' ? 6 : b === '月亮' ? 2 : 1), 0), G = Object.keys(gl).map(Number).sort((x, y) => wt(y) - wt(x) || x - y);
  return { o, pts: [`做事：${t[6]}`, `做決定：<b>${a[1]}</b>${a[0]}。${a[2]}`, pf ? `人生角色 <b>${H.prof}</b>：${pf[0]}。` : '', ch.length ? `有 ${ch.length} 條線連起來，像是「${ch[0][1]}」。` : '九顆燈都沒有固定，環境對你最重要。'].filter(Boolean),
    secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex,
      ['auth', a[0], `做決定：${a[1]}`, '附一個小例子', `<p>${a[2]}</p><p>${FXAUTH[H.auth]}</p>`],
      ['prof', '🎭', `人生角色 ${H.prof}`, pf ? pf[0] : '', (pf ? `<p>${pf[1]}</p>` : '') + `${fDl(`${FHDLINE[l1][0]} ${l1} ${FHDLINE[l1][1]}（自己看得到）`, FHDLINE[l1][2] + '。')}${fDl(`${FHDLINE[l2][0]} ${l2} ${FHDLINE[l2][1]}（別人先發現）`, FHDLINE[l2][2] + '。')}`],
      ['cen', '💡', '九顆燈，一顆一顆看', `亮 ${H.def.size} 顆，沒亮 ${9 - H.def.size} 顆`, `<p class="fsub">亮的燈是固定的力量；沒亮的燈會跟著環境變，能學到很多。</p>${Object.keys(FHDCEN).sort((x, y) => on(y) - on(x)).map(cen).join('')}<h4>🔗 燈怎麼連在一起</h4><p>${FXGRP2[Math.min(4, H.grp)]}</p>`],
      ch.length ? ['ch', '✨', '連起來的線：你的天賦', `有 ${ch.length} 條`, ch.map(c => `<div class="fpx"><b>${c[0]} ${c[1]}</b><p>可以這樣用：${c[2]}。</p></div>`).join('')] : null,
      ['gate', '🧩', '你身上的小本事', `64 種裡，你有 ${G.length} 種`, `<p class="fsub">人類圖把天空分成 64 格，每一格是一種小本事。越前面的，在你身上越明顯。</p><div class="fgts">${G.map(g => `<span${wt(g) > 5 ? ' class="on"' : ''}><b>${g}</b>${FXGATE[g]}<small>${[...new Set(gl[g])].join('、')}</small></span>`).join('')}</div>`]] };
}

/* ---------- 星盤 ---------- */
function fDeepAstro(r) {
  const S = r.sky, K = Object.keys(FPLANET), sg = k => Math.floor(S[k] / 30), ho = k => r.asc == null ? null : FTE.md(sg(k) - r.asc, 12), s = FSIGN[r.sign], hm = r.ang ? k => `<br><span class="fhs">🏠 在第 ${ho(k) + 1} 宮（${FXH[ho(k)][0]}）：${FXH[ho(k)][1]}。</span>` : () => '', unsure = r.scan && r.scan.moon.length > 1;
  const asp = []; K.forEach((a, i) => K.slice(i + 1).forEach(b => { if (['Uranus', 'Neptune', 'Pluto'].includes(a) || (r.scan && a === 'Moon') || (r.scan && b === 'Moon')) return; const d = Math.abs(FTE.md(S[a] - S[b] + 180, 360) - 180); for (const A of FXASP) if (Math.abs(d - A[0]) <= A[1]) asp.push([a, b, A, Math.abs(d - A[0])]); })); asp.sort((x, y) => x[3] - y[3]);
  const pr = (a, b) => FXPAIRS[a + '-' + b] || FXPAIRS[b + '-' + a], aspT = ([a, b, A]) => { const q = pr(a, b), hard = A[0] === 90 || A[0] === 180; return `<div class="fpx"><b>${FPLANET[a][0]}${FPLANET[b][0]} ${FPLANET[a][1]}和${FPLANET[b][1]}：${A[2]} ${A[3]}</b><p>${q ? q[hard ? 1 : 0] : `「${FXPR[a]}」遇到「${FXPR[b]}」`}。</p><p class="fsub">${A[4]}。</p></div>`; };
  const el = [0, 0, 0, 0], mo = [0, 0, 0]; K.forEach(k => { el[sg(k) % 4]++; mo[sg(k) % 3]++; }); if (r.asc != null) { el[r.asc % 4]++; mo[r.asc % 3]++; } const te = el.indexOf(Math.max(...el)), tm = mo.indexOf(Math.max(...mo)), n = K.length + (r.asc != null ? 1 : 0), P5 = (k, t) => `<h4>${FPLANET[k][0]} ${FPLANET[k][1]}在${FSIGN[sg(k)].n}：${t}</h4><p>${FXPS[k][sg(k)]}</p>`;
  const F = fFacets(s, FXSIGN[r.sign], {
    self: `<h4>🌙 月亮在${FSIGN[r.moon].n}${unsure ? '（中午算）' : ''}：心情</h4><p>${FMOON[r.moon]}。</p>${r.ang ? `<h4>🌅 上升在${FSIGN[r.asc].n}：別人先看到的你</h4><p>${FASC[r.asc]}。</p>` : ''}`,
    good: `<h4>${FXEL4[te][1]} ${FXEL4[te][0]}的力量最多</h4><p>${FXEL4[te][2]}</p>` + P5('Jupiter', '長大的機會'), watch: P5('Saturn', '慢慢練的功課'), learn: P5('Mercury', '說話和學習'), home: P5('Venus', '喜歡的人和東西'), act: P5('Mars', '動起來的方法') });
  const pl = ['Sun', 'Moon', ...Object.keys(FXPS)].map(k => { const q = sg(k), tx = k === 'Sun' ? s.desc : k === 'Moon' ? `${FMOON[q]}。${FMOON2[q]}` : FXPS[k][q]; return `<div class="fpx"><b>${FPLANET[k][0]} ${FPLANET[k][1]}在${FSIGN[q].n}</b><small class="fblk">${FPLANET[k][3]}</small><p>${tx}${hm(k)}</p></div>`; }).join('') + `<div class="fpx"><b>💡 走得很慢的三顆</b><p>天王星在${FSIGN[sg('Uranus')].n}、海王星在${FSIGN[sg('Neptune')].n}、冥王星在${FSIGN[sg('Pluto')].n}。它們好幾年才換一個星座，跟你差不多年紀的人都一樣，像是同一代的共同話題。</p></div>`;
  const pts = [`太陽<b>${s.n}</b>：${s.tag}。`, unsure ? '' : `月亮<b>${FSIGN[r.moon].n}</b>：${FMOON[r.moon]}。`, r.ang ? `上升<b>${FSIGN[r.asc].n}</b>：${FASC[r.asc]}。` : '', `${FXEL4[te][1]} ${FXEL4[te][0]}最多：${FXEL4[te][2]}`].filter(Boolean);
  return { o: s, pts, secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex, ['pl', '🪐', '每顆行星在說什麼', '從太陽到冥王星', pl],
    r.ang ? ['ho', '🏠', '太陽和月亮住在哪一宮', `太陽第 ${ho('Sun') + 1} 宮，月亮第 ${ho('Moon') + 1} 宮`, `<p class="fsub">把上升星座當第 1 宮，一個星座一宮。</p>${fDl(`☀️ 太陽在第 ${ho('Sun') + 1} 宮：${FXH[ho('Sun')][0]}`, FXSUNH[ho('Sun')])}${fDl(`🌙 月亮在第 ${ho('Moon') + 1} 宮：${FXH[ho('Moon')][0]}`, FXMOONH[ho('Moon')])}`] : null,
    asp.length ? ['asp', '🔗', '行星之間的悄悄話', `最明顯的 ${Math.min(6, asp.length)} 組`, `<p class="fsub">兩顆行星在天空的角度剛剛好，就會互相影響，叫做「相位」。</p>${asp.slice(0, 6).map(aspT).join('')}`] : null,
    ['el', '🔥', '火土風水和三種節奏', el.map((x, i) => FXEL4[i][0] + x).join(' '), `<div class="fbars">${FXEL4.map((e, i) => `<div><span>${e[1]} ${e[0]}</span><i><u style="width:${el[i] / n * 100}%"></u></i><b>${el[i]}</b></div>`).join('')}</div>${FXEL4.map((e, i) => el[i] >= 4 ? fDl(`${e[1]} ${e[0]}很多`, e[2]) : el[i] ? '' : fDl(`${e[1]} 沒有${e[0]}`, e[3])).join('') || '<p>四種都有一些，很平均，你很會看情況換方法。</p>'}${fDl(`${FXMOD[tm][1]} ${FXMOD[tm][0]}最多`, FXMOD[tm][2])}`]] };
}

/* ---------- 生肖 ---------- */
function fDeepAni(r) {
  const a = FANI[r.ani], ly = r.lun ? r.lun.y : r.bz.Y, yp = FTE.yearGz(ly), e = FXAEL[FTE.elG(yp.g)], na = fNa(yp), P = r.bz.P, cy = FTE.md(fNowY() - 4, 12), d = FTE.md(cy - r.ani, 12), rel = d === 0 ? 'same' : d === 4 || d === 8 ? 'tri' : FTE.md(cy + r.ani, 12) === 1 ? 'he' : d === 6 ? 'op' : 'no', o = Object.assign({}, a, { n: '屬' + a.n });
  const F = fFacets(o, FXANI[r.ani], { self: `<h4>${FEL[FTE.elG(yp.g)][1]} 你是「${e[0]}${a.n}」</h4><p>${e[1]}。</p>` });
  return { o, pts: [`你是<b>${e[0]}${a.n}</b>：${e[1]}。`, `今年是${FANI[cy].e}${FANI[cy].n}年：${FXAY[rel].split('。')[0]}。`], secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex,
    ['el', FEL[FTE.elG(yp.g)][1], `${e[0]}${a.n}：60 年才一次`, `${FTE.gzName(yp)}年，${na[0]}`, `<p>12 種動物配 5 種五行，要 60 年才會再碰到同一種。你出生在<b>${FTE.gzName(yp)}年</b>，天干「${FTE.GAN[yp.g]}」屬${e[0]}，所以是「${e[0]}${a.n}」。</p><p>${e[1]}。</p>${fDl(`這一年也叫「${na[0]}」`, na[1] + '。')}`],
    ['four', '🐾', '你其實有四隻動物', '年、月、日、時各一隻', `<p class="fsub">大家只說出生年的動物，其實月、日、時也各有一隻。</p>${fDl(`${a.e} 年：${a.n}`, `別人第一眼看到的你，${a.tag}。`)}${[1, 2, 3].map(i => P[i] ? fDl(`${FANI[P[i].z].e} ${FPILN[i]}：${FANI[P[i].z].n}`, `${FXA4[i]}：${FANI[P[i].z].tag}。${FANI[P[i].z].desc}`) : '<p class="fsub">知道出生時辰，才會有第四隻。</p>').join('')}`],
    ['now', FANI[cy].e, `今年（${FANI[cy].n}年）和你`, rel === 'same' ? '你的本命年' : '看看你們是什麼關係', `<p>${FXAY[rel]}</p><p>可以學學${FANI[cy].n}：${FANI[cy].desc}</p>`]] };
}
/* ---------- 生命靈數 ---------- */
const FN9T = '主見 合作 表達 條理 變化 照顧 思考 目標 分享'.split(' ');
function fDeepNum(r) {
  const n = r.life.n, o = FNUM[n], b = r.me, ds = `${b.y}${b.m}${b.d}`.split('').filter(x => x !== '0').map(Number), ct = Array(10).fill(0); ds.forEach(x => ct[x]++); const ln = FXLINE.filter(l => l[0].every(x => ct[x])), miss = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !ct[x]), many = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => ct[x] > 1), py = FTE.yearNo(b.m, b.d, new Date().getFullYear()), N = FNYEAR[py], base = n > 9 ? r.life.r : 0, i = Object.keys(FNUM).indexOf(String(n));
  const F = fFacets(o, FXNUM[i], { self: `<h4>🎂 ${b.d} 號出生的你</h4><p>${FXDAY[b.d - 1]}。</p>${base ? `<h4>也有 ${base} 號的樣子</h4><p>${FNUM[base].desc}</p>` : ''}`, good: many.length ? `<h4>✌️ 出現兩次以上的數字</h4>${many.map(x => fDl(`${x} ${FN9T[x - 1]}，有 ${ct[x]} 個`, FXN9[x - 1][1] + '。')).join('')}` : '', watch: miss.length ? `<h4>🔢 還沒亮的數字，挑一個練</h4>${miss.slice(0, 3).map(x => fDl(`${x} ${FN9T[x - 1]}`, FXN9[x - 1][0] + '。')).join('')}` : '' });
  return { o, pts: [`生命靈數 <b>${n}</b>：${o.tag}。`, `${b.d} 號出生：${FXDAY[b.d - 1]}。`, ln.length ? `九宮格連成<b>${ln[0][1]}</b>：${ln[0][2]}。` : `九宮格裡出現最多的是 <b>${ct.indexOf(Math.max(...ct))}</b>：${FXN9[ct.indexOf(Math.max(...ct)) - 1][1]}。`], secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex,
    ['grid', '🔢', '生日裡的九宮格', ln.length ? `連成 ${ln.length} 條線` : `亮了 ${9 - miss.length} 個`, `<p class="fsub">生日有出現的數字會亮起來。三個連成一條，就是一條線。</p><div class="f9">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<span class="${ct[x] ? 'on' : ''}">${x}<small>${FN9T[x - 1]}${ct[x] > 1 ? ' ×' + ct[x] : ''}</small></span>`).join('')}</div>${ln.map(l => fDl(`🔗 ${l[0].join('-')} ${l[1]}`, l[2] + '。')).join('') || '<p>這次沒有連成線，可以看看是哪幾個數字最亮。</p>'}<h4>亮起來的</h4>${[1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => ct[x]).map(x => fDl(`${x} ${FN9T[x - 1]}`, FXN9[x - 1][1] + '。')).join('')}${miss.length ? `<h4>可以慢慢練的</h4>${miss.map(x => fDl(`${x} ${FN9T[x - 1]}`, FXN9[x - 1][0] + '。')).join('')}` : ''}`],
    ['yr', N[0], `今年是你的 ${py} 號年：${N[1]}`, '九年一圈', `<p>${N[2]}。</p>${fUl(N[3])}<button class="fln" data-fv="year">📅 看今年的流年</button>`]] };
}
/* ---------- 九星 ---------- */
function fDeepNine(r) {
  const k = r.nine, o = FNINE[k], X = FXNINE[k - 1], z = r.bz.P[0].z, s0 = [8, 5, 2][z % 3], mk = FTE.md(s0 - r.bz.k - 1, 9) + 1, c = FTE.nine(fNowY()), p = FTE.md(k - c + 4, 9) + 1, W = FXN9P[p - 1], E = FXN9E, rel = FXN9R[FTE.md(E[c - 1] - E[k - 1], 5)];
  const F = fFacets(o, X, { self: `<h4>💭 心裡的你：${FNINE[mk].e} ${FNINE[mk].n}</h4><p>${FXN9M[mk - 1]}</p>` });
  return { o, pts: [`出生年的星：<b>${o.n}</b>，${o.tag}。`, `出生月的星：<b>${FNINE[mk].n}</b>，${FXN9M[mk - 1]}`, `今年走到<b>${W[1]}</b>${W[0]}：${W[2]}。`], secs: [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex,
    ['mon', FNINE[mk].e, `月命星：${FNINE[mk].n}`, '小時候和心裡的你', `<p>出生那個月也有一顆星。小時候，月命星常常比年星更明顯。</p><p>${FXN9M[mk - 1]}</p><p>它的樣子是「${FNINE[mk].tag}」：${FNINE[mk].desc}</p>${mk === k ? '<p class="ftip">💡 年和月是同一顆，你裡外很一致。</p>' : ''}`],
    ['now', W[0], `今年走到「${W[1]}」`, '九年走一圈', `<p>${W[2]}。</p>${fDl(`今年輪到 ${FNINE[c].e} ${FNINE[c].n}`, `它${c === k ? '就是你自己的星，適合當主角，也要記得休息' : rel}。`)}<div class="fdxs">${[0, 1, 2, 3, 4].map(i => { const q = FTE.md(p - 1 + i, 9), Y = fNowY() + i; return `<span class="${i ? '' : 'on'}"><small>${Y}</small><b>${FXN9P[q][0]}</b><small>${FXN9P[q][1]}</small></span>`; }).join('')}</div>`]] };
}
/* ---------- 馬雅曆 ---------- */
function fDeepMaya(r) {
  const m = r.maya, s = FMAYA[m.sign], X = FXMAYA[m.sign], t0 = FMAYA[FTE.md(m.sign - m.num + 1, 20)], D = FXMDIR[m.sign % 4], b = r.me, j = FTE.jdn(b.y, b.m, b.d), n = new Date(Date.now() + 288e5), jn = FTE.jdn(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate()), lap = Math.max(1, Math.ceil((jn - j) / 260)), nx = FTE.fromJdn(j + lap * 260), nd = Array.isArray(nx) ? nx : [nx.y, nx.m, nx.d], td = FTE.maya(jn), wait = j + lap * 260 - jn;
  return { s, pts: [`${X[0]}`, `數字 <b>${m.num}</b>（${FTONE[m.num]}）：${FXTONE[m.num - 1]}`], secs: [
    ['sign', s.e, `${s.n}的你`, s.d, `<p>${X[0]}</p>${fDl('🌱 可以練習', fDot(X[1]))}${fDl('🎬 生活小例子', X[2])}`],
    ['tone', '🔢', `數字 ${m.num}：${FTONE[m.num]}`, '你做事的節奏', `<p>${FXTONE[m.num - 1]}</p><p class="fsub">1 到 13 像一座小山：前面往上爬，7 在最中間，後面慢慢把事情做完。</p>`],
    ['tre', t0.e, `你在「${t0.n}」帶頭的 13 天裡`, '一輪 13 天，第一天是隊長', m.num === 1 ? `<p>你剛好就是這一輪的第一天，是隊長！帶頭的事很適合你。</p>` : `<p>你出生在這一輪的第 ${m.num} 天，隊長是${t0.e}${t0.n}：${t0.d}。這像是你的背景音樂，會幫你一把。</p>`],
    ['dir', '🧭', `你的方向是${D[0]}`, `${D[1]}，${D[2].split('，')[1]}`, `<p>20 個日子分給四個方向。${s.n}屬於<b>${D[0]}</b>，顏色是${D[1]}：${D[2]}。</p>`],
    ['next', '🎂', '你的馬雅生日', wait ? `還有 ${wait} 天` : '就是今天！', `<p>馬雅的生日 260 天就過一次。你下一次「${m.num} ${s.n}」是 <b>${nd[0]} 年 ${nd[1]} 月 ${nd[2]} 日</b>。</p><p>今天是「${td.num} ${FMAYA[td.sign].n}」${FMAYA[td.sign].e}：${FMAYA[td.sign].d}。</p>`]] };
}
/* ---------- 總覽：幾種放在一起看 ---------- */
function fTogether() {
  const r = fCalc(), G = r.bz.me, R = fBzRead(r.bz), S = k => Math.floor(r.sky[k] / 30), z = r.zw, zm = n => { const p = z.pals.find(q => q.n === n); return [(p.main.length ? p.main : z.pals[(p.i + 6) % 12].main)[0], p.i]; }, zz = n => { if (!z) return ''; const [s, i] = zm(n); return fDl(`紫微・${n === '僕役' ? '交友' : n}宮有${s}`, fDot(FXZP[s][i])); }, H = FHD[r.hd.type], hd = r.me.noHour ? '' : H[0];
  return fAcc('all', [
    ['self', '🙂', '個性', '每一種怎麼說你', fDl(`八字・${FGAN[G].n}`, FGAN[G].desc) + fDl(`星座・${FSIGN[r.sign].n}`, FSIGN[r.sign].desc) + zz('命宮').replace('命宮宮', '命宮') + (hd ? fDl(`人類圖・${hd}`, H[4]) : '')],
    ['good', '🌟', '優點', '把幾種的優點放在一起', fUl([FXGAN[G].good[0], FXSIGN[r.sign].good[0], FXANI[r.ani].good[0], FXNINE[r.nine - 1].good[0], hd ? FXHD[r.hd.type].good[0] : ''].filter(Boolean))],
    ['learn', '🎒', '學習', '三種不同的看法', fDl(`八字・${FXGRP[R.top][0]}最多`, FTEN[R.top * 2 + 1][3]) + fDl(`水星在${FSIGN[S('Mercury')].n}`, FXPS.Mercury[S('Mercury')]) + zz('官祿')],
    ['home', '👫', '朋友和家人', '跟大家在一起的你', fDl(`生肖・${FANI[r.ani].n}`, FANI[r.ani].more[1]) + fDl(`金星在${FSIGN[S('Venus')].n}`, FXPS.Venus[S('Venus')]) + zz('僕役')],
    ['act', '🎯', '活動', '挑一個這星期試試', fUl([FGAN[G].tryIt[0], FSIGN[r.sign].tryIt[0], FNUM[r.life.n].tryIt[0], FANI[r.ani].tryIt[0], FEL[R.lo][6][0]])]]);
}
/* ---------- 16 型 ---------- */
function fMbCard(ty, lab, sc) { // sc：四組字母的比例（剛測完才有）
  const o = FMB[ty], F = fFacets(o, FXMB[ty]), L = FMBL.map((x, k) => { const l = ty[k] === x[0], v = sc ? Math.abs(sc[k] - .5) : null; return fDl(`${x[8]} ${l ? x[0] + ' ' + x[2] : x[1] + ' ' + x[3]}`, `${l ? x[6] : x[7]}${v == null ? '' : `<br><span class="fhs">你${FXMBS[v < .1 ? 0 : v < .3 ? 1 : 2]}。</span>`}`); }).join('');
  return fSum(o, lab, [o.desc, `優點：${FXMB[ty].good.slice(0, 2).map(x => x.split('，')[0]).join('、')}。`, `可以試試：${o.tryIt[0]}。`]) + fAcc('mb', [F.self, F.good, F.watch, F.learn, F.home, F.act, F.ex, ['let', '🔤', `四個字母：${ty.split('').join('・')}`, '每一個字母說的是什麼', L]]);
}
/* 流年、流月的地支跟四根柱子：合或相對 */
function fBrRel(o, z, w) {
  const L = []; o.P.forEach((p, i) => { if (!p) return; const he = FTE.md(p.z + z, 12) === 1, ch = FTE.md(p.z - z, 12) === 6; if (he || ch) L.push(fDl(`${w}的「${FTE.ZHI[z]}」和你的${FPILN[i]}柱「${FTE.ZHI[p.z]}」${he ? '相合' : '相對'}`, he ? `「${FXPL[i]}」這一塊${w}比較順，常常有人願意幫忙。` : `「${FXPL[i]}」這一塊${w}變化多一點，適合換個新做法，慢慢來就好。`)); });
  return fSec('🤝', `${w}和你的四根柱子`, '看地支有沒有特別合拍，或剛好坐在對面', L.join('') || `<p>${w}的「${FTE.ZHI[z]}」跟你的四根柱子沒有特別相合，也沒有相對，步調很平穩，照自己的計畫走就好。</p>`);
}
