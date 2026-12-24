/* 【guwen/p-xi.js】古文好好玩・古詩：題西林壁（繞著山走一圈、退後一步猜東西） */
/* 會轉的山：五座山峰排成一排。a 角度（0 正面，90 側面），k 大小，dy 上下 */
const GWRG = [[-4.4, .3, 62], [-2.3, -.4, 92], [0, .2, 124], [2.2, -.3, 100], [4.4, .3, 70]];
const gwRidge = (a, k = 1, cx = 180, by = 172) => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return GWRG.map(([x, z, h], i) => ({ X: x * c + z * s, d: -x * s + z * c, h, i })).sort((p, q) => q.d - p.d).map(p => { const f = 1 - p.d * .035, w = 44 * k * f, h = p.h * k * f, X = cx + p.X * 32 * k, sh = Math.round(110 + p.d * 9); return `<path d="M${X - w} ${by}Q${X - w * .5} ${by - h * .52} ${X - w * .16} ${by - h * .92}Q${X} ${by - h * 1.06} ${X + w * .18} ${by - h * .9}Q${X + w * .52} ${by - h * .5} ${X + w} ${by}Z" fill="rgb(${sh - 26},${sh + 34},${sh})" ${gwST()}/><path d="M${X + w * .06} ${by - h * .84}Q${X + w * .3} ${by - h * .46} ${X + w * .24} ${by - h * .2}" fill="none" ${gwST(2)} opacity=".3"/>`; }).join(''); };
const gwSu = o => gwMan(Object.assign({ h: 'cap', c: '#5f8f86', b: '#3a3140' }, o));
GWP.xi = {
  k: 'p', t: '題西林壁', z: 'ㄊㄧˊ ㄒㄧ ㄌㄧㄣˊ ㄅㄧˋ', who: '蘇軾', when: '宋朝・九百多年前',
  T: {
    one: '同一座山，從旁邊看、從前面看，怎麼都不一樣？',
    s1: '宋朝有一位很有名的詩人，叫做蘇軾，大家也叫他蘇東坡。他會寫詩、會寫字、會畫畫，還很愛吃美食。',
    s2: '有一年，他到廬山去玩。廬山，是中國一座很大、很漂亮的山。',
    s3: '他在山裡走了十幾天。咦，好奇怪，每走到一個地方，山的樣子就不一樣！',
    s4: '他走到一間叫做西林寺的寺廟，就把這首詩寫在牆壁上。「題」，就是寫上去。「壁」，就是牆壁。',
    qs: '蘇軾把詩寫在哪裡？', qsa: '西林寺的牆壁上', qsb: '一片樹葉上', qsc: '自己的衣服上', ys: '對！「題西林壁」，就是寫在西林寺的牆壁上。', ns: '翻回去看看圖，他拿著筆，寫在什麼地方？',
    wr: '四句都聽過了！明明走在山裡，為什麼反而看不清楚山呢？',
    o3: '跟著蘇軾，繞著山走一圈！用手指左右滑，看看山會變成什麼樣子。', g1: '「橫看成嶺」。「嶺」，是長長的、連在一起的山。走到看得到嶺的地方！', y1: '找到了！從正面看，山長長的連成一排，這就是嶺。', g2: '「側成峰」。「側」是旁邊，「峰」是高高尖尖的山頂。走到看得到峰的地方！', y2: '找到了！從旁邊看，山變成高高尖尖的一座，這就是峰。', g3: '「遠近高低各不同」。四個地方都去看看！', v1: '從遠的地方看，山變得小小的。', v2: '走近看，好大一座山！', v3: '從高的地方往下看，看到好多山頂。', v4: '從低的地方往上看，山好像碰到天了。', w3: '山沒有變，變的是我們站的地方。',
    o4: '站得太近，只看得到一點點。猜猜看，這是什麼？看不出來，就往後退一步！', bk: '往後退一步', nn: '再退後一步看看！', z1: '是大白鵝！剛剛看到的是牠的嘴巴。', z2: '是老虎！剛剛看到的是牠的條紋。', z3: '是一座廟！剛剛看到的是紅色的柱子。', w4: '太靠近，就看不到全部。退後一步，就看清楚了。這就是「不識廬山真面目，只緣身在此山中」！',
    o5: '「廬山真面目」現在還常常用，意思是一個人或一件事真正的樣子。',
    q1: '你和弟弟吵架，兩個人都說自己對，怎麼辦比較好？', q1a: '問問在旁邊看的人，再想想弟弟怎麼想', q1b: '比誰的聲音比較大', q1c: '以後都不跟他說話', q1y: '對！旁邊的人看得比較清楚，換一個地方想，也會不一樣。', q1n: '自己在事情裡面，常常看不清楚。誰可以看得比較清楚？',
    q2: '桌上寫了一個「6」，坐在對面的人說是「9」。誰說得對？', q2a: '兩個人都對，因為坐的地方不一樣', q2b: '只有我對', q2c: '兩個人都錯', q2y: '對！同一樣東西，從不同的地方看，會不一樣。', q2n: '拿一張紙寫個 6，再走到對面看看！',
    w5: '看一件事情，多換幾個地方看看，多聽聽別人怎麼說，就會更清楚。'
  },
  L: [
    { o: '橫看成嶺側成峰，', z: 'ㄏㄥˊ ㄎㄢˋ ㄔㄥˊ ㄌㄧㄥˇ ㄘㄜˋ ㄔㄥˊ ㄈㄥ', m: '從正面看，是長長的山嶺。從旁邊看，是高高的山峰。', w: [['橫看', '從正面看'], ['成', '變成'], ['嶺', '長長的、連在一起的山'], ['側', '旁邊'], ['成', '變成'], ['峰', '高高尖尖的山頂']] },
    { o: '遠近高低各不同。', z: 'ㄩㄢˇ ㄐㄧㄣˋ ㄍㄠ ㄉㄧ ㄍㄜˋ ㄅㄨˋ ㄊㄨㄥˊ', m: '從遠處、近處、高處、低處看，樣子都不一樣。', w: [['遠近', '遠的地方和近的地方'], ['高低', '高的地方和低的地方'], ['各', '每一個都'], ['不同', '不一樣']] },
    { o: '不識廬山真面目，', z: 'ㄅㄨˊ ㄕˋ ㄌㄨˊ ㄕㄢ ㄓㄣ ㄇㄧㄢˋ ㄇㄨˋ', m: '我認不出廬山真正的樣子，', w: [['不識', '認不出來'], ['廬山', '一座很大的山的名字'], ['真面目', '真正的樣子']] },
    { o: '只緣身在此山中。', z: 'ㄓˇ ㄩㄢˊ ㄕㄣ ㄗㄞˋ ㄘˇ ㄕㄢ ㄓㄨㄥ', m: '只因為我自己就在這座山裡面。', w: [['只緣', '只因為'], ['身', '自己的身體'], ['在', ''], ['此', '這'], ['山中', '山裡面']] }
  ],
  art: () => gwPic(`${gwBg.day()}${gwRidge(12, .98, 200, 160)}${gwBg.land(154)}${gwSu({ x: 74, y: 202, k: 1.15, a: 'point' })}${gwPine(330, 200, .9)}`, 360, 210, '蘇軾看廬山'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwSu({ x: 110, y: 196, k: 1.35, a: 'up', f: 'laugh' })}<text x="206" y="90" font-size="44">🖌️</text><text x="272" y="90" font-size="44">🎨</text><text x="236" y="156" font-size="44">🍖</text>${gwLab(110, 30, '蘇軾')}`, 360, 210, '蘇軾'), 's1'],
      [() => gwPic(`${gwBg.day()}${gwRidge(0, 1.05, 200, 160)}${gwCloud(120, 96, 1.3)}${gwCloud(270, 84, 1.4)}${gwBg.land(154)}${gwSu({ x: 62, y: 202, k: 1.05, a: 'point', f: 'wow' })}${gwLab(200, 34, '廬山', 26)}`), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#fff8e6"/>${[[6, 0], [124, 55], [242, 90]].map(([a, t]) => `<svg x="${a}" y="16" width="112" height="178" viewBox="60 20 240 210" preserveAspectRatio="xMidYMid slice"><rect x="0" width="360" height="240" fill="#bfe6ff"/>${gwRidge(t, 1, 180, 176)}<path d="M0 172H360V240H0Z" fill="#a9cf7f" ${gwST()}/>${gwSu({ x: 180, y: 226, k: .6 })}</svg>`).join('')}<g fill="none" ${gwST()}>${[6, 124, 242].map(a => `<rect x="${a}" y="16" width="112" height="178" rx="8"/>`).join('')}</g>`, 360, 210, '三個不一樣的山'), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#e9dcc0"/><path d="M0 0H360V20H0Z" fill="#6f8396" ${gwST()}/><path d="M0 178H360V210H0Z" fill="#a89f8c" ${gwST()}/><g font-family="Iansui,serif" font-size="25" font-weight="700" fill="${GI}">${['橫看成嶺側成峰', '遠近高低各不同', '不識廬山真面目', '只緣身在'].map((t, i) => [...t].map((c, j) => `<text x="${318 - i * 36}" y="${52 + j * 20}" font-size="19" text-anchor="middle">${c}</text>`).join('')).join('')}</g>${gwSu({ x: 112, y: 196, k: 1.25, a: 'point' })}<g transform="translate(170 108) rotate(60)"><rect x="-4" y="-26" width="8" height="34" rx="3" fill="#d9a05b" ${gwST(2.4)}/><path d="M-6 8h12l-6 18z" fill="${GI}"/></g>`, 360, 210, '蘇軾在牆壁上寫詩'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '⛰️', n: '繞山走', o: 'o3', mute: 1, run: async x => {
      let a = 48, done, tg = -1, zm = 1, by = 172, cx = 180, ex = ''; const nz = t => ((t % 180) + 180) % 180;
      const pic = () => { const t = a * Math.PI / 180; return `<rect width="360" height="240" fill="#bfe6ff"/>${gwCloud(70, 34, .8)}${gwRidge(a, zm, cx, by)}<path d="M-4 ${Math.min(by, 196)}H364V244H-4Z" fill="#a9cf7f" ${gwST()}/>${ex}${tg > 1 ? '' : `<g transform="translate(312 188)"><ellipse rx="42" ry="35" fill="#fff8e6" ${gwST(2.6)}/>${GWRG.map(([x0]) => `<circle cx="${x0 * 4}" cy="-2" r="6" fill="#6f9a78" ${gwST(1.6)}/>`).join('')}<circle cx="${Math.sin(t) * 33}" cy="${-2 + Math.cos(t) * 27}" r="6.5" fill="#c8402f" ${gwST(2)}/></g>`}`; };
      x.el.innerHTML = `<div id="gwLn">${gwLnB(x, 0)}</div><svg viewBox="0 0 360 230" class="gwpic drag" id="gwC" role="img" aria-label="會轉的山"></svg><div class="gwact" id="gwAr"><button data-m="-1"><i>↩️</i>往左走</button><button data-m="1"><i>↪️</i>往右走</button></div>`; const D = () => { $('gwC').innerHTML = pic(); }; D();
      const mv = v => { if (tg > 1) return; a = v; D(); const q = nz(a); if (done && (tg === 0 ? q < 9 || q > 171 : Math.abs(q - 90) < 9)) { const f = done; done = null; f(); } }; let s = [0, 0]; gwDrag(x, $('gwC'), ([p], t) => { if (tg > 1) return false; if (t === 'down') s = [p, a]; else if (t === 'move') mv(s[1] + (p - s[0]) * .55); return true; }); $('gwAr').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { e.stopPropagation(); mv(a + b.dataset.m * 14); } };
      await x.say('o3'); if (x.dead()) return;
      for (tg = 0; tg < 2; tg++) { x.mo('g' + (tg + 1)); x.hint = () => { const d = (tg ? 90 : 0) - nz(a), dd = Math.abs(d) < 90 ? d : d - Math.sign(d) * 180; return { tap: $('gwAr').children[dd > 0 ? 1 : 0] }; }; await new Promise(r => (done = r)); x.hint = null; x.ok('y' + (tg + 1)); await x.nextBtn(tg ? '去別的地方看 ▶' : '再走走看 ▶'); }
      $('gwLn').innerHTML = gwLnB(x, 1); $('gwAr').outerHTML = '<div class="gwact" style="--n:4" id="gwQ"><button data-f="v1">遠</button><button data-f="v2">近</button><button data-f="v3">高</button><button data-f="v4">低</button></div>'; $('gwC').classList.remove('drag'); x.mo('g3'); a = 24; const sn = {};
      const V = { v1: () => { zm = .34; by = 150; ex = gwSu({ x: 90, y: 224, k: .8, a: 'point' }); }, v2: () => { zm = 1.6; by = 226; ex = ''; }, v3: () => { zm = .78; by = 246; ex = `${gwCloud(80, 120, 1.3)}${gwCloud(286, 104, 1.4)}<path d="M-4 40H120Q140 60 120 78H-4Z" fill="#a9cf7f" ${gwST()}/>${gwSu({ x: 74, y: 52, k: .56, a: 'point' })}`; }, v4: () => { zm = 1.28; by = 200; ex = gwSu({ x: 64, y: 226, k: .36, a: 'up', f: 'wow' }); } };
      await gwOn(x, $('gwQ'), (f, b) => { V[f](); D(); b.classList.add('ok'); sn[f] = 1; x.ok(f); return Object.keys(sn).length > 3; }, () => $('gwQ').querySelector('button:not(.ok)')); await x.wait(gvAuto() ? 3000 : 300); x.win('w3');
    } },
    { i: '🔍', n: '退後一步', o: 'o4', run: async x => {
      const G = [['z1', '鵝', ['鴨子的腳', '太陽'], () => `<rect width="360" height="240" fill="#a9cf7f"/>${gwGoose({ x: 150, y: 214, k: 1.6 })}`, 236, 54], ['z2', '老虎', ['斑馬', '橘子'], () => `<rect width="360" height="240" fill="#8fc46f"/>${gwTig({ x: 160, y: 214, k: 1.9 })}`, 118, 118], ['z3', '一座廟', ['一枝筆', '一條蛇'], () => `<rect width="360" height="240" fill="#bfe6ff"/><path d="M0 200H360V240H0Z" fill="#a9cf7f"/>${gwTemple(180, 212, 1.6)}`, 126, 164]];
      for (let i = 0; i < 3; i++) {
        const [t, ok, bad, dr, X, Y] = G[i]; let l = 0; const ZM = [9, 5, 2.6, 1]; const D = () => { const w = 360 / ZM[l], h = 230 / ZM[l], px = Math.max(0, Math.min(360 - w, X - w / 2)), py = Math.max(0, Math.min(230 - h, Y - h / 2)); $('gwPc').innerHTML = `<svg viewBox="${px} ${py} ${w} ${h}" class="gwpic gwfade" role="img" aria-label="放大的圖">${dr()}</svg>`; }; const O = gwShuf([ok, ...bad]);
        x.el.innerHTML = `<div id="gwPc"></div><div class="gwact" style="--n:1"><button data-f="b"><i>👣</i>${x.T.bk}</button></div><div class="gwact" style="--n:3" id="gwQ">${O.map(o => `<button data-f="${o}">${o}</button>`).join('')}</div>`; D();
        await gwOn(x, x.el, (f, b) => { if (f === 'b') { if (l < 3) { l++; S.tap(); D(); if (l === 3) b.disabled = true; } return; } if (f !== ok) { b.disabled = true; return void x.no('nn'); } l = 3; D(); x.ok(t); return true; }, w => (w ? x.el.querySelector(`[data-f="${bad[0]}"]:not(:disabled)`) : l < 2 ? x.el.querySelector('[data-f=b]') : [...$('gwQ').children].find(b => b.dataset.f === ok))); x.el.querySelectorAll('.gwact').forEach(e => e.remove()); if (i < 2) await x.nextBtn('猜下一個 ▶');
      }
      await x.wait(gvAuto() ? 2400 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('廬山真面目', 'ㄌㄨˊ ㄕㄢ ㄓㄣ ㄇㄧㄢˋ ㄇㄨˋ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['蘇軾是誰？', '<p>蘇軾（1037～1101），號東坡居士，宋朝的大文學家，也是唐宋八大家之一。聽說東坡肉就是因為他而得名。</p>'],
    ['廬山在哪裡？', '<p>在中國江西省，靠近長江和鄱陽湖。山上常常有雲霧，樣子一直在變，更不容易看清楚。</p>'],
    ['「緣」不是緣分嗎？', '<p>「緣」有很多意思。這裡是「因為」。〈桃花源記〉的「緣溪行」，是「沿著」溪走。</p>'],
    ['為什麼我看過「總不同」？', '<p>有的書寫「遠近高低總不同」，有的寫「各不同」。課本多半用「各不同」，意思都是每個地方看起來都不一樣。</p>']
  ]
};
