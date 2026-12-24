/* 【guwen/w-zhu.js】古文好好玩・古文：守株待兔（古字演演看、當六天農夫） */
/* 農夫的田：m 演到哪裡 */
const gwFarm = (h, o = {}) => gwPic(`<rect width="360" height="210" fill="${o.sky || '#bfe6ff'}"/>${gwCloud(70, 38, .9)}${gwCloud(280, 30, .7)}<path d="M0 118Q90 104 180 116T360 112V210H0Z" fill="#a9cf7f" stroke="${GI}" stroke-width="3"/><path d="M0 162H360V210H0Z" fill="#c79a62" stroke="${GI}" stroke-width="3"/><path d="M0 178H360M0 194H360" stroke="#a87a45" stroke-width="3"/>${o.tree === 0 ? '' : gwTree(24, 128, .62)}${h}`, 360, 210, o.lab || '農夫的田');
const gwNong = o => gwMan(Object.assign({ h: 'wrap', s: 1, c: '#b98a4a', p: '#d9c9a3' }, o));
GWP.zhu = {
  k: 'w', t: '守株待兔', z: 'ㄕㄡˇ ㄓㄨ ㄉㄞˋ ㄊㄨˋ', who: '韓非', when: '戰國時代・兩千兩百多年前',
  T: {
    one: '一隻兔子自己撞上樹樁。農夫好開心，後來怎麼樣了呢？',
    s1: '兩千兩百多年前，有一個很聰明的人，叫做韓非。他想教國王怎麼把國家管好。',
    s2: '可是道理聽起來很無聊，國王會打瞌睡。所以韓非常常講小故事，把道理藏在故事裡，這種故事就叫做寓言。',
    s3: '他把故事寫進書裡，這本書叫做《韓非子》。今天這個故事，說的是宋國的一個農夫。宋國，是那時候的一個國家。',
    s4: '農夫的田裡有一個樹樁。樹樁，就是大樹不見以後，留在地上的那一截。接下來會發生什麼事呢？',
    qs: '韓非為什麼要講小故事？', qsa: '把道理藏在故事裡，比較聽得懂', qsb: '因為他想賣故事書', qsc: '因為國王叫他說笑話', ys: '對！用小故事說一個道理，就叫寓言。', ns: '翻回去聽聽看，他把什麼東西藏在故事裡？',
    wr: '整篇都聽過了！才四十個字，就說完一個故事，古文是不是很厲害？',
    o3: '古文劇場開演了！有些字，古時候的意思和現在不一樣。選一個意思，看看演員怎麼演。',
    a1: '「兔走觸株」的「走」，是什麼意思？', a1a: '跑', a1b: '慢慢走', a1n: '兔子慢慢走過來，輕輕碰一下，就走掉了。這樣故事演不下去呀！', a1y: '砰的一聲撞上去了！跑得很快，才會撞得這麼大力。古文的「走」，就是跑！',
    lei: '農夫手上這個翻土的農具，叫做「耒」。', a2: '「釋其耒」的「釋」，是什麼意思？', a2a: '放下', a2b: '舉高高', a2n: '農夫把農具舉高高，手好痠，沒辦法坐下來等兔子。', a2y: '對！「釋」就是放下。農夫放下農具，不種田了。',
    a3: '「冀復得兔」的「冀」，是什麼意思？', a3a: '希望', a3b: '害怕', a3n: '害怕兔子的話，農夫早就跑回家了，不會坐在這裡等。', a3y: '對！「冀」就是希望。他希望再有一隻兔子跑過來。',
    a4: '「為宋國笑」，是誰在笑誰？', a4a: '大家笑農夫', a4b: '農夫笑大家', a4n: '兔子沒等到，田也沒人種，農夫笑不出來了。', a4y: '對！「為」在這裡是「被」的意思。農夫被大家笑了。',
    w3: '你會四個古文的字了！走，是跑。釋，是放下。冀，是希望。為，是被。',
    o4: '現在你來當農夫！一共六天，每天早上選一件事：守著樹樁等兔子，還是去種田？',
    h1: '等了一整天，只有一隻小鳥停在你頭上。', h2: '等了一整天，只有一隻蝸牛慢慢爬過去。', h3: '等了一整天，下大雨了，衣服都濕了。', h4: '兔子來了！可是牠看到樹樁，就跳過去了。', h5: '等著等著，你睡著了，還打呼。', h6: '鄰居走過來問：你在等什麼呀？',
    k0: '點一點雜草，把草都拔掉！', k1: '種子種下去了！', k2: '冒出小小的綠芽了！', k3: '小苗長高了！', k4: '結出穀子了！', k5: '穀子越來越多了！', k6: '整片田都是金黃色的穀子！',
    z0: '六天都在等兔子。一隻兔子也沒有，田裡長滿了草，大家都笑了。', z1: '有時候等兔子，有時候去種田。兔子沒來，穀子只收到一點點。', z2: '你常常去種田，收到好幾籃穀子！等兔子的那幾天，什麼也沒有。', z3: '每天都去種田，大豐收！兔子雖然沒來，你也不用等牠。',
    w4: '兔子撞上樹樁，是剛好碰到的。自己種的穀子，才是真的會長出來的。',
    o5: '「守株待兔」現在是一句成語。成語，就是從以前用到現在的短短的話。說一個人不努力，只等好運掉下來，就叫守株待兔。',
    q1: '哪一個人在守株待兔？', q1a: '上次沒念書剛好猜對，這次也不念，等著再猜對', q1b: '每天澆花，等花開', q1c: '在站牌排隊等公車', y1: '對！他沒有努力，只等好運再來一次。', n1: '想想看，誰沒有努力，只等好運掉下來？',
    q2: '你是農夫的朋友，你會怎麼跟他說？', q2a: '撿到兔子是剛好的，我們去種田吧', q2b: '我也搬椅子來陪你等', q2c: '多放幾個樹樁，兔子就會來', y2: '對！好運不會天天來，自己努力才靠得住。', n2: '這樣做，田裡會長出穀子嗎？',
    w5: '韓非想告訴國王：以前剛好有用的方法，不一定每次都有用。事情變了，做法也要跟著變。'
  },
  L: [
    { o: '宋人有耕田者，田中有株。', z: 'ㄙㄨㄥˋ ㄖㄣˊ ㄧㄡˇ ㄍㄥ ㄊㄧㄢˊ ㄓㄜˇ ㄊㄧㄢˊ ㄓㄨㄥ ㄧㄡˇ ㄓㄨ', m: '宋國有一個種田的人，他的田裡有一個樹樁。', w: [['宋人', '宋國的人'], ['有', ''], ['耕田者', '種田的人。「者」是「的人」'], ['田中', '田裡面'], ['有', ''], ['株', '樹樁']] },
    { o: '兔走觸株，折頸而死。', z: 'ㄊㄨˋ ㄗㄡˇ ㄔㄨˋ ㄓㄨ ㄓㄜˊ ㄐㄧㄥˇ ㄦˊ ㄙˇ', m: '一隻兔子跑過來，撞上樹樁，弄斷脖子，死掉了。', w: [['兔', '兔子'], ['走', '跑'], ['觸', '撞到'], ['株', '樹樁'], ['折頸', '弄斷脖子'], ['而死', '死掉了']] },
    { o: '因釋其耒而守株，', z: 'ㄧㄣ ㄕˋ ㄑㄧˊ ㄌㄟˇ ㄦˊ ㄕㄡˇ ㄓㄨ', m: '農夫就放下他的農具，守在樹樁旁邊，', w: [['因', '於是、就'], ['釋', '放下'], ['其', '他的'], ['耒', '翻土的農具'], ['而', '然後'], ['守', '守著，不離開'], ['株', '樹樁']] },
    { o: '冀復得兔。', z: 'ㄐㄧˋ ㄈㄨˋ ㄉㄜˊ ㄊㄨˋ', m: '希望再得到一隻兔子。', w: [['冀', '希望'], ['復', '再一次'], ['得', '得到'], ['兔', '兔子']] },
    { o: '兔不可復得，', z: 'ㄊㄨˋ ㄅㄨˋ ㄎㄜˇ ㄈㄨˋ ㄉㄜˊ', m: '可是，他再也沒有得到兔子，', w: [['兔', '兔子'], ['不可', '沒辦法'], ['復得', '再得到']] },
    { o: '而身為宋國笑。', z: 'ㄦˊ ㄕㄣ ㄨㄟˊ ㄙㄨㄥˋ ㄍㄨㄛˊ ㄒㄧㄠˋ', m: '他自己還被全宋國的人笑。', w: [['而', '而且'], ['身', '他自己'], ['為', '被'], ['宋國', '宋國的人'], ['笑', '笑他']] }
  ],
  art: () => gwFarm(`${gwStump(232, 170, 1)}${gwNong({ x: 146, y: 178, k: 1.05, a: 'sit', f: 'sleep' })}<g font-size="26"><text x="168" y="70">💤</text></g>${gwRab({ x: 316, y: 128, k: .8, flip: 1 })}`, { lab: '農夫坐在樹樁旁邊等兔子' }),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" stroke="${GI}" stroke-width="3"/>${gwMan({ x: 110, y: 194, k: 1.35, h: 'bun', c: '#4f8a7a', b: '#3a3140', a: 'point' })}<g transform="translate(270 178)" stroke="${GI}" stroke-width="3" stroke-linejoin="round"><path d="M-46 6V-96H46V6Z" fill="#b8402f"/><path d="M-34 6V-34H34V6Z" fill="#d9604c"/></g>${gwMan({ x: 270, y: 172, k: 1.05, h: 'bun', c: '#e0a63a', b: '#6b5a4a', a: 'sit', x2: `<path d="M-22-98L-24-118L-10-108L0-122L10-108L24-118L22-98Z" fill="#ffd23f" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/>` })}<g font-size="20" font-weight="900" fill="${GI}"><text x="34" y="34">韓非</text></g>`, 360, 210, '韓非跟國王說話'), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" stroke="${GI}" stroke-width="3"/>${gwMan({ x: 74, y: 196, k: 1.2, h: 'bun', c: '#4f8a7a', b: '#3a3140', a: 'up', f: 'laugh' })}${gwMan({ x: 300, y: 196, k: 1.15, h: 'bun', c: '#e0a63a', b: '#6b5a4a', a: 'sit', f: 'wow', x2: `<path d="M-22-98L-24-118L-10-108L0-122L10-108L24-118L22-98Z" fill="#ffd23f" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/>` })}<path d="M126 24H246Q262 24 262 40V92Q262 108 246 108H160L138 126L142 108H126Q110 108 110 92V40Q110 24 126 24Z" fill="#fff" stroke="${GI}" stroke-width="3"/><g transform="translate(150 96)">${gwRab({ k: .72 })}</g><g transform="translate(222 96)">${gwStump(0, 0, .62)}</g>`, 360, 210, '韓非在講小故事'), 's2'],
      [() => gwFarm(`${gwNong({ x: 176, y: 184, k: 1.22, a: 'point' })}${gwLei(232, 176, 1.05)}<g font-size="20" font-weight="900" fill="${GI}" stroke="#fff" stroke-width="4" paint-order="stroke"><text x="196" y="52">宋國的農夫</text></g>`, { lab: '宋國的農夫' }), 's3'],
      [() => gwFarm(`${gwStump(190, 178, 1.5)}${gwNong({ x: 74, y: 186, k: 1.02, a: 'point' })}<g font-size="20" font-weight="900" fill="${GI}" stroke="#fff" stroke-width="4" paint-order="stroke"><text x="248" y="140">樹樁</text></g>`, { lab: '田裡的樹樁' }), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎭', n: '古文劇場', o: 'o3', mute: 1, run: async x => {
      const lei = (a, b, r) => gwLei(a, b, .9, r), ACT = {
        a1: [() => `${gwStump(230, 172, 1.1)}${gwRab({ x: 60, y: 172, k: 1.1, m: 'run' })}`, () => `${gwStump(230, 172, 1.1)}${gwRab({ x: 60, y: 172, k: 1.1, m: 'run', cls: 'gwdash' })}<g class="gwbang" transform="translate(196 118)"><path d="M0-34L9-12L32-18L16 2L34 18L10 14L0 36L-9 14L-34 18L-16 2L-32-18L-9-12Z" fill="#ffd23f" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/></g><g class="gwaft">${gwRab({ x: 160, y: 176, k: 1.1, m: 'zz' })}</g>`, () => `${gwStump(230, 172, 1.1)}${gwRab({ x: 60, y: 172, k: 1.1, cls: 'gwstroll' })}`],
        a2: [() => `${gwStump(262, 172, 1)}${gwNong({ x: 120, y: 184, k: 1.12, a: 'point' })}${lei(170, 178, 0)}`, () => `${gwStump(262, 172, 1)}${lei(60, 190, 74)}${gwNong({ x: 188, y: 182, k: 1.12, a: 'sit' })}`, () => `${gwStump(262, 172, 1)}${gwNong({ x: 130, y: 184, k: 1.12, a: 'up', f: 'sad', cls: 'gwshk' })}<g class="gwshk">${lei(130, 82, 90)}</g>`],
        a3: [() => `${gwStump(236, 172, 1)}${gwNong({ x: 130, y: 182, k: 1.12, a: 'sit' })}`, () => `${gwStump(236, 172, 1)}${gwNong({ x: 130, y: 182, k: 1.12, a: 'sit', f: 'laugh' })}<circle cx="176" cy="74" r="5" fill="#fff" stroke="${GI}" stroke-width="2.6"/><circle cx="190" cy="60" r="7" fill="#fff" stroke="${GI}" stroke-width="2.6"/><ellipse cx="262" cy="50" rx="62" ry="38" fill="#fff" stroke="${GI}" stroke-width="3"/>${gwRab({ x: 250, y: 74, k: .8 })}<text x="292" y="44" font-size="24">❤️</text>`, () => `${gwStump(236, 172, 1)}${gwNong({ x: 90, y: 184, k: 1.1, a: 'wow', f: 'wow', cls: 'gwrun', flip: 1 })}${gwRab({ x: 300, y: 172, k: .9, flip: 1 })}`],
        a4: [() => `${gwNong({ x: 84, y: 186, k: 1.05, a: 'down' })}${gwMan({ x: 210, y: 180, k: .95, h: 'bun', c: '#7d6bb0' })}${gwMan({ x: 262, y: 188, k: .95, h: 'girl', c: '#e08aa0' })}${gwMan({ x: 314, y: 180, k: .95, h: 'boy', c: '#4f9a8a' })}`, () => `${gwNong({ x: 84, y: 186, k: 1.05, a: 'down', f: 'sad' })}${gwMan({ x: 210, y: 180, k: .95, h: 'bun', c: '#7d6bb0', a: 'point', f: 'laugh', flip: 1, cls: 'gwlaf' })}${gwMan({ x: 262, y: 188, k: .95, h: 'girl', c: '#e08aa0', f: 'laugh', a: 'hold', cls: 'gwlaf' })}${gwMan({ x: 314, y: 180, k: .95, h: 'boy', c: '#4f9a8a', f: 'laugh', a: 'up', cls: 'gwlaf' })}<g font-size="22" font-weight="900" fill="#c8402f"><text x="176" y="52">哈哈哈！</text></g>`, () => `${gwNong({ x: 84, y: 186, k: 1.05, a: 'wow', f: 'sad' })}${gwMan({ x: 210, y: 180, k: .95, h: 'bun', c: '#7d6bb0', f: 'wow' })}${gwMan({ x: 262, y: 188, k: .95, h: 'girl', c: '#e08aa0', f: 'wow' })}${gwMan({ x: 314, y: 180, k: .95, h: 'boy', c: '#4f9a8a', f: 'wow' })}<text x="104" y="60" font-size="26">❓</text>`]
      }, LN = { a1: 1, a2: 2, a3: 3, a4: 5 };
      x.mo('o3', 'quiet');
      for (const k of ['a1', 'a2', 'a3', 'a4']) {
        const l = x.P.L[LN[k]]; x.el.innerHTML = `<div class="gwln1"><p class="gwl sm">${gwZs(l.o, l.z)}</p></div><div class="gwthe" id="gwTh">${gwFarm(ACT[k][0](), { tree: 0 })}</div>${k === 'a2' ? `<div class="gwcap">${x.p('lei')}</div>` : ''}<div id="gwQ"></div>`; const th = h => { $('gwTh').innerHTML = gwFarm(h, { tree: 0 }); };
        if (k === 'a1') { await x.say('o3'); if (x.dead()) return; } if (k === 'a2') { await x.say('lei'); if (x.dead()) return; }
        await x.ask($('gwQ'), { q: k, o: [k + 'a', k + 'b'], y: k + 'y', n: k + 'n', two: 1, try: i => { th(ACT[k][i ? 2 : 1]()); x.show($('gwTh')); } }); if (k !== 'a4') await x.nextBtn('下一幕 ▶');
      }
      x.win('w3');
    } },
    { i: '🌾', n: '當農夫', o: 'o4', run: async x => {
      const crop = (n, i) => { const g = `stroke="${GI}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`; return [`<path d="M-8 0q2-6 8-6t8 6z" fill="#8a5b30" ${g}/>`, `<path d="M-8 0q2-6 8-6t8 6z" fill="#8a5b30" ${g}/><circle cx="0" cy="-7" r="3" fill="#f0cf9a" ${g}/>`, `<path d="M0 0V-12" ${g}/><path d="M0-10q-9-8-12-2q4 6 12 2q8-10 12-3q-4 7-12 3" fill="#6fbf52" ${g}/>`, `<path d="M0 0V-30M0-8q-12-10-15-4M0-14q12-10 15-4M0-24q-9-8-12-3" fill="none" stroke="#4f9a3a" stroke-width="5" stroke-linecap="round"/>`, `<path d="M0 0V-38M0-8q-14-10-16-3M0-14q14-10 16-3" fill="none" stroke="#7fa83a" stroke-width="5" stroke-linecap="round"/><path d="M0-34q16-6 15 14q-12 2-15-14z" fill="#f2b705" ${g}/>`, '', ''][Math.min(n, 4)]; };
      const weed = '<path d="M0 0Q-4-14-12-18M0 0Q0-18 2-24M0 0Q5-14 13-16" fill="none" stroke="#3f7f3a" stroke-width="6" stroke-linecap="round"/>';
      const play = async () => {
        let day = 1, wait = 0, dig = 0, wd = 3; const ev = gwShuf(['h1', 'h2', 'h3', 'h5', 'h6']); ev.splice(1, 0, 'h4');
        const spots = [[40, 176], [92, 192], [144, 176], [196, 192], [64, 204], [170, 206]];
        const scene = (o = {}) => gwFarm(`${gwStump(306, 160, .86)}${o.wait ? gwNong({ x: 254, y: 170, k: .82, a: 'sit', f: o.f || 'smile' }) : gwNong({ x: 254, y: 168, k: .82, a: 'point', flip: 1, f: o.f || 'smile' })}${o.wait ? '' : gwLei(218, 164, .74)}${spots.map(([a, b], i) => `<g transform="translate(${a} ${b}) scale(${dig > 4 ? 1.7 : 1.4})">${crop(dig, i)}</g>`).join('')}${Array.from({ length: Math.min(8, o.nw ? 0 : wd) }, (_, i) => `<g data-weed="${i}" transform="translate(${[66, 120, 18, 172, 92, 146, 40, 214][i]} ${[186, 184, 192, 186, 206, 204, 208, 206][i]})">${o.pull ? '<circle r="21" cy="-10" fill="transparent"/>' : ''}${weed}</g>`).join('')}${o.x || ''}`, { sky: o.sky, lab: '你的田' });
        const ui = (h, o, t = '') => { x.el.innerHTML = `<div class="gwdays">${[1, 2, 3, 4, 5, 6].map(d => `<i class="${d < day ? 'ok' : d === day ? 'cur' : ''}">${d}</i>`).join('')}</div><div id="gwFm">${scene(o)}</div>${t}<div id="gwDo">${h}</div>`; };
        while (day <= 6) {
          ui(`<h3 class="gwctr">第 ${day} 天早上，你要做什麼？</h3><div class="gwopt two big"><button data-d="w"><i>🪵</i>守著樹樁，等兔子</button><button data-d="k"><i>🌱</i>拿起農具，去種田</button></div>`, {});
          const c = await new Promise(r => { $('gwDo').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { e.stopPropagation(); r(b.dataset.d); } }; });
          if (c === 'w') { const k = ev[wait % 6]; wait++; wd = Math.min(8, wd + 2); x.hush(); const X = { h1: '<text x="244" y="92" font-size="28">🐦</text>', h2: '<text x="190" y="164" font-size="26">🐌</text>', h3: Array.from({ length: 16 }, (_, i) => `<path d="M${20 + i * 21} ${20 + (i * 37) % 70}l-6 18" stroke="#4fa3c7" stroke-width="4" stroke-linecap="round" class="gwrain"/>`).join(''), h4: gwRab({ x: 0, y: 0, k: .85, m: 'run', cls: 'gwjump' }), h5: '<text x="272" y="92" font-size="28">💤</text>', h6: gwMan({ x: 196, y: 164, k: .78, h: 'bun', c: '#7d6bb0', a: 'point' }) }[k]; ui('', { wait: 1, f: { h5: 'sleep', h3: 'sad', h4: 'wow' }[k], x: X, sky: k === 'h3' ? '#a9bccb' : '' }, `<div class="gwcap">${x.p(k)}<p class="gwcnt2">🐰 等到的兔子：<b>0</b> 隻　🌿 雜草變多了</p></div>`); S.no(); x.say(k); }
          else { x.mo('k0', 'quiet'); if (dig < 2) x.say('k0'); ui('', { pull: 1 }, `<p class="gwctr gwtip">👆 點雜草，把它拔起來</p>`); let left = Math.min(8, wd); await new Promise(r => { $('gwFm').onclick = e => { const w = e.target.closest('[data-weed]'); if (!w || w.dataset.x) return; w.dataset.x = 1; w.classList.add('gwpull'); beep([[420 + left * 30, .08]]); if (--left <= 0) r(); }; }); await x.wait(260); dig++; wd = 1; const k = 'k' + dig; ui('', { nw: 1, f: 'laugh' }, `<div class="gwcap">${x.p(k)}<p class="gwcnt2">🌾 種田的天數：<b>${dig}</b> 天</p></div>`); S.ok(); x.say(k); }
          await x.nextBtn(day < 6 ? '過一天 🌙' : '看看結果 ▶'); day++;
        }
        const z = dig === 0 ? 'z0' : dig < 4 ? 'z1' : dig < 6 ? 'z2' : 'z3'; day = 7;
        x.el.innerHTML = `<div class="gwres">${gwFarm(dig === 0 ? `${gwNong({ x: 84, y: 186, k: 1, f: 'sad' })}${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${130 + i * 40} ${194 + (i % 2) * 10})">${weed}</g>`).join('')}${gwMan({ x: 250, y: 164, k: .85, h: 'bun', c: '#7d6bb0', f: 'laugh', cls: 'gwlaf' })}${gwMan({ x: 306, y: 168, k: .85, h: 'girl', c: '#e08aa0', f: 'laugh', cls: 'gwlaf' })}` : `${gwNong({ x: 76, y: 188, k: 1.05, a: 'up', f: 'laugh' })}${Array.from({ length: dig }, (_, i) => `<g transform="translate(${148 + (i % 3) * 66} ${i < 3 ? 200 : 158})" stroke="${GI}" stroke-width="3" stroke-linejoin="round"><path d="M-24-22H24L18 2H-18Z" fill="#c98f52"/><path d="M-22-22q4-16 22-16t22 16z" fill="#f2b705"/><path d="M-20-12H20" stroke-width="2.4"/></g>`).join('')}`, { lab: '結果' })}<table><tr><th>🪵 守樹樁 ${wait} 天</th><th>🌱 種田 ${dig} 天</th></tr><tr><td>🐰 0 隻兔子</td><td>🌾 ${dig} 籃穀子</td></tr></table><div class="gwcap">${x.p(z)}</div></div>`; S[dig ? 'win' : 'no'](); x.say(z);
        return new Promise(r => { x.foot('<div class="frow"><button class="gwbtn b2" id="gwAg">換個選法，再玩一次</button><button class="gwbtn" id="gwNx">我知道了 ▶</button></div>'); $('gwAg').onclick = e => { e.stopPropagation(); x.foot(''); r(1); }; $('gwNx').onclick = e => { e.stopPropagation(); x.foot(''); r(0); }; });
      };
      while (await play()) { if (x.dead()) return; x.mo('o4', 'quiet'); } x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: async x => { const H = document.createElement('div'); x.el.appendChild(H); H.innerHTML = gwBig('守株待兔', 'ㄕㄡˇ ㄓㄨ ㄉㄞˋ ㄊㄨˋ'); x.say('o5'); await x.nextBtn('出題吧 ▶'); H.remove(); await gwQuiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y1', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y2', n: 'n2' }], 'w5')(x); } }
  ],
  more: [
    ['韓非是誰？', '<p>韓非是戰國時代韓國的公子（那時候的韓國，跟現在的韓國不一樣），大約活在兩千兩百多年前。他寫的書收在《韓非子》裡。守株待兔、自相矛盾，都是這本書裡的故事。</p>'],
    ['他為什麼說這個故事？', '<p>有些國王覺得，只要照以前的人的方法做就好。韓非說，時代不一樣了，還用老方法，就像農夫一直坐著等兔子。</p>'],
    ['「走」怎麼會是「跑」？', '<p>古時候「走」就是跑，慢慢走叫做「步」。現在還有一些詞留著以前的意思，像「奔走」。台語的「走」（tsáu）到今天也還是跑的意思！</p>'],
    ['「株」和「耒」是什麼？', '<p>「株」是樹木露在地面上的根和樹幹。「耒」是古時候翻土用的木頭農具，下面像叉子。</p>'],
    ['給大人：原文出處', '<p>《韓非子・五蠹》。不同版本開頭略有不同，有的寫「宋人有耕田者」，有的寫「宋有人耕田者」，意思一樣。我們用前一種。</p>']
  ]
};
