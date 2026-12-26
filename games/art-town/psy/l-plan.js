/* 【psy/l-plan.js】心理學好好玩・第五站：如果，就（會不會忘記、清楚的計畫、做我的卡、習慣要多久） */
const PSPI = ['吃完早餐', '放學回到家', '寫功課以前', '洗完澡', '躺到床上', '覺得生氣'], PSPT = ['喝一杯水', '把書包整理好', '看十分鐘的書', '說一件今天的好事', '慢慢呼吸四次', '準備明天的衣服'];
const psPlanC = (a, b) => `<div class="psplan"><div><b>如果</b><u>${a || '　　　'}</u></div><i>➜</i><div><b>就</b><u>${b || '　　　'}</u></div></div>`;
PSL.plan = {
  T: {
    q: '說好要做的事，怎麼才不會忘記？',
    a1: '來分類！看到動物按動物，看到水果按水果。還有一件事：看到香蕉的時候，不要按水果，要按星星。記住囉！', a2: '你兩次都記得按星星！', a3: '忙著分類的時候，很容易忘記按星星。大人也常常這樣，不是你不用心。', a4: '忙的時候，光靠「我要記得」，常常不夠。我們來找一個好方法。',
    b0: '這三個小朋友都有想做的事。幫他們選一個最清楚的計畫。', b1: '小安想早一點睡。', b1a: '如果八點半的鬧鐘響了，就去刷牙', b1b: '我要很努力，早點睡', b1c: '想睡的時候再說', b2: '阿寶想多喝水。', b2a: '如果下課鐘響了，就喝三口水', b2b: '我每天要喝很多水', b2c: '口渴再說', b3: '小雨一生氣就會大叫，她想改。', b3a: '如果覺得臉熱熱的，就先走開，慢慢呼吸', b3b: '我以後都不生氣', b3c: '叫小聲一點點', by: '對！看到什麼、聽到什麼，就做什麼。這樣最清楚。', bn: '這個計畫有說，什麼時候要做嗎？',
    c1: '換你了！選一個「如果」，再選一個「就」，做一張自己的計畫卡。', c2: '做好了！先從一張開始就好。這張卡會存在這台裝置上，下次可以再來改。',
    y1: '德國的心理學家葛維哲，把這種方法叫做「如果，就」計畫。他和同事整理了九十四個研究，發現平均起來，這樣計畫真的比較容易做到。後來他們又整理了六百多個，也是這樣。', y2: '因為「如果」就像一個小鈴鐺。看到牙刷、聽到鐘聲，腦袋就會想起來：現在要做這件事。', y3: '那要做多久，才會變成習慣？英國的研究發現，平均大約六十六天。不過差很多，有人十八天，有人算起來可能要兩百多天。', y4: '好消息是，中間忘記一天，影響很小，明天再做就好了。可是常常忘記，就比較難變成習慣。',
    q1: '哪一個是「如果，就」計畫？', q1a: '如果進到家門，就把鞋子排好', q1b: '我要當一個整齊的人', q1c: '希望鞋子自己排好', y11: '對！進家門是小鈴鐺，排鞋子是要做的事。', n1: '哪一個有小鈴鐺，也有要做的事？',
    q2: '你每天睡前看書，看了五天，昨天忘記了。怎麼辦？', q2a: '沒關係，今天繼續', q2b: '失敗了，不用再看了', y21: '對！忘記一天，不會讓前面的都不見。', n2: '想想剛剛的好消息。',
    card: '把想做的事，接在每天會遇到的事後面：如果什麼，就做什麼。',
    home: '把你的計畫卡寫在紙上，貼在「如果」會發生的地方。忘記一天也沒關係，明天再做。'
  },
  art: () => psPic(`<g transform="translate(94 100)"><rect x="-68" y="-56" width="136" height="112" rx="16" fill="#fff" ${PST}/><path d="M-26 18Q-26-32 0-34Q26-32 26 18Z" fill="#ffc93c" ${PST}/><path d="M-34 18H34M-7 25a8 8 0 0 0 14 0M0-34v-8" ${PST} stroke-width="4" fill="none"/>${psTx(0, -66, '如果', 20)}</g><path d="M174 100H204M194 88L208 100L194 112" fill="none" stroke="#6f63b8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(284 100)"><rect x="-60" y="-56" width="120" height="112" rx="16" fill="#fff" ${PST}/>${psCup(-4, 34, 1.8, '#7cc7f0')}${psTx(0, -66, '就', 20)}</g>`, '如果鐘響，就喝水', 360, 200, '#efedfa'),
  st: [
    { i: '🍌', n: '會不會忘記', run: async x => {
      const Q = '🐶🍎🐱🍇🐰🐸🍓🍌🐷🍉🐤🍊🐻🍌🍑'.match(/./gu), AN = '🐶🐱🐰🐸🐷🐤🐻'; await x.card({ p: 'a1', h: '<div class="ps3 psem"><div><i>🐾</i>動物</div><div><i>🍎</i>水果</div><div><i>🍌⭐</i>香蕉按星星</div></div>', btn: '開始 ▶' }); let ok = 0; x.put(`<div class="psq1 psbox"><i id="psIt" style="font-size:96px"></i></div><div class="psopt psth"><button data-a="a"><i>🐾</i>動物</button><button data-a="f"><i>🍎</i>水果</button><button data-a="s"><i>⭐</i>星星</button></div><p class="pscnt" id="psN"></p>`); let i = 0; const dr = () => { $('psIt').textContent = Q[i]; $('psN').textContent = `第 ${i + 1} 張，一共 ${Q.length} 張`; }; dr();
      await x.tap('[data-a]', b => { const c = Q[i], w = c === '🍌' ? 's' : AN.includes(c) ? 'a' : 'f', v = b.dataset.a; if (c === '🍌') { if (v === 's') { ok++; } S.tap(); } else { if (v !== w) { S.no(); return; } S.tap(); } if (++i === Q.length) return 1; dr(); }, L => L.findIndex(b => b.dataset.a === (Q[i] === '🍌' ? (window.psWrong ? 'f' : 's') : AN.includes(Q[i]) ? 'a' : 'f')));
      x.me('plan', Object.assign(x.me('plan') || {}, { ok })); await x.card({ h: `<p class="psc psbignum">香蕉出現 2 次，按了 ${ok} 次星星</p>${x.bub(ok === 2 ? 'a2' : 'a3', 'love')}<div class="psbox">${x.p('a4')}</div>`, btn: '下一關 ▶' });
    } },
    { i: '📝', n: '清楚的計畫', run: async x => { await x.card({ b: 'b0', btn: '開始 ▶' }); const P = (f, o, h) => () => psPic(`${psF(f, Object.assign({ x: 110, y: 190, k: 1.25 }, o))}${psThink(256, 82, 150, 104, h, -1)}`, '想做的事', 360, 200, '#efedfa'); await x.quiz([{ pic: P('an', { f: 'sleep' }, `<path d="M12-34A34 34 0 1 0 34 18A28 28 0 0 1 12-34Z" fill="#ffd45c" ${PST}/>`), q: 'b1', o: ['b1a', 'b1b', 'b1c'], y: 'by', n: 'bn' }, { pic: P('bo', { f: 'think' }, psCup(-2, 30, 1.7, '#7cc7f0')), q: 'b2', o: ['b2a', 'b2b', 'b2c'], y: 'by', n: 'bn' }, { pic: P('yu', { f: 'mad' }, `<path d="M-30-14Q-10-30 6-14T40-14M-34 12Q-14-4 4 12T38 12" fill="none" stroke="#7db6e8" stroke-width="6" stroke-linecap="round"/>`), q: 'b3', o: ['b3a', 'b3b', 'b3c'], y: 'by', n: 'bn' }]); } },
    { i: '🃏', n: '我的計畫卡', run: async x => {
      const M = x.me('plan') || {}; let a = M.a, b = M.b; if (!PSPI.includes(a)) a = ''; if (!PSPT.includes(b)) b = ''; x.put(`${x.bub('c1')}<div id="psFg">${psPlanC(a, b)}</div>${[['如果', PSPI, 'i'], ['就', PSPT, 't']].map(([t, L, k]) => `<div class="pschip"><b>${t}</b><div>${L.map(l => `<button data-c="${k}:${l}" class="${l === a || l === b ? 'sel' : ''}">${l}</button>`).join('')}</div></div>`).join('')}`); x.ev($('psE'), 'click', e => { const c = e.target.closest('[data-c]'); if (!c) return; const [k, l] = c.dataset.c.split(':'); if (k === 'i') a = l; else b = l; c.parentNode.querySelectorAll('button').forEach(z => z.classList.toggle('sel', z === c)); S.tap(); $('psFg').innerHTML = psPlanC(a, b); }); await new Promise(r => { x.hint = () => (!a ? document.querySelector('#psE [data-c^="i:"]') : !b ? document.querySelector('#psE [data-c^="t:"]') : null); const s = x.every(200, () => { if (a && b) { s(); r(); } }); }); await x.next('做好了 ▶'); x.me('plan', Object.assign(x.me('plan') || {}, { a, b })); await x.card({ h: psPlanC(a, b), b: 'c2', m: 'love', btn: '下一關 ▶' });
    } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ pic: PSL.plan.art(), p: ['y1', 'y2'] }); await x.card({ h: `<p class="pscnt">變成習慣要幾天</p>${x.bars([['最快', 18, '#39a05e', '18 天'], ['平均', 66, '#8f84d8', '66 天'], ['最慢', 254, '#e8a93a', '估 254 天']])}`, p: ['y3', 'y4'], btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>Gollwitzer、Sheeran（2006）整理 94 個實驗：「如果，就」計畫（implementation intentions）對達成目標有中等以上的幫助（d = .65）。Sheeran 等人後來整理 642 個，效果在 .27 到 .66 之間，寫成「如果，就」、本來就想做、又練習過的，效果比較大（兩篇讀的都是摘要）。</p><p>Lally 等人（2010，倫敦大學學院）：96 位大學生參加，82 位做完。養成每天的習慣平均 66 天，最快 18 天；254 天是推算的，因為研究只做了 84 天。漏掉一次影響很小，常常漏掉就有差（讀的是英國心理學會的整理）。</p><p>孩子做的計畫卡只存在這台裝置。</p>']]
};
