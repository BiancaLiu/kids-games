/* 【psy/l-wait.js】心理學好好玩・第四站：等一下有兩個（盯著看二十秒、忙二十秒、好等的方法、照實說棉花糖實驗） */
const psMar = (x, y, k = 1, c = '#fff') => psG(x, y, k, `<path d="M-24-34V-6Q0 8 24-6V-34" fill="${c}" ${PST}/><ellipse cy="-34" rx="24" ry="9" fill="${c}" ${PST}/>`);
const psPlt = (n, o = {}) => psPic(`<path d="M0 140H360V200H0Z" fill="#d9a873" ${PST}/><ellipse cx="180" cy="164" rx="${n > 1 ? 118 : 88}" ry="20" fill="#fff" ${PST}/>${n > 1 ? psMar(132, 160, 1.5, '#ffd9e4') + psMar(228, 160, 1.5) : psMar(180, 162, 1.9, '#ffd9e4')}${o.h || ''}`, n > 1 ? '兩個棉花糖' : '一個棉花糖', 360, 200, '#fdf3df');
PSL.wait = {
  T: {
    q: '等一下就有兩個，怎麼等比較不難？',
    a1: '棉花糖實驗，開始！桌上有一個棉花糖。如果你等一下，就可以有兩個。', a2: '第一種等法：什麼都不做，一直盯著它看。', a3: '時間到！記住剛剛的感覺。', b1: '第二種等法：一邊等，一邊玩。把泡泡全部戳破！', b2: '時間到！',
    c1: '哪一次，你覺得等比較久？', c1a: '盯著看的那一次', c1b: '戳泡泡的那一次', c1c: '一樣久', c2: '其實兩次都是二十秒，一樣長！', c3: '很多人會覺得，什麼都不做的時候，時間走得比較慢。如果你的感覺不一樣，也沒有關係。',
    d0: '小豪也在等第二個棉花糖。幫他選一個比較好等的方法。', d1: '棉花糖放在眼前，怎麼辦？', d1a: '拿碗蓋起來，看不到它', d1b: '拿近一點，聞聞看', d1y: '對！看不到，就比較不會一直想。', d2: '等的時候，做什麼好呢？', d2a: '唱歌、玩手指、想好玩的事', d2b: '一直想它有多好吃', d2y: '對！讓腦袋去忙別的事。', d3: '如果忍不住看到它，可以怎麼想？', d3a: '假裝它是一朵白白的雲', d3b: '想它甜甜軟軟的味道', d3y: '對！想成別的東西，就沒有那麼想吃了。', dn: '這樣做，會更想吃，還是比較不想？',
    y1: '五十多年前，美國的心理學家米歇爾，請四歲左右的孩子這樣等。他發現，看不到點心、想著別的事的孩子，可以等比較久。', y2: '所以，會等的人不是比較厲害，是用了好方法。方法可以學。', y3: '以前有人說，小時候等得到的人，長大會比較成功。後來研究員找了九百多個孩子再看一次，發現沒有差那麼多。家裡的狀況也很重要。', y4: '還有一個實驗：大人先說好要拿彩色筆來。有的大人真的拿來了，有的大人說沒有了。大人說話算話的那一組，孩子等的時間，大約是四倍久。', y5: '所以，沒有等也可能很有道理。說話算話，別人才願意等你。',
    q1: '還有十分鐘才可以開飯，肚子好餓。怎麼等比較好？', q1a: '去幫忙擺碗筷', q1b: '一直看著菜', q1c: '每一分鐘都問好了沒', y11: '對！忙一點別的事，時間就過得快。', n1: '哪一個，可以讓腦袋去忙別的事？',
    q2: '哥哥常常說等一下就還你，可是都沒有還。這次小雨不想等了。她怎麼了？', q2a: '她覺得可能等不到，這很有道理', q2b: '她就是沒有耐心', y21: '對！等不等，也要看對方說話算不算話。', n2: '想想看，彩色筆的那個實驗。',
    card: '等待有方法：蓋起來，去忙別的事。說話算話，別人才願意等你。',
    home: '今天等開飯或等公車的時候，跟家人一起唱一首歌，或是玩猜謎。看看時間是不是過得比較快。'
  },
  art: () => psPlt(2, { h: `${psF('hao', { x: 44, y: 150, k: 1, f: 'think' })}${psTx(180, 60, '等一下……', 26)}` }),
  st: [
    { i: '👀', n: '盯著看', run: async x => { await x.card({ pic: psPlt(1), p: ['a1', 'a2'], btn: '開始等 ▶' }); x.put(`<p class="psc psbignum">看著它，不要動</p><div class="psfig">${psPlt(1)}</div>`); await x.wait(window.psFast ? 500 : 20000); S.ok(); await x.card({ b: 'a3', m: 'smile', btn: '下一關 ▶' }); } },
    { i: '🫧', n: '戳泡泡', run: async x => {
      await x.card({ b: 'b1', btn: '開始 ▶' }); x.put(`<p class="psc psbignum">戳破泡泡！</p><div class="psfig psbbl" id="psFg"></div>`); const H = $('psFg'); let end = 0, n = 0; const add = () => { const b = document.createElement('button'); b.dataset.s = 1; b.setAttribute('aria-label', '泡泡'); b.style.cssText = `left:${rnd(4, 80)}%;top:${rnd(6, 72)}%;--z:${rnd(54, 76)}px;--h:${rnd(150, 330)}`; H.appendChild(b); }; for (let i = 0; i < 6; i++) add();
      x.ev(H, 'pointerdown', e => { const b = e.target.closest('[data-s]'); if (!b || end) return; b.remove(); n++; beep([[480 + (n * 60) % 420, .07]]); add(); }); x.hint = () => H.lastElementChild; await x.wait(window.psFast ? 500 : 20000); end = 1; x.hint = null; S.ok(); await x.card({ b: 'b2', m: 'love', h: `<p class="psc psbignum">戳破了 ${n} 個泡泡</p>` });
      x.me('wait', await x.pick({ b: 'c1', m: 'think', o: ['c1a', 'c1b', 'c1c'] })); await x.card({ h: x.bars([['盯著看', 20, '#8b93a3', '20 秒'], ['戳泡泡', 20, '#4aa3df', '20 秒']]), p: ['c2', 'c3'], btn: '下一關 ▶' });
    } },
    { i: '🧰', n: '好方法', run: async x => {
      const P = h => () => psPlt(1, { h }); await x.card({ b: 'd0', pic: psPlt(1, { h: psF('hao', { x: 56, y: 150, k: 1.05, f: 'think' }) }), btn: '開始 ▶' });
      await x.quiz([{ pic: P(psF('hao', { x: 60, y: 150, k: 1.05, f: 'wow' })), q: 'd1', o: ['d1a', 'd1b'], y: 'd1y', n: 'dn' }, { pic: () => psPic(`<path d="M0 140H360V200H0Z" fill="#d9a873" ${PST}/><path d="M112 162Q116 74 180 74T248 162Z" fill="#8fc3e8" ${PST}/><path d="M160 74q20-14 40 0" fill="none" ${PST} stroke-width="6"/>${psF('hao', { x: 60, y: 150, k: 1.05, f: 'think' })}`, '棉花糖被碗蓋住了', 360, 200, '#fdf3df'), q: 'd2', o: ['d2a', 'd2b'], y: 'd2y', n: 'dn' }, { pic: P(psF('hao', { x: 60, y: 150, k: 1.05, f: 'laugh', a: 'wave' }) + psCloud(290, 54, 1.2)), q: 'd3', o: ['d3a', 'd3b'], y: 'd3y', n: 'dn' }]);
    } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ pic: psPlt(2), p: ['y1', 'y2'] }); await x.card({ b: 'y3', m: 'think' });
      await x.card({ h: `<p class="pscnt">孩子等了多久</p>${x.bars([['說話算話', 12, '#39a05e', '約 12 分鐘'], ['沒有做到', 3, '#e8685a', '約 3 分鐘']])}`, p: ['y4', 'y5'], btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>Mischel、Ebbesen（1970）和 Mischel、Ebbesen、Zeiss（1972）：看得到點心、想著點心，會更難等。其中一個實驗，點心在眼前平均等 3 分鐘左右，看不到的平均等將近 9 分鐘。「想成一朵雲」是 Metcalfe、Mischel（1999）說的「冷靜的想法」。</p><p>Watts、Duncan、Quan（2018）用 918 個孩子重新看：小時候等多久和十五歲成績的關聯，只有以前說的一半左右，考慮家庭背景以後又少了大約三分之二。所以請不要拿這個實驗判斷孩子的將來。</p><p>Kidd、Palmeri、Aslin（2013）：28 個孩子，遇到說話算話的大人，平均等 12 分鐘左右，另一組大約 3 分鐘。</p>']]
};
