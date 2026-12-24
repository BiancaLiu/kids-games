/* 【guwen/w-xue.js】古文好好玩・古文：詠雪（古文劇場、飄飄看比一比、換你說雪像什麼） */
const gwYu2 = (h, o = {}) => gwPic(`<rect width="360" height="240" fill="${o.c || '#f0ddba'}"/><path d="M0 170H360V240H0Z" fill="#c9a874" ${gwST()}/><rect x="196" y="18" width="148" height="104" fill="#a9bdd2" ${gwST(6)}/><svg x="199" y="21" width="142" height="98" viewBox="0 0 142 98"><path d="M0 72Q40 60 80 70T142 64V98H0Z" fill="#fff"/>${gwPine(110, 88, .56, 1)}${o.s === 0 ? '' : Array.from({ length: o.s || 12 }, (_, i) => `<circle cx="${(i * 37 + 9) % 140}" cy="${(i * 29 + 6) % 74}" r="${2 + i % 3 * .7}" fill="#fff"/>`).join('')}</svg><path d="M196 70H344M270 18V122" ${gwST(3)}/>${h}`, 360, 210, o.lab || '下雪天的屋子裡');
const gwXie = o => gwMan(Object.assign({ h: 'cap', c: '#7a5a9a', b: '#fff' }, o)), gwHu = o => gwMan(Object.assign({ h: 'boy', c: '#5b86c4' }, o)), gwDao = o => gwMan(Object.assign({ h: 'girl', c: '#e08aa0' }, o));
/* 落下來的東西：k = salt 鹽、snow 雪、wil 柳絮 */
const gwDrop = (k, x0, w, h) => Array.from({ length: 16 }, (_, i) => { const x = x0 + (i * 37 + 11) % w, y = (i * 53 + 9) % h, dl = `animation-delay:${-(i * .37 % 3)}s`; return k === 'salt' ? `<rect x="${x}" y="${y}" width="4.4" height="4.4" fill="#fff" stroke="#8d99a8" stroke-width=".8" class="gwsalt" style="${dl}"/>` : k === 'wil' ? `<g class="gwwil" style="${dl}"><circle cx="${x}" cy="${y}" r="4.6" fill="#fffbe6"/><path d="M${x - 7} ${y}h14M${x} ${y - 7}v14M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#fffbe6" stroke-width="1.8" stroke-linecap="round"/></g>` : `<g class="gwsnf" style="${dl}"><path d="M${x - 6} ${y}h12M${x - 3} ${y - 5}l6 10M${x + 3} ${y - 5}l-6 10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`; }).join('');
GWP.xue = {
  k: 'w', t: '詠雪', z: 'ㄩㄥˇ ㄒㄩㄝˇ', who: '劉義慶', when: '南北朝・一千六百年前',
  T: {
    one: '下大雪了！雪像什麼呢？兩個小朋友的答案，流傳了一千六百年。',
    s1: '這個故事也在《世說新語》裡，跟〈道邊苦李〉是同一本書。',
    s2: '晉朝有一位大官，叫做謝安，大家叫他謝太傅。太傅，是很大的官，也是皇帝的老師。',
    s3: '有一個很冷的下雪天，謝太傅把家裡的孩子叫到一起，跟他們聊文章。',
    s4: '忽然，雪越下越大。謝太傅好高興，問大家：白白的雪飄呀飄，像什麼呢？',
    qs: '謝太傅問孩子們什麼問題？', qsa: '白白的雪，像什麼？', qsb: '雪什麼時候會停？', qsc: '誰要出去玩雪？', ys: '對！他想聽聽看，誰說得最像、最美。', ns: '翻回去聽聽看，雪變大的時候，他問了什麼？',
    wr: '整篇都聽過了！你比較喜歡誰的答案？',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「俄而雪驟」的「俄而」，是什麼意思？', a1a: '過了一會兒', a1b: '肚子餓了', a1y: '對！「俄而」就是過了一會兒，忽然。', a1n: '念起來像「餓」，可是跟肚子沒有關係喔。',
    a2: '「雪驟」的「驟」，是什麼意思？', a2a: '又快又大', a2b: '慢慢停了', a2y: '對！「驟」就是突然變得又快又大。', a2n: '謝太傅看到雪，好高興。雪是變大還是變小呢？',
    a3: '「差可擬」是什麼意思？', a3a: '大概可以相比', a3b: '差很多，一點也不像', a3y: '對！「差可」是大概可以，「擬」是相比。胡兒說：跟撒鹽差不多。', a3n: '胡兒覺得自己說得很像喔。',
    a4: '「未若柳絮因風起」的「未若」，是什麼意思？', a4a: '不如', a4b: '還沒有', a4y: '對！「未若」就是不如、比不上。姊姊說：不如說像柳絮被風吹起來。', a4n: '她想到一個更好的說法，要換掉撒鹽的說法。',
    lx: '柳絮，是柳樹的種子，輕輕的、毛毛的，風一吹就滿天飛。',
    w3: '你學會了：俄而，是過了一會兒。驟，是又快又大。擬，是相比。未若，是不如。',
    o4: '到底誰說得比較像？我們來做實驗！三種東西都讓它飄飄看，仔細看它們怎麼掉下來。', ys1: '鹽巴，重重的，一下子就直直掉下來。', ys2: '雪花，輕輕的，慢慢飄下來。', ys3: '柳絮，輕輕的，風一吹，飄來飄去。', gw: '開風扇，吹吹看！看看風來的時候，誰會飛起來？', gwy: '雪花和柳絮，都跟著風飛起來了。鹽巴沒有飛。',
    vt: '你覺得，誰的說法比較像下雪？', vb: '胡兒：像在空中撒鹽', va: '姊姊：像柳絮被風吹起來', v1: '很多人也這樣覺得！柳絮輕輕飄，跟雪花好像，而且讓人想到溫暖的春天。', v2: '你也有道理！鹽巴白白的，一粒一粒，下小冰粒的時候真的很像。', w4: '比一比，要看顏色，也要看它怎麼動。這就是好的比喻。比喻，就是用一樣東西，來說另外一樣東西。',
    o5: '換你來回答謝太傅！白白的雪，像什麼？再說說看為什麼。', m1: '雪像什麼？', m2: '為什麼像？',
    c1: '白雪像羽毛，', c2: '白雪像糖粉，', c3: '白雪像蒲公英，', c4: '白雪像小白蝶，', d1: '輕輕的飄下來。', d2: '把大地變成了甜點。', d3: '風一吹就飛走了。', d4: '在空中跳舞。', gd: '公大笑樂！謝太傅聽了你的答案，也笑得好開心。',
    w5: '看到一樣東西，想想它像什麼、為什麼像，你就會說出很美的話。'
  },
  L: [
    { o: '謝太傅寒雪日內集，與兒女講論文義。', z: 'ㄒㄧㄝˋ ㄊㄞˋ ㄈㄨˋ ㄏㄢˊ ㄒㄩㄝˇ ㄖˋ ㄋㄟˋ ㄐㄧˊ ㄩˇ ㄦˊ ㄋㄩˇ ㄐㄧㄤˇ ㄌㄨㄣˋ ㄨㄣˊ ㄧˋ', m: '一個寒冷的下雪天，謝太傅把家人聚在一起，跟孩子們聊文章。', w: [['謝太傅', '謝安，晉朝的大官'], ['寒雪日', '寒冷的下雪天'], ['內集', '家人聚在一起'], ['與', '和'], ['兒女', '家裡的孩子們'], ['講論', '講解、討論'], ['文義', '文章的意思']] },
    { o: '俄而雪驟，公欣然曰：', z: 'ㄜˊ ㄦˊ ㄒㄩㄝˇ ㄗㄡˋ ㄍㄨㄥ ㄒㄧㄣ ㄖㄢˊ ㄩㄝ', m: '過了一會兒，雪下得又快又大，謝太傅高興的說：', w: [['俄而', '過了一會兒'], ['雪', ''], ['驟', '又快又大'], ['公', '對長輩有禮貌的叫法，這裡是謝太傅'], ['欣然', '很高興的樣子'], ['曰', '說']] },
    { o: '「白雪紛紛何所似？」', z: 'ㄅㄞˊ ㄒㄩㄝˇ ㄈㄣ ㄈㄣ ㄏㄜˊ ㄙㄨㄛˇ ㄙˋ', m: '「白白的雪飄呀飄，像什麼呢？」', w: [['白雪', '白白的雪'], ['紛紛', '很多，一直飄下來的樣子'], ['何所似', '像什麼']] },
    { o: '兄子胡兒曰：「撒鹽空中差可擬。」', z: 'ㄒㄩㄥ ㄗˇ ㄏㄨˊ ㄦˊ ㄩㄝ ㄙㄚˇ ㄧㄢˊ ㄎㄨㄥ ㄓㄨㄥ ㄔㄚ ㄎㄜˇ ㄋㄧˇ', m: '哥哥的兒子胡兒說：「把鹽巴撒在空中，大概就像這樣。」', w: [['兄子', '哥哥的兒子'], ['胡兒', '這個男孩的小名'], ['曰', '說'], ['撒鹽', '撒鹽巴'], ['空中', ''], ['差可', '大概可以'], ['擬', '相比']] },
    { o: '兄女曰：「未若柳絮因風起。」', z: 'ㄒㄩㄥ ㄋㄩˇ ㄩㄝ ㄨㄟˋ ㄖㄨㄛˋ ㄌㄧㄡˇ ㄒㄩˋ ㄧㄣ ㄈㄥ ㄑㄧˇ', m: '哥哥的女兒說：「不如說，像柳絮被風吹得飛起來。」', w: [['兄女', '哥哥的女兒'], ['曰', '說'], ['未若', '不如、比不上'], ['柳絮', '柳樹的種子，輕輕的、毛毛的'], ['因風', '被風吹'], ['起', '飛起來']] },
    { o: '公大笑樂。', z: 'ㄍㄨㄥ ㄉㄚˋ ㄒㄧㄠˋ ㄌㄜˋ', m: '謝太傅哈哈大笑，好開心。', w: [['公', '這裡是謝太傅'], ['大笑', ''], ['樂', '很開心']] }
  ],
  art: () => gwYu2(`${gwXie({ x: 76, y: 196, k: 1.2, a: 'point', f: 'laugh' })}${gwHu({ x: 196, y: 198, k: .95, a: 'up' })}${gwDao({ x: 272, y: 198, k: .98, a: 'point' })}`, { s: 18 }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 84, y: 196, k: 1.3, h: 'cap', c: '#b8573f', b: '#3a3140', a: 'point' })}<g transform="translate(246 116)" ${gwST()}><path d="M-88-66H88V66H-88Z" fill="#fffaf0"/><path d="M-88-66H-74V66H-88Z" fill="#5b86c4"/></g>${gwLab(254, 128, '世說新語', 32)}${gwLab(84, 32, '劉義慶')}`, 360, 210, '世說新語這本書'), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#f0ddba"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwXie({ x: 180, y: 198, k: 1.4, a: 'hold' })}${gwLab(286, 90, '謝太傅', 28)}`, 360, 210, '謝太傅'), 's2'],
      [() => gwYu2(`${gwXie({ x: 74, y: 196, k: 1.2, a: 'point' })}${gwHu({ x: 200, y: 198, k: .95, a: 'sit' })}${gwDao({ x: 276, y: 198, k: .98, a: 'sit' })}<text x="128" y="66" font-size="34">📜</text>`, { s: 6 }), 's3'],
      [() => gwYu2(`${gwXie({ x: 74, y: 198, k: 1.15, a: 'up', f: 'laugh' })}${gwSay2(98, 48, 176, '雪像什麼呢？', { d: -20, t: 0, s: 22 })}${gwHu({ x: 216, y: 200, k: .9, a: 'wow', f: 'wow' })}${gwDao({ x: 290, y: 200, k: .94, a: 'wow', f: 'wow' })}`, { s: 26 }), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 1, s: [() => gwYu2(gwXie({ x: 90, y: 198, k: 1.15 }), { s: 4 }), () => gwYu2(gwXie({ x: 90, y: 198, k: 1.15, a: 'wow', f: 'wow' }) + '<text x="142" y="70" font-size="36" class="gwfade">⏳</text>', { s: 24 }), () => gwYu2(gwXie({ x: 90, y: 198, k: 1.15, a: 'hold', f: 'sad' }) + '<text x="134" y="76" font-size="36">🍜</text>' + gwLab(60, 60, '咕嚕～', 22, '#c8402f'), { s: 4 })] },
      { k: 'a2', l: 1, s: [() => gwYu2(gwXie({ x: 90, y: 198, k: 1.15 }), { s: 8 }), () => gwYu2(gwXie({ x: 90, y: 198, k: 1.15, a: 'up', f: 'laugh' }) + gwLab(270, 150, '好大的雪！', 24, '#c8402f'), { s: 44 }), () => gwYu2(gwXie({ x: 90, y: 198, k: 1.15, f: 'sad' }) + `<g transform="translate(300 48)">${gwSun(0, 0, 13)}</g>`, { s: 0 })] },
      { k: 'a3', l: 3, s: [() => gwYu2(gwHu({ x: 110, y: 198, k: 1.2, a: 'point' })), () => gwYu2(gwHu({ x: 110, y: 198, k: 1.2, a: 'up', f: 'laugh' }) + '<text x="142" y="80" font-size="30">🧂</text>' + gwSay2(120, 50, 160, '差不多像！', { d: -20, t: 4, s: 21 })), () => gwYu2(gwHu({ x: 110, y: 198, k: 1.2, a: 'wow', f: 'sad' }) + gwLab(108, 50, '一點也不像…', 21, '#c8402f'))] },
      { k: 'a4', l: 4, b: 'lx', s: [() => gwYu2(gwDao({ x: 110, y: 198, k: 1.2, a: 'point' })), () => gwYu2(gwDao({ x: 100, y: 198, k: 1.2, a: 'up', f: 'laugh' }) + Array.from({ length: 9 }, (_, i) => { const a = 40 + i * 37, b = 40 + i * 31 % 110; return `<g class="gwup"><circle cx="${a}" cy="${b}" r="5" fill="#fff"/><path d="M${a - 8} ${b}h16M${a} ${b - 8}v16M${a - 6} ${b - 6}l12 12M${a + 6} ${b - 6}l-12 12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`; }).join('')), () => gwYu2(gwDao({ x: 110, y: 198, k: 1.2, a: 'hold', f: 'wow' }) + gwLab(108, 50, '還沒有下雪…', 21, '#c8402f'), { s: 0 })] }
    ], 'w3') },
    { i: '🌬️', n: '飄飄看', o: 'o4', run: async x => {
      const N = [['salt', '鹽巴', 'ys1', '#7d8fa6', '🧂'], ['snow', '雪花', 'ys2', '#6f8fc0', '❄️'], ['wil', '柳絮', 'ys3', '#8fb07a', '🌾']], on = {}; let wind = 0;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic ${wind ? 'gwwind' : ''}" role="img" aria-label="三種東西飄下來">${N.map(([k, n, , c], i) => `<svg x="${i * 120}" y="0" width="120" height="240" viewBox="0 0 120 240"><rect width="120" height="240" fill="${c}"/>${on[k] ? gwDrop(k, 4, 112, 190) : ''}<path d="M0 206H120V240H0Z" fill="#fff" opacity=".85"/><text x="60" y="226" font-size="19" font-weight="900" text-anchor="middle" fill="${GI}">${n}</text></svg>`).join('')}<path d="M120 0V240M240 0V240" ${gwST(4)}/></svg>`;
      x.el.innerHTML = `<div id="gwPc">${pic()}</div><div class="gwact" style="--n:3" id="gwQ">${N.map(([k, n, , , e]) => `<button data-f="${k}"><i>${e}</i>撒${n}</button>`).join('')}</div>`; const D = () => { $('gwPc').innerHTML = pic(); };
      await gwOn(x, $('gwQ'), (f, b) => { on[f] = 1; b.classList.add('ok'); D(); S.tap(); x.mo(N.find(n => n[0] === f)[2], 'good'); return Object.keys(on).length > 2; }, () => $('gwQ').querySelector('button:not(.ok)')); await x.wait(gvAuto() ? 3400 : 300);
      x.mo('gw'); $('gwQ').style.setProperty('--n', 1); $('gwQ').innerHTML = '<button data-f="w"><i>🌬️</i>風來了！</button>'; await gwOn(x, $('gwQ'), () => { wind = 1; D(); gwSfx('wind'); return true; }, () => $('gwQ').firstChild); x.ok('gwy'); await x.nextBtn('我要投票 ▶');
      $('gwQ').className = ''; $('gwQ').innerHTML = `<div class="gwask"><h3>${gwFmt(x.T.vt)} ${x.btn(['vt', 'vb', 'va'])}</h3><div class="gwopt"><button data-f="b">🧂 ${x.T.vb}</button><button data-f="a">🌾 ${x.T.va}</button></div></div>`; x.say(['vt', 'vb', 'va']); x.show($('gwQ')); const v = await gwOn(x, $('gwQ'), (f, b) => { b.classList.add('ok'); $('gwQ').querySelectorAll('.gwopt button').forEach(z => (z.disabled = true)); return true; }, w => $('gwQ').querySelector(`[data-f=${w ? 'b' : 'a'}]`)); x.ok(v === 'a' ? 'v1' : 'v2'); await x.wait(gvAuto() ? 4200 : 300); x.win('w4');
    } },
    { i: '✍️', n: '雪像什麼', o: 'o5', run: async x => {
      const E = { c1: '🪶', c2: '🍩', c3: '🌼', c4: '🦋' }, G = [], bg = h => gwPic(`<rect width="360" height="150" fill="#8fa8c6"/>${gwPine(50, 150, .9, 1)}${gwPine(320, 150, .8, 1)}${gwDrop('snow', 6, 348, 130)}${h}`, 360, 150, '下雪了');
      const ask = (q, L) => { x.el.innerHTML = `${bg(G[0] ? `<text x="180" y="100" font-size="60" text-anchor="middle">${E[G[0]]}</text>` : '')}${G[0] ? `<div class="gwpoem"><p>${x.T[G[0]]}</p></div>` : ''}<div class="gwask"><h3>${gwFmt(x.T[q])} ${x.btn([q, ...L])}</h3><div class="gwopt two">${L.map(k => `<button data-f="${k}">${E[k] ? E[k] + ' ' : ''}${x.T[k].replace(/[，。]$/, '')}</button>`).join('')}</div></div>`; return gwOn(x, x.el, () => { S.tap(); return true; }, () => x.el.querySelector('[data-f]')); };
      G.push(await ask('m1', ['c1', 'c2', 'c3', 'c4'])); x.say('m2'); G.push(await ask('m2', ['d1', 'd2', 'd3', 'd4'])); x.hush(); x.el.innerHTML = `${gwYu2(gwXie({ x: 76, y: 198, k: 1.15, a: 'up', f: 'laugh' }) + `<text x="130" y="74" font-size="40">${E[G[0]]}</text>`, { s: 26 })}<div class="gwpoem"><p>${x.T[G[0]]}</p><p>${x.T[G[1]]}</p></div>`; S.ok(); await x.say(G, { must: 1 }); if (x.dead()) return; x.mo('gd', 'good'); await x.wait(gvAuto() ? 3400 : 300); x.win('w5');
    } }
  ],
  more: [
    ['那個女孩是誰？', '<p>她叫謝道韞（ㄩㄣˋ），是晉朝有名的才女。因為這個故事，後來的人稱讚女生很有文采，就說有「詠絮之才」。原文最後還介紹她是大哥謝無奕的女兒，也是大將軍王凝之的太太。</p>'],
    ['胡兒說得不好嗎？', '<p>有人說，雪有兩種。天氣沒那麼冷的時候，常常先下硬硬的小冰粒，沙沙沙的掉下來，那時候說撒鹽就很像。所以兩個人可能都對。</p>'],
    ['「公大笑樂」是笑誰？', '<p>書上沒有說謝太傅覺得誰贏，只說他笑得很開心。你覺得他比較喜歡哪一個呢？</p>'],
    ['台灣看得到柳絮嗎？', '<p>台灣有柳樹，不過比較少看到滿天的柳絮。可以想想木棉花的棉絮，春天和初夏，也會一團一團在空中飄。</p>'],
    ['給大人：原文出處', '<p>《世說新語・言語》。這裡省略了最後一句：「即公大兄無奕女，左將軍王凝之妻也。」</p>']
  ]
};
