/* 【guwen/p-pu.js】古文好好玩・古詩：望廬山瀑布（三千尺有多長、真的還是誇張） */
const gwLuS = (h, o = {}) => gwPic(`<rect width="360" height="240" fill="${o.sky || '#cfe6fb'}"/>${gwMt(96, 200, 130, 170, '#7f9fb0')}${gwMt(300, 200, 120, 150, '#8fb0a6')}<path d="M150 214Q160 60 196 44Q250 36 268 70Q290 130 300 214Z" fill="#6f8f86" ${gwST()}/>${o.f === 0 ? '' : gwFalls(o.fx || 226, 52, 178, o.fw || 34)}${gwBg.land(176, '#8fbf6f')}${o.f === 0 ? '' : gwSpl(o.fx || 226, 184, 70)}<path d="M250 200Q300 190 364 204V244H200Q216 206 250 200Z" fill="#7cc4de" ${gwST()}/>${h}`, 360, 210, o.lab || '廬山的瀑布');
/* 香爐峰上面的紫色雲煙 */
const gwPurp = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" class="gwfly"><path d="M-46 10Q-60-6-40-14Q-34-34-12-28Q4-44 22-28Q44-32 46-12Q60 0 44 10Z" fill="#c9a6e8" opacity=".9"/><path d="M-20 18Q-26 8-10 4Q0-8 14 4Q28 6 22 18Z" fill="#dcc4f2" opacity=".9"/></g>`;
GWP.pu = {
  k: 'p', t: '望廬山瀑布', z: 'ㄨㄤˋ ㄌㄨˊ ㄕㄢ ㄆㄨˋ ㄅㄨˋ', who: '李白', when: '唐朝・一千三百年前',
  T: {
    one: '好長好長的瀑布！李白說，好像天上的銀河掉下來了。',
    s1: '李白最喜歡到處去玩，看高高的山，看大大的河。這一天，他來到了廬山。',
    s2: '廬山有一座山峰，樣子像插香的香爐，叫做香爐峰。太陽一照，山上的水氣變成紫色的，好像在冒煙。',
    s3: '遠遠看過去，一條白白的瀑布掛在山壁上，好像有人從天上放下一塊長長的白布。',
    s4: '水轟隆隆的衝下來。李白看呆了，他想：這該不會是天上的銀河，掉下來了吧？',
    qs: '李白覺得瀑布像什麼？', qsa: '天上的銀河掉下來', qsb: '一條睡覺的大蛇', qsc: '媽媽曬的衣服', ys: '對！李白的想像力真大。', ns: '翻回去聽聽看，李白最後在想什麼？',
    wr: '「掛」這個字好厲害，那麼多水，變成一塊掛起來的布。',
    o3: '「飛流直下三千尺」，三千尺到底有多長？把瀑布從山頂拉下來看看！', m1: '拉了一百公尺，已經比學校還要高好多了。', m2: '五百公尺！跟台北一零一大樓差不多高了，還沒有到。', m3: '九百公尺！古時候的三千尺，大概就是這麼長。', q3: '廬山的瀑布，真的有三千尺嗎？', q3a: '沒有，李白故意說得很長', q3b: '有，他拿尺量過', q3y: '對！真的瀑布大概一百多公尺。李白想讓我們感覺它好高好高。', q3n: '瀑布那麼高，李白爬得上去量嗎？', w3: '故意說得很大、很多、很長，讓人印象很深，這叫做「誇飾」。',
    o4: '聽聽看，這些話是真的，還是故意說得很誇張？', tr: '真的', ex: '好誇張', c1: '我肚子好餓，可以吃下一頭牛！', c2: '瀑布的水往下面流', c3: '我等你等了一萬年', c4: '弟弟喝了一杯水', c5: '他的聲音大到屋頂都飛走了', noc: '想想看，真的有可能發生嗎？', w4: '誇飾不是說謊，是大家都知道的玩笑話，聽了會覺得很有趣。',
    o5: '「疑是銀河落九天」的「疑是」，就是「還以為是」。「九天」是天的最高最高的地方。',
    p1: '哪一句也用了誇飾？', p1a: '妹妹的眼淚流成一條河', p1b: '妹妹今天哭了', p1c: '妹妹在擦眼淚', p1y: '對！眼淚不會真的變成河，這樣說就知道她哭得好傷心。', p1n: '找找看，哪一句說得特別誇張？',
    p2: '「遙看」是什麼意思？', p2a: '遠遠的看', p2b: '搖一搖再看', p2c: '閉著眼睛看', p2y: '對！因為站得遠，瀑布才像一塊掛著的布。', p2n: '「遙」是很遠，像「遙控器」，遠遠的就可以控制。',
    w5: '你也來誇張一下：今天的書包，重得像什麼？'
  },
  L: [
    { o: '日照香爐生紫煙，', z: 'ㄖˋ ㄓㄠˋ ㄒㄧㄤ ㄌㄨˊ ㄕㄥ ㄗˇ ㄧㄢ', m: '太陽照著香爐峰，山上冒出紫色的雲煙。', w: [['日照', '太陽照著'], ['香爐', '香爐峰，廬山的一座山峰'], ['生', '冒出來'], ['紫煙', '紫色的雲霧']] },
    { o: '遙看瀑布掛前川。', z: 'ㄧㄠˊ ㄎㄢˋ ㄆㄨˋ ㄅㄨˋ ㄍㄨㄚˋ ㄑㄧㄢˊ ㄔㄨㄢ', m: '遠遠看過去，瀑布像一條大河，掛在山的前面。', w: [['遙看', '遠遠的看'], ['瀑布', '從高高的山上衝下來的水'], ['掛', '掛著'], ['前川', '山前面的河']] },
    { o: '飛流直下三千尺，', z: 'ㄈㄟ ㄌㄧㄡˊ ㄓˊ ㄒㄧㄚˋ ㄙㄢ ㄑㄧㄢ ㄔˇ', m: '水像飛一樣直直衝下來，好像有三千尺那麼長，', w: [['飛流', '水快得像在飛'], ['直下', '直直的衝下來'], ['三千尺', '很長很長']] },
    { o: '疑是銀河落九天。', z: 'ㄧˊ ㄕˋ ㄧㄣˊ ㄏㄜˊ ㄌㄨㄛˋ ㄐㄧㄡˇ ㄊㄧㄢ', m: '讓人以為是銀河從天上最高的地方掉下來了。', w: [['疑是', '還以為是'], ['銀河', '晚上天空中，由好多星星排成的一條光'], ['落', '掉下來'], ['九天', '天的最高的地方']] }
  ],
  art: () => gwLuS(`${gwPurp(96, 40, .9)}${gwLi({ x: 104, y: 202, k: .95, a: 'up', f: 'wow' })}`, { fw: 44, lab: '李白看瀑布' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwMt(240, 150, 120, 120, '#7f9fb0')}${gwMt(330, 150, 90, 90, '#8fb0a6')}${gwBg.land(146)}<path d="M30 214Q110 176 200 178T300 148" fill="none" stroke="#efe2c0" stroke-width="22" stroke-linecap="round"/>${gwLi({ x: 104, y: 204, k: 1.15, a: 'up', f: 'laugh' })}${gwLab(104, 52, '李白', 22)}`, 360, 210, '李白去廬山玩'), 's1'],
      [() => gwLuS(`${gwSun(38, 40, 20)}${gwPurp(96, 36, 1.2)}<g transform="translate(300 178)" ${gwST()}><path d="M-30-26H30L22 4H-22Z" fill="#c98f3a"/><path d="M-20 4v10M20 4v10M-34-28H34" stroke-width="6"/><path d="M-10-30V-54M4-30V-58M16-30V-50" stroke="#c8402f" stroke-width="4"/><path d="M-10-58q-6-8 0-14M4-62q6-8 0-14" fill="none" stroke="#b9a0d0" stroke-width="4"/></g>${gwLab(300, 206, '香爐', 18)}`, { f: 0 }), 's2'],
      [() => gwLuS(`${gwLi({ x: 60, y: 204, k: .8, a: 'point' })}`, { fw: 52 }), 's3'],
      [() => gwPic(`<rect width="360" height="240" fill="#22305c"/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${150 + (i * 37) % 170}" cy="${(i * 23) % 130}" r="${1.4 + i % 3}" fill="#fff6d0"/>`).join('')}<path d="M190-4Q230 60 214 100T230 214H290Q276 150 290 100T268-4Z" fill="#cfe6fb" opacity=".85" ${gwST()}/>${[214, 240, 262].map((a, i) => `<path d="M${a} 10Q${a + 20} 70 ${a + 8} 110T${a + 18} 200" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" class="gwflow" style="animation-delay:${-i * .2}s"/>`).join('')}<path d="M-4 190H364V244H-4Z" fill="#3a5a4a" ${gwST()}/>${gwSpl(262, 194, 84)}${gwLi({ x: 90, y: 204, k: 1.2, a: 'wow', f: 'wow' })}`, 360, 210, '好像銀河掉下來'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '📏', n: '三千尺', o: 'o3', run: async x => {
      const R = Array.from({ length: 10 }, (_, i) => [250, 26 + i * 21.5]); let n = 0; const Y = m => 24 + m * .21; // 一公尺 0.21 格
      const tw = `<g transform="translate(82 222)" ${gwST(2)}><path d="M-22 0V-18H22V0Z" fill="#6aa88a"/>${Array.from({ length: 8 }, (_, i) => `<path d="M-11 ${-18 - i * 9}L-14 ${-27 - i * 9}H14L11 ${-18 - i * 9}Z" fill="#7fc0a0"/>`).join('')}<path d="M-6-90V-97H6V-90M0-97V-106"/></g>`;
      const pic = () => { const y = n ? R[n - 1][1] : 26; return `<rect width="360" height="240" fill="#cfe6fb"/><path d="M176 236Q180 40 206 20H300Q330 60 350 236Z" fill="#6f8f86" ${gwST()}/>${n > 1 ? gwFalls(250, 24, y, 44) : ''}<path d="M-4 222H364V244H-4Z" fill="#8fbf6f" ${gwST()}/>${tw}${gwHouse(28, 222, .14)}${gwLab(82, 100, '台北101', 17)}${gwLab(28, 200, '房子', 16)}${[[100, '100'], [500, '500'], [900, '900']].map(([m, t]) => `<path d="M176 ${Y(m)}H196" stroke="${GI}" stroke-width="3"/><text x="170" y="${Y(m) + 6}" font-size="16" font-weight="900" text-anchor="end" fill="${GI}">${t}公尺</text>`).join('')}${n < 10 ? `<circle cx="250" cy="${R[n][1]}" r="17" fill="#ffd23f" opacity=".85" class="gwping"/><path d="M250 ${R[n][1] - 8}v16m-7-7l7 7l7-7" ${gwST(4)} fill="none"/>` : gwSpl(250, 222, 80)}`; };
      x.el.innerHTML = `${gwLnB(x, 2)}<svg viewBox="0 0 360 240" class="gwpic drag" id="gwC"></svg>${gwPb('💧 往下拉')}<div id="gwQ"></div>`; const D = () => { $('gwC').innerHTML = pic(); }; D(); await gwPath(x, $('gwC'), R, k => { n = k; D(); if (k === 3) x.mo('m1'); if (k === 6) x.mo('m2'); if (k % 3 === 0) gwSfx('rain'); }, { r: 40 }); $('gwPb').parentNode.remove(); x.ok('m3'); await x.rest(300); await x.nextBtn('真的有這麼長嗎？ ▶'); await x.ask($('gwQ'), { q: 'q3', o: ['q3a', 'q3b'], y: 'q3y', n: 'q3n' }); x.win('w3');
    } },
    { i: '🤯', n: '好誇張', o: 'o4', run: async x => {
      const V = { c1: 0, c2: 1, c3: 0, c4: 1, c5: 0 }, IC = { c1: '🐂', c2: '💦', c3: '⏳', c4: '🥛', c5: '🏠' };
      x.el.innerHTML = `<div id="gwQ"></div><div class="gwact" style="--n:2" id="gwDo"><button data-f="1"><i>👌</i>${x.T.tr}</button><button data-f="0"><i>🤯</i>${x.T.ex}</button></div><div class="gwgot" id="gwCn"></div>`; await x.rest(100);
      for (const k of gwShuf(Object.keys(V))) { $('gwQ').innerHTML = `<div class="gwcap gwup" style="text-align:center"><div style="font-size:54px;line-height:1.3">${IC[k]}</div>${x.p(k)}</div>`; x.say(k); await gwOn(x, $('gwDo'), f => { if (+f !== V[k]) return void x.no('noc'); return true; }, w => $('gwDo').querySelector(`[data-f="${w ? 1 - V[k] : V[k]}"]`)); S.ok(); $('gwCn').insertAdjacentHTML('beforeend', `<span class="ok">${IC[k]} ${V[k] ? '👌' : '🤯'}</span>`); await x.wait(500); }
      $('gwDo').innerHTML = ''; x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('疑是銀河落九天', 'ㄧˊ ㄕˋ ㄧㄣˊ ㄏㄜˊ ㄌㄨㄛˋ ㄐㄧㄡˇ ㄊㄧㄢ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['廬山在哪裡？', '<p>在現在中國江西省的九江市。山裡有很多瀑布，李白去過好幾次，還寫了別的詩。你讀過的〈題西林壁〉，寫的也是廬山。</p>'],
    ['為什麼煙是紫色的？', '<p>瀑布的水氣飄在空中，被太陽照到，會看到不同的顏色。李白看到的是紫色，讀起來好像神仙住的地方。</p>'],
    ['銀河是什麼？', '<p>是好多好多星星聚在一起，看起來像一條白白的光帶。我們住的地球，也在銀河裡面。在很黑、沒有燈光的山上，才看得清楚。</p>'],
    ['三千尺怎麼算？', '<p>唐朝的一尺，大概是現在的三十公分，所以三千尺大概是九百公尺。台北101 高五百零八公尺。</p>']
  ]
};
