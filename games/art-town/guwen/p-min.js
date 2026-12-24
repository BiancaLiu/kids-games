/* 【guwen/p-min.js】古文好好玩・古詩：憫農（太陽爬到頭頂上、一碗飯要做幾件事） */
const gwNong2 = o => gwMan(Object.assign({ h: 'wrap', s: 1, c: '#8a9a4a', p: '#d9c9a3' }, o));
const gwPdy = (h, o = {}) => gwPic(`${gwBg.day(o.sky || '#bfe6ff')}${o.x0 || ''}${gwBg.land(126)}<path d="M0 152H360V240H0Z" fill="${o.c || '#b98a58'}" ${gwST()}/><path d="M0 172H360M0 194H360M0 216H360" stroke="${o.c2 || '#99703f'}" stroke-width="3"/>${h}`, 360, o.H || 210, o.lab || '稻田');
const gwHoe2 = (x, y, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${gwHoe}</g>`;
/* 一碗飯的六件事 */
const gwRiceS = {
  p: () => gwPdy(`${Array.from({ length: 8 }, (_, i) => gwSeed(20 + i * 28, 200 - i % 2 * 18, 24)).join('')}${gwNong2({ x: 278, y: 200, k: 1.05, a: 'point', flip: 1 })}${gwSeed(230, 144, 22, 0, '#5fae45', 1)}`, { c: '#8fb8c4', c2: '#6f9cab', lab: '插秧' }),
  w: () => gwPdy(`${gwSun(180, 34, 18)}${Array.from({ length: 5 }, (_, i) => gwSeed(28 + i * 46, 200, 46)).join('')}${gwHoe2(240, 204, 30, 1.05)}${gwNong2({ x: 282, y: 204, k: 1.1, a: 'point', flip: 1, f: 'sad' })}<text x="296" y="92" font-size="24">💦</text>`, { lab: '鋤草' }),
  c: () => gwPdy(`${Array.from({ length: 5 }, (_, i) => gwRice(18 + i * 40, 204, 1.3)).join('')}${gwNong2({ x: 292, y: 204, k: 1.1, a: 'hold' })}<g transform="translate(250 150)" ${gwST()}><path d="M0 22V2Q4-22-24-22Q-8-14-10 2Z" fill="#cfd9e2"/><path d="M-5 2V26" stroke-width="7"/></g>`, { c: '#d8c070', c2: '#b59a48', lab: '割稻子' }),
  s: () => gwPdy(`${gwSun(300, 40, 24)}<path d="M24 164H250L272 204H4Z" fill="#e9cf8f" ${gwST()}/><path d="M40 172H238L252 196H24Z" fill="#f2b705" ${gwST(2)}/>${Array.from({ length: 20 }, (_, i) => `<ellipse cx="${44 + i * 47 % 190}" cy="${176 + i * 29 % 17}" rx="4" ry="2.6" fill="#ffe27a" ${gwST(1.4)}/>`).join('')}${gwNong2({ x: 312, y: 206, k: 1, a: 'point', flip: 1 })}`, { c: '#e3c792', c2: '#c9a874', lab: '曬穀子' }),
  h: () => gwPdy(`<g ${gwST()}><path d="M86 150H186L172 206H100Z" fill="#a89f8c"/><ellipse cx="136" cy="150" rx="50" ry="13" fill="#d6cebd"/><ellipse cx="136" cy="152" rx="36" ry="8" fill="#f2b705"/><path d="M136 146V52" stroke-width="20"/><path d="M136 144V54" stroke="#b5753a" stroke-width="13"/></g>${gwNong2({ x: 240, y: 206, k: 1.15, a: 'point', flip: 1 })}`, { c: '#e3c792', c2: '#c9a874', lab: '把硬殼去掉' }),
  k: () => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><path d="M0 178H360V210H0Z" fill="#c9a874" ${gwST()}/><g ${gwST()}><path d="M70 178V116H226V178Z" fill="#b8573f"/><path d="M118 178V146Q148 124 178 146V178Z" fill="#4a3326"/><path d="M92 116Q90 72 148 72Q206 72 204 116Z" fill="#6b5a4a"/><path d="M86 116H210" stroke-width="8"/><path d="M106 74Q148 50 190 74Z" fill="#c98f52"/></g>${gwFlame(148, 176, 1.1)}<path d="M120 46q-10-12 0-22M148 42q-10-12 0-24M176 46q-10-12 0-22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${gwNong2({ x: 286, y: 196, k: 1.15, a: 'point', flip: 1 })}`, 360, 210, '煮飯')
};
GWP.min = {
  k: 'p', t: '憫農', z: 'ㄇㄧㄣˇ ㄋㄨㄥˊ', who: '李紳', when: '唐朝・一千兩百年前',
  T: {
    one: '你吃的每一粒米，是怎麼來的？跟著農夫流一次汗，就知道了。',
    s1: '唐朝有一位詩人，叫做李紳。他看過農夫在田裡工作的樣子。',
    s2: '夏天的中午，太陽好大好大，大家都躲在樹下休息。',
    s3: '可是農夫還在田裡鋤草。鋤，是用鋤頭把雜草挖掉。汗水一滴一滴，掉在泥土上。',
    s4: '李紳很心疼農夫，就寫了這首詩。「憫農」的「憫」，就是心疼、同情。',
    qs: '李紳為什麼心疼農夫？', qsa: '中午好熱，農夫還在田裡工作', qsb: '農夫的鋤頭不見了', qsc: '農夫不喜歡吃飯', ys: '對！太陽那麼大，農夫還是要照顧稻子。', ns: '翻回去看看圖，農夫中午在做什麼？',
    wr: '四句都聽過了！前兩句寫田裡，後兩句寫我們的碗裡。',
    o3: '「日當午」，就是太陽在正中午。用手指把太陽往上推，推到農夫的頭頂上！', y1: '中午到了！太陽在頭頂上，影子變得好短好短，這時候最熱了。', g2: '幫農夫把雜草都鋤掉。看看會發生什麼事？', y2: '你看，汗水滴進泥土裡了。這就是「汗滴禾下土」！',
    q3: '「禾」是什麼呢？', q3a: '稻子的小苗', q3b: '農夫的帽子', q3c: '田裡的青蛙', q3y: '對！「禾」就是稻子。稻子長大，就會有米。', q3n: '「鋤禾」是在稻田裡鋤草。田裡種的是什麼？', w3: '太陽最大的時候，農夫還在田裡。每一棵稻子，都喝過農夫的汗水。',
    o4: '從一棵小苗，變成一碗白飯，要做好幾件事！猜猜看，下一步是什麼？', nx: '下一步要做什麼？', nn: '還沒有喔。看看現在的稻子，先要做什麼？',
    p: '把小苗種到田裡', w: '頂著太陽，把雜草鋤掉', c: '稻子變成金黃色，割下來', s: '鋪在地上，用太陽曬乾', h: '搗一搗，把硬硬的殼去掉', kk: '加水煮成香噴噴的飯',
    do: '按一按，幫忙做！', w4: '一碗飯，要做這麼多事，還要等好幾個月。「粒粒皆辛苦」，每一粒米都很辛苦！',
    o5: '「粒粒皆辛苦」的「皆」，是全部都。這句話在說，碗裡的每一粒飯，都是辛苦種出來的。',
    q1: '學了這首詩，吃飯的時候可以怎麼做？', q1a: '吃多少，拿多少，不浪費', q1b: '拿一大碗，吃不完就倒掉', q1c: '把飯粒拿來丟著玩', q1y: '對！吃得完再拿，就是謝謝農夫最好的方法。', q1n: '想想看，農夫看到會開心，還是會難過？',
    q2: '除了白飯，還有什麼也是農夫辛苦種出來的？', q2a: '青菜和水果', q2b: '石頭和沙子', q2c: '電視和手機', q2y: '對！青菜、水果、地瓜，都是有人在田裡照顧的。', q2n: '哪一種東西，是從田裡長出來的？',
    w5: '下次吃飯，看看碗裡的飯粒，跟種稻子的人說一聲：謝謝你！'
  },
  L: [
    { o: '鋤禾日當午，', z: 'ㄔㄨˊ ㄏㄜˊ ㄖˋ ㄉㄤ ㄨˇ', m: '中午太陽最大的時候，農夫還在田裡鋤草。', w: [['鋤', '用鋤頭把雜草挖掉'], ['禾', '稻子的小苗'], ['日', '太陽'], ['當午', '正在中午的時候']] },
    { o: '汗滴禾下土。', z: 'ㄏㄢˋ ㄉㄧ ㄏㄜˊ ㄒㄧㄚˋ ㄊㄨˇ', m: '汗水一滴一滴，掉在稻子下面的泥土上。', w: [['汗', '汗水'], ['滴', '一滴一滴掉下來'], ['禾下', '稻子的下面'], ['土', '泥土']] },
    { o: '誰知盤中飧，', z: 'ㄕㄟˊ ㄓ ㄆㄢˊ ㄓㄨㄥ ㄙㄨㄣ', m: '有誰知道，我們碗盤裡的飯，', w: [['誰知', '有誰知道'], ['盤中', '盤子裡面'], ['飧', '煮好的飯菜']] },
    { o: '粒粒皆辛苦。', z: 'ㄌㄧˋ ㄌㄧˋ ㄐㄧㄝ ㄒㄧㄣ ㄎㄨˇ', m: '每一粒，都是農夫辛苦種出來的。', w: [['粒粒', '每一粒'], ['皆', '全部都'], ['辛苦', '很累、很用力']] }
  ],
  art: () => gwPdy(`${gwSun(180, 36, 22)}${Array.from({ length: 4 }, (_, i) => gwSeed(24 + i * 44, 200, 46)).join('')}${gwHoe2(214, 202, 30, 1.1)}${gwNong2({ x: 262, y: 204, k: 1.22, a: 'point', flip: 1, f: 'sad' })}<text x="282" y="84" font-size="26">💦</text>${gwBowl(326, 206, .52)}`, { lab: '中午在田裡鋤草的農夫' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPdy(`${Array.from({ length: 5 }, (_, i) => gwSeed(150 + i * 44, 204, 40)).join('')}${gwNong2({ x: 296, y: 168, k: .72 })}${gwMan({ x: 72, y: 200, k: 1.25, h: 'cap', c: '#7d6bb0', b: '#3a3140', a: 'point' })}${gwLab(72, 40, '李紳')}`), 's1'],
      [() => gwPic(`${gwBg.day('#cdeefb')}${gwSun(300, 42, 26)}${gwBg.land(140)}${gwTree(120, 190, 1.75)}${gwMan({ x: 74, y: 202, k: .9, h: 'bun', c: '#5b86c4', a: 'sit', f: 'sleep' })}${gwMan({ x: 168, y: 204, k: .9, h: 'girl', c: '#e08aa0', a: 'sit' })}<text x="96" y="110" font-size="26">💦</text>`), 's2'],
      [() => gwRiceS.w(), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 96, y: 196, k: 1.3, h: 'cap', c: '#7d6bb0', b: '#3a3140', a: 'hold', f: 'sad' })}${gwBowl(262, 186, 1.35, 12)}${gwLab(262, 74, '粒粒皆辛苦', 26, '#c8402f')}`, 360, 210, '李紳看著一碗飯'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '☀️', n: '日當午', o: 'o3', run: async x => {
      const R = [[42, 128], [68, 92], [102, 62], [140, 42], [180, 34]]; let n = 0, wd = 5; const sw = [];
      const pic = () => { const [a, b] = R[Math.min(n, 4)], t = Math.min(n, 4) / 4, hot = `rgb(${191 + 60 * t | 0},${230 - 4 * t | 0},${255 - 60 * t | 0})`; return `<rect width="360" height="240" fill="${hot}"/>${gwCloud(300, 36, .8)}${gwSun(a, b, 22, t === 1 ? '#ff6f3c' : '#ffb13c')}${gwBg.land(140)}<path d="M0 164H360V240H0Z" fill="#b98a58" ${gwST()}/><path d="M0 184H360M0 206H360" stroke="#99703f" stroke-width="3"/>${n < 5 ? `<ellipse cx="${190 + 60 * (1 - t)}" cy="214" rx="${20 + 74 * (1 - t)}" ry="8" fill="#2b2a3a" opacity=".35"/>` : '<ellipse cx="184" cy="216" rx="24" ry="8" fill="#2b2a3a" opacity=".4"/>'}${[34, 84, 262, 306, 346].map(a => gwSeed(a, 204, 42)).join('')}${gwHoe2(146, 214, -30, 1.05)}${gwNong2({ x: 184, y: 214, k: 1.1, a: 'point', flip: 1, f: n < 5 ? 'smile' : 'sad' })}${n >= 5 ? [[58, 214], [112, 210], [234, 216], [284, 216], [326, 214]].slice(0, 5).map(([p, q], i) => (sw.includes(i) ? `<path d="M${p} ${q - 16}Q${p + 7} ${q - 6} ${p} ${q - 2}Q${p - 7} ${q - 6} ${p} ${q - 16}Z" fill="#4fa3c7" ${gwST(2)} class="gwup"/>` : gwT('g' + i, p, q - 8, 23, `<path d="M${p} ${q}q-3-14-11-18M${p} ${q}q0-18 2-26M${p} ${q}q5-14 13-17" fill="none" stroke="#3f7f3a" stroke-width="6" stroke-linecap="round"/>`))).join('') : ''}${sw.length ? '<text x="196" y="106" font-size="26">💦</text>' : ''}`; };
      x.el.innerHTML = `${gwLnB(x, 0)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('⬆ 太陽往上')}<div id="gwQ"></div>`; const D = () => { $('gwC').innerHTML = pic(); }; D();
      await gwPath(x, $('gwC'), R, k => { n = k; D(); }, { r: 40 }); n = 5; $('gwPb').parentNode.remove(); D(); x.ok('y1'); await x.nextBtn('來鋤草 ▶'); x.el.querySelector('.gwln1').outerHTML = gwLnB(x, 1); $('gwC').classList.remove('drag'); x.mo('g2');
      await gwOn(x, $('gwC'), f => { sw.push(+f[1]); gwSfx('poke'); D(); return sw.length >= 5; }, () => $('gwC').querySelector('[data-f]')); x.ok('y2'); await x.nextBtn('考考你 ▶'); await x.ask($('gwQ'), { q: 'q3', o: ['q3a', 'q3b', 'q3c'], y: 'q3y', n: 'q3n' }); x.win('w3');
    } },
    { i: '🍚', n: '一碗飯', o: 'o4', run: async x => {
      const O = [['p', '🌱', '種下去'], ['w', '🌿', '鋤草'], ['c', '🌾', '割稻子'], ['s', '☀️', '曬一曬'], ['h', '🪵', '搗一搗'], ['k', '🔥', '煮飯']], tx = k => (k === 'k' ? 'kk' : k); let n = 0;
      const bar = () => `<div class="gwgot">${O.map(([, e], i) => `<span class="${i < n ? 'ok' : ''}">${i < n ? e : i + 1}</span>`).join('')}</div>`;
      while (n < 6) {
        const [k, e, t] = O[n], prev = n ? gwRiceS[O[n - 1][0]]() : gwPdy(gwNong2({ x: 250, y: 204, k: 1.1 }) + gwSeed(204, 140, 26, 0, '#5fae45', 1), { lab: '空空的田' }), alt = O[n < 5 ? n + 1 + (n < 4 ? rnd(0, 1) : 0) : 3][0];
        x.el.innerHTML = `${bar()}<div id="gwPc">${prev}</div><div id="gwQ"></div>`; if (!n) { await x.say('o4'); if (x.dead()) return; } await x.ask($('gwQ'), { q: 'nx', o: [tx(k), tx(alt)], y: tx(k), n: 'nn' });
        $('gwPc').innerHTML = gwRiceS[k](); $('gwQ').innerHTML = `<div class="gwcap">${x.p('do')}</div><div class="gwact" style="--n:1;margin-top:10px"><button data-f="d"><i>${e}</i>${t}</button></div>`; x.show($('gwPc')); let c = 0; await gwOn(x, $('gwQ'), () => { c++; gwSfx(k === 'h' ? 'crack' : 'poke'); const s = $('gwPc').firstChild; s.classList.remove('gwshk'); void s.getBoundingClientRect(); s.classList.add('gwshk'); return c >= 3; }, () => $('gwQ').querySelector('[data-f]')); n++; S.ok();
      }
      x.el.innerHTML = `${bar()}${gwPic(`<rect width="360" height="190" fill="#f6e3bd"/><path d="M0 160H360V190H0Z" fill="#c9a874" ${gwST()}/>${gwBowl(180, 170, 1.7, 14)}<path d="M150 46q-10-12 0-24M180 42q-10-12 0-24M210 46q-10-12 0-24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`, 360, 190, '一碗白飯')}`; x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('粒粒皆辛苦', 'ㄌㄧˋ ㄌㄧˋ ㄐㄧㄝ ㄒㄧㄣ ㄎㄨˇ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['李紳是誰？', '<p>李紳（772～846）是唐朝詩人，後來也當了大官。〈憫農〉一共有兩首，這是第二首，也是最多人會背的一首。</p>'],
    ['「飧」是什麼字？', '<p>「飧」念ㄙㄨㄣ，是煮好的飯菜，也有晚飯的意思。課本多半寫「飧」，《全唐詩》寫成「餐」，意思差不多。</p>'],
    ['中午影子為什麼變短？', '<p>早上和傍晚，太陽在旁邊斜斜的照，影子很長。中午太陽升到最高，從上面往下照，影子就變短了。你可以在操場上試試看。</p>'],
    ['現在也是用手種稻子嗎？', '<p>現在大部分用機器插秧、割稻，比以前快很多。不過農夫還是要每天看天氣、看水、看有沒有蟲，還是很辛苦。</p>'],
    ['給大人：另一種說法', '<p>也有書把這首詩寫在聶夷中名下。課本和大部分選集都寫李紳。</p>']
  ]
};
