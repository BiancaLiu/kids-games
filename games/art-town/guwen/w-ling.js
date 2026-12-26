/* 【guwen/w-ling.js】古文好好玩・古文：掩耳盜鈴（古文劇場、誰聽得到鐘聲） */
const gwBigB = (x, y, k = 1, cls = '') => `<g transform="translate(${x} ${y}) scale(${k})" ${gwST(4)}><path d="M-46 0V-112H46V0" fill="none" stroke-width="13"/><path d="M-46 0V-112H46V0" fill="none" stroke="#b8402f" stroke-width="7"/></g><g transform="translate(${x} ${y - 8 * k}) scale(${k * .98})"><g class="${cls}">${gwBell(0, 0, 1)}</g></g>`;
const gwThf = o => gwMan(Object.assign({ h: 'wrap', w: '#6b6478', s: 1, c: '#6b6478', p: '#8a8398' }, o));
const gwFan = (h, o = {}) => gwPic(`${o.n ? gwBg.night(12) : gwBg.day('#d9e8ef')}${gwBg.land(150, o.n ? '#4f7a5a' : '#b5cf96')}<path d="M0 92H128V150H0Z" fill="${o.n ? '#8a7a6a' : '#e9d8b8'}" ${gwST()}/><path d="M-6 96Q60 70 140 92L128 72Q60 54 -6 76Z" fill="#5b6b7d" ${gwST()}/>${h}`, 360, 210, o.lab || '院子裡的大鐘');
/* 摀住耳朵的手 */
const gwEarH = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-14-54Q-36-62-23-76M14-54Q36-62 23-76" fill="none" stroke="${GI}" stroke-width="16" stroke-linecap="round"/><path d="M-14-54Q-36-62-23-76M14-54Q36-62 23-76" fill="none" stroke="#6b6478" stroke-width="10" stroke-linecap="round"/><circle cx="-22" cy="-77" r="7" fill="#ffdcb8" ${gwST()}/><circle cx="22" cy="-77" r="7" fill="#ffdcb8" ${gwST()}/></g>`;
const gwRg = (x, y, k = 1) => [28, 46, 64].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#ffb02e" stroke-width="5" class="gwring" style="animation-delay:${i * .3}s"/>`).join('');
GWP.ling = {
  k: 'w', t: '掩耳盜鈴', z: 'ㄧㄢˇ ㄦˇ ㄉㄠˋ ㄌㄧㄥˊ', who: '《呂氏春秋》', when: '戰國時代・兩千兩百多年前',
  T: {
    one: '有個小偷以為，把自己的耳朵摀住，別人就聽不到了！',
    s1: '兩千多年前，晉國有一個很有錢的大家族，叫做范氏。後來他們打了敗仗，家裡的人都逃走了。',
    s2: '有一個人看到院子裡有一口大鐘，亮亮的，好漂亮。他想把鐘偷偷背回家。',
    s3: '可是鐘太大了，根本背不動。他想到一個辦法：用大鎚子把鐘敲破，再一塊一塊搬走。',
    s4: '他用力一敲，噹！鐘發出好大的聲音。他嚇了一大跳，趕快做了一件很奇怪的事。',
    qs: '你猜，他嚇一跳以後做了什麼？', qsa: '摀住自己的耳朵', qsb: '跟大家說對不起', qsc: '把鐘擦乾淨', ys: '對！他以為自己聽不到，別人也就聽不到了。', ns: '看看題目「掩耳盜鈴」，「掩耳」就是遮住耳朵喔。',
    wr: '他摀住耳朵以後，鐘聲有變小嗎？等一下我們來試試看。',
    o3: '古文劇場開演了！選一個意思，看看演員怎麼演。',
    a1: '「鐘大不可負」的「負」，是什麼意思？', a1a: '背在背上', a1b: '輸掉比賽', a1y: '對！鐘太大，背不起來。', a1n: '他沒有在比賽喔。他想把鐘帶回家，要怎麼帶？',
    a2: '「以椎毀之」的「椎」，是什麼？', a2a: '大鎚子', a2b: '一張椅子', a2y: '對！「以」是用。用大鎚子把鐘敲破。', a2n: '什麼東西可以把硬硬的鐘敲破？',
    a3: '「鐘況然有音」，鐘怎麼了？', a3a: '發出很大的聲音', a3b: '一點聲音也沒有', a3y: '對！「況然」是敲鐘的聲音，噹！', a3n: '「有音」就是有聲音喔。',
    a4: '「遽掩其耳」是什麼意思？', a4a: '趕快遮住自己的耳朵', a4b: '慢慢洗耳朵', a4y: '對！「遽」是趕快，「掩」是遮住，「其耳」是他的耳朵。', a4n: '他嚇壞了，動作會快還是慢？',
    w3: '你學會了：負，是背。椎，是大鎚子。遽，是趕快。掩，是遮住。',
    o4: '來做實驗！按一下大鐘，再找找看：哪些人聽得到鐘聲？', nt: '他摀著耳朵，所以只聽到小小的聲音。可是別人呢？', h1: '隔壁的伯伯聽到了：咦，誰在敲鐘？', h2: '小狗也聽到了，汪汪汪！', h3: '小寶寶被吵醒了，哇哇大哭。', h4: '巡邏的士兵也聽到了，馬上跑過來。',
    y4: '大家都聽到了！只有小偷自己以為沒有聲音。', q4: '那要怎麼做，鐘才真的不會響？', q4a: '不要去敲它', q4b: '再摀緊一點', q4c: '閉上眼睛', q4y: '對！不要做，就不用怕別人知道。', q4n: '摀住耳朵、閉上眼睛，鐘還是一樣會響呀。',
    w4: '自己不想聽，事情還是在那裡，不會不見。',
    o5: '「掩耳盜鈴」是一句成語。騙自己說沒事，其實大家都知道，就是掩耳盜鈴。原來偷的是鐘，後來的人都說是鈴。',
    q1: '哪一個人像掩耳盜鈴？', q1a: '把打破的杯子藏在地毯下面，說沒有人知道', q1b: '打破杯子，馬上告訴媽媽', q1c: '小心的拿著杯子走路', q1y: '對！地毯鼓鼓的，大家一看就知道了。', q1n: '找找看，誰在騙自己？',
    q2: '不小心做錯事了，怎麼辦比較好？', q2a: '說出來，一起想辦法', q2b: '躲起來，不要說', q2c: '說是小狗做的', q2y: '對！說出來會有一點害怕，可是事情會變好。', q2n: '想想看，躲起來，事情就會不見嗎？',
    w5: '寫這個故事的人想說：不想聽別人說自己的錯，就像摀住耳朵一樣，錯還是在那裡。'
  },
  L: [
    { o: '范氏之亡也，百姓有得鐘者，', z: 'ㄈㄢˋ ㄕˋ ㄓ ㄨㄤˊ ㄧㄝˇ ㄅㄞˇ ㄒㄧㄥˋ ㄧㄡˇ ㄉㄜˊ ㄓㄨㄥ ㄓㄜˇ', m: '范家的人逃走以後，有一個百姓得到了一口鐘，', w: [['范氏', '姓范的大家族'], ['之', ''], ['亡', '打敗仗，逃走了'], ['也', '放在句子裡，讓人停一下'], ['百姓', '普通的人'], ['有', ''], ['得', '得到'], ['鐘', '敲了會響的大樂器'], ['者', '的人']] },
    { o: '欲負而走，則鐘大不可負；', z: 'ㄩˋ ㄈㄨˋ ㄦˊ ㄗㄡˇ ㄗㄜˊ ㄓㄨㄥ ㄉㄚˋ ㄅㄨˋ ㄎㄜˇ ㄈㄨˋ', m: '他想背著鐘跑走，可是鐘太大了，背不動；', w: [['欲', '想要'], ['負', '背在背上'], ['而', ''], ['走', '跑'], ['則', '可是'], ['鐘大', '鐘太大了'], ['不可', '不能'], ['負', '背在背上']] },
    { o: '以椎毀之，鐘況然有音。', z: 'ㄧˇ ㄓㄨㄟ ㄏㄨㄟˇ ㄓ ㄓㄨㄥ ㄎㄨㄤˋ ㄖㄢˊ ㄧㄡˇ ㄧㄣ', m: '他用大鎚子去敲破它，鐘就噹的一聲響了起來。', w: [['以', '用'], ['椎', '大鎚子'], ['毀', '打破'], ['之', '它，這裡說的是鐘'], ['鐘', ''], ['況然', '敲鐘的聲音'], ['有音', '發出聲音']] },
    { o: '恐人聞之而奪己也，遽掩其耳。', z: 'ㄎㄨㄥˇ ㄖㄣˊ ㄨㄣˊ ㄓ ㄦˊ ㄉㄨㄛˊ ㄐㄧˇ ㄧㄝˇ ㄐㄩˋ ㄧㄢˇ ㄑㄧˊ ㄦˇ', m: '他怕別人聽到，來搶走他的鐘，就趕快摀住自己的耳朵。', w: [['恐', '害怕'], ['人', '別人'], ['聞', '聽到'], ['之', '它，這裡說的是鐘聲'], ['而', '然後'], ['奪', '搶走'], ['己', '自己的東西'], ['也', ''], ['遽', '趕快'], ['掩', '遮住'], ['其耳', '他自己的耳朵']] },
    { o: '惡人聞之，可也；惡己自聞之，悖矣。', z: 'ㄨˋ ㄖㄣˊ ㄨㄣˊ ㄓ ㄎㄜˇ ㄧㄝˇ ㄨˋ ㄐㄧˇ ㄗˋ ㄨㄣˊ ㄓ ㄅㄟˋ ㄧˇ', m: '討厭別人聽到，還說得過去；討厭自己聽到，就太糊塗了。', w: [['惡', '討厭、不喜歡'], ['人', '別人'], ['聞', '聽到'], ['之', ''], ['可也', '還可以'], ['惡', '討厭、不喜歡'], ['己', '自己'], ['自聞', '自己聽到'], ['之', ''], ['悖', '糊塗、沒有道理'], ['矣', '放在句子最後，像「了」']] }
  ],
  art: () => gwFan(`${gwBigB(258, 196, 1.15)}${gwRg(258, 134, .9)}${gwThf({ x: 136, y: 202, k: 1.12, f: 'wow' })}${gwEarH(136, 202, 1.12)}`, { n: 1, lab: '摀住耳朵的小偷和大鐘' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day('#d9e8ef')}${gwBg.land(140)}${gwHouse(100, 150, 1.3, { c: '#5b6b7d' })}<g class="gwaway">${gwMan({ x: 226, y: 200, k: .95, h: 'cap', c: '#b8402f', a: 'up', f: 'wow' })}${gwMan({ x: 290, y: 202, k: .85, h: 'girl', c: '#e08aa0', a: 'up', f: 'wow' })}</g>${gwLab(100, 32, '范氏的家')}`, 360, 210, '范家的人逃走了'), 's1'],
      [() => gwFan(`${gwBigB(262, 196, 1.15)}${gwThf({ x: 130, y: 202, k: 1.1, a: 'point', f: 'laugh' })}<path d="M296 100l8-12M306 112l14-6" ${gwST(4)} stroke="#ffb02e"/>`), 's2'],
      [() => gwFan(`${gwBigB(262, 196, 1.15)}${gwThf({ x: 140, y: 202, k: 1.1, a: 'point' })}<g transform="translate(190 128) rotate(30)" ${gwST()}><path d="M0 44V-10" stroke-width="10"/><path d="M0 44V-10" stroke="#c08a50" stroke-width="5"/><rect x="-18" y="-32" width="36" height="24" rx="4" fill="#8b929c"/></g>`), 's3'],
      [() => gwFan(`${gwBigB(262, 196, 1.15, 'gwshk')}${gwRg(262, 134)}${gwThf({ x: 110, y: 202, k: 1.1, a: 'wow', f: 'wow' })}${gwLab(262, 56, '噹！', 40, '#c8402f')}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: gwThe([
      { k: 'a1', l: 1, s: [() => gwFan(gwBigB(262, 196, 1.1) + gwThf({ x: 130, y: 202, k: 1.1 })), () => gwFan(`<g class="gwlaf"><g transform="translate(170 190) rotate(-24)">${gwBell(0, 0, .9)}</g>${gwThf({ x: 132, y: 202, k: 1.1, a: 'hold', f: 'sad' })}</g>${gwLab(268, 86, '好重！', 28, '#c8402f')}`), () => gwFan(gwBigB(262, 196, 1.1) + gwThf({ x: 130, y: 202, k: 1.1, a: 'up', f: 'sad' }) + '<text x="130" y="70" font-size="34" text-anchor="middle">🏳️</text>')] },
      { k: 'a2', l: 2, s: [() => gwFan(gwBigB(262, 196, 1.1) + gwThf({ x: 130, y: 202, k: 1.1 })), () => gwFan(`${gwBigB(262, 196, 1.1)}${gwThf({ x: 134, y: 202, k: 1.1, a: 'point' })}<g transform="translate(192 122) rotate(40)" ${gwST()} class="gwshk"><path d="M0 44V-10" stroke-width="10"/><path d="M0 44V-10" stroke="#c08a50" stroke-width="5"/><rect x="-20" y="-34" width="40" height="26" rx="4" fill="#8b929c"/></g>`), () => gwFan(gwBigB(262, 196, 1.1) + gwThf({ x: 130, y: 202, k: 1.1, a: 'up' }) + '<text x="130" y="84" font-size="46" text-anchor="middle">🪑</text>' + gwLab(200, 60, '？', 36, '#c8402f'))] },
      { k: 'a3', l: 2, s: [() => gwFan(gwBigB(230, 196, 1.2)), () => gwFan(gwBigB(230, 196, 1.2, 'gwshk') + gwRg(230, 130, 1.1) + gwLab(90, 60, '噹！噹！', 32, '#c8402f')), () => gwFan(gwBigB(230, 196, 1.2) + gwLab(120, 60, '…… 沒有聲音？', 24))] },
      { k: 'a4', l: 3, s: [() => gwFan(gwBigB(262, 196, 1.1, 'gwshk') + gwRg(262, 134) + gwThf({ x: 130, y: 202, k: 1.1, f: 'wow', a: 'wow' })), () => gwFan(gwBigB(262, 196, 1.1, 'gwshk') + gwRg(262, 134) + gwThf({ x: 130, y: 202, k: 1.1, f: 'sleep' }) + gwEarH(130, 202, 1.1)), () => gwFan(gwBigB(262, 196, 1.1) + gwThf({ x: 130, y: 202, k: 1.1, a: 'wow', f: 'smile' }) + '<text x="176" y="112" font-size="34" class="gwfly">🫧</text><text x="78" y="112" font-size="34" class="gwfly">🧽</text>')] }
    ], 'w3') },
    { i: '🔔', n: '誰聽得到', o: 'o4', run: async x => {
      const got = new Set(); let ring = 0; const Y = (k, a, b, t) => (got.has(k) ? gwSay2(a, b, 58, t, { h: 32, s: 18, d: 0 }) : '');
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="小偷敲鐘，旁邊有伯伯、小狗、寶寶、士兵"><rect width="360" height="240" fill="#2b3a67"/>${gwBg.land(120, '#4f7a5a')}${ring ? gwRg(180, 110, 1.6) : ''}<g data-f="b" class="gwtap">${gwBigB(180, 176, .98, ring ? 'gwshk' : '')}<rect x="128" y="60" width="104" height="120" fill="transparent"/></g>
        <g data-f="t" class="gwtap">${gwThf({ x: 112, y: 224, k: .8, f: 'sleep' })}${gwEarH(112, 224, .8)}</g>
        <g data-f="h1" class="gwtap">${gwMan({ x: 44, y: 150, k: .82, h: 'bun', g: '#e6e1d8', b: '#fff', c: '#8a7a5a', f: got.has('h1') ? 'wow' : 'smile' })}</g>${Y('h1', 58, 52, '咦？')}
        <g data-f="h2" class="gwtap"><circle cx="250" cy="200" r="30" fill="transparent"/><text x="250" y="216" font-size="44" text-anchor="middle">🐶</text></g>${Y('h2', 250, 160, '汪！')}
        <g data-f="h3" class="gwtap"><circle cx="322" cy="190" r="30" fill="transparent"/><text x="322" y="206" font-size="42" text-anchor="middle">👶</text></g>${Y('h3', 316, 152, '哇～')}
        <g data-f="h4" class="gwtap">${gwMan({ x: 310, y: 118, k: .74, h: 'cap', c: '#b8402f', f: got.has('h4') ? 'wow' : 'smile' })}${gwSpear(336, 70, 0, .5)}</g>${Y('h4', 292, 32, '誰？')}</svg>`;
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div><div id="gwQ"></div>'; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = [1, 2, 3, 4].map(i => `<span class="${got.size >= i ? 'ok' : ''}">👂 ${i}</span>`).join(''); }; D(); await x.rest(200);
      await gwOn(x, $('gwPc'), f => { if (f === 'b') { ring = 1; gwSfx('bell'); D(); return; } if (!ring) { x.mo('o4'); return; } if (f === 't') { x.no('nt'); return; } if (got.has(f)) return; got.add(f); S.ok(); D(); x.mo(f, 'good'); return got.size >= 4; }, w => $('gwPc').querySelector(`[data-f=${!ring ? 'b' : w ? 't' : ['h1', 'h2', 'h3', 'h4'].find(k => !got.has(k))}]`));
      await x.rest(200); x.mo('y4', 'good'); await x.rest(200); await x.nextBtn('想一想 ▶'); await x.ask($('gwQ'), { q: 'q4', o: ['q4a', 'q4b', 'q4c'], y: 'q4y', n: 'q4n' }); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('掩耳盜鈴', 'ㄧㄢˇ ㄦˇ ㄉㄠˋ ㄌㄧㄥˊ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['為什麼故事是鐘，成語是鈴？', '<p>最早的故事寫的是「鐘」。後來的人一直講，慢慢變成「鈴」，成語就叫「掩耳盜鈴」了。</p>'],
    ['「惡」不是念ㄜˋ嗎？', '<p>「惡」有好幾個念法。念ㄜˋ是壞的，像「惡人」；念ㄨˋ是討厭，像「厭惡」。這裡是討厭別人聽到，所以念ㄨˋ。</p>'],
    ['故事真正想罵誰？', '<p>罵不肯聽真話的國君。別人說他做錯了，他不想聽，就像把耳朵摀起來，可是錯還是在。</p>'],
    ['給大人：原文出處', '<p>《呂氏春秋・不苟論・自知》。</p>']
  ]
};
