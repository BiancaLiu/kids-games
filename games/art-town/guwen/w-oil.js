/* 【guwen/w-oil.js】古文好好玩・古文：賣油翁（古文劇場、把油倒進錢孔） */
const gwWeng = o => gwMan(Object.assign({ h: 'wrap', w: '#d9c9a3', s: 1, c: '#8a7a5a', p: '#a08a5c', b: '#fff' }, o)), gwChenY = o => gwMan(Object.assign({ h: 'cap', c: '#b8402f', d: '#e0a63a', b: '#2b2a3a' }, o));
const gwBow = (x, y, k = 1, p = 0) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none"><path d="M0-40Q26 0 0 40" ${gwST(9)}/><path d="M0-40Q26 0 0 40" stroke="#a9713f" stroke-width="4.6" stroke-linecap="round"/><path d="M0-40L${-p * 16} 0L0 40" ${gwST(1.8)}/>${p ? `<path d="M${-p * 16} 0H34M34 0l-9-5m9 5l-9 5" ${gwST(3)}/>` : ''}</g>`;
const gwTgt = (x, y, k = 1, n = 0) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-16 34L-24 66M16 34L24 66" ${gwST(5)}/><circle r="38" fill="#fff" ${gwST()}/><circle r="26" fill="#5b86c4" ${gwST(2)}/><circle r="13" fill="#d9322a" ${gwST(2)}/>${Array.from({ length: n }, (_, i) => `<path d="M${[-4, 6, 1, -9, 10][i]} ${[3, -5, 9, -7, 5][i]}l-24-8m0 0l-5 3m5-3l-2-5" ${gwST(2.6)}/>`).join('')}</g>`;
const gwJar = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" ${gwST()}><path d="M-20-44H20Q30-24 22 0H-22Q-30-24-20-44Z" fill="#8a5b3a"/><ellipse cy="-44" rx="20" ry="6" fill="#e0b33a"/><path d="M-10-22H10" stroke="#fff3d6" stroke-width="13"/></g><text x="${x}" y="${y - 17 * k}" font-size="${13 * k}" font-weight="900" text-anchor="middle" fill="${GI}">油</text>`;
const gwYd3 = (h, o = {}) => gwPic(`${gwBg.day('#e4f0dc')}<path d="M0 118H360V150H0Z" fill="#d9c0a0" ${gwST()}/><path d="M0 148H360V240H0Z" fill="#c9d98a" ${gwST()}/>${gwTree(330, 150, .8)}${h}`, 360, 210, o.lab || '家裡的園子');
GWP.oil = {
  k: 'w', t: '賣油翁', z: 'ㄇㄞˋ ㄧㄡˊ ㄨㄥ', who: '歐陽修', when: '宋朝・九百多年前',
  T: {
    one: '射箭高手遇到賣油的老爺爺，老爺爺只說：沒什麼，只是手熟了。',
    s1: '宋朝有一位大官，叫做陳堯咨。他射箭好厲害，沒有人比得上，他自己也覺得很驕傲。',
    s2: '有一天，他在家裡的園子射箭。一位賣油的老爺爺，放下肩膀上的擔子，站在旁邊，斜著眼睛看，看了好久。',
    s3: '咻！咻！十枝箭有八九枝都射中了。老爺爺沒有拍手，只有輕輕的點點頭。',
    s4: '陳堯咨有一點生氣：難道你也會射箭嗎？老爺爺說：沒有什麼，我倒油給你看。你看，他怎麼倒的？',
    qs: '老爺爺看到射箭高手，做了什麼？', qsa: '輕輕的點點頭', qsb: '大聲尖叫', qsc: '馬上跪下來', ys: '對！他覺得射得不錯，可是沒有很驚訝。', ns: '翻回去聽聽看，老爺爺有沒有拍手？',
    wr: '油從那麼小的洞倒進去，錢都沒有沾到油。你做得到嗎？',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「公亦以此自矜」的「自矜」，是什麼意思？', a1a: '覺得自己很棒，很驕傲', a1b: '覺得自己不好', a1y: '對！他覺得沒有人比他厲害。', a1n: '射箭天下第一的人，心裡會怎麼想？',
    a2: '「睨之」是什麼意思？', a2a: '斜著眼睛看他', a2b: '閉著眼睛睡覺', a2y: '對！好像在說：嗯，還可以啦。', a2n: '老爺爺站在旁邊好久，在做什麼？',
    a3: '「但微頷之」的「但」，是什麼意思？', a3a: '只有', a3b: '可是', a3y: '對！「但」在這裡是只有。只有輕輕點點頭。', a3n: '老爺爺沒有拍手、沒有叫好，只做了一個小動作。',
    a4: '「惟手熟爾」是什麼意思？', a4a: '只是手很熟練罷了', a4b: '手被煮熟了', a4y: '對！「熟」是熟練，「爾」是罷了。練習很多次，就會了。', a4n: '哈哈，不是煮東西喔。一直練習，手會變得怎麼樣？',
    w3: '你學會了：自矜，是很驕傲。睨，是斜著眼睛看。但，是只有。爾，是罷了。',
    o4: '換你來倒油！錢放在葫蘆上，中間有一個小洞。湯匙會晃來晃去，對準洞的時候，按「倒」！', ms: '哎呀，油滴到錢上面了。沒關係，擦一擦，再練習一次。手會越來越穩。', h1: '進去了！錢沒有濕！', h2: '又進去了！你發現了嗎？湯匙晃得比較慢了。', h3: '三次都進去了！', w4: '練習越多次，手就越穩。這就是「手熟」！',
    o5: '現在有一句話叫「熟能生巧」，意思就是練習久了，就會變得很厲害。',
    q1: '哪一個人是「熟能生巧」？', q1a: '每天跳繩，後來可以跳一百下', q1b: '跳一次沒成功，就不跳了', q1c: '看別人跳繩，自己不跳', q1y: '對！每天練習，就會越來越厲害。', q1n: '找找看，誰一直練習？',
    q2: '如果你很會一件事，可以怎麼做？', q2a: '繼續練習，也看看別人的優點', q2b: '笑別人都不會', q2c: '覺得不用再學了', q2y: '對！每個人都有很厲害的地方。', q2n: '陳堯咨很驕傲，後來老爺爺教了他什麼？',
    w5: '有什麼事情，你現在還不會？每天練習一點點，有一天也會「手熟」。'
  },
  L: [
    { o: '陳康肅公堯咨善射，當世無雙，公亦以此自矜。', z: 'ㄔㄣˊ ㄎㄤ ㄙㄨˋ ㄍㄨㄥ ㄧㄠˊ ㄗ ㄕㄢˋ ㄕㄜˋ ㄉㄤ ㄕˋ ㄨˊ ㄕㄨㄤ ㄍㄨㄥ ㄧˋ ㄧˇ ㄘˇ ㄗˋ ㄐㄧㄣ', m: '陳堯咨很會射箭，那時候沒有人比得上他，他也因為這樣很驕傲。', w: [['陳', '他的姓'], ['康肅公', '他過世後，皇帝給他的稱號'], ['堯咨', '他的名字'], ['善射', '很會射箭'], ['當世', '那個時候'], ['無雙', '沒有第二個'], ['公', '先生，這裡說的是陳堯咨'], ['亦', '也'], ['以此', '因為這件事'], ['自矜', '覺得自己很棒，很驕傲']] },
    { o: '嘗射於家圃，有賣油翁釋擔而立，睨之，久而不去。', z: 'ㄔㄤˊ ㄕㄜˋ ㄩˊ ㄐㄧㄚ ㄆㄨˇ ㄧㄡˇ ㄇㄞˋ ㄧㄡˊ ㄨㄥ ㄕˋ ㄉㄢˋ ㄦˊ ㄌㄧˋ ㄋㄧˋ ㄓ ㄐㄧㄡˇ ㄦˊ ㄅㄨˊ ㄑㄩˋ', m: '有一次他在家裡的園子射箭，有一位賣油的老爺爺放下擔子站著，斜著眼睛看他，看了好久都不走。', w: [['嘗', '曾經'], ['射', '射箭'], ['於', '在'], ['家圃', '家裡的園子'], ['有', ''], ['賣油翁', '賣油的老爺爺'], ['釋擔', '放下挑東西的擔子'], ['而', ''], ['立', '站著'], ['睨', '斜著眼睛看'], ['之', '他'], ['久', '很久'], ['而', ''], ['不去', '不離開']] },
    { o: '見其發矢十中八九，但微頷之。', z: 'ㄐㄧㄢˋ ㄑㄧˊ ㄈㄚ ㄕˇ ㄕˊ ㄓㄨㄥˋ ㄅㄚ ㄐㄧㄡˇ ㄉㄢˋ ㄨㄟˊ ㄏㄢˋ ㄓ', m: '看到他射十枝箭，有八九枝射中，只有輕輕的點點頭。', w: [['見', '看到'], ['其', '他'], ['發矢', '射箭'], ['十中八九', '十枝射中八九枝'], ['但', '只有'], ['微', '輕輕的'], ['頷', '點頭'], ['之', '他']] },
    { o: '乃取一葫蘆置於地，以錢覆其口，', z: 'ㄋㄞˇ ㄑㄩˇ ㄧˋ ㄏㄨˊ ㄌㄨˊ ㄓˋ ㄩˊ ㄉㄧˋ ㄧˇ ㄑㄧㄢˊ ㄈㄨˋ ㄑㄧˊ ㄎㄡˇ', m: '老爺爺就拿一個葫蘆放在地上，用一枚錢蓋住葫蘆的口，', w: [['乃', '就、於是'], ['取', '拿'], ['一', ''], ['葫蘆', '可以裝東西的瓜'], ['置於地', '放在地上'], ['以錢', '用錢'], ['覆', '蓋住'], ['其口', '葫蘆的口']] },
    { o: '徐以杓酌油瀝之，自錢孔入，而錢不濕。', z: 'ㄒㄩˊ ㄧˇ ㄕㄠˊ ㄓㄨㄛˊ ㄧㄡˊ ㄌㄧˋ ㄓ ㄗˋ ㄑㄧㄢˊ ㄎㄨㄥˇ ㄖㄨˋ ㄦˊ ㄑㄧㄢˊ ㄅㄨˋ ㄕ', m: '慢慢的用杓子舀油倒下去，油從錢的洞流進去，錢卻沒有濕。', w: [['徐', '慢慢的'], ['以杓', '用杓子'], ['酌', '舀起來'], ['油', ''], ['瀝', '一點一點滴下去'], ['之', ''], ['自', '從'], ['錢孔', '錢中間的洞'], ['入', '進去'], ['而', '可是'], ['錢', ''], ['不濕', '沒有濕']] },
    { o: '因曰：「我亦無他，惟手熟爾。」', z: 'ㄧㄣ ㄩㄝ ㄨㄛˇ ㄧˋ ㄨˊ ㄊㄚ ㄨㄟˊ ㄕㄡˇ ㄕㄡˊ ㄦˇ', m: '他就說：「我也沒有什麼特別的，只是手很熟練罷了。」', w: [['因', '於是、就'], ['曰', '說'], ['我亦', '我也'], ['無他', '沒有別的'], ['惟', '只是'], ['手熟', '手很熟練'], ['爾', '罷了、而已']] }
  ],
  art: () => gwYd3(`${gwWeng({ x: 112, y: 202, k: 1.15, a: 'point' })}${gwGourd(214, 200, 1.05)}${gwCoin(214, 129, 15, 0)}<path d="M214 82V126" stroke="#e0b33a" stroke-width="4"/><path d="M166 104L206 80" ${gwST(6)}/><path d="M202 74q14-6 20 4q-4 12-16 8z" fill="#c98f3a" ${gwST(2.4)}/>`, { lab: '賣油翁把油倒進錢孔' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwYd3(`${gwChenY({ x: 90, y: 202, k: 1.2, a: 'point', f: 'laugh' })}${gwBow(140, 116, 1, 0)}${gwTgt(270, 116, 1, 5)}${gwLab(90, 46, '陳堯咨', 22)}`), 's1'],
      [() => gwYd3(`${gwChenY({ x: 150, y: 202, k: 1, a: 'point' })}${gwBow(196, 132, .86, 1)}${gwTgt(306, 128, .8, 2)}${gwWeng({ x: 46, y: 204, k: 1 })}${gwJar(92, 206, .7)}`), 's2'],
      [() => gwYd3(`${gwWeng({ x: 92, y: 204, k: 1.2, f: 'smile' })}<path d="M64 92q-12 10-6 24m0 0l-7-4m7 4l5-7" fill="none" ${gwST(3)}/>${gwTgt(260, 112, 1.2, 5)}${gwLab(96, 52, '嗯。', 26)}`), 's3'],
      [() => gwYd3(`${gwChenY({ x: 290, y: 202, k: 1.05, a: 'wow', f: 'wow' })}${gwWeng({ x: 80, y: 204, k: 1.1, a: 'point' })}${gwGourd(180, 202, 1.05)}${gwCoin(180, 131, 15, 0)}<path d="M180 84V128" stroke="#e0b33a" stroke-width="4"/><path d="M130 106L172 82" ${gwST(6)}/><path d="M168 76q14-6 20 4q-4 12-16 8z" fill="#c98f3a" ${gwST(2.4)}/>`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 0, s: [() => gwYd3(gwChenY({ x: 130, y: 202, k: 1.15 }) + gwTgt(270, 116, 1, 5)), () => gwYd3(`<g class="gwlaf">${gwChenY({ x: 130, y: 202, k: 1.15, a: 'up', f: 'laugh' })}</g>${gwTgt(280, 116, 1, 5)}${gwSay2(130, 52, 134, '我天下第一！', { s: 19 })}`), () => gwYd3(`${gwChenY({ x: 130, y: 202, k: 1.15, a: 'hold', f: 'sad' })}${gwTgt(280, 116, 1, 0)}${gwLab(130, 52, '我好差……', 24)}`)] },
      { k: 'a2', l: 1, s: [() => gwYd3(gwChenY({ x: 270, y: 202, k: 1 }) + gwWeng({ x: 110, y: 204, k: 1.15 })), () => gwYd3(`${gwChenY({ x: 290, y: 202, k: .9, a: 'point', flip: 1 })}${gwWeng({ x: 110, y: 204, k: 1.3 })}<path d="M126 92L196 84M126 100L196 104" stroke="#c8402f" stroke-width="3.4" stroke-dasharray="6 7"/>${gwLab(120, 46, '嗯哼～', 24)}`), () => gwYd3(`${gwChenY({ x: 270, y: 202, k: 1 })}${gwWeng({ x: 110, y: 204, k: 1.15, f: 'sleep' })}<text x="150" y="86" font-size="32">💤</text>`)] },
      { k: 'a3', l: 2, s: [() => gwYd3(gwWeng({ x: 110, y: 204, k: 1.15 }) + gwTgt(270, 116, 1, 5)), () => gwYd3(`<g class="gwshk">${gwWeng({ x: 110, y: 204, k: 1.2 })}</g>${gwTgt(270, 116, 1, 5)}${gwLab(110, 50, '點點頭', 24)}`), () => gwYd3(`${gwWeng({ x: 110, y: 204, k: 1.15, a: 'wow', f: 'sad' })}${gwTgt(280, 116, 1, 5)}${gwSay2(112, 54, 128, '可是！可是！', { s: 19 })}`)] },
      { k: 'a4', l: 5, s: [() => gwYd3(gwWeng({ x: 110, y: 204, k: 1.15 }) + gwGourd(230, 200, 1)), () => gwYd3(`${gwWeng({ x: 110, y: 204, k: 1.15, a: 'point', f: 'laugh' })}${gwGourd(214, 202, 1.05)}${gwCoin(214, 131, 15, 0)}<path d="M214 84V128" stroke="#e0b33a" stroke-width="4"/><path d="M164 106L206 82" ${gwST(6)}/>${gwLab(300, 90, '練好久了', 22)}`), () => gwYd3(`${gwWeng({ x: 120, y: 204, k: 1.15, a: 'up', f: 'wow' })}<path d="M204 170H300Q296 204 252 204T204 170Z" fill="#8b929c" ${gwST()}/>${gwFlame(252, 214, .9)}<path d="M226 158q-8-10 0-20M252 158q-8-10 0-20M278 158q-8-10 0-20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${gwLab(120, 50, '好燙！', 26, '#c8402f')}`)] }
    ], 'w3') },
    { i: '🫗', n: '倒油', o: 'o4', run: async x => {
      let t = 0, hit = 0, miss = 0, pour = 0, wet = 0, raf = 0; const TL = 15, pos = () => 96 * Math.sin(t), sp = () => Math.max(.7, 2.1 - hit * .45 - miss * .3);
      x.el.innerHTML = `<div id="gwPc"></div><div class="gwact" style="--n:1" id="gwDo"><button data-f="p"><i>🫗</i>倒！</button></div><div class="gwgot" id="gwCn"></div>`;
      $('gwPc').innerHTML = `<svg viewBox="0 0 360 240" class="gwpic" role="img" aria-label="葫蘆上放著一枚錢，湯匙在上面晃"><rect width="360" height="250" fill="#e4f0dc"/><path d="M0 206H360V250H0Z" fill="#c9d98a" ${gwST()}/><g transform="translate(180 226) scale(1.5)">${gwGourd(0, 0, 1)}</g><g id="gwCo"></g><g id="gwOl"></g><path d="M180 40V112" stroke="#c8402f" stroke-width="2.4" stroke-dasharray="4 7" opacity=".6"/><g id="gwSp"><path d="M10 34L90-6" ${gwST(9)}/><path d="M10 34L90-6" stroke="#c98f3a" stroke-width="4.4" stroke-linecap="round"/><path d="M-22 28H22Q20 50 0 50T-22 28Z" fill="#c98f3a" ${gwST()}/><ellipse cy="28" rx="22" ry="6" fill="#f0c84a" ${gwST(2.4)}/></g></svg>`;
      const co = () => { $('gwCo').innerHTML = `<ellipse cx="180" cy="126" rx="44" ry="13" fill="${wet ? '#e8c23a' : '#d9a441'}" ${gwST()}/><ellipse cx="180" cy="126" rx="${TL - 2}" ry="5" fill="#4a3214" ${gwST(2)}/>${wet ? `<path d="M${180 + wet} 122q14 4 20 14q-12 6-22-2z" fill="#f0c84a" ${gwST(2)}/>` : ''}`; $('gwCn').innerHTML = [0, 1, 2].map(i => `<span class="${i < hit ? 'ok' : ''}">💧</span>`).join(''); }, dr = () => { const s = $('gwSp'); if (s) s.setAttribute('transform', `translate(${180 + pos()} 22)`); }; co(); let last = performance.now(); const tick = n => { if (x.dead()) return; const d = Math.min(.05, (n - last) / 1000); last = n; if (!pour) t += d * sp(); dr(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); x.on(() => cancelAnimationFrame(raf)); await x.rest(100);
      const near = () => Math.abs(pos()) < TL; await gwOn(x, $('gwDo'), () => { if (pour) return; pour = 1; const ok = near(), a = 180 + pos(); $('gwOl').innerHTML = `<path d="M${a} 74V${ok ? 128 : 122}" stroke="#f0c84a" stroke-width="7" stroke-linecap="round" class="gwfade"/>`; wet = ok ? 0 : pos() > 0 ? 6 : -34; if (ok) hit++; else miss++; co(); if (ok) x.ok('h' + hit); else x.no('ms'); if (hit < 3) x.wait(1100).then(() => { pour = 0; wet = 0; $('gwOl').innerHTML = ''; co(); }); return hit >= 3; }, w => (!pour && (w ? Math.abs(pos()) > 40 : Math.abs(pos()) < TL * .6) ? $('gwDo').firstChild : null)); await x.rest(300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('惟手熟爾', 'ㄨㄟˊ ㄕㄡˇ ㄕㄡˊ ㄦˇ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['錢為什麼中間有洞？', '<p>古時候的銅錢中間有一個方方的洞，可以用繩子串起來，一千個串成一串，比較好帶。</p>'],
    ['「熟」要念什麼？', '<p>說話的時候常念ㄕㄡˊ，讀書的時候也念ㄕㄨˊ，兩種都對。「熟能生巧」字典寫的是ㄕㄨˊ。</p>'],
    ['中間省略了什麼？', '<p>我們選了比較重要的幾句。中間還有一段：陳堯咨問老爺爺會不會射箭，老爺爺說只是手熟，陳堯咨很生氣，老爺爺才倒油給他看。最後陳堯咨笑一笑，讓他走了。</p>'],
    ['給大人：原文出處', '<p>歐陽修《歸田錄》卷一。陳堯咨的「咨」有的書寫成「諮」。</p>']
  ]
};
