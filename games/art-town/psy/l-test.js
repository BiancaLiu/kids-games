/* 【psy/l-test.js】心理學好好玩・第二站：怎麼記最牢（認識小怪獸、再看一次或考自己、最後一起考、走出一條路） */
/* 小怪獸：[名字, 顏色, 身體 0 圓 1 方 2 尖, 眼睛幾顆, 頭上 0 角 1 天線 2 毛 3 耳朵] */
const PSMO = [['波波', '#7cc36a', 0, 1, 1], ['嚕咪', '#ff9cae', 1, 2, 3], ['塔塔', '#4aa3df', 2, 3, 0], ['阿布', '#ffc93c', 0, 2, 2], ['吉古', '#8d6fd1', 1, 1, 0], ['妮可', '#f28a2e', 2, 2, 1], ['多多', '#5cc2b0', 0, 3, 3], ['卡嘰', '#e8685a', 1, 3, 2]];
const psMon = ([, c, b, e, h], x = 0, y = 0, k = 1) => psG(x, y, k, `${[`<path d="M-24-78L-36-104L-10-88M24-78L36-104L10-88" fill="#fff" ${PST}/>`, `<path d="M-14-84L-24-112M14-84L24-112" ${PST} stroke-width="4"/><circle cx="-24" cy="-114" r="7" fill="#fff" ${PST}/><circle cx="24" cy="-114" r="7" fill="#fff" ${PST}/>`, `<path d="M-22-82L-20-106L-8-90L0-112L8-90L20-106L22-82" fill="${c}" ${PST}/>`, `<circle cx="-30" cy="-82" r="14" fill="${c}" ${PST}/><circle cx="30" cy="-82" r="14" fill="${c}" ${PST}/>`][h]}<path d="M-16-6V4M16-6V4" stroke="${PI}" stroke-width="13" stroke-linecap="round"/>${[`<ellipse cx="0" cy="-46" rx="46" ry="44" fill="${c}" ${PST}/>`, `<rect x="-42" y="-90" width="84" height="86" rx="18" fill="${c}" ${PST}/>`, `<path d="M0-98Q18-60 50-10Q0 6-50-10Q-18-60 0-98Z" fill="${c}" ${PST}/>`][b]}${(e === 1 ? [0] : e === 2 ? [-16, 16] : [-22, 0, 22]).map(q => `<circle cx="${q}" cy="${b === 2 ? -44 : -54}" r="${e === 1 ? 16 : 10}" fill="#fff" ${PST}/><circle cx="${q}" cy="${b === 2 ? -43 : -53}" r="${e === 1 ? 7 : 4.6}" fill="${PI}"/>`).join('')}<path d="M-14-26Q0-14 14-26" fill="none" ${PST}/>`);
const psMonP = (i, lab = '小怪獸') => psPic(psMon(PSMO[i], 180, 176, 1.35), lab, 360, 200, '#eef4fb');
const psDay = () => { const d = new Date(); return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); };
const psMonEx = async (x, ord, A) => { const ok = {}; for (let j = 0; j < ord.length; j++) { const i = ord[j], N = psShuf([i, ...psShuf(PSMO.map((_, k) => k).filter(k => k !== i)).slice(0, 3)]); x.put(`<p class="pscnt">第 ${j + 1} 隻，一共 ${ord.length} 隻</p><div class="psfig">${psMonP(i)}</div><h3 class="psqq"${j ? '' : ' data-k="e1"'}>牠叫什麼名字？</h3><div class="psopt two">${N.map(k => `<button data-a="${k}">${PSMO[k][0]}</button>`).join('')}</div>`, j > 0); ok[i] = await x.tap('[data-a]', b => { const r = +b.dataset.a === i; b.classList.add(r ? 'ok' : 'no'); S[r ? 'ok' : 'no'](); return x.wait(500).then(() => (r ? 1 : 0)); }, L => Math.max(0, L.findIndex(b => +b.dataset.a === (window.psWrong && j % 2 ? N.find(k => k !== i) : i)))); } return { r: A.r.filter(i => ok[i]).length, t: A.t.filter(i => ok[i]).length }; };
PSL.test = {
  T: {
    q: '要記住新東西，一直看就好了嗎？',
    a1: '要記住新的東西，你覺得哪一種比較好？', a1a: '再看一次', a1b: '蓋起來，考考自己',
    b1: '這裡有八隻小怪獸，每一隻都有名字。一隻一隻認識牠們。', b2: '現在來練習。有些怪獸，請你再看一次。有些怪獸，請你先在心裡想牠的名字，再翻開來看。', b3: '再看一次，把名字記起來。', b4: '先想想看，牠叫什麼名字？想好了再翻開。',
    c1: '先休息一下，讓腦袋做別的事。把天空的星星都按掉。', c2: '好了！現在八隻怪獸一起考。', e1: '牠叫什麼名字？',
    d1: '上次的小怪獸還在這裡。隔了一天以上，更看得出哪一種方法記得牢。要不要再考一次？', d1a: '好，再考一次', d1b: '重新認識怪獸',
    r1: '考自己的那幾隻，你記得比較多！', r2: '這次兩種一樣多。才四隻對四隻，又只過了一下子，看不太出來。明天再回來考一次看看。', r3: '這次是再看一次的比較多。東西很少的時候，結果常常會剛好相反。明天再回來考一次看看。',
    y0: '要從腦袋裡找東西，就像走過一片草地。走走看！', y0b: '走得越多次，路就越清楚。考自己，就是再走一次。', y2: '美國的研究員，請四年級的孩子記二十四個詞。有些詞再看一次，有些詞要自己想出來。最後考試的時候，自己想出來的，記得比較多。', y3: '還有一個小祕密：分成好幾天，每天練一點，比一天練很久更牢。',
    q1: '明天要考生字，哪一種練習比較好？', q1a: '把課本蓋起來，自己寫寫看，再對答案', q1b: '看著課本，一直看', q1c: '用螢光筆全部塗滿', y11: '對！想不出來也沒關係，想一想，再看答案，也是很好的練習。', n1: '哪一種，是把東西從腦袋裡拿出來？',
    q2: '有十個新單字，怎麼安排比較好？', q2a: '今天練一下，明天和後天再練一下', q2b: '最後一天晚上，一次練完', y21: '對！一樣的時間，分開幾天練，會記得比較牢。', n2: '想想剛剛的小祕密。',
    card: '把書蓋起來，考考自己，比一直看更牢。分成幾天練，又更好。',
    home: '睡覺前不看書，把今天學到的三件事，說給家人聽。想不起來的，再去翻書。'
  },
  art: () => psPic(`${psMon(PSMO[0], 76, 176, 1)}${psMon(PSMO[2], 180, 180, 1.1)}${psMon(PSMO[5], 288, 176, 1)}${psTx(180, 32, '我叫什麼名字？', 20)}`, '三隻小怪獸', 360, 200, '#eef4fb'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { await x.pick({ pic: psPic(`${psF('mei', { x: 96, y: 188, k: 1.1, a: 'hold', f: 'smile' })}${psBook(96, 160, .85)}${psF('yu', { x: 262, y: 188, k: 1.1, a: 'point', f: 'think' })}${psBook(306, 188, .9, '#39a05e')}`, '兩種讀書方法'), p: 'a1', o: ['a1a', 'a1b'] }); } },
    { i: '👾', n: '認識怪獸', run: async x => {
      await x.card({ b: 'b1', pic: psPic([1, 3, 6].map((m, i) => psMon(PSMO[m], 76 + i * 104, 176, .95)).join(''), '小怪獸', 360, 200, '#eef4fb'), btn: '開始認識 ▶' }); const O = psShuf(PSMO.map((_, i) => i)); for (let j = 0; j < 8; j++) { x.put(`<p class="pscnt">第 ${j + 1} 隻，一共 8 隻</p><div class="psfig">${psMonP(O[j], PSMO[O[j]][0])}</div><div class="psword sm">${PSMO[O[j]][0]}</div>`, 1); await x.next('我記住了 ▶'); }
      const P = psShuf(O), A = { r: P.slice(0, 4), t: P.slice(4), at: psDay() }; await x.card({ b: 'b2', btn: '開始練習 ▶' }); let s = {}; for (const i of psShuf(P)) { const t = A.t.includes(i), k = t ? 'b4' : 'b3', first = !s[k]; s[k] = 1; x.put(`${first ? x.bub(k, t ? 'think' : 'smile') : `<p class="pscnt">${t ? '🤔 先想想看' : '👀 再看一次'}</p>`}<div class="psfig">${psMonP(i)}</div><div class="psword sm" id="psNm">${t ? '？' : PSMO[i][0]}</div>`, !first); if (t) { await x.next('翻開看名字'); $('psNm').textContent = PSMO[i][0]; S.tap(); } await x.next('下一隻 ▶'); }
      x.me('test', A);
    } },
    { i: '✏️', n: '考考看', run: async x => {
      let A = x.me('test'); if (!A || !A.t) A = x.me('test', { r: [0, 1, 2, 3], t: [4, 5, 6, 7], at: psDay() });
      const again = A.at < psDay() && !A.d; if (again) { const a = await x.pick({ b: 'd1', m: 'love', o: ['d1a', 'd1b'], two: 1 }); if (a) { psGo('play', 'test', 1); return new Promise(() => {}); } }
      else { x.put(x.bub('c1') + `<div class="psfig pssky" id="psFg">${Array.from({ length: 12 }, (_, i) => `<button data-s style="left:${8 + (i % 4) * 25 + rnd(-4, 4)}%;top:${16 + (i / 4 | 0) * 32 + rnd(-5, 5)}%" aria-label="星星">⭐</button>`).join('')}</div>`); let n = 0; await x.tap('[data-s]', b => { b.disabled = true; b.style.visibility = 'hidden'; beep([[500 + n * 30, .06]]); if (++n === 12) return 1; }); }
      await x.card({ b: 'c2', btn: '開始 ▶' }); const R = await psMonEx(x, psShuf([...A.r, ...A.t]), A); A = x.me('test'); if (again) A.d = 1; A.s = R; x.me('test', A);
    } },
    { i: '💡', n: '為什麼', run: async x => {
      const R = (x.me('test') || {}).s || { r: 2, t: 3 }; await x.card({ h: x.bars([['再看一次', R.r, '#8b93a3', `${R.r} 隻`], ['考自己', R.t, '#2f9c8c', `${R.t} 隻`]], { max: 4 }), b: R.t > R.r ? 'r1' : R.t === R.r ? 'r2' : 'r3', m: 'love' });
      let n = 0; x.put(`<div class="psbox">${x.p('y0')}</div><div class="psfig" id="psFg"></div><div id="psSay"></div>`); const dr = () => { $('psFg').innerHTML = psPic(`<rect width="360" height="200" fill="#a5d67c"/><path d="M30 168Q120 90 190 120T336 40" fill="none" stroke="#d9b98a" stroke-width="${n * 7}" stroke-linecap="round" opacity="${Math.min(1, .3 + n * .15)}"/>${Array.from({ length: 34 }, (_, i) => { const a = (i * 53) % 350 + 5, b = 30 + (i * 37) % 165; return `<path d="M${a} ${b}q-3-10-8-13M${a} ${b}q0-12 2-16M${a} ${b}q4-9 9-11" fill="none" stroke="#4d8f3e" stroke-width="3" stroke-linecap="round" opacity="${1 - n * .04}"/>`; }).join('')}<g transform="translate(326 44)"><path d="M-22 0V-24L0-42L22-24V0Z" fill="#ffc93c" ${PST}/><rect x="-7" y="-16" width="14" height="16" fill="#a9713f" ${PST}/></g>${n < 5 ? '' : psG(64, 176, .7, psWen('love'))}${n < 5 ? psG(36 + n * 8, 188, .6, psWen('smile')) : ''}`, '草地上的路'); }; dr(); while (n < 5) { await x.next(`走第 ${n + 1} 次`); n++; S.tap(); dr(); } $('psSay').innerHTML = x.bub('y0b', 'love'); x.read(); await x.next();
      await x.card({ h: x.bars([['再看一次', 44, '#8b93a3', '44%'], ['自己想', 55, '#2f9c8c', '55%']], { max: 100 }), p: ['y2', 'y3'], btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>Karpicke、Blunt、Smith（2016）：四年級學生（平均十歲）記 24 個詞，自己想出來的那一半，最後自由回憶 55%，再讀一次的 44%；另外兩個實驗也是同樣方向（42% 比 28%、77% 比 66%）。考試都在練習完不久，沒有隔很多天（PMC4786565）。</p><p>分散練習：Cepeda 等人（2006）整理 184 篇論文、317 個實驗的回顧（讀的是摘要）。</p><p>遊戲裡只有八隻怪獸，結果常常會因為剛好而不一樣。隔天再打開「考考看」，會出現「再考一次」。</p>']]
};
