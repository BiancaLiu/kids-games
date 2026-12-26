/* 【psy/l-mine.js】心理學好好玩・畢業：我的小研究（選題目、先猜、問三個人以上、看結果、研究員證書）。只記票數，不記名字 */
const PSBK = `<path d="M0-52C30-66 58-40 48-14C66 8 48 40 18 40C2 58-34 52-40 26C-66 14-62-22-36-30C-34-48-16-58 0-52Z" fill="#ff9cae" ${PST}/>`, PSKK = `<path d="M0-62L14-24L50-44L32-8L64 8L28 18L36 54L4 30L-24 58L-22 20L-62 18L-30-4L-52-38L-14-24Z" fill="#7cc7f0" ${PST}/>`;
const PSRQ = {
  bk: { i: '💥', o: [['圓圓的', PSBK], ['尖尖的', PSKK]] }, ln: { i: '📏', o: [['上面', '#e8503a'], ['下面', '#3d7fc4'], ['一樣長', '#8f84d8']] }, cl: { i: '🎨', o: [['黃色', '#ffd22e'], ['藍色', '#3d7fc4'], ['黑色', '#33384a'], ['粉紅色', '#ff9cc0']] }
};
const psRqPic = k => (k === 'bk' ? psPic(`${psG(102, 100, 1.2, PSBK)}${psG(258, 100, 1.2, PSKK)}`, '一個圓圓的，一個尖尖的', 360, 200, '#fff6ec') : k === 'ln' ? psPic(`<g fill="none" stroke="${PI}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M100 62H260M74 38L100 62L74 86M286 38L260 62L286 86"/><path d="M100 146H260M126 122L100 146L126 170M234 122L260 146L234 170"/></g>`, '兩條線', 360, 200, '#fff6ec') : psPic(PSRQ.cl.o.map(([, c], i) => `<circle cx="${54 + i * 84}" cy="100" r="36" fill="${c}" ${PST} stroke-width="4"/>`).join(''), '四種顏色', 360, 200, '#fff6ec'));
PSL.mine = {
  T: {
    q: '換你來研究別人，好不好？',
    a1: '你已經玩過好多實驗了。現在換你當研究員！選一個你想知道的問題。', bk: '波巴和奇奇是兩個怪獸的名字。哪一個是波巴？', ln: '上面和下面這兩條橫線，哪一條比較長？', cl: '哪一個顏色，最像「快樂」？',
    b1: '開始問人以前，研究員要先說好三件事。每一件都按一下。', p1: '先問一聲：可以請你玩一個小實驗嗎？不想玩也沒關係。', p2: '不寫下名字，只記有幾個人選。', p3: '玩完以後，把這個實驗在做什麼，說給他聽。', b2: '先猜猜看，大部分的人會選哪一個？先猜再做，才不會看到結果，才說我早就知道。',
    c1: '把手機拿給第一個人看。你不要先說你覺得是哪個，也不要偷偷提示。', c2: '記好了！請換下一個人。', c3: '最少問三個人，問越多越好。你自己也可以算一個。',
    d1: '這就是你的研究結果！', dy: '跟你猜的一樣！', dn: '跟你猜的不一樣！這也是很棒的發現。', dt: '有兩個一樣多，還看不出來。可以再多問幾個人。', d2: '研究員只說看到的事。哪一句話比較好？', d2a: '我問的這幾個人裡，是這樣選的', d2b: '全世界的人，都會這樣選', d2y: '對！你只問了幾個人，不能說全世界。', d2n: '你有問過全世界的人嗎？',
    ebk: '真的研究員，問了說二十五種語言的九百多個人。大約十個人裡，有七個說，圓圓的是波巴。', ebk2: '有趣的是，說中文的那一組，沒有這樣選。為什麼會這樣？研究員也還在找答案。', eln: '其實兩條一樣長！這就是你在第一站看過的箭頭圖。一百多年前就有人發現，到現在大家還是會被騙。', ecl: '真的研究員，問了三十個國家的四千多個人。很多地方的人，都覺得黃色最像快樂。不過每個國家，也有一點不一樣。',
    f1: '恭喜你！你自己問問題、先猜、找人試、看結果，還照實說出來。心理學家就是這樣做研究的。', f2: '以後對人有好奇的事，就可以自己試試看。記得，要先問過別人願不願意。',
    card: '我也可以做研究：問問題，先猜，請人試，數一數，再照實說出來。',
    home: '想一個你自己的問題，例如「大家喜歡先吃菜，還是先吃飯」。問五個人，把結果畫成圖。'
  },
  art: () => psPic(`${psG(92, 192, 1.35, psWen('love'))}<g transform="translate(240 104)"><rect x="-78" y="-74" width="156" height="142" rx="12" fill="#fff" ${PST}/><rect x="-30" y="-86" width="60" height="22" rx="8" fill="#e8a93a" ${PST}/><path d="M-54 44H56" ${PST}/><rect x="-46" y="-8" width="26" height="52" fill="#ff9cae" ${PST}/><rect x="-10" y="-38" width="26" height="82" fill="#7cc7f0" ${PST}/><rect x="26" y="16" width="26" height="28" fill="#ffd22e" ${PST}/></g>`, '問問和研究記錄板', 360, 200, '#fff0e6'),
  st: [
    { i: '❓', n: '選問題', run: async x => { x.put(`${x.bub('a1')}<div class="psrq">${Object.keys(PSRQ).map(k => `<button data-a="${k}"><span class="psart">${psRqPic(k)}</span><b data-k="${k}">${x.s(k)}</b></button>`).join('')}</div>`); const k = await x.tap('[data-a]', b => { b.classList.add('sel'); S.tap(); return x.wait(400).then(() => b.dataset.a); }, window.psWrong ? 2 : 0); x.me('mine', { k, n: PSRQ[k].o.map(() => 0) }); } },
    { i: '🤝', n: '先說好', run: async x => {
      const M = x.me('mine') || x.me('mine', { k: 'bk', n: [0, 0] }); let n = 0; x.put(`${x.bub('b1')}<div class="psvow">${['p1', 'p2', 'p3'].map((k, i) => `<button data-a="${k}"><i>${['🙋', '🔒', '💬'][i]}</i><span data-k="${k}">${x.s(k)}</span><u>我會</u></button>`).join('')}</div>`); await x.tap('[data-a]', b => { b.disabled = true; b.classList.add('ok'); b.querySelector('u').textContent = '✓'; S.ok(); if (++n === 3) return 1; }); await x.next(); const Q = PSRQ[M.k]; x.put(`${x.bub('b2', 'think')}<div class="psfig">${psRqPic(M.k)}</div><h3 class="psqq" data-k="${M.k}">${x.s(M.k)}</h3><div class="psopt two">${Q.o.map(([t], i) => `<button data-a="${i}">${t}</button>`).join('')}</div>`); M.g = await x.tap('[data-a]', b => { b.classList.add('sel'); S.tap(); return x.wait(400).then(() => +b.dataset.a); }); M.n = Q.o.map(() => 0); x.me('mine', M);
    } },
    { i: '📋', n: '去問人', run: async x => {
      const M = x.me('mine') || x.me('mine', { k: 'bk', n: [0, 0], g: 0 }), Q = PSRQ[M.k], tot = () => M.n.reduce((a, b) => a + b, 0); await x.card({ p: ['c1', 'c3'], pic: psPic(`${psF('an', { x: 110, y: 190, k: 1.2, a: 'point' })}${psPhone(166, 130, .9)}${psF('ama', { x: 262, y: 190, k: 1.25, f: 'smile' })}`, '把手機拿給阿嬤看', 360, 200, '#fff0e6'), btn: '第一個人準備好了 ▶' });
      for (;;) { x.put(`<p class="pscnt">第 ${tot() + 1} 個人</p><div class="psfig">${psRqPic(M.k)}</div><h3 class="psqq" data-k="${M.k}">${x.s(M.k)}</h3><div class="psopt two">${Q.o.map(([t], i) => `<button data-a="${i}">${t}</button>`).join('')}</div>`); const v = await x.tap('[data-a]', b => { S.tap(); return +b.dataset.a; }, () => (tot() % 3 ? 0 : 1)); M.n[v]++; x.me('mine', M); const t = tot(); x.put(`${x.bub('c2', 'love')}<p class="psc psbignum">已經問了 ${t} 個人</p>`); if (t < 3) { await x.next('下一個人準備好了 ▶'); continue; } if (await x.next('問完了，看結果 ▶', '再問一個人') === 0) break; }
    } },
    { i: '📊', n: '看結果', run: async x => {
      let M = x.me('mine') || {}; if (!M.n || !M.n.some(Boolean)) M = { k: M.k || 'bk', n: PSRQ[M.k || 'bk'].o.map((_, i) => (i ? 1 : 2)), g: 0 }; const Q = PSRQ[M.k], m = Math.max(...M.n), top = M.n.filter(v => v === m).length, C = ['#ff9cae', '#7cc7f0', '#8f84d8', '#ffc93c']; await x.card({ h: `<h3 class="psqq">${x.s(M.k)}</h3>${x.bars(Q.o.map(([t, c], i) => [t, M.n[i], /^#/.test(c) ? c : C[i], `${M.n[i]} 人`]))}<div class="psbox">${x.p('d1')}</div>${x.bub(top > 1 ? 'dt' : M.n[M.g] === m ? 'dy' : 'dn', 'love')}` }); await x.quiz([{ q: 'd2', o: ['d2a', 'd2b'], y: 'd2y', n: 'd2n' }]); await x.card({ pic: psRqPic(M.k), p: M.k === 'bk' ? ['ebk', 'ebk2'] : 'e' + M.k, btn: '下一關 ▶' });
    } },
    { i: '🎓', n: '研究員證書', run: async x => { const d = new Date(), n = ((x.me('mine') || {}).n || []).reduce((a, b) => a + b, 0) || 3; S.win(); confetti(['🎓', '⭐', '🧠', '🎉']); await x.card({ h: `<div class="pscert"><div>${psWho('love')}</div><h3>小小心理研究員</h3><p>完成了自己的小研究，問了 ${n} 個人</p><p>${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日</p></div>`, p: ['f1', 'f2'], btn: '收下證書 ▶' }); } }
  ],
  more: [['給大人：這一課的來源', '<p>波巴和奇奇：Ćwiek 等人（2022）917 個人、25 種語言，估計平均約 72% 會選對應的形狀；25 種裡有 17 種看得很清楚，中文（49 人）、羅馬尼亞文、土耳其文等沒有看到。</p><p>兩條線：繆勒萊爾錯覺（Müller-Lyer，1889）。顏色和情緒：Jonauskaite 等人（2020）4,598 人、30 個國家。</p><p>只記票數，不記名字，也只存在這台裝置。請陪孩子練習先問「可以嗎」。</p>']]
};
