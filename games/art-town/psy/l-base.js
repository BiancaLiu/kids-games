/* 【psy/l-base.js】心理學好好玩・先認識：心理學是什麼（卡片把戲、分分看、按燈、為什麼要試很多次、研究員的約定） */
/* 小卡片：s 形狀 heart star circle square moon tri */
const psShape = (s, c) => `<g fill="${c}" ${PST}>${{ heart: '<path d="M0 16C-24 0-20-18-8-18Q-1-18 0-9Q1-18 8-18C20-18 24 0 0 16Z"/>', star: '<path d="M0-20L6-7L20-5L9 5L12 19L0 12L-12 19L-9 5L-20-5L-6-7Z"/>', circle: '<circle r="17"/>', square: '<rect x="-16" y="-16" width="32" height="32" rx="3"/>', moon: '<path d="M6-19A19 19 0 1 0 15 13A16 16 0 0 1 6-19Z"/>', tri: '<path d="M0-19L19 15H-19Z"/>' }[s]}</g>`;
const PSCC = { r: '#e8503a', b: '#2f78c8', g: '#39a05e', y: '#ffc93c', p: '#8d6fd1', o: '#f28a2e' };
const psCards = (L, cls = '') => `<div class="pscards ${cls}">${L.map(([s, c], i) => `<span style="--i:${i}"><svg viewBox="-34 -46 68 92" aria-hidden="true">${psShape(s, PSCC[c])}</svg></span>`).join('')}</div>`;
const PSCA = [['heart', 'r'], ['star', 'b'], ['circle', 'g'], ['square', 'y'], ['moon', 'p'], ['tri', 'o']], PSCB = [['heart', 'b'], ['star', 'g'], ['circle', 'y'], ['square', 'p'], ['moon', 'r']];
PSL.base = {
  T: {
    q: '心理學是讀心術嗎？先來玩一個小把戲。',
    m1: '你好，我是問問。我會讀心術喔！不相信嗎？來試試看。',
    m2: '在心裡選一張卡片。不要說出來，也不要用手指。記住它的顏色和形狀。',
    m3: '好，我來讀你的心。',
    m4: '我把你選的那一張拿走了！看看它還在不在？', m4a: '真的不見了！', m4b: '好像還在',
    m5: '其實我沒有讀到你的心。上面是剛才的六張，下面是後來的五張。你看，全部都換掉了！',
    m6: '你只專心記自己選的那一張，所以沒發現其他的也換了。',
    m7: '心理學不是讀心術。心理學家看一眼，也不知道你在想什麼。想知道，就要做實驗。',
    s0: '哪些問題，是心理學會研究的？一題一題選選看。', sy: '是心理學', sn: '是別的科學',
    s1: '為什麼有些事，一下子就忘記了？', s2: '星星離我們有多遠？', s3: '朋友難過的時候，我們怎麼看得出來？', s4: '恐龍吃什麼？', s5: '為什麼看到大家排隊，我也想跟著排？', s6: '鐵為什麼會生鏽？',
    s1y: '對！忘記，是腦袋裡發生的事。', s2y: '對！這是天文學的問題。', s3y: '對！感覺和表情，心理學都會研究。', s4y: '對！研究恐龍的，是古生物學。', s5y: '對！別人怎麼影響我們，也是心理學。', s6y: '對！這是化學的問題。',
    sno: '想一想，這個問題是在問人的心嗎？',
    s9: '心理學研究三件事：人怎麼想，怎麼感覺，怎麼做。',
    r1: '第一個小實驗來了！燈一亮，就馬上按它。一共五次。', r2: '太早了，燈還沒亮。這一次重來。', r0: '準備好，看著燈。',
    r3: '這是你五次的結果。線越短，就是按得越快。', r4: '每一次都不太一樣，對不對？有時候分心了，有時候剛好準備好了。',
    r5: '只試一次，可能剛好特別快，也可能剛好特別慢。所以研究員會試很多次，再看平均。平均，就是把快的和慢的拉平。',
    r6: '一八七九年，德國的馮特在大學裡開了一間心理學實驗室。很多人把這一年，當作心理學的生日。他們也量過，人的反應要花多少時間。',
    v0: '研究員做實驗，要遵守四個約定。一個一個按，跟我一起答應。',
    v1: '先問對方：你願意一起玩實驗嗎？', v2: '對方不想玩了，隨時可以停。', v3: '不拿結果笑別人。', v4: '看到什麼就記什麼，不假裝。',
    v9: '太好了！從現在開始，你就是小小研究員。',
    q1: '妹妹玩到一半，說她不想玩了。怎麼辦？', q1a: '馬上停下來，跟她說謝謝', q1b: '叫她一定要做完', q1c: '笑她很膽小', y1: '對！不想玩，隨時可以停。', n1: '想想剛剛的第二個約定。',
    q2: '心理學家怎麼知道，人是怎麼想的？', q2a: '做實驗，看看很多人怎麼做', q2b: '看一眼就知道', q2c: '用水晶球看', y2: '對！找很多人來試，再看結果。', n2: '問問剛剛的讀心術，是真的嗎？',
    card: '心理學研究人怎麼想、怎麼感覺、怎麼做。我們不讀心，我們做實驗。',
    home: '用六張卡片，把讀心術變給家人看。變完了，記得告訴他祕密。'
  },
  art: () => psPic(`${psBrain(112, 172, 1.5)}${psG(250, 188, 1.35, psWen('smile'))}${psTx(58, 58, '?', 44, { c: '#ff6f52' })}${psTx(184, 48, '?', 30, { c: '#2f9c8c' })}`, '問問和一顆大大的腦袋'),
  st: [
    { i: '🔮', n: '讀心術', run: async x => {
      await x.card({ b: 'm1', m: 'love', pic: psPic(`<path d="M0 160H360V200H0Z" fill="#b9ded6"/>${psG(180, 186, 1.5, psWen('love'))}<g fill="#ffc93c" ${PST}><path d="M70 50l5 12l13 1l-10 8l3 13l-11-7l-11 7l3-13l-10-8l13-1z"/><path d="M292 66l4 10l11 1l-8 7l2 11l-9-6l-9 6l2-11l-8-7l11-1z"/></g>`, '問問說他會讀心術'), btn: '試試看 ▶' });
      await x.card({ h: psCards(PSCA), p: 'm2', btn: '我選好了 ▶' });
      x.put(x.bub('m3', 'sleep') + `<div class="psfig">${psPic(`<g class="psthrob">${psBrain(180, 160, 1.7)}</g>`, '正在讀心')}</div>`); await x.wait(2600); if (x.dead()) return;
      const a = await x.pick({ h: psCards(PSCB, 'five'), b: 'm4', m: 'love', o: ['m4a', 'm4b'], two: 1 }); x.D.a = a;
      await x.card({ h: `<div class="pscmp"><b>剛才</b>${psCards(PSCA, 'sm')}<b>後來</b>${psCards(PSCB, 'sm five')}</div>`, p: ['m5', 'm6'] });
      await x.card({ b: 'm7', pic: psPic(`${psG(100, 186, 1.2, psWen('smile'))}<g transform="translate(236 116)"><circle r="52" fill="#d9c9f2" ${PST}/><path d="M-32 58H32L22 44H-22Z" fill="#a9713f" ${PST}/><path d="M-58-58L58 62" stroke="#e8503a" stroke-width="12" stroke-linecap="round"/></g>`, '不是水晶球'), btn: '下一關 ▶' });
    } },
    { i: '🧺', n: '分分看', run: async x => {
      const Q = [['s1', 1, '🔑'], ['s2', 0, '⭐'], ['s3', 1, '😢'], ['s4', 0, '🦕'], ['s5', 1, '🚶'], ['s6', 0, '🔩']];
      for (let i = 0; i < Q.length; i++) { const [k, yes, ic] = Q[i]; x.put(`${i ? '' : x.bub('s0')}<div class="psbox psq1"><i>${ic}</i>${x.p(k, null, 'psbigp')}</div><div class="psopt two"><button data-a="1"><i>🧠</i><span data-k="sy">是心理學</span></button><button data-a="0"><i>🔭</i><span data-k="sn">是別的科學</span></button></div><div id="psSay"></div>`);
        await x.tap('[data-a]', b => { if (+b.dataset.a !== yes) { S.no(); b.disabled = true; $('psSay').innerHTML = x.bub('sno', 'think'); x.hush(); x.read(); return; } b.classList.add('ok'); S.ok(); return 1; }, yes ? 0 : 1); $('psSay').innerHTML = x.bub(k + 'y', 'love'); x.read(); x.show($('psSay')); await x.next(i < 5 ? '下一個 ▶' : '全部分好了 ▶'); }
      await x.card({ h: `<div class="ps3"><div><i>💭</i><b>怎麼想</b></div><div><i>💗</i><b>怎麼感覺</b></div><div><i>🏃</i><b>怎麼做</b></div></div>`, b: 's9', m: 'love', btn: '下一關 ▶' });
    } },
    { i: '💡', n: '按燈', run: async x => {
      await x.card({ b: 'r1', pic: psPic(psLamp(180, 176, 1.8, 1), '亮起來的燈'), btn: '開始' }); const R = [];
      while (R.length < 5) {
        x.put(`<p class="pscnt">第 ${R.length + 1} 次，一共 5 次</p><button class="pslampb" id="psLb" aria-label="燈">${psPic(psLamp(180, 184, 1.9, 0), '還沒亮的燈')}</button><div id="psSay">${x.p('r0', null, 'psc')}</div>`); const B = $('psLb'); await x.wait(500);
        const t = await new Promise(res => { let on = 0, t0 = 0; const i = setTimeout(() => { if (x.dead()) return; B.innerHTML = psPic(psLamp(180, 184, 1.9, 1), '燈亮了', 360, 200, '#fff3c4'); requestAnimationFrame(() => { t0 = performance.now(); on = 1; setTimeout(() => { if (on) x.hint = () => B; }, 130); }); }, rnd(1400, 3400)); x.on(() => clearTimeout(i)); B.onpointerdown = e => { e.preventDefault(); clearTimeout(i); B.onpointerdown = null; x.hush(); res(on ? performance.now() - t0 : -1); }; });
        if (t < 90) { S.no(); $('psSay').innerHTML = x.bub('r2', 'wow'); x.read(); await x.next('再試一次'); continue; } R.push(t); S.tap(); $('psSay').innerHTML = `<p class="psc psbignum">${(t / 1000).toFixed(2)} 秒</p>`; await x.wait(900); if (x.dead()) return;
      }
      x.me('base', { rt: R.map(Math.round) });
    } },
    { i: '📊', n: '看結果', run: async x => {
      const R = (x.me('base') || {}).rt || [420, 380, 510, 350, 400], av = R.reduce((a, b) => a + b) / R.length, B = o => x.bars(R.map((t, i) => [`第 ${i + 1} 次`, t, null, (t / 1000).toFixed(2) + ' 秒']).concat(o ? [['平均', av, '#ff6f52', (av / 1000).toFixed(2) + ' 秒']] : []), { max: Math.max(...R) });
      await x.card({ h: B(0), p: ['r3', 'r4'] }); await x.card({ h: B(1), p: 'r5' });
      await x.card({ pic: psPic(`<path d="M0 158H360V200H0Z" fill="#cdb089"/><path d="M36 158V96H186V158" fill="#b98448" ${PST}/><path d="M28 96H194" stroke="${PI}" stroke-width="9" stroke-linecap="round"/><g transform="translate(110 92)"><rect x="-34" y="-20" width="68" height="20" rx="4" fill="#9aa7bb" ${PST}/><circle cx="0" cy="-42" r="24" fill="#fff" ${PST}/><path d="M0-42V-58M0-42L10-36" ${PST}/></g>${psKid({ x: 252, y: 188, k: 1.15, h: 'dad', c: '#4a5575', g: '#6b5a4a', gl: 1, a: 'point', flip: 1, z: `<path d="M-12-68Q0-74 12-68Q12-50 0-46Q-12-50-12-68Z" fill="#6b5a4a" ${PST}/>` })}${psTx(316, 40, '1879', 26)}`, '馮特的心理學實驗室', 360, 200, '#f3ead8'), p: 'r6', btn: '下一關 ▶' });
    } },
    { i: '🤝', n: '四個約定', run: async x => {
      x.put(x.bub('v0') + `<div class="psvow">${['v1', 'v2', 'v3', 'v4'].map((k, i) => `<button data-v="${i}"><i>${['🙋', '✋', '🤐', '✏️'][i]}</i><span data-k="${k}">${x.s(k)}</span><u>我答應</u></button>`).join('')}</div>`); let n = 0;
      await x.tap('[data-v]', b => { b.classList.add('ok'); b.disabled = true; b.querySelector('u').textContent = '✓ 答應了'; S.ok(); if (++n === 4) return x.wait(500).then(() => 1); });
      await x.card({ b: 'v9', m: 'love', pic: psPic(`${psG(110, 188, 1.3, psWen('love'))}${psF('an', { x: 230, y: 186, k: 1.15, a: 'wave', f: 'laugh' })}`, '問問和小研究員') });
      await x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y1', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y2', n: 'n2' }]);
    } }
  ],
  more: [['給大人：這一課的來源', '<p>一八七九年馮特（Wilhelm Wundt）在德國萊比錫大學的實驗室，常被當作心理學成為獨立科學的起點，但也有人主張更早的研究才算（Scientific American〈The birth of experimental psychology〉）。</p><p>卡片把戲是魔術裡常見的手法：換掉所有的卡片，但觀眾只記得自己那一張。</p><p>按燈量到的時間包含手機螢幕和觸控的延遲，不能拿來跟別的裝置或別的孩子比。</p>']]
};
