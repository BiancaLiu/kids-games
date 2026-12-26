/* 【guwen/p-hui.js】古文好好玩・古詩：回鄉偶書（什麼變了什麼沒變、找線索） */
const gwVil = (h, o = {}) => gwPic(`${gwBg.day(o.sky || '#cdeefb')}${gwMt(210, 126, 140, 60, '#a5bfa0')}${gwBg.land(126, '#b5dc86')}${gwHouse(50, 144, .8, { c: '#8a6b5a' })}${gwHouse(318, 142, .74)}<path d="M-4 184Q140 166 364 186V244H-4Z" fill="#e3cf9a" ${gwST()}/>${h}`, 360, 210, o.lab || '家鄉的村子');
const gwHeO = o => gwMan(Object.assign({ h: 'bun', g: '#e6e1d8', b: '#fff', c: '#7a6b9a' }, o));
const gwCane = (x, y, k = 1) => `<path d="M${x} ${y}V${y - 66 * k}q0-${10 * k}-${10 * k}-${8 * k}" fill="none" stroke="${GI}" stroke-width="${8 * k}" stroke-linecap="round"/><path d="M${x} ${y}V${y - 66 * k}q0-${10 * k}-${10 * k}-${8 * k}" fill="none" stroke="#c08a50" stroke-width="${4 * k}" stroke-linecap="round"/>`;
GWP.hui = {
  k: 'p', t: '回鄉偶書', z: 'ㄏㄨㄟˊ ㄒㄧㄤ ㄡˇ ㄕㄨ', who: '賀知章', when: '唐朝・一千兩百多年前',
  T: {
    one: '回到自己的家，小朋友卻笑著問：客人，你從哪裡來呀？',
    s1: '還記得寫〈詠柳〉的賀知章嗎？他年輕的時候離開家鄉，到很遠的長安去當官。',
    s2: '一年一年過去，他一直在外面。等到八十幾歲，頭髮都白了，他才跟皇帝說：我想回家。',
    s3: '他走進村子，看到熟悉的小河和老樹，心裡好激動。他一開口，說的還是小時候的家鄉話。',
    s4: '一群小朋友跑過來，沒有人認識他。他們笑嘻嘻的問：老爺爺，您是從哪裡來的客人呀？',
    qs: '小朋友為什麼叫他「客人」？', qsa: '他離開太久，小朋友沒見過他', qsb: '他走錯村子了', qsc: '他帶了很多禮物', ys: '對！這些小朋友，都是他離開以後才出生的。', ns: '翻回去聽聽看，他離開家鄉多久了？',
    wr: '賀知章被當成客人，是想笑，還是有一點想哭呢？',
    o3: '按一按，讓時間往前走，看看賀知章的樣子怎麼變。', y20: '二十幾歲，他長成了大人，離開家鄉。', y50: '五十幾歲，他當了官，留了鬍子。', y86: '八十幾歲，頭髮和鬍子都白了。', og: '好多年過去了！哪些東西變了，哪些東西沒有變？', i1: '頭髮的顏色', i2: '身高', i3: '說話的家鄉口音', i4: '臉上的皺紋', i5: '想念家鄉的心', chg: '變了', same: '沒有變', n3: '讀讀看第二句：鄉音無改鬢毛衰。什麼沒有改？', w3: '樣子變了好多，可是家鄉話沒有變，想家的心也沒有變。',
    o4: '小朋友不相信他是這裡的人。幫賀知章找出三個線索，證明這裡是他的家鄉！', c1: '他說話的口音，跟村子裡的人一模一樣！', c2: '老樹上刻著他小時候的名字！', c3: '他知道村子裡的老井在哪裡！', x1: '白頭髮的人，每個地方都有，不能當線索。', x2: '拐杖是走路用的，看不出他是哪裡人。', x3: '小鳥到處飛，不能證明他是這裡的人喔。', w4: '小朋友終於明白了：原來老爺爺也是這裡的小孩！',
    o5: '「鄉音」就是家鄉話的口音。阿公阿嬤說的話，可能也有鄉音喔。',
    p1: '哪一個是「少小離家老大回」？', p1a: '小時候搬走，變成老爺爺才回來', p1b: '早上去上學，下午就回家', p1c: '一直住在同一個地方', p1y: '對！「少小」是年紀小，「老大」是年紀大了。', p1n: '「老大」在這裡不是哥哥，是年紀很大了喔。',
    p2: '如果有一位老爺爺回到你們那裡，說他小時候住過，可以怎麼做？', p2a: '笑著打招呼，聽他說以前的故事', p2b: '叫他趕快走開', p2c: '假裝沒看到', p2y: '對！他會很高興，你也會聽到好玩的事。', p2n: '想想看，賀知章希望小朋友怎麼對他？',
    w5: '回家問問阿公阿嬤：你們小時候住在哪裡？玩什麼呢？'
  },
  L: [
    { o: '少小離家老大回，', z: 'ㄕㄠˋ ㄒㄧㄠˇ ㄌㄧˊ ㄐㄧㄚ ㄌㄠˇ ㄉㄚˋ ㄏㄨㄟˊ', m: '我年紀小的時候離開家，老了才回來。', w: [['少小', '年紀小的時候'], ['離家', '離開家鄉'], ['老大', '年紀很大了'], ['回', '回來']] },
    { o: '鄉音無改鬢毛衰。', z: 'ㄒㄧㄤ ㄧㄣ ㄨˊ ㄍㄞˇ ㄅㄧㄣˋ ㄇㄠˊ ㄘㄨㄟ', m: '家鄉的口音沒有變，耳朵旁邊的頭髮卻變白、變少了。', w: [['鄉音', '家鄉話的口音'], ['無改', '沒有改變'], ['鬢毛', '耳朵旁邊的頭髮'], ['衰', '變少、變稀疏']] },
    { o: '兒童相見不相識，', z: 'ㄦˊ ㄊㄨㄥˊ ㄒㄧㄤ ㄐㄧㄢˋ ㄅㄨˋ ㄒㄧㄤ ㄕˋ', m: '小朋友看到我，都不認識我，', w: [['兒童', '小朋友'], ['相見', '見到我'], ['不', ''], ['相識', '認識我']] },
    { o: '笑問客從何處來？', z: 'ㄒㄧㄠˋ ㄨㄣˋ ㄎㄜˋ ㄘㄨㄥˊ ㄏㄜˊ ㄔㄨˋ ㄌㄞˊ', m: '笑著問我：客人，您從哪裡來呀？', w: [['笑問', '笑著問'], ['客', '客人'], ['從', ''], ['何處', '哪裡'], ['來', '']] }
  ],
  art: () => gwVil(`${gwHeO({ x: 116, y: 200, k: 1.15, f: 'sad' })}${gwCane(152, 202, 1)}${gwMan({ x: 226, y: 204, k: .82, h: 'girl', c: '#e08aa0', a: 'up', f: 'laugh' })}${gwMan({ x: 288, y: 202, k: .82, h: 'boy', s: 1, c: '#5b86c4', f: 'laugh', a: 'point', flip: 1 })}`, { lab: '賀知章回到家鄉，遇到小朋友' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwVil(`${gwMan({ x: 210, y: 202, k: 1.1, h: 'bun', c: '#c98a3a', a: 'up', f: 'smile' })}<path d="M236 118l26-18" stroke="#c08a50" stroke-width="5"/>${gwMom({ x: 84, y: 200, k: .95, a: 'up', f: 'sad' })}${gwLab(222, 56, '再見！', 24, '#c8402f')}`), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#f3dcb4"/><path d="M0 170H360V214H0Z" fill="#c9a874" ${gwST()}/>${gwKing({ x: 270, y: 194, k: 1.25 })}${gwHeO({ x: 116, y: 198, k: 1.2, a: 'hold' })}${gwSay2(128, 56, 128, '我想回家了', { t: -6, s: 19 })}`, 360, 210, '跟皇帝說想回家'), 's2'],
      [() => gwVil(`${gwTree(196, 152, 1.1)}${gwHeO({ x: 116, y: 202, k: 1.15, a: 'up', f: 'laugh' })}${gwCane(76, 202)}`), 's3'],
      [() => gwVil(`${gwHeO({ x: 90, y: 202, k: 1.1, f: 'wow' })}${gwCane(54, 202)}${gwMan({ x: 180, y: 204, k: .8, h: 'girl', c: '#e08aa0', a: 'up', f: 'laugh' })}${gwMan({ x: 240, y: 202, k: .8, h: 'boy', s: 1, c: '#5b86c4', f: 'laugh' })}${gwMan({ x: 300, y: 204, k: .78, h: 'bun', s: 1, c: '#6aa88a', f: 'laugh', a: 'up' })}${gwSay2(228, 74, 178, '客人從哪裡來呀？', { s: 19 })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '⏳', n: '變了沒有', o: 'o3', run: async x => {
      const A = [['六歲', { h: 'boy', s: 1, c: '#5b86c4', k: .85 }], ['二十幾歲', { h: 'bun', c: '#c98a3a', k: 1.15 }, 'y20'], ['五十幾歲', { h: 'cap', c: '#b8402f', b: '#3a3140', k: 1.2 }, 'y50'], ['八十幾歲', { h: 'bun', g: '#e6e1d8', b: '#fff', c: '#7a6b9a', k: 1.1 }, 'y86']]; let n = 0;
      const D = () => { $('gwPc').innerHTML = gwVil(`<g class="gwfade">${gwMan(Object.assign({ x: 180, y: 202, f: n === 3 ? 'sad' : 'laugh' }, A[n][1]))}${n === 3 ? gwCane(222, 202) : ''}</g>${gwLab(180, 40, A[n][0], 26, '#c8402f')}`); }; x.el.innerHTML = '<div id="gwPc"></div><div class="gwact" style="--n:1" id="gwDo"><button data-f="t"><i>⏳</i>時間往前走</button></div>'; D(); await x.rest(100);
      await gwOn(x, $('gwDo'), () => { n++; D(); beep([[300 + n * 80, .12]]); x.mo(A[n][2]); return n >= 3; }, () => $('gwDo').firstChild); await x.rest(300);
      const V = { i1: 1, i2: 1, i3: 0, i4: 1, i5: 0 }; x.mo('og'); $('gwDo').outerHTML = `<div id="gwQ"></div><div class="gwact" style="--n:2" id="gwDo"><button data-f="1"><i>🔄</i>${x.T.chg}</button><button data-f="0"><i>💎</i>${x.T.same}</button></div>`; await x.rest(200);
      for (const k of gwShuf(Object.keys(V))) { $('gwQ').innerHTML = `<div class="gwcap gwup" style="text-align:center">${x.p(k)}</div>`; x.say(k); await gwOn(x, $('gwDo'), f => { if (+f !== V[k]) return void x.no('n3'); return true; }, w => $('gwDo').querySelector(`[data-f="${w ? 1 - V[k] : V[k]}"]`)); S.ok(); await x.wait(450); }
      $('gwQ').innerHTML = ''; $('gwDo').innerHTML = ''; x.win('w3');
    } },
    { i: '🔍', n: '找線索', o: 'o4', run: async x => {
      const got = new Set(); const mk = (k, a, b) => (got.has(k) ? `<g transform="translate(${a} ${b})"><circle r="14" fill="#2f7f3a" stroke="#fff" stroke-width="3"/><path d="M-6 0l4 5l8-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>` : '');
      const pic = () => `<svg viewBox="0 0 360 250" class="gwpic" role="img" aria-label="賀知章站在村子裡，旁邊有老樹、水井、小鳥"><rect width="360" height="250" fill="#cdeefb"/>${gwBg.land(110, '#b5dc86')}${gwHouse(180, 116, .6)}<path d="M-4 206H364V254H-4Z" fill="#e3cf9a" ${gwST()}/>
        <g data-f="c2" class="gwtap">${gwTree(56, 170, 1.36)}<rect x="40" y="136" width="36" height="24" rx="4" fill="#ffe9c0" ${gwST(2)}/><path d="M46 144h22M50 152h14" ${gwST(2)}/><circle cx="58" cy="140" r="34" fill="transparent"/></g>
        <g data-f="c3" class="gwtap" ${gwST()}><path d="M270 170H338V140H270Z" fill="#a8aeb8"/><ellipse cx="304" cy="140" rx="34" ry="9" fill="#4a6a8a"/><path d="M274 138V92M334 138V92M266 92H342L304 72Z" fill="#8a5b3a"/><path d="M304 92v36" stroke-width="2"/><rect x="264" y="70" width="80" height="102" fill="transparent" stroke="none"/></g>
        <g data-f="x3" class="gwtap">${gwBird({ x: 236, y: 42, fly: 1, k: .9 })}<circle cx="236" cy="42" r="28" fill="transparent"/></g>
        ${gwHeO({ x: 166, y: 240, k: 1.14, f: 'smile' })}<g data-f="x1" class="gwtap"><circle cx="166" cy="128" r="22" fill="transparent"/></g><g data-f="x2" class="gwtap">${gwCane(212, 240, 1.1)}<rect x="194" y="160" width="36" height="82" fill="transparent"/></g>
        <g data-f="c1" class="gwtap">${gwSay2(98, 84, 116, '阮兜佇遮！', { s: 18, t: 28, d: 20 })}<rect x="40" y="40" width="116" height="62" fill="transparent"/></g>${mk('c1', 156, 48)}${mk('c2', 86, 138)}${mk('c3', 340, 132)}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div>'; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = [1, 2, 3].map(i => `<span class="${got.size >= i ? 'ok' : ''}">線索 ${i}</span>`).join(''); }; D(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { if (f[0] === 'x') return void x.no(f); if (got.has(f)) return; got.add(f); D(); x.ok(f); return got.size >= 3; }, w => $('gwPc').querySelector(`[data-f=${w ? 'x3' : ['c1', 'c2', 'c3'].find(k => !got.has(k))}]`));
      await x.rest(300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('鄉音無改', 'ㄒㄧㄤ ㄧㄣ ㄨˊ ㄍㄞˇ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['「偶書」是什麼意思？', '<p>「偶」是剛好、偶然，「書」是寫下來。回鄉偶書，就是回到家鄉，心裡有感覺，隨手寫下來的詩。</p>'],
    ['「衰」要念什麼？', '<p>這裡是頭髮變少，傳統念ㄘㄨㄟ，跟「回」「來」比較押韻。現在的字典也有「變弱」的ㄕㄨㄞ，兩種都有人念。</p>'],
    ['為什麼有的書寫「離鄉」？', '<p>《全唐詩》寫「少小離鄉老大回」、「鄉音難改」，課本常寫「離家」、「無改」，意思都一樣。</p>'],
    ['圖裡老爺爺說的是什麼話？', '<p>「阮兜佇遮」是臺灣台語，意思是「我家在這裡」。賀知章的家鄉在現在的浙江，他說的是那裡的家鄉話；我們用台語，讓你感覺一下什麼是鄉音。</p>']
  ]
};
