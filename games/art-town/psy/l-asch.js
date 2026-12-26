/* 【psy/l-asch.js】心理學好好玩・第四站：大家都這樣選（自己選線、朋友先選、說真話和道歉、為什麼） */
/* 題目：[左邊的長度, 三條的長度, 對的是第幾條（0 起算）] */
const PSAQ = [[96, [62, 96, 128], 1], [120, [120, 84, 146], 0], [74, [108, 48, 74], 2], [88, [88, 122, 58], 0], [112, [78, 142, 112], 2], [82, [54, 82, 116], 1], [126, [92, 126, 150], 1], [68, [98, 40, 68], 2], [104, [104, 70, 136], 0]];
const PSAF = ['an', 'bo', 'mei', 'hao'];
const psAsch = (q, say, H = 176) => { const [a, L] = PSAQ[q]; return psPic(`<rect x="16" y="10" width="74" height="${156}" rx="8" fill="#fff" ${PST}/><path d="M53 ${158}v${-a}" stroke="${PI}" stroke-width="8"/><rect x="118" y="10" width="226" height="156" rx="8" fill="#fff" ${PST}/>${L.map((l, i) => `<path d="M${158 + i * 73} 140v${-l * .82}" stroke="${PI}" stroke-width="8"/>${psTx(158 + i * 73, 160, i + 1, 17, { c: '#c98a12' })}`).join('')}`.replace(/M53 158v-(\d+)/, (m, l) => `M53 140v${(-l * .82).toFixed(1)}`) + (say ? PSAF.map((f, i) => { const v = say[i], on = v >= 0; return psF(f, { x: 50 + i * 87, y: 296, k: .92, a: on ? 'hold' : 'down', f: on ? 'smile' : 'think' }) + (on ? `<g transform="translate(${50 + i * 87} 266)"><rect x="-21" y="-19" width="42" height="36" rx="7" fill="#ffc93c" ${PST}/>${psTx(0, 8, v + 1, 24)}</g>` : ''); }).join('') : ''), '哪一條一樣長', 360, say ? 306 : H, '#fdf3df'); };
PSL.asch = {
  T: {
    q: '大家都選那個，我也要選嗎？',
    a1: '看左邊那一條線。右邊三條，哪一條跟它一樣長？', l1: '第一條', l2: '第二條', l3: '第三條', a2: '很容易，對不對？接下來，有四個朋友跟你一起玩。他們先選，最後才輪到你。', a3: '輪到你了。你選哪一條？',
    d1: '老實跟你說：這四個朋友，是我請來的小演員。有幾次，是我請他們故意選錯的。', d2: '對不起，我沒有先告訴你。因為先說了，就看不出來大家的選擇，會不會影響你。', d3: '心理學家做完這種實驗，也一定要把真相說清楚。', ra: '每一次，你都選自己看到的。有沒有哪一次，心裡偷偷想：是不是我看錯了？那也很正常。', rb: '有幾次，你跟大家選了一樣的。很多大人也會這樣，這不是不好，也不是笨。',
    y1: '一九五零年代，美國的心理學家阿希，請大學生這樣玩。大家故意選錯的時候，大約每三次，就有一次會跟著選錯。', y2: '二零二三年，瑞士的研究員，請兩百多個人再做一次，結果差不多。不過把以前重做過的四十四個研究合起來看，少了一點，大約每四次有一次。', y3: '為什麼呢？有的人想：這麼多人都這樣選，可能是我看錯了。有的人心裡知道，可是不想跟大家不一樣。', y4: '還有一個大發現：只要有一個朋友說出真正的答案，跟著選錯的人，就變得很少很少。',
    y5: '跟著大家，有時候很好用。排隊、過馬路、輪流玩，大家一起做比較安全。可是大家在做不對的事，就不用跟。',
    q1: '大家都在笑一個同學，你覺得不對。可以怎麼做？', q1a: '不跟著笑，陪陪他，再告訴老師', q1b: '大家都笑，我也笑', y11: '對！只要有一個人不一樣，他就不孤單，別人也比較敢說。', n1: '如果被笑的是你，你希望有人怎麼做？',
    q2: '哪一種「跟著大家」，是好的？', q2a: '大家排隊，我也排隊', q2b: '大家闖紅燈，我也闖', q2c: '大家不理新同學，我也不理', y21: '對！先想一想，這件事好不好，再決定要不要跟。', n2: '跟著做，會不會有人受傷或難過？',
    card: '大家都選的，不一定對。先相信自己看到的，也可以當第一個說出來的人。',
    home: '跟家人投票選晚餐以前，每個人先把答案寫在紙上，再一起打開。想想看，為什麼這樣比較公平？'
  },
  art: () => psPic(`${['an', 'bo', 'mei', 'hao', 'yu'].map((k, i) => psF(k, { x: 42 + i * 69, y: 196, k: .98, a: 'hold', f: i === 4 ? 'think' : 'smile' }) + `<g transform="translate(${42 + i * 69} 164)"><rect x="-20" y="-18" width="40" height="34" rx="7" fill="${i === 4 ? '#fff' : '#ffc93c'}" ${PST}/>${psTx(0, 8, i === 4 ? '?' : 3, 23)}</g>`).join('')}<path d="M52 66V20M126 66V34M186 66V44M246 66V20M306 66V52" stroke="${PI}" stroke-width="7"/>`, '四個朋友選三，你選哪一個', 360, 200, '#fdf3df'),
  st: [
    { i: '📏', n: '自己選', run: async x => { for (let j = 0; j < 3; j++) { x.put(`<p class="pscnt">第 ${j + 1} 題，一共 3 題</p><div class="psbox"${j ? ' hidden' : ''}>${x.p('a1')}</div><div class="psfig">${psAsch(j)}</div><div class="psadj tri">${[0, 1, 2].map(i => `<button data-a="${i}">${x.s('l' + (i + 1))}</button>`).join('')}</div>`); const c = PSAQ[j][2]; await x.tap('[data-a]', b => { if (+b.dataset.a !== c) { b.disabled = true; b.style.opacity = .45; S.no(); return; } S.ok(); b.classList.add('ok'); return x.wait(500).then(() => 1); }, L => L.findIndex(b => +b.dataset.a === c)); } } },
    { i: '👥', n: '大家先選', run: async x => {
      await x.card({ b: 'a2', pic: psAsch(3, [-1, -1, -1, -1]), btn: '開始 ▶' }); const R = [[3, null], [4, 1], [5, null], [6, 0], [7, 0], [8, 1, 2]], got = []; // [題號, 大家故意選錯的那一條, 說真話的是第幾個朋友]
      for (let j = 0; j < R.length; j++) { const [q, w, al] = R[j], c = PSAQ[q][2], A = PSAF.map((_, i) => (w == null || i === al ? c : w)), say = [-1, -1, -1, -1]; x.put(`<p class="pscnt">第 ${j + 1} 題，一共 6 題</p><div class="psfig" id="psFg">${psAsch(q, say)}</div><div id="psSay"></div>`); for (let i = 0; i < 4; i++) { await x.wait(window.psFast ? 20 : i ? 900 : 1300); say[i] = A[i]; beep([[420 + i * 40, .08]]); $('psFg').innerHTML = psAsch(q, say); } await x.wait(window.psFast ? 20 : 500);
        $('psSay').innerHTML = `${j ? '' : `<div class="psbox" style="margin-bottom:10px">${x.p('a3')}</div>`}<div class="psadj tri">${[0, 1, 2].map(i => `<button data-a="${i}">${x.s('l' + (i + 1))}</button>`).join('')}</div>`; if (!j) x.read(); x.show($('psSay')); const v = await x.tap('[data-a]', b => { b.classList.add('ok'); S.tap(); return x.wait(400).then(() => +b.dataset.a); }, L => L.findIndex(b => +b.dataset.a === (window.psWrong && w != null ? w : c))); got.push([q, w, v]); }
      x.me('asch', got);
    } },
    { i: '🎬', n: '說真話', run: async x => {
      await x.card({ pic: psPic(`${PSAF.map((f, i) => psF(f, { x: 46 + i * 60, y: 192, k: .92, a: i % 2 ? 'wave' : 'up', f: 'laugh' })).join('')}${psG(310, 192, 1.05, psWen('sad'))}`, '小演員和問問', 360, 200, '#fdf3df'), p: ['d1', 'd2', 'd3'], btn: '看我的選擇 ▶' });
      const G = (x.me('asch') || [[4, 1, 2], [6, 0, 1], [7, 0, 2], [8, 1, 0]]).filter(g => g[1] != null), n = G.filter(g => g[2] === g[1]).length; await x.card({ h: `<div class="psasch">${G.map(([q, w, v]) => `<div><span>朋友選錯</span><b>${w + 1}</b><span>真的是</span><b>${PSAQ[q][2] + 1}</b><span>你選</span><b class="me">${v + 1}</b></div>`).join('')}</div>`, b: n ? 'rb' : 'ra', m: 'love', btn: '下一關 ▶' });
    } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ h: `<p class="pscnt">大家故意選錯時，跟著選錯的次數</p>${x.bars([['1950 年代', 36, '#c98a12', '約 36%'], ['2023 年', 33, '#e8a93a', '約 33%'], ['44 個研究', 25, '#d9c08a', '約 25%']], { max: 100 })}`, p: ['y1', 'y2', 'y3'] }); await x.card({ h: `<p class="pscnt">跟著選錯的次數</p>${x.bars([['大家都錯', 36, '#c98a12', '約 36%'], ['有人說真話', 5, '#39a05e', '約 5%']], { max: 100 })}`, p: 'y4' });
      await x.card({ pic: psPic(`<path d="M0 160H360V200H0Z" fill="#a5d67c" ${PST}/>${['hao', 'mei', 'an', 'bo'].map((k, i) => psF(k, { x: 120 + i * 56, y: 190, k: .95 })).join('')}<g transform="translate(46 180)"><path d="M0 0V-104" ${PST} stroke-width="6"/><circle cy="-116" r="24" fill="#4aa3df" ${PST}/><path d="M-10-110q10-22 20 0z" fill="#fff"/></g>`, '大家在排隊', 360, 200, '#fdf3df'), p: 'y5', btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>阿希 1950 年代的實驗：大家故意選錯時，約三分之一的回答跟著錯，大約四個人裡有一個從頭到尾都沒有跟；只要有一個人不跟著大家，就降到大約 5%（讀的是維基百科和 Simply Psychology 的整理）。</p><p>Franzen、Mader（2023）在瑞士請 202 個人重做，大約 33%；答對有獎金時降到 25%。文章也提到，以前 44 個重做的研究平均大約 25%。另一篇整理 133 個研究的分析發現，在美國，跟著選的情形從 1950 年代以後變少了（讀的是摘要）。</p><p>四歲的孩子也會：Haun、Tomasello（2011）的實驗裡，24 個孩子有 18 個至少跟著錯一次（讀的是馬克斯普朗克學會的新聞稿）。所以孩子跟著選，不代表沒有主見。</p><p>遊戲裡的朋友是畫出來的，壓力比真人小很多。孩子選了什麼只存在這台裝置。</p>']]
};
