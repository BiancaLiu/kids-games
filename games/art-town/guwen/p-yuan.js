/* 【guwen/p-yuan.js】古文好好玩・古詩：元日（放爆竹、喝屠蘇、換桃符） */
const gwNY = (h, o = {}) => gwPic(`${o.n ? gwBg.night(12) : `<rect width="360" height="240" fill="#ffe3c2"/>`}${o.s === 0 ? '' : o.n ? '' : gwSun(300, 50, 22, '#ff6f3c')}${gwBg.land(150, o.n ? '#4f6a5a' : '#e3cf9a')}${gwHouse(62, 162, 1.05, { c: '#8a3324' })}${gwHouse(300, 162, 1, { c: '#8a3324' })}${h}`, 360, 210, o.lab || '過年的村子');
/* 門上的桃符：n 1 新的、0 舊的 */
const gwTaoF = (x, y, k = 1, n = 1) => `<g transform="translate(${x} ${y}) scale(${k})" ${gwST(2.6)}><rect x="-13" y="-34" width="26" height="68" rx="4" fill="${n ? '#d9322a' : '#b9a58c'}"/>${n ? '<path d="M-6-22h12M-6-12h12M-4 0h8M-6 12h12M0-22v44" stroke="#ffe27a" stroke-width="3"/>' : '<path d="M-7-20l10 6M-4 4l8 4M-13 20l9-6M6 34l-2-12" stroke-width="2"/>'}<circle cy="-34" r="3" fill="${GI}"/></g>`;
const gwWang = o => gwMan(Object.assign({ h: 'cap', c: '#7d3b6b', b: '#3a3140' }, o));
GWP.yuan = {
  k: 'p', t: '元日', z: 'ㄩㄢˊ ㄖˋ', who: '王安石', when: '宋朝・九百多年前',
  T: {
    one: '砰砰砰！一千年前的小朋友，過年也好熱鬧。',
    s1: '「元日」就是新年的第一天，大年初一。宋朝的王安石，在這一天早上起來，聽到外面好吵。',
    s2: '砰！啪！大家把竹子丟進火裡燒，竹子會爆開，發出好大的聲音。他們說，這樣可以把壞東西嚇跑。',
    s3: '暖暖的春風吹過來，一家人坐在一起，喝一種過年才喝的藥酒，叫做屠蘇，希望整年都不生病。',
    s4: '太陽升起來了，照亮每一戶人家。大家把門上舊的桃符拿下來，換上新的。新的一年開始了！',
    qs: '古時候的人過年，為什麼要燒竹子？', qsa: '竹子會爆開，聲音很大，可以嚇跑壞東西', qsb: '要煮竹筍湯', qsc: '竹子太多了', ys: '對！所以叫做「爆竹」。', ns: '翻回去看看，竹子丟進火裡會怎麼樣？',
    wr: '你聽，這首詩有聲音、有味道，還有亮亮的顏色。',
    o3: '一起來過年！第一件事：把竹子一根一根丟進火裡。按一下竹子！', y1: '砰砰啪！好熱鬧，舊的一年過去了！', o2: '第二件事：喝屠蘇。古時候的規矩，從年紀最小的人開始喝。照順序點一點！', n2: '還有年紀更小的喔。從最小的開始。', y2: '全家都喝了！小朋友喝的是溫開水就好。', o1: '第三件事：把舊的桃符，通通換成新的！', y3: '每一家都換好了，看起來好新、好漂亮！', w3: '放爆竹、喝屠蘇、換桃符，新的一年開始了！',
    o4: '以前的東西，現在變成什麼了？把它們配成一對。', no4: '想想看，現在我們過年的時候，用的是什麼？', b1: '竹子變成了一串一串的鞭炮。', b2: '桃木做的桃符，變成了紅紙寫的春聯。', b3: '大年初一喝屠蘇，現在是一家人吃年夜飯、喝熱湯。', q4: '這首詩的心情是什麼樣子？', q4a: '開心，充滿希望', q4b: '難過，想要哭', q4y: '對！舊的過去了，新的來了，心裡暖暖的。', q4n: '有春風、有太陽，還有新的桃符，會難過嗎？', w4: '東西變了，可是過年想要平平安安的心情，一千年都沒有變。',
    o5: '「總把新桃換舊符」，後來的人用來說：用新的東西，代替舊的東西。',
    p1: '哪一件事是「換舊符」？', p1a: '牙刷用壞了，換一枝新的', p1b: '把玩具借給朋友', p1c: '把書放回書架', p1y: '對！新的來了，換掉舊的。', p1n: '找找看，哪一個是新的換掉舊的？',
    p2: '新年到了，心裡可以換上什麼「新桃符」？', p2a: '一個新的願望或好習慣', p2b: '去年生氣的事', p2c: '一直睡覺', p2y: '對！想一個新的願望，今年試試看。', p2n: '新桃符代表新的開始喔。',
    w5: '今年過年，你想換上什麼新的好習慣？'
  },
  L: [
    { o: '爆竹聲中一歲除，', z: 'ㄅㄠˋ ㄓㄨˊ ㄕㄥ ㄓㄨㄥ ㄧˊ ㄙㄨㄟˋ ㄔㄨˊ', m: '在砰砰啪啪的爆竹聲裡，舊的一年過去了，', w: [['爆竹', '燒竹子發出的聲音，像現在的鞭炮'], ['聲中', '聲音裡面'], ['一歲', '一年'], ['除', '過去了']] },
    { o: '春風送暖入屠蘇。', z: 'ㄔㄨㄣ ㄈㄥ ㄙㄨㄥˋ ㄋㄨㄢˇ ㄖㄨˋ ㄊㄨˊ ㄙㄨ', m: '春風吹來暖暖的感覺，大家高興的喝著屠蘇酒。', w: [['春風', '春天的風'], ['送暖', '把溫暖送過來'], ['入', '進到'], ['屠蘇', '過年喝的一種藥酒']] },
    { o: '千門萬戶曈曈日，', z: 'ㄑㄧㄢ ㄇㄣˊ ㄨㄢˋ ㄏㄨˋ ㄊㄨㄥˊ ㄊㄨㄥˊ ㄖˋ', m: '剛升起來的太陽，亮亮的照著每一戶人家，', w: [['千門萬戶', '好多好多人家'], ['曈曈', '太陽剛出來，亮亮的樣子'], ['日', '太陽']] },
    { o: '總把新桃換舊符。', z: 'ㄗㄨㄥˇ ㄅㄚˇ ㄒㄧㄣ ㄊㄠˊ ㄏㄨㄢˋ ㄐㄧㄡˋ ㄈㄨˊ', m: '大家都把舊的桃符，換成新的桃符。', w: [['總', '都'], ['把', ''], ['新桃', '新的桃符'], ['換', ''], ['舊符', '舊的桃符。桃符，是掛在門上的桃木板']] }
  ],
  art: () => gwNY(`${gwMan({ x: 140, y: 204, k: .92, h: 'boy', s: 1, c: '#d9322a', a: 'up', f: 'laugh' })}${gwMan({ x: 214, y: 204, k: .92, h: 'girl', c: '#e08aa0', a: 'up', f: 'laugh' })}${gwCrk(178, 116, .9, 1)}${gwCrk(110, 86, .6, 1)}${gwCrk(240, 80, .6, 1)}`, { lab: '小朋友過新年' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwNY(`${gwWang({ x: 180, y: 204, k: 1.2, a: 'up', f: 'laugh' })}${gwLab(180, 44, '王安石', 22)}`), 's1'],
      [() => gwNY(`${gwFlame(180, 196, 2)}${gwCrk(150, 120, .8, 1)}${gwCrk(214, 104, .9, 1)}${gwMan({ x: 98, y: 206, k: .84, h: 'boy', s: 1, c: '#d9322a', a: 'up', f: 'wow' })}${gwMan({ x: 268, y: 206, k: .84, h: 'girl', c: '#e08aa0', a: 'up', f: 'wow' })}${gwLab(180, 46, '砰！啪！', 32, '#ff6f3c')}`, { n: 1 }), 's2'],
      [() => gwPic(`${gwBg.floor(160)}<path d="M130 24H230V84H130Z" fill="#ffe3c2" ${gwST(4)}/>${gwSun(180, 58, 14, '#ff6f3c')}${gwMan({ x: 64, y: 186, k: 1, h: 'bun', g: '#e6e1d8', b: '#fff', c: '#8a7a5a', f: 'laugh', a: 'hold' })}${gwMom({ x: 296, y: 186, k: 1, a: 'hold', f: 'laugh' })}${gwMan({ x: 130, y: 184, k: .8, h: 'boy', s: 1, c: '#d9322a', a: 'up', f: 'laugh' })}${gwMan({ x: 232, y: 184, k: .8, h: 'girl', c: '#e08aa0', a: 'up', f: 'laugh' })}<path d="M40 178H320V196H40Z" fill="#a9713f" ${gwST()}/>${gwZhi(180, 174, .8)}${[90, 270].map(a => `<path d="M${a - 9} 162H${a + 9}L${a + 5} 176H${a - 5}Z" fill="#fff" ${gwST(2.4)}/>`).join('')}`, 360, 210, '一家人喝屠蘇'), 's3'],
      [() => gwPic(`<rect width="360" height="240" fill="#ffe3c2"/>${gwSun(60, 50, 26, '#ff6f3c')}<path d="M110 30H330V200H110Z" fill="#f3dcb4" ${gwST()}/><path d="M166 66H274V200H166Z" fill="#8a3324" ${gwST()}/><path d="M220 66V200" ${gwST()}/><circle cx="208" cy="134" r="5" fill="#ffe27a" ${gwST(2)}/><circle cx="232" cy="134" r="5" fill="#ffe27a" ${gwST(2)}/>${gwTaoF(140, 124, 1.1)}${gwTaoF(300, 124, 1.1)}<path d="M-4 200H364V244H-4Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 78, y: 206, k: 1, h: 'boy', s: 1, c: '#d9322a', a: 'point', f: 'laugh' })}`, 360, 210, '換上新的桃符'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🧨', n: '來過年', o: 'o3', run: async x => {
      const b = new Set(), X6 = [40, 96, 152, 208, 264, 320]; x.el.innerHTML = '<div id="gwPc"></div>'; const P = h => { $('gwPc').innerHTML = `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="過新年">${h}</svg>`; };
      const D1 = () => P(`${gwBg.night(14)}${gwBg.land(150, '#4f6a5a')}${gwFlame(180, 214, 2.6)}${X6.map((a, i) => gwT(i, a, 96 + (i % 2) * 22, 30, `<g class="${b.has(i) ? 'gwlaf' : ''}">${gwCrk(a, 100 + (i % 2) * 22, .86, b.has(i))}</g>`)).join('')}`); D1(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (b.has(i)) return; b.add(i); gwSfx('crack'); D1(); return b.size >= 6; }, () => $('gwPc').querySelector(`[data-f="${X6.findIndex((_, i) => !b.has(i))}"]`)); x.ok('y1'); await x.rest(300); await x.nextBtn('喝屠蘇 ▶');
      const M = [[{ h: 'boy', s: 1, c: '#d9322a', k: .7 }, '5歲'], [{ h: 'girl', c: '#e08aa0', k: .88 }, '9歲'], [{ h: 'bun', c: '#5b86c4', k: 1.08, b: '#3a3140' }, '40歲'], [{ h: 'bun', g: '#e6e1d8', b: '#fff', c: '#8a7a5a', k: 1 }, '70歲']], O = gwShuf([0, 1, 2, 3]); let k = 0;
      const D2 = () => P(`${gwBg.floor(176)}${O.map((m, i) => { const a = 48 + i * 88; return `<g data-f="${m}" class="gwtap">${gwMan(Object.assign({ x: a, y: 206, f: m < k ? 'laugh' : 'smile', a: m < k ? 'up' : 'down' }, M[m][0]))}<rect x="${a - 40}" y="60" width="80" height="156" fill="transparent"/>${gwLab(a, 50, M[m][1], 21)}${m < k ? `<path d="M${a - 10} 62H${a + 10}L${a + 6} 78H${a - 6}Z" fill="#fff" ${gwST(2.4)}/>` : ''}</g>`; }).join('')}`); D2(); x.mo('o2'); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { if (+f < k) return; if (+f !== k) return void x.no('n2'); k++; D2(); beep([[330 + k * 70, .12]]); return k >= 4; }, w => $('gwPc').querySelector(`[data-f="${w && k < 3 ? k + 1 : k}"]`)); x.ok('y2'); await x.rest(300); await x.nextBtn('換桃符 ▶');
      const c = new Set(), DR = [[50, 0], [140, 0], [230, 0], [320, 0]]; const D3 = () => P(`<rect width="360" height="240" fill="#ffe3c2"/>${gwSun(300, 30, 18, '#ff6f3c')}${[0, 1].map(r => `<g transform="translate(${r * 180} 0)"><path d="M8 60H172V214H8Z" fill="#f3dcb4" ${gwST()}/><path d="M-2 62L16 28H164L182 62Z" fill="#6f8396" ${gwST()}/><path d="M62 92H118V214H62Z" fill="#8a3324" ${gwST()}/><path d="M90 92V214" ${gwST()}/></g>`).join('')}<path d="M-4 212H364V244H-4Z" fill="#c9a874" ${gwST()}/>${[36, 144, 216, 324].map((a, i) => gwT(i, a, 140, 40, `<g class="${c.has(i) ? 'gwfade' : ''}">${gwTaoF(a, 140, 1.12, c.has(i) ? 1 : 0)}</g>`)).join('')}`); D3(); x.mo('o1'); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (c.has(i)) return; c.add(i); D3(); S.ok(); return c.size >= 4; }, () => $('gwPc').querySelector(`[data-f="${DR.findIndex((_, i) => !c.has(i))}"]`)); x.mo('y3', 'good'); await x.rest(300); x.win('w3');
    } },
    { i: '🧧', n: '以前現在', o: 'o4', run: async x => {
      x.el.innerHTML = '<div id="gwQ"></div>'; await gwPair(x, $('gwQ'), [['1', '🎋 燒竹子', '🧨 放鞭炮'], ['2', '🚪 桃木桃符', '🧧 紅紙春聯'], ['3', '🍶 喝屠蘇', '🍲 吃年夜飯']], 'no4', k => x.mo('b' + k, 'good')); await x.rest(300); await x.nextBtn('想一想心情 ▶'); $('gwQ').innerHTML = ''; await x.ask($('gwQ'), { q: 'q4', o: ['q4a', 'q4b'], y: 'q4y', n: 'q4n', two: 1 }); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('新桃換舊符', 'ㄒㄧㄣ ㄊㄠˊ ㄏㄨㄢˋ ㄐㄧㄡˋ ㄈㄨˊ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['桃符是什麼？', '<p>古時候的人相信桃木可以趕走壞東西，就在桃木板上畫門神或寫字，掛在大門兩邊。後來改成寫在紅紙上，就變成春聯。</p>'],
    ['為什麼屠蘇從最小的先喝？', '<p>古人說：小朋友過年又長大一歲，值得慶祝，所以先喝；老人家又少了一年，所以慢一點喝。屠蘇是藥酒，現在的小朋友不要喝酒喔。</p>'],
    ['王安石為什麼這麼高興？', '<p>有人說，這時候他正準備幫國家換上新的辦法，所以寫「新桃換舊符」，也是在說自己的心情。</p>'],
    ['為什麼有的書寫「爭插新桃」？', '<p>王安石的集子有的寫「爭插新桃換舊符」，《千家詩》寫「總把新桃換舊符」。現在大家比較熟的是「總把」。</p>']
  ]
};
