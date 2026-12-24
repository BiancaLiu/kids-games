/* 【jobs/more.js】工作好好玩：老師、導遊、工程師用的小關卡（上課、分披薩、改作業、台灣地圖、數人數）和「哪一種？」配對 */
/* 寫法跟 jobs/games.js 一樣（JBG.代號） */

/* 上課：讓每個人都說到話。有人一直舉手，也有人不敢舉手 */
JBG.klass = G => {
  const N = G.hard ? 8 : 6, T = G.hard ? 46 : 60, LK = [{ hs: 1, shirt: '#f48fb1', hair: '#6d4c41' }, { hs: 0, shirt: '#64b5f6' }, { hs: 2, shirt: '#aed581', hair: '#212121', skin: '#e0ac7e' }, { hs: 0, shirt: '#ffb74d', hair: '#5d4037', specs: 1 }, { hs: 1, shirt: '#9575cd', hair: '#212121' }, { hs: 0, shirt: '#4db6ac', hair: '#3e2723', skin: '#f2c49b' }, { hs: 2, shirt: '#ef9a9a', hair: '#795548' }, { hs: 1, shirt: '#fff176', hair: '#37342f', specs: 1 }];
  const K = shuffle(LK.slice(0, N)).map((m, i) => ({ m, said: 0, st: '', t: 0, shy: i < 2, eager: i > 1 && i < 4 })), pos = shuffle(K.map((_, i) => i)), say = shuffle(JB_CLASS.slice()); let t = 0, nx = .5, busy = 0, again = 0, late = 0, over = false, told = false, sn = 0;
  G.el.innerHTML = jbBg('class') + `<div class="jbbd"><b>✋</b> Who wants to try?</div><div class="jbkids n${N}">${pos.map(i => `<button data-kid="${i}"><u></u>${jbManSvg(K[i].m)}<em></em></button>`).join('')}</div><div class="jbcount">⭐ <b>0</b> / ${N} <span>⏰ <b>${T}</b></span></div>`;
  G.ctl.innerHTML = '<p class="jbnote">✋ 舉手的點他說話。🗣️ 聊天的、😢 難過的，也要點一下。<br>有人不敢舉手，直接點他，溫柔地請他說說看</p>';
  const c = G.el.querySelectorAll('.jbcount b'), bt = i => G.el.querySelector(`[data-kid="${i}"]`), n = () => K.filter(k => k.said).length;
  const pop = (i, tx, cl) => { const a = G.el.getBoundingClientRect(), r = bt(i).getBoundingClientRect(); jbPop(G.el, tx, Math.max(16, Math.min(84, (r.left + r.width / 2 - a.left) / a.width * 100)), (r.top - a.top) / a.height * 100 + 6, cl); };
  const paint = i => { const k = K[i], b = bt(i); b.querySelector('u').textContent = k.st; b.querySelector('em').textContent = k.said ? '⭐' : ''; b.classList.toggle('red', k.st === '😢'); };
  const fin = () => { over = true; const s = n(); jbWait(G.el, 900, () => (s < Math.ceil(N * .7) ? G.end({ fail: 1, msg: `只有 ${s} 個人說到話。帶實習老師的老師說：「別只看舉手的人，也看看安靜的孩子。」` }) : G.end({ stars: s === N && again + late < 3 ? 3 : s === N ? 2 : 1, msg: s === N ? '每個人都說到話了，連不敢舉手的同學也是！' : `有 ${s} 個人說到話，明天記得先問問還沒說的同學`, n: { '說到話的同學': s } }))); };
  K.forEach((k, i) => (bt(i).onclick = () => {
    if (over || busy > 0) return; const b = bt(i); busy = .9;
    if (k.st === '🗣️' || k.st === '😢') { const sad = k.st === '😢'; k.st = ''; S.ok(); pop(i, sad ? '謝謝老師' : '噓，專心了', 'ok'); if (sad) G.say('你蹲下來聽他說，他好多了'); paint(i); return; }
    if (k.said) { busy = .3; S.no(); again++; k.st = ''; paint(i); G.say('他已經說過了，把機會留給還沒說的同學'); return; }
    if (!k.st && !k.shy) { busy = .3; pop(i, '我還在想…'); return; }
    const w = say[sn++ % say.length]; k.said = 1; k.st = ''; S.ok(); paint(i); b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 900); jbEn(w[0]); G.word(w[0], w[1], '🙋'); pop(i, k.shy ? '我說說看！' : '輪到我了！', 'ok'); G.say(`${w[0]}（${w[1]}）${k.shy ? ' 他小聲說出來了，好勇敢！' : ''}`); c[0].textContent = n(); if (n() === N) fin();
  }));
  jbLoop(G.el, dt => {
    if (over) return false; if (busy > 0) busy -= dt; t += dt; nx -= dt; c[1].textContent = Math.max(0, Math.ceil(T - t)); if (t >= T) { fin(); return false; }
    K.forEach((k, i) => { if (!k.st) return; k.t -= dt; if (k.t <= 0) { if (k.st !== '✋') { late++; k.st = ''; pop(i, '……'); } else k.st = ''; paint(i); } });
    if (nx <= 0) {
      nx = (G.hard ? 1 : 1.5) + Math.random(); const fr = K.map((k, i) => i).filter(i => !K[i].st), r = Math.random(); let i = -1, st = '✋', life = 4.5;
      if (r < .16) { i = fr[rnd(0, fr.length - 1)]; st = '🗣️'; life = 7; } else if (r < .27 && !K.some(k => k.st === '😢')) { i = fr[rnd(0, fr.length - 1)]; st = '😢'; life = 7; }
      else { const w = fr.filter(q => !K[q].shy && !K[q].said), e = fr.filter(q => K[q].eager); const L = (Math.random() < .3 && e.length) || !w.length ? e : w; i = L.length ? L[rnd(0, L.length - 1)] : -1; }
      if (i >= 0) { K[i].st = st; K[i].t = life * (1 - G.tired * .2); paint(i); beep([[st === '😢' ? 420 : 620, .06]]); }
      if (!told && K.every(k => k.said || k.shy)) { told = true; G.say('還有同學沒有說話。他不敢舉手，點他，請他說說看'); }
    }
  });
  G.hint = () => { if (over || busy > 0) return null; let i = K.findIndex(k => k.st === '😢' || k.st === '🗣️'); if (i < 0) i = K.findIndex(k => !k.said && (k.shy || k.st === '✋')); return i < 0 ? null : { tap: bt(i) }; };
};

/* 分數：用披薩講給聽不懂的同學 */
const JB_FRAC = { '1/2': ['One half', '二分之一'], '1/3': ['One third', '三分之一'], '2/3': ['Two thirds', '三分之二'], '1/4': ['One quarter', '四分之一'], '3/4': ['Three quarters', '四分之三'], '5/6': ['Five sixths', '六分之五'], '3/8': ['Three eighths', '八分之三'], '5/8': ['Five eighths', '八分之五'] };
JBG.slices = G => {
  const L = G.hard ? shuffle([['5/6', 6], ['3/8', 8], ['5/8', 8], ['1/2', 8], ['3/4', 8], ['2/3', 6]]).slice(0, 4) : shuffle([['1/2', 2], ['3/4', 4], ['2/3', 3], ['1/4', 4], ['1/3', 3]]).slice(0, 3); let r = 0, bad = 0, on, busy = false; const K = [{ hs: 2, shirt: '#aed581', hair: '#212121' }, { hs: 0, shirt: '#64b5f6' }, { hs: 1, shirt: '#f48fb1' }, { hs: 0, shirt: '#ffb74d', specs: 1 }];
  const need = () => { const [a, b] = L[r][0].split('/').map(Number); return a * L[r][1] / b; };
  const sec = i => { const n = L[r][1], a = i / n * 6.2832 - 1.5708, b = (i + 1) / n * 6.2832 - 1.5708, R = 82, p = x => `${(246 + Math.cos(x) * R).toFixed(1)} ${(126 + Math.sin(x) * R).toFixed(1)}`; return `M246 126 L${p(a)} A${R} ${R} 0 ${n < 2 ? 1 : 0} 1 ${p(b)}Z`; };
  const draw = face => {
    const [k, n] = L[r], [en, zh] = JB_FRAC[k], [a, b] = k.split('/');
    G.el.innerHTML = jbBg('class') + `<div class="jbme">${jbManSvg(Object.assign({}, K[r % 4], { face }))}</div><button class="jbfrac" id="jbHr"><i>🔊</i><b>${en}</b>${G.hard ? '' : `<small>${zh}　<u>${a}</u>／<u>${b}</u></small>`}</button><svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" style="pointer-events:none"><circle cx="246" cy="126" r="92" fill="#fff"/><circle cx="246" cy="126" r="87" fill="#d99a4e"/>${Array.from({ length: n }, (_, i) => `<path class="jbsl8" data-z="${i}" role="button" aria-label="Slice ${i + 1}" d="${sec(i)}" fill="${on[i] ? '#ff7043' : '#ffe082'}" stroke="#a8662a" stroke-width="3" style="pointer-events:auto;cursor:pointer"/>`).join('')}</svg><div class="jbcount">🙋 <b>${r + 1}</b> / ${L.length}</div>`;
    jbQ(G.el, '#jbHr').onclick = () => jbEn(en); G.el.querySelectorAll('[data-z]').forEach(z => (z.onclick = () => { if (busy) return; const i = +z.dataset.z; on[i] = !on[i]; S.tap(); z.setAttribute('fill', on[i] ? '#ff7043' : '#ffe082'); }));
  };
  const start = () => { on = Array(L[r][1]).fill(false); busy = false; draw('sad'); G.say(G.o.do); jbEn(JB_FRAC[L[r][0]][0]); G.ctl.innerHTML = jbBtn('id="jbShow"', '👩‍🏫 Show the class <span class="zb">這樣就是，看黑板！</span>', 'jbbig green'); jbQ(G.ctl, '#jbShow').onclick = check; };
  const check = () => {
    if (busy) return; const m = on.filter(Boolean).length, [k, n] = L[r], [en, zh] = JB_FRAC[k]; if (!m) return G.say('先點披薩，塗上顏色');
    if (m !== need()) { bad++; S.no(); return G.say(G.hard && +k.split('/')[1] !== n ? `這個披薩切成 ${n} 片，${zh}是幾片？先想想一半是幾片` : `你塗了 ${m} 片。披薩切成 ${n} 片，${zh}要塗 ${need()} 片`); }
    busy = true; S.win(); draw('happy'); busy = true; G.word(en, zh, '🍕', true); G.say('同學說：「喔！我懂了！」'); confetti(['🍕', '💡']); jbWait(G.el, 1500, () => (++r < L.length ? start() : G.end({ stars: jbStars(-bad, 0, -2), msg: '同一件事，換一個方法講，大家就懂了！', n: { '教會的同學': L.length } })));
  };
  start();
  G.hint = () => { if (busy) return null; const m = on.filter(Boolean).length, q = need(); if (G.bad && !bad && m === 0) return { tap: G.el.querySelector('[data-z="0"]') }; if (G.bad && !bad && m === 1 && q !== 1) return { tap: jbQ(G.ctl, '#jbShow') }; if (m === q) return { tap: jbQ(G.ctl, '#jbShow') }; const i = on.findIndex(x => (m < q ? !x : x)); return { tap: G.el.querySelector(`[data-z="${i}"]`) }; };
};

/* 改作業：對的打勾，錯的請他訂正 */
JBG.mark = G => {
  const N = G.hard ? 14 : 8, L = [], W = shuffle(JB_SPELL.filter(w => G.hard || !w[4])); for (let i = 0; i < N; i++) { if (G.o.size) { const good = Math.random() < .55, d = (good ? rnd(-2, 2) : (Math.random() < .5 ? -1 : 1) * rnd(3, G.hard ? 4 : 9)) / 10; L.push({ q: `<u>${(10 + d).toFixed(1)}</u> mm`, ok: good, fix: '9.8 到 10.2 才合格' }); continue; } const ok = i % 5 < 3 ? Math.random() < .6 : Math.random() < .4; if (i % 2) { const w = W[(i >> 1) % W.length]; L.push({ q: `${w[0]} <u>${ok ? w[1] : w[2]}</u>`, zh: w[3], ok, fix: w[1], en: w[1], e: w[0] }); } else { const h = G.hard, a = rnd(h ? 4 : 3, 9), b = rnd(h ? 3 : 2, 9), v = h ? a * b : a + b, x = ok ? v : v + [1, -1, 10, 2][rnd(0, 3)]; L.push({ q: `${a} ${h ? '×' : '＋'} ${b} ＝ <u>${x}</u>`, ok, fix: `${a} ${h ? '×' : '＋'} ${b} ＝ ${v}` }); } }
  const Q = shuffle(L); let i = 0, good = 0, busy = false, t = 0; const pile = 24;
  G.el.innerHTML = jbBg(G.o.size ? G.o.bg || 'plant' : 'class', { late: 1 }) + `<div class="jbpile"></div><div class="jbbook"></div><div class="jbcount">${G.o.size ? '📏' : '📕'} <b>1</b> / ${N}${G.o.size ? ' <span>🎯 9.8～10.2</span>' : ''}</div>`;
  G.ctl.innerHTML = `<div class="jbtf"><button data-m="1">✅<b>${G.o.size ? 'Pass' : 'Correct'}</b><small>${G.o.size ? '合格' : '對了'}</small></button><button data-m="0">${G.o.size ? '⛔' : '✏️'}<b>${G.o.size ? 'Reject' : 'Try again'}</b><small>${G.o.size ? '不合格' : '要訂正'}</small></button></div>`;
  const next = () => { if (i >= N) return G.end({ stars: jbStars(good / N, .95, .7), msg: good === N ? (G.o.size ? '每一個都量得好仔細！' : '每一題都看得好仔細！') : `${G.o.size ? '量對' : '改對'} ${good} ${G.o.size ? '個' : '題'}。看到眼睛痠的時候，真的很容易看錯`, n: { [G.o.size ? '量過的零件' : '改好的作業（題）']: N } }); busy = false; const x = Q[i]; jbQ(G.el, '.jbbook').innerHTML = `<p class="${x.zh ? 'en' : ''}">${x.q}</p>${x.zh && !G.hard ? `<small>${x.zh}</small>` : ''}<i></i>`; jbQ(G.el, '.jbbook').className = 'jbbook in'; jbQ(G.el, '.jbcount b').textContent = i + 1; jbQ(G.el, '.jbpile').innerHTML = Array.from({ length: Math.ceil((N - i) / 2) }, (_, k) => `<i style="background:${['#ef9a9a', '#90caf9', '#a5d6a7', '#ffe082'][k % 4]}"></i>`).join(''); };
  const put = v => { if (busy || i >= N) return; busy = true; const x = Q[i], r = v === x.ok, b = jbQ(G.el, '.jbbook'); if (r) { good++; S.ok(); } else S.no(); jbQ(b, 'i').textContent = x.ok ? '✔' : '○'; b.classList.add(r ? 'yes' : 'nope'); if (x.en) { jbEn(x.en); G.word(x.en, x.zh, x.e, r); } if (G.o.size) { const w = x.ok ? 'Pass' : 'Reject'; jbEn(w); G.word(w, x.ok ? '合格' : '不合格', '📏'); }
    G.say(G.o.size ? (r ? '✅ 量得真準！' : '💡 ') + (r ? '' : x.fix) : r ? (x.ok ? '✅ 沒錯，寫對了' : `✅ 你看出來了！正確是 ${x.fix}`) : x.ok ? `💡 這題是對的：${x.fix}` : `💡 這題錯了，正確是 ${x.fix}`, !r); i++; jbWait(G.el, r ? 900 : 1900, next); };
  G.ctl.querySelectorAll('[data-m]').forEach(b => (b.onclick = () => put(b.dataset.m === '1'))); next();
  G.hint = () => (busy || i >= N ? null : { tap: G.ctl.querySelector(`[data-m="${(G.bad && i % 3 === 0) !== Q[i].ok ? 1 : 0}"]`) });
};

/* 台灣地圖：聽英文，點出地方，點對以後自動念介紹（先英文錄音；裝置有台灣中文聲音就再念中文），念完換下一題。G.o.ask：聽客人想做什麼 */
JBG.twmap = G => {
  const N = G.hard ? 7 : 5, L = shuffle(JB_SPOT.slice()).slice(0, N); let i = 0, bad = 0, miss = 0, busy = false; const en = x => (G.o.ask ? x[4] : x[1]);
  G.el.classList.add('tall'); const land = Object.entries(INTL_TWMAP).filter(([k]) => k !== '金門縣' && k !== '連江縣').map(([k, m], n) => `<path d="${m.d}" fill="${['#a5d6a7', '#c5e1a5', '#b2dfb0'][n % 3]}" stroke="#fff" stroke-width="1.6"/>`).join('');
  G.el.innerHTML = `<svg class="jbbg" viewBox="0 0 390 540" preserveAspectRatio="xMidYMid meet"><rect x="-600" y="-200" width="1600" height="1000" fill="#cfeefc"/>${land}</svg><div class="jbmap">${JB_SPOT.map((x, k) => { const [a, b] = inTwXY(x[3]); return `<button data-sp="${k}" class="${x[7] || ''}" style="left:${a / 3.9}%;top:${b / 5.4}%"><b>${x[0]}</b><small>${G.hard ? '' : x[2]}</small></button>`; }).join('')}</div><button class="jbask2" id="jbHr"></button><div class="jbcount">🚩 <b>1</b> / ${N}</div>`;
  G.ctl.innerHTML = '';
  const ask = () => { busy = false; miss = 0; const x = L[i]; jbQ(G.el, '#jbHr').classList.remove('tell'); jbQ(G.el, '#jbHr').innerHTML = `<i>🔊</i> <b>${esc(en(x))}</b>${G.hard ? '' : `<small>${G.o.ask ? x[5] : x[2]}</small>`}`; jbQ(G.el, '.jbcount b').textContent = i + 1; G.say(G.o.do); jbEn(en(x)); };
  let play = null; jbQ(G.el, '#jbHr').onclick = () => (play ? play() : jbEn(en(L[i])));
  const tell = x => { // 念介紹，念完（或按下一個）才換題
    let done = false, turn = 0, safe, end = null; const hr = jbQ(G.el, '#jbHr'), off = () => end && AU.removeEventListener('ended', end), nx = document.createElement('button');
    const go = () => { if (done) return; done = true; play = null; clearTimeout(safe); off(); if (!G.el.isConnected) return; nx.remove(); jbHush(); i < N ? ask() : fin(); };
    const wait = ms => { clearTimeout(safe); safe = setTimeout(go, ms); };
    play = () => { // 再點喇叭就重念一次
      if (done) return; const me = ++turn, ok = () => !done && me === turn && G.el.isConnected; off(); jbHush(); wait(16000); // 萬一沒有聲音，也會自己換題
      end = () => { off(); if (!ok()) return; if (jbTwV()) { wait(15000); jbZhSay(x[2] + '。' + x[6], () => ok() && wait(900)); } else wait(900); }; AU.addEventListener('ended', end); jbEn(x[8]);
    };
    hr.classList.add('tell'); hr.innerHTML = `<i>🔊</i> <b>${esc(x[8])}</b>`; nx.className = 'btn green small jbnx2'; nx.innerHTML = '➡️ Next <span class="zb">下一個</span>'; nx.onclick = () => { S.tap(); go(); }; G.el.appendChild(nx);
    wait(16000); jbWait(G.el, 450, play);
  };
  const fin = () => G.end({ stars: jbStars(-bad, -1, -4), msg: G.o.ask ? '客人想去的地方，你都帶他們到了！' : '台灣地圖記在你的腦袋裡了！', n: { '介紹的地方': N } });
  G.el.querySelectorAll('[data-sp]').forEach(b => (b.onclick = () => {
    if (busy) return; const x = JB_SPOT[+b.dataset.sp];
    if (x !== L[i]) { bad++; miss++; S.no(); b.classList.add('shake2'); setTimeout(() => b.classList.remove('shake2'), 400); G.say(`這裡是${x[2]}（${x[1]}）${miss > 1 ? `。${L[i][2]}在閃閃發亮的地方` : '，再找找看'}`); if (miss > 1) G.el.querySelector(`[data-sp="${JB_SPOT.indexOf(L[i])}"]`).classList.add('glow'); return; }
    busy = true; S.ok(); b.classList.remove('glow'); b.classList.add('ok'); b.querySelector('small').textContent = x[2]; G.word(x[1], x[2], x[0], !miss); G.say(`${x[1]} ${x[2]}：${x[6]}`); i++; tell(x);
  }));
  ask();
  G.hint = () => { const nb = jbQ(G.el, '.jbnx2'); if (nb && !window.__jbSlow) return { tap: nb }; if (busy || i >= N) return null; const k = JB_SPOT.indexOf(L[i]); return { tap: G.el.querySelector(`[data-sp="${G.bad && miss < 2 && i === 0 ? (k + 1) % JB_SPOT.length : k}"]`) }; };
};

/* 數人數：客人上車，一個都不能少 */
const JB_NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const jbBirdEn = n => `I can see ${JB_NUM[n].toLowerCase()} birds.`, jbBirdMis = m => (m ? `${JB_NUM[m]} ${m === 1 ? 'bird is' : 'birds are'} missing.` : 'All the birds are here!');
const jbNumEn = n => `${JB_NUM[n]} people are on the bus.`, jbMisEn = m => (m ? `${m === 1 ? 'One person is' : JB_NUM[m] + ' people are'} missing.` : 'Everyone is here!');
JBG.count = G => {
  const bd = G.o.birds, sayN = n => (bd ? jbBirdEn(n) : jbNumEn(n)), sayM = m => (bd ? jbBirdMis(m) : jbMisEn(m));
  const R = G.hard ? 3 : 2, ms = shuffle(G.hard ? [0, 1, 2, 3].slice(1) : [1, 2]); let r = 0, bad = 0, ans = null, all, on;
  const round = () => {
    all = G.hard ? rnd(9, 12) : rnd(6, 8); on = all - (r === R - 1 && G.hard ? 0 : ms[r]); ans = null;
    G.el.innerHTML = jbBg(bd ? 'zoo' : 'trip') + `<div class="jbbus${bd ? ' tree' : ''}">${bd ? '<b>🌳</b>' : ''}<svg${bd ? ' hidden' : ''} viewBox="0 0 220 110"><rect x="6" y="10" width="206" height="76" rx="14" fill="#26a69a"/><rect x="6" y="58" width="206" height="10" fill="#fff"/>${[62, 98, 134, 170].map(x => `<rect x="${x}" y="22" width="30" height="28" rx="5" fill="#d4f3ff"/>`).join('')}<rect x="18" y="20" width="32" height="64" rx="5" fill="#80cbc4" stroke="#fff" stroke-width="3"/><path d="M34 20 V84" stroke="#fff" stroke-width="2"/><circle cx="66" cy="88" r="14" fill="#37474f"/><circle cx="66" cy="88" r="5" fill="#cfd8dc"/><circle cx="172" cy="88" r="14" fill="#37474f"/><circle cx="172" cy="88" r="5" fill="#cfd8dc"/></svg></div><div class="jbwalk"></div><div class="jbcount">${bd ? `🐦 這裡一共養了 <b>${all}</b> 隻鳥` : `🧑‍🤝‍🧑 今天有 <b>${all}</b> 位客人`}</div>`;
    G.say(G.o.do); G.ctl.innerHTML = jbBtn('id="jbSt"', bd ? '👀 Start counting <span class="zb">開始數</span>' : '🚌 Open the door <span class="zb">開車門，開始數</span>', 'jbbig'); jbQ(G.ctl, '#jbSt').onclick = go;
  };
  const go = () => {
    S.tap(); G.ctl.innerHTML = `<p class="jbnote">👀 ${bd ? '飛過去一隻' : '上車一個'}，就在心裡數一個</p>`; const gap = G.hard ? 620 : 950, box = jbQ(G.el, '.jbwalk'); let k = 0;
    const one = () => { if (k >= on) return jbWait(G.el, 1300, ask); const p = document.createElement('div'); p.innerHTML = bd ? `<b>${['🐦', '🦜', '🕊️'][k % 3]}</b>` : jbManSvg(Object.assign({}, JB_CUST[k % 4], { shirt: ['#f48fb1', '#a1887f', '#64b5f6', '#aed581', '#ffb74d', '#9575cd'][k % 6] })); box.appendChild(p); k++; requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('go'))); beep([[360 + k * 20, .05]]); setTimeout(() => p.remove(), 1500); jbWait(G.el, gap * (.8 + Math.random() * .4), one); }; one();
  };
  const opts = (op, f, a, cb) => { ans = a; G.ctl.innerHTML = `<div class="row jbmid">${op.map(x => jbBtn(`data-n="${x}"`, f(x), 'ghost')).join('')}</div>`; G.ctl.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => { if (+b.dataset.n === a) { ans = null; S.ok(); cb(); } else { bad++; S.no(); b.disabled = true; } })); };
  const ask = () => { G.say(bd ? '你數到幾隻？' : '車上有幾個人？'); opts(shuffle([on, on + 1, on - 1]), x => x + (bd ? ' 隻' : ' 人'), on, () => { const e = sayN(on), m = all - on; jbEn(e); G.word(e, bd ? `我看到 ${on} 隻鳥` : `有 ${on} 個人在車上`, bd ? '🐦' : '🚌'); G.say(`${e} 一共要有 ${all} ${bd ? '隻，少了幾隻' : '位，少了幾位'}？`); opts([0, 1, 2, 3], x => (x ? `少 ${x} ${bd ? '隻' : '位'}` : '都到了'), m, () => { const s = sayM(m); jbEn(s); G.word(s, m ? `少了 ${m} ${bd ? '隻鳥' : '個人'}` : '都到齊了', '🔎'); G.say(bd ? (m ? `${s} 你仔細找，原來躲在樹葉後面睡覺！` : `${s} 牠們都很健康！`) : m ? `${s} 你打電話找到了，他們在廁所排隊，人到齊才開車！` : `${s} 人都到齊了，出發！`); G.ctl.innerHTML = ''; confetti([bd ? '🐦' : '🚌', '🙌']); jbWait(G.el, 2400, () => (++r < R ? round() : G.end({ stars: jbStars(-bad, 0, -2), msg: bd ? '每一隻都找到了！保育員每天要數好幾次' : '一個都沒有少！導遊每次開車前都要數一遍', n: { [bd ? '點名（次）' : '數人數（次）']: R } }))); }); }); };
  round();
  G.hint = () => { const s = jbQ(G.ctl, '#jbSt'); if (s) return { tap: s }; if (ans == null) return null; const w = G.bad && !bad && G.ctl.querySelector(`[data-n]:not([data-n="${ans}"])`), b = w || G.ctl.querySelector(`[data-n="${ans}"]`); return b ? { tap: b } : null; };
};

/* ---------- 「哪一種？」配對：同一個職業有很多種，誰最適合幫忙 ---------- */
let jbMx = null;
const jbMixJob = c => JB_IND.flatMap(I => I[5].map(j => [I, j])).find(x => x[1][0] === c);
function jbMixStart(c) { const K = jbMixJob(c)[1][5].kinds; jbMx = { c, L: shuffle(JB_MIX[c].map((x, i) => [i, ...x])).slice(0, 6), i: 0, ok: 0, pick: -1, first: true, op: null }; jbMx.K = K; }
function jbMixHtml(c) {
  if (!jbMx || jbMx.c !== c) jbMixStart(c); const M = jbMx, [I, j] = jbMixJob(c), top = jbTop(`🧩 Which one? <span class="zh">哪一種${j[2]}？</span>`, 'ind:' + I[0]);
  if (M.i >= M.L.length) return top + `<div class="card jbempty"><p>${M.ok === M.L.length ? '🏆' : '👏'}</p><h3>${M.ok} / ${M.L.length} <span class="zh">一次就選對</span></h3><p>同樣叫「${j[2]}」，做的事和要準備的都不一樣。你最想認識哪一種？</p><div class="row jbmid">${jbBtn(`data-jb="mixr:${c}"`, '🔁 Again <span class="zh">再玩一次</span>', 'ghost')}${jbBtn(`data-jb="ind:${I[0]}"`, '👀 Look at jobs <span class="zh">回去看職缺</span>', 'green')}</div></div>`;
  const [k, e, zh, en] = M.L[M.i], done = M.pick === k; if (!M.op) { M.op = jbHard() || M.K.length < 4 ? M.K.map((_, i) => i) : shuffle([k, ...shuffle(M.K.map((_, i) => i).filter(i => i !== k)).slice(0, 2)]); }
  return top + `<div class="card jbmixq"><p class="jbdots2">${M.L.map((_, i) => `<i class="${i < M.i ? 'ok' : i === M.i ? 'on' : ''}"></i>`).join('')}</p><b>${e}</b><button data-asay="${jbEk(en)}" data-en="${esc(en)}">🔊 ${esc(en)}</button>${jbHard() && !done ? '' : `<p>${zh}</p>`}</div><p class="lead">Who can help?<span class="zb">誰最適合幫忙？</span></p><div class="jbopts">${M.op.map(i => { const q = M.K[i]; return `<button data-jb="mixa:${i}" class="${M.pick === i ? (i === k ? 'gd' : 'bad') : ''}"><b>${q[0]}</b><span>${esc(q[2])}<small>${q[1]}${done || M.pick === i ? '：' + q[3] : ''}</small></span></button>`; }).join('')}</div>${done ? `<div class="row jbmid" style="margin-top:10px">${jbBtn('data-jb="mixn"', '➡️ Next <span class="zb">下一題</span>', 'green')}</div>` : ''}`;
}
function jbMixAct(a, x) {
  const M = jbMx; if (a === 'mixr') { jbMx = null; jbView = 'mix:' + x; jbRender(); return; } if (!M) return;
  if (a === 'mixa') { const k = M.L[M.i][0]; if (M.pick === k) return; M.pick = +x; if (+x === k) { if (M.first) M.ok++; S.ok(); } else { M.first = false; S.no(); } speak(M.K[+x][2], `jb_k_${M.c}_${x}`); jbRender(true); }
  if (a === 'mixn') { M.i++; M.pick = -1; M.first = true; M.op = null; if (M.i >= M.L.length) { S.win(); confetti(['🧩', '⭐']); } jbRender(); if (M.i < M.L.length) jbEn(M.L[M.i][3]); }
}
JBG.mark.say = t => (t.size ? ['Pass', 'Reject'] : []);
JBG.count.say = t => (t.birds ? [0, 1, 2, 3].map(jbBirdMis).concat([4, 5, 6, 7, 8, 9, 10, 11, 12].map(jbBirdEn)) : []); // 沒有鳥的數人數，句子在 jobs.js 的 say()
