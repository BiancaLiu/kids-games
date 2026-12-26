/* 【guwen/w-long.js】古文好好玩・古文：葉公好龍（古文劇場、找出家裡的龍、真的喜歡嗎） */
const gwSheG = o => gwMan(Object.assign({ h: 'cap', c: '#b8402f', d: '#e0a63a', b: '#3a3140' }, o));
const gwLongH = (h, o = {}) => gwPic(`<rect width="360" height="210" fill="#f3dcb4"/><path d="M-4 170H364V214H-4Z" fill="#c9a874" ${gwST()}/>${[22, 338].map(a => `<path d="M${a} -4V174" stroke="${GI}" stroke-width="30"/><path d="M${a} -4V174" stroke="#8a3324" stroke-width="24"/>`).join('')}${gwDrgS(22, 60, .36, '#f2b705')}${gwDrgS(338, 60, .36, '#f2b705', 1)}<rect x="128" y="30" width="104" height="70" fill="${o.n ? '#2b3a67' : '#bfe6ff'}" ${gwST(5)}/>${o.w || `<path d="M180 30V100M128 65H232" ${gwST(3)}/>`}${h}`, 360, 210, o.lab || '葉公的家');
GWP.long = {
  k: 'w', t: '葉公好龍', z: 'ㄕㄜˋ ㄍㄨㄥ ㄏㄠˋ ㄌㄨㄥˊ', who: '劉向', when: '漢朝・兩千年前',
  T: {
    one: '他說最喜歡龍了！等真的龍來找他，他卻嚇得逃跑。',
    s1: '春秋時代，楚國有一位葉公。「葉」在這裡念ㄕㄜˋ，是一個地方的名字。',
    s2: '他逢人就說：我最喜歡龍了！他家的鉤子上刻著龍，酒杯上刻著龍，連屋子的柱子和牆壁上，也都是龍。',
    s3: '天上真的龍聽到了，好高興：有人這麼喜歡我，我要去找他玩！',
    s4: '龍從天上飛下來，頭伸進窗戶裡，長長的尾巴拖到大廳。葉公抬頭一看，猜猜看，他怎麼了？',
    qs: '真的龍來了，你猜葉公怎麼了？', qsa: '嚇得轉身就跑', qsb: '請龍進來喝茶', qsc: '抱住龍不放', ys: '對！他嚇得臉色都變了。', ns: '翻回去看看，龍有多大、多嚇人？',
    wr: '葉公喜歡的，是畫裡面的龍，不是真的龍。',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「鉤以寫龍」的「寫」，是什麼意思？', a1a: '畫出來、刻出來', a1b: '寫作業', a1y: '對！在鉤子上刻出龍的樣子。', a1n: '鉤子上面有龍的圖案，是怎麼來的？',
    a2: '「窺頭於牖」的「牖」，是什麼？', a2a: '窗戶', a2b: '水桶', a2y: '對！龍把頭伸到窗戶那裡偷看。', a2n: '龍這麼大，要從房子的哪裡往裡面看？',
    a3: '「棄而還走」是什麼意思？', a3a: '轉身就跑', a3b: '還在慢慢走', a3y: '對！「還」念ㄒㄩㄢˊ，是轉身。「走」在古文是跑。', a3n: '還記得嗎？古文的「走」是跑。他嚇壞了，會慢慢走嗎？',
    a4: '「夫似龍而非龍者」的「似」，是什麼意思？', a4a: '很像', a4b: '真正的', a4y: '對！他喜歡的是很像龍、可是不是龍的東西。', a4n: '刻在柱子上的龍，是真的龍嗎？',
    w3: '你學會了：寫，是畫出來。牖，是窗戶。還走，是轉身就跑。似，是像。',
    o4: '葉公家到底有多少龍？把六條龍都找出來！', ng: '這裡沒有龍，只是普通的東西。', y4: '六條都找到了！咦，外面怎麼變暗了？', dr: '哇！真的龍來了！葉公，你怎麼躲到桌子下面去了？', o6: '有的人只是嘴巴說喜歡。聽聽看，他們是真的喜歡嗎？', rl: '真的喜歡', fk: '嘴巴說說', b1: '她說喜歡小狗，每天帶狗狗去散步', b2: '他說喜歡看書，可是書都沒有打開過', b3: '她說喜歡彈琴，每天都練習', b4: '他說喜歡小花，可是忘了澆水，花都乾掉了', nb: '看看他做了什麼，不要只聽他說什麼。', w4: '真的喜歡，會想多了解它，也會好好照顧它。',
    o5: '「葉公好龍」是一句成語。嘴巴說喜歡，其實不是真的喜歡，就叫葉公好龍。',
    q1: '哪一個人像葉公好龍？', q1a: '說最喜歡下雪，真的下雪卻躲在家裡不出去', q1b: '說喜歡游泳，每個星期都去游', q1c: '說不喜歡吃苦瓜，就沒有吃', q1y: '對！說喜歡，真的來了卻不要。', q1n: '找找看，誰說的跟做的不一樣？',
    q2: '如果你喜歡一樣東西，可以怎麼做？', q2a: '多認識它，看看它真正的樣子', q2b: '只跟別人說我很喜歡', q2c: '看到別人喜歡，我也說喜歡', q2y: '對！越認識，就越知道是不是真的喜歡。', q2n: '葉公從來沒有見過真的龍，所以才會嚇一跳。',
    w5: '你真的喜歡什麼？說說看，你為它做過什麼事？'
  },
  L: [
    { o: '葉公子高好龍，', z: 'ㄕㄜˋ ㄍㄨㄥ ㄗˇ ㄍㄠ ㄏㄠˋ ㄌㄨㄥˊ', m: '葉公，名字叫子高，很喜歡龍。', w: [['葉公', '葉這個地方的長官'], ['子高', '葉公的名字'], ['好', '喜歡'], ['龍', '']] },
    { o: '鉤以寫龍，鑿以寫龍，屋室雕文以寫龍。', z: 'ㄍㄡ ㄧˇ ㄒㄧㄝˇ ㄌㄨㄥˊ ㄗㄠˊ ㄧˇ ㄒㄧㄝˇ ㄌㄨㄥˊ ㄨ ㄕˋ ㄉㄧㄠ ㄨㄣˊ ㄧˇ ㄒㄧㄝˇ ㄌㄨㄥˊ', m: '衣服的鉤子上刻著龍，酒杯上刻著龍，屋子裡的花紋也都刻著龍。', w: [['鉤', '衣服腰帶上的鉤子'], ['以', '用來'], ['寫龍', '畫龍、刻龍'], ['鑿', '酒杯。跟「爵」一樣'], ['以', '用來'], ['寫龍', '畫龍、刻龍'], ['屋室', '屋子裡'], ['雕文', '雕刻的花紋'], ['以', '用來'], ['寫龍', '畫龍、刻龍']] },
    { o: '於是天龍聞而下之，窺頭於牖，施尾於堂。', z: 'ㄩˊ ㄕˋ ㄊㄧㄢ ㄌㄨㄥˊ ㄨㄣˊ ㄦˊ ㄒㄧㄚˋ ㄓ ㄎㄨㄟ ㄊㄡˊ ㄩˊ ㄧㄡˇ ㄧˋ ㄨㄟˇ ㄩˊ ㄊㄤˊ', m: '天上的龍聽到了，就飛下來，頭伸進窗戶偷看，尾巴拖到大廳裡。', w: [['於是', '所以、就'], ['天龍', '天上的龍'], ['聞', '聽到'], ['而', ''], ['下之', '飛下來他家'], ['窺頭', '伸頭偷看'], ['於', '在'], ['牖', '窗戶'], ['施尾', '拖著尾巴'], ['於', '在'], ['堂', '大廳']] },
    { o: '葉公見之，棄而還走，失其魂魄，五色無主。', z: 'ㄕㄜˋ ㄍㄨㄥ ㄐㄧㄢˋ ㄓ ㄑㄧˋ ㄦˊ ㄒㄩㄢˊ ㄗㄡˇ ㄕ ㄑㄧˊ ㄏㄨㄣˊ ㄆㄛˋ ㄨˇ ㄙㄜˋ ㄨˊ ㄓㄨˇ', m: '葉公一看到，丟下東西轉身就跑，嚇得魂都飛了，臉色也變了。', w: [['葉公', ''], ['見', '看到'], ['之', '牠，這裡說的是龍'], ['棄', '丟下'], ['而', ''], ['還走', '轉身就跑'], ['失', '丟掉了'], ['其', '他的'], ['魂魄', '靈魂。嚇到魂都飛了'], ['五色無主', '臉色變來變去，非常害怕']] },
    { o: '是葉公非好龍也，好夫似龍而非龍者也。', z: 'ㄕˋ ㄕㄜˋ ㄍㄨㄥ ㄈㄟ ㄏㄠˋ ㄌㄨㄥˊ ㄧㄝˇ ㄏㄠˋ ㄈㄨˊ ㄙˋ ㄌㄨㄥˊ ㄦˊ ㄈㄟ ㄌㄨㄥˊ ㄓㄜˇ ㄧㄝˇ', m: '原來葉公不是真的喜歡龍，他喜歡的是像龍、可是不是龍的東西。', w: [['是', '這樣看來'], ['葉公', ''], ['非', '不是'], ['好龍', '喜歡龍'], ['也', ''], ['好', '喜歡'], ['夫', '那些'], ['似龍', '像龍'], ['而', '可是'], ['非龍', '不是龍'], ['者', '的東西'], ['也', '放在句子最後']] }
  ],
  art: () => gwLongH(`${gwDrgH({ x: 180, y: 74, k: .92 })}${gwSheG({ x: 84, y: 200, k: 1.05, a: 'wow', f: 'wow' })}${gwZhi(270, 196, .9)}`, { w: ' ', lab: '龍把頭伸進窗戶，葉公嚇一跳' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwBg.land(140)}${gwHouse(272, 160, 1.3, { c: '#8a3324' })}${gwSheG({ x: 120, y: 202, k: 1.3, a: 'point', f: 'laugh' })}${gwLab(120, 38, '葉公', 24)}`), 's1'],
      [() => gwLongH(`${gwSheG({ x: 180, y: 200, k: 1, a: 'up', f: 'laugh' })}${gwZhi(280, 196, 1.1)}${gwDrgS(280, 180, .42, '#fff3d6')}${gwDrgS(76, 40, .8)}${gwDrgS(284, 40, .8, '#2f7f73', 1)}<path d="M60 190q0-26 26-26q18 0 18 14" fill="none" ${gwST(9)}/>${gwDrgS(76, 176, .4, '#f2b705')}`), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#8fc4ea"/>${gwCloud(60, 180, 1.8)}${gwCloud(180, 190, 2)}${gwCloud(300, 180, 1.8)}<path d="M340 40Q280 10 240 60T150 100" fill="none" stroke="${GI}" stroke-width="42" stroke-linecap="round"/><path d="M340 40Q280 10 240 60T150 100" fill="none" stroke="#4fae7a" stroke-width="35" stroke-linecap="round"/><path d="M336 22l-6-14M300 12l-2-14M262 24l-10-12M232 50l-16-6M206 76l-10-12" ${gwST(5)} stroke="#e07a3a"/><g transform="translate(120 104) scale(-1.4 1.4)">${gwDrgH({})}</g>${gwSay2(212, 160, 150, '有人喜歡我！', { s: 20, d: -40, t: -40, h: 40 })}`, 360, 210, '天上的龍很高興'), 's3'],
      [() => gwLongH(`${gwDrgH({ x: 180, y: 76, k: 1.05 })}<path d="M360 150Q310 130 290 164T210 188" fill="none" stroke="${GI}" stroke-width="22" stroke-linecap="round"/><path d="M360 150Q310 130 290 164T210 188" fill="none" stroke="#4fae7a" stroke-width="16" stroke-linecap="round"/>${gwSheG({ x: 96, y: 200, k: 1.05, a: 'hold' })}`, { w: ' ' }), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 1, s: [() => gwLongH(gwSheG({ x: 110, y: 200, k: 1.05 }) + `<path d="M230 196q0-44 40-44q28 0 28 22" fill="none" ${gwST(16)}/><path d="M230 196q0-44 40-44q28 0 28 22" fill="none" stroke="#c9a04a" stroke-width="9" stroke-linecap="round"/>`), () => gwLongH(gwSheG({ x: 110, y: 200, k: 1.05, a: 'point', f: 'laugh' }) + `<path d="M220 198q0-54 50-54q34 0 34 28" fill="none" ${gwST(26)}/><path d="M220 198q0-54 50-54q34 0 34 28" fill="none" stroke="#c9a04a" stroke-width="19" stroke-linecap="round"/><g class="gwfade">${gwDrgS(258, 148, .7)}</g>`), () => gwLongH(gwSheG({ x: 110, y: 200, k: 1.05, a: 'hold' }) + `<path d="M210 176H320V194H210Z" fill="#a9713f" ${gwST()}/>${gwBook(264, 176, 1)}<text x="296" y="150" font-size="34">✏️</text>`)] },
      { k: 'a2', l: 2, s: [() => gwLongH(gwSheG({ x: 90, y: 200, k: 1.05 })), () => gwLongH(`<g class="gwup">${gwDrgH({ x: 180, y: 76, k: 1 })}</g>${gwSheG({ x: 84, y: 200, k: 1.05, f: 'wow' })}`, { w: ' ' }), () => gwLongH(`${gwSheG({ x: 84, y: 200, k: 1.05 })}${gwDrgH({ x: 238, y: 140, k: .8 })}<path d="M196 150H280L270 200H206Z" fill="#b98a58" ${gwST()}/><path d="M200 166H276" ${gwST(3)}/>`)] },
      { k: 'a3', l: 3, s: [() => gwLongH(`${gwDrgH({ x: 180, y: 76, k: 1 })}${gwSheG({ x: 90, y: 200, k: 1.05, f: 'wow', a: 'wow' })}`, { w: ' ' }), () => gwLongH(`${gwDrgH({ x: 180, y: 76, k: 1 })}<g class="gwrun">${gwSheG({ x: 130, y: 200, k: 1.05, f: 'wow', a: 'up', flip: 1 })}</g>${gwLab(270, 150, '救命呀！', 26, '#c8402f')}`, { w: ' ' }), () => gwLongH(`${gwDrgH({ x: 180, y: 76, k: 1 })}${gwSheG({ x: 110, y: 200, k: 1.05, f: 'sleep' })}<text x="238" y="190" font-size="32">🐢</text>`, { w: ' ' })] },
      { k: 'a4', l: 4, s: [() => gwLongH(gwSheG({ x: 180, y: 200, k: 1 })), () => gwLongH(`${gwSheG({ x: 100, y: 200, k: 1.05, a: 'up', f: 'laugh' })}${gwDrgS(262, 150, 1.5)}${gwLab(262, 196, '像龍', 24)}`), () => gwLongH(`${gwSheG({ x: 84, y: 200, k: 1.05, a: 'wow', f: 'wow' })}${gwDrgH({ x: 250, y: 140, k: 1.2, flip: 1 })}${gwLab(250, 200, '真的龍！', 24, '#c8402f')}`)] }
    ], 'w3') },
    { i: '🐉', n: '龍在哪裡', o: 'o4', run: async x => {
      const got = new Set(), D6 = [['d1', 24, 74, .52, '#f2b705'], ['d2', 108, 38, .8, '#c8402f'], ['d3', 296, 58, .62, '#2f7f73'], ['d4', 74, 158, .42, '#b8402f'], ['d5', 282, 168, .5, '#fff3d6'], ['d6', 186, 206, .85, '#8a5b9c']]; let real = 0;
      const pic = () => `<svg viewBox="0 0 360 236" class="gwpic" role="img" aria-label="葉公的家，到處都是龍的圖案"><rect width="360" height="240" fill="#f3dcb4"/><path d="M-4 178H364V244H-4Z" fill="#c9a874" ${gwST()}/><path d="M24 -4V184" stroke="${GI}" stroke-width="38"/><path d="M24 -4V184" stroke="#8a3324" stroke-width="32"/>
        <g data-f="n1" class="gwtap"><rect x="158" y="24" width="84" height="66" fill="${real ? '#5b7a9a' : '#bfe6ff'}" ${gwST(5)}/>${real ? '' : `<path d="M200 24V90M158 57H242" ${gwST(3)}/>`}</g>
        <path d="M262 28H332V88H262Z" fill="#fffaf0" ${gwST()}/><path d="M56 184V144H104V184Z" fill="#a9713f" ${gwST()}/><path d="M46 144H114" ${gwST(7)}/><g data-f="n2" class="gwtap">${gwBamb(140, 186, .62)}<circle cx="142" cy="156" r="30" fill="transparent"/></g><g ${gwST()}><path d="M246 192Q246 146 262 138H302Q318 146 318 192Z" fill="#5b86c4"/></g><path d="M110 226Q186 190 262 226Z" fill="#e8c9d8" ${gwST()}/><ellipse cx="186" cy="210" rx="78" ry="20" fill="#e8c9d8" ${gwST()}/>
        ${D6.map(([k, a, b, s, c]) => `<g data-f="${k}" class="gwtap">${gwDrgS(a, b, s, c)}<circle cx="${a}" cy="${b}" r="32" fill="transparent"/>${got.has(k) ? `<circle cx="${a}" cy="${b}" r="${28}" fill="none" stroke="#2f7f3a" stroke-width="5"/>` : ''}</g>`).join('')}${real ? `<g class="gwup">${gwDrgH({ x: 200, y: 70, k: 1.15 })}</g>${gwSheG({ x: 82, y: 232, k: .7, f: 'wow', a: 'wow' })}` : ''}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div>'; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = `<span class="${got.size > 5 ? 'ok' : ''}">🐉 ${got.size}／6</span>`; }; D(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { if (f[0] === 'n') return void x.no('ng'); if (got.has(f)) return; got.add(f); S.ok(); D(); return got.size >= 6; }, w => $('gwPc').querySelector(`[data-f=${w ? 'n1' : D6.find(d => !got.has(d[0]))[0]}]`));
      x.mo('y4', 'good'); await x.rest(500); real = 1; D(); gwSfx('wind'); x.mo('dr'); await x.nextBtn('真的喜歡嗎？ ▶');
      const V = { b1: 1, b2: 0, b3: 1, b4: 0 }, IC = { b1: '🐶', b2: '📚', b3: '🎹', b4: '🥀' }; x.mo('o6'); x.el.innerHTML = `<div id="gwQ"></div><div class="gwact" style="--n:2" id="gwDo"><button data-f="1"><i>💛</i>${x.T.rl}</button><button data-f="0"><i>💬</i>${x.T.fk}</button></div>`; await x.rest(200);
      for (const k of gwShuf(Object.keys(V))) { $('gwQ').innerHTML = `<div class="gwcap gwup" style="text-align:center"><div style="font-size:54px;line-height:1.3">${IC[k]}</div>${x.p(k)}</div>`; x.say(k); await gwOn(x, $('gwDo'), f => { if (+f !== V[k]) return void x.no('nb'); return true; }, w => $('gwDo').querySelector(`[data-f="${w ? 1 - V[k] : V[k]}"]`)); S.ok(); await x.wait(500); }
      $('gwDo').innerHTML = ''; x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('葉公好龍', 'ㄕㄜˋ ㄍㄨㄥ ㄏㄠˋ ㄌㄨㄥˊ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['「葉」為什麼念ㄕㄜˋ？', '<p>「葉」在這裡是古時候楚國的一個地方，字典寫念ㄕㄜˋ。現在很多人也會念成ㄧㄝˋ。</p>'],
    ['真的有葉公這個人嗎？', '<p>有。他是春秋時代楚國的大官，歷史上的他很會治理地方、很受尊敬。故事是後來的人編來講道理的，不是真的發生過。</p>'],
    ['「還」和「施」的念法', '<p>「還走」的「還」念ㄒㄩㄢˊ，跟「旋」一樣，是轉身。「施尾」的「施」念ㄧˋ，是拖得長長的。</p>'],
    ['給大人：原文出處', '<p>劉向《新序・雜事五》。「鑿」有人說是酒器，也有人說是雕刻的工具。這是子張講給魯哀公聽的故事，說他嘴巴說喜歡人才，人才來了卻不理會。</p>']
  ]
};
