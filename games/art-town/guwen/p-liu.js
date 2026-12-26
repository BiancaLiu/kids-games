/* 【guwen/p-liu.js】古文好好玩・古詩：詠柳（用春風剪葉子、猜猜像什麼） */
const gwLiuS = (h, o = {}) => gwPic(`${gwBg.day(o.sky || '#cdeefb')}${gwBg.land(134, '#b5dc86')}<path d="M-4 178Q180 164 364 178V244H-4Z" fill="#8fd3e0" ${gwST()}/>${o.w === 0 ? '' : gwWil(o.wx || 262, 172, o.wk || 1.35, o.c || '#8fcf5a')}${h}`, 360, 210, o.lab || '河邊的柳樹');
const gwHe = o => gwMan(Object.assign({ h: 'cap', c: '#c98a3a', b: '#6b5a4a' }, o));
const gwSci = (x, y, k = 1, r = 0, o = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" ${gwST(2.6)}><path d="M0 0L-7-34L4-6Z" fill="#cfd9e2" transform="rotate(${-8 - o * 14})"/><path d="M0 0L7-34L-4-6Z" fill="#cfd9e2" transform="rotate(${8 + o * 14})"/><circle cx="-9" cy="14" r="8" fill="none" stroke-width="6" stroke="#c8402f"/><circle cx="9" cy="14" r="8" fill="none" stroke-width="6" stroke="#c8402f"/><circle r="2.6" fill="${GI}"/></g>`;
GWP.liu = {
  k: 'p', t: '詠柳', z: 'ㄩㄥˇ ㄌㄧㄡˇ', who: '賀知章', when: '唐朝・一千三百年前',
  T: {
    one: '細細的柳葉，是誰剪出來的？猜猜看！',
    s1: '唐朝有一位詩人，叫做賀知章。他個性很開朗，喜歡笑，也喜歡交朋友。李白就是他的好朋友。',
    s2: '春天來了，他走到河邊，看到一棵高高的柳樹，全身都是新長出來的綠葉子。',
    s3: '長長的柳條垂下來，風一吹，就像好多好多綠色的絲帶，在那裡飄呀飄。',
    s4: '他靠近看，葉子又細又尖，好像有人用剪刀剪出來的。是誰剪的呢？他想了一想，笑了出來。',
    qs: '賀知章看到柳葉，心裡在想什麼？', qsa: '是誰把葉子剪得這麼細？', qsb: '這棵樹可以蓋房子嗎？', qsc: '葉子可以吃嗎？', ys: '對！葉子好整齊，真的好像剪出來的。', ns: '翻回去看看，他在看什麼？',
    wr: '原來剪葉子的人不是人，是春天的風！',
    o3: '你就是春天的風！拿起剪刀，沿著虛線剪出一片柳葉。', c2: '剪好一片了！再剪一片。', c3: '最後一片！', w3: '哇，三片都剪好了！你跟春風一樣厲害。',
    o4: '賀知章把柳樹說成別的東西，這叫做「比喻」。把一樣的配成一對！', no4: '再想想看，哪一個長得比較像？', y1: '一棵柳樹，綠得像一塊大大的玉。', y2: '柳條垂下來，像綠色的絲帶。', y3: '春風會剪葉子，像一把剪刀。', q4: '換你來比喻！彎彎的月亮，像什麼？', q4a: '像一艘小船', q4b: '像一個大西瓜', q4y: '對！彎彎的、兩頭尖尖的，真的很像。', q4n: '西瓜是圓圓的。彎彎的東西是哪一個？',
    w4: '找到兩個長得像的東西，說「這個像那個」，就是比喻。',
    o5: '「二月春風似剪刀」的「似」，就是「好像」。',
    p1: '古時候的二月，天氣怎麼樣？', p1a: '春天來了，風輕輕的', p1b: '夏天好熱', p1c: '一直在下大雪', p1y: '對！古時候的二月，大概是現在的三月，正好是春天。', p1n: '看看這一句，二月後面是什麼風？',
    p2: '哪一句話也有用比喻？', p2a: '弟弟跑得像小兔子一樣快', p2b: '弟弟今天去上學', p2c: '弟弟喜歡吃蘋果', p2y: '對！說弟弟像小兔子，就知道他跑得很快。', p2n: '找找看，哪一句話裡面有「像」？',
    w5: '出去玩的時候找一找，雲像什麼？葉子像什麼？'
  },
  L: [
    { o: '碧玉妝成一樹高，', z: 'ㄅㄧˋ ㄩˋ ㄓㄨㄤ ㄔㄥˊ ㄧˊ ㄕㄨˋ ㄍㄠ', m: '高高的柳樹，好像用綠色的玉打扮出來的，', w: [['碧玉', '綠色的玉，漂亮的石頭'], ['妝成', '打扮成'], ['一樹', '一整棵樹'], ['高', '']] },
    { o: '萬條垂下綠絲絛。', z: 'ㄨㄢˋ ㄊㄧㄠˊ ㄔㄨㄟˊ ㄒㄧㄚˋ ㄌㄩˋ ㄙ ㄊㄠ', m: '好多好多柳條垂下來，像綠色的絲帶。', w: [['萬條', '一萬條，好多好多'], ['垂下', '從上面掛下來'], ['綠', ''], ['絲絛', '用絲做的帶子']] },
    { o: '不知細葉誰裁出，', z: 'ㄅㄨˋ ㄓ ㄒㄧˋ ㄧㄝˋ ㄕㄟˊ ㄘㄞˊ ㄔㄨ', m: '不知道這些細細的葉子，是誰剪出來的？', w: [['不知', '不知道'], ['細葉', '細細的葉子'], ['誰', ''], ['裁出', '剪出來']] },
    { o: '二月春風似剪刀。', z: 'ㄦˋ ㄩㄝˋ ㄔㄨㄣ ㄈㄥ ㄙˋ ㄐㄧㄢˇ ㄉㄠ', m: '原來是二月的春風，好像一把剪刀。', w: [['二月', '古時候的二月，大概是現在的三月'], ['春風', '春天的風'], ['似', '好像'], ['剪刀', '']] }
  ],
  art: () => gwLiuS(`${gwHe({ x: 92, y: 172, k: 1.05, a: 'point', f: 'laugh' })}${gwBird({ x: 164, y: 60, fly: 1, k: .8, c: '#5b6b8a', t: '#3a4560' })}${gwSci(182, 122, .9, 60, .6)}`, { lab: '賀知章看柳樹' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwHe({ x: 112, y: 196, k: 1.25, a: 'up', f: 'laugh' })}${gwLi({ x: 248, y: 196, k: 1.2, a: 'up', f: 'laugh' })}${gwLab(112, 34, '賀知章')}${gwLab(248, 34, '李白')}`, 360, 210, '賀知章和李白'), 's1'],
      [() => gwLiuS(`${gwHe({ x: 90, y: 172, k: 1.05, a: 'wow', f: 'wow' })}`), 's2'],
      [() => gwLiuS(`<path d="M20 60q30-12 60 0t60 0M40 84q24-10 48 0t48 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" class="gwsail2"/>${gwBird({ x: 90, y: 120, fly: 1, k: .8, c: '#5b6b8a', t: '#3a4560' })}`, { wx: 238, wk: 1.6 }), 's3'],
      [() => gwPic(`${gwBg.day('#e4f5d8')}<path d="M40 0Q60 70 50 180M150 0Q160 60 146 150M330 0Q320 80 330 170" fill="none" stroke="#7a9a4a" stroke-width="5"/>${[[50, 60, 30], [52, 110, -30], [152, 50, 30], [150, 100, -30], [326, 60, 30], [328, 120, -30]].map(([a, b, r]) => `<path transform="translate(${a} ${b}) rotate(${r})" d="M0 0Q-9 20 0 48Q9 20 0 0Z" fill="#8fcf5a" ${gwST(2.4)}/>`).join('')}${gwHe({ x: 236, y: 208, k: 1.3, a: 'point', f: 'laugh', flip: 1 })}`, 360, 210, '細細的柳葉'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '✂️', n: '春風剪刀', o: 'o3', run: async x => {
      const M = 11, sh = [[180, 118, 0, 78, 34], [180, 118, 40, 84, 26], [180, 118, -52, 80, 40]]; let done = 0;
      const pts = ([cx, cy, r, h, w]) => Array.from({ length: M * 2 }, (_, i) => { const u = i < M ? i / (M - .5) : 2 - i / (M - .5), s = i < M ? 1 : -1, y = (u - .5) * 2 * h, a = s * w * Math.sin(Math.PI * Math.min(1, Math.max(0, u))), q = r * Math.PI / 180; return [cx + a * Math.cos(q) - y * Math.sin(q), cy + a * Math.sin(q) + y * Math.cos(q)]; });
      x.el.innerHTML = `${gwLnB(x, 3)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('✂️ 剪一點')}`;
      for (let r = 0; r < 3; r++) {
        const R = pts(sh[r]), all = R.concat([R[0]]); let n = 0; const d = a => a.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
        const D = () => { const q = all[Math.min(n, all.length - 1)], p = all[Math.max(0, n - 1)], ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI + 90; $('gwC').innerHTML = `<rect width="360" height="240" fill="#e4f5d8"/><path d="M40 8H320V222H40Z" fill="#8fcf5a" ${gwST()}/><path d="${d(all)}Z" fill="${n >= all.length ? '#b6e67f' : '#a6dc6e'}"/><path d="${d(all)}" fill="none" stroke="#2f5a1c" stroke-width="3.4" stroke-dasharray="7 7"/>${n > 1 ? `<path d="${d(all.slice(0, n))}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` : ''}${n < all.length ? `<circle cx="${q[0]}" cy="${q[1]}" r="15" fill="#ffd23f" opacity=".8" class="gwping"/>${gwSci(q[0], q[1], 1, n ? ang : 0, n % 2)}` : ''}${Array.from({ length: done }, (_, i) => `<path transform="translate(${22} ${40 + i * 60})" d="M0-22Q-9 0 0 22Q9 0 0-22Z" fill="#8fcf5a" ${gwST(2.4)}/>`).join('')}`; };
        if (r) x.mo(r === 1 ? 'c2' : 'c3'); D(); await gwPath(x, $('gwC'), all, k => { n = k; D(); if (k % 4 === 0) gwSfx('poke'); }, { r: 34, by: 2 }); done++; D(); S.ok(); await x.wait(700);
      }
      $('gwPb').parentNode.remove(); x.win('w3');
    } },
    { i: '🪞', n: '像什麼', o: 'o4', run: async x => {
      x.el.innerHTML = '<div id="gwQ"></div>'; await gwPair(x, $('gwQ'), [['1', '🌳 一棵柳樹', '🟢 綠色的玉'], ['2', '🌿 長長的柳條', '🎀 綠色的絲帶'], ['3', '🌬️ 春天的風', '✂️ 剪刀']], 'no4', k => x.mo('y' + k, 'good')); await x.rest(300); await x.nextBtn('換我比喻 ▶'); $('gwQ').innerHTML = `<svg viewBox="0 0 360 130" class="gwpic" role="img" aria-label="彎彎的月亮"><rect width="360" height="130" fill="#2b3a67"/><path d="M150 20A52 52 0 1 0 214 94A62 62 0 0 1 150 20Z" fill="#ffeeb0" ${gwST()}/></svg><div id="gwQ2"></div>`; await x.ask($('gwQ2'), { q: 'q4', o: ['q4a', 'q4b'], y: 'q4y', n: 'q4n', two: 1 }); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('春風似剪刀', 'ㄔㄨㄣ ㄈㄥ ㄙˋ ㄐㄧㄢˇ ㄉㄠ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['「詠」是什麼意思？', '<p>「詠」是用詩來寫一樣東西。詠柳，就是寫柳樹；你讀過的〈詠鵝〉，就是寫鵝。</p>'],
    ['賀知章跟李白怎麼認識的？', '<p>賀知章讀了李白的詩，高興的說他是「謫仙人」，就是從天上來的神仙。傳說他還把身上的金龜解下來換酒，請李白喝。</p>'],
    ['「絛」怎麼念？', '<p>念ㄊㄠ，是用絲編成的帶子。</p>'],
    ['葉子真的是風剪的嗎？', '<p>不是喔。春天變暖和，柳樹的芽就會自己長成細細的葉子。說風是剪刀，是詩人的想像，這樣說更好玩。</p>']
  ]
};
