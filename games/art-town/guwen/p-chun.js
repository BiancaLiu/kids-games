/* 【guwen/p-chun.js】古文好好玩・古詩：春曉（閉著眼睛找鳥叫、數一數掉了幾片花瓣） */
const gwYard = (o = {}) => `${o.n ? gwBg.night(10) : gwBg.day(o.sky || '#cdeefb')}${gwBg.land(150, o.n ? '#4f7a5a' : '#b5dc86')}${gwBlos(o.tx || 96, 176, 1.15 * (o.tk || 1), o.n ? '#c98aa8' : '#ffb3cb', o.fl == null ? 13 : o.fl)}${o.x || ''}`;
const gwBedM = (o = {}) => `<rect width="360" height="210" fill="${o.d ? '#cfc3b0' : '#fbeccb'}"/><path d="M0 166H360V210H0Z" fill="#c9a874" ${gwST()}/><rect x="222" y="24" width="112" height="92" fill="#bfe6ff" ${gwST(5)}/><clipPath id="gwbd1"><path d="M222 24H334V116H222Z"/></clipPath><clipPath id="gwbd2"><path d="M0 0H360V160H0Z"/></clipPath><g clip-path="url(#gwbd1)">${gwBlos(278, 126, .62)}</g><path d="M222 116H334" ${gwST(6)}/><path d="M214 18H232V122H214ZM324 18H342V122H324Z" fill="#8fc3a5" ${gwST()}/><g ${gwST()}><path d="M18 184V104H32V140H190V124H204V184H190V172H32V184Z" fill="#a9713f"/><ellipse cx="58" cy="132" rx="28" ry="13" fill="#fff"/></g><g clip-path="url(#gwbd2)">${gwMan({ x: 76, y: 186, k: .86, h: 'bun', c: '#6aa88a', b: '#3a3140', a: 'sit', f: o.f || 'sleep' })}</g><path d="M30 152Q100 136 196 150V172H30Z" fill="#7aa3d8" ${gwST()}/>${o.x || ''}`;
GWP.chun = {
  k: 'p', t: '春曉', z: 'ㄔㄨㄣ ㄒㄧㄠˇ', who: '孟浩然', when: '唐朝・一千三百年前',
  T: {
    one: '早上醒來，眼睛還沒張開，耳朵已經聽到好多聲音了。',
    s1: '唐朝有一位詩人，叫做孟浩然。他喜歡住在有山、有樹、很安靜的地方。',
    s2: '春天的晚上不冷也不熱，睡起來好舒服。有一天，他睡得好熟，連天亮了都不知道。',
    s3: '他還躺在床上，就聽到窗外到處都有小鳥在叫。啊，原來早上了！',
    s4: '他想起昨天晚上，好像有風的聲音，還有雨的聲音。院子裡的花，不知道掉了多少？「春曉」的「曉」，就是天剛剛亮的時候。',
    qs: '孟浩然還沒起床，怎麼知道天亮了？', qsa: '他聽到窗外的鳥叫聲', qsb: '鬧鐘響了', qsc: '有人來搖他', ys: '對！小鳥一早就在唱歌，牠們就是春天的鬧鐘。', ns: '翻回去聽聽看，窗外有什麼聲音？',
    wr: '四句都聽過了！這首詩裡沒有寫看到什麼，寫的都是耳朵聽到的。',
    qw: '「處處聞啼鳥」的「聞」，要用身體的哪裡？', qwa: '👂 耳朵', qwb: '👃 鼻子', qwy: '對！現在說「聞」是用鼻子，古文的「聞」常常是用耳朵聽。', qwn: '小鳥在唱歌，要用鼻子聽，還是用耳朵聽呢？',
    o3: '眼睛閉起來，用耳朵找小鳥。哪裡冒出聲音，就點哪裡！', n3: '聲音不在這裡，看看哪裡在啾啾叫。', b1: '啾啾！找到了！', b5: '全部找到了！把眼睛張開吧！', w3: '上面有鳥，下面有鳥，左邊右邊都有鳥。這就是「處處聞啼鳥」！',
    o4: '昨天晚上颳風又下雨。按一按烏雲，看看花會怎麼樣？', z1: '呼，風來了！花瓣飄下來了。', z2: '嘩啦啦，下雨了！又掉了好多。', z3: '風停了，雨也停了，天快亮了。', gs: '不要數，先猜猜看，地上有幾片花瓣？', ct: '現在一片一片點，數數看有多少！', g0: '哇，你猜得剛剛好！', g1: '好接近，你的眼睛好厲害！', g2: '跟猜的不一樣，沒關係，數過就知道了。',
    w4: '「花落知多少」，就是花掉下來，不知道有多少。詩人沒有真的去數，他心裡覺得花掉了好可惜。',
    o5: '「處處」這個詞，現在還在用，就是到處、每個地方都有。',
    q1: '哪一句話，「處處」用對了？', q1a: '秋天到了，公園裡處處都是落葉', q1b: '我處處只有一枝筆', q1c: '請你處處我吃飯', q1y: '對！每個地方都有落葉，就是處處都是落葉。', q1n: '把「處處」換成「到處」，念念看，哪一句通順？',
    q2: '早上還沒張開眼睛，你怎麼知道外面在下雨？', q2a: '聽到雨打在窗戶上的聲音', q2b: '看到大家撐雨傘', q2c: '摸摸自己的枕頭', q2y: '對！跟孟浩然一樣，用耳朵就知道了。', q2n: '眼睛還閉著喔，可以用哪裡？',
    w5: '明天早上醒來，先不要張開眼睛。聽聽看，你聽到幾種聲音？'
  },
  L: [
    { o: '春眠不覺曉，', z: 'ㄔㄨㄣ ㄇㄧㄢˊ ㄅㄨˋ ㄐㄩㄝˊ ㄒㄧㄠˇ', m: '春天睡得好熟，天亮了都不知道。', w: [['春眠', '春天睡覺'], ['不覺', '沒有發現'], ['曉', '天亮']] },
    { o: '處處聞啼鳥。', z: 'ㄔㄨˋ ㄔㄨˋ ㄨㄣˊ ㄊㄧˊ ㄋㄧㄠˇ', m: '到處都聽到小鳥在叫。', w: [['處處', '到處'], ['聞', '聽到'], ['啼鳥', '在叫的小鳥']] },
    { o: '夜來風雨聲，', z: 'ㄧㄝˋ ㄌㄞˊ ㄈㄥ ㄩˇ ㄕㄥ', m: '昨天晚上，有颳風下雨的聲音。', w: [['夜來', '昨天晚上'], ['風雨聲', '颳風下雨的聲音']] },
    { o: '花落知多少。', z: 'ㄏㄨㄚ ㄌㄨㄛˋ ㄓ ㄉㄨㄛ ㄕㄠˇ', m: '花掉下來了，不知道掉了多少？', w: [['花落', '花掉下來'], ['知多少', '不知道有多少']] }
  ],
  art: () => gwPic(`${gwYard({ x: gwBird({ x: 128, y: 74, k: .9 }) + gwBird({ x: 250, y: 62, k: 1, fly: 1 }) + gwHouse(286, 176, 1.05) + [[60, 192], [120, 196], [160, 186], [36, 180], [200, 198]].map(([a, b], i) => gwPetal(a, b, i * 50, 1.1)).join('') })}`, 360, 210, '春天早上的院子'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwMt(70, 150, 100, 100, '#8fb08a')}${gwMt(300, 150, 110, 84, '#7ea37e')}${gwBg.land(146)}${gwHouse(262, 172, 1)}${gwPine(338, 178, .9)}${gwBlos(40, 180, .72)}${gwMan({ x: 142, y: 196, k: 1.12, h: 'bun', c: '#6aa88a', b: '#3a3140' })}${gwLab(142, 48, '孟浩然')}`), 's1'],
      [() => gwPic(gwBedM({ x: '<text x="106" y="62" font-size="34">💤</text>' })), 's2'],
      [() => gwPic(gwBedM({ f: 'wow', x: `${gwBird({ x: 246, y: 114, k: .8 })}${gwBird({ x: 300, y: 62, k: .7, fly: 1, flip: 1 })}${gwLab(190, 48, '啾啾', 22, '#c8402f')}${gwLab(176, 84, '啾啾', 18, '#c8402f')}` })), 's3'],
      [() => gwPic(`${gwYard({ n: 1, tx: 130, x: `${gwCloud(250, 46, 1.5, '#8a93ad')}${gwCloud(70, 36, 1.2, '#8a93ad')}${Array.from({ length: 14 }, (_, i) => `<path d="M${20 + i * 25} ${76 + i * 31 % 80}l-6 18" stroke="#a9d3ee" stroke-width="3.4" stroke-linecap="round"/>`).join('')}${[[70, 190], [120, 198], [180, 186], [226, 196], [280, 184], [206, 120], [60, 110]].map(([a, b], i) => gwPetal(a, b, i * 40, 1.1)).join('')}` })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '👂', n: '閉眼找鳥', o: '', run: async x => {
      x.hush(); x.el.innerHTML = gwLnB(x, 1); const Q = document.createElement('div'); x.el.appendChild(Q); await x.ask(Q, { q: 'qw', o: ['qwa', 'qwb'], two: 1, y: 'qwy', n: 'qwn' }); await x.nextBtn('來找小鳥 ▶');
      const P = gwShuf([[70, 60], [290, 58], [180, 92], [62, 176], [300, 170], [184, 186]]).slice(0, 5), C = ['#f5b83d', '#6db3e8', '#ee7f8d', '#8fcf5a', '#c79be0'], fd = []; let i = 0;
      const pic = open => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="${open ? '春天的院子' : '閉著眼睛'}">${open ? gwYard({ tx: 180, tk: 1.1, x: P.map(([a, b], j) => gwBird({ x: a, y: b + 14, k: 1.05, c: C[j], t: '#0002', flip: a > 180 })).join('') }) : `<rect width="360" height="230" fill="#2f2a44"/><path d="M0 196Q180 262 360 196" fill="none" stroke="#5a5274" stroke-width="5"/>${[40, 100, 180, 260, 320].map(a => `<path d="M${a} ${214 + (a === 180 ? 12 : a % 100 ? 0 : 4)}v14" stroke="#5a5274" stroke-width="5" stroke-linecap="round"/>`).join('')}${fd.map(j => gwBird({ x: P[j][0], y: P[j][1] + 14, k: 1, c: C[j], t: '#0002', flip: P[j][0] > 180, cls: '' })).join('')}<rect data-f="x" width="360" height="230" fill="transparent"/>${i < 5 ? `<g data-f="ok" class="gwtap"><circle cx="${P[i][0]}" cy="${P[i][1]}" r="34" fill="transparent"/><circle cx="${P[i][0]}" cy="${P[i][1]}" r="22" fill="none" stroke="#ffd23f" stroke-width="5" class="gwring"/><text x="${P[i][0]}" y="${P[i][1] + 8}" font-size="23" font-weight="900" fill="#ffe9a8" text-anchor="middle">啾啾</text></g>` : ''}`}</svg>`;
      const cnt = () => { $('gwCn').innerHTML = P.map((_, j) => `<span class="${j < i ? 'ok' : ''}">🐦</span>`).join(''); };
      x.el.innerHTML = `${gwLnB(x, 1)}<div id="gwPc">${pic()}</div><div class="gwgot" id="gwCn"></div>`; cnt(); x.mo('o3'); gwSfx('bird'); const re = setInterval(() => gwSfx('bird'), 3200); x.on(() => clearInterval(re));
      await gwOn(x, $('gwPc'), f => { if (f !== 'ok') return void x.no('n3'); fd.push(i); i++; cnt(); $('gwPc').innerHTML = pic(); S.ok(); if (i < 5) { if (i === 1) x.mo('b1', 'good'); setTimeout(() => x.dead() || gwSfx('bird'), 350); } return i >= 5; }, w => $('gwPc').querySelector(`[data-f=${w ? 'x' : 'ok'}]`));
      clearInterval(re); x.mo('b5', 'good'); await x.nextBtn('👀 張開眼睛'); $('gwPc').innerHTML = pic(1); gwSfx('bird'); x.win('w3');
    } },
    { i: '🌸', n: '花落多少', o: 'o4', run: async x => {
      const N = rnd(10, 15), spot = Array.from({ length: N }, (_, i) => [34 + (i % 5) * 72 + rnd(-10, 10), 158 + Math.floor(i / 5) * 25 + rnd(-3, 3), rnd(0, 180)]), A = [0, Math.ceil(N * .45), N, N]; let k = 0, n = 0; const got = new Set();
      const pic = o => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="院子裡的花">${gwYard({ n: k < 3, tx: 180, tk: .82, fl: 13 - k * 3, x: `${k < 3 ? `<g data-f="c" class="gwtap">${gwCloud(262, 50, 1.7, '#8a93ad')}<text x="258" y="56" font-size="18" font-weight="900" fill="#fff" text-anchor="middle">按我</text></g>` : gwSun(310, 40, 19)}${k === 1 ? '<path d="M20 60q40-16 70 0t60 0M40 90q40-16 70 0t60 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" class="gwfade"/>' : ''}${k === 2 ? Array.from({ length: 14 }, (_, i) => `<path d="M${40 + i * 24} ${70 + i * 31 % 70}l-6 20" stroke="#a9d3ee" stroke-width="4" stroke-linecap="round" class="gwrain"/>`).join('') : ''}${spot.slice(0, A[Math.min(k, 3)]).map(([a, b, r], i) => (got.has(i) ? '' : `<g data-f="p${i}" class="gwtap"><circle cx="${a}" cy="${b}" r="17" fill="transparent"/>${gwPetal(a, b, r, 1.25)}</g>`)).join('')}` })}</svg>`;
      x.el.innerHTML = `${gwLnB(x, [2, 3])}<div id="gwPc">${pic()}</div><div id="gwQ"></div>`; const R = () => { $('gwPc').innerHTML = pic(); };
      await gwOn(x, $('gwPc'), f => { if (f !== 'c') return; k++; gwSfx(k === 1 ? 'wind' : k === 2 ? 'rain' : 'bird'); R(); x.mo('z' + k); return k >= 3; }, () => $('gwPc').querySelector('[data-f=c]'));
      await x.rest(300); const op = gwShuf([N, N + rnd(5, 7), N - rnd(4, 6)]).sort((a, b) => a - b); x.mo('gs'); $('gwQ').innerHTML = `<div class="gwact" style="--n:3">${op.map(v => `<button data-f="${v}">${v} 片</button>`).join('')}</div>`; x.show($('gwQ'));
      const g = +(await gwOn(x, $('gwQ'), () => { S.tap(); return true; }, () => $('gwQ').querySelector('button'))); x.mo('ct'); const T = () => { $('gwQ').innerHTML = `<p class="gwbigno">${n}</p><p class="gwctr">你猜的是 ${g} 片</p>`; }; T();
      await gwOn(x, $('gwPc'), f => { const i = +f.slice(1); if (f[0] !== 'p' || got.has(i)) return; got.add(i); n++; beep([[380 + n * 28, .09]]); R(); T(); return n >= N; }, () => $('gwPc').querySelector('[data-f^=p]'));
      $('gwQ').innerHTML = `<p class="gwbigno">${N} 片</p><p class="gwctr">你猜的是 ${g} 片</p>`; x.ok(g === N ? 'g0' : Math.abs(g - N) < 6 ? 'g1' : 'g2'); await x.rest(300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('處處', 'ㄔㄨˋ ㄔㄨˋ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['孟浩然是誰？', '<p>孟浩然（689～740）是唐朝詩人，很會寫山、水和鄉下的生活。他和李白是好朋友，李白還寫詩稱讚過他。</p>'],
    ['「聞」是聽還是用鼻子聞？', '<p>「聞」這個字裡面有一個「耳」，本來就是聽到的意思。現在的「新聞」，就是新聽到的事。後來「聞」才也拿來說用鼻子聞味道。</p>'],
    ['「曉」有很多意思？', '<p>這裡的「曉」是天亮，像「破曉」。另外還有知道的意思，像「知曉」「家喻戶曉」。</p>'],
    ['鳥為什麼一早就叫？', '<p>清晨比較安靜，聲音可以傳得比較遠。很多小鳥在這時候唱歌，告訴別的鳥「這裡是我的地方」，也在找伴。</p>']
  ]
};
