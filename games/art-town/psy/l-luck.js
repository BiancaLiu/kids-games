/* 【psy/l-luck.js】心理學好好玩・第五站：運氣會記得嗎（自己編一排、真的丟一排、連續三次以後、為什麼） */
const psStreak = a => { let m = 1, c = 1; for (let i = 1; i < a.length; i++) { c = a[i] === a[i - 1] ? c + 1 : 1; m = Math.max(m, c); } return m; };
const psCoin = (v, i = 0) => `<i class="pscn ${v ? 'h' : 't'}" style="--i:${i}">${v ? '😀' : '⭐'}</i>`;
const psCoinB = v => psPic(`<circle cx="180" cy="100" r="78" fill="${v == null ? '#e6e3f7' : v ? '#ffd45c' : '#cfd6e4'}" ${PST} stroke-width="5"/><circle cx="180" cy="100" r="64" fill="none" ${PST} stroke-dasharray="3 9"/><text x="180" y="${v == null ? 122 : 128}" font-size="${v == null ? 60 : 78}" font-weight="900" fill="${PI}" text-anchor="middle">${v == null ? '？' : v ? '😀' : '⭐'}</text>`, v == null ? '硬幣' : v ? '笑臉' : '星星', 360, 200, '#efedfa');
const psToss = () => { const a = new Uint8Array(20); crypto.getRandomValues(a); return [...a].map(v => v & 1); };
PSL.luck = {
  T: {
    q: '連續三次都是笑臉，下一次呢？',
    a1: '這個硬幣，一面是笑臉，一面是星星。先不要真的丟。請你假裝丟二十次，編一排看起來很像真的。', a2: '現在換電腦真的丟二十次。看好囉！', a3: '比比看，同一面最多連續出現幾次？', ra: '真的硬幣，連得比較長！很多人編的時候，會覺得不可以連太多次。', rb: '這次一樣長。再丟一次看看，真的硬幣常常會連四次以上。', rc: '這次是你編的比較長。真的硬幣有時候長，有時候短，這就是運氣。',
    b1: '笑臉、笑臉、笑臉，連續三次了！下一次，會是什麼？', b1a: '還是笑臉', b1b: '該換星星了', b1c: '兩個機會一樣', b2: '我們來查查看。請電腦找一百次「連續三次笑臉」，看看下一次是什麼。', b3: '差不多一半一半！硬幣沒有記憶，它不知道自己剛剛是笑臉。',
    c1: '這兩排，有一排是真的丟出來的，有一排是人編的。哪一排比較像真的？', c1a: '上面那一排', c1b: '下面那一排', cy: '對！真的運氣，常常會連在一起。換來換去太整齊的，反而是編的。', cn: '看看有沒有連在一起的。真的硬幣，會這麼整齊嗎？',
    y1: '我們的腦袋很會找規律。看到連續三次，就覺得下一次「該換了」。可是硬幣每一次，都是重新開始。', y2: '連很厲害的守門員也會這樣。有研究員看了世界盃和歐洲盃的十二碼大戰。球連續三次踢到同一邊，守門員下一次，就比較常撲向另外一邊。後來有人換幾種算法再算，有的算法看得出來，有的不明顯。', y3: '踢球的人如果知道這件事，就可以再踢同一邊了。',
    q1: '骰子丟了十次，都沒有六。下一次丟到六的機會，會變大嗎？', q1a: '不會，每一次都一樣', q1b: '會，因為很久沒出現了', y11: '對！骰子不知道你已經等了很久。', n1: '骰子記得剛剛丟過什麼嗎？',
    q2: '小豪買了五包卡片，都沒有抽到閃亮卡。他說：再買一包，一定會有！', q2a: '不一定，每一包的機會都一樣', q2b: '一定會有，因為已經買很多包了', y21: '對！之前沒抽到，不會讓下一包比較好。先想好要花多少錢，到了就停。', n2: '新的那一包，知道前面五包沒抽到嗎？',
    card: '運氣沒有記憶。前面連續幾次一樣，下一次的機會還是沒變。',
    home: '跟家人一起丟一個硬幣二十次，記下來。看看最多會連續幾次同一面。'
  },
  art: () => psPic([1, 1, 1, null].map((v, i) => `<g transform="translate(${50 + i * 87} 100)"><circle r="38" fill="${v ? '#ffd45c' : '#fff'}" ${PST}/>${v ? '<text y="16" font-size="42" text-anchor="middle">😀</text>' : psTx(0, 16, '?', 44, { c: '#6f63b8' })}</g>`).join(''), '三個笑臉，下一個是什麼', 360, 200, '#efedfa'),
  st: [
    { i: '✍️', n: '假裝丟', run: async x => {
      const A = []; x.put(`<div class="psbox">${x.p('a1')}</div><div class="pscoins" id="psHi"></div><p class="pscnt" id="psN">還要 20 次</p><div class="psopt two"><button data-a="1"><i>😀</i>笑臉</button><button data-a="0"><i>⭐</i>星星</button></div>`); let k = 0; await x.tap('[data-a]', b => { A.push(+b.dataset.a); S.tap(); $('psHi').innerHTML = A.map(v => psCoin(v)).join(''); $('psN').textContent = A.length < 20 ? `還要 ${20 - A.length} 次` : '編好了！'; if (A.length === 20) return 1; }, () => [0, 1, 0, 0, 1][k++ % 5]); await x.next('換真的硬幣 ▶');
      let R = psToss(); for (;;) { x.put(`${x.bub('a2')}<div class="pscoins" id="psHi"></div>`); for (let i = 0; i < 20; i++) { await x.wait(window.psFast ? 5 : 110); $('psHi').insertAdjacentHTML('beforeend', psCoin(R[i])); if (!(i % 2)) beep([[600 + R[i] * 200, .03]]); } const a = psStreak(A), r = psStreak(R); $('psE').insertAdjacentHTML('beforeend', `<div class="psbox">${x.p('a3')}</div>${x.bars([['你編的', a, '#8f84d8', `${a} 次`], ['真的', r, '#e0a100', `${r} 次`]])}${x.bub(r > a ? 'ra' : r === a ? 'rb' : 'rc', 'love')}`); x.read(); x.me('luck', [a, r]); if (!await x.next('下一關 ▶', '再真的丟一次')) break; R = psToss(); }
    } },
    { i: '🪙', n: '下一次', run: async x => {
      const v = await x.pick({ h: `<div class="pscoins big">${[1, 1, 1].map(q => psCoin(q)).join('')}<i class="pscn q">?</i></div>`, p: 'b1', o: ['b1a', 'b1b', 'b1c'], auto: 2 }); x.put(`<div class="psbox">${x.p('b2')}</div><div class="psfig" id="psFg">${psCoinB(null)}</div><div id="psSay"></div>`); await x.next('查查看 ▶'); let h = 0; const B = () => x.bars([['😀 笑臉', h, '#ffd45c', `${h} 次`], ['⭐ 星星', d - h, '#aab4c8', `${d - h} 次`]], { max: 100 }).replace(/animation[^;"]*/g, ''); let d = 0; const bytes = crypto.getRandomValues(new Uint8Array(100));
      while (d < 100) { for (let i = 0; i < 4; i++) { h += bytes[d++] & 1; } $('psFg').innerHTML = psCoinB(bytes[d - 1] & 1); $('psSay').innerHTML = `<p class="pscnt">連續三次笑臉以後，第 ${d} 次</p><div class="psnoan">${B()}</div>`; await x.wait(window.psFast ? 5 : 130); } S.ok(); $('psSay').insertAdjacentHTML('beforeend', x.bub('b3', 'love')); x.read(); x.show($('psSay').lastElementChild); x.D.v = v; await x.next('下一關 ▶');
    } },
    { i: '🧐', n: '哪個是真的', run: async x => {
      const real = [1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0], fake = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0], up = rnd(0, 1), rows = up ? [real, fake] : [fake, real]; x.put(`<div class="psbox">${x.p('c1')}</div>${rows.map((r, i) => `<button class="pscoins pick" data-a="${r === real ? 0 : 1}" aria-label="${x.s(i ? 'c1b' : 'c1a')}">${r.map(v => psCoin(v)).join('')}</button>`).join('')}<div id="psSay"></div>`); await x.tap('[data-a]', b => { if (+b.dataset.a) { b.disabled = true; b.classList.add('no'); S.no(); $('psSay').innerHTML = x.bub('cn', 'think'); x.hush(); x.read(); x.show($('psSay')); return; } b.classList.add('ok'); S.ok(); $('psSay').innerHTML = x.bub('cy', 'love'); x.read(); x.show($('psSay')); return 1; }, L => Math.max(0, L.findIndex(b => b.dataset.a === (window.psWrong && L.length > 1 ? '1' : '0')))); await x.next('下一關 ▶');
    } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ pic: psPic(`${psG(92, 190, 1.2, psWen('think'))}${psThink(238, 78, 200, 112, `${[-58, -14, 30].map(q => `<circle cx="${q}" cy="-6" r="19" fill="#ffd45c" ${PST}/><text x="${q}" y="2" font-size="22" text-anchor="middle">😀</text>`).join('')}${psTx(70, 6, '…', 26)}${psTx(0, 40, '該換了吧', 18)}`, -1)}`, '腦袋覺得該換了', 360, 200, '#efedfa'), p: 'y1' });
      await x.card({ pic: psPic(`<path d="M0 150H360V200H0Z" fill="#7ccf6c" ${PST}/><path d="M50 150V36H310V150" fill="none" stroke="#fff" stroke-width="9"/><path d="M50 150V36H310V150" fill="none" ${PST} stroke-width="2"/><path d="M50 66H310M50 96H310M50 126H310M90 36V150M130 36V150M170 36V150M210 36V150M250 36V150M290 36V150" stroke="#b9c6d2" stroke-width="1.8"/><g transform="translate(214 150) rotate(48)">${psF('ba', { x: 0, y: 0, k: 1, a: 'up', c: '#ffc93c', f: 'wow' })}</g>${psBall(92, 112, 1)}${psTx(92, 60, '3', 26, { c: '#e8503a' })}`, '守門員撲向另外一邊', 360, 200, '#cfe8f5'), p: ['y2', 'y3'], btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b'], y: 'y11', n: 'n1' }, { pic: () => psPic(`${psF('hao', { x: 74, y: 190, k: 1.2, f: 'think' })}${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${146 + i * 38} 160) rotate(${(i - 2) * 4})"><path d="M-16-48H16V0H-16Z" fill="#c6ccd8" ${PST}/><path d="M-9-34L9-14M9-34L-9-14" stroke="${PI}" stroke-width="3.4" stroke-linecap="round"/></g>`).join('')}<g transform="translate(222 96)"><path d="M-20-58H20V0H-20Z" fill="#8f84d8" ${PST}/>${psTx(0, -18, '?', 32, { c: '#fff' })}</g>`, '五包卡片都沒抽到', 360, 200, '#efedfa'), q: 'q2', o: ['q2a', 'q2b'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>覺得「連續這麼多次，該換了」，叫做賭徒謬誤。倫敦大學學院的研究（2014）看了 1976 到 2012 年世界盃和歐洲盃決賽圈的十二碼大戰：球連續三次往同一邊以後，守門員大約有七成撲向另一邊。後來劍橋的期刊有一篇重算：大致支持，但是結果會隨資料和算法改變。</p><p>遊戲裡的硬幣用瀏覽器的亂數，每次都不一樣。照機率算，丟二十次，大約有四分之三的機會會出現連續四次以上。第三關的兩排是事先寫好的例子。</p><p>抽卡、扭蛋、手機遊戲的抽獎都是同一個道理。可以跟孩子先說好要花多少。</p>']]
};
