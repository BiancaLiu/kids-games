/* 【guwen/p-nan.js】古文好好玩・古詩：江南（東西南北找小魚、記住小魚游過的路） */
const gwLian = (h, o = {}) => gwPic(`${gwBg.day()}${gwBg.land(74, '#b5dc86')}${gwTree(26, 88, .6)}${gwTree(334, 86, .55)}${gwBg.water(88, '#6fbfcf')}${o.p === 0 ? '' : `${gwPad(46, 124, .9)}${gwPad(312, 118, .9)}${gwPad(306, 190, 1.1)}${gwPad(54, 194, 1)}${gwLotus(62, 122, .62)}${gwBud(326, 116, .8)}${gwLotus(292, 186, .7)}`}${h}`, 360, 210, o.lab || '開滿蓮花的水塘');
const gwCai = o => gwMan(Object.assign({ h: 'girl', c: '#e08aa0', d: '#fff5' }, o));
GWP.nan = {
  k: 'p', t: '江南', z: 'ㄐㄧㄤ ㄋㄢˊ', who: '漢朝的民歌', when: '漢朝・兩千年前',
  T: {
    one: '小魚在蓮葉下面玩捉迷藏！一下子東邊，一下子西邊。',
    s1: '兩千年前的漢朝，有一個專門管音樂的地方，叫做「樂府」。那裡的人會把大家愛唱的歌記下來。',
    s2: '「江南」，就是長江的南邊。那裡有好多河和池塘，夏天開滿了蓮花，還可以採蓮蓬，吃裡面的蓮子。',
    s3: '採蓮的人坐著小船，一邊採，一邊唱歌。忽然看到水裡有小魚，在蓮葉中間游來游去。',
    s4: '一個人先唱，大家再一起接著唱：東邊、西邊、南邊、北邊，到處都是小魚！',
    qs: '採蓮的人在船上看到了什麼？', qsa: '小魚在蓮葉中間玩', qsb: '小鳥在樹上睡覺', qsc: '小狗在岸上跑', ys: '對！小魚游來游去，好像在跟大家玩。', ns: '翻回去看看，水裡面有什麼？',
    wr: '這首詩你也可以跟朋友一起唱，一個人唱一句。',
    o3: '小魚要出去玩了！地圖上，上面是北邊，下面是南邊，左邊是西邊，右邊是東邊。', gd: '小魚說：我要去東邊！', gx: '小魚說：我要去西邊！', gn: '小魚說：我要去南邊！', gb: '小魚說：我要去北邊！', no3: '看看葉子上的字。上北，下南，左西，右東。', w3: '東西南北，你都找到了！',
    o4: '小魚要玩捉迷藏。先看牠游過哪幾片蓮葉，等一下照順序點一點。', mr: '換你了！小魚先去了哪裡？', m2: '答對了！這次小魚游得比較遠。', m3: '最後一次！看清楚喔。', no4: '不是這一片。想想看，小魚接下來去了哪裡？', gz: '沒關係，再看一次！', w4: '你的記性真好！小魚去的每一個地方，你都記得。',
    o5: '「蓮葉何田田」的「田田」，不是種菜的田，是說蓮葉好多、好茂盛。',
    p1: '哪一個可以說「田田」？', p1a: '池塘裡滿滿的蓮葉', p1b: '桌上的一個杯子', p1c: '天上的一顆太陽', p1y: '對！好多好多，一片連著一片。', p1n: '「田田」是說很多、很茂盛喔。',
    p2: '詩裡為什麼要說東、西、南、北？', p2a: '小魚游來游去，到處都有', p2b: '小魚迷路了，找不到家', p2c: '採蓮的人在看地圖', p2y: '對！唸起來，好像看到小魚一直在游。', p2n: '小魚是在難過，還是在玩？看看「戲」這個字，就是玩。',
    w5: '有些詩本來就是歌。唸的時候拍拍手，會更好聽喔！'
  },
  L: [
    { o: '江南可採蓮，', z: 'ㄐㄧㄤ ㄋㄢˊ ㄎㄜˇ ㄘㄞˇ ㄌㄧㄢˊ', m: '江南可以採蓮了，', w: [['江南', '長江的南邊'], ['可', '可以'], ['採蓮', '採蓮蓬，裡面有蓮子']] },
    { o: '蓮葉何田田。', z: 'ㄌㄧㄢˊ ㄧㄝˋ ㄏㄜˊ ㄊㄧㄢˊ ㄊㄧㄢˊ', m: '蓮葉長得多麼茂盛呀。', w: [['蓮葉', '蓮花的葉子，圓圓大大的'], ['何', '多麼'], ['田田', '很多、很茂盛的樣子']] },
    { o: '魚戲蓮葉間。', z: 'ㄩˊ ㄒㄧˋ ㄌㄧㄢˊ ㄧㄝˋ ㄐㄧㄢ', m: '小魚在蓮葉的中間玩。', w: [['魚', ''], ['戲', '玩'], ['蓮葉', '蓮花的葉子'], ['間', '中間']] },
    { o: '魚戲蓮葉東，', z: 'ㄩˊ ㄒㄧˋ ㄌㄧㄢˊ ㄧㄝˋ ㄉㄨㄥ', m: '一下子在蓮葉的東邊玩，', w: [['魚', ''], ['戲', '玩'], ['蓮葉', '蓮花的葉子'], ['東', '東邊']] },
    { o: '魚戲蓮葉西，', z: 'ㄩˊ ㄒㄧˋ ㄌㄧㄢˊ ㄧㄝˋ ㄒㄧ', m: '一下子在蓮葉的西邊玩，', w: [['魚', ''], ['戲', '玩'], ['蓮葉', '蓮花的葉子'], ['西', '西邊']] },
    { o: '魚戲蓮葉南，', z: 'ㄩˊ ㄒㄧˋ ㄌㄧㄢˊ ㄧㄝˋ ㄋㄢˊ', m: '一下子在蓮葉的南邊玩，', w: [['魚', ''], ['戲', '玩'], ['蓮葉', '蓮花的葉子'], ['南', '南邊']] },
    { o: '魚戲蓮葉北。', z: 'ㄩˊ ㄒㄧˋ ㄌㄧㄢˊ ㄧㄝˋ ㄅㄟˇ', m: '一下子又在蓮葉的北邊玩。', w: [['魚', ''], ['戲', '玩'], ['蓮葉', '蓮花的葉子'], ['北', '北邊']] }
  ],
  art: () => gwLian(`${gwCai({ x: 178, y: 128, k: .86, a: 'point' })}${gwBoat({ x: 178, y: 136, k: 1.15 })}${gwFish({ x: 128, y: 176 })}${gwFish({ x: 196, y: 192, c: '#f2b705', flip: 1 })}${gwFish({ x: 246, y: 166, k: .8 })}`, { lab: '坐船採蓮，小魚在蓮葉中間' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 78, y: 196, k: 1.2, h: 'cap', c: '#b8402f', b: '#3a3140', a: 'hold' })}${gwBook(82, 160, .7)}${gwMan({ x: 190, y: 198, k: 1, h: 'wrap', c: '#5b86c4', a: 'up', f: 'laugh', s: 1 })}${gwCai({ x: 270, y: 198, k: 1, a: 'up', f: 'laugh' })}${gwNote(216, 70, 34)}${gwNote(306, 80, 28, '#2f7f73')}${gwLab(80, 36, '樂府')}`, 360, 210, '樂府的人在記歌'), 's1'],
      [() => gwLian(`${gwLotus(150, 170, 1.1)}${gwPad(206, 176, 1.3)}<g transform="translate(232 136)" ${gwST()}><path d="M0 34V0" stroke-width="7"/><path d="M-20-14Q-14 6 0 8Q14 6 20-14Z" fill="#8fbf4f"/><ellipse cy="-14" rx="20" ry="7" fill="#c9dc8a"/><circle cx="-9" cy="-14" r="2.6" fill="#5b7a2a"/><circle cx="0" cy="-16" r="2.6" fill="#5b7a2a"/><circle cx="9" cy="-14" r="2.6" fill="#5b7a2a"/></g>${gwLab(240, 104, '蓮蓬', 20)}`), 's2'],
      [() => gwLian(`${gwCai({ x: 150, y: 128, k: .9, a: 'wow', f: 'wow' })}${gwBoat({ x: 150, y: 136, k: 1.2 })}${gwFish({ x: 200, y: 178 })}${gwFish({ x: 120, y: 188, c: '#f2b705', flip: 1 })}`), 's3'],
      [() => gwLian(`${gwCai({ x: 96, y: 124, k: .78, a: 'up', f: 'laugh' })}${gwBoat({ x: 96, y: 132 })}${gwMan({ x: 236, y: 128, k: .78, h: 'wrap', c: '#5b86c4', a: 'up', f: 'laugh' })}${gwBoat({ x: 236, y: 136 })}${gwNote(146, 58, 30)}${gwNote(186, 72, 26, '#2f7f73')}${[[70, 180, 0], [150, 172, 1], [210, 192, 0], [250, 178, 1]].map(([a, b, f]) => gwFish({ x: a, y: b, k: .8, flip: f, c: f ? '#f2b705' : '#ff8a4a' })).join('')}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🧭', n: '東西南北', o: 'o3', run: async x => {
      const D = { d: [288, 116, '東'], x: [72, 116, '西'], n: [180, 186, '南'], b: [180, 48, '北'] }; let at = null;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="從上面看的池塘，四片蓮葉"><rect width="360" height="240" fill="#6fbfcf"/>${[[40, 40], [300, 40], [44, 200], [310, 200], [120, 90], [236, 150]].map(([a, b]) => `<path d="M${a - 16} ${b}q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}${Object.entries(D).map(([k, [a, b, t]]) => gwT(k, a, b, 48, gwLeaf(a, b, 1.15, t))).join('')}<g class="gwpan" style="transform:translate(${at ? D[at][0] : 180}px,${at ? D[at][1] - (at === 'n' ? 40 : -42) : 118}px)">${gwFish({ flip: at === 'x', k: 1.15 })}</g></svg>`;
      x.el.innerHTML = '<div id="gwPc"></div>'; const P = () => { $('gwPc').innerHTML = pic(); }; P();
      for (const k of gwShuf(['d', 'x', 'n', 'b'])) { await x.rest(300); x.mo('g' + k); await gwOn(x, $('gwPc'), f => { if (f !== k) return void x.no('no3'); return true; }, w => $('gwPc').querySelector(`[data-f=${w ? (k === 'd' ? 'x' : 'd') : k}]`)); $('gwPc').querySelector('.gwpan').style.transform = `translate(${D[k][0]}px,${D[k][1] - (k === 'n' ? 40 : -42)}px)`; gwSfx('splash'); S.ok(); at = k; await x.wait(700); P(); }
      await x.rest(200); x.win('w3');
    } },
    { i: '🐟', n: '捉迷藏', o: 'o4', run: async x => {
      const Q = [[66, 60, '一'], [182, 50, '二'], [296, 62, '三'], [70, 168, '四'], [184, 176, '五'], [298, 166, '六']];
      const pic = (at, on = []) => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="六片蓮葉"><rect width="360" height="240" fill="#6fbfcf"/>${Q.map(([a, b, t], i) => gwT(i, a, b, 48, gwLeaf(a, b, 1.2, t, on.includes(i) ? '#f2b705' : '#5fae6a'))).join('')}${at >= 0 ? gwFish({ x: Q[at][0], y: Q[at][1] - 26, k: 1.3 }) : ''}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div>'; const P = (a, o) => { $('gwPc').innerHTML = pic(a, o); }; P(-1); await x.rest(300);
      for (const n of [2, 3, 4]) {
        const R = gwShuf([0, 1, 2, 3, 4, 5]).slice(0, n); if (n > 2) { x.mo(n === 3 ? 'm2' : 'm3'); await x.rest(300); } let ok = false;
        while (!ok) {
          for (const r of R) { P(r); beep([[360 + r * 60, .16]]); await x.wait(850); P(-1); await x.wait(220); }
          let k = 0, bad = 0; const on = []; x.mo('mr');
          await gwOn(x, $('gwPc'), f => { const i = +f; if (i !== R[k]) { bad++; x.no('no4'); return bad >= 3; } on.push(i); beep([[360 + i * 60, .16]]); P(i, on); k++; return k >= n; }, w => $('gwPc').querySelector(`[data-f="${w ? R[(k + 1) % n] : R[k]}"]`));
          ok = k >= n; if (!ok) { x.mo('gz'); await x.rest(300); } else S.ok(); await x.wait(500);
        }
      }
      await x.rest(200); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('蓮葉田田', 'ㄌㄧㄢˊ ㄧㄝˋ ㄊㄧㄢˊ ㄊㄧㄢˊ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['樂府是什麼？', '<p>樂府本來是漢朝管音樂的地方，會收集民間的歌。後來大家就把這種可以唱的詩，也叫做「樂府」。這一首沒有寫作者，因為是大家一起唱出來的。</p>'],
    ['蓮花和荷花一樣嗎？', '<p>一樣。蓮花就是荷花，蓮葉就是荷葉。開完花會長出蓮蓬，蓮蓬裡一顆一顆的就是蓮子。長在泥土裡的莖，就是我們吃的蓮藕。</p>'],
    ['小魚為什麼喜歡躲在蓮葉下面？', '<p>葉子可以遮太陽，水比較涼，還可以躲開想吃魚的鳥。</p>'],
    ['給大人：原文出處', '<p>最早見於《宋書・樂志》，《樂府詩集》收在相和歌辭裡。</p>']
  ]
};
