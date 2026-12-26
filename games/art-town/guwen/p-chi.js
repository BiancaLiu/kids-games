/* 【guwen/p-chi.js】古文好好玩・古詩：敕勒歌（吹風找牛羊、跟著打鼓） */
const gwPlain = (h, o = {}) => gwPic(`<rect width="360" height="240" fill="${o.sky || '#a9d8f5'}"/>${gwCloud(80, 40, 1.1)}${gwCloud(270, 56, .9)}${gwMt(80, 120, 120, 56, '#8fa3b8')}${gwMt(240, 120, 150, 66, '#9fb2c4')}${gwBg.land(116, '#a8cf6a')}${h}`, 360, 210, o.lab || '大草原');
const gwHuR = o => gwMan(Object.assign({ h: 'wrap', w: '#c8402f', c: '#7a5a8a', s: 1, p: '#8a6b4a' }, o));
const gwDrum = (x, y, k = 1, cls = '') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}" ${gwST()}><path d="M-44-40V0Q0 20 44 0V-40Z" fill="#c8402f"/><path d="M-44-34L-22 8L0-26L22 8L44-34" fill="none" stroke="#f2d27a" stroke-width="4"/><ellipse cy="-40" rx="44" ry="15" fill="#fff3d6"/></g></g>`;
GWP.chi = {
  k: 'p', t: '敕勒歌', z: 'ㄔˋ ㄌㄜˋ ㄍㄜ', who: '北朝的民歌', when: '南北朝・一千四百多年前',
  T: {
    one: '草長得比牛羊還高！要等風吹過來，才看得到牠們。',
    s1: '一千四百多年前，北方的大草原上，住著一群會騎馬、會放牧的人，叫做敕勒人。',
    s2: '草原好大好大，一眼看不到邊。他們住在圓圓的帳篷裡，抬頭看天空，覺得天空也像一個大帳篷。',
    s3: '草長得又高又密，牛和羊走進去吃草，就看不見了。咦，牠們到哪裡去了？',
    s4: '呼！一陣風吹過來，草彎下腰，牛和羊都出現了！他們好愛自己的家鄉，就唱出了這首歌。',
    qs: '為什麼本來看不到牛和羊？', qsa: '草太高，把牠們遮住了', qsb: '牠們跑到天上去了', qsc: '天太黑了', ys: '對！草比牛羊還要高呢。', ns: '翻回去看看，牛和羊走到哪裡去了？',
    wr: '這首歌有的句子短，有的句子長，像在打鼓一樣。',
    o3: '牛和羊躲在草裡面！點一點草叢，幫忙吹風，把牠們找出來。', nx: '這裡沒有喔，只有草。再吹吹看別的地方。', fc: '找到一頭牛！', fs: '找到一隻羊！', w3: '全部找到了！這就是「風吹草低見牛羊」。「見」念ㄒㄧㄢˋ，就是出現。',
    o4: '草原的人喜歡一邊唱歌一邊打鼓。這一句有幾個字，就打幾下鼓！', no4: '多了一下！數數看有幾個字，再打一次。', y4: '打得好！剛剛好。', r2: '下一句，字變多了。', r3: '最後一句最長喔！', ok4: '打好了，換下一句 ▶', few: '還不夠喔，再數一數。', w4: '有三個字的、四個字的，還有七個字的。長長短短，唱起來才好聽。',
    o5: '「天蒼蒼，野茫茫」，「蒼蒼」是藍藍的，「茫茫」是大得看不到邊。',
    p1: '哪一個地方可以說「茫茫」？', p1a: '看不到邊的大海', p1b: '一個小書包', p1c: '家裡的浴缸', p1y: '對！所以我們會說「茫茫大海」。', p1n: '「茫茫」是很大很大，看不到邊喔。',
    p2: '敕勒人覺得天空像什麼？', p2a: '像他們住的圓帳篷', p2b: '像一塊大餅乾', p2c: '像一條河', p2y: '對！「穹廬」就是圓圓的帳篷，每天都看得到，所以想到它。', p2n: '看看第三句「天似穹廬」，他們住在哪裡？',
    w5: '你覺得天空像什麼？也可以用你家裡的東西來比喻喔！'
  },
  L: [
    { o: '敕勒川，陰山下，', z: 'ㄔˋ ㄌㄜˋ ㄔㄨㄢ ㄧㄣ ㄕㄢ ㄒㄧㄚˋ', m: '敕勒人住的大平原，就在陰山的下面。', w: [['敕勒', '住在北方草原的一群人'], ['川', '平平的大草原'], ['陰山', '北方一座很長的山'], ['下', '']] },
    { o: '天似穹廬，籠蓋四野。', z: 'ㄊㄧㄢ ㄙˋ ㄑㄩㄥ ㄌㄨˊ ㄌㄨㄥˊ ㄍㄞˋ ㄙˋ ㄧㄝˇ', m: '天空像一個圓圓的大帳篷，蓋住了整片草原。', w: [['天', '天空'], ['似', '好像'], ['穹廬', '圓圓的帳篷'], ['籠蓋', '從上面蓋住'], ['四野', '四面八方的草原']] },
    { o: '天蒼蒼，野茫茫，', z: 'ㄊㄧㄢ ㄘㄤ ㄘㄤ ㄧㄝˇ ㄇㄤˊ ㄇㄤˊ', m: '天空藍藍的，草原大得看不到邊。', w: [['天', '天空'], ['蒼蒼', '青青藍藍的'], ['野', '草原'], ['茫茫', '很大，看不到邊']] },
    { o: '風吹草低見牛羊。', z: 'ㄈㄥ ㄔㄨㄟ ㄘㄠˇ ㄉㄧ ㄒㄧㄢˋ ㄋㄧㄡˊ ㄧㄤˊ', m: '風一吹，草低下來，牛和羊就出現了。', w: [['風吹', ''], ['草低', '草彎下來，變低了'], ['見', '出現。跟「現」一樣'], ['牛羊', '牛和羊']] }
  ],
  art: () => gwPlain(`${gwYurt(70, 150, .8)}${gwOx({ x: 206, y: 184, k: .86, s: 1 })}${gwSheep({ x: 300, y: 178, k: 1 })}${gwSheep({ x: 122, y: 198, k: .9, flip: 1 })}${[20, 60, 160, 210, 256, 330].map((a, i) => gwGrs(a, 214, .9, i % 2 ? '#8fbf4f' : '#7fae44')).join('')}`, { lab: '大草原上的牛和羊' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPlain(`${gwYurt(280, 160, .9)}${gwHorse({ x: 126, y: 198, k: 1.05, c: '#c98f5a' })}${gwHuR({ x: 122, y: 150, k: .74, a: 'sit', f: 'laugh' })}${gwLab(126, 36, '敕勒人', 22)}`), 's1'],
      [() => gwPlain(`<path d="M0 122Q20-24 180-26T360 122" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/>${gwYurt(190, 190, 1.4)}${gwHuR({ x: 74, y: 202, k: 1, a: 'up' })}`), 's2'],
      [() => gwPlain(`${gwHuR({ x: 60, y: 200, k: 1.05, a: 'wow', f: 'wow' })}${[120, 160, 200, 240, 280, 320, 350].map((a, i) => gwGrs(a, 208, 1.7, i % 2 ? '#8fbf4f' : '#7fae44')).join('')}${gwLab(226, 92, '？', 38, '#c8402f')}`), 's3'],
      [() => gwPlain(`${gwOx({ x: 190, y: 196, k: .94, s: 1 })}${gwSheep({ x: 282, y: 192, k: 1.1 })}${gwSheep({ x: 330, y: 200, k: 1 })}<g opacity=".95">${[120, 160, 206, 250, 296, 340].map((a, i) => gwGrs(a, 214, 1.1, i % 2 ? '#8fbf4f' : '#7fae44', 'gwbend')).join('')}</g><path d="M20 90q30-12 60 0t60 0M50 114q26-10 52 0t52 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${gwHuR({ x: 54, y: 202, k: 1, a: 'up', f: 'laugh' })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🌬️', n: '風吹草低', o: 'o3', run: async x => {
      const P = [[62, 146], [180, 140], [298, 146], [62, 216], [180, 210], [298, 216]], H = gwShuf(['c', 's', 's', 'c', 's', '']), op = new Set(); let wind = -1; const an = (k, a, b) => (k === 'c' ? gwOx({ x: a - 6, y: b, k: .72, s: 1 }) : k === 's' ? gwSheep({ x: a, y: b, k: 1.05 }) : '');
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="草原上有六叢高高的草"><rect width="360" height="240" fill="#a9d8f5"/>${gwCloud(70, 26, .8)}${gwMt(240, 74, 150, 44, '#9fb2c4')}${gwBg.land(68, '#b9dc7e')}${P.map(([a, b], i) => `<g data-f="${i}" class="gwtap">${op.has(i) ? an(H[i], a, b) : ''}${[-34, 0, 34].map((q, j) => gwGrs(a + q, b + 4, op.has(i) ? .8 : 1.42, (i + j) % 2 ? '#8fbf4f' : '#7fae44', op.has(i) ? 'gwbend' : 'gwsway')).join('')}<rect x="${a - 56}" y="${b - 72}" width="112" height="78" fill="transparent"/></g>`).join('')}${wind >= 0 ? `<path d="M${P[wind][0] - 80} ${P[wind][1] - 60}q24-10 48 0t48 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" class="gwsail2"/>` : ''}</svg>`;
      x.el.innerHTML = `${gwLnB(x, 3)}<div id="gwPc"></div><div class="gwgot" id="gwCn"></div>`; const cn = k => [...op].filter(i => H[i] === k).length, D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = `<span class="${cn('c') === 2 ? 'ok' : ''}">🐂 ${cn('c')}／2</span><span class="${cn('s') === 3 ? 'ok' : ''}">🐑 ${cn('s')}／3</span>`; }; D(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (op.has(i)) return; op.add(i); wind = i; gwSfx('wind'); D(); if (H[i]) { S.ok(); x.mo(H[i] === 'c' ? 'fc' : 'fs', 'good'); } else x.mo('nx'); return cn('c') + cn('s') === 5; }, w => $('gwPc').querySelector(`[data-f="${w && !op.has(H.indexOf('')) ? H.indexOf('') : H.findIndex((k, i) => k && !op.has(i))}"]`));
      await x.rest(400); x.win('w3');
    } },
    { i: '🥁', n: '打鼓唱歌', o: 'o4', run: async x => {
      const Q = [['天蒼蒼', 'ㄊㄧㄢ ㄘㄤ ㄘㄤ', 3, null], ['籠蓋四野', 'ㄌㄨㄥˊ ㄍㄞˋ ㄙˋ ㄧㄝˇ', 4, 'r2'], ['風吹草低見牛羊', 'ㄈㄥ ㄔㄨㄟ ㄘㄠˇ ㄉㄧ ㄒㄧㄢˋ ㄋㄧㄡˊ ㄧㄤˊ', 7, 'r3']];
      for (const [t, z, n, m] of Q) {
        let k = 0; x.el.innerHTML = `${gwBig(t, z)}<div id="gwPc"></div><div class="gwgot" id="gwCn" style="min-height:36px"></div><div class="gwact" style="--n:1" id="gwDo"><button data-f="k">${x.T.ok4}</button></div>`; const D = c => { $('gwPc').innerHTML = `<svg viewBox="0 0 360 150" class="gwpic" role="img" aria-label="大鼓"><rect width="360" height="150" fill="#b9dc7e"/>${gwHuR({ x: 60, y: 140, k: 1, a: c ? 'up' : 'hold', f: 'laugh' })}<g data-f="d" class="gwtap">${gwDrum(214, 112, 1.6, c)}<rect x="136" y="16" width="156" height="130" fill="transparent"/></g></svg>`; $('gwCn').innerHTML = Array.from({ length: k }, () => '<span class="ok">咚</span>').join(''); }; D(''); if (m) { x.mo(m); await x.rest(100); }
        await gwOn(x, x.el, f => { if (f === 'k') { if (k === n) return true; x.no('few'); return; } k++; beep([[120, .14], [90, .1]]); if (k > n) { k = 0; D(''); x.no('no4'); return; } D('gwlaf'); }, w => x.el.querySelector(k === n || (w && k) ? '[data-f=k]' : '[data-f=d]'));
        x.ok('y4'); await x.rest(300);
      }
      x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('天蒼蒼野茫茫', 'ㄊㄧㄢ ㄘㄤ ㄘㄤ ㄧㄝˇ ㄇㄤˊ ㄇㄤˊ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['敕勒人是誰？', '<p>是古時候住在中國北方草原的一個民族，會騎馬、放牧，常常搬家，所以住帳篷。</p>'],
    ['這首歌本來是用什麼話唱的？', '<p>古書上說，它本來是用鮮卑話唱的，後來才翻成漢語。因為是翻譯的，所以句子有長有短。</p>'],
    ['「見」為什麼念ㄒㄧㄢˋ？', '<p>「見」在這裡是「出現」，跟「現」一樣，所以念ㄒㄧㄢˋ。如果念ㄐㄧㄢˋ，就變成「看見」了。</p>'],
    ['陰山在哪裡？', '<p>在現在中國北方的內蒙古，是一座東西向的長長的山。</p>']
  ]
};
