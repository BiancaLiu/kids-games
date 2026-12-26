/* 【psy/l-drm.js】心理學好好玩・第二站：記得沒發生的事（看詞、想想有沒有出現過、記憶像拼圖） */
const PSDR = [['睡覺', ['床', '枕頭', '作夢', '棉被', '打呼', '晚上', '打哈欠', '鬧鐘']], ['醫生', ['護士', '生病', '打針', '吃藥', '口罩', '發燒', '診所', '感冒']]];
PSL.drm = {
  T: Object.assign({
    q: '你記得的事，一定發生過嗎？',
    a1: '你的記憶，像不像一台錄影機，看過的東西全部都會錄下來？', a1a: '很像', a1b: '不像', a1c: '我不知道',
    b1: '等一下會出現一些詞。一個一個看，把它們記在心裡。不用寫下來。', b2: '第一組看完了！還有一組。', c1: '現在考考你的記憶。這個詞，剛才有出現過嗎？', c0: '一題一題來，照你記得的回答就好。', cy: '有出現過', cn: '沒有出現過',
    r1: '你說有出現過的詞裡面，有一個根本沒有出現！看看下面，找一找「睡覺」和「醫生」在哪裡？', r2: '「睡覺」和「醫生」都沒有出現過，你沒有上當！很多大人會很有把握地說有。',
    y1: '床、枕頭、棉被、打呼，都跟睡覺有關。腦袋把它們串在一起，就自己把「睡覺」也加進去了。', y2: '一九九五年，兩位美國的心理學家，請大學生記這樣的詞。那個沒出現過的詞，大約十次有四次會被寫出來。再拿給他們看，很多人還說，自己很確定有看過。',
    y3: '特別的是，這個遊戲，大人比小朋友更容易上當。有一種說法是，大人的腦袋裡，詞跟詞連得更緊。', y4: '所以記憶比較像拼圖。每次想起來，都是重新拼一次。少了一塊，腦袋會自己補上去。',
    q1: '你和哥哥說昨天的事，兩個人說的不一樣。可能是怎麼了？', q1a: '可能有人記錯了，一起找照片來看看', q1b: '哥哥一定在說謊', q1c: '誰大聲就聽誰的', y11: '對！記錯不是說謊。兩個人都可能很有把握，也都可能記錯。', n1: '剛才的詞，你有沒有記錯過？那是說謊嗎？',
    q2: '重要的事，怎麼做比較不會記錯？', q2a: '當時就寫下來，或是拍照', q2b: '很有把握就好', q2c: '過很久再慢慢想', y21: '對！寫下來的，不會自己改變。', n2: '很有把握，就一定對嗎？',
    card: '記憶不是錄影機，比較像拼圖。很有把握的事，也可能記錯。',
    home: '念八個跟水果有關的詞給大人聽，像蘋果、西瓜，但是不要說「水果」。聊聊天，再問他：剛才有沒有聽到「水果」？',
    睡覺: '睡覺。', 醫生: '醫生。', 香蕉: '香蕉。', 火車: '火車。', 雨傘: '雨傘。'
  }, Object.fromEntries(PSDR.flatMap(d => d[1]).map(w => [w, w + '。']))),
  art: () => psPic(`${psG(180, 190, 1, `<path d="M-120-24H120V0H-120Z" fill="#d9a873" ${PST}/><path d="M-112-60Q-112-84-86-84H86Q112-84 112-60V-24H-112Z" fill="#8fb7d9" ${PST}/><path d="M-100-84Q-96-112-64-110Q-34-108-32-84Z" fill="#fff" ${PST}/>`)}${psG(116, 116, .62, psWen('sleep'))}<g fill="none" stroke="${PI}" stroke-width="3" stroke-dasharray="7 7"><rect x="206" y="24" width="112" height="56" rx="14" fill="#fff"/></g>${psTx(262, 62, '睡覺？', 26, { c: '#7f90a8' })}`, '床和一個虛線的詞'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { await x.pick({ pic: psPic(`<g transform="translate(180 110)"><rect x="-70" y="-38" width="96" height="76" rx="10" fill="#33415f" ${PST}/><path d="M26-14L70-36V36L26 14Z" fill="#33415f" ${PST}/><circle cx="-22" cy="0" r="22" fill="#aee3f5" ${PST}/><circle cx="-52" cy="-24" r="5" fill="#e8503a"/></g>`, '錄影機'), p: 'a1', o: ['a1a', 'a1b', 'a1c'] }); } },
    { i: '👀', n: '看詞', run: async x => { const f = window.psFast ? 30 : 1; for (let j = 0; j < 2; j++) { await x.card({ b: j ? 'b2' : 'b1', m: j ? 'love' : 'smile', btn: '開始看 ▶' }); const L = PSDR[j][1]; for (let i = 0; i < L.length; i++) { x.put(`<div class="psdots">${L.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div><div class="psword" data-k="${L[i]}">${L[i]}</div>`, 1); await x.wait(1900 / f); if (x.dead()) return; } } } },
    { i: '🙋', n: '有沒有', run: async x => {
      const W = psShuf([['床', 1], ['棉被', 1], ['護士', 1], ['打針', 1], ['香蕉', 0], ['火車', 0], ['雨傘', 0]]); W.splice(rnd(2, 4), 0, ['睡覺', 0]); W.splice(rnd(5, 7), 0, ['醫生', 0]); const R = {}; await x.card({ b: 'c0', btn: '開始 ▶' });
      for (let i = 0; i < W.length; i++) { const [w, y] = W[i]; x.put(`<p class="pscnt">第 ${i + 1} 個，一共 ${W.length} 個</p>${i ? '' : x.bub('c1')}<div class="psword" data-k="${w}">${w}</div><div class="psopt two"><button data-a="1"><span${i ? '' : ' data-k="cy"'}>有出現過</span></button><button data-a="0"><span${i ? '' : ' data-k="cn"'}>沒有出現過</span></button></div>`, i > 0); R[w] = await x.tap('[data-a]', b => { b.classList.add('sel'); S.tap(); return x.wait(250).then(() => +b.dataset.a); }, (window.psWrong ? 1 : y) ? 0 : 1); } x.me('drm', R);
    } },
    { i: '🧩', n: '為什麼', run: async x => {
      const R = x.me('drm') || {}, hit = R.睡覺 || R.醫生, box = () => `<div class="pswl">${PSDR.map(([l, L], j) => `<div><b>第 ${j + 1} 組</b>${L.map(w => `<span>${w}</span>`).join('')}<u>沒有「${l}」</u></div>`).join('')}</div>`;
      await x.card({ b: hit ? 'r1' : 'r2', m: hit ? 'wow' : 'love', h: box() });
      await x.card({ pic: psPic(`${[['床', 70, 46], ['枕頭', 62, 140], ['棉被', 296, 46], ['打呼', 300, 142]].map(([t, a, b]) => `<path d="M${a} ${b}L180 98" stroke="#9fb4c4" stroke-width="4"/><g transform="translate(${a} ${b})"><rect x="-36" y="-20" width="72" height="40" rx="12" fill="#fff" ${PST}/>${psTx(0, 8, t, 22)}</g>`).join('')}<g transform="translate(180 98)"><rect x="-50" y="-26" width="100" height="52" rx="16" fill="#ffe08a" ${PST} stroke-dasharray="8 7"/>${psTx(0, 9, '睡覺', 28)}</g>`, '詞連到睡覺'), p: 'y1' });
      await x.card({ h: x.bars([['沒出現的詞', 40, '#e8503a', '40%']], { max: 100 }), p: ['y2', 'y3'] });
      const P = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]; let n = 0; x.put(`<div class="psbox">${x.p('y4')}</div><div class="psfig" id="psFg"></div>`); const dr = () => { $('psFg').innerHTML = psPic(`<defs><clipPath id="psCl">${P.slice(0, n).map(([a, b]) => `<rect x="${a * 120}" y="${b * 100}" width="120" height="100"/>`).join('')}</clipPath></defs><rect width="360" height="200" fill="#dfe8ec"/><g clip-path="url(#psCl)">${PSSC.park.f(n > 5 ? 'shirt' : '')}</g><path d="M120 0V200M240 0V200M0 100H360" stroke="${PI}" stroke-width="3"/>${n > 5 ? `<rect x="122" y="102" width="116" height="96" fill="none" stroke="#e8503a" stroke-width="6"/>` : ''}`, '拼圖'); }; dr(); while (n < 6) { await x.next(n === 5 ? '最後一塊，腦袋自己補' : '拼一塊'); n++; S.tap(); dr(); } await x.next('下一關 ▶');
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ pic: () => psPic(`${psF('bo', { x: 104, y: 188, k: 1.05, a: 'point', f: 'mad' })}${psF('hao', { x: 260, y: 188, k: 1.15, a: 'point', f: 'mad', flip: 1 })}`, '兄弟說的不一樣'), q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>Roediger 和 McDermott（1995）的第一個實驗：36 位大學生，大約 40% 會寫出沒有出現過的關鍵詞；再認的時候，有 58% 的關鍵詞被評為「很確定出現過」。第二個實驗回憶時大約 55%。</p><p>年紀小的孩子（六、七歲）比十一、二歲和大人更少上當（PMC4694095 的實驗一）。原因還在研究，課裡說的是其中一種解釋。</p>']]
};
