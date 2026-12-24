/* 【guwen/p-e.js】古文好好玩・古詩：詠鵝（幫鵝塗顏色、左掌右掌划水找朋友、換你詠一隻動物） */
const gwPond = (h, lab = '池塘裡的鵝', c = '#8fd3b0') => gwPic(`${gwBg.day()}${gwBg.land(104)}<g opacity=".95">${gwBg.water(126, c)}</g>${gwTree(326, 118, .7)}${gwTree(20, 116, .55)}${h}`, 360, 210, lab);
GWP.e = {
  k: 'p', t: '詠鵝', z: 'ㄩㄥˇ ㄜˊ', who: '駱賓王', when: '唐朝・一千三百多年前',
  T: {
    one: '一隻大白鵝，伸長脖子唱歌。這首詩，聽說是七歲的小朋友寫的！',
    s1: '一千三百多年前的唐朝，有一個小男孩，叫做駱賓王。他家附近有一個池塘，池塘裡養著大白鵝。',
    s2: '聽說他七歲那年，有客人來家裡玩。客人指著池塘裡的鵝說：你可以用牠作一首詩嗎？',
    s3: '駱賓王看著鵝。鵝伸長了脖子，嘎嘎嘎，叫得好大聲，好像在唱歌。',
    s4: '他想了一下，就大聲念出一首詩，大家都嚇了一跳！「詠鵝」的「詠」，就是用詩來寫一樣東西。',
    qs: '七歲的駱賓王，為什麼寫鵝呢？', qsa: '客人指著鵝，請他作詩', qsb: '他的鵝走丟了', qsc: '他肚子餓，想吃東西', ys: '對！他一邊看著鵝，一邊就把詩作出來了。', ns: '翻回去聽聽看，客人用手指著什麼？',
    wr: '四句都聽過了！第一句只有三個字，就是一直叫：鵝，鵝，鵝！',
    o3: '哎呀，顏色都不見了！詩裡藏著三個顏色。先選一個顏色，再塗到對的地方。', nc: '再看看上面的詩，這裡是什麼顏色？', cw: '白毛！鵝的羽毛是白色的。', cg: '綠水！池塘裡的水，看起來綠綠的。', cr: '紅掌！鵝的腳掌是紅色的，在水裡划呀划。',
    g4: '還有一句，曲項向天歌。把鵝的頭往上拉，讓牠對著天空唱歌！', g4y: '嘎！脖子彎彎的，對著天空唱歌。這就是曲項向天歌。', w3: '白、綠、紅，三個顏色都在詩裡。詩人眼睛看得好仔細！',
    o4: '「撥」就是往後划水。左掌、右掌，輪流按，鵝就會往前游。去找牠的朋友吧！', tw: '只划同一邊，鵝在轉圈圈了！左掌、右掌要輪流划。', f1: '找到第一隻鵝了！', f2: '找到第二隻鵝了！', f3: '找到第三隻鵝了！鵝，鵝，鵝，大家一起唱歌！', w4: '紅掌撥清波，就是紅紅的腳掌，划開清清的水。你划得真好！',
    o5: '換你來當小詩人！先選一隻動物，再幫牠選三句話。看看顏色，看看牠在做什麼。', an: '你想寫哪一隻動物？', l1: '牠在做什麼？', l2: '牠是什麼顏色？', l3: '最後一句，你喜歡哪一個？',
    ca: '貓，貓，貓，', ca1: '抬頭對我叫。', ca2: '伸手抓泡泡。', ca3: '黑毛亮又亮，', ca4: '花毛軟綿綿，', ca5: '白腳輕輕跑。', ca6: '長尾搖一搖。',
    fi: '魚，魚，魚，', fi1: '張口吐泡泡。', fi2: '轉身尾巴搖。', fi3: '紅鱗閃閃亮，', fi4: '金鱗像陽光，', fi5: '綠水當跑道。', fi6: '躲進綠水草。',
    ro: '雞，雞，雞，', ro1: '天亮大聲叫。', ro2: '抬頭踏步走。', ro3: '紅冠頭上戴，', ro4: '花羽亮又亮，', ro5: '黃腳地上跳。', ro6: '黃嘴找草苗。',
    w5: '你也作了一首詩！看清楚顏色，看清楚牠在做什麼，就寫得出來。駱賓王也是這樣寫的。'
  },
  L: [
    { o: '鵝，鵝，鵝，', z: 'ㄜˊ ㄜˊ ㄜˊ', m: '大白鵝，大白鵝，大白鵝！', w: [['鵝', '大白鵝。叫三聲，好像在跟牠打招呼'], ['鵝', ''], ['鵝', '']] },
    { o: '曲項向天歌。', z: 'ㄑㄩ ㄒㄧㄤˋ ㄒㄧㄤˋ ㄊㄧㄢ ㄍㄜ', m: '脖子彎彎的，對著天空唱歌。', w: [['曲', '彎彎的'], ['項', '脖子'], ['向天', '對著天空'], ['歌', '唱歌']] },
    { o: '白毛浮綠水，', z: 'ㄅㄞˊ ㄇㄠˊ ㄈㄨˊ ㄌㄩˋ ㄕㄨㄟˇ', m: '白白的羽毛，漂在綠綠的水面上。', w: [['白毛', '白色的羽毛'], ['浮', '漂在水面上'], ['綠水', '綠綠的水']] },
    { o: '紅掌撥清波。', z: 'ㄏㄨㄥˊ ㄓㄤˇ ㄅㄛ ㄑㄧㄥ ㄅㄛ', m: '紅紅的腳掌，划開清清的水波。', w: [['紅掌', '紅色的腳掌'], ['撥', '往後划開'], ['清波', '清清的水波']] }
  ],
  art: () => gwPond(`${gwGoose({ x: 170, y: 186, k: 1.2, n: 'sing' })}<path d="M88 176q22-8 44 0t44 0t44 0V214H88Z" fill="#8fd3b0"/><path d="M96 180q20-8 40 0t40 0t40 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPond(`${gwHouse(76, 126, .9)}${gwMan({ x: 176, y: 140, k: .82, h: 'boy', c: '#e0a63a', s: 1 })}${gwGoose({ x: 262, y: 186, k: .72 })}${gwGoose({ x: 126, y: 196, k: .56, flip: 1 })}${gwLab(176, 32, '駱賓王，七歲')}`), 's1'],
      [() => gwPond(`${gwMan({ x: 66, y: 142, k: 1, h: 'cap', c: '#7d6bb0', b: '#6b5a4a', a: 'point' })}${gwMan({ x: 146, y: 142, k: .8, h: 'boy', c: '#e0a63a', s: 1 })}${gwGoose({ x: 264, y: 192, k: .95, flip: 1 })}`), 's2'],
      [() => gwPond(`${gwGoose({ x: 170, y: 196, k: 1.3, n: 'sing' })}${gwLab(292, 56, '嘎嘎嘎！', 24, '#c8402f')}`), 's3'],
      [() => gwPond(`${gwMan({ x: 92, y: 146, k: 1.02, h: 'boy', c: '#e0a63a', s: 1, a: 'up', f: 'laugh' })}${gwSay2(210, 62, 170, '鵝，鵝，鵝…', { d: -50, t: -14, h: 44, s: 24 })}${gwMan({ x: 214, y: 146, k: .86, h: 'cap', c: '#7d6bb0', b: '#6b5a4a', a: 'wow', f: 'wow' })}${gwGoose({ x: 290, y: 198, k: .62 })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎨', n: '塗顏色', o: 'o3', run: async x => {
      const C = { w: '', g: '', r: '' }, G0 = '#e3ddcf', V = { w: ['白', '#ffffff'], g: ['綠', '#6fc79a'], r: ['紅', '#e8452f'] }; let sel = '', nk = 'low';
      const pic = big => gwPic(`${gwBg.day()}${gwBg.land(92)}<g data-f="p:g" class="gwtap"><g>${gwBg.water(150, C.g || G0)}</g><circle data-h cx="44" cy="196" r="30" fill="#fff" fill-opacity=".01"/></g><g data-f="p:w" class="gwtap">${gwGoose({ x: 160, y: 196, k: 1.45, n: nk, w: C.w || G0, f: C.r || G0, b: big ? '#ff9a3c' : C.w ? '#ff9a3c' : G0 })}</g><g data-f="p:r" class="gwtap"><circle cx="164" cy="200" r="25" fill="transparent"/></g>${big && nk === 'sing' ? `<g class="gwup">${gwLab(290, 62, '♪ 嘎～', 28, '#c8402f')}</g>` : ''}`, 360, 230, '還沒塗顏色的鵝');
      x.el.innerHTML = `${gwLnB(x, [2, 3])}<div id="gwPc">${pic()}</div><div class="gwpots" id="gwPo">${['r', 'w', 'g'].map(k => `<button data-f="c:${k}"><i style="background:${V[k][1]}"></i>${V[k][0]}</button>`).join('')}</div>`;
      const left = () => ['w', 'g', 'r'].find(k => !C[k]), q = s => x.el.querySelector(s === 'p:g' ? '[data-h]' : `[data-f="${s}"]`);
      await gwOn(x, x.el, (f, b) => { const [a, k] = f.split(':'); if (a === 'c') { if (C[k]) return; sel = k; S.tap(); x.el.querySelectorAll('.gwpots .sel').forEach(z => z.classList.remove('sel')); b.classList.add('sel'); return; } if (C[k]) return; if (!sel) { x.el.querySelectorAll('.gwpots button').forEach(z => z.classList.add('gwnud')); return; } if (sel !== k) return void x.no('nc'); C[k] = V[k][1]; sel = ''; x.el.querySelectorAll('.gwpots .sel').forEach(z => { z.classList.remove('sel'); z.disabled = true; }); $('gwPc').innerHTML = pic(); x.ok({ w: 'cw', g: 'cg', r: 'cr' }[k]); return !left(); }, w => (w && !sel ? q('c:' + left()) : w ? q('p:' + ['w', 'g', 'r'].find(k => k !== sel && !C[k])) : sel ? q('p:' + sel) : q('c:' + left())));
      await x.nextBtn('還有一句 ▶'); x.el.innerHTML = `${gwLnB(x, 1)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('⬆ 頭往上抬')}`; const D = () => { const t = document.createElement('div'); t.innerHTML = pic(1); $('gwC').innerHTML = t.firstChild.innerHTML; }; D(); x.mo('g4');
      await gwPath(x, $('gwC'), [[250, 168], [246, 128], [240, 92], [230, 52]], n => { nk = n < 2 ? 'low' : n < 4 ? 'fwd' : 'sing'; D(); }, { r: 44 }); beep([[392, .16], [523, .16], [440, .3]]); x.ok('g4y'); await x.wait(gvAuto() ? 2600 : 300); x.win('w3');
    } },
    { i: '🦢', n: '划水', o: 'o4', run: async x => {
      const ft = `<svg viewBox="-20 -22 40 34" width="46" height="38" style="margin:0 auto"><path d="M0-20V-8" stroke="${GI}" stroke-width="8" stroke-linecap="round"/><path d="M0-10L-17 6Q-9 5-6 10Q0 4 6 10Q9 5 17 6Z" fill="#e8452f" ${gwST(2.6)}/></svg>`; let p = 0, last = '', spin = 0, fr = 0; const F = [330, 640, 950], stp = 78, N = 12;
      const pic = () => { const X = 60 + p * stp, cam = Math.max(0, X - 110); return `<svg viewBox="0 0 360 210" class="gwpic" role="img" aria-label="鵝在池塘裡游"><g class="gwpan" style="transform:translateX(${-cam}px)">${`<rect width="1300" height="210" fill="#bfe6ff"/>${[80, 300, 560, 800, 1060].map((a, i) => gwCloud(a, 30 + i % 2 * 14, .8)).join('')}<path d="M-4 96Q160 84 320 96T640 92T960 96T1310 92V214H-4Z" fill="#a9cf7f" ${gwST()}/>${[30, 210, 420, 520, 760, 880, 1120, 1240].map((a, i) => gwTree(a, 106, .6 + i % 3 * .1)).join('')}<path d="M-4 118H1310V214H-4Z" fill="#8fd3b0" ${gwST()}/>${Array.from({ length: 22 }, (_, i) => `<path d="M${i * 60 + 6} ${140 + i * 29 % 60}q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}`}${F.map((a, i) => (i < fr ? '' : gwGoose({ x: a, y: 176, k: .72, flip: 1, w: ['#fff', '#fff3d6', '#e9eef5'][i] }))).join('')}</g><g class="gwpan" style="transform:translateX(${X - cam}px)">${[2, 1, 0].filter(i => i < fr).map(i => gwGoose({ x: -52 - i * 40, y: 158 - i * 5, k: .46, n: 'sing', w: ['#fff', '#fff3d6', '#e9eef5'][i] })).join('')}<g ${spin ? 'class="gwspin"' : ''}>${gwGoose({ y: 184, k: .86, n: fr > 2 ? 'sing' : 'fwd' })}</g></g><path d="M0 178H360V210H0Z" fill="#8fd3b0" opacity=".45"/></svg>`; };
      const ui = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = F.map((_, i) => `<span class="${i < fr ? 'ok' : ''}">鵝</span>`).join(''); };
      x.el.innerHTML = '<div id="gwPc"></div><div class="gwgot" id="gwCn"></div><div class="gwact" style="--n:2"><button data-f="l">' + ft + '左掌</button><button data-f="r">' + ft + '右掌</button></div>'; ui();
      await gwOn(x, x.el, f => { if (f === last) { if (!spin) { spin = 1; ui(); x.no('tw'); setTimeout(() => { spin = 0; if (!x.dead()) ui(); }, 900); } return; } last = f; spin = 0; p++; gwSfx('splash'); const n = F.filter(a => 60 + p * stp >= a - 60).length; if (n > fr) { fr = n; x.ok('f' + n); } ui(); return fr >= 3; }, w => x.el.querySelector(`[data-f=${w ? last || 'l' : last === 'l' ? 'r' : 'l'}]`));
      await x.wait(gvAuto() ? 3000 : 400); await gvSay(x.P.L.map(l => l.o)); if (!x.dead()) x.win('w4');
    } },
    { i: '✍️', n: '我也會寫', o: 'o5', run: async x => {
      const A = { ca: '🐱', fi: '🐟', ro: '🐓' }, NM = { ca: '貓', fi: '魚', ro: '公雞' }, G = []; let an = '';
      const poem = () => `<div class="gwpoem"><p style="font-size:44px!important;line-height:1.2">${an ? A[an] : '🖌️'}</p>${G.map(k => `<p>${x.T[k]}</p>`).join('')}</div>`;
      const pick = (q, L) => { x.el.innerHTML = `${an ? poem() : ''}<div class="gwask"><h3>${gwFmt(x.txt(q))} ${x.btn([q, ...L.filter(k => k in x.T && k.length > 2)])}</h3><div class="gwopt two big">${L.map(k => `<button data-f="${k}">${A[k] ? `<i>${A[k]}</i>${NM[k]}` : x.T[k]}</button>`).join('')}</div></div>`; if (an) x.show(x.el.lastChild); return gwOn(x, x.el, k => { S.tap(); return true; }, () => x.el.querySelector('[data-f]')); };
      an = await pick('an', ['ca', 'fi', 'ro']); G.push(an); for (const [q, i] of [['l1', 1], ['l2', 3], ['l3', 5]]) { x.say(q); G.push(await pick(q, [an + i, an + (i + 1)])); }
      x.hush(); x.el.innerHTML = `${poem()}<div class="frow"><button class="gwbtn b2" id="gwRd">🔊 聽我的詩</button></div>`; $('gwRd').onclick = e => { e.stopPropagation(); gvSay(G.map(x.txt)); }; S.ok(); await x.say(G, { must: 1 }); if (!x.dead()) x.win('w5');
    } }
  ],
  more: [
    ['駱賓王是誰？', '<p>駱賓王是唐朝初年的詩人，大約活在一千三百多年前。後來的人把他和王勃、楊炯、盧照鄰合起來，叫做「初唐四傑」，就是唐朝剛開始時四位很會寫文章的人。</p>'],
    ['真的是七歲寫的嗎？', '<p>古書上說這是他七歲時作的。因為是很久以前的人記下來的，我們沒辦法親自確定，所以說「聽說」。</p>'],
    ['「曲」為什麼念ㄑㄩ？', '<p>「曲」有兩個念法。念ㄑㄩ，是彎彎的意思，像「彎曲」。念ㄑㄩˇ，是歌，像「歌曲」。這裡說的是脖子彎彎的，所以念ㄑㄩ。</p>'],
    ['「歌」和「波」念起來很像？', '<p>對！「歌」和「波」最後的聲音很接近，這叫做「押韻」。押韻的詩念起來很順，也比較好背。</p>']
  ]
};
