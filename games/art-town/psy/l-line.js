/* 【psy/l-line.js】心理學好好玩・第一站：眼睛會騙你（兩條線調到一樣長、拿尺量、圓圈的圖） */
/* 一條線加兩端的箭頭：d = 1 往外開（看起來比較長）、-1 往內（看起來比較短）、0 沒有箭頭 */
const psML = (cx, y, L, d, c = PI) => { const a = cx - L / 2, b = cx + L / 2, w = 22; return `<g stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M${a} ${y}H${b}"/>${d ? `<path d="M${a - d * w} ${y - w}L${a} ${y}L${a - d * w} ${y + w}M${b + d * w} ${y - w}L${b} ${y}L${b + d * w} ${y + w}"/>` : ''}</g>`; };
const psEbb = (o = 1) => { const ring = (cx, cy, n, R, r) => Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2 - Math.PI / 2; return `<circle cx="${(cx + R * Math.cos(t)).toFixed(1)}" cy="${(cy + R * Math.sin(t)).toFixed(1)}" r="${r}" fill="#8fb7d9" ${PST} stroke-width="2.4"/>`; }).join(''); return psPic(`<g class="psfade" style="opacity:${o}">${ring(98, 100, 6, 62, 25)}${ring(268, 100, 8, 32, 8)}</g><circle cx="98" cy="100" r="20" fill="#f28a2e" ${PST}/><circle cx="268" cy="100" r="20" fill="#f28a2e" ${PST}/>`, '兩個橘色的圓', 360, 200, '#fff'); };
PSL.line = {
  T: {
    q: '看起來比較長，就真的比較長嗎？',
    a1: '看這兩條橫線，先不要管箭頭。你覺得哪一條比較長？', a1a: '上面那條', a1b: '下面那條', a1c: '一樣長', a2: '記住你的答案。先不說對不對，等一下你自己量。',
    b1: '換你來調！按加號會變長，按減號會變短。調到你覺得兩條橫線一樣長。', b2: '很好，再調一次。這次從不一樣的長度開始。',
    r0: '來量量看！把箭頭拿掉，再放上尺。',
    r1: '你把下面那條調得比較長。因為你的眼睛覺得它短短的，想幫它加長。大部分的人都會這樣。', r2: '你調得好接近！這次你沒有被騙太多。', r3: '你把下面那條調得比較短。這跟大部分的人不一樣。沒關係，做實驗常常會遇到。',
    r4: '一開始的那兩條，其實一樣長。按下面的按鈕，把箭頭拿掉，再放回去看看。', r5: '明明知道一樣長，箭頭一放回去，是不是又覺得不一樣了？',
    y1: '眼睛看到線的時候，腦袋也會看旁邊的箭頭，一起猜這條線有多長。', y2: '平常這樣猜很好用，又快，又常常猜對。可是遇到特別的圖，就會猜錯。',
    y3: '這張圖是德國人繆勒萊爾，在一八八九年畫出來的。為什麼會這樣？科學家有好幾種說法，到現在還在討論。',
    c1: '再看一張。中間兩個橘色的圓，哪一個比較大？', c1a: '左邊', c1b: '右邊', c1c: '一樣大', c2: '把旁邊的圓拿掉，你看，一樣大！旁邊的東西，會改變你的感覺。',
    c3: '還有一件有趣的事。大部分的研究發現，線條的圖，年紀小的孩子比較容易被騙。圓圈的圖反過來，大一點的孩子比較容易被騙。不過做法不一樣，結果也會不一樣。',
    q1: '你覺得自己的果汁比較少。怎麼知道是不是真的？', q1a: '倒進兩個一樣的杯子，比比看', q1b: '看起來少，就一定是少', q1c: '誰說得大聲，誰就對', y11: '對！高高瘦瘦的杯子，看起來會比較多。換成一樣的杯子，才公平。', n1: '眼睛會騙人喔。有沒有更準的方法？',
    q2: '知道了祕密，再看一次那兩條線，會怎麼樣？', q2a: '還是會覺得不一樣長', q2b: '馬上看起來就一樣長', y21: '對！知道歸知道，看起來還是會被騙。所以要用尺量。', n2: '想想看，剛剛你把箭頭放回去的時候，感覺怎麼樣？',
    card: '眼睛看到的，有一部分是腦袋猜的。重要的事，要量一量才知道。',
    home: '在紙上畫兩條一樣長的線。一條的箭頭往外開，一條的箭頭往裡面收。問家人哪一條長，再用尺量給他看。'
  },
  art: () => psPic(`${psML(180, 62, 170, 1)}${psML(180, 134, 170, -1)}${psG(318, 192, .7, psWen('think'))}`, '兩條一樣長的線', 360, 200, '#fff8e3'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { const a = await x.pick({ pic: psPic(psML(180, 58, 180, 1) + psML(180, 142, 180, -1), '兩條橫線', 360, 200, '#fff'), p: 'a1', o: ['a1a', 'a1b', 'a1c'] }); x.me('line', { g: a }); await x.card({ b: 'a2', m: 'smile', pic: psPic(psRul(60, 90, 240, 24), '一把尺', 360, 200), btn: '下一關 ▶' }); } },
    { i: '🎚️', n: '調一調', run: async x => {
      const R = [], ST = psShuf([[128, 138], [226, 236], [140, 150]]);
      for (let i = 0; i < 3; i++) { let L = rnd(...ST[i]); x.put(`<p class="pscnt">第 ${i + 1} 次，一共 3 次</p>${i < 2 ? x.bub(i ? 'b2' : 'b1') : ''}<div class="psfig" id="psFg"></div><div class="psadj"><button data-d="-8" aria-label="變短很多">－－</button><button data-d="-2" aria-label="變短一點">－</button><button data-d="2" aria-label="變長一點">＋</button><button data-d="8" aria-label="變長很多">＋＋</button></div>`);
        const dr = () => { $('psFg').innerHTML = psPic(psML(180, 58, 180, 1) + psML(180, 142, L, -1, '#d8472f'), '調整下面那條線', 360, 200, '#fff'); }; dr(); x.ev(document.querySelector('.psadj'), 'click', e => { const b = e.target.closest('[data-d]'); if (!b) return; e.stopPropagation(); L = Math.max(90, Math.min(290, L + +b.dataset.d)); beep([[240 + L, .05]]); dr(); });
        await x.next('我覺得一樣長了 ▶'); R.push(L); }
      const m = x.me('line') || {}; m.l = R; x.me('line', m);
    } },
    { i: '📏', n: '量一量', run: async x => {
      const R = (x.me('line') || {}).l || [196, 190, 200], av = R.reduce((a, b) => a + b) / R.length, df = av / 180 - 1, L = Math.round(av);
      x.put(x.bub('r0', 'wow') + `<div class="psfig" id="psFg">${psPic(psML(180, 58, 180, 1) + psML(180, 142, L, -1, '#d8472f'), '你調的線', 360, 200, '#fff')}</div>`); await x.next('放上尺 ▶');
      const X0 = 60, u = 10; await x.card({ pic: psPic(`<path d="M${X0} 52H${X0 + 180}" stroke="${PI}" stroke-width="6" stroke-linecap="round"/><path d="M${X0} 92H${X0 + L}" stroke="#d8472f" stroke-width="6" stroke-linecap="round"/><path d="M${X0 + 180} 40V130" stroke="#2f9c8c" stroke-width="3" stroke-dasharray="6 6"/>${psRul(X0, 124, 260, 26)}${psTx(30, 58, '上', 18)}${psTx(30, 98, '下', 18, { c: '#d8472f' })}${psTx(180, 184, `上面 18 格，下面 ${(L / u).toFixed(1)} 格`, 19)}`, '用尺量兩條線', 360, 200, '#fff'), b: df > .03 ? 'r1' : df < -.03 ? 'r3' : 'r2', m: 'love' });
      let on = 1, n = 0; x.put(`<div class="psbox">${x.p('r4')}</div><div class="psfig" id="psFg"></div><div id="psSay"></div>`); const dr = () => { $('psFg').innerHTML = psPic(psML(180, 58, 180, on) + psML(180, 142, 180, -on) + (on ? '' : `<path d="M90 30V170M270 30V170" stroke="#2f9c8c" stroke-width="3" stroke-dasharray="6 6"/>`), '兩條橫線', 360, 200, '#fff'); }; dr();
      for (;;) { const c = await x.next(n < 2 ? (on ? '拿掉箭頭' : '放回箭頭') : '下一關 ▶', n < 2 ? '' : on ? '拿掉箭頭' : '放回箭頭'); if (n >= 2 && !c) break; on = 1 - on; n++; dr(); if (n === 2) { $('psSay').innerHTML = x.bub('r5', 'think'); x.read(); } }
    } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ pic: psPic(`${psBrain(252, 180, 1.35)}<g transform="translate(92 96)"><path d="M-62 0Q0-52 62 0Q0 52-62 0Z" fill="#fff" ${PST}/><circle r="25" fill="#4aa3df" ${PST}/><circle r="11" fill="${PI}"/><circle cx="6" cy="-7" r="5" fill="#fff"/></g><path d="M166 96h28m-9-9l10 9l-10 9" fill="none" ${PST} stroke-width="5"/>`, '眼睛把看到的送給腦袋'), p: ['y1', 'y2'] });
      await x.card({ pic: psPic(psML(180, 58, 170, 1) + psML(180, 122, 170, -1) + psTx(180, 184, '1889 年', 22), '繆勒萊爾的圖', 360, 200, '#f3ead8'), p: 'y3' });
      await x.pick({ pic: psEbb(1), p: 'c1', o: ['c1a', 'c1b', 'c1c'] });
      x.put(`<div class="psfig">${psEbb(1)}</div><div class="psbox">${x.p('c2')}</div>`); setTimeout(() => { const g = document.querySelector('#ps .psfade'); if (g) g.style.opacity = .08; }, 900); await x.next();
      await x.card({ pic: psPic(`${psF('bo', { x: 90, y: 186, k: .95, f: 'wow' })}${psML(90, 44, 74, 1)}${psF('ama', { x: 262, y: 186, k: 1.15, f: 'wow' })}<g transform="translate(262 36)"><circle r="10" fill="#f28a2e" ${PST}/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(24 * Math.cos(i * 1.047)).toFixed(1)}" cy="${(24 * Math.sin(i * 1.047)).toFixed(1)}" r="7" fill="#8fb7d9" ${PST} stroke-width="2"/>`).join('')}</g>`, '小孩和奶奶'), p: 'c3', btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ pic: () => psPic(`<path d="M0 168H360V200H0Z" fill="#cdb089"/><g ${PST}><path d="M96 60H132L128 168H100Z" fill="#fff"/><path d="M98.500 88H129.600L128 168H100Z" fill="#ff9c4a"/><path d="M208 108H296L290 168H214Z" fill="#fff"/><path d="M210 128H294L290 168H214Z" fill="#ff9c4a"/></g>`, '高瘦的杯子和矮胖的杯子'), q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { pic: () => psPic(psML(180, 58, 180, 1) + psML(180, 142, 180, -1), '兩條橫線', 360, 200, '#fff'), q: 'q2', o: ['q2a', 'q2b'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>繆勒萊爾錯覺（Müller-Lyer illusion，1889）。解釋有好幾種（遠近線索、線條重心、整張圖一起看），目前沒有定論。</p><p>圓圈的圖叫做艾賓豪斯錯覺（Ebbinghaus illusion）。年紀的差別，來自二〇二四年一篇整理兒童研究的回顧（蘭卡斯特大學）：繆勒萊爾錯覺大致隨年紀變小，艾賓豪斯錯覺大致隨年紀變大，但不同做法的結果會不一樣。</p>']]
};
