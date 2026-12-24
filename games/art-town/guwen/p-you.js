/* 【guwen/p-you.js】古文好好玩・古詩：遊子吟（一針一針縫衣服、小草和太陽） */
const gwMom = o => gwMan(Object.assign({ h: 'bun', g: '#8a8078', c: '#c77a8f', d: '#fff5' }, o)), gwMeng = o => gwMan(Object.assign({ h: 'cap', c: '#6a8fc0', b: '#3a3140' }, o));
const gwLamp2 = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-44" r="44" fill="#ffd95a" opacity=".3"/><path d="M-16 0H16L10-8H-10ZM-3-8V-28M-14-28H14Q12-18 0-18Q-12-18-14-28Z" fill="#a9713f" ${gwST(2.6)}/></g>${gwFlame(x, y - 30 * k, .6 * k)}`;
const gwRm2 = (h, o = {}) => gwPic(`<rect width="360" height="210" fill="${o.c || '#6a5a7a'}"/><path d="M0 172H360V210H0Z" fill="#8a6a4a" ${gwST()}/>${h}`, 360, 210, o.lab || '晚上的房間');
GWP.you = {
  k: 'p', t: '遊子吟', z: 'ㄧㄡˊ ㄗˇ ㄧㄣˊ', who: '孟郊', when: '唐朝・一千兩百年前',
  T: {
    one: '要出遠門了，媽媽半夜還在縫衣服，一針，一針，又一針。',
    s1: '唐朝有一位詩人，叫做孟郊。他家裡很窮，考了好多次試，快五十歲才考上。',
    s2: '後來，他當了一個小小的官，終於可以把媽媽接過來一起住。',
    s3: '他想起以前每次要出遠門，媽媽都會坐在燈下，幫他縫衣服。',
    s4: '他覺得媽媽對他太好了，就寫下這首詩。「遊子」，是離開家出遠門的孩子。「吟」，就是詩歌。',
    qs: '孟郊想起了什麼事？', qsa: '媽媽在燈下幫他縫衣服', qsb: '和朋友去釣魚', qsc: '考試考了一百分', ys: '對！一件衣服，讓他記了好久好久。', ns: '翻回去看看圖，媽媽坐在燈下做什麼？',
    wr: '六句都聽過了！這首詩有六句，不是四句，所以不是絕句。',
    o3: '「臨行密密縫」，要出門以前，把衣服縫得密密的。拿著針，沿著白線縫縫看！', y1: '衣服的下面縫好了！', g2: '袖子也破了一個洞，幫忙縫起來。', y2: '縫好了！縫得密密的，衣服就不容易破。', q3: '媽媽為什麼要縫得密密的？', q3a: '怕孩子很久才回來，衣服要耐穿', q3b: '因為針線太多了', q3c: '因為她在比賽', q3y: '對！「意恐遲遲歸」，她擔心孩子很晚很晚才能回家。', q3n: '看看詩的第四句：意恐遲遲歸。媽媽在擔心什麼？', w3: '媽媽沒有說「我愛你」，她把愛縫進衣服裡了。',
    o4: '「寸草」是小小的草，「春暉」是春天的陽光。按太陽，看看會發生什麼事！', a1: '煮飯給你吃。', a2: '生病的時候照顧你。', a3: '下雨天送傘給你。', a4: '陪你寫功課。', a5: '晚上幫你蓋被子。', a6: '聽你說今天的事。', gy: '小草長大了！陽光一直照，從來沒有跟小草要過什麼。', q4: '詩裡的「寸草」和「春暉」，說的是誰？', q4a: '寸草是孩子，春暉是照顧他的人', q4b: '寸草是媽媽，春暉是衣服', q4c: '寸草是針，春暉是線', q4y: '對！照顧我們的人，就像溫暖的太陽。', q4n: '誰一直給溫暖？誰一天一天長大？', g5: '小草也想對太陽好。選三件你做得到的事！', h1: '說謝謝', h2: '自己收玩具', h3: '幫忙擺碗筷', h4: '抱一抱他', h5: '畫一張卡片', h6: '幫忙倒水', w4: '陽光那麼大，小草那麼小，永遠還不完。可是只要你有心，太陽就會很開心。',
    o5: '「春暉」這個詞，現在還在用，常常拿來說媽媽的愛。照顧你的人，可能是媽媽、爸爸、爺爺、奶奶，或是別的家人。',
    q1: '「意恐遲遲歸」的「恐」，是什麼意思？', q1a: '擔心、害怕', q1b: '恐龍', q1c: '開心', q1y: '對！擔心孩子很晚才回來。', q1n: '媽媽心裡放不下孩子，這是什麼心情？',
    q2: '哪一件事，也像「臨行密密縫」？', q2a: '要去校外教學，家人幫你檢查書包', q2b: '自己去買冰淇淋', q2c: '在學校打躲避球', q2y: '對！怕你少帶東西，跟媽媽縫衣服是一樣的心情。', q2n: '哪一件事，是出門以前，家人在擔心你？',
    w5: '今天就對照顧你的人說一聲：謝謝你！'
  },
  L: [
    { o: '慈母手中線，', z: 'ㄘˊ ㄇㄨˇ ㄕㄡˇ ㄓㄨㄥ ㄒㄧㄢˋ', m: '慈愛的媽媽，手裡拿著針線，', w: [['慈母', '很愛孩子的媽媽'], ['手中', '手裡面'], ['線', '縫衣服的線']] },
    { o: '遊子身上衣。', z: 'ㄧㄡˊ ㄗˇ ㄕㄣ ㄕㄤˋ ㄧ', m: '縫的是要出遠門的孩子，身上穿的衣服。', w: [['遊子', '離開家出遠門的孩子'], ['身上', ''], ['衣', '衣服']] },
    { o: '臨行密密縫，', z: 'ㄌㄧㄣˊ ㄒㄧㄥˊ ㄇㄧˋ ㄇㄧˋ ㄈㄥˊ', m: '快要出門了，她一針一針，縫得密密的，', w: [['臨行', '快要出門的時候'], ['密密', '一針靠著一針，很緊很密'], ['縫', '用針線把衣服接起來']] },
    { o: '意恐遲遲歸。', z: 'ㄧˋ ㄎㄨㄥˇ ㄔˊ ㄔˊ ㄍㄨㄟ', m: '心裡擔心孩子很晚很晚才能回來。', w: [['意', '心裡'], ['恐', '擔心、害怕'], ['遲遲', '很晚很晚'], ['歸', '回家']] },
    { o: '誰言寸草心，', z: 'ㄕㄟˊ ㄧㄢˊ ㄘㄨㄣˋ ㄘㄠˇ ㄒㄧㄣ', m: '誰敢說，像小草一樣小小的心意，', w: [['誰言', '誰敢說'], ['寸草', '小小的草'], ['心', '心意']] },
    { o: '報得三春暉。', z: 'ㄅㄠˋ ㄉㄜˊ ㄙㄢ ㄔㄨㄣ ㄏㄨㄟ', m: '能夠報答像春天的陽光一樣的母愛呢？', w: [['報得', '能夠報答'], ['三春', '整個春天'], ['暉', '陽光']] }
  ],
  art: () => gwRm2(`${gwLamp2(270, 172, 1.2)}${gwMom({ x: 140, y: 196, k: 1.3, a: 'sit' })}<path d="M106 160Q140 146 186 164L198 196H96Z" fill="#6a8fc0" ${gwST()}/><path d="M170 150L214 112" ${gwST(3)}/>`, { lab: '媽媽在燈下縫衣服' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMeng({ x: 100, y: 196, k: 1.3, a: 'hold', f: 'sad' })}<g transform="translate(256 178)" ${gwST()}><path d="M-62-30H62V-20H-62Z" fill="#a9713f"/><path d="M-50-20V14M50-20V14" stroke-width="9"/>${[0, 1, 2, 3].map(i => `<path d="M${-34 + i % 2 * 4} ${-34 - i * 13}h64v12h-64z" fill="${['#5b86c4', '#c8703a', '#6aa88a', '#e0a63a'][i]}"/>`).join('')}</g>${gwLab(100, 36, '孟郊')}`, 360, 210, '孟郊在讀書'), 's1'],
      [() => gwPic(`${gwBg.day()}${gwBg.land(146)}${gwHouse(270, 192, 1.35)}${gwMeng({ x: 134, y: 202, k: 1.05, a: 'point', f: 'laugh' })}${gwMom({ x: 66, y: 202, k: 1, f: 'laugh', a: 'hold' })}`), 's2'],
      [() => gwRm2(`${gwLamp2(286, 172, 1.2)}${gwMom({ x: 170, y: 196, k: 1.25, a: 'sit' })}<path d="M138 162Q170 148 214 166L226 196H128Z" fill="#6a8fc0" ${gwST()}/><path d="M200 152L242 118" ${gwST(3)}/>${gwMeng({ x: 58, y: 198, k: .95, a: 'hold' })}`), 's3'],
      [() => gwPic(`${gwBg.day('#ffe9c2')}${gwSun(290, 46, 24)}${gwBg.land(146)}<path d="M150 214Q230 186 220 170T300 146" fill="none" stroke="#efe2c0" stroke-width="18" stroke-linecap="round"/>${gwMeng({ x: 250, y: 178, k: .72, a: 'up', flip: 1 })}${gwMom({ x: 90, y: 202, k: 1.1, a: 'up' })}${gwLab(268, 78, '遊子', 22)}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🪡', n: '密密縫', o: 'o3', run: async x => {
      const A = Array.from({ length: 9 }, (_, i) => [96 + i * 21, 200 + Math.sin(i / 8 * Math.PI) * 8]), B = Array.from({ length: 6 }, (_, i) => [258 + i * 11, 96 + i * 13]); let a = 0, b = 0, st = 0;
      const sti = (R, n) => R.slice(1, n).map(([p, q], i) => { const [u, v] = R[i], dx = (p - u) * .28, dy = (q - v) * .28; return `<path d="M${u + dx} ${v + dy}L${p - dx} ${q - dy}" stroke="#ffe27a" stroke-width="6" stroke-linecap="round"/>`; }).join('');
      const pic = () => { const R = st ? B : A, n = st ? b : a, [p, q] = R[Math.min(n, R.length - 1)]; return `<rect width="360" height="240" fill="#e9d3a6"/>${Array.from({ length: 7 }, (_, j) => `<path d="M0 ${20 + j * 34}H360" stroke="#d9bf8a" stroke-width="2"/>`).join('')}<g ${gwST(4)}><path d="M138 34L78 58L18 150L58 176L96 122V212Q180 226 264 212V122L302 176L342 150L282 58L222 34Q180 60 138 34Z" fill="#6a8fc0"/><path d="M138 34L180 96L222 34M180 96V216" fill="none"/></g><path d="M96 146H264V160H96Z" fill="#fff3d6" ${gwST()}/><path d="M${A.map(r => r.join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 7"/>${st ? `<path d="M${B[0].join(' ')}Q306 106 ${B[5].join(' ')}Q276 146 ${B[0].join(' ')}Z" fill="${b > 5 ? '#6a8fc0' : '#e9d3a6'}" ${gwST(b > 5 ? 0 : 3)}/><path d="M${B.map(r => r.join(' ')).join('L')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 7"/>` : ''}${sti(A, a)}${sti(B, b)}${n < R.length ? `<g transform="translate(${p} ${q}) rotate(38)"><path d="M0 0L7-50L-3-50Z" fill="#e6edf3" ${gwST(2.4)}/><path d="M2-46Q30-70 54-40" fill="none" stroke="#ffe27a" stroke-width="4"/></g><circle cx="${p}" cy="${q}" r="13" fill="none" stroke="#c8402f" stroke-width="4" class="gwping"/>` : ''}`; };
      x.el.innerHTML = `${gwLnB(x, 2)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC" role="img" aria-label="一件衣服"></svg>${gwPb('🪡 縫一針')}<div id="gwQ"></div>`; const D = () => { $('gwC').innerHTML = pic(); }; D();
      await gwPath(x, $('gwC'), A, n => { a = n; D(); }, { r: 32 }); x.ok('y1'); await x.nextBtn('縫袖子 ▶'); st = 1; D(); x.mo('g2'); await gwPath(x, $('gwC'), B, n => { b = n; D(); }, { r: 30 }); $('gwPb').parentNode.remove(); x.ok('y2'); await x.nextBtn('想一想 ▶'); await x.ask($('gwQ'), { q: 'q3', o: ['q3a', 'q3b', 'q3c'], y: 'q3y', n: 'q3n' }); x.win('w3');
    } },
    { i: '🌱', n: '小草和太陽', o: 'o4', run: async x => {
      let n = 0, back = []; const IC = ['', '🍚', '🤒', '☂️', '📖', '🛏️', '👂'], HI = { h1: '💬', h2: '🧸', h3: '🥢', h4: '🤗', h5: '💌', h6: '🥛' };
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="太陽和小草">${gwBg.day('#cdeefb')}<g data-f="s" class="gwtap"><circle cx="86" cy="66" r="58" fill="transparent"/>${Array.from({ length: 12 }, (_, i) => `<path d="M86 ${20 - (n % 2) * 4}v-14" stroke="#ff9a3c" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 30} 86 66)"/>`).join('')}${gwSun(86, 66, 33, '#ffb13c')}<circle cx="75" cy="62" r="3.6" fill="${GI}"/><circle cx="97" cy="62" r="3.6" fill="${GI}"/><path d="M74 74q12 11 24 0" fill="none" ${gwST()}/></g>${n && !back.length ? `<path d="M124 96L226 168M132 84L244 150M114 106L206 176" stroke="#ffe27a" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 12" class="gwfade"/>` : ''}${gwBg.land(180)}${gwSeed(264, 190, 18 + n * 13, 0, '#5fae45')}${n > 5 ? `${gwFl(264, 92, 1.5)}<circle cx="256" cy="140" r="0"/>` : ''}${back.map((k, i) => `<text x="${222 - i * 42}" y="${132 - i * 22}" font-size="30" class="gwup">${HI[k]}</text>`).join('')}</svg>`;
      x.el.innerHTML = `${gwLnB(x, [4, 5])}<div id="gwPc">${pic()}</div><div id="gwQ"></div>`; const D = () => { $('gwPc').innerHTML = pic(); };
      await gwOn(x, $('gwPc'), () => { if (n >= 6) return; n++; beep([[360 + n * 50, .12]]); D(); $('gwQ').innerHTML = `<div class="gwcap gwfade"><p>${IC[n]} ${x.T['a' + n]} ${x.btn('a' + n)}</p></div>`; x.say('a' + n); return n >= 6; }, () => $('gwPc').querySelector('[data-f]'));
      await x.wait(gvAuto() ? 1800 : 200); x.mo('gy', 'good'); await x.nextBtn('想一想 ▶'); $('gwQ').innerHTML = ''; await x.ask($('gwQ'), { q: 'q4', o: ['q4a', 'q4b', 'q4c'], y: 'q4y', n: 'q4n' }); await x.nextBtn('換小草了 ▶');
      x.mo('g5'); $('gwQ').innerHTML = `<div class="gwact" style="--n:3">${Object.keys(HI).map(k => `<button data-f="${k}"><i>${HI[k]}</i>${x.T[k]}</button>`).join('')}</div>`; x.show($('gwPc')); await gwOn(x, $('gwQ'), (f, b) => { if (back.includes(f)) return; back.push(f); b.classList.add('ok'); b.disabled = true; S.ok(); D(); x.say(f); return back.length >= 3; }, () => $('gwQ').querySelector('button:not(:disabled)')); await x.wait(gvAuto() ? 1200 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('春暉', 'ㄔㄨㄣ ㄏㄨㄟ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['孟郊是誰？', '<p>孟郊（751～814）是唐朝詩人，字東野。他一生過得很苦，寫的詩也常常說到窮和冷。這首詩是他接媽媽來一起住的時候寫的。</p>'],
    ['「三春」是三個春天嗎？', '<p>不是。古人把春天的三個月叫做孟春、仲春、季春，合起來就是「三春」，也就是整個春天。</p>'],
    ['「縫」有兩個念法？', '<p>念ㄈㄥˊ，是用針線縫。念ㄈㄥˋ，是細細的空隙，像「門縫」「裂縫」。</p>'],
    ['為什麼不直接說媽媽好偉大？', '<p>孟郊只寫了一件小事：媽媽在縫衣服。讀的人自己就感覺到了。寫一件看得見的小事，常常比說很多大道理更感動人。</p>']
  ]
};
