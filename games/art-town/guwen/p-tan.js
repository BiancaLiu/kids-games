/* 【guwen/p-tan.js】古文好好玩・古詩：小池（用放大鏡看小小的東西、帶蜻蜓飛過去） */
const gwXc = (h, o = {}) => `<rect width="360" height="240" fill="#d6f0f5"/><path d="M-4 70Q90 56 180 66T364 60V244H-4Z" fill="#b5dc86" ${gwST()}/>${gwTree(300, 84, 1)}${o.t2 === 0 ? '' : gwTree(242, 72, .6, '#63ad62')}<path d="M10 130Q40 92 130 92H262Q352 96 350 150Q346 214 210 218Q20 222 10 130Z" fill="#7cc9d8" ${gwST()}/><path d="M230 100Q340 98 344 146Q330 166 280 150Q240 140 230 100Z" fill="#3f8fa0" opacity=".45"/>${h}`;
const gwStne = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 8Q-34-18-12-22Q4-34 18-20Q36-16 30 8Z" fill="#a8aeb8" ${gwST()}/><path d="M-10-20q4 8 0 14" fill="none" ${gwST(2)}/></g>`;
const gwYang = o => gwMan(Object.assign({ h: 'cap', c: '#5f8f7a', b: '#3a3140' }, o));
/* 捲起來的小荷葉：n 0 尖尖的、1 開一點、2 全開、3 開花 */
const gwRoll = (x, y, k = 1, n = 0) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 40V0" ${gwST(7)}/><path d="M0 40V0" stroke="#5f9a4a" stroke-width="3.4"/>${n === 0 ? `<path d="M0 6Q-13-6-7-24Q-3-34 0-42Q3-34 7-24Q13-6 0 6Z" fill="#8fcf5a" ${gwST(2.6)}/><path d="M0 4Q-6-14 2-34" fill="none" ${gwST(1.8)}/>` : n === 1 ? `<path d="M0 6Q-30-8-26-24Q-10-20 0-6Q10-20 26-24Q30-8 0 6Z" fill="#7fc45a" ${gwST(2.6)}/>` : `<ellipse cy="0" rx="42" ry="13" fill="#5fae6a" ${gwST(2.6)}/>${n === 3 ? `<path d="M12 0V-26" ${gwST(5)}/>${gwLotus(12, -22, .8)}` : ''}`}</g>`;
GWP.tan = {
  k: 'p', t: '小池', z: 'ㄒㄧㄠˇ ㄔˊ', who: '楊萬里', when: '宋朝・八百多年前',
  T: {
    one: '小荷葉才剛剛冒出一個尖尖的角，就有客人飛來了！',
    s1: '八百多年前的宋朝，有一位詩人叫做楊萬里。他最喜歡看小小的東西：小蟲、小花、小水池。',
    s2: '有一天，他走到一個小池塘旁邊。水從石頭縫裡，細細的、慢慢的流出來，一點聲音也沒有。',
    s3: '旁邊的大樹把影子放在水面上，好像在照鏡子。太陽暖暖的，風也輕輕的。',
    s4: '水面上冒出一個小荷葉，還捲得緊緊的，像一枝綠色的筆。咦？上面已經站了一隻蜻蜓！',
    qs: '是誰站在小荷葉上面？', qsa: '一隻蜻蜓', qsb: '一隻青蛙', qsc: '一隻小鴨子', ys: '對！蜻蜓好輕，站在尖尖的葉子上也不會倒。', ns: '翻回去看看最後一張圖。',
    wr: '這首詩裡的東西都小小的：小池、細流、小荷。',
    o3: '拿起放大鏡，在小池塘裡找一找。詩裡的東西，都要慢慢看才看得到。', g1: '泉眼！就是泉水冒出來的小洞。', g2: '樹陰！大樹的影子，在水裡照鏡子。', g3: '小荷！還捲著，尖尖的一個角。', g4: '蜻蜓！牠早就站在上面了。', w3: '眼睛睜大，慢慢看，小小的地方也有好多好玩的東西。',
    o4: '換你當蜻蜓！沿著虛線飛過去，停在尖尖的小荷葉上。', y4: '停好了！好穩喔。', gr: '現在讓小荷葉長大。點一點它。', r1: '葉子打開一點點了。', r2: '變成圓圓的大荷葉了！', r3: '開花了！', w4: '楊萬里看到的，是荷葉最小最小的時候。再過幾天，它就會變成大葉子。',
    o5: '「小荷才露尖尖角」，後來的人拿來說：小朋友剛剛開始，就看得出很厲害。',
    p1: '哪一個人像「小荷才露尖尖角」？', p1a: '第一次畫畫比賽，就畫得很棒的小朋友', p1b: '畫了五十年的老畫家', p1c: '不想拿畫筆的人', p1y: '對！剛剛開始，就讓人眼睛一亮。', p1n: '小荷是剛剛長出來的喔。誰是剛開始的人？',
    p2: '「惜細流」的「惜」是捨不得。泉眼為什麼流得那麼慢？', p2a: '好像捨不得水流走', p2b: '好像在生氣', p2c: '好像睡著了', p2y: '對！把泉眼說得像人一樣，會捨不得。', p2n: '「惜」就是很珍惜、捨不得。',
    w5: '今天找一個小小的東西，看它一分鐘。你會看到什麼呢？'
  },
  L: [
    { o: '泉眼無聲惜細流，', z: 'ㄑㄩㄢˊ ㄧㄢˇ ㄨˊ ㄕㄥ ㄒㄧˊ ㄒㄧˋ ㄌㄧㄡˊ', m: '泉水靜靜的冒出來，好像捨不得讓細細的水流走。', w: [['泉眼', '泉水冒出來的小洞'], ['無聲', '沒有聲音'], ['惜', '捨不得'], ['細流', '細細的水流']] },
    { o: '樹陰照水愛晴柔。', z: 'ㄕㄨˋ ㄧㄣ ㄓㄠˋ ㄕㄨㄟˇ ㄞˋ ㄑㄧㄥˊ ㄖㄡˊ', m: '樹的影子照在水面上，好像很喜歡這麼溫柔的晴天。', w: [['樹陰', '樹的影子'], ['照水', '照在水面上'], ['愛', '喜歡'], ['晴柔', '晴天，溫柔的陽光和風']] },
    { o: '小荷才露尖尖角，', z: 'ㄒㄧㄠˇ ㄏㄜˊ ㄘㄞˊ ㄌㄨˋ ㄐㄧㄢ ㄐㄧㄢ ㄐㄧㄠˇ', m: '小荷葉才剛剛露出一個尖尖的角，', w: [['小荷', '剛長出來的小荷葉'], ['才', '剛剛'], ['露', '露出來'], ['尖尖角', '尖尖的角']] },
    { o: '早有蜻蜓立上頭。', z: 'ㄗㄠˇ ㄧㄡˇ ㄑㄧㄥ ㄊㄧㄥˊ ㄌㄧˋ ㄕㄤˋ ㄊㄡˊ', m: '早就有一隻蜻蜓站在上面了。', w: [['早有', '早就有'], ['蜻蜓', ''], ['立', '站'], ['上頭', '上面']] }
  ],
  art: () => gwPic(gwXc(`${gwRoll(150, 146, 1.5)}${gwDfly({ x: 146, y: 80, k: 1.1 })}${gwPad(240, 178, .9)}${gwPad(76, 176, .8)}`), 360, 210, '蜻蜓站在小荷葉上'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwBg.land(140)}${gwYang({ x: 130, y: 200, k: 1.3, a: 'point', f: 'laugh' })}${gwFl(230, 168, 1.6, '#fff', '#ff8fb0')}<path d="M230 182v26" stroke="#4f7a3a" stroke-width="5"/><text x="290" y="196" font-size="34">🐌</text><text x="262" y="150" font-size="24">🐞</text>${gwLab(130, 34, '楊萬里', 22)}`, 360, 210, '楊萬里看小花小蟲'), 's1'],
      [() => gwPic(gwXc(`${gwStne(74, 106, 1.4)}<path d="M84 112Q92 134 86 160" fill="none" stroke="#eaf8ff" stroke-width="9" stroke-linecap="round"/><path d="M84 112Q92 134 86 160" fill="none" stroke="#8fd0ec" stroke-width="3" stroke-dasharray="8 8" class="gwflow"/>${gwYang({ x: 206, y: 210, k: 1, a: 'hold' })}`), 360, 210), 's2'],
      [() => gwPic(gwXc(`${gwSun(60, 34, 18)}<g transform="translate(292 118) scale(1 -.6)" opacity=".5">${gwTree(0, 0, 1, '#2f7060')}</g><path d="M70 160q14-6 28 0t28 0M130 190q14-6 28 0t28 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`), 360, 210), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#7cc9d8"/><path d="M20 60q16-8 32 0t32 0M260 40q16-8 32 0t32 0M40 180q16-8 32 0t32 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>${gwPad(290, 172, 1.4)}${gwRoll(180, 150, 2.6)}${gwDfly({ x: 172, y: 34, k: 1.7 })}`, 360, 210, '蜻蜓站在小荷葉上'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🔎', n: '放大鏡', o: 'o3', run: async x => {
      const got = new Set(), TG = [['g1', 78, 112], ['g2', 300, 128], ['g3', 168, 166], ['g4', 162, 112]]; let p = [180, 40];
      const sc = gwXc(`${gwStne(66, 100, .8)}<path d="M76 104Q82 120 78 138" fill="none" stroke="#eaf8ff" stroke-width="6" stroke-linecap="round"/>${gwRoll(168, 164, .9)}${gwDfly({ x: 164, y: 122, k: .55 })}${gwPad(232, 184, .7)}${gwPad(108, 194, .6)}`);
      x.el.innerHTML = `<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwArr}<div class="gwgot" id="gwCn"></div>`; const N = { g1: '泉眼', g2: '樹陰', g3: '小荷', g4: '蜻蜓' }, C = () => { $('gwCn').innerHTML = TG.map(([k]) => `<span class="${got.has(k) ? 'ok' : ''}">${N[k]}</span>`).join(''); }; C();
      const D = q => { p = q; $('gwC').innerHTML = `<defs><clipPath id="gwCp"><circle cx="${p[0]}" cy="${p[1]}" r="44"/></clipPath></defs>${sc}<rect width="360" height="240" fill="#2b2a3a" opacity=".16"/><g clip-path="url(#gwCp)"><g transform="translate(${-p[0] * .9} ${-p[1] * .9}) scale(1.9)">${sc}</g></g><circle cx="${p[0]}" cy="${p[1]}" r="44" fill="none" stroke="${GI}" stroke-width="10"/><circle cx="${p[0]}" cy="${p[1]}" r="44" fill="none" stroke="#e0a63a" stroke-width="5"/><path d="M${p[0] + 32} ${p[1] + 32}l26 26" stroke="${GI}" stroke-width="15" stroke-linecap="round"/><path d="M${p[0] + 32} ${p[1] + 32}l26 26" stroke="#b8573f" stroke-width="8" stroke-linecap="round"/>`; }; 
      await x.rest(100); await gwSeek(x, $('gwC'), TG, { p, r: 24, draw: D, btn: $('gwAr'), got: k => { got.add(k); C(); S.ok(); x.mo(k, 'good'); } }); await x.rest(300); x.win('w3');
    } },
    { i: '🪽', n: '蜻蜓飛', o: 'o4', run: async x => {
      const R = [[320, 44], [286, 70], [244, 74], [212, 50], [176, 34], [138, 48], [116, 84], [128, 116], [160, 122]]; let n = 0, g = 0;
      const pic = () => `${gwXc(`${gwPad(262, 180, .9)}${gwPad(74, 178, .8)}${n < R.length ? `<path d="${R.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join('')}" fill="none" stroke="#c8402f" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>` : ''}${gwRoll(172, 172, 1.2, g)}${n < R.length ? gwDfly({ x: R[Math.min(n, 8)][0], y: R[Math.min(n, 8)][1], k: .9 }) : gwDfly({ x: g === 3 ? 192 : 168, y: [116, 138, 150, 110][g], k: .9 })}`, { t2: 0 })}`;
      x.el.innerHTML = `<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('🪽 往前飛')}`; const D = () => { $('gwC').innerHTML = pic(); }; D(); await gwPath(x, $('gwC'), R, k => { n = k; D(); }, { r: 38 }); $('gwPb').parentNode.remove(); x.ok('y4'); await x.rest(300);
      x.mo('gr'); $('gwC').classList.remove('drag'); const H = () => { D(); $('gwC').insertAdjacentHTML('beforeend', `<g data-f="g" class="gwtap"><circle cx="172" cy="160" r="54" fill="transparent"/>${g < 3 ? '<circle cx="172" cy="164" r="50" fill="none" stroke="#ffd23f" stroke-width="5" class="gwping"/>' : ''}</g>`); }; H();
      await gwOn(x, $('gwC'), () => { g++; H(); beep([[330 + g * 90, .14]]); x.mo('r' + g, 'good'); return g >= 3; }, () => $('gwC').querySelector('[data-f=g]')); await x.rest(300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('小荷才露尖尖角', 'ㄒㄧㄠˇ ㄏㄜˊ ㄘㄞˊ ㄌㄨˋ ㄐㄧㄢ ㄐㄧㄢ ㄐㄧㄠˇ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['小荷是葉子還是花？', '<p>兩種說法都有。剛長出來的荷葉會捲起來，尖尖的；荷花的花苞也是尖尖的。我們畫的是捲起來的荷葉。</p>'],
    ['蜻蜓為什麼喜歡停在尖尖的地方？', '<p>那裡看得遠，可以找小蟲吃，太陽也曬得到，身體暖了就飛得快。</p>'],
    ['「樹陰」不用寫成「蔭」嗎？', '<p>古時候寫「陰」，就是太陽照不到的地方。現在也常寫「樹蔭」。</p>'],
    ['楊萬里還寫過什麼？', '<p>他寫了很多很多詩，留下來的就有四千多首，常常寫小朋友、昆蟲和田裡的事。</p>']
  ]
};
