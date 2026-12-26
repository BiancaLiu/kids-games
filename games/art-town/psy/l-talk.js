/* 【psy/l-talk.js】心理學好好玩・第三站：誰可以陪我（分石頭、陪伴圈、怎麼開口、可以說的祕密、求助電話）。孩子選的人完全不存 */
PSL.talk = {
  T: {
    q: '很難過的事，要一個人背著嗎？',
    a1: '難過和害怕的事，就像背包裡的石頭。小雨一個人背，好重。按石頭，分給旁邊的人。', a2: '石頭還在，可是分開拿，就沒有那麼重了。把事情說出來，就像這樣。',
    b1: '誰是你可以說心事的人？想一想，按下你信任的人，最少選三個，其中要有大人。', b2: '這就是你的陪伴圈。你選了誰，不會記下來，也不會告訴別人。', b3: '如果裡面還沒有大人，也請選一位大人。有些事，需要大人才幫得上忙。',
    p1: '爸爸', p2: '媽媽', p3: '阿公阿嬤', p4: '老師', p5: '輔導老師', p6: '親戚', p7: '哥哥姊姊', p8: '好朋友', p9: '護理師',
    c1: '小雨想跟老師說一件難過的事，第一句可以怎麼說？', c1a: '老師，我有一件事想跟你說，你現在有空嗎？', c1b: '沒事，沒事啦', c1y: '很好！先說「我有事想跟你說」，大人就會停下來聽。', c1n: '這樣說，老師會知道她需要幫忙嗎？',
    c2: '老師說：我現在要去上課，等一下好嗎？小雨可以怎麼說？', c2a: '好，那下一節下課可以嗎？', c2b: '算了，以後都不說了', c2y: '對！大人在忙，不是不想聽。約一個時間，再說一次。', c2n: '老師有說不想聽嗎？',
    c3: '小雨說不出口，眼淚一直掉。還有什麼方法？', c3a: '寫在紙條上，或是畫下來給老師看', c3b: '假裝什麼事都沒有', c3y: '對！不一定要用說的。寫字、畫圖、請朋友陪你去，都可以。', c3n: '有沒有不用說話，也能讓老師知道的方法？',
    d0: '有些祕密可以守住，有些祕密一定要告訴大人。分分看。', dk: '可以守住', dt: '要告訴大人',
    d1: '我們偷偷幫奶奶準備生日蛋糕，先不要告訴她。', d2: '有人讓我很不舒服，還說：不可以告訴別人。', d3: '我和朋友有一個祕密的打招呼動作。', d4: '朋友說他很害怕回家，叫我不要告訴大人。',
    d1y: '對！生日驚喜，過幾天大家都會知道，而且會很開心。', d2y: '對！讓你害怕或不舒服的祕密，一定要說。這不是你的錯。', d3y: '對！這個祕密不會讓人受傷。', d4y: '對！這不是告狀，是在幫忙。朋友的安全，比守祕密更重要。', dn: '想一想，這個祕密，會不會讓人害怕或受傷？',
    h1: '如果身邊暫時找不到大人，也可以打電話。看到有人被打、被欺負，或是自己遇到了，可以打保護專線，一一三，白天晚上都有人接。', h2: '兒福聯盟有一支給國小小朋友的電話，叫做哎喲喂呀兒童專線。星期一到星期五，下午四點半到晚上七點半，煩惱都可以說。', h3: '有危險的時候，馬上打一一零找警察。',
    q1: '你跟一個大人說了，可是他沒有幫忙。怎麼辦？', q1a: '再找另一個大人，說到有人幫忙為止', q1b: '算了，以後都不要說', y11: '對！這就是為什麼，陪伴圈裡要有好幾個人。', n1: '陪伴圈裡，還有沒有別的人？',
    q2: '朋友跟你說，他很難過。你可以怎麼做？', q2a: '好好聽他說，再陪他去找大人', q2b: '叫他不要哭', q2c: '跟全班的人說', y21: '對！聽他說，就是很大的幫忙。需要解決的事，請大人來。', n2: '如果是你，你希望朋友怎麼做？',
    card: '難過、害怕的事，不用一個人背。找信任的大人說，說到有人幫忙為止。',
    home: '跟家人一起，把三個可以找的大人寫在紙上，貼在看得到的地方。'
  },
  art: () => psPic(`<circle cx="180" cy="112" r="84" fill="#ffd9e4" ${PST} stroke-dasharray="9 8"/>${psF('ama', { x: 84, y: 188, k: 1.15 })}${psF('ba', { x: 276, y: 190, k: 1.25 })}${psF('yu', { x: 180, y: 192, k: 1.05, f: 'smile' })}`, '小雨旁邊有陪她的人', 360, 200, '#fdeef3'),
  st: [
    { i: '🎒', n: '分石頭', run: async x => {
      let n = 0; const pic = () => { const F = n < 2 ? 'sad' : n < 4 ? 'think' : 'smile', pl = [[70, 128], [300, 124], [54, 150], [318, 148], [70, 150]]; return psPic(`${psF('ama', { x: 62, y: 192, k: 1.1, a: 'hold' })}${psF('lao', { x: 304, y: 192, k: 1.18, a: 'hold' })}${psF('yu', { x: 180, y: 192 + (6 - n), k: 1.05, f: F })}<path d="M206 ${96 - 0}Q256 88 254 132V160Q252 174 230 174H212Q200 172 202 156V108Z" fill="#e8883a" ${PST}/>${Array.from({ length: 5 - n }, (_, i) => `<g data-b="${i}" class="pstapg"><path d="M-17 8Q-20-8-6-13Q12-16 17-2Q20 10 8 13Q-10 15-17 8Z" fill="#9aa7bb" ${PST} transform="translate(${218 + (i % 2) * 24} ${152 - i * 19})"/></g>`).join('')}${pl.slice(0, n).map(([a, b]) => `<path d="M-15 8Q-18-8-6-12Q10-14 15-2Q18 9 8 12Q-9 14-15 8Z" fill="#9aa7bb" ${PST} transform="translate(${a} ${b})"/>`).join('')}`, '背包裡的石頭', 360, 200, '#fdeef3'); };
      x.put(`<div class="psbox">${x.p('a1')}</div><div class="psfig" id="psFg">${pic()}</div>`); const H = $('psFg'); await new Promise(r => { x.hint = () => (n < 4 ? { svg: H, at: [(218 + ((4 - n) % 2) * 24) / 360, (152 - (4 - n) * 19) / 200] } : null); x.ev(H, 'click', e => { if (!e.target.closest('[data-b]') || n > 3) return; e.stopPropagation(); n++; S.tap(); H.innerHTML = pic(); if (n === 4) r(); }); }); S.ok(); x.add(x.bub('a2', 'love')); await x.next('下一關 ▶');
    } },
    { i: '⭕', n: '陪伴圈', run: async x => {
      const E = ['👨', '👩', '👵', '🧑‍🏫', '💬', '🏠', '🧒', '🤝', '🩹'], on = new Set(); x.put(x.bub('b1') + `<div class="psring">${E.map((e, i) => `<button data-a="${i + 1}"><i>${e}</i><span data-k="p${i + 1}">${x.s('p' + (i + 1))}</span></button>`).join('')}</div><div id="psSay"></div>`); const ok = () => on.size >= 3 && [1, 2, 3, 4, 5, 6, 9].some(i => on.has(i)); let said = 0; x.ev($('psE'), 'click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const i = +b.dataset.a; on[on.has(i) ? 'delete' : 'add'](i); b.classList.toggle('sel', on.has(i)); S.tap(); if (on.size >= 3 && !ok() && !said) { said = 1; $('psSay').innerHTML = x.bub('b3', 'think'); x.hush(); x.read(); } });
      await new Promise(r => { x.hint = () => [...document.querySelectorAll('.psring button')].find(b => !b.classList.contains('sel')); const s = x.every(200, () => { if (ok()) { s(); r(); } }); }); await x.next('選好了 ▶'); await x.card({ b: 'b2', m: 'love', pic: psPic(`<circle cx="180" cy="100" r="78" fill="#ffd9e4" ${PST} stroke-dasharray="9 8"/>${psG(180, 146, .95, psWen('love'))}${[...on].slice(0, 9).map((i, j, A) => { const t = j / A.length * 6.283 - 1.57; return `<circle cx="${(180 + 78 * Math.cos(t)).toFixed(0)}" cy="${(100 + 78 * Math.sin(t)).toFixed(0)}" r="19" fill="#fff" ${PST}/><text x="${(180 + 78 * Math.cos(t)).toFixed(0)}" y="${(108 + 78 * Math.sin(t)).toFixed(0)}" font-size="22" text-anchor="middle">${E[i - 1]}</text>`; }).join('')}`, '你的陪伴圈', 360, 200, '#fdeef3'), btn: '下一關 ▶' });
    } },
    { i: '🗣️', n: '怎麼開口', run: x => { const P = (f, t) => () => psPic(`${psF('yu', { x: 110, y: 190, k: 1.15, f, a: f === 'sad' ? 'hold' : 'down' })}${psF('lao', { x: 262, y: 192, k: 1.3, f: 'smile' })}${t ? psBub(250, 44, 150, 38, t, { s: 17, d: 10 }) : ''}`, '小雨和老師', 360, 200, '#fdeef3'); return x.quiz([{ pic: P('think'), q: 'c1', o: ['c1a', 'c1b'], y: 'c1y', n: 'c1n' }, { pic: P('think', '等一下好嗎？'), q: 'c2', o: ['c2a', 'c2b'], y: 'c2y', n: 'c2n' }, { pic: P('sad'), q: 'c3', o: ['c3a', 'c3b'], y: 'c3y', n: 'c3n' }]); } },
    { i: '🤫', n: '祕密分分看', run: async x => {
      const Q = [['d1', 0, '🎂'], ['d2', 1, '😣'], ['d3', 0, '🤝'], ['d4', 1, '🏠']]; for (let i = 0; i < 4; i++) { const [k, t, e] = Q[i]; x.put(`${i ? '' : x.bub('d0')}<div class="psbox psq1"><i>${e}</i>${x.p(k, null, 'psbigp')}</div><div class="psopt two"><button data-a="0"><i>🤐</i><span data-k="dk">可以守住</span></button><button data-a="1"><i>🙋</i><span data-k="dt">要告訴大人</span></button></div><div id="psSay"></div>`); await x.tap('[data-a]', b => { if (+b.dataset.a !== t) { b.disabled = true; S.no(); $('psSay').innerHTML = x.bub('dn', 'think'); x.hush(); x.read(); return; } b.classList.add('ok'); S.ok(); $('psSay').innerHTML = x.bub(k + 'y', 'love'); x.read(); x.show($('psSay')); return 1; }, t); await x.next(i < 3 ? '下一個 ▶' : '下一頁 ▶'); }
      await x.card({ h: `<div class="pstel"><div><b>113</b><span>保護專線，二十四小時</span></div><div>${x.p('h1')}</div></div><div class="pstel"><div><b>0800-003-123</b><span>哎喲喂呀兒童專線</span><span>週一到週五 16:30 到 19:30</span></div><div>${x.p('h2')}</div></div><div class="pstel"><div><b>110</b><span>警察</span></div><div>${x.p('h3')}</div></div>`, btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b'], y: 'y11', n: 'n1' }, { pic: () => psPic(`${psF('yu', { x: 122, y: 190, k: 1.15, f: 'sad', a: 'hold' })}${psF('an', { x: 232, y: 190, k: 1.15, f: 'smile', a: 'hold' })}`, '聽朋友說', 360, 200, '#fdeef3'), q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的說明', '<p>電話和時間在 2026 年 12 月 25 日查過：113 保護專線（衛生福利部，全年 24 小時，也有線上諮詢）；哎喲喂呀兒童專線 0800-003-123（兒福聯盟，國小六年級以下，週一到週五 16:30 到 19:30，國定假日休息）。</p><p>孩子跟您說難過的事時，先聽完，謝謝他願意說，再一起想辦法。孩子選了誰進陪伴圈，程式不會存下來。</p>']]
};
