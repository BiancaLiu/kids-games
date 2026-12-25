/* 【fate/play.js】命運好好玩：動手玩（性格測驗、塔羅、易經、擲筊求籤、星座配對、五行小高手、血型、星空英文） */
const FPLAY = [['quiz', '🧩', '性格小測驗', '15 題，看五種性格'], ['tarot', '🃏', '塔羅翻牌', '抽一張或三張'], ['yi', '🪙', '易經擲銅板', '丟六次變一卦'], ['bei', '🥠', '擲筊求籤', '聖筊、笑筊、陰筊'], ['match', '💞', '星座好朋友', '兩個星座一起玩'], ['wu', '🌀', '五行小高手', '誰幫誰、誰管誰'], ['blood', '🩸', '血型性格', '大家怎麼說'], ['eng', '🔤', '星空英文', '答對賺金幣']];
let fP = {}, fPT = 0;
function fpReset() { clearTimeout(fPT); fP = {}; }
const fShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fpLater = (fn, ms) => { clearTimeout(fPT); const v = fV; fPT = setTimeout(() => { if (fV === v && $('fate')) fn(); }, ms); };

const fpIntro = k => { const go = k === 'quiz' || k === 'eng' || k === 'wu' ? fP.i || fP.n || fP.q && k !== 'quiz' : fP.n || fP.l && fP.l.length || fP.b || fP.k || fP.m0 != null; return go ? '' : fIntro(k); }; // 開始玩就先不顯示介紹
/* ---------- I 型 E 型、16 型 ---------- */
const fMbSc = A => { const c = [0, 0, 0, 0], n = [0, 0, 0, 0]; fP.qs.forEach((q, i) => { n[q[0]]++; if (A[i] === 0) c[q[0]]++; }); return c.map((x, i) => (n[i] ? x / n[i] : null)); }; // 每組選了左邊字母的比例
const fMbMore = P => { const n = [0, 0, 0, 0]; P.qs.forEach((q, i) => { n[q[0]] += P.a[i] === 0 ? 1 : -1; }); return P.qs.concat(FMBQ.slice(FMBN).filter(q => Math.abs(n[q[0]]) === 1)); }; // 4 比 3 的那一組，再多問兩題
FVIEW.mb = () => {
  let h = fTop('🌈 MBTI 風格・16 型'); const Q = fP.qs, i = fP.i || 0, L = FMBL;
  if (!Q) {
    h += fIntro('mb') + `<div class="fcard"><h3>選一種測驗</h3><p>兩個答案選比較像你的那一個，想太久就選第一個想到的。</p><button class="fbtn fwide" data-fp="mb:28">🌈 測完整的 16 型（28 題）</button><button class="fbtn b2 fwide" data-fp="mb:7">🔋 只測 I 型還是 E 型（7 題）</button><p class="fsub">題目是我們自己寫的練習版，不是官方的 MBTI® 測驗。</p></div>`;
    h += `<div class="fcard"><h3>16 型圖鑑</h3><p class="fsub">點一個，看那一型的完整介紹。</p><div class="fsigns mb16">${Object.keys(FMB).map(k => `<button data-fp="mt:${k}" aria-pressed="${fP.t === k}"><i>${FMB[k].e}</i>${k}</button>`).join('')}</div></div>${fP.t ? fType(FMB[fP.t], '16 型') + `<div class="fcard"><h3>${fP.t} 的四個字母</h3>${L.map((x, k) => { const r = fP.t[k] === x[1] ? 1 : 0; return `<p><b>${x[r]} ${x[2 + r]}</b>：${x[6 + r]}</p>`; }).join('')}</div>` : ''}`;
    return h + `<div class="fcard"><h3>八個字母是什麼意思？</h3>${L.map(x => `<div class="fpx"><b>${x[8]} ${x[0]} ${x[2]} 或 ${x[1]} ${x[3]}</b><p><b>${x[0]}</b> ${x[6]} ${fHear(x[4], x[2], x[8])}</p><p><b>${x[1]}</b> ${x[7]} ${fHear(x[5], x[3], x[8])}</p></div>`).join('')}</div>` + fMbNote();
  }
  if (i < Q.length) return h + (i ? '' : fqStart()) + `<div class="fcard fq"><div class="fprog"><u style="width:${i / Q.length * 100}%"></u></div><small>${i >= FMBN ? `加問第 ${i - FMBN + 1} 題，共 ${Q.length - FMBN} 題・有的字母很接近，多問一下` : `第 ${i + 1} 題，共 ${Math.min(Q.length, FMBN)} 題`}</small><h3>${Q[i][1]}</h3><div class="fans">${(fP.sw[i] ? [1, 0] : [0, 1]).map(k => `<button data-fp="ma:${k}">${Q[i][2 + k]}</button>`).join('')}</div>${i ? '<button class="fln" data-fp="qb">⬅️ 上一題</button>' : ''}</div>`;
  const sc = fMbSc(fP.a), ie = sc[0] > .5 ? 'I' : 'E', X = FMBI[ie], bar = k => { const x = L[k], v = Math.round(sc[k] * 100), w = v > 50; return `<div class="fmbb"><span class="${w ? 'on' : ''}">${x[0]} ${x[2]}</span><i><u style="${w ? 'left' : 'right'}:0;width:${Math.max(v, 100 - v)}%"></u></i><span class="${w ? '' : 'on'}">${x[1]} ${x[3]}</span><small>${w ? v : 100 - v}% ${w ? x[0] : x[1]}</small></div>`; };
  const ieCard = `<article class="fcard ftype"><div class="fbig">${X[0]}</div><div class="flab">從哪裡充電</div><h3>${X[1]}</h3>${fEn(L[0][ie === 'I' ? 4 : 5], X[1], X[0])}<p class="ftag">${X[2]}</p><p>${X[3]}</p><p class="fsent">${X[6]} ${fHear(X[6], X[1], X[0])}</p><h4>🎯 可以試試</h4><ul>${X[4].map(t => `<li>${t}</li>`).join('')}</ul><p class="ftip">💡 ${X[5]}</p></article>`;
  h += fqCard(); if (fP.s) return h + ieCard + `<div class="fcard"><h3>你的條子</h3>${bar(0)}<p>${Math.abs(sc[0] - .5) < .2 ? '你在中間附近，兩邊都會用，有人把這種叫「中間型」。' : '再靠邊也不是全部，每個人都有兩邊。'}</p></div><button class="fbtn fwide" data-fp="mb:28">🌈 再測完整的 16 型</button><button class="fbtn b2 fwide" data-fp="mr">🔁 回到開始</button>` + fMbNote();
  const ty = L.map((x, k) => (sc[k] > .5 ? x[0] : x[1])).join(''), near = L.map((x, k) => (Math.abs(sc[k] - .5) < .15 ? ty.slice(0, k) + (sc[k] > .5 ? x[1] : x[0]) + ty.slice(k + 1) : '')).filter(Boolean);
  return h + fMbCard(ty, '你的四個字母', sc) + (near.length ? `<div class="fcard"><h3>也看看這${near.length > 1 ? '幾' : '一'}型</h3><p>有的字母你兩邊差不多，這${near.length > 1 ? '幾' : '一'}型說不定也像你。</p><div class="fsigns mb16">${near.map(k => `<button data-fp="mt:${k}" aria-pressed="${fP.t === k}"><i>${FMB[k].e}</i>${k}</button>`).join('')}</div></div>${fP.t ? fSum(FMB[fP.t], '也看看', [FMB[fP.t].desc]) : ''}` : '') + `<div class="fcard"><h3>四組字母的條子</h3><p class="fsub">越靠中間，表示兩邊你都會用。</p>${[0, 1, 2, 3].map(bar).join('')}${L.map((x, k) => `<p><b>${sc[k] > .5 ? x[0] + ' ' + x[2] : x[1] + ' ' + x[3]}</b>：${sc[k] > .5 ? x[6] : x[7]}</p>`).join('')}</div>` + ieCard + `<button class="fbtn b2 fwide" data-fp="mr">🔁 再測一次</button>` + fMbNote();
};
const fMbNote = () => fHow('這個測驗準嗎？', '<p>題目是我們自己寫的小遊戲，不是正式測驗。完整測驗每一組字母問 7 題，所以不會平手；如果是 4 比 3，會再加問 2 題。</p><p>過幾個星期再做，字母可能會變，心理學家也提醒：人的個性是一條長長的線，不是只有兩格。</p><p>這裡用的是大家熟悉的四個字母分法，不是官方的 MBTI® 測驗，也跟它沒有關係。MBTI® 是別人的註冊商標。</p><p>不要用四個字母決定誰能當朋友，或自己不能做什麼。</p>') + '<p class="ffoot">每一題選了什麼不會存，只記最後的結果。</p>';
/* ---------- 性格小測驗（五大性格） ---------- */
const FFACE = ['😣 不像', '🙁 不太像', '😐 普通', '🙂 有點像', '😄 很像'];
FVIEW.quiz = () => {
  const i = fP.i || 0, A = fP.a || []; let h = fTop('🧩 性格小測驗') + fpIntro('quiz');
  if (i < FB5Q.length) return h + `<div class="fcard fq"><div class="fprog"><u style="width:${i / FB5Q.length * 100}%"></u></div><small>第 ${i + 1} 題，共 ${FB5Q.length} 題</small><h3>${FB5Q[i][1]}</h3><p class="fsub">想想平常的你，沒有對錯。</p><div class="fans">${FFACE.map((t, k) => `<button data-fp="q:${k}">${t}</button>`).join('')}</div>${i ? '<button class="fln" data-fp="qb">⬅️ 上一題</button>' : ''}</div>`;
  const sc = {}; FB5Q.forEach(([k, , s], n) => { sc[k] = (sc[k] || 0) + (s > 0 ? A[n] : 4 - A[n]); });
  h += `<div class="fcard"><h3>你的五種性格</h3>${Object.entries(FB5).map(([k, b]) => { const v = Math.round(sc[k] / 12 * 100), lv = v < 40 ? 0 : v < 67 ? 1 : 2; return `<div class="fb5"><b>${b[0]} ${b[1]}</b>${fHear(b[2], b[1], b[0])}<div class="fprog"><u style="width:${v}%"></u></div><p>${b[3][lv]}。</p></div>`; }).join('')}<h4>🎯 可以試試</h4><ul>${Object.keys(FB5).sort((a, b) => Math.abs(sc[b] - 6) - Math.abs(sc[a] - 6)).slice(0, 3).map(k => `<li>${FB5[k][4][sc[k] > 6 ? 1 : 0]}</li>`).join('')}</ul><div class="frow"><button class="fbtn b2" data-fp="qr">🔁 再做一次</button></div></div>`;
  return h + fHow('這個跟生日算的有什麼不同？', '<p>這裡不看生日，只看你的回答。「五大性格」是心理學家常用的分法，不過這 15 題是我們自己寫的小遊戲，不是正式測驗。心情不同、長大一點，答案都會變。</p>') + '<p class="ffoot">答案不會存起來，離開這一頁就沒有了。</p>';
};
/* ---------- 塔羅 ---------- */
FVIEW.tarot = () => {
  let h = fTop('🃏 塔羅翻牌') + fpIntro('tarot'); const n = fP.n; if (!n) return h + `<div class="fcard"><h3>心裡想一件事</h3><p>例如「今天怎麼過比較好？」不用說出來，然後選一種玩法。</p><div class="frow"><button class="fbtn" data-fp="t:1">🌟 今天的一張</button><button class="fbtn b2" data-fp="t:3">🔮 三張牌</button></div></div>` + fFoot;
  const pos = n === 1 ? ['今天的小提醒'] : ['現在', '可以怎麼做', '小禮物'], op = fP.op.length;
  if (!fP.show) h += `<p class="fnote">${op === n ? '✨ 翻開了！' : `${op ? '再' : '憑感覺'}點 ${n - op} 張牌`}</p><div class="fdeck">${fP.deck.slice(0, 9).map((c, i) => { const k = fP.op.indexOf(i); return `<button class="ftc${k >= 0 ? ' up' : ''}" data-fp="tp:${i}"${k >= 0 ? ' disabled' : ''} aria-label="第 ${i + 1} 張牌">${k >= 0 ? `<i class="${c.r ? 'rv' : ''}">${FTAROT[c.i][0]}</i><b>${FTAROT[c.i][1]}</b>` : '<span>🌙</span>'}</button>`; }).join('')}</div>`;
  else { h += fP.op.map((i, k) => { const c = fP.deck[i], T = FTAROT[c.i]; return `<article class="fcard ftype"><div class="flab">${pos[k]}</div><div class="ftcard"><i class="${c.r ? 'rv' : ''}">${T[0]}</i><b>${T[1]}</b></div>${fEn(T[2], T[1], T[0])}<p class="ftag">${T[3]}${c.r ? '・倒著的牌：換個角度' : ''}</p><p>${c.r ? T[5] : T[4]}</p><p class="ftip">🎯 ${T[6]}</p></article>`; }).join('') + '<div class="frow"><button class="fbtn b2" data-fp="tr">🔁 再抽一次</button></div>'; }
  return h + fHow('塔羅牌是什麼？', '<p>塔羅本來是歐洲人玩的紙牌，後來才拿來占卜。22 張「大牌」像一個人出門冒險的故事，從愚者走到世界。圖案和說明是我們自己寫的，名字嚇人的牌，意思其實是「換新的」。</p>') + fFoot;
};
/* ---------- 易經 ---------- */
const fHex = (b, ch = []) => `<div class="fhex">${b.split('').map((x, i) => `<i class="${x === '1' ? 'y' : 'n'}${ch[i] ? ' c' : ''}"></i>`).reverse().join('')}</div>`;
FVIEW.yi = () => {
  const L = fP.l = fP.l || []; let h = fTop('🪙 易經擲銅板') + fpIntro('yi'); if (!L.length && !fP.on) h += '<p class="fnote">心裡想一件事，丟三個銅板，一共丟六次，從下面往上疊。</p><button class="fbtn b2 fwide" data-fv="yl">☯️ 看不懂？先去易經學堂</button>';
  if (L.length < 6) return h + `<div class="fcard fq"><div class="fcoins">${(fP.c || [1, 1, 1]).map((x, i) => `<span class="${fP.on ? 'fspn' : ''}" style="--d:${i}">${x ? '🪙' : '⚪'}<small>${x ? '人頭 3' : '數字 2'}</small></span>`).join('')}</div>${L.length ? `<p>${fP.c.map(x => x + 2).join(' + ')} = <b>${L[L.length - 1]}</b> → ${{ 6: '老陰（會變）', 7: '少陽', 8: '少陰', 9: '老陽（會變）' }[L[L.length - 1]]}</p>` : ''}${fHex(L.map(x => x % 2).join(''), L.map(x => x === 6 || x === 9))}<button class="fbtn" data-fp="yt"${fP.on ? ' disabled' : ''}>🪙 丟第 ${L.length + 1} 次</button></div>`;
  const b = L.map(x => x % 2).join(''), Y = FYI.find(y => y.b === b), ch = L.map(x => x === 6 || x === 9), b2 = L.map(x => (x === 6 ? 1 : x === 9 ? 0 : x % 2)).join(''), Y2 = FYI.find(y => y.b === b2), hx = (y, c) => `${fHex(y.b, c)}<div class="flab">第 ${y.i} 卦・上面是${FTRI[y.b.slice(3)][0]}，下面是${FTRI[y.b.slice(0, 3)][0]}</div><h3>${y.n}卦</h3><p class="ftag">${y.t}</p><p class="ftip">🎯 ${y.a}</p><button class="fbtn b2 fwide" data-yj="card:${y.i}:yi">🃏 看${y.n}卦的完整卡片</button>`;
  h += `<article class="fcard ftype">${hx(Y, ch)}</article>`; if (b2 !== b) h += `<article class="fcard ftype"><p class="fsub">紅色的線會變，變完以後是：</p>${hx(Y2)}</article>`;
  return h + '<div class="frow"><button class="fbtn b2" data-fp="yr">🔁 再問一次</button></div>' + fHow('為什麼有 64 卦？', '<p>一條線有兩種：連起來的「陽」和斷開的「陰」。六條線就有 2×2×2×2×2×2 = 64 種。電腦用的 0 和 1 也是這樣算的喔！</p><p>說明是我們用現代的話重新寫的，不是古書原文。</p>') + fFoot;
};
/* ---------- 擲筊、求籤 ---------- */
const fBeiSvg = f => `<span class="fbeiw"><svg viewBox="0 0 100 62" class="fbei"><path d="M5 12 Q50 78 95 12 Q88 59 50 59 Q12 59 5 12Z" fill="${f ? '#ffc9a8' : '#c8321f'}" stroke="#7d1a10" stroke-width="3"/>${f ? '<path d="M17 28 Q50 62 83 28" stroke="#d98d63" stroke-width="2" fill="none"/><path d="M22 36 Q50 64 78 36" stroke="#d98d63" stroke-width="2" fill="none"/>' : '<path d="M20 37 Q38 53 56 50" stroke="#ff9d8a" stroke-width="5" fill="none" stroke-linecap="round"/>'}</svg><small>${f ? '平面朝上' : '圓面朝上'}</small></span>`; // f：1 平的那面朝上
const FBEI = { 1: ['聖筊', '一平一圓：好，就這樣！'], 2: ['笑筊', '兩面都平：再想想，或換個方式問'], 0: ['陰筊', '兩面都圓：先等一等，現在不急'] };
FVIEW.bei = () => {
  const b = fP.b, n = fP.cnt = fP.cnt || [0, 0, 0], t = n[0] + n[1] + n[2], r = b ? b[0] + b[1] : -1; let h = fTop('🥠 擲筊求籤') + fpIntro('bei');
  h += `<div class="fcard fq"><p>${fP.lot != null && !fP.ok ? `抽到第 <b>${fP.lot + 1}</b> 籤！丟到「聖筊」才能打開。` : '心裡想一個「好不好」的問題，丟丟看。'}</p><div class="fbeis${fP.on ? ' ffl' : ''}">${fBeiSvg(b ? b[0] : 1)}${fBeiSvg(b ? b[1] : 0)}</div>${b && !fP.on ? `<h3>${FBEI[r][0]}</h3><p>${FBEI[r][1]}</p>` : '<h3>&nbsp;</h3>'}<div class="frow"><button class="fbtn" data-fp="b"${fP.on ? ' disabled' : ''}>🙏 丟筊杯</button><button class="fbtn b2" data-fp="lot"${fP.on ? ' disabled' : ''}>🎋 抽一支籤</button></div></div>`;
  if (fP.ok) { const [q, z, a] = FLOT[fP.lot]; h += `<article class="fcard flot"><div class="flab">第 ${fP.lot + 1} 籤</div><p class="fpoem">${q.replace(/([，。])/g, '$1<br>')}</p><p>${z}</p><p class="ftip">🎯 ${a}</p></article>`; }
  if (t) h += `<div class="fcard"><h3>機率小實驗：丟了 ${t} 次</h3><div class="fbars">${[[1, '聖筊', 50], [2, '笑筊', 25], [0, '陰筊', 25]].map(([k, z, p]) => `<div><span>${z}</span><i><u style="width:${n[k] / t * 100}%"></u></i><b>${n[k]} 次・${Math.round(n[k] / t * 100)}%</b></div>`).join('')}</div><button class="fbtn b2" data-fp="b100">⚡ 一口氣丟 100 次</button><p>丟越多次，越接近聖筊 50%、笑筊 25%、陰筊 25%。你看得出為什麼嗎？</p></div>`;
  return h + fHow('真的去廟裡要怎麼做？', '<p>先跟神明說自己是誰、想問什麼，雙手把筊杯捧好再輕輕放開。求籤要先抽籤，再擲筊確認。這裡的籤詩是我們自己寫的，跟廟裡的不一樣。</p>') + fFoot;
};
/* ---------- 星座好朋友 ---------- */
const FMAT = { '0-0': ['🔥🔥', '兩團火在一起超熱鬧，點子一來馬上衝。', '輪流當隊長，比較不會搶著說話。', '比賽跑步、一起排舞'], '0-1': ['🔥⛰️', '一個衝、一個穩，計畫會真的完成。', '衝的人等一下，穩的人快一步。', '一起露營或做菜'], '0-2': ['🔥🌬️', '風幫火燒得更旺，聊天停不下來。', '開心到忘記時間時，找人提醒一下。', '拍影片、辦小派對'], '0-3': ['🔥💧', '一個大聲、一個細心，剛好互相補上。', '說話慢一點，先問對方的感覺。', '一起畫故事、演戲'], '1-1': ['⛰️⛰️', '兩個人都可靠，約好就會做到。', '偶爾一起做一件從沒做過的事。', '種菜、拼大拼圖'], '1-2': ['⛰️🌬️', '一個想點子、一個做出來。', '點子先寫下來，再挑一個。', '做模型、整理祕密基地'], '1-3': ['⛰️💧', '水讓土地長出花，相處很舒服。', '心裡的話要說出來，不要只用猜的。', '烤餅乾、照顧動物'], '2-2': ['🌬️🌬️', '好奇心加倍，可以聊一整天。', '選一件事做完，再換下一件。', '玩猜謎、學外語'], '2-3': ['🌬️💧', '一個用想的、一個用感覺的，看事情更完整。', '開玩笑前，看看對方的表情。', '寫歌、編繪本'], '3-3': ['💧💧', '很懂對方的心情，不用說很多話。', '一起難過時，也要一起去走走。', '聽音樂、看海看魚'] };
FVIEW.match = () => {
  const a = fP.m0, b = fP.m1; let h = fTop('💞 星座好朋友') + fpIntro('match') + `<div class="fcard"><h3>${a == null ? '先選第一個星座' : b == null ? '再選第二個星座' : FSIGN[a].n + ' × ' + FSIGN[b].n}</h3><div class="fsigns">${Object.keys(FSIGN).map(i => `<button data-fp="m:${i}" aria-pressed="${+i === a || +i === b}"><i>${FSIGN[i].e}</i>${FSIGN[i].n.slice(0, 2)}</button>`).join('')}</div></div>`;
  if (a != null && b != null) { const x = [a % 4, b % 4].sort(), M = FMAT[x.join('-')]; h += `<article class="fcard ftype"><div class="fbig">${M[0]}</div><p class="ftag">${M[1]}</p><p class="ftip">💡 ${M[2]}</p><h4>🎯 一起可以玩</h4><p>${M[3]}</p><p>${fEn(FSIGN[a].en, FSIGN[a].n, FSIGN[a].e)} ${fEn(FSIGN[b].en, FSIGN[b].n, FSIGN[b].e)}</p><div class="frow"><button class="fbtn b2" data-fp="mr">🔁 換兩個</button></div></article>`; }
  return h + '<p class="ffoot">沒有「不合」的星座。能不能當好朋友，看的是你們怎麼對待彼此。</p>';
};
/* ---------- 五行小高手 ---------- */
const FSHENG = ['木頭可以生火', '火燒完變成灰，回到土裡', '土裡挖得到金屬', '金屬變冷會結出水珠', '水讓樹木長大'], FKE = ['樹根抓住泥土', '火能把金屬熔化', '土可以擋住水', '金屬斧頭能砍木頭', '水能把火滅掉'];
FVIEW.wu = () => {
  const n = fP.n || 0; let h = fTop('🌀 五行小高手') + fpIntro('wu'); if (!fP.q) fP.q = Array.from({ length: 8 }, (_, i) => [rnd(0, 4), i % 2]);
  const P = [0, 1, 2, 3, 4].map(i => { const t = (i * 72 - 90) * Math.PI / 180; return [110 + 78 * Math.cos(t), 105 + 78 * Math.sin(t)]; });
  const wheel = `<svg viewBox="0 0 220 210" class="fwu" aria-hidden="true"><circle cx="110" cy="105" r="78" fill="none" stroke="#8bc34a" stroke-width="4"/>${P.map((p, i) => { const q = P[(i + 2) % 5]; return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#ef9a9a" stroke-width="3" stroke-dasharray="6 5"/>`; }).join('')}${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="${FEL[i][3]}"/><text x="${p[0]}" y="${p[1] + 8}" text-anchor="middle" font-size="23">${FEL[i][1]}</text>`).join('')}</svg>`;
  if (n >= 8) return h + `<div class="fcard fq">${wheel}<h3>完成！答對 ${fP.s || 0} 題</h3><p>圓圈是「幫忙長大」，虛線是「管得住」。五個互相照顧、也互相提醒，才會平衡。</p><button class="fbtn b2" data-fp="wr">🔁 再玩一次</button></div>`;
  const [q, k] = fP.q[n], ans = k ? (q + 2) % 5 : (q + 1) % 5, tx = k ? FKE[q] : FSHENG[q];
  return h + `<div class="fcard fq"><small>第 ${n + 1} 題，共 8 題</small>${n < 2 || fP.hint ? wheel : ''}<h3>${FEL[q][1]} ${FEL[q][0]}${k ? '可以管住誰？' : '可以幫誰長大？'}</h3><div class="fels">${FEL.map((e, i) => i === q ? '' : `<button data-fp="w:${i}" style="--c:${e[3]}"${fP.done ? ' disabled' : ''} class="${fP.done && i === ans ? 'ok' : fP.w === i ? 'no' : ''}">${e[1]}<b>${e[0]}</b></button>`).join('')}</div>${fP.done ? `<p class="ftip">✅ ${tx}！</p><button class="fbtn" data-fp="wn">下一題</button>` : `${fP.w != null ? '<p>再想想看！</p>' : ''}<button class="fln" data-fp="wh">💡 看圖</button>`}</div>`;
};
/* ---------- 血型 ---------- */
FVIEW.blood = () => { const k = fP.k, b = k && FBLOOD[k]; return fTop('🩸 血型性格') + fpIntro('blood') + `<div class="fcard"><h3>選一個血型</h3><div class="fsigns b4">${Object.entries(FBLOOD).map(([x, v]) => `<button data-fp="bl:${x}" aria-pressed="${x === k}"><i>${v[0]}</i>${v[1]}</button>`).join('')}</div></div>${b ? `<article class="fcard ftype"><div class="fbig">${b[0]}</div><h3>${b[1]}</h3>${fEn(b[2], b[1], b[0])}<p>${b[3]}</p>${fTr(b[4].split(' '))}<p class="ftip">🔬 小偵探任務：問 5 個家人或朋友的血型和個性，看看說法準不準？</p></article>` : ''}` + fHow('血型真的會影響個性嗎？', '<p>這個說法從日本流行到台灣。研究的人比對過很多人的血型和性格，沒有找到清楚的關係。血型真正重要的地方，是輸血的時候要配對。</p>') + fFoot; };
/* ---------- 星空英文：聽聲音選圖 ---------- */
const FENG = () => Object.values(FSIGN).map(s => [s.en, s.e, s.n]).concat(Object.values(FANI).map(s => [s.en, s.e, s.n]), FEL.map(e => [e[2], e[1], e[0]]), Object.values(FPLANET).slice(0, 7).map(p => [p[2], p[0], p[1]]), Object.values(FTRAIT).map(t => [t[2], t[0], t[1]]));
const fDay = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }, fEarned = () => { const q = get('kg_fate_q', null); return q && q.d === fDay() ? q.n : 0; };
function fEngNew() { const pool = FENG(), sets = [pool.slice(0, 12), pool.slice(12, 24), pool.slice(24, 36), pool.slice(36)]; fP = { n: 0, s: 0, q: fShuf([0, 1, 2, 3, rnd(0, 3)]).map(g => { const c = fShuf(sets[g]).slice(0, 4); return { c, a: rnd(0, 3) }; }) }; }
FVIEW.eng = () => {
  if (!fP.q) fEngNew(); const n = fP.n; let h = fTop('🔤 星空英文') + fpIntro('eng');
  if (n >= 5) return h + `<div class="fcard fq"><h3>⭐ ${fP.s} / 5</h3><p>${fP.got ? `得到 ${fP.got} 金幣！` : fEarned() >= 5 ? '今天的金幣領完了，明天再來。' : '再聽一次，下次會更好。'}</p><button class="fbtn b2" data-fp="er">🔁 再玩一次</button></div>`;
  const q = fP.q[n], A = q.c[q.a]; return h + `<div class="fcard fq"><small>第 ${n + 1} 題，共 5 題・每天最多 5 金幣</small><h3>Listen and tap. ${fHear('Listen and tap.', '聽一聽，點對的圖', '👂')}</h3><button class="fbtn" data-fp="es">🔊 ${fP.done ? esc(A[0]) : '再聽一次'}</button><div class="fsigns b4">${q.c.map((x, i) => `<button data-fp="e:${i}"${fP.done ? ' disabled' : ''} class="${fP.done && i === q.a ? 'ok' : (fP.no || []).includes(i) ? 'no' : ''}"><i>${x[1]}</i>${fP.done || (fP.no || []).includes(i) ? `<small>${esc(x[0])}<br>${x[2]}</small>` : ''}</button>`).join('')}</div>${fP.done ? '<button class="fbtn" data-fp="en">下一題 ➡️</button>' : ''}</div>`;
};
const fEngSay = () => { const q = fP.q && fP.q[fP.n]; if (q) speak(q.c[q.a][0], fSayKey(q.c[q.a][0])); };

function fpClick(s) {
  const [a, x] = s.split(':'), R = () => fRender(true);
  if (a === 'mb') { S.tap(); fV = 'mb'; $('say').hidden = true; const s = +x === 7, qs = FMBQ.slice(0, FMBN).filter(z => !s || z[0] === 0); fpReset(); fP = { qs, s, a: [], i: 0, sw: FMBQ.map(() => rnd(0, 1)) }; return fRender(); }
  if (a === 'ma') { S.tap(); fP.a[fP.i++] = +x; if (!fP.s && fP.i === FMBN && fP.qs.length === FMBN) fP.qs = fMbMore(fP); if (fP.i === fP.qs.length) { fqDone(fP); S.win(); confetti(['🔋', '⭐', '🌈']); } return fRender(fP.i < fP.qs.length); }
  if (a === 'mt') { S.tap(); fP.t = fP.t === x ? null : x; return R(); }
  if (a === 'q') { S.tap(); fP.a = fP.a || []; fP.i = fP.i || 0; fP.a[fP.i++] = +x; if (fP.i === FB5Q.length) { S.win(); confetti(['🧩', '⭐']); } return fRender(fP.i < FB5Q.length); }
  if (a === 'qb') { S.tap(); fP.i--; if (fP.sw && fP.i < FMBN && fP.qs.length > FMBN) fP.qs = fP.qs.slice(0, FMBN); return R(); }
  if (a === 'qr' || a === 'tr' || a === 'yr' || a === 'wr' || a === 'mr') { S.tap(); fpReset(); return fRender(); }
  if (a === 't') { S.tap(); fP = { n: +x, op: [], deck: fShuf(FTAROT.map((_, i) => i)).map(i => ({ i, r: Math.random() < .3 })) }; return R(); }
  if (a === 'tp') { if (fP.op.includes(+x) || fP.op.length >= fP.n) return; S.ok(); fP.op.push(+x); R(); if (fP.op.length === fP.n) fpLater(() => { fP.show = 1; S.win(); fRender(); }, 1000); return; }
  if (a === 'yt') { if (fP.on) return; fP.on = 1; S.tap(); R(); return fpLater(() => { fP.on = 0; fP.c = [rnd(0, 1), rnd(0, 1), rnd(0, 1)]; fP.l.push(fP.c.reduce((p, c) => p + c + 2, 0)); S.ok(); if (fP.l.length === 6) { S.win(); return fRender(); } R(); }, 600); }
  if (a === 'b' || a === 'lot') {
    if (fP.on) return; S.tap(); if (a === 'lot') { fP.lot = rnd(0, FLOT.length - 1); fP.ok = 0; fP.b = null; return R(); }
    fP.on = 1; fP.b = null; R(); return fpLater(() => { fP.on = 0; fP.b = [rnd(0, 1), rnd(0, 1)]; const r = fP.b[0] + fP.b[1]; fP.cnt[r]++; if (r === 1) { S.win(); if (fP.lot != null && !fP.ok) { fP.ok = 1; confetti(['🎋', '✨']); } } else S.ok(); R(); }, 800);
  }
  if (a === 'b100') { S.ok(); for (let i = 0; i < 100; i++) fP.cnt[rnd(0, 1) + rnd(0, 1)]++; return R(); }
  if (a === 'm') { S.tap(); if (fP.m0 == null || fP.m1 != null) { fP = { m0: +x }; } else { fP.m1 = +x; S.win(); } return R(); }
  if (a === 'w') { const [q, k] = fP.q[fP.n || 0]; if (fP.done) return; if (+x === (q + (k ? 2 : 1)) % 5) { S.ok(); if (fP.w == null) fP.s = (fP.s || 0) + 1; fP.done = 1; } else { S.no(); fP.w = +x; } return R(); }
  if (a === 'wh') { S.tap(); fP.hint = 1; return R(); }
  if (a === 'wn') { S.tap(); fP.n = (fP.n || 0) + 1; fP.done = 0; fP.w = null; fP.hint = 0; if (fP.n >= 8) { S.win(); confetti(['🌳', '🔥', '🏔️', '⚙️', '💧']); } return R(); }
  if (a === 'bl') { S.tap(); fP.k = x; return R(); }
  if (a === 'es') return fEngSay();
  if (a === 'e') { const q = fP.q[fP.n]; if (fP.done) return; if (+x === q.a) { S.ok(); if (!(fP.no || []).length) fP.s++; fP.done = 1; } else { S.no(); fP.no = (fP.no || []).concat(+x); } return R(); }
  if (a === 'en') { fP.n++; fP.done = 0; fP.no = []; if (fP.n >= 5) { const had = fEarned(); fP.got = Math.max(0, Math.min(fP.s, 5 - had)); if (fP.got) { put('kg_fate_q', { d: fDay(), n: had + fP.got }); addLed('fate', { coin: fP.got }, '星空英文'); confetti(['💰', '⭐']); } S.win(); return R(); } R(); return fEngSay(); }
  if (a === 'er') { fEngNew(); R(); return fEngSay(); }
}

/* ---------- 上線前檢查、錄音清單 ---------- */
window.fateTest = {
  say: () => { const o = {}, add = en => { if (en) o[fSayKey(en)] = en; }; ['Fortune fun', 'Who am I?', 'Listen and tap.'].forEach(add); for (const x of FMBL) { add(x[4]); add(x[5]); } for (const k in FMBI) add(FMBI[k][6]); for (const D of [FGAN, FSIGN, FANI, FNUM, FNINE, FZW, FMB]) for (const k in D) { add(D[k].en); add(D[k].say); } for (const k in FHD) { add(FHD[k][3]); add(FHD[k][9]); } for (const k in FTRAIT) add(FTRAIT[k][2]); FEL.forEach(e => add(e[2])); for (const k in FPLANET) add(FPLANET[k][2]); FSTONE.forEach(s => { add(s[1]); add(s[4]); }); FTAROT.forEach(t => add(t[2])); for (const k in FB5) add(FB5[k][2]); for (const k in FBLOOD) add(FBLOOD[k][2]); YJO.forEach(k => add(YJT[k].en)); return o; },
  st: () => ({ v: fV, me: fMe, r: fR, p: fP, vote: fVote }), set: me => { fMe = Object.assign({ zi: 'late', solar: false, sex: '', f: fDef() }, me); fR = null; fTry = null; }, go: v => { fpReset(); fGoTo(v); }, views: () => Object.keys(FVIEW), E: FTE
};
