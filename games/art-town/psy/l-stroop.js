/* 【psy/l-stroop.js】心理學好好玩・第一站：顏色和字打架（看星星按顏色、看字按顏色、比快慢、自動化） */
const PSCO = [['紅', '#e0392b'], ['藍', '#1f6fd0'], ['黃', '#f5b800'], ['黑', '#2b2b35']];
const psColB = () => `<div class="pscolb">${PSCO.map(([n, c], i) => `<button data-c="${i}" aria-label="${n}色"><i style="background:${c}"></i>${n}</button>`).join('')}</div>`;
const psInk = (t, c, s = 96) => psPic(t === '★' ? `<g transform="translate(180 100) scale(3.4)"><path d="M0-20L6-7L20-5L9 5L12 19L0 12L-12 19L-9 5L-20-5L-6-7Z" fill="${c}"/></g>` : `<text x="180" y="${100 + s * .36}" font-size="${s}" font-weight="900" fill="${c}" text-anchor="middle">${t}</text>`, '看它是什麼顏色', 360, 200, '#fff');
/* 十題：kind 0 星星、1 打架的字。回傳 { t: 每題幾毫秒, w: 按錯幾次 } */
const psInkGo = async (x, kind) => {
  const Q = []; while (Q.length < 10) { const c = rnd(0, 3), w = kind ? (c + rnd(1, 3)) % 4 : -1; if (Q.length && Q[Q.length - 1][0] === c) continue; Q.push([c, w]); } const T = []; let bad = 0;
  x.hush(); for (let i = 0; i < Q.length; i++) { const [c, w] = Q[i]; x.put(`<div class="psdots">${Q.map((_, j) => `<i class="${j < i ? 'on' : ''}"></i>`).join('')}</div><div class="psfig" id="psFg">${psInk(w < 0 ? '★' : PSCO[w][0], PSCO[c][1])}</div>${psColB()}`, i > 0); const t0 = performance.now();
    await x.tap('[data-c]', b => { if (+b.dataset.c !== c) { bad++; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); return; } beep([[620, .05]]); T.push(performance.now() - t0); return 1; }, c); }
  return { t: T.map(Math.round), w: bad };
};
const psAvg = a => a.reduce((x, y) => x + y, 0) / a.length;
PSL.stroop = {
  T: {
    q: '看到的顏色，跟寫的字不一樣，會怎麼樣？',
    a1: '這個字寫著「紅」，可是它是藍色的。如果請你說出它的顏色，不管它寫什麼字，你覺得會變慢嗎？', a1a: '會變慢', a1b: '不會，一樣快', a1c: '我不知道', a2: '不知道也很好。不知道，才需要做實驗。', a3: '記住你猜的答案，我們來試試看。',
    b1: '先暖身。看星星是什麼顏色，就按那個顏色。要快，也要按對。一共十題。', b2: '很好！現在換成字。不要管它寫什麼，只看它是什麼顏色。', b3: '一樣十題，準備好了嗎？',
    r0: '線越短，就是越快。',
    r1: '看字的時候，你變慢了。字和顏色在腦袋裡打架！', r2: '這次你沒有變慢。也許是第二輪比較熟了。如果有人不認識這些字，也不會被字打擾。',
    y0: '試試看：看著下面這個字，但是不要念它。', y0b: '是不是一看到，心裡就念出來了？', y1: '你認字認得太熟了。一看到字，腦袋就自己念出來，想不念都很難。', y2: '這種練得很熟，不用想就會做的事，叫做自動化。',
    y3: '一九三五年，美國的史楚普請一百個人來試。說出一百個色塊的顏色，平均大約六十三秒。換成打架的字，要大約一百一十秒！後來很多人重做，結果都差不多。',
    q1: '哪一件事，已經變成自動的了？', q1a: '騎腳踏車騎得很熟，不用想就會踩', q1b: '第一次學綁鞋帶', q1c: '第一次彈一首新曲子', y11: '對！練很多次以後，就不用一直想了。', n1: '自動的事，是不用想就會做的。',
    q2: '想讓大家一看就懂，牌子要怎麼做？', q2a: '字和顏色說的是同一件事', q2b: '用綠色寫「停」', q2c: '寫很多很多字', y21: '對！字和顏色不打架，大家才看得快。', n2: '想想剛剛打架的字，看起來快還是慢？',
    card: '認得的字，會自己跑進腦袋。練很熟的事，會變成自動的。',
    home: '用彩色筆寫幾個顏色的字，但是故意用不一樣的顏色寫。請家人說出筆的顏色，看誰會卡住。'
  },
  art: () => psPic(`<text x="106" y="92" font-size="76" font-weight="900" fill="#1f6fd0" text-anchor="middle">紅</text><text x="254" y="106" font-size="76" font-weight="900" fill="#e0392b" text-anchor="middle">黃</text><text x="150" y="182" font-size="76" font-weight="900" fill="#f5b800" text-anchor="middle">藍</text>${psG(300, 194, .72, psWen('wow'))}`, '顏色和字不一樣', 360, 200, '#fff'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { const a = await x.pick({ pic: psInk('紅', PSCO[1][1]), p: 'a1', o: ['a1a', 'a1b', 'a1c'] }); await x.card({ b: a === 2 ? 'a2' : 'a3', m: 'love', pic: psPic(psBrain(180, 176, 1.6), '腦袋'), btn: '下一關 ▶' }); } },
    { i: '⭐', n: '看星星', run: async x => { await x.card({ b: 'b1', pic: psInk('★', PSCO[0][1]), h: '', btn: '開始' }); x.me('stroop', { a: await psInkGo(x, 0) }); } },
    { i: '🥊', n: '看字', run: async x => { await x.card({ b: 'b2', pic: psInk('黃', PSCO[0][1]), p: 'b3', btn: '開始' }); const m = x.me('stroop') || {}; m.b = await psInkGo(x, 1); x.me('stroop', m); } },
    { i: '💡', n: '為什麼', run: async x => {
      const m = x.me('stroop') || {}, a = m.a || { t: [900], w: 0 }, b = m.b || { t: [1200], w: 1 }, A = psAvg(a.t), B = psAvg(b.t), f = t => (t / 1000).toFixed(2) + ' 秒';
      await x.card({ h: x.bars([['⭐ 星星', A, '#2f9c8c', f(A)], ['🥊 字', B, '#e8503a', f(B)]]) + `<p class="pscnt">按錯：星星 ${a.w} 次，字 ${b.w} 次</p>`, p: ['r0', B - A > 40 ? 'r1' : 'r2'] });
      x.put(`<div class="psbox">${x.p('y0')}</div><div class="psfig" id="psFg">${psPic(psTx(180, 128, '?', 80, { c: '#c9d3e0' }), '', 360, 200, '#fff')}</div><div id="psSay"></div>`); await x.next('給我看 ▶'); $('psFg').innerHTML = psInk('香蕉', PI); await x.wait(1600); if (x.dead()) return; $('psSay').innerHTML = x.bub('y0b', 'love'); x.read(); await x.next();
      await x.card({ pic: psPic(`${psF('mei', { x: 96, y: 188, k: 1.2, a: 'hold', f: 'wow' })}${psThink(236, 74, 170, 84, psTx(0, 14, '香蕉！', 34))}${psBook(96, 160, .9)}`, '一看到字就念出來'), p: ['y1', 'y2'] });
      await x.card({ h: x.bars([['色塊', 63.3, '#2f9c8c', '63 秒'], ['打架的字', 110.3, '#e8503a', '110 秒']]), pic: psPic(`${psTx(180, 40, '1935 年', 24)}${[0, 1, 2, 3, 4].map(i => `<rect x="${52 + i * 54}" y="64" width="40" height="40" rx="5" fill="${PSCO[[0, 2, 1, 3, 0][i]][1]}"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `<text x="${72 + i * 54}" y="166" font-size="40" font-weight="900" text-anchor="middle" fill="${PSCO[[1, 0, 2, 0, 3][i]][1]}">${PSCO[[0, 1, 3, 2, 1][i]][0]}</text>`).join('')}`, '史楚普的實驗', 360, 200, '#f3ead8'), p: 'y3', btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { pic: () => psPic(`<path d="M96 188V130M264 188V130" stroke="${PI}" stroke-width="9"/><path d="M72 30H120L146 56V104L120 130H72L46 104V56Z" fill="#e0392b" ${PST}/><text x="96" y="98" font-size="50" font-weight="900" fill="#fff" text-anchor="middle">停</text><path d="M240 30H288L314 56V104L288 130H240L214 104V56Z" fill="#39a05e" ${PST}/><text x="264" y="98" font-size="50" font-weight="900" fill="#fff" text-anchor="middle">停</text>`, '紅色和綠色的停'), q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>Stroop（1935）的第二個實驗：一百位受試者，念一百個色塊平均 63.3 秒，念一百個顏色不合的字平均 110.3 秒（讀的是原始論文，受試者都是大學生和研究生）。美國心理學會的介紹也說，換很多種做法都看得到這個結果。</p><p>這裡用「按」代替「說」，差距通常比原來的實驗小；第二輪比較熟，也會讓差距變小。</p>']]
};
