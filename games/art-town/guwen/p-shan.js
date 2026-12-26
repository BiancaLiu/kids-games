/* 【guwen/p-shan.js】古文好好玩・古詩：山行（沿著石頭小路上山、把楓葉變紅） */
const gwDuM = o => gwMan(Object.assign({ h: 'cap', c: '#5b86c4', b: '#3a3140' }, o));
const gwFeng = (h, o = {}) => gwPic(`<rect width="360" height="240" fill="#f7e6cf"/>${gwCloud(70, 44, 1)}${gwMt(110, 160, 140, 130, '#a9b8a0')}${gwMt(290, 160, 120, 110, '#bcc7a8')}${gwBg.land(156, '#d9b86a')}${o.t === 0 ? '' : `${gwMaple(40, 176, .8)}${gwMaple(316, 178, .95)}${gwMaple(262, 166, .7)}`}${h}`, 360, 210, o.lab || '秋天的山');
/* 馬車 */
const gwCart = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${gwHorse({ x: 78, y: 0, k: .72 })}<path d="M10-26H70" ${gwST(5)}/><g ${gwST()}><path d="M-44-24H26V-52H-44Z" fill="#a9713f"/><path d="M-40-52V-92M22-52V-92" stroke-width="5"/><path d="M-54-88Q-10-112 36-88Z" fill="#c8402f"/><circle cx="-10" cy="-16" r="20" fill="#e3c792"/><circle cx="-10" cy="-16" r="4" fill="${GI}"/><path d="M-10-36V4M-30-16H10M-24-30L4-2M4-30L-24-2" stroke-width="2.4"/></g></g>`;
GWP.shan = {
  k: 'p', t: '山行', z: 'ㄕㄢ ㄒㄧㄥˊ', who: '杜牧', when: '唐朝・一千一百多年前',
  T: {
    one: '秋天的葉子，比春天的花還要紅！他趕快叫馬車停下來。',
    s1: '唐朝有一位詩人叫做杜牧。秋天的時候，他坐著馬車，到山裡面玩。',
    s2: '一條小小的石頭路，彎彎斜斜的，一直往山上走。山上好冷了，沒有什麼人。',
    s3: '抬頭一看，好高的地方，白雲飄來飄去。咦，白雲裡面，還有幾間小房子！',
    s4: '走到一片楓樹林，太陽快下山了，葉子紅得像著火一樣。杜牧大喊：停車！停車！我要看楓葉！',
    qs: '杜牧為什麼要把車停下來？', qsa: '他想看漂亮的楓葉', qsb: '馬走不動了', qsc: '車子壞掉了', ys: '對！太漂亮了，捨不得走。', ns: '翻回去看看，他在最後看到了什麼？',
    wr: '先看路，再看雲，最後停在楓樹林。好像跟著他走了一次。',
    o3: '跟著杜牧上山去！沿著斜斜的石頭小路，一直走到白雲裡的房子。', m1: '路好彎好斜喔，慢慢走。', y3: '到了！原來白雲裡面真的有人住。', w3: '路又遠又斜，就是「遠上寒山石徑斜」。',
    o4: '秋天來了，天氣變冷，還會下霜。點一點楓葉，讓它們變紅！', h4: '好漂亮，再把其他的也變紅。', y4: '整棵樹都紅了！', q4: '「霜葉紅於二月花」的「於」，在這裡是什麼意思？', q4a: '比', q4b: '在', q4c: '沒有', q4y: '對！下過霜的楓葉，比二月的花還要紅。', q4n: '把楓葉和二月的花放在一起，在比什麼？', w4: '大家都說春天的花最美，杜牧卻說秋天的葉子更美。他看到了別人沒注意到的漂亮。',
    o5: '「停車坐愛楓林晚」的「坐」，不是坐下，是「因為」。',
    p1: '「停車坐愛楓林晚」是什麼意思？', p1a: '停下車，是因為喜歡傍晚的楓林', p1b: '停下車，坐在楓林裡睡覺', p1c: '坐在車上，不想下來', p1y: '對！「坐」在這裡是因為。', p1n: '「坐」在這裡不是坐下喔。他為什麼要停車？',
    p2: '山上的天氣怎麼樣？', p2a: '有一點冷，是秋天', p2b: '好熱，是夏天', p2c: '開滿桃花，是春天', p2y: '對！「寒山」就是冷冷的山，葉子也被霜染紅了。', p2n: '找找看詩裡的「寒」和「霜」，是什麼天氣？',
    w5: '出去玩的時候，如果看到很漂亮的東西，也可以停下來，多看一會兒。'
  },
  L: [
    { o: '遠上寒山石徑斜，', z: 'ㄩㄢˇ ㄕㄤˋ ㄏㄢˊ ㄕㄢ ㄕˊ ㄐㄧㄥˋ ㄒㄧㄝˊ', m: '一條斜斜的石頭小路，彎到遠遠的、冷冷的山上，', w: [['遠上', '往遠遠的地方上去'], ['寒山', '秋天冷冷的山'], ['石徑', '石頭鋪的小路'], ['斜', '歪歪斜斜，不是直的']] },
    { o: '白雲生處有人家。', z: 'ㄅㄞˊ ㄩㄣˊ ㄕㄥ ㄔㄨˋ ㄧㄡˇ ㄖㄣˊ ㄐㄧㄚ', m: '在白雲飄出來的地方，還有幾戶人家。', w: [['白雲', ''], ['生處', '生出來的地方'], ['有', ''], ['人家', '有人住的房子']] },
    { o: '停車坐愛楓林晚，', z: 'ㄊㄧㄥˊ ㄔㄜ ㄗㄨㄛˋ ㄞˋ ㄈㄥ ㄌㄧㄣˊ ㄨㄢˇ', m: '我停下車，是因為喜歡傍晚的楓樹林，', w: [['停車', '把車停下來'], ['坐', '因為'], ['愛', '喜歡'], ['楓林', '楓樹林'], ['晚', '傍晚']] },
    { o: '霜葉紅於二月花。', z: 'ㄕㄨㄤ ㄧㄝˋ ㄏㄨㄥˊ ㄩˊ ㄦˋ ㄩㄝˋ ㄏㄨㄚ', m: '下過霜的楓葉，比二月的花還要紅。', w: [['霜葉', '下過霜的葉子'], ['紅於', '比什麼還要紅'], ['二月花', '春天二月開的花']] }
  ],
  art: () => gwFeng(`${gwCart(130, 200, .92)}${gwDuM({ x: 262, y: 206, k: .88, a: 'up', f: 'laugh' })}`, { lab: '杜牧停下馬車看楓葉' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwFeng(`<g>${gwCart(150, 200, 1.05)}${gwDuM({ x: 140, y: 172, k: .56, a: 'sit' })}</g>${gwLab(180, 46, '杜牧', 22)}`), 's1'],
      [() => gwFeng(`<path d="M60 214Q200 196 190 160T120 118T150 74T118 44" fill="none" ${gwST(20)}/><path d="M60 214Q200 196 190 160T120 118T150 74T118 44" fill="none" stroke="#d9cdb4" stroke-width="14" stroke-linecap="round" stroke-dasharray="12 4"/>${gwDuM({ x: 236, y: 206, k: 1, a: 'point', flip: 1 })}`, { t: 0 }), 's2'],
      [() => gwPic(`<rect width="360" height="240" fill="#cfe6fb"/>${gwMt(180, 214, 190, 190, '#a9b8a0')}${gwHouse(150, 104, .5)}${gwHouse(214, 98, .56, { c: '#8a6b5a' })}${gwCloud(100, 110, 1.7)}${gwCloud(190, 122, 1.6)}${gwCloud(276, 108, 1.5)}${gwCloud(230, 60, 1)}${gwDuM({ x: 50, y: 208, k: .8, a: 'point', f: 'wow' })}`, 360, 210, '白雲裡的房子'), 's3'],
      [() => gwFeng(`<rect width="360" height="240" fill="#ff9a3c" opacity=".14"/>${gwSun(196, 96, 20, '#ff6f3c')}${gwMaple(116, 172, .9)}${gwMaple(180, 164, .7)}${gwDuM({ x: 214, y: 206, k: 1.05, a: 'up', f: 'laugh' })}${gwSay2(214, 66, 124, '停車！停車！', { s: 19 })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '⛰️', n: '走上山', o: 'o3', run: async x => {
      const R = [[52, 206], [104, 196], [158, 190], [206, 176], [224, 152], [188, 136], [140, 128], [122, 106], [152, 90], [196, 84], [220, 66], [196, 48]]; let n = 0;
      const pic = () => { const q = R[Math.max(0, n - 1)], d = R.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(''); return `<rect width="360" height="240" fill="#f7e6cf"/>${gwMt(176, 240, 210, 222, '#a9b8a0')}${gwMaple(300, 218, .8)}${gwMaple(40, 140, .5)}<path d="${d}" fill="none" ${gwST(24)}/><path d="${d}" fill="none" stroke="#e3d8c0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>${R.map(([a, b], i) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="5" fill="${i < n ? '#e0a63a' : '#a8aeb8'}" ${gwST(1.8)}/>`).join('')}${gwHouse(176, 44, .44)}${gwCloud(130, 40, .9)}${gwCloud(230, 36, .9)}${n < R.length ? `<circle cx="${R[n][0]}" cy="${R[n][1]}" r="16" fill="none" stroke="#ffd23f" stroke-width="6" class="gwping"/>` : ''}${gwDuM({ x: q[0], y: q[1] + 3, k: .46, a: 'up', f: 'laugh' })}`; };
      x.el.innerHTML = `${gwLnB(x, 0)}<svg viewBox="0 0 360 236" class="gwpic drag" id="gwC"></svg>${gwPb('🥾 往上走')}`; const D = () => { $('gwC').innerHTML = pic(); }; D(); await gwPath(x, $('gwC'), R, k => { n = k; D(); if (k === 5) x.mo('m1'); }, { r: 32 }); $('gwPb').parentNode.remove(); x.ok('y3'); await x.rest(300); x.win('w3');
    } },
    { i: '🍁', n: '染紅楓葉', o: 'o4', run: async x => {
      const Q = [[108, 78], [180, 44], [252, 78], [140, 126], [222, 124], [76, 128], [286, 128], [180, 92]], on = new Set(), lf = (a, b, r, k) => `<g transform="translate(${a} ${b}) scale(${k})"><path d="M0 34V20M0 22L-8 14L-24 20L-20 8L-34 0L-20-6L-24-20L-10-14L0-34L10-14L24-20L20-6L34 0L20 8L24 20L8 14Z" fill="${r ? '#e0432a' : '#7fb85a'}" ${gwST(2.6)}/><path d="M0 20V-18M0 6L-16-2M0 6L16-2" ${gwST(1.8)} opacity=".6"/></g>`;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="一棵楓樹，有八片大葉子"><rect width="360" height="240" fill="${on.size > 5 ? '#fbdcb4' : '#e4efd8'}"/><path d="M-4 200Q180 186 364 200V244H-4Z" fill="#d9b86a" ${gwST()}/><path d="M166 214Q174 160 164 130L120 96M172 150L230 100M174 130L180 70" fill="none" ${gwST(22)}/><path d="M166 214Q174 160 164 130L120 96M172 150L230 100M174 130L180 70" fill="none" stroke="#7a4f30" stroke-width="15" stroke-linecap="round"/>${Q.map(([a, b], i) => gwT(i, a, b, 36, `<g class="${on.has(i) ? 'gwfade' : ''}">${lf(a, b, on.has(i), 1)}</g>`)).join('')}${Array.from({ length: on.size }, (_, i) => `<g transform="translate(${30 + i * 42} ${212 + i % 2 * 8}) rotate(${i * 50}) scale(.32)">${lf(0, 0, 1, 1)}</g>`).join('')}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div id="gwQ"></div>'; const D = () => { $('gwPc').innerHTML = pic(); }; D(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (on.has(i)) return; on.add(i); D(); beep([[300 + on.size * 45, .1]]); if (on.size === 4) x.mo('h4'); return on.size >= 8; }, () => $('gwPc').querySelector(`[data-f="${Q.findIndex((_, i) => !on.has(i))}"]`)); x.ok('y4'); await x.nextBtn('跟花比一比 ▶');
      $('gwPc').innerHTML = `<svg viewBox="0 0 360 150" class="gwpic" role="img" aria-label="紅楓葉和二月的花"><rect width="360" height="150" fill="#fffaf0"/>${lf(100, 66, 1, 1.5)}${gwFl(262, 70, 3.2, '#ffb3cb', '#e2688e')}${gwLab(100, 138, '霜葉', 22)}${gwLab(262, 138, '二月花', 22)}</svg>`; await x.ask($('gwQ'), { q: 'q4', o: ['q4a', 'q4b', 'q4c'], y: 'q4y', n: 'q4n' }); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('霜葉紅於二月花', 'ㄕㄨㄤ ㄧㄝˋ ㄏㄨㄥˊ ㄩˊ ㄦˋ ㄩㄝˋ ㄏㄨㄚ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['葉子為什麼會變紅？', '<p>秋天太陽變少、天氣變冷，葉子裡的綠色慢慢不見，紅色就跑出來了。不是霜把它染紅的，是同一個時候發生的事。</p>'],
    ['「斜」要念ㄒㄧㄝˊ還是ㄒㄧㄚˊ？', '<p>字典寫念ㄒㄧㄝˊ，也可以念ㄒㄧㄚˊ。以前的人常念ㄒㄧㄚˊ，跟「家」「花」比較押韻。</p>'],
    ['「生處」還是「深處」？', '<p>兩種都有人寫。「生處」是白雲生出來的地方，「深處」是白雲很深的地方。我們照《全唐詩》寫「生處」。</p>'],
    ['臺灣哪裡看得到楓葉？', '<p>秋天和冬天，奧萬大、太平山、阿里山都看得到紅葉。</p>']
  ]
};
