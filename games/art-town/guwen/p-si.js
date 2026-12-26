/* 【guwen/p-si.js】古文好好玩・古詩：相思（撿紅豆、串一條手鍊） */
const gwDou = (x, y, k = 1, n = 9) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 0Q-4-34-8-56H6Q4-30 10 0Z" fill="#8a5b3a" ${gwST()}/>${[[-36, -76, 26], [34, -78, 26], [0, -104, 30], [0, -68, 26]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#5fae6a" ${gwST()}/>`).join('')}<circle cy="-80" r="28" fill="#5fae6a"/>${[[-40, -74], [-26, -92], [-8, -112], [12, -100], [30, -86], [44, -72], [8, -72], [-12, -64], [24, -62]].slice(0, n).map(([a, b], i) => `<g transform="translate(${a} ${b}) rotate(${i * 37 % 60 - 30})"><path d="M-10-3Q0-10 10-3Q12 4 0 6Q-12 4-10-3Z" fill="#c9a05a" ${gwST(1.8)}/><circle cx="-4" cy="-1" r="3" fill="#d9322a"/><circle cx="4" cy="-1" r="3" fill="#d9322a"/></g>`).join('')}</g>`;
const gwSiS = (h, o = {}) => gwPic(`<rect width="360" height="240" fill="#dff0d8"/>${gwCloud(60, 34, .9)}${gwMt(300, 142, 100, 60, '#a5c4a0')}${gwBg.land(140, '#b5dc86')}${o.t === 0 ? '' : gwDou(o.tx || 270, 176, o.tk || 1.1)}${h}`, 360, 210, o.lab || '南方的紅豆樹');
GWP.si = {
  k: 'p', t: '相思', z: 'ㄒㄧㄤ ㄙ', who: '王維', when: '唐朝・一千兩百多年前',
  T: {
    one: '小小的一顆紅豆，裡面裝著好大好大的想念。',
    s1: '還記得過節會想家的王維嗎？他有一位好朋友，要到很遠很遠的南方去。',
    s2: '南方的天氣很溫暖，有一種樹，會長出紅紅亮亮的豆子，像小小的愛心。大家叫它「紅豆」，也叫「相思豆」。',
    s3: '「相思」就是互相想念。古時候的人，會把紅豆送給想念的人，意思是：我在想你喔。',
    s4: '王維不能跟朋友一起去，就寫了這首詩說：你到了那裡，記得多摘一些紅豆，看到它，就會想到我。',
    qs: '王維為什麼請朋友多摘紅豆？', qsa: '看到紅豆，就會想到朋友', qsb: '他想煮紅豆湯', qsc: '他想賣很多錢', ys: '對！紅豆代表「我想你」。', ns: '翻回去聽聽看，送紅豆是什麼意思？',
    wr: '這首詩裡沒有寫「我」和「你」見面，可是滿滿的都是想念。',
    o3: '紅豆樹下掉了好多豆子！把紅紅的相思豆撿起來，撿滿八顆。', no3: '這顆不是紅豆喔，找紅色的。', h4: '撿到四顆了，再找一找。', w3: '「采擷」就是摘下來、撿起來。你也采擷了好多紅豆！',
    o4: '把紅豆一顆一顆串起來，做成一條手鍊。沿著虛線串一圈！', y4: '手鍊做好了，好漂亮！', g4: '你想把它送給誰呢？選一個人。', r1: '家人收到了，一定會緊緊抱住你。', r2: '阿公阿嬤會每天戴在手上，跟大家說是你做的。', r3: '好朋友看到它，就會想到跟你一起玩的時候。', r4: '老師會好高興，知道你把他放在心裡。', w4: '東西小小的沒關係，心意大大的，就是最好的禮物。',
    o5: '「此物最相思」的「此物」是「這個東西」，就是紅豆。',
    p1: '哪一個東西也可以代表「我想你」？', p1a: '自己畫的一張卡片', p1b: '用過的衛生紙', p1c: '別人掉的東西', p1y: '對！自己做的，最有心意。', p1n: '想想看，收到哪一個，心裡會暖暖的？',
    p2: '「願君多采擷」的「君」，是說誰？', p2a: '你，王維的朋友', p2b: '國王', p2c: '一棵樹', p2y: '對！「君」在這裡是「您」，對朋友很有禮貌的說法。', p2n: '王維在跟誰說話？',
    w5: '想念一個人，可以說出來、寫下來，也可以做一個小東西送給他。'
  },
  L: [
    { o: '紅豆生南國，', z: 'ㄏㄨㄥˊ ㄉㄡˋ ㄕㄥ ㄋㄢˊ ㄍㄨㄛˊ', m: '紅豆長在溫暖的南方，', w: [['紅豆', '相思豆，紅紅亮亮的種子'], ['生', '生長'], ['南國', '南方']] },
    { o: '春來發幾枝？', z: 'ㄔㄨㄣ ㄌㄞˊ ㄈㄚ ㄐㄧˇ ㄓ', m: '春天來了，不知道長出幾根新的樹枝呢？', w: [['春來', '春天來了'], ['發', '長出來'], ['幾枝', '幾根樹枝']] },
    { o: '願君多采擷，', z: 'ㄩㄢˋ ㄐㄩㄣ ㄉㄨㄛ ㄘㄞˇ ㄐㄧㄝˊ', m: '希望你多摘一些，', w: [['願', '希望'], ['君', '你，有禮貌的說法'], ['多', ''], ['采擷', '摘下來']] },
    { o: '此物最相思。', z: 'ㄘˇ ㄨˋ ㄗㄨㄟˋ ㄒㄧㄤ ㄙ', m: '這個小東西，最能代表互相想念的心。', w: [['此物', '這個東西，就是紅豆'], ['最', ''], ['相思', '互相想念']] }
  ],
  art: () => gwSiS(`${gwWWei({ x: 104, y: 204, k: 1.15, a: 'hold' })}${gwBean(98, 158, 9)}${gwBean(116, 158, 9)}`, { lab: '王維和紅豆樹' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwSiS(`<path d="M40 214Q160 180 360 176" fill="none" stroke="#efe2c0" stroke-width="22" stroke-linecap="round"/>${gwWWei({ x: 92, y: 202, k: 1.1, a: 'up' })}${gwMan({ x: 226, y: 200, k: 1.05, h: 'cap', c: '#c98a3a', b: '#3a3140', a: 'up' })}${gwLab(92, 60, '王維', 22)}${gwLab(230, 64, '好朋友', 22)}`, { t: 0 }), 's1'],
      [() => gwSiS(`${[[60, 176], [84, 190], [112, 180], [134, 196]].map(([a, b]) => gwBean(a, b, 11)).join('')}`, { tx: 236, tk: 1.4 }), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#ffe9ee"/><path d="M0 176H360V214H0Z" fill="#e3c792" ${gwST()}/>${gwMan({ x: 90, y: 198, k: 1.15, h: 'girl', c: '#e08aa0', a: 'point', f: 'laugh' })}${gwMan({ x: 274, y: 198, k: 1.15, h: 'bun', c: '#5b86c4', a: 'hold', f: 'laugh' })}${gwBean(168, 116, 15)}${gwBean(196, 104, 15)}<path d="M180 72q-20-28-34-8q-6 18 34 38q40-20 34-38q-14-20-34 8z" fill="#ff8fa0" ${gwST()}/>`, 360, 210, '送紅豆給想念的人'), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 172H360V214H0Z" fill="#a9713f" ${gwST()}/>${gwWWei({ x: 86, y: 196, k: 1.2, a: 'point' })}<path d="M170 96H316V170H170Z" fill="#fffaf0" ${gwST()}/>${[190, 214, 238, 262].map(a => `<path d="M${a} 108V156" ${gwST(3)}/>`).join('')}${gwBean(290, 124, 9)}${gwBean(296, 146, 9)}<path d="M146 60L164 104" ${gwST(7)}/><path d="M146 60L164 104" stroke="#d9a05b" stroke-width="3"/>`, 360, 210, '王維寫詩'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🫘', n: '撿紅豆', o: 'o3', run: async x => {
      const N = 15, C = gwShuf(['r', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'g', 'y', 'b', 'g', 'y', 'b', 'w']), K = { r: '#d9322a', g: '#6fae4a', y: '#e8c23a', b: '#5a4a42', w: '#fff6e0' }, on = new Set(), at = i => [44 + (i % 5) * 68, 96 + (i / 5 | 0) * 50 + (i % 2) * 8];
      const pic = () => `<svg viewBox="0 0 360 236" class="gwpic" role="img" aria-label="樹下有各種顏色的豆子"><rect width="360" height="240" fill="#b5dc86"/><path d="M-4 40Q180 26 364 40V-4H-4Z" fill="#dff0d8" ${gwST()}/>${gwDou(70, 74, .6)}${gwDou(290, 74, .6)}${Array.from({ length: N }, (_, i) => (on.has(i) ? '' : gwT(i, ...at(i), 25, gwBean(...at(i), 14, K[C[i]])))).join('')}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div>'; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = `<span class="${on.size >= 8 ? 'ok' : ''}">❤️ ${on.size}／8</span>`; }; D(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (C[i] !== 'r') return void x.no('no3'); on.add(i); beep([[320 + on.size * 40, .1]]); D(); if (on.size === 4) x.mo('h4'); return on.size >= 8; }, w => $('gwPc').querySelector(`[data-f="${C.findIndex((c, i) => (w ? c !== 'r' : c === 'r' && !on.has(i)))}"]`)); await x.rest(200); x.win('w3');
    } },
    { i: '📿', n: '串手鍊', o: 'o4', run: async x => {
      const R = Array.from({ length: 12 }, (_, i) => [180 + 104 * Math.sin(i / 12 * 2 * Math.PI), 116 - 78 * Math.cos(i / 12 * 2 * Math.PI)]); let n = 0;
      const pic = () => `<rect width="360" height="240" fill="#ffe9ee"/><ellipse cx="180" cy="116" rx="104" ry="78" fill="none" stroke="#b98a68" stroke-width="4" ${n < 12 ? 'stroke-dasharray="7 9"' : ''}/>${R.slice(0, n).map(([a, b], i) => gwBean(a, b, 15, i % 3 === 2 ? '#fff6e0' : '#d9322a')).join('')}${n < 12 ? `<circle cx="${R[n][0]}" cy="${R[n][1]}" r="17" fill="#ffd23f" opacity=".7" class="gwping"/>` : `<path d="M180 104q-18-26-32-8q-6 18 32 36q38-18 32-36q-14-18-32 8z" fill="#ff8fa0" ${gwST()} class="gwfound"/>`}`;
      x.el.innerHTML = `<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('📿 串一顆')}<div id="gwQ"></div>`; const D = () => { $('gwC').innerHTML = pic(); }; D(); await gwPath(x, $('gwC'), R, k => { n = k; D(); }, { r: 34 }); $('gwPb').parentNode.remove(); x.ok('y4'); await x.rest(300); x.mo('g4');
      $('gwQ').innerHTML = '<div class="gwact" style="--n:2"><button data-f="r1"><i>👨‍👩‍👧</i>爸爸媽媽</button><button data-f="r2"><i>👵</i>阿公阿嬤</button><button data-f="r3"><i>🧒</i>好朋友</button><button data-f="r4"><i>👩‍🏫</i>老師</button></div>'; x.show($('gwQ')); const f = await gwOn(x, $('gwQ'), (f, b) => { b.classList.add('ok'); return true; }, () => $('gwQ').querySelector('button')); $('gwQ').querySelectorAll('button').forEach(b => (b.disabled = true)); x.ok(f); await x.rest(300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('此物最相思', 'ㄘˇ ㄨˋ ㄗㄨㄟˋ ㄒㄧㄤ ㄙ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['這個紅豆可以吃嗎？', '<p>不可以！詩裡的紅豆是相思豆，是樹的種子，跟煮紅豆湯的紅豆不一樣。有一種很像的「雞母珠」有很強的毒，撿到不認識的豆子，千萬不要放進嘴巴。</p>'],
    ['為什麼有的書不一樣？', '<p>這首詩有好幾個版本，像「秋來發故枝」、「勸君休采擷」。我們用的是大家最熟的這一個。</p>'],
    ['這首詩真的有人唱嗎？', '<p>有。唐朝有名的歌手李龜年，就唱過這首詩，聽的人都很感動。</p>'],
    ['「擷」怎麼念？', '<p>字典念ㄐㄧㄝˊ，也可以念ㄒㄧㄝˊ，意思是摘取。</p>']
  ]
};
