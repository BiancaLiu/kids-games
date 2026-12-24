/* 【guwen/p-jue.js】古文好好玩・古詩：絕句（照詩畫圖、移動窗戶找風景、對對子） */
const gwOri = o => gwBird(Object.assign({ c: '#ffcf33', t: '#5b4630' }, o)), gwEgr = o => gwG(o, `<path d="M-24 2L-46 10M-24 6L-44 16" stroke="${GI}" stroke-width="3" stroke-linecap="round"/><path d="M-26 0Q-8-14 14-4Q24-2 30-12" fill="none" stroke="${GI}" stroke-width="13" stroke-linecap="round"/><path d="M-26 0Q-8-14 14-4Q24-2 30-12" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round"/><path d="M-8-8Q-24-38-10-44Q6-30 10-8Z" fill="#fff" ${gwST(2.6)}/><path d="M34-16L52-10L34-9Z" fill="#f2a93b" ${gwST(2)}/><circle cx="32" cy="-14" r="6" fill="#fff" ${gwST(2.6)}/><circle cx="33" cy="-15" r="1.6" fill="${GI}"/>`);
const gwEgL = (n = 6, x0 = 70, y0 = 78, k = .6) => Array.from({ length: n }, (_, i) => gwEgr({ x: x0 + i * 44, y: y0 - i * 8, k })).join('');
const gwDu = o => gwMan(Object.assign({ h: 'cap', c: '#a9713f', b: '#6b5a4a' }, o));
GWP.jue = {
  k: 'p', t: '絕句', z: 'ㄐㄩㄝˊ ㄐㄩˋ', who: '杜甫', when: '唐朝・一千兩百多年前',
  T: {
    one: '四句詩，四幅圖！黃的、綠的、白的、藍的，好漂亮。',
    s1: '杜甫是唐朝很有名的詩人。那時候國家在打仗，他帶著家人到處搬家，過得很辛苦。',
    s2: '後來仗打得比較少了，他終於回到成都，住進自己蓋的草堂。草堂，就是用草當屋頂的小房子。',
    s3: '春天來了。他坐在屋子裡往外看，有鳥、有樹、有雪山，還有船。每一樣都讓他好開心。',
    s4: '他就把看到的四個畫面寫下來。一首詩只有四句，這種詩叫做絕句。杜甫沒有另外取名字，題目就叫〈絕句〉。',
    qs: '杜甫在哪裡看到這些風景？', qsa: '在自己的草堂裡', qsb: '在船上', qsc: '在山頂上', ys: '對！坐在家裡，從窗戶和門口就看得到。', ns: '翻回去看看圖，他坐在什麼地方？',
    wr: '四句都聽過了！一句就是一幅圖。',
    o3: '照著詩，把圖畫出來！一句一句來，每一樣都要跟詩說的一樣。', p1: '兩個黃鸝鳴翠柳。黃鸝鳥有幾隻？', p1y: '對！兩隻。', p1n: '看看詩的前兩個字，是幾個？', p2: '柳樹要塗什麼顏色？「翠」是哪一種顏色呢？', p2y: '對！「翠」就是漂亮的綠色。', p2n: '春天的柳樹剛長出新葉子，是什麼顏色？', p3: '一行白鷺上青天。白鷺鳥要怎麼飛？', p3y: '對！「一行」就是排成一排。', p3n: '「一行」的「行」念ㄏㄤˊ，就是一排。哪一個是排成一排？', p4: '天空是什麼顏色？「青天」是哪一種顏色呢？', p4y: '對！「青天」就是藍藍的天空。', p4n: '抬頭看看好天氣的天空，是什麼顏色？', w3: '黃、綠、白、藍，四種顏色都在前兩句裡。杜甫像在用字畫畫！',
    o4: '「窗含西嶺千秋雪」，窗戶好像把雪山含在嘴巴裡。移動窗戶，找到詩裡的風景！', f1: '先找，好多年都不融化的雪山。', f2: '再找，停在門口的大船。', f3: '最後找，在柳樹上唱歌的黃鸝鳥。', y1: '找到雪山了！「千秋雪」，就是好多好多年都沒有融化的雪。', y2: '找到船了！「泊」就是船停在岸邊。這些船要去很遠很遠的東吳。', y3: '找到黃鸝鳥了！窗戶像一個畫框，把風景變成一幅畫。', w4: '小小的窗戶，裝得下大大的雪山。小小的門口，停著要去好遠好遠的船。',
    o5: '這首詩還有一個祕密！第一句和第二句，每個詞都可以配成一對。把左邊和右邊連起來。', nb: '不是這一對。數字配數字，鳥配鳥，顏色配顏色。', b1: '兩個，配一行。', b2: '黃鸝，配白鷺。', b3: '鳴，配上。', b4: '翠柳，配青天。', b9: '全部配好了！兩句話，字數一樣，一對一對的，就叫做對仗。', q1: '換你來對！「紅花」可以配哪一個？', q1a: '綠葉', q1b: '跑步', q1c: '很好吃', q1y: '對！紅配綠，花配葉，真是好朋友。', q1n: '「紅」是顏色，「花」是植物。哪一個也是顏色加植物？',
    w5: '看看你家的窗戶外面，有什麼風景？也可以說成一句詩！'
  },
  L: [
    { o: '兩個黃鸝鳴翠柳，', z: 'ㄌㄧㄤˇ ㄍㄜˋ ㄏㄨㄤˊ ㄌㄧˊ ㄇㄧㄥˊ ㄘㄨㄟˋ ㄌㄧㄡˇ', m: '兩隻黃鸝鳥，在翠綠的柳樹上唱歌。', w: [['兩個', '兩隻'], ['黃鸝', '黃色的小鳥，歌聲很好聽'], ['鳴', '鳥叫、唱歌'], ['翠柳', '翠綠色的柳樹']] },
    { o: '一行白鷺上青天。', z: 'ㄧˋ ㄏㄤˊ ㄅㄞˊ ㄌㄨˋ ㄕㄤˋ ㄑㄧㄥ ㄊㄧㄢ', m: '一排白鷺鳥，飛上藍藍的天空。', w: [['一行', '一排'], ['白鷺', '白色的水鳥，腳長長的'], ['上', '飛上去'], ['青天', '藍色的天空']] },
    { o: '窗含西嶺千秋雪，', z: 'ㄔㄨㄤ ㄏㄢˊ ㄒㄧ ㄌㄧㄥˇ ㄑㄧㄢ ㄑㄧㄡ ㄒㄩㄝˇ', m: '從窗戶看出去，西邊的山上有好多年都不融化的雪。', w: [['窗', '窗戶'], ['含', '含著，好像把風景含在嘴巴裡'], ['西嶺', '西邊的高山'], ['千秋', '一千年，好久好久'], ['雪', '']] },
    { o: '門泊東吳萬里船。', z: 'ㄇㄣˊ ㄅㄛˊ ㄉㄨㄥ ㄨˊ ㄨㄢˋ ㄌㄧˇ ㄔㄨㄢˊ', m: '門口停著要去東吳的船，要走一萬里那麼遠。', w: [['門', '門口'], ['泊', '船停在岸邊'], ['東吳', '長江下游的地方，在東邊，很遠'], ['萬里', '一萬里，非常遠'], ['船', '']] }
  ],
  art: () => gwPic(`<rect width="360" height="240" fill="#8fd0f0"/>${gwMt(260, 140, 120, 110, '#93a7c9', 1)}${gwBg.land(136)}${gwEgL(5, 150, 60, .5)}${gwWil(76, 196, 1.3)}${gwOri({ x: 60, y: 62, k: .8 })}${gwOri({ x: 108, y: 58, k: .8, flip: 1 })}<path d="M170 164H366V214H150Q150 176 170 164Z" fill="#6fb6d2" ${gwST()}/>${gwBoat({ x: 270, y: 194, k: .9, c: 'big' })}`, 360, 210, '柳樹、小鳥、白鷺、雪山和船'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day('#d3dce4')}${gwBg.land(140, '#b9c49a')}<path d="M30 214Q130 190 200 170T350 140" fill="none" stroke="#efe2c0" stroke-width="22" stroke-linecap="round"/>${gwDu({ x: 96, y: 200, k: 1.1, a: 'point', f: 'sad' })}${gwMan({ x: 180, y: 202, k: .95, h: 'girl', c: '#b98aa0', f: 'sad' })}${gwMan({ x: 236, y: 202, k: .7, h: 'boy', s: 1, c: '#6aa88a', f: 'sad' })}${gwLab(96, 48, '杜甫')}`), 's1'],
      [() => gwPic(`${gwBg.day()}${gwBg.land(140)}${gwHouse(230, 192, 1.55, { c: '#d9b15c', w: '#efe0bd' })}${gwBamb(334, 190, 1)}${gwDu({ x: 82, y: 202, k: 1.1, a: 'up', f: 'laugh' })}${gwLab(230, 44, '草堂')}`), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 178H360V210H0Z" fill="#c9a874" ${gwST()}/><g><rect x="154" y="26" width="180" height="112" fill="#8fd0f0" ${gwST(6)}/><svg x="157" y="29" width="174" height="106" viewBox="0 0 174 106">${gwMt(120, 84, 60, 56, '#93a7c9', 1)}<path d="M0 76H174V110H0Z" fill="#a9cf7f"/>${gwWil(34, 92, .7)}${gwEgL(3, 70, 26, .32)}</svg><path d="M154 82H334" ${gwST(3)}/></g>${gwDu({ x: 84, y: 200, k: 1.2, a: 'sit', f: 'laugh' })}`, 360, 210, '杜甫看窗外'), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><g ${gwST(3)}>${[[8, '#cbe9a8'], [96, '#8fd0f0'], [184, '#dfe9f5'], [272, '#bfe0ee']].map(([a, c]) => `<rect x="${a}" y="24" width="80" height="162" rx="8" fill="${c}"/>`).join('')}</g><svg x="8" y="24" width="80" height="162" viewBox="0 0 80 162">${gwWil(38, 150, .95)}${gwOri({ x: 24, y: 48, k: .7 })}${gwOri({ x: 56, y: 60, k: .7, flip: 1 })}</svg><svg x="96" y="24" width="80" height="162" viewBox="0 0 80 162">${[0, 1, 2, 3].map(i => gwEgr({ x: 24 + i * 9, y: 134 - i * 32, k: .52 })).join('')}</svg><svg x="184" y="24" width="80" height="162" viewBox="0 0 80 162">${gwMt(40, 158, 56, 116, '#93a7c9', 1)}</svg><svg x="272" y="24" width="80" height="162" viewBox="0 0 80 162"><path d="M0 104H80V162H0Z" fill="#6fb6d2"/>${gwBoat({ x: 40, y: 122, k: .56, c: 'big' })}</svg>`, 360, 210, '四個畫面'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 2 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🖼️', n: '照詩畫圖', o: 'o3', mute: 1, run: async x => {
      const s = { n: 0, w: '#ddd6c6', e: '', sky: '#efe9da' }, OR = [[84, 74], [146, 78], [60, 104], [170, 108], [116, 58]];
      const pic = () => gwPic(`<rect width="360" height="240" fill="${s.sky}"/>${gwBg.land(180, '#cfe0b0')}${gwWil(108, 216, 1.45, s.w)}${OR.slice(0, s.n).map(([a, b], i) => gwOri({ x: a, y: b, k: .95, flip: i % 2 })).join('')}${s.e === 'l' ? gwEgL(5, 176, 136, .6).replace(/$/, '') : s.e === 'm' ? [[214, 60], [320, 120], [250, 146], [330, 50], [286, 92]].map(([a, b], i) => gwEgr({ x: a, y: b, k: .6, flip: i % 2 })).join('') : s.e === 'o' ? gwEgr({ x: 270, y: 90, k: 1 }) : ''}`, 360, 230, '照著詩畫的圖');
      const STP = [['p1', 0, [['2', '兩隻', s2 => (s2.n = 2)], ['1', '一隻', s2 => (s2.n = 1)], ['5', '五隻', s2 => (s2.n = 5)]]], ['p2', 0, [['a', '<i class="gwdotc" style="background:#6fbf52"></i>綠色', z => (z.w = '#7fc653')], ['b', '<i class="gwdotc" style="background:#e2574c"></i>紅色', z => (z.w = '#e2574c')], ['c', '<i class="gwdotc" style="background:#8d8aa8"></i>灰色', z => (z.w = '#8d8aa8')]]], ['p3', 1, [['a', '排成一排', z => (z.e = 'l')], ['b', '到處亂飛', z => (z.e = 'm')], ['c', '只有一隻', z => (z.e = 'o')]]], ['p4', 1, [['a', '<i class="gwdotc" style="background:#6db8ec"></i>藍色', z => (z.sky = '#8fd0f0')], ['b', '<i class="gwdotc" style="background:#4a4566"></i>黑色', z => (z.sky = '#4a4566')], ['c', '<i class="gwdotc" style="background:#f7a04a"></i>橘色', z => (z.sky = '#f7b26a')]]]];
      x.el.innerHTML = `<div id="gwLn">${gwLnB(x, 0)}</div><div id="gwPc">${pic()}</div><div id="gwQ"></div>`; await x.say('o3'); if (x.dead()) return;
      for (let i = 0; i < 4; i++) { const [q, ln, O] = STP[i]; $('gwLn').innerHTML = gwLnB(x, ln); x.mo(q); const od = gwShuf([0, 1, 2]); $('gwQ').innerHTML = `<div class="gwact" style="--n:3">${od.map(j => `<button data-f="${j}">${O[j][1]}</button>`).join('')}</div>`; x.show($('gwQ')); await gwOn(x, $('gwQ'), f => { O[+f][2](s); $('gwPc').innerHTML = pic(); if (+f) return void x.no(q + 'n'); x.ok(q + 'y'); return true; }, w => $('gwQ').querySelector(`[data-f="${w ? 1 : 0}"]`)); $('gwQ').innerHTML = ''; if (i < 3) await x.nextBtn('下一筆 ▶'); }
      x.win('w3');
    } },
    { i: '🪟', n: '移動窗戶', o: 'o4', run: async x => {
      const TG = [['f1', 'y1', 288, 62], ['f2', 'y2', 274, 182], ['f3', 'y3', 78, 82]]; let p = [180, 122], i = 0, ok = 0;
      const sce = `<rect width="360" height="240" fill="#8fd0f0"/>${gwCloud(180, 40, .9)}${gwMt(288, 130, 90, 96, '#93a7c9', 1)}${gwBg.land(126)}${gwWil(78, 200, 1.3)}${gwOri({ x: 60, y: 88, k: .9 })}${gwOri({ x: 104, y: 84, k: .9, flip: 1 })}<path d="M176 150H366V240H150Q156 164 176 150Z" fill="#6fb6d2" ${gwST()}/>${gwBoat({ x: 274, y: 200, k: 1, c: 'big' })}`;
      const pic = () => { const [a, b] = p; return `<defs><clipPath id="gwCl"><rect x="${a - 58}" y="${b - 44}" width="116" height="88"/></clipPath></defs><rect width="360" height="240" fill="#e9d3a6"/>${Array.from({ length: 7 }, (_, j) => `<path d="M0 ${20 + j * 34}H360" stroke="#d9bf8a" stroke-width="2"/>`).join('')}<g opacity=".13">${sce}</g><g clip-path="url(#gwCl)">${sce}</g><rect x="${a - 58}" y="${b - 44}" width="116" height="88" fill="none" stroke="${GI}" stroke-width="15"/><rect x="${a - 58}" y="${b - 44}" width="116" height="88" fill="none" stroke="${ok ? '#f2b705' : '#a9713f'}" stroke-width="9"/>`; };
      x.el.innerHTML = `${gwLnB(x, [2, 3], 1)}<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg><div class="gwact" style="--n:4" id="gwAr">${[['⬅', -1, 0], ['⬆', 0, -1], ['⬇', 0, 1], ['➡', 1, 0]].map(([t, a, b]) => `<button data-m="${a}:${b}">${t}</button>`).join('')}</div>`; const D = () => { $('gwC').innerHTML = pic(); }; D(); await x.wait(gvAuto() ? 7000 : 300);
      let done; const mv = (a, b) => { if (ok) return; p = [Math.max(58, Math.min(302, a)), Math.max(44, Math.min(186, b))]; D(); if (Math.hypot(p[0] - Math.max(58, Math.min(302, TG[i][2])), p[1] - Math.min(186, TG[i][3])) < 24) { ok = 1; D(); done(); } }; let o = [0, 0];
      gwDrag(x, $('gwC'), ([a, b], t) => { if (ok) return false; if (t === 'down') { o = Math.abs(a - p[0]) < 66 && Math.abs(b - p[1]) < 52 ? [p[0] - a, p[1] - b] : [0, 0]; } if (t !== 'up') mv(a + o[0], b + o[1]); return true; }); $('gwAr').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; e.stopPropagation(); const [a, c] = b.dataset.m.split(':').map(Number); mv(p[0] + a * 22, p[1] + c * 20); };
      for (i = 0; i < 3; i++) { ok = 0; D(); x.mo(TG[i][0]); x.hint = () => ({ drag: $('gwC'), pts: [p.slice(), [TG[i][2], TG[i][3]]] }); await new Promise(r => (done = r)); x.hint = null; x.ok(TG[i][1]); if (i < 2) await x.nextBtn('找下一個 ▶'); }
      await x.wait(gvAuto() ? 2600 : 300); x.win('w4');
    } },
    { i: '👯', n: '配成一對', o: 'o5', run: async x => {
      const H = document.createElement('div'); x.el.appendChild(H); x.el.insertAdjacentHTML('afterbegin', gwLnB(x, [0, 1], 1)); await gwPair(x, H, [['1', '兩個', '一行'], ['2', '黃鸝', '白鷺'], ['3', '鳴', '上'], ['4', '翠柳', '青天']], 'nb', k => x.mo('b' + k, 'good')); await x.wait(gvAuto() ? 1200 : 200); x.mo('b9', 'good'); await x.nextBtn('換我來對 ▶'); H.innerHTML = ''; await x.ask(H, { q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'q1y', n: 'q1n' }); x.win('w5');
    } }
  ],
  more: [
    ['杜甫是誰？', '<p>杜甫（712～770）是唐朝的大詩人，後來的人叫他「詩聖」。他很關心老百姓，寫了很多打仗時大家過得有多苦的詩。他和李白是好朋友。</p>'],
    ['「絕句」是什麼？', '<p>一首只有四句的詩。一句五個字，叫五言絕句，像〈登鸛雀樓〉。一句七個字，叫七言絕句，像這一首。</p>'],
    ['「行」為什麼念ㄏㄤˊ？', '<p>說一排、一列的時候念ㄏㄤˊ，像「一行字」「排成一行」。說走路、可以的時候念ㄒㄧㄥˊ，像「行走」「行不行」。</p>'],
    ['「青」到底是什麼顏色？', '<p>古人說的「青」很多，可以是綠色，像「青草」，也可以是藍色，像「青天」，有時候還可以是黑色，像「青絲」就是黑頭髮。</p>'],
    ['雪真的一千年都沒融化嗎？', '<p>「千秋」是說很久很久。成都西邊有很高的山，山頂非常冷，一年到頭都看得到雪。</p>']
  ]
};
