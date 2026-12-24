/* 【guwen/w-miao.js】古文好好玩・古文：揠苗助長（古文劇場、兩塊田的實驗） */
const gwPad2 = (h, o = {}) => gwPic(`${gwBg.day(o.sky || '#bfe6ff')}${gwBg.land(118)}<path d="M0 150H360V240H0Z" fill="#b98a58" ${gwST()}/><path d="M0 170H360M0 192H360" stroke="#99703f" stroke-width="3"/>${o.h === 0 ? '' : gwHouse(312, 128, .72)}${h}`, 360, 210, o.lab || '田裡的小苗');
const gwSong = o => gwMan(Object.assign({ h: 'wrap', s: 1, c: '#6aa88a', p: '#d9c9a3' }, o)), gwKid = o => gwMan(Object.assign({ h: 'boy', s: 1, c: '#e0a63a', p: '#7a8794' }, o));
const gwRowS = (h, d, c, n = 5, x0 = 30, y = 186) => Array.from({ length: n }, (_, i) => gwSeed(x0 + i * 44, y, h, d, c)).join('');
GWP.miao = {
  k: 'w', t: '揠苗助長', z: 'ㄧㄚˋ ㄇㄧㄠˊ ㄓㄨˋ ㄓㄤˇ', who: '孟子', when: '戰國時代・兩千三百多年前',
  T: {
    one: '小苗長得好慢，農夫好著急。他想到一個「好辦法」……',
    s1: '兩千三百多年前，有一位很有名的老師，叫做孟子。他有好多學生。',
    s2: '有一天，學生問他：要怎麼做，才能變成一個心裡很有力量的人？',
    s3: '孟子說：要每天慢慢練習，不能停下來，也不能太急。我說一個宋國農夫的故事給你聽。',
    s4: '宋國的農夫種了小苗。「苗」，就是剛長出來、小小的稻子。他每天去看，覺得小苗怎麼都沒有長高？',
    qs: '孟子為什麼要講農夫的故事？', qsa: '他想說，學東西不能太急', qsb: '他想教學生種稻子', qsc: '他想賣小苗', ys: '對！學東西就像種田，要慢慢來。', ns: '翻回去聽聽看，孟子說練習的時候不能怎麼樣？',
    wr: '整篇都聽過了！農夫說：我幫小苗長高了！結果小苗怎麼了呢？',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「揠苗」的「揠」，是什麼意思？', a1a: '往上拔', a1b: '澆水', a1y: '對！「揠」就是拔。他把小苗一棵一棵往上拔高。', a1n: '澆水是好事呀，小苗會很開心。可是農夫做的不是這個。',
    a2: '「今日病矣」的「病」，是什麼意思？', a2a: '好累', a2b: '感冒', a2y: '對！「病」在這裡是累壞了。拔了一整天，腰好痠。', a2n: '他沒有感冒喔。想想看，他拔了一整天的小苗，會怎麼樣？',
    a3: '「其子趨而往視之」的「趨」，是什麼意思？', a3a: '快快跑過去', a3b: '慢慢爬過去', a3y: '對！「趨」就是趕快跑。兒子一聽，嚇得趕快跑去田裡看。', a3n: '聽到爸爸拔了小苗，兒子會慢慢來嗎？',
    a4: '「苗則槁矣」的「槁」，是什麼意思？', a4a: '枯掉了', a4b: '開花了', a4y: '對！「槁」就是枯掉、乾掉。小苗全部都枯了。', a4n: '小苗被拔起來，根斷掉了，還能開花嗎？',
    w3: '你學會了：揠，是往上拔。病，是很累。趨，是趕快跑。槁，是枯掉。',
    o4: '我們來做實驗！紅色這棵，用農夫的方法。藍色這棵，好好照顧它。看看五天以後，誰長得好？', un: '泥土下面白白的，是小苗的根。根會喝水，小苗才長得大。',
    d1: '第一天。先拉紅色小苗，把它往上拔高！', d1y: '哇，紅色小苗一下子變高了！可是你看，它的根斷掉了。', d1b: '換藍色小苗。幫它澆水吧！', d1z: '藍色小苗喝到水了。看起來沒有長高，沒關係。',
    d2: '第二天。紅色小苗喝不到水，頭低下來了。', d2b: '藍色小苗旁邊長了雜草，幫它拔掉雜草！', d2z: '雜草沒有了，藍色小苗長高了一點點。',
    d3: '第三天。紅色小苗變黃了。', d3b: '藍色小苗今天需要曬太陽。把烏雲趕走！', d3z: '曬到太陽，好舒服，又長高了一點點。',
    d4: '第四天。紅色小苗枯掉了，再也長不高了。', d4b: '藍色小苗今天什麼都不缺，只要等一等。按月亮，讓它好好睡一覺。', d4z: '等一等，也是在幫忙喔！',
    d5: '第五天。藍色小苗長得比紅色拔高的時候還要高，還結了穀子！',
    w4: '拔高的那一棵，第一天贏了，最後枯掉了。慢慢長的那一棵，根好好的，才真的長大。',
    o5: '「揠苗助長」現在是一句成語，也有人說「拔苗助長」。太急著要變好，用了不對的方法，反而變壞，就叫揠苗助長。',
    q1: '哪一個是揠苗助長？', q1a: '弟弟剛學會數到十，就叫他一天背完九九乘法', q1b: '每天練十分鐘鋼琴', q1c: '每天幫盆栽澆一點水', q1y: '對！太急了，弟弟會累壞，也學不會。', q1n: '想想看，哪一個太急了，用錯了方法？',
    q2: '你想學會騎腳踏車，怎麼做比較好？', q2a: '每天練習一下，跌倒了再試', q2b: '第一天就去參加比賽', q2c: '看別人騎就好', q2y: '對！一天一天練習，就像小苗一天一天長大。', q2n: '小苗是怎麼長大的？一下子，還是慢慢的？',
    w5: '孟子想告訴我們：不要停下來，也不要太急。你每天學一點點，就在慢慢長大！'
  },
  L: [
    { o: '宋人有閔其苗之不長而揠之者，', z: 'ㄙㄨㄥˋ ㄖㄣˊ ㄧㄡˇ ㄇㄧㄣˇ ㄑㄧˊ ㄇㄧㄠˊ ㄓ ㄅㄨˋ ㄓㄤˇ ㄦˊ ㄧㄚˋ ㄓ ㄓㄜˇ', m: '宋國有一個人，擔心他的小苗長不高，就把小苗往上拔。', w: [['宋人', '宋國的人'], ['有', ''], ['閔', '擔心'], ['其苗', '他的小苗'], ['之', ''], ['不長', '沒有長高'], ['而', '於是、就'], ['揠', '往上拔'], ['之', '它，這裡說的是小苗'], ['者', '的人']] },
    { o: '芒芒然歸，', z: 'ㄇㄤˊ ㄇㄤˊ ㄖㄢˊ ㄍㄨㄟ', m: '他累得要命，走回家去，', w: [['芒芒然', '很累很累的樣子'], ['歸', '回家']] },
    { o: '謂其人曰：「今日病矣！予助苗長矣！」', z: 'ㄨㄟˋ ㄑㄧˊ ㄖㄣˊ ㄩㄝ ㄐㄧㄣ ㄖˋ ㄅㄧㄥˋ ㄧˇ ㄩˊ ㄓㄨˋ ㄇㄧㄠˊ ㄓㄤˇ ㄧˇ', m: '對家裡的人說：「今天累壞了！我幫小苗長高了！」', w: [['謂', '告訴'], ['其人', '他家裡的人'], ['曰', '說'], ['今日', '今天'], ['病', '很累'], ['矣', '「了」，用在句子最後面'], ['予', '我'], ['助', '幫忙'], ['苗', '小苗'], ['長', '長高'], ['矣', '']] },
    { o: '其子趨而往視之，', z: 'ㄑㄧˊ ㄗˇ ㄑㄩ ㄦˊ ㄨㄤˇ ㄕˋ ㄓ', m: '他的兒子趕快跑去田裡看，', w: [['其子', '他的兒子'], ['趨', '趕快跑'], ['而', ''], ['往', '過去'], ['視', '看'], ['之', '它，這裡說的是小苗']] },
    { o: '苗則槁矣。', z: 'ㄇㄧㄠˊ ㄗㄜˊ ㄍㄠˇ ㄧˇ', m: '小苗已經都枯掉了。', w: [['苗', '小苗'], ['則', '卻已經'], ['槁', '枯掉'], ['矣', '了']] }
  ],
  art: () => gwPad2(`${gwRowS(44, 0, '#5fae45', 5, 26)}${gwSong({ x: 262, y: 196, k: 1.15, a: 'up', f: 'laugh' })}${gwSeed(228, 104, 40, 0, '#5fae45', 1)}`, { lab: '農夫在拔小苗', h: 0 }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 172H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 98, y: 194, k: 1.35, h: 'cap', c: '#8a5a7a', b: '#fff', a: 'point' })}${gwMan({ x: 208, y: 196, k: .92, h: 'bun', c: '#5b86c4', a: 'sit' })}${gwMan({ x: 264, y: 200, k: .92, h: 'bun', c: '#6aa88a', a: 'sit' })}${gwMan({ x: 320, y: 196, k: .92, h: 'bun', c: '#e0a63a', a: 'sit' })}${gwLab(98, 34, '孟子')}`, 360, 210, '孟子和學生'), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 172H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 88, y: 194, k: 1.3, h: 'cap', c: '#8a5a7a', b: '#fff', a: 'hold' })}${gwMan({ x: 276, y: 196, k: 1.15, h: 'bun', c: '#5b86c4', a: 'point', flip: 1 })}${gwSay2(230, 60, 176, '要怎麼做呢？', { d: 30, t: 14, s: 22 })}`, 360, 210, '學生問問題'), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 172H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 76, y: 194, k: 1.25, h: 'cap', c: '#8a5a7a', b: '#fff', a: 'point' })}<path d="M142 22H336Q350 22 350 36V146Q350 160 336 160H160L134 176L140 156Q130 154 130 146V36Q130 22 142 22Z" fill="#fff" ${gwST()}/><g transform="translate(0 -34)">${gwSeed(162, 180, 24)}${gwSeed(206, 180, 40)}${gwSeed(254, 180, 60)}<g transform="translate(300 180)">${gwRice(0, 0, 1.35)}</g></g><path d="M146 148H340" ${gwST()}/>`, 360, 210, '慢慢長大'), 's3'],
      [() => gwPad2(`${gwRowS(26, 0, '#5fae45', 5, 30)}${gwSong({ x: 266, y: 198, k: 1.1, a: 'hold', f: 'sad' })}${gwLab(300, 92, '？', 38, '#c8402f')}`, { h: 0 }), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 0, s: [() => gwPad2(gwRowS(28, 0) + gwSong({ x: 276, y: 198, k: 1.1, a: 'hold', f: 'sad' }), { h: 0 }), () => gwPad2(gwRowS(56, .1, '#8fae45', 4) + gwSong({ x: 268, y: 198, k: 1.1, a: 'up', f: 'laugh' }) + gwSeed(236, 108, 36, 0, '#5fae45', 1), { h: 0 }), () => gwPad2(gwRowS(34, 0) + gwSong({ x: 286, y: 198, k: 1.1, a: 'point', flip: 1 }) + `<g transform="translate(226 134) rotate(-24)" ${gwST()}><path d="M-14-12H16V14H-14Z" fill="#6db3e8"/><path d="M-14-4L-34-16" stroke-width="6"/></g>` + Array.from({ length: 6 }, (_, i) => `<path d="M${182 + i * 5} ${132 + i * 7 % 24}l-5 14" stroke="#4fa3c7" stroke-width="4" stroke-linecap="round" class="gwrain"/>`).join(''), { h: 0 })] },
      { k: 'a2', l: 2, s: [() => gwPad2(gwSong({ x: 180, y: 198, k: 1.2, a: 'hold' })), () => gwPad2(gwSong({ x: 168, y: 198, k: 1.2, a: 'sit', f: 'sleep' }) + gwLab(176, 52, '呼…好累…', 24) + '<text x="204" y="96" font-size="28">💦</text>'), () => gwPad2(gwSong({ x: 168, y: 198, k: 1.2, a: 'wow', f: 'sad', cls: 'gwshk' }) + gwLab(176, 48, '哈啾！', 28, '#c8402f') + '<text x="204" y="104" font-size="28">🤧</text>')] },
      { k: 'a3', l: 3, s: [() => gwPad2(gwKid({ x: 298, y: 198, k: 1, f: 'wow' }) + gwRowS(50, .2, '#a8ae45', 3, 26)), () => gwPad2(gwKid({ x: 298, y: 198, k: 1, f: 'wow', a: 'wow', cls: 'gwdashl' }) + gwRowS(50, .2, '#a8ae45', 3, 26) + '<text x="262" y="196" font-size="28" class="gwfade">💨</text>'), () => gwPad2(gwKid({ x: 298, y: 198, k: 1, f: 'sleep', a: 'sit' }) + gwRowS(50, .2, '#a8ae45', 3, 26) + '<text x="232" y="196" font-size="28">🐌</text>')] },
      { k: 'a4', l: 4, s: [() => gwPad2(gwRowS(52, .3, '#a8ae45', 5, 26) + gwKid({ x: 290, y: 198, k: 1.05, f: 'wow' }), { h: 0 }), () => gwPad2(gwRowS(48, 1, '#a8823a', 5, 26) + gwKid({ x: 290, y: 198, k: 1.05, f: 'sad', a: 'wow' }), { h: 0 }), () => gwPad2(gwRowS(52, 0, '#5fae45', 5, 26) + [26, 70, 114, 158, 202].map(a => gwFl(a, 128, 1.4)).join('') + gwKid({ x: 290, y: 198, k: 1.05, f: 'laugh', a: 'up' }) + gwLab(290, 56, '？', 34, '#c8402f'), { h: 0 })] }
    ], 'w3') },
    { i: '🌱', n: '兩塊田', o: 'o4', run: async x => {
      /* 兩棵苗，看得到泥土下面的根 */
      const A = { h: 40, d: 0, c: '#5fae45', r: 1 }, B = { h: 40 }, HA = [], HB = []; let ex = '', nt = 0, rice = 0;
      const pic = () => `${nt ? gwBg.night() : gwBg.day()}<path d="M0 138H360V240H0Z" fill="#9a6f45" ${gwST()}/><path d="M180 0V240" ${gwST(5)}/><path d="M0 0H180V240H0Z" fill="#ff6b4a" opacity=".09"/><path d="M180 0H360V240H180Z" fill="#3f7fd6" opacity=".11"/>${gwSeed(90, 138, A.h, A.d, A.c, A.r)}${gwSeed(270, 138, B.h, 0, '#5fae45', 1)}${B.h > 60 ? `<path d="M262 160q-20 16-30 40M278 160q20 16 30 40M270 170v50" stroke="#fff3d6" stroke-width="3.4" fill="none" stroke-linecap="round"/>` : ''}${rice ? gwRice(270, 74, 1) + gwRice(254, 92, .8) : ''}<g transform="translate(12 12)"><rect width="66" height="28" rx="14" fill="#e2574c" ${gwST()}/><text x="33" y="20" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">紅色</text></g><g transform="translate(282 12)"><rect width="66" height="28" rx="14" fill="#3f7fd6" ${gwST()}/><text x="33" y="20" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">藍色</text></g>${ex}`;
      const day = n => { $('gwDy').innerHTML = [1, 2, 3, 4, 5].map(d => `<i class="${d < n ? 'ok' : d === n ? 'cur' : ''}">${d}</i>`).join(''); };
      x.el.innerHTML = `<div class="gwdays" id="gwDy"></div><svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('⬆ 往上拔')}<div class="gwact" style="--n:1" id="gwDo"></div>`; const D = () => { $('gwC').innerHTML = pic(); }, rec = () => { HA.push(A.d > .9 ? 0 : A.h * (1 - A.d * .45)); HB.push(B.h); }; day(1); D(); $('gwPb').parentNode.hidden = true;
      await x.wait(gvAuto() ? 9500 : 300); x.mo('un'); await x.nextBtn('開始實驗 ▶'); x.mo('d1'); $('gwPb').parentNode.hidden = false;
      await gwPath(x, $('gwC'), [[90, 106], [90, 92], [90, 78], [90, 64]], n => { A.h = 40 + n * 10; if (n > 2) A.r = 2; D(); }, { r: 40 }); $('gwPb').parentNode.hidden = true; gwSfx('crack'); x.ok('d1y'); await x.nextBtn('照顧藍色小苗 ▶');
      const act = async (say, ic, t, f, done) => { x.mo(say); $('gwDo').innerHTML = `<button data-f="a"><i>${ic}</i>${t}</button>`; let k = 0; await gwOn(x, $('gwDo'), () => { k++; f(k); D(); return k >= done; }, () => $('gwDo').firstChild); $('gwDo').innerHTML = ''; };
      const drops = k => Array.from({ length: 6 + k * 3 }, (_, i) => `<path d="M${226 + i * 11 % 92} ${40 + i * 29 % 70}l-5 16" stroke="#4fa3c7" stroke-width="4.4" stroke-linecap="round" class="gwrain"/>`).join('');
      await act('d1b', '💧', '澆水', k => { ex = drops(k); gwSfx('splash'); }, 3); ex = ''; B.h = 44; D(); rec(); x.ok('d1z'); await x.nextBtn('過一天 🌙');
      day(2); A.d = .3; A.c = '#8fae45'; const wd = n => Array.from({ length: n }, (_, i) => `<g transform="translate(${[216, 236, 304, 328][i]} 138)"><path d="M0 0Q-4-14-12-20M0 0Q0-20 2-28M0 0Q5-14 13-18" fill="none" stroke="#2f6f3a" stroke-width="5" stroke-linecap="round"/></g>`).join(''); ex = wd(4); D(); x.mo('d2'); await x.nextBtn('照顧藍色小苗 ▶'); await act('d2b', '🌿', '拔一把雜草', k => { ex = wd(4 - k); beep([[420 + k * 40, .08]]); }, 4); ex = ''; B.h = 56; D(); rec(); x.ok('d2z'); await x.nextBtn('過一天 🌙');
      day(3); A.d = .62; A.c = '#c2b23e'; const cl = k => gwCloud(270 + k * 34, 50, 1.4, '#8a93ad') + (k > 1 ? gwSun(262, 40, 16) : ''); ex = cl(0); D(); x.mo('d3'); await x.nextBtn('照顧藍色小苗 ▶'); await act('d3b', '🌬️', '吹走烏雲', k => { ex = cl(k); gwSfx('wind'); }, 3); ex = gwSun(262, 40, 18); B.h = 72; D(); rec(); x.ok('d3z'); await x.nextBtn('過一天 🌙');
      day(4); ex = ''; A.d = 1; A.c = '#a8823a'; D(); x.mo('d4'); await x.nextBtn('照顧藍色小苗 ▶'); await act('d4b', '🌙', '等一等，睡一覺', () => { nt = 1; ex = gwMoon(270, 40, 15); }, 1); B.h = 84; D(); rec(); x.ok('d4z'); await x.nextBtn('看看第五天 ▶');
      day(5); nt = 0; ex = gwSun(150, 34, 14); B.h = 98; rice = 1; D(); rec(); S.win(); x.mo('d5', 'good');
      const Y = v => 118 - v * .92; $('gwDo').innerHTML = gwPic(`<rect width="360" height="156" fill="#fff"/><path d="M40 14V120H348" fill="none" ${gwST()}/>${[1, 2, 3, 4, 5].map((d, i) => `<text x="${72 + i * 62}" y="146" font-size="17" font-weight="800" text-anchor="middle" fill="${GI}">第${d}天</text>`).join('')}<path d="M${HA.map((v, i) => `${72 + i * 62} ${Y(v)}`).join('L')}" fill="none" stroke="#e2574c" stroke-width="6" stroke-linejoin="round"/><path d="M${HB.map((v, i) => `${72 + i * 62} ${Y(v)}`).join('L')}" fill="none" stroke="#3f7fd6" stroke-width="6" stroke-linejoin="round"/>${HA.map((v, i) => `<circle cx="${72 + i * 62}" cy="${Y(v)}" r="6" fill="#e2574c"/>`).join('')}${HB.map((v, i) => `<circle cx="${72 + i * 62}" cy="${Y(v)}" r="6" fill="#3f7fd6"/>`).join('')}<text x="22" y="24" font-size="16" font-weight="900" text-anchor="middle" fill="${GI}">高</text>`, 360, 156, '五天的高度：紅色先高後來枯掉，藍色慢慢長高'); $('gwDo').classList.remove('gwact');
      await x.wait(gvAuto() ? 3600 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('揠苗助長', 'ㄧㄚˋ ㄇㄧㄠˊ ㄓㄨˋ ㄓㄤˇ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['孟子是誰？', '<p>孟子名叫孟軻，是戰國時代的老師和思想家。他和孔子都是影響很多人的老師，後來的人叫他「亞聖」，意思是僅次於孔子的聖人。他和學生的對話，記在《孟子》這本書裡。</p>'],
    ['故事裡的「長」念什麼？', '<p>這裡是長大、長高的意思，念ㄓㄤˇ。如果是說東西很長，才念ㄔㄤˊ。</p>'],
    ['根斷了，小苗為什麼會枯？', '<p>根會從泥土裡吸水。小苗被拔高的時候，細細的根斷掉了，吸不到水，就慢慢乾掉了。</p>'],
    ['為什麼笨笨的農夫常常是宋國人？', '<p>戰國時代的書裡，好幾個傻傻的人都寫成宋國人，像揠苗助長和守株待兔。這是那時候的人愛說的笑話，不是真的宋國人都這樣。</p>'],
    ['給大人：原文出處', '<p>《孟子・公孫丑上》。孟子用這個故事說明培養「浩然之氣」要「勿忘，勿助長」，不能忘記，也不能硬要它快。</p>']
  ]
};
