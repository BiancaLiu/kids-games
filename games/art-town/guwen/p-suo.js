/* 【guwen/p-suo.js】古文好好玩・古詩：所見（悄悄靠近一隻蟬、先聲音再安靜） */
const gwMuT = o => gwMan(Object.assign({ h: 'boy', s: 1, c: '#5b86c4', p: '#d9c9a3' }, o));
const gwLin = (h, o = {}) => gwPic(`${gwBg.day('#d6f0c8')}${gwTree(40, 128, .9)}${gwTree(116, 122, .76, '#63ad62')}${gwTree(322, 128, 1, '#3f8a55')}${gwBg.land(124, '#b5dc86')}<path d="M-4 180Q120 164 364 184V244H-4Z" fill="#e3cf9a" ${gwST()}/>${h}`, 360, 210, o.lab || '樹林裡');
const gwRide = (x, y, k, o = {}) => `<g transform="translate(${x} ${y}) scale(${k})">${gwOx({})}<g transform="translate(-6 -54) scale(.74)">${gwMan(Object.assign({ h: 'boy', s: 1, c: '#5b86c4', p: '#d9c9a3', a: 'sit', f: 'laugh' }, o))}</g></g>`;
GWP.suo = {
  k: 'p', t: '所見', z: 'ㄙㄨㄛˇ ㄐㄧㄢˋ', who: '袁枚', when: '清朝・兩百多年前',
  T: {
    one: '本來大聲唱歌的小朋友，為什麼突然閉上嘴巴，一動也不動？',
    s1: '兩百多年前，有一位詩人叫做袁枚。他覺得寫詩不用寫很難的東西，把看到的、心裡想的寫出來，就很好。',
    s2: '有一天，他在樹林旁邊，看到一個放牛的小朋友，騎在黃牛的背上，開心的唱歌。',
    s3: '歌聲好響亮，整個樹林都聽得到。這時候，樹上傳來一陣聲音：知了，知了！是一隻蟬在叫。',
    s4: '小朋友想要捉那隻蟬。他突然不唱了，閉上嘴巴，靜靜的站著，眼睛一直看著樹上。',
    qs: '小朋友為什麼突然不唱歌了？', qsa: '他想捉蟬，怕把蟬嚇跑', qsb: '他忘記歌詞了', qsc: '他想睡覺了', ys: '對！一出聲音，蟬就會飛走。', ns: '翻回去看看，樹上有什麼？',
    wr: '前面兩句好熱鬧，後面兩句好安靜，你聽出來了嗎？',
    o3: '這首詩有的地方很大聲，有的地方很安靜。聽聽看，把每一句放到對的地方。', big: '很大聲', sma: '很安靜',
    c1: '小朋友騎著牛唱歌', c2: '歌聲傳遍整個樹林', c3: '閉上嘴巴，不唱了', c4: '站著一動也不動', c5: '樹上的蟬知了知了的叫', noc: '想一想那個樣子，有沒有聲音？', w3: '從大聲變成安靜，好像電影突然停住了。這就是這首詩最好玩的地方！',
    o4: '換你去看蟬！蟬在大聲叫的時候，聽不到腳步聲，可以走一步。蟬不叫了，就要不動。', wk: '哎呀，蟬聽到腳步聲了！牠不叫的時候，不要動。', st: '不用停，牠正在大聲叫，趕快走一步。', near: '好近了！再輕一點。', y4: '走到樹下了！看得好清楚，蟬的翅膀是透明的。', w4: '看完了，讓牠繼續唱歌吧！蟬在樹上只能活幾個星期。',
    o5: '「所見」，就是「看到的事情」。你今天看到了什麼好玩的事？',
    p1: '哪一個時候，你也會「忽然閉口立」？', p1a: '看到小鳥停在窗戶上', p1b: '在操場玩躲避球', p1c: '跟朋友一起唱生日快樂歌', p1y: '對！怕嚇到小鳥，就會不敢出聲音。', p1n: '什麼時候，怕嚇到小動物，要安安靜靜的？',
    p2: '袁枚寫這首詩的時候，寫的是什麼？', p2a: '他剛剛看到的一件小事', p2b: '他想像的神仙', p2c: '很久以前的皇帝', p2y: '對！小小的事情，也可以變成一首詩。', p2n: '想想題目「所見」是什麼意思？',
    w5: '今天看到好玩的事，也可以寫成四句話。你就是小詩人！'
  },
  L: [
    { o: '牧童騎黃牛，', z: 'ㄇㄨˋ ㄊㄨㄥˊ ㄑㄧˊ ㄏㄨㄤˊ ㄋㄧㄡˊ', m: '放牛的小朋友，騎在黃牛背上，', w: [['牧童', '放牛、放羊的小朋友'], ['騎', ''], ['黃牛', '黃色的牛，會幫忙耕田']] },
    { o: '歌聲振林樾。', z: 'ㄍㄜ ㄕㄥ ㄓㄣˋ ㄌㄧㄣˊ ㄩㄝˋ', m: '唱歌的聲音，在樹林裡好響亮。', w: [['歌聲', '唱歌的聲音'], ['振', '震動，聲音很響亮'], ['林樾', '樹林裡樹蔭的地方']] },
    { o: '意欲捕鳴蟬，', z: 'ㄧˋ ㄩˋ ㄅㄨˇ ㄇㄧㄥˊ ㄔㄢˊ', m: '他心裡想要捉那隻正在叫的蟬，', w: [['意欲', '心裡想要'], ['捕', '捉'], ['鳴', '叫'], ['蟬', '知了，夏天在樹上叫的昆蟲']] },
    { o: '忽然閉口立。', z: 'ㄏㄨ ㄖㄢˊ ㄅㄧˋ ㄎㄡˇ ㄌㄧˋ', m: '突然閉上嘴巴，靜靜的站著。', w: [['忽然', '突然'], ['閉口', '閉上嘴巴'], ['立', '站著']] }
  ],
  art: () => gwLin(`${gwRide(150, 196, 1)}${gwNote(208, 62, 34)}${gwNote(238, 90, 26, '#2f7f73')}${gwCica({ x: 324, y: 116, k: .7 })}`, { lab: '小朋友騎著黃牛唱歌' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 110, y: 196, k: 1.3, h: 'cap', c: '#6aa88a', b: '#6b5a4a', a: 'hold' })}${gwBook(116, 154, .8)}<g transform="translate(262 128)" ${gwST()}><path d="M-60-60H60V50H-60Z" fill="#fffaf0"/><path d="M-60-6Q-20-40 10-14T60-20V50H-60Z" fill="#a9cf7f"/></g>${gwTree(280, 160, .6)}${gwLab(110, 34, '袁枚')}`, 360, 210, '袁枚'), 's1'],
      [() => gwLin(`${gwRide(190, 198, 1.05)}${gwNote(262, 66, 34)}`), 's2'],
      [() => gwLin(`${gwRide(110, 198, .9)}${gwNote(164, 70, 30)}${gwNote(196, 96, 26, '#2f7f73')}${gwCica({ x: 324, y: 112, k: .8 })}${gwLab(276, 54, '知了～', 24, '#c8402f')}`), 's3'],
      [() => gwLin(`${gwOx({ x: 76, y: 196, k: .8 })}${gwMuT({ x: 196, y: 200, k: 1.1, f: 'wow' })}${gwCica({ x: 324, y: 112, k: .9 })}<path d="M218 116L300 112" stroke="#c8402f" stroke-width="3" stroke-dasharray="5 7"/>${gwLab(196, 62, '噓！', 26)}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🔊', n: '大聲小聲', o: 'o3', run: async x => {
      const A = { c1: 1, c2: 1, c3: 0, c4: 0, c5: 1 }, IC = { c1: '🐂', c2: '🎵', c3: '🤐', c4: '🧍', c5: '🌳' };
      const Ks = gwShuf(Object.keys(A)); x.el.innerHTML = `<div id="gwQ"></div><div class="gwact" style="--n:2" id="gwDo"><button data-f="1"><i>🔊</i>${x.T.big}</button><button data-f="0"><i>🤫</i>${x.T.sma}</button></div><div class="gwgot" id="gwCn"></div>`; await x.rest(200);
      for (const k of Ks) { $('gwQ').innerHTML = `<div class="gwcap gwup" style="text-align:center"><div style="font-size:54px;line-height:1.3">${IC[k]}</div>${x.p(k)}</div>`; x.say(k); await gwOn(x, $('gwDo'), f => { if (+f !== A[k]) return void x.no('noc'); return true; }, w => $('gwDo').querySelector(`[data-f="${w ? 1 - A[k] : A[k]}"]`)); if (A[k]) beep([[520, .12], [660, .16]]); else S.ok(); $('gwCn').insertAdjacentHTML('beforeend', `<span class="ok">${IC[k]} ${A[k] ? '🔊' : '🤫'}</span>`); await x.wait(500); }
      $('gwDo').innerHTML = ''; x.win('w3');
    } },
    { i: '🌳', n: '悄悄靠近', o: 'o4', run: async x => {
      const N = 5; let p = 0, i = 0, sc = 0; const Z = [1, 0, 1, 1, 0]; const sing = () => (i < 5 ? Z[i] : i % 3 !== 1 ? 1 : 0);
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="走近樹上的蟬"><rect width="360" height="240" fill="#d6f0c8"/>${gwBg.land(150, '#b5dc86')}<path d="M296 236Q306 120 292 0H350Q340 120 356 236Z" fill="#9a6538" ${gwST()}/><path d="M306 30v40M328 90v50M312 160v30" ${gwST(3)} opacity=".4"/><path d="M230-10Q250 40 300 34Q340 56 370 20V-10Z" fill="#4f9a5b" ${gwST()}/>${gwCica({ x: 320, y: 106, k: 1, cls: sing() ? 'gwlaf' : '' })}${sing() ? gwLab(232, 84, '知了！知了！', 22, '#c8402f') : gwLab(248, 84, sc ? '……？' : '……', 26)}<g class="gwpan" style="transform:translateX(${40 + p * 45}px)">${gwMuT({ y: 214, k: .98, f: p >= N ? 'laugh' : sc ? 'wow' : 'smile', a: p >= N ? 'point' : 'down' })}</g></svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwact" style="--n:2" id="gwDo"><button data-f="w"><i>🦶</i>走一步</button><button data-f="s"><i>✋</i>不動</button></div>'; const D = () => { $('gwPc').innerHTML = pic(); }; D(); await x.rest(200);
      await gwOn(x, $('gwDo'), f => { const s = sing(); sc = 0; if (f === 'w') { if (!s) { sc = 1; D(); x.no('wk'); return; } p++; i++; beep([[260, .07]]); D(); if (p === N - 1) x.mo('near'); return p >= N; } if (s) { x.mo('st'); return; } i++; S.tap(); D(); }, w => $('gwDo').querySelector(`[data-f=${(sing() ? 1 : 0) ^ (w ? 1 : 0) ? 'w' : 's'}]`));
      $('gwDo').innerHTML = ''; x.ok('y4'); $('gwPc').innerHTML = gwPic(`<rect width="360" height="210" fill="#b98a58"/><path d="M40 0Q60 100 30 210M150 0Q130 110 160 210M260 0Q280 100 250 210" ${gwST(4)} fill="none" opacity=".35"/>${gwCica({ x: 180, y: 96, k: 2.6 })}`, 360, 210, '很近很近的蟬'); await x.nextBtn('輕輕說再見 ▶'); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('忽然閉口立', 'ㄏㄨ ㄖㄢˊ ㄅㄧˋ ㄎㄡˇ ㄌㄧˋ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['蟬為什麼要一直叫？', '<p>會叫的是公的蟬，牠在找女朋友。聲音不是從嘴巴出來的，是肚子兩邊像小鼓一樣的膜震動發出來的。</p>'],
    ['蟬可以活多久？', '<p>小時候的蟬住在泥土裡，要住好幾年。爬到樹上變成會飛的蟬以後，大概只能再活幾個星期。所以看一看就好，不要一直捉。</p>'],
    ['袁枚是誰？', '<p>袁枚是清朝很有名的詩人，也很愛吃，寫了一本教人做菜的書《隨園食單》。他住的地方叫隨園，大家可以進去玩。</p>'],
    ['「捕」有兩個念法？', '<p>字典寫念ㄅㄨˇ，也可以念ㄅㄨˋ。</p>']
  ]
};
