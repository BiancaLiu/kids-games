/* 【guwen/p-bai.js】古文好好玩・古詩：早發白帝城（一天能走多遠、划船過萬重山） */
const gwXia = (h, o = {}) => `<rect width="360" height="240" fill="${o.sky || '#ffe3c2'}"/>${o.cl === 0 ? '' : ['#ffb3a0', '#ffd08a', '#ffc0cf'].map((c, i) => gwCloud(60 + i * 116, 34 + i % 2 * 16, 1.1, c)).join('')}${gwMt(46, 150, 100, 130, '#7fa184')}${gwMt(322, 150, 96, 140, '#8fb08f')}${gwMt(188, 150, 90, 74, '#a9c4a4')}${gwBg.water(146, '#6fb6d2')}${h}`;
GWP.bai = {
  k: 'p', t: '早發白帝城', z: 'ㄗㄠˇ ㄈㄚ ㄅㄞˊ ㄉㄧˋ ㄔㄥˊ', who: '李白', when: '唐朝・一千兩百多年前',
  T: {
    one: '早上出發，晚上就到家！一千里的路，船快得像在飛。',
    s1: '李白五十幾歲的時候，因為跟錯了人，被處罰要去很遠很遠的地方，不能回家。',
    s2: '他坐船走了好幾個月，心裡好難過。走到白帝城，忽然傳來一個好消息：你沒事了，可以回去了！',
    s3: '李白高興得不得了。第二天一大早，天上的雲被太陽照得彩色的，他馬上坐船出發。',
    s4: '船順著長江往下游走，水流好快好快，好像在飛。他就寫下了這首詩。「早發」，就是一早出發。',
    qs: '李白為什麼這麼高興？', qsa: '他不用被處罰，可以回去了', qsb: '他買了一艘新船', qsc: '他看到一隻猴子', ys: '對！心情一輕鬆，連船都覺得變輕了。', ns: '翻回去聽聽看，在白帝城傳來什麼好消息？',
    wr: '四句都聽過了！讀起來是不是也快快的？',
    o3: '從白帝城到江陵，有一千里那麼遠。走路、騎馬、坐船，誰一天就能到？先猜猜看！', gm: '用手指把太陽從左邊推到右邊，讓一天過去。', gy: '太陽下山了！走路的人才走了一點點，騎馬的走了一小段，坐船的已經到了！', g1: '你猜對了！', g2: '跟猜的不一樣吧？古時候沒有車，順著水走最快。',
    q3: '「千里江陵一日還」的「還」，是什麼意思？', q3a: '回來、回到', q3b: '還有一個', q3c: '還東西給別人', q3y: '對！一天就回到江陵了。', q3n: '李白要去的江陵，是他想回去的地方喔。', w3: '「朝」是早上，「一日」是一天。早上還在彩色的雲裡，晚上就到了，好快！',
    o4: '出發了！江裡有大石頭。看清楚前面，點一點沒有石頭的水路。', bp: '砰！前面有石頭。換另外一條水路。', mk: '嗚～嗚～兩岸的猴子一直叫，叫個不停。', w4: '聽著猴子叫，還沒回過神，小船已經過了好多好多座山。這就是「輕舟已過萬重山」！',
    o5: '「輕舟已過萬重山」，後來的人常常拿來說：困難的事情，終於過去了。',
    p1: '哪一個人可以說「輕舟已過萬重山」？', p1a: '練習了好久，終於學會游泳了', p1b: '早上剛剛起床', p1c: '正在找拖鞋', p1y: '對！難的事情過去了，心情好輕鬆。', p1n: '想想看，誰剛剛過完一件很難的事？',
    p2: '船為什麼感覺「輕輕的」？', p2a: '因為李白的心情很輕鬆', p2b: '因為船是紙做的', p2c: '因為船上沒有人', p2y: '對！心情好的時候，走路都覺得輕飄飄的。', p2n: '讀讀故事，李白那時候開心還是難過？',
    w5: '下次完成一件很難的事，可以大聲說：輕舟已過萬重山！'
  },
  L: [
    { o: '朝辭白帝彩雲間，', z: 'ㄓㄠ ㄘˊ ㄅㄞˊ ㄉㄧˋ ㄘㄞˇ ㄩㄣˊ ㄐㄧㄢ', m: '早上，我離開彩色雲朵中的白帝城，', w: [['朝', '早上'], ['辭', '離開、說再見'], ['白帝', '白帝城，在長江旁邊的高山上'], ['彩雲', '彩色的雲'], ['間', '中間']] },
    { o: '千里江陵一日還。', z: 'ㄑㄧㄢ ㄌㄧˇ ㄐㄧㄤ ㄌㄧㄥˊ ㄧˊ ㄖˋ ㄏㄨㄢˊ', m: '一千里外的江陵，一天就回到了。', w: [['千里', '一千里，很遠很遠'], ['江陵', '一個在長江邊的城市'], ['一日', '一天'], ['還', '回來、回到']] },
    { o: '兩岸猿聲啼不住，', z: 'ㄌㄧㄤˇ ㄢˋ ㄩㄢˊ ㄕㄥ ㄊㄧˊ ㄅㄨˊ ㄓㄨˋ', m: '兩邊岸上的猿猴，叫個不停，', w: [['兩岸', '江的兩邊'], ['猿聲', '猿猴的叫聲。猿，長得像猴子'], ['啼', '叫'], ['不住', '不停']] },
    { o: '輕舟已過萬重山。', z: 'ㄑㄧㄥ ㄓㄡ ㄧˇ ㄍㄨㄛˋ ㄨㄢˋ ㄔㄨㄥˊ ㄕㄢ', m: '輕快的小船，已經過了好多好多座山。', w: [['輕舟', '輕快的小船'], ['已過', '已經經過'], ['萬重', '好多好多層'], ['山', '']] }
  ],
  art: () => gwPic(gwXia(`${gwBoat({ x: 184, y: 190, k: 1.3, c: 'sail' })}${gwLi({ x: 150, y: 184, k: .62, a: 'up', f: 'laugh' })}${gwMonk({ x: 40, y: 146, k: .62 })}${gwMonk({ x: 326, y: 140, k: .62 })}`), 360, 210, '李白坐船經過高山'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day('#d3dce4')}${gwMt(290, 140, 110, 104, '#93a3a8')}${gwMt(170, 140, 80, 66, '#a8b5b8')}${gwBg.land(138, '#b9c49a')}<path d="M40 214Q130 186 190 168T340 138" fill="none" stroke="#efe2c0" stroke-width="20" stroke-linecap="round"/>${gwLi({ x: 110, y: 200, k: 1.15, f: 'sad' })}${gwLab(110, 44, '李白')}`), 's1'],
      [() => gwPic(gwXia(`<g transform="translate(322 40) scale(.4)">${gwTower(0, 0, 1)}</g>${gwBoat({ x: 210, y: 192, k: 1.4, c: 'cab' })}${gwLi({ x: 172, y: 186, k: .8, a: 'wow', f: 'wow' })}${gwMan({ x: 60, y: 160, k: .8, h: 'wrap', w: '#c8402f', s: 1, c: '#5b86c4', a: 'up' })}${gwSay2(116, 62, 172, '可以回去了！', { d: -46, t: -8, s: 22 })}`, { sky: '#cdeefb', cl: 0 }), 360, 210), 's2'],
      [() => gwPic(`<rect width="360" height="240" fill="#ffd9b0"/>${gwSun(64, 60, 24)}${['#ffb3a0', '#ffd08a', '#ffc0cf', '#ffe3a0'].map((c, i) => gwCloud(120 + i * 66, 100 + i % 2 * 26, 1.5, c)).join('')}${gwMt(250, 160, 100, 100, '#7fa184')}<g transform="translate(250 74) scale(.46)">${gwTower(0, 0, 1)}</g>${['#ffb3a0', '#ffd08a', '#ffc0cf'].map((c, i) => gwCloud(180 + i * 62, 122, 1.2, c)).join('')}${gwBg.water(158, '#6fb6d2')}${gwBoat({ x: 110, y: 198, k: 1.2, c: 'sail' })}${gwLi({ x: 78, y: 192, k: .62, a: 'up', f: 'laugh' })}${gwLab(250, 30, '白帝城')}`, 360, 210, '白帝城的早上'), 's3'],
      [() => gwPic(gwXia(`<path d="M14 172h60M30 190h50M6 206h64" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${gwBoat({ x: 206, y: 194, k: 1.45, c: 'sail', r: -4 })}${gwLi({ x: 170, y: 188, k: .74, a: 'up', f: 'laugh' })}${gwMonk({ x: 40, y: 146, k: .6 })}`), 360, 210), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🏁', n: '一天多遠', o: 'o3', run: async x => {
      const R = [[40, 58], [86, 40], [132, 30], [180, 26], [228, 30], [274, 40], [322, 58]]; let n = -1;
      const pic = () => { const t = n < 0 ? 0 : n / 6, [a, b] = R[Math.max(0, n)], nt = t > .9, X = v => 34 + 280 * v; return `<rect width="360" height="240" fill="${t < .25 ? '#ffe3c2' : t < .8 ? '#bfe6ff' : '#ffc49a'}"/><path d="M40 58Q180-6 322 58" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 8"/>${gwSun(a, b, 17, nt ? '#ff6f3c' : '#ffb13c')}<path d="M0 76H360V240H0Z" fill="#a9cf7f" ${gwST()}/>${[104, 152].map(y => `<path d="M20 ${y}H340" stroke="#efe2c0" stroke-width="20" stroke-linecap="round"/>`).join('')}<path d="M-4 184H364V230H-4Z" fill="#6fb6d2" ${gwST()}/><path d="M330 80V228" stroke="#c8402f" stroke-width="5" stroke-dasharray="9 7"/>${gwMan({ x: X(t * .07), y: 118, k: .4, h: 'wrap', s: 1, c: '#c98a3a' })}<g>${gwHorse({ x: X(t * .24), y: 166, k: .42, run: 1 })}</g>${gwBoat({ x: X(t) - 4, y: 210, k: .56, c: 'sail' })}${gwLab(32, 133, '白帝城', 16)}${gwLab(312, 133, '江陵', 16)}`; };
      x.el.innerHTML = `${gwLnB(x, 1)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg><div id="gwQ"><div class="gwact" style="--n:3"><button data-f="w"><i>🚶</i>走路</button><button data-f="h"><i>🐎</i>騎馬</button><button data-f="b"><i>⛵</i>坐船</button></div></div>${gwPb('☀️ 時間往前走')}`; const D = () => { $('gwC').innerHTML = pic(); }; D(); $('gwPb').parentNode.hidden = true;
      const g = await gwOn(x, $('gwQ'), () => { S.tap(); return true; }, w => $('gwQ').querySelector(`[data-f=${w ? 'w' : 'b'}]`)); $('gwQ').innerHTML = ''; $('gwPb').parentNode.hidden = false; x.mo('gm'); n = 0; await gwPath(x, $('gwC'), R, k => { n = k - 1; D(); }, { r: 40 }); $('gwPb').parentNode.remove(); x.ok('gy'); await x.nextBtn('我猜對了嗎？'); x.mo(g === 'b' ? 'g1' : 'g2', 'good'); await x.wait(gvAuto() ? 1600 : 200); await x.ask($('gwQ'), { q: 'q3', o: ['q3a', 'q3b', 'q3c'], y: 'q3y', n: 'q3n' }); x.win('w3');
    } },
    { i: '🚣', n: '過萬重山', o: 'o4', run: async x => {
      const N = 8, LN = [88, 142, 196], RK = Array.from({ length: N + 1 }, (_, i) => (i ? gwShuf([0, 1, 2]).slice(0, i < 3 ? 1 : 2) : [])); let p = 0, l = 1, hit = -1, mk = 0; const st = 108;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="小船過長江"><rect width="360" height="240" fill="#ffe3c2"/><g class="gwpan" style="transform:translateX(${-p * st * .5}px)">${Array.from({ length: 10 }, (_, i) => gwMt(30 + i * 92, 62, 62, 48 + i % 3 * 10, ['#7fa184', '#8fb08f', '#6f9478'][i % 3])).join('')}</g><path d="M-4 58H364V240H-4Z" fill="#6fb6d2" ${gwST()}/><path d="M0 115H360M0 169H360" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".55"/><g class="gwpan" style="transform:translateX(${-p * st}px)">${RK.map((r, i) => r.map(k => `<g transform="translate(${62 + i * st} ${LN[k] + 12})"><path d="M-26 6L-18-20L-2-28L16-22L26 6Z" fill="#8b929c" ${gwST()}/><path d="M-32 8q8-6 16 0t16 0t16 0t16 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`).join('')).join('')}${[1, 3, 5, 7].map(i => gwMonk({ x: 118 + i * st, y: 60, k: .5 })).join('')}</g><g class="gwpan ${hit >= 0 ? 'gwshk' : ''}" style="transform:translateY(${LN[l] + 14}px)"><g transform="translate(62 0)">${gwLi({ x: -14, y: -2, k: .44, a: 'up', f: hit >= 0 ? 'wow' : 'laugh' })}${gwBoat({ k: .66 })}</g></g>${p < N ? LN.map((y, i) => `<g data-f="${i}" class="gwtap"><rect x="126" y="${y - 25}" width="88" height="50" rx="16" fill="#fff" fill-opacity=".18" stroke="#fff" stroke-width="3"/></g>`).join('') : ''}${mk ? gwLab(270, 48, '嗚～嗚～', 21, '#7a4f28') : ''}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div>'; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = Array.from({ length: N }, (_, i) => `<span class="${i < p ? 'ok' : ''}" style="padding:3px 7px">⛰️</span>`).join(''); }; D(); const good = () => [0, 1, 2].find(i => !RK[p + 1].includes(i));
      await gwOn(x, $('gwPc'), f => { const k = +f; if (RK[p + 1].includes(k)) { hit = k; D(); x.no('bp'); hit = -1; return; } p++; l = k; mk = p % 2; gwSfx('splash'); D(); if (p === 1 || p === 5) x.mo('mk'); return p >= N; }, w => $('gwPc').querySelector(`[data-f="${w ? RK[p + 1][0] : good()}"]`));
      S.ok(); await x.wait(gvAuto() ? 1200 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('輕舟已過萬重山', 'ㄑㄧㄥ ㄓㄡ ㄧˇ ㄍㄨㄛˋ ㄨㄢˋ ㄔㄨㄥˊ ㄕㄢ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['白帝城和江陵在哪裡？', '<p>白帝城在現在中國重慶市的奉節，長江三峽的開頭。江陵在現在湖北省的荊州。中間要穿過很長的峽谷，兩邊都是高山。</p>'],
    ['真的一天就能到嗎？', '<p>一千多年前有一本地理書《水經注》，寫過夏天水大的時候「朝發白帝，暮到江陵」，早上出發，傍晚就到。不過水流太急，坐船其實很危險。</p>'],
    ['李白為什麼被處罰？', '<p>那時候國家很亂，李白去幫一位王子做事，後來這位王子和皇帝打起來，輸了，李白也被處罰，要送到很遠的夜郎。走到半路，皇帝宣布赦免，就是不處罰了。</p>'],
    ['為什麼我看過「啼不盡」？', '<p>《全唐詩》寫的是「啼不盡」，課本和大部分選集寫「啼不住」。兩種都是叫個不停的意思。</p>'],
    ['「朝」有兩個念法？', '<p>念ㄓㄠ，是早上，像「朝陽」。念ㄔㄠˊ，是朝代，像「唐朝」。</p>']
  ]
};
