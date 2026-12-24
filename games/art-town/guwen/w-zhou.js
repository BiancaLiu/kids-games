/* 【guwen/w-zhou.js】古文好好玩・古文：刻舟求劍（古文劇場、寶劍在哪裡） */
const gwRiv = (h, o = {}) => gwPic(`${gwBg.day()}${gwMt(90, 100, 90, 60, '#9fb7a0')}${gwMt(270, 100, 100, 50, '#8fab92')}${gwBg.land(96)}${gwBg.water(o.y || 126, '#6fb6d2')}${h}`, 360, 210, o.lab || '江上');
const gwChu = o => gwMan(Object.assign({ h: 'bun', c: '#c8703a', b: '#3a3140' }, o));
GWP.zhou = {
  k: 'w', t: '刻舟求劍', z: 'ㄎㄜˋ ㄓㄡ ㄑㄧㄡˊ ㄐㄧㄢˋ', who: '呂不韋和他的門客', when: '戰國時代・兩千兩百多年前',
  T: {
    one: '寶劍掉進水裡了！他不趕快撈，卻在船上刻了一個記號……',
    s1: '戰國時代，秦國有一位大官，叫做呂不韋。他請了好多有學問的人來家裡住，這些人叫做門客。',
    s2: '他請門客把知道的道理和故事都寫下來，合成一本很厚的書，叫做《呂氏春秋》。',
    s3: '今天的故事，就在這本書裡。有一個楚國人，坐船要到江的另一邊去。「舟」，就是船。',
    s4: '船走到一半，他身上的寶劍不小心滑出來，撲通一聲，掉進水裡了！',
    qs: '楚國人的什麼東西掉進水裡了？', qsa: '寶劍', qsb: '帽子', qsc: '午餐', ys: '對！撲通一聲，寶劍沉到水底了。', ns: '翻回去看看圖，掉下去的東西長長的、亮亮的，是什麼？',
    wr: '整篇都聽過了！船一直往前走，劍卻留在原來的地方。',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「涉江」的「涉」，是什麼意思？', a1a: '渡過、走到對面去', a1b: '在水裡洗澡', a1y: '對！「涉江」就是渡過大江，到對面去。', a1n: '他是要到對面去，不是來洗澡的喔。',
    a2: '「墜於水」的「墜」，是什麼意思？', a2a: '掉下去', a2b: '飛起來', a2y: '對！「墜」就是從上面掉下去。', a2n: '劍沒有翅膀，不會飛喔。',
    a3: '「契其舟」的「契」，是什麼意思？', a3a: '用刀刻一個記號', a3b: '用力踢一腳', a3y: '對！「契」就是刻。他在船邊刻了一個記號，說：劍是從這裡掉下去的。', a3n: '踢一腳，船會晃，人也會掉下去！他是在做一個記號。',
    a4: '「不亦惑乎」的「惑」，是什麼意思？', a4a: '糊塗', a4b: '聰明', a4y: '對！「惑」就是糊塗、想不清楚。這句話是說：這樣不是很糊塗嗎？', a4n: '他在記號下面找了好久，什麼都沒有。這樣算聰明嗎？',
    w3: '你學會了：涉，是渡過。墜，是掉下去。契，是刻。惑，是糊塗。',
    o4: '換你來找寶劍！仔細看，劍掉下去的時候，岸上有什麼東西？', dr: '撲通！劍掉下去了。看清楚，是在什麼東西的前面？', mk: '楚國人在船邊刻了一個紅色記號。', go: '按一按，讓船往前走。', wh: '船停了！要在哪裡下水找劍？點一點水面。',
    no1: '這裡是船的記號下面，只有水草。船已經走掉了呀！', no2: '這裡沒有劍。想想看，劍掉下去的時候，岸上有什麼？', y1: '找到寶劍了！劍沒有動，岸上的東西也沒有動，看岸上就對了。', y2: '又找到了！你沒有被船騙到。', y3: '三把都找到了！你比楚國人聰明多了。', r2: '再來一次！這次船走得比較遠。', r3: '最後一次！這次船會往回走喔。',
    w4: '船會動，刻在船上的記號，也跟著船跑掉了。要找東西，得用不會動的東西當記號。',
    o5: '「刻舟求劍」現在是一句成語。事情已經改變了，還用原來的老方法，就叫刻舟求劍。',
    q1: '哪一個人像刻舟求劍？', q1a: '去年的鞋子變小了，還說：去年剛好，今年也一定剛好', q1b: '下雨了，趕快打開雨傘', q1c: '把常用的東西放回原來的地方', q1y: '對！腳已經長大了，還用去年的尺寸，就不合了。', q1n: '找找看，誰沒有發現事情已經改變了？',
    q2: '你在公園弄丟了球，要怎麼記住掉在哪裡？', q2a: '記住球掉在大樹旁邊', q2b: '記住球掉在一隻小狗旁邊', q2c: '記住球掉在一朵雲下面', q2y: '對！大樹不會跑掉，最適合當記號。', q2n: '小狗會跑，雲會飄。哪一個東西不會動呢？',
    w5: '寫這個故事的人想說：時間一直在走，事情會改變，做法也要跟著改變。'
  },
  L: [
    { o: '楚人有涉江者，', z: 'ㄔㄨˇ ㄖㄣˊ ㄧㄡˇ ㄕㄜˋ ㄐㄧㄤ ㄓㄜˇ', m: '楚國有一個人，坐船渡過大江。', w: [['楚人', '楚國的人'], ['有', ''], ['涉', '渡過，到對面去'], ['江', '很大的河'], ['者', '的人']] },
    { o: '其劍自舟中墜於水，', z: 'ㄑㄧˊ ㄐㄧㄢˋ ㄗˋ ㄓㄡ ㄓㄨㄥ ㄓㄨㄟˋ ㄩˊ ㄕㄨㄟˇ', m: '他的劍從船上掉進水裡，', w: [['其劍', '他的劍'], ['自', '從'], ['舟中', '船上'], ['墜', '掉下去'], ['於水', '到水裡']] },
    { o: '遽契其舟，曰：「是吾劍之所從墜。」', z: 'ㄐㄩˋ ㄑㄧˋ ㄑㄧˊ ㄓㄡ ㄩㄝ ㄕˋ ㄨˊ ㄐㄧㄢˋ ㄓ ㄙㄨㄛˇ ㄘㄨㄥˊ ㄓㄨㄟˋ', m: '他趕快在船邊刻了一個記號，說：「我的劍就是從這裡掉下去的。」', w: [['遽', '趕快'], ['契', '用刀刻'], ['其舟', '他坐的船'], ['曰', '說'], ['是', '這裡'], ['吾劍', '我的劍'], ['之', ''], ['所從墜', '掉下去的地方']] },
    { o: '舟止，從其所契者入水求之。', z: 'ㄓㄡ ㄓˇ ㄘㄨㄥˊ ㄑㄧˊ ㄙㄨㄛˇ ㄑㄧˋ ㄓㄜˇ ㄖㄨˋ ㄕㄨㄟˇ ㄑㄧㄡˊ ㄓ', m: '船停了，他就從刻記號的地方，跳進水裡找劍。', w: [['舟止', '船停下來'], ['從', '從'], ['其所契者', '他刻記號的地方'], ['入水', '跳進水裡'], ['求', '尋找'], ['之', '它，這裡說的是劍']] },
    { o: '舟已行矣，而劍不行，', z: 'ㄓㄡ ㄧˇ ㄒㄧㄥˊ ㄧˇ ㄦˊ ㄐㄧㄢˋ ㄅㄨˋ ㄒㄧㄥˊ', m: '船已經往前走了，可是劍沒有跟著走，', w: [['舟', '船'], ['已行', '已經往前走'], ['矣', '了'], ['而', '可是'], ['劍', '寶劍'], ['不行', '沒有往前走']] },
    { o: '求劍若此，不亦惑乎？', z: 'ㄑㄧㄡˊ ㄐㄧㄢˋ ㄖㄨㄛˋ ㄘˇ ㄅㄨˊ ㄧˋ ㄏㄨㄛˋ ㄏㄨ', m: '像這樣找劍，不是很糊塗嗎？', w: [['求劍', '找劍'], ['若此', '像這樣'], ['不亦', '不是很'], ['惑', '糊塗、想不清楚'], ['乎', '嗎']] }
  ],
  art: () => gwRiv(`${gwChu({ x: 190, y: 156, k: .98, a: 'point' })}${gwBoat({ x: 190, y: 166, k: 1.6 })}<path d="M252 146l8 16M262 144l-10 18" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/>${gwSword(64, 158, 196, .6)}`, { lab: '在船上刻記號的人' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 76, y: 196, k: 1.3, h: 'cap', c: '#b8402f', b: '#3a3140', a: 'point' })}${[[186, '#5b86c4', 'bun'], [242, '#6aa88a', 'cap'], [298, '#7d6bb0', 'bun']].map(([a, c, h]) => gwMan({ x: a, y: 198, k: .95, h, c, b: '#6b5a4a', a: 'hold' })).join('')}${gwLab(76, 34, '呂不韋')}${gwLab(242, 72, '門客')}`, 360, 210, '呂不韋和門客'), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/><g transform="translate(214 150)" ${gwST()}><path d="M-96-104H96V26H-96Z" fill="#e9cf8f"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-76 + i * 19}-104V26" stroke-width="2"/>`).join('')}<path d="M-96-72H96M-96-4H96" stroke="#c8402f" stroke-width="5"/></g>${gwLab(214, 124, '呂氏春秋', 32)}${gwMan({ x: 58, y: 196, k: 1.15, h: 'bun', c: '#5b86c4', b: '#6b5a4a', a: 'point' })}`, 360, 210, '呂氏春秋'), 's2'],
      [() => gwRiv(`${gwTree(40, 116, .8)}${gwHouse(316, 116, .6)}${gwChu({ x: 170, y: 160, k: 1.02, a: 'down' })}<g transform="translate(192 148) rotate(20)">${gwSword(0, 0, 0, .5)}</g>${gwBoat({ x: 178, y: 170, k: 1.5 })}`), 's3'],
      [() => gwRiv(`${gwChu({ x: 150, y: 156, k: 1.02, a: 'wow', f: 'wow' })}${gwBoat({ x: 150, y: 166, k: 1.5 })}${gwSword(286, 150, 160, .8)}<path d="M250 170q36-26 72 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${gwLab(286, 68, '撲通！', 28, '#c8402f')}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 0, s: [() => gwRiv(`<g>${gwChu({ x: 90, y: 158, k: .9 })}${gwBoat({ x: 90, y: 168, k: 1.3 })}</g>${gwHouse(318, 114, .56)}`), () => gwRiv(`${gwHouse(318, 114, .56)}<g class="gwsail">${gwChu({ x: 90, y: 158, k: .9, f: 'laugh' })}${gwBoat({ x: 90, y: 168, k: 1.3 })}</g>`), () => gwRiv(`${gwBoat({ x: 90, y: 168, k: 1.3 })}${gwChu({ x: 236, y: 210, k: .95, a: 'up', f: 'laugh' })}<path d="M180 168H300V210H180Z" fill="#6fb6d2"/>${[[204, 160], [226, 168], [262, 162], [282, 170]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="10" fill="#fff" ${gwST(2)}/>`).join('')}`)] },
      { k: 'a2', l: 1, s: [() => gwRiv(`${gwChu({ x: 170, y: 158, k: 1, a: 'point' })}${gwBoat({ x: 170, y: 168, k: 1.5 })}${gwSword(268, 104, 150, .6)}`), () => gwRiv(`${gwChu({ x: 170, y: 158, k: 1, a: 'point', f: 'wow' })}${gwBoat({ x: 170, y: 168, k: 1.5 })}<g class="gwfall">${gwSword(272, 88, 170, .7)}</g>`), () => gwRiv(`${gwChu({ x: 170, y: 158, k: 1, a: 'up', f: 'wow' })}${gwBoat({ x: 170, y: 168, k: 1.5 })}<g class="gwrise">${gwSword(272, 128, 0, .6)}<path d="M264 104q-22-16-30 2q12 10 30 4M280 104q22-16 30 2q-12 10-30 4" fill="#fff" ${gwST(2.4)}/></g>`)] },
      { k: 'a3', l: 2, s: [() => gwRiv(`${gwChu({ x: 190, y: 156, k: 1, a: 'point' })}${gwBoat({ x: 190, y: 166, k: 1.6 })}`), () => gwRiv(`${gwChu({ x: 190, y: 156, k: 1, a: 'point', f: 'smile' })}${gwBoat({ x: 190, y: 166, k: 1.6 })}<path d="M242 146l14 24M258 146l-16 24" stroke="#ff3b2f" stroke-width="7" stroke-linecap="round" class="gwfade"/>${gwLab(286, 96, '刻！刻！', 22, '#c8402f')}`), () => gwRiv(`<g class="gwlaf">${gwChu({ x: 190, y: 156, k: 1, a: 'wow', f: 'sad' })}${gwBoat({ x: 190, y: 166, k: 1.6, r: 10 })}</g>${gwLab(286, 96, '砰！', 28, '#c8402f')}`)] },
      { k: 'a4', l: 5, s: [() => gwRiv(`${gwChu({ x: 150, y: 210, k: .95, a: 'wow', f: 'sad' })}<path d="M90 168H210V214H90Z" fill="#6fb6d2"/>${gwBoat({ x: 150, y: 160, k: 1.3 })}`), () => gwRiv(`${gwBoat({ x: 236, y: 160, k: 1.4 })}${gwChu({ x: 130, y: 216, k: 1.05, a: 'wow', f: 'sad' })}<path d="M70 176H190V214H70Z" fill="#6fb6d2"/>${gwLab(130, 78, '？？？', 34, '#c8402f')}`), () => gwRiv(`${gwBoat({ x: 236, y: 160, k: 1.4 })}${gwChu({ x: 130, y: 216, k: 1.05, a: 'up', f: 'laugh' })}<path d="M70 176H190V214H70Z" fill="#6fb6d2"/><text x="160" y="122" font-size="28">🐟</text>${gwLab(104, 76, '沒有劍…', 24)}`)] }
    ], 'w3') },
    { i: '🗡️', n: '寶劍在哪', o: 'o4', run: async x => {
      /* 岸上四樣東西，每樣前面是一格水面 */
      const X = [48, 136, 224, 312], NM = ['大樹', '房子', '橋', '石頭'], RD = [[0, 2, null], [0, 3, 'r2'], [3, 1, 'r3']], say = ['y1', 'y2', 'y3'], tk = (a, b) => `<path d="M${a - 26} ${b}L${a - 14} ${b - 26}L${a + 4} ${b - 34}L${a + 22} ${b - 22}L${a + 28} ${b}Z" fill="#a8aeb8" ${gwST()}/><path d="M${a - 6} ${b - 28}l6 12" ${gwST(2)}/>`;
      const pic = o => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="江邊有大樹、房子、橋、石頭"><rect width="360" height="240" fill="#bfe6ff"/>${gwCloud(180, 26, .8)}${gwBg.land(84)}${gwTree(X[0], 96, .82)}${gwHouse(X[1], 96, .6)}<g ${gwST()}><path d="M${X[2] - 36} 96Q${X[2]} 44 ${X[2] + 36} 96H${X[2] + 22}Q${X[2]} 70 ${X[2] - 22} 96Z" fill="#d9785f"/></g>${tk(X[3], 96)}${gwBg.water(104, '#6fb6d2')}<path d="M0 196H360V240H0Z" fill="#4f93b3"/>${o.zone ? X.map((a, i) => `<g data-f="z${i}" class="gwtap"><rect x="${a - 40}" y="164" width="80" height="60" rx="14" fill="#fff" fill-opacity="${o.bad && o.bad.has(i) ? .1 : .3}" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/>${o.bad && o.bad.has(i) ? `<text x="${a}" y="204" font-size="26" text-anchor="middle">🌿</text>` : ''}</g>`).join('') : ''}${o.sw != null ? gwSword(X[o.sw], o.swy || 206, 165, .5) : ''}<g class="gwpan" style="transform:translateX(${o.b}px)">${gwChu({ y: 138, k: .6, a: 'point', f: o.f || 'smile' })}${gwBoat({ y: 148, k: .92 })}${o.mk ? '<path d="M-6 134l10 16M6 134l-12 16" stroke="#ff3b2f" stroke-width="5" stroke-linecap="round"/>' : ''}</g></svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwact" style="--n:1" id="gwDo"></div>'; const P = o => { $('gwPc').innerHTML = pic(o); };
      for (let r = 0; r < 3; r++) {
        const [a, e, t] = RD[r]; let b = a; $('gwDo').innerHTML = ''; P({ b: X[a] }); if (t) { x.mo(t); await x.wait(gvAuto() ? 2600 : 900); } else await x.wait(gvAuto() ? 5600 : 900);
        $('gwPc').querySelector('.gwpan'); P({ b: X[a], sw: a, swy: 190, f: 'wow' }); gwSfx('splash'); x.mo('dr'); await x.nextBtn('我記住了 ▶'); P({ b: X[a], mk: 1 }); x.mo('mk'); $('gwDo').innerHTML = `<button data-f="g"><i>⛵</i>${e > a ? '往前走 ➡' : '⬅ 往回走'}</button>`;
        await gwOn(x, $('gwDo'), () => { b += e > a ? 1 : -1; $('gwPc').querySelector('.gwpan').style.transform = `translateX(${X[b]}px)`; gwSfx('splash'); return b === e; }, () => $('gwDo').firstChild); $('gwDo').innerHTML = ''; await x.wait(800); const bad = new Set(), Z = () => P({ b: X[e], mk: 1, zone: 1, bad }); Z(); x.mo('wh');
        await gwOn(x, $('gwPc'), f => { const i = +f[1]; if (i === a) return true; if (bad.has(i)) return; bad.add(i); Z(); x.no(i === e ? 'no1' : 'no2'); }, w => $('gwPc').querySelector(`[data-f=z${w && !bad.has(e) ? e : a}]`));
        P({ b: X[e], mk: 1, sw: a, f: 'laugh' }); x.ok(say[r]); if (r < 2) await x.nextBtn('再來一次 ▶');
      }
      await x.wait(gvAuto() ? 2600 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('刻舟求劍', 'ㄎㄜˋ ㄓㄡ ㄑㄧㄡˊ ㄐㄧㄢˋ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['《呂氏春秋》是誰寫的？', '<p>是戰國末年秦國的呂不韋，請他的門客一起寫的，所以有好多作者。門客，就是住在大官家裡、幫忙出主意的人。</p>'],
    ['「契」為什麼念ㄑㄧˋ？', '<p>「契」在這裡是刻的意思，念ㄑㄧˋ。現在的「契約」也念ㄑㄧˋ，因為古時候會把約定刻在木頭或骨頭上。有的版本直接寫成「刻」。</p>'],
    ['要怎麼才找得到劍？', '<p>可以記住岸上不會動的東西，例如大樹、房子，再回到那裡找。如果水流很急，劍也可能被沖走，那就更難找了。</p>'],
    ['給大人：原文出處', '<p>《呂氏春秋・察今》。這一篇在說，時代變了，法令也要跟著改變。</p>']
  ]
};
