/* 【psy/l-span.js】心理學好好玩・第二站：一次記得住幾個（記數字、切成小塊、腦袋裡的小桌子） */
const psKeys = () => `<div class="pskey">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>`;
PSL.span = {
  T: {
    q: '數字一個一個出現，你記得住幾個？',
    a1: '數字會一個一個出現，再請你照順序按出來。你覺得，你最多記得住幾個？', a1a: '三個', a1b: '五個', a1c: '八個',
    b1: '從三個數字開始。先看，等數字都不見了，再照順序按。', b2: '對了！再多加一個。', b3: '差一點點。再試一次一樣長的。', b9: '到這裡就好，你很專心！',
    c1: '這裡有十二個數字，好長喔！看一看，記得住嗎？', c2: '把它切成四小塊，每一塊都是你認識的。一零一大樓，警察，消防車，還有一二三。', c3: '現在照順序按出來。圖會幫你想起來。', c9: '十二個數字，你都按出來了！',
    r1: '這是你剛才一次記住的，還有切成小塊以後記住的。數字沒有變，切一切，就變簡單了。',
    y0: '腦袋裡有一張小桌子，放你現在正在想的東西。按按看，把東西放上去。', y0b: '桌子滿了，再放新的，舊的就掉下去了。', y2: '一九五六年，美國的米勒說，大人一次大約記得住七個。後來的研究發現，如果不能在心裡偷偷重複念，也不能切成小塊，大約只剩四個。',
    y3: '小朋友的桌子會慢慢長大，所以現在記得比大人少，很正常。可是一小塊裡面，可以裝好幾樣東西。切成小塊，就能記得更多。',
    q1: '這麼長的電話號碼，怎麼記比較好？', q1a: '切成幾小塊，一塊一塊記', q1b: '一口氣念完就好', q1c: '只記第一個數字', y11: '對！所以大家寫電話，中間都會加一橫。', n1: '想想剛剛那十二個數字，你是怎麼記住的？',
    q2: '老師一次說了六件事，你記不住。怎麼辦？', q2a: '寫下來，或是請老師再說一次', q2b: '假裝都記得了', q2c: '覺得自己很笨', y21: '對！桌子放不下的時候，就請紙和筆來幫忙。大人也是這樣。', n2: '桌子本來就不大，不是你笨。有沒有東西可以幫忙？',
    card: '腦袋一次只放得下幾樣東西。切成小塊，或是寫下來，就不怕忘記。',
    home: '念三個數字給家人聽，請他照順序說一次。說對了就多加一個，看看他一次記得住幾個。'
  },
  art: () => psPic(`${psBrain(180, 184, 1.75)}<path d="M112 128H248" stroke="${PI}" stroke-width="12" stroke-linecap="round"/>${[7, 2, 9].map((n, i) => `<g transform="translate(${140 + i * 40} 104)"><rect x="-16" y="-18" width="32" height="36" rx="6" fill="#fff" ${PST}/>${psTx(0, 9, n, 25)}</g>`).join('')}<g transform="translate(284 78) rotate(24)"><rect x="-16" y="-18" width="32" height="36" rx="6" fill="#ffe08a" ${PST}/>${psTx(0, 9, 5, 25)}</g><g transform="translate(320 140) rotate(60)"><rect x="-16" y="-18" width="32" height="36" rx="6" fill="#ffe08a" ${PST}/>${psTx(0, 9, 4, 25)}</g>`, '腦袋裡的小桌子放著數字'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { const a = await x.pick({ pic: psPic([3, 8, 1, 6, 2].map((n, i) => `<g transform="translate(${60 + i * 60} ${100 + (i % 2) * 12})"><rect x="-23" y="-30" width="46" height="60" rx="9" fill="#fff" ${PST}/>${i < 3 ? psTx(0, 13, n, 36) : psTx(0, 13, '?', 36, { c: '#9fb4c4' })}</g>`).join(''), '數字卡'), p: 'a1', o: ['a1a', 'a1b', 'a1c'] }); x.me('span', { g: a }); } },
    { i: '🔢', n: '記數字', run: async x => {
      await x.card({ b: 'b1', pic: psPic(`${psG(180, 186, 1.35, psWen('think'))}`, '問問準備好了'), btn: '開始' }); let n = 3, best = 0, miss = 0;
      while (n <= 8 && miss < 2) {
        const Q = []; while (Q.length < n) { const d = rnd(1, 9); if (Q[Q.length - 1] !== d) Q.push(d); }
        x.put(`<p class="pscnt">一共 ${n} 個數字</p><div class="psdig" id="psFg"></div>`, 1); const f = window.psFast ? 40 : 1; x.hush(); await x.wait(700 / f);
        for (const d of Q) { $('psFg').innerHTML = `<b>${d}</b>`; await x.wait(850 / f); $('psFg').innerHTML = ''; await x.wait(200 / f); } if (x.dead()) return;
        x.put(`<p class="pscnt">照順序按出來</p><div class="psslot">${Q.map(() => '<i></i>').join('')}</div>${psKeys()}<div class="psopt"><button data-n="x">⌫ 按錯了，退回一個</button></div>`, 1); const A = [];
        await x.tap('[data-n]', b => { const d = b.dataset.n; if (d === 'x') A.pop(); else { A.push(+d); beep([[400 + d * 30, .06]]); } document.querySelectorAll('.psslot i').forEach((e, i) => { e.textContent = A[i] || ''; }); if (A.length === n) return x.wait(350).then(() => 1); }, L => L.findIndex(b => b.dataset.n === String(window.psWrong && n > 4 ? (Q[A.length] % 9) + 1 : Q[A.length])));
        const ok = A.join() === Q.join(); if (ok) { best = n; n++; miss = 0; S.ok(); } else { miss++; S.no(); } if (n > 8 || miss > 1) break;
        x.put(x.bub(ok ? 'b2' : 'b3', ok ? 'love' : 'think') + (ok ? '' : `<p class="pscnt">剛才是 ${Q.join('、')}</p>`)); await x.next(ok ? `試試看 ${n} 個 ▶` : '再試一次 ▶');
      }
      const m = x.me('span') || {}; m.n = best; x.me('span', m); await x.card({ b: 'b9', m: 'love', h: `<p class="psc psbignum">一次記住 ${best} 個</p>`, btn: '下一關 ▶' });
    } },
    { i: '✂️', n: '切一切', run: async x => {
      const C = [['101', '🏙️', '#bfe0f7'], ['110', '👮', '#ffe08a'], ['119', '🚒', '#ffc4b8'], ['123', '🖐️', '#d8f2dc']], row = cut => `<div class="pscut${cut ? ' on' : ''}">${C.map(([d, e, c]) => `<span style="--c:${c}">${cut ? `<i>${e}</i>` : ''}${[...d].map(z => `<b>${z}</b>`).join('')}</span>`).join('')}</div>`;
      await x.card({ b: 'c1', m: 'wow', h: row(0), btn: '切一切 ✂️' }); await x.card({ b: 'c2', m: 'love', h: row(1), btn: '我記好了 ▶' });
      x.put(x.bub('c3') + `<div class="pscut on" id="psFg">${C.map(([d, e, c], i) => `<span style="--c:${c}" data-g="${i}"><i>${e}</i><b></b><b></b><b></b></span>`).join('')}</div>${psKeys().replace('</div>', '<button data-n="0" class="zero">0</button></div>')}`); let k = 0; const all = C.map(c => c[0]).join('');
      await x.tap('[data-n]', b => { if (b.dataset.n !== all[k]) { S.no(); const g = document.querySelector(`[data-g="${k / 3 | 0}"]`); g.classList.add('shake'); setTimeout(() => g.classList.remove('shake'), 350); return; } $('psFg').querySelectorAll('b')[k].textContent = all[k]; beep([[420 + k * 25, .06]]); if (++k === 12) return x.wait(400).then(() => 1); }, L => L.findIndex(b => b.dataset.n === all[k]));
      S.ok(); await x.card({ b: 'c9', m: 'love', h: x.bars([['一個一個', (x.me('span') || {}).n || 4, '#e8503a', `${(x.me('span') || {}).n || 4} 個`], ['切成小塊', 12, '#2f9c8c', '12 個']]), p: 'r1', btn: '下一關 ▶' });
    } },
    { i: '💡', n: '為什麼', run: async x => {
      const IT = ['🍎', '🧸', '📕', '⚽', '🚲', '🎈', '🐶']; let on = [], off = [], k = 0; x.put(`<div class="psbox">${x.p('y0')}</div><div class="pstab"><div id="psOn"></div><hr><div id="psOf"></div></div><div id="psSay"></div>`); const dr = () => { $('psOn').innerHTML = on.map(e => `<i>${e}</i>`).join(''); $('psOf').innerHTML = off.map(e => `<i>${e}</i>`).join(''); };
      while (k < IT.length) { await x.next(`放上 ${IT[k]}`); on.push(IT[k++]); if (on.length > 4) { off.push(on.shift()); S.no(); if (off.length === 1) { $('psSay').innerHTML = x.bub('y0b', 'wow'); x.read(); } } else S.tap(); dr(); } await x.next();
      await x.card({ pic: psPic(`${psTx(180, 42, '1956 年', 24)}${[5, 2, 8, 6, 1, 9, 4].map((n, i) => `<g transform="translate(${48 + i * 44} 100)"><rect x="-18" y="-22" width="36" height="44" rx="7" fill="#fff" ${PST}/>${psTx(0, 9, n, 26)}</g>`).join('')}${psTx(180, 172, '大人大約七個', 20)}`, '米勒的數字七', 360, 200, '#f3ead8'), p: 'y2' });
      await x.card({ pic: psPic(`${psF('bo', { x: 80, y: 186, k: .9 })}${psF('ba', { x: 262, y: 188, k: 1.4 })}<path d="M50 62H112M200 26H330" stroke="${PI}" stroke-width="9" stroke-linecap="round"/><g fill="#ffe08a" ${PST}><rect x="58" y="42" width="15" height="15" rx="3"/><rect x="82" y="42" width="15" height="15" rx="3"/><rect x="210" y="5" width="16" height="16" rx="3"/><rect x="236" y="5" width="16" height="16" rx="3"/><rect x="262" y="5" width="16" height="16" rx="3"/><rect x="288" y="5" width="16" height="16" rx="3"/></g>`, '小孩和大人的小桌子'), p: 'y3', btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ pic: () => psPic(`${psPhone(62, 178, 2.6)}<g ${PST} stroke-width="2.4" fill="#fff">${[0, 1, 2, 3].map(i => `<rect x="${122 + i * 17}" y="86" width="14" height="24" rx="3"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${206 + i * 17 + (i > 2 ? 16 : 0)}" y="86" width="14" height="24" rx="3"/>`).join('')}</g><path d="M192 98h10M260 98h10" ${PST} stroke-width="4"/>`, '電話號碼分成幾塊'), q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>米勒（1956）說大人立即記得住的大約是七個，他自己也說這個數字可能只是巧合；考恩（2001）認為，不能複誦、也不能合併時，大約是四個「組塊」（讀的是 Simply Psychology 的整理）。</p><p>有一個比較大人和八到十歲孩子的研究（PMC3078047）發現，孩子能記的組塊比大人少一點，會隨年齡增加。</p><p>這裡的數字遊戲不是記憶力測驗，請不要拿來評估孩子或跟別人比。</p>']]
};
