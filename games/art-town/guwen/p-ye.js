/* 【guwen/p-ye.js】古文好好玩・古詩：靜夜思（是霜還是月光、舉頭低頭） */
/* 李白的房間：c 窗簾拉上、h 手摸地板、o 舉頭 */
const gwRoom = (o = {}) => `<rect width="360" height="230" fill="${o.c ? '#3a3350' : '#4a4566'}"/><path d="M0 158H360V230H0Z" fill="${o.c ? '#5a4636' : '#7a5c42'}" ${gwST()}/><path d="M0 182H360M0 206H360" stroke="#4a3426" stroke-width="2.4"/><rect x="214" y="22" width="112" height="98" fill="#22305c" ${gwST(5)}/>${o.c ? '' : `${gwMoon(272, 62, 21)}<circle cx="232" cy="40" r="2" fill="#fff"/><circle cx="312" cy="98" r="2" fill="#fff"/>`}<path d="M270 22V120M214 72H326" ${gwST(4)}/>${o.c ? `<path d="M206 16H334V126Q322 118 310 126T286 126T262 126T238 126T206 126Z" fill="#b8573f" ${gwST()}/><path d="M232 18V122M262 18V122M292 18V122" ${gwST(2)} opacity=".4"/>` : `<path d="M206 16H222V126Q214 120 206 126ZM318 16H334V126Q326 120 318 126Z" fill="#b8573f" ${gwST()}/>`}${o.c ? '' : `<path d="M150 168H262L286 218H122Z" fill="#f4f6ff" opacity=".9"/><path d="M206 168L204 218M136 192H274" stroke="#8d8aa8" stroke-width="4"/>`}<g ${gwST()}><path d="M14 162V108H26V140H132V120H144V188H132V176H26V188H14Z" fill="#a9713f"/><path d="M24 128Q76 116 134 132V160H24Z" fill="#7aa3d8"/><ellipse cx="44" cy="128" rx="20" ry="10" fill="#fff"/></g>${o.x || ''}`;
const gwLi = o => gwMan(Object.assign({ h: 'bun', c: '#e9eef5', d: '#5b86c4', t: '#5b86c4', b: '#3a3140' }, o));
GWP.ye = {
  k: 'p', t: '靜夜思', z: 'ㄐㄧㄥˋ ㄧㄝˋ ㄙ', who: '李白', when: '唐朝・一千三百年前',
  T: {
    one: '半夜醒過來，地上白白亮亮的。那是什麼呢？',
    s1: '唐朝有一位很有名的詩人，叫做李白。他喜歡到處旅行，去過好多好多地方。',
    s2: '可是旅行要離開家很久。那時候沒有電話，也不能視訊，想家的時候，只能放在心裡。',
    s3: '有一個很安靜的晚上，李白睡不著。他看見床前的地上，白白亮亮的一片。',
    s4: '他想：天氣好冷，是地上結霜了嗎？霜，就是很冷的時候，水氣在地上結成的白白的冰。「靜夜思」，就是安靜的晚上，心裡在想的事。',
    qs: '李白看見什麼，覺得很奇怪？', qsa: '床前的地上，白白亮亮的', qsb: '床底下有一隻貓', qsc: '桌上有一杯牛奶', ys: '對！地上白白的，他還以為結霜了。', ns: '翻回去看看圖，地上有什麼？',
    wr: '四句都聽過了！李白先看地上，再看天上，最後把頭低下來。',
    o3: '地上白白的，是霜，還是月光？來當小偵探，三個方法都試試看！', t1: '摸摸看。手一點也不冰，也不會濕濕的。', t2: '把窗簾拉上。咦，白白的東西不見了！', t3: '看看窗戶外面。哇，月亮好亮好亮！',
    q3: '小偵探，地上白白的到底是什麼？', q3a: '從窗戶照進來的月光', q3b: '冰冰的霜', q3c: '打翻的牛奶', y3: '答對了！窗簾拉上就不見，所以是月光。', n3: '想想看，剛剛窗簾拉上的時候，發生了什麼事？',
    w3: '「疑是地上霜」的「疑是」，就是以為是。李白以為是霜，其實是明亮的月光。',
    o4: '「舉頭」是抬起頭，「低頭」是把頭低下來。聽聽要找什麼，幫李白動一動頭！', nu: '在上面還是下面？想一想再按。',
    i1: '找星星！', i2: '找李白的鞋子！', i3: '找屋頂上的貓！', i4: '找地上的影子！', i5: '找掉下來的葉子！', i6: '找月亮！', i7: '最後一題。想念故鄉的時候，詩裡的李白怎麼做？',
    r1: '舉頭，看到好多星星！', r2: '低頭，看到鞋子了！', r3: '舉頭，貓咪在屋頂上！', r4: '低頭，影子就在腳邊！', r5: '低頭，葉子掉在地上！', r6: '舉頭望明月，看到又圓又亮的月亮！', r7: '低頭思故鄉。他把頭低下來，靜靜的想家。',
    w4: '一抬頭，看到月亮。一低頭，想到家。兩個動作，就把想家的心情寫出來了。',
    o5: '「故鄉」這個詞，現在還在用。自己出生、長大的地方，就叫做故鄉。',
    q1: '哪一個人的心情，跟李白最像？', q1a: '小安去參加夏令營，晚上看到月亮，想起家裡的人', q1b: '小安看到月亮，想吃月餅', q1c: '小安覺得月亮太亮，把燈關掉', q1y: '對！離開家的時候，看到月亮就想家。', q1n: '李白看到月亮的時候，心裡在想什麼地方？',
    q2: '為什麼看到月亮，會想起遠方的家人？', q2a: '因為大家看到的是同一個月亮', q2b: '因為月亮上住著家人', q2c: '因為月亮會打電話', q2y: '對！離得再遠，抬頭看到的都是同一個月亮。', q2n: '你在家裡看月亮，家人在別的地方也看月亮，那是幾個月亮呢？',
    w5: '想念一個人的時候，可以抬頭看看月亮，也可以打電話告訴他：我想你了！'
  },
  L: [
    { o: '床前明月光，', z: 'ㄔㄨㄤˊ ㄑㄧㄢˊ ㄇㄧㄥˊ ㄩㄝˋ ㄍㄨㄤ', m: '床的前面，照著明亮的月光。', w: [['床前', '床的前面'], ['明月光', '明亮的月光']] },
    { o: '疑是地上霜。', z: 'ㄧˊ ㄕˋ ㄉㄧˋ ㄕㄤˋ ㄕㄨㄤ', m: '我還以為是地上結了一層霜。', w: [['疑是', '以為是'], ['地上', '地面上'], ['霜', '很冷的時候，在地上結成的白白的冰']] },
    { o: '舉頭望明月，', z: 'ㄐㄩˇ ㄊㄡˊ ㄨㄤˋ ㄇㄧㄥˊ ㄩㄝˋ', m: '抬起頭，看著明亮的月亮。', w: [['舉頭', '抬起頭'], ['望', '往遠遠的地方看'], ['明月', '明亮的月亮']] },
    { o: '低頭思故鄉。', z: 'ㄉㄧ ㄊㄡˊ ㄙ ㄍㄨˋ ㄒㄧㄤ', m: '低下頭，想念我的家鄉。', w: [['低頭', '把頭低下來'], ['思', '想念'], ['故鄉', '自己出生、長大的地方']] }
  ],
  art: () => gwPic(gwRoom({ x: gwLi({ x: 180, y: 206, k: 1, a: 'down', flip: 1 }) }), 360, 210, '李白在房間裡看月光'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwMt(80, 140, 90, 84)}${gwMt(210, 140, 80, 64, '#93a7c9')}${gwBg.land(136)}<path d="M150 214Q210 176 190 158T250 134" fill="none" stroke="#f3e2bb" stroke-width="22" stroke-linecap="round"/>${gwHorse({ x: 272, y: 194, k: .9 })}${gwLi({ x: 120, y: 196, k: 1.1, a: 'point' })}${gwLab(120, 40, '李白')}`), 's1'],
      [() => gwPic(`${gwBg.night()}${gwBg.land(150, '#4f7a5a')}${gwLi({ x: 78, y: 196, k: 1.05, a: 'hold', f: 'sad' })}<circle cx="120" cy="96" r="6" fill="#fff" ${gwST(2.4)}/><circle cx="142" cy="84" r="9" fill="#fff" ${gwST(2.4)}/><ellipse cx="244" cy="78" rx="96" ry="60" fill="#fffaf0" ${gwST()}/>${gwHouse(226, 118, .8, { l: 1 })}${gwTree(300, 116, .5)}`), 's2'],
      [() => gwPic(gwRoom({ x: gwLi({ x: 92, y: 192, k: .92, a: 'sit', f: 'wow' }) }), 360, 230), 's3'],
      [() => gwPic(`<g transform="scale(1)">${gwRoom({ x: gwLi({ x: 84, y: 196, k: .92, a: 'point', f: 'wow' }) + gwSay2(176, 92, 118, '是霜嗎？', { d: -30, t: -10, s: 22 }) })}</g>`, 360, 230), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🔍', n: '是霜嗎？', o: 'o3', run: async x => {
      const D = {}, S0 = () => ({ x: gwLi({ x: 92, y: 200, k: .95, f: 'wow' }) }), W = { t1: { x: gwLi({ x: 156, y: 222, k: .95, a: 'point', f: 'smile' }) + gwSay2(276, 176, 116, '不冰耶！', { d: -40, t: -26 }) }, t2: { c: 1, x: gwLi({ x: 170, y: 204, k: .95, a: 'up', f: 'wow' }) }, t3: { x: gwLi({ x: 178, y: 208, k: .95, a: 'point', f: 'laugh' }) + `<circle cx="272" cy="62" r="34" fill="none" stroke="#ffd23f" stroke-width="6" class="gwring"/>` } };
      x.el.innerHTML = `${gwLnB(x, 1)}<div id="gwPc">${gwPic(gwRoom(S0()), 360, 230, '房間')}</div><div class="gwact" style="--n:3"><button data-f="t1"><i>✋</i>摸摸看</button><button data-f="t2"><i>🪟</i>拉窗簾</button><button data-f="t3"><i>👀</i>看窗外</button></div>`;
      await gwOn(x, x.el, (f, b) => { D[f] = 1; b.classList.add('ok'); $('gwPc').innerHTML = gwPic(gwRoom(W[f]), 360, 230, '房間'); x.ok(f); return D.t1 && D.t2 && D.t3; }, () => [...x.el.querySelectorAll('[data-f]')].find(b => !D[b.dataset.f]));
      await x.nextBtn('我知道答案了 ▶'); x.el.querySelector('.gwact').remove(); const Q = document.createElement('div'); x.el.appendChild(Q); await x.ask(Q, { q: 'q3', o: ['q3a', 'q3b', 'q3c'], y: 'y3', n: 'n3' }); x.win('w3');
    } },
    { i: '🌙', n: '舉頭低頭', o: 'o4', mute: 1, run: async x => {
      /* 上半是天，下半是地；按舉頭低頭會上下移動 */
      const IT = [['i1', 'r1', 1, 'star'], ['i2', 'r2', 0, 'shoe'], ['i3', 'r3', 1, 'cat'], ['i5', 'r5', 0, 'leaf'], ['i4', 'r4', 0, 'shad'], ['i6', 'r6', 1, 'moon']], Q = gwShuf(IT.slice(0, 5)).concat([IT[5], ['i7', 'r7', 0, 'home']]); let up = 0, n = 0, got = {};
      const ring = (a, b, r) => `<circle cx="${a}" cy="${b}" r="${r}" fill="none" stroke="#ff7a2f" stroke-width="6" class="gwfade"/>`;
      const sc = () => { const g = k => got[k] === 1; return `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="天上和地上"><g class="gwpan" style="transform:translateY(${up ? 0 : -206}px)"><g transform="scale(1)"><rect width="360" height="300" fill="#2b3a67"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 83 + 20) % 356}" cy="${(i * 47 + 12) % 120}" r="${1.8 + i % 3 * .7}" fill="#fff6d0"/>`).join('')}<g fill="#ffe27a" ${gwST(2)}>${[[60, 44], [106, 84], [40, 108]].map(([a, b]) => `<path transform="translate(${a} ${b})" d="M0-12L4-4L12-3L6 3L8 11L0 7L-8 11L-6 3L-12-3L-4-4Z"/>`).join('')}</g>${gwMoon(196, 66, 30)}<path d="M236 230V176H366V230Z" fill="#f3dcb4" ${gwST()}/><path d="M218 180Q236 172 248 134H366V180Z" fill="#6f8396" ${gwST()}/><g transform="translate(300 134)" font-size="40" text-anchor="middle"><text>🐈</text></g><path d="M0 268Q180 252 366 268V440H0Z" fill="#6d8f74" ${gwST()}/>${gwTree(34, 292, 1, '#3f7f5a')}</g>
        <ellipse cx="236" cy="420" rx="72" ry="13" fill="#2b2a3a" opacity=".45"/>${gwLi({ x: 180, y: 418, k: 1.25, f: up ? 'wow' : got.home ? 'sad' : 'smile', a: up ? 'up' : got.home ? 'hold' : 'down' })}<path d="M160 416h16v10h-22zM184 416h16l6 10h-22z" fill="#c8402f" ${gwST(2.4)}/><g transform="translate(70 402)"><path d="M0-14Q16-8 14 8Q0 14-12 4Q-12-8 0-14ZM-12 4L-20 12" fill="#e8743a" ${gwST(2.6)}/></g>${g('star') ? ring(60, 44, 22) + ring(106, 84, 22) : ''}${g('moon') ? ring(196, 66, 44) : ''}${g('cat') ? ring(300, 120, 32) : ''}${g('shoe') ? ring(180, 420, 32) : ''}${g('leaf') ? ring(70, 400, 28) : ''}${g('shad') ? ring(262, 420, 34) : ''}${got.home ? `<g class="gwup"><circle cx="216" cy="306" r="5" fill="#fff" ${gwST(2)}/><circle cx="232" cy="294" r="8" fill="#fff" ${gwST(2)}/><ellipse cx="292" cy="266" rx="62" ry="38" fill="#fffaf0" ${gwST()}/>${gwHouse(292, 292, .52, { l: 1 })}</g>` : ''}</g></svg>`; };
      x.el.innerHTML = `<div class="gwask"><h3 id="gwIq" class="gwctr"></h3></div><div id="gwPc">${sc()}</div><div class="gwact"><button data-f="1"><i>⬆️</i>舉頭</button><button data-f="0"><i>⬇️</i>低頭</button></div>`; x.mo('o4', 'quiet'); await x.say('o4'); if (x.dead()) return;
      while (n < Q.length) { const [q, r, u, k] = Q[n]; $('gwIq').innerHTML = `${gwFmt(x.txt(q))} ${x.btn(q)}`; x.say(q); await gwOn(x, x.el.querySelector('.gwact'), f => { if (+f !== u) return void x.no('nu'); up = u; got = { [k]: 1 }; $('gwPc').innerHTML = sc(); x.ok(r); return true; }, w => x.el.querySelector(`.gwact [data-f="${w ? 1 - u : u}"]`)); n++; if (n < Q.length) await x.nextBtn(`下一題（${n}／${Q.length}）▶`); }
      await x.wait(gvAuto() ? 2600 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('故鄉', 'ㄍㄨˋ ㄒㄧㄤ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['李白是誰？', '<p>李白（701～762）是唐朝最有名的詩人之一。他的詩想像力很豐富，後來的人叫他「詩仙」，就是像神仙一樣會寫詩的人。</p>'],
    ['「床」真的是睡覺的床嗎？', '<p>大部分的課本說是睡覺的床。也有學者說，可能是一種可以摺起來的椅子，或是水井旁邊的欄杆。古時候的「床」不只一種意思，到現在還有人在討論。</p>'],
    ['為什麼我看過不一樣的字？', '<p>比較早的書裡寫的是「床前看月光」「舉頭望山月」。後來大家念來念去，慢慢變成現在課本上的「床前明月光」「舉頭望明月」。兩種意思差不多。</p>'],
    ['霜和雪一樣嗎？', '<p>不一樣。雪是從天上飄下來的。霜是地面太冷，空氣裡的水氣直接在草上、地上結成的冰。</p>']
  ]
};
