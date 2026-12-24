/* 【guwen/p-jiang.js】古文好好玩・古詩：江雪（讓東西消失、安靜釣魚、藏起來的四個字） */
/* 漁翁：蓑衣、斗笠、釣竿一樣一樣穿上（s l r） */
const gwYu = (o = {}) => gwG(o, `${gwMan({ h: 'bun', g: '#cfc8bd', c: '#7a8794', b: '#fff', a: 'sit', f: o.f })}${o.s ? `<path d="M-20-58Q0-68 20-58L36-12L28-16L22-8L14-16L6-7L0-15L-8-7L-14-16L-22-8L-28-16L-36-12Z" fill="#c9a24a" ${gwST()}/><path d="M-14-50L-24-20M-5-54L-8-20M5-54L8-20M14-50L24-20" ${gwST(2)} opacity=".6"/>` : ''}${o.l ? `<path d="M-40-80Q0-96 40-80L0-122Z" fill="#e0bd6a" ${gwST()}/><path d="M-20-88L0-122L20-88M0-122V-90" ${gwST(2)} opacity=".6"/>` : ''}${o.r ? `<path d="M14-32L92-86" ${gwST(5)}/><path d="M92-86V${o.ln || 10}" ${gwST(2)}/>` : ''}`);
const gwSnowV = (h, o = {}) => `<rect width="360" height="240" fill="${o.sky || '#cfdbe8'}"/>${gwMt(64, 132, 96, 100, '#a9b9cd', 1)}${gwMt(196, 132, 110, 118, '#93a7c2', 1)}${gwMt(312, 132, 92, 86, '#a9b9cd', 1)}<path d="M-4 128Q90 116 180 130T364 122V168H-4Z" fill="#fff" ${gwST()}/>${o.riv === 0 ? '' : `<path d="M-4 166Q90 156 180 164T364 160V244H-4Z" fill="#7fa6bd" ${gwST()}/><path d="M30 196q10-6 20 0t20 0M250 214q10-6 20 0t20 0M296 186q10-6 20 0t20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`}${h}`;
GWP.jiang = {
  k: 'p', t: '江雪', z: 'ㄐㄧㄤ ㄒㄩㄝˇ', who: '柳宗元', when: '唐朝・一千兩百年前',
  T: {
    one: '下大雪了。鳥不見了，人也不見了，只剩下一個老爺爺。他在做什麼呢？',
    s1: '唐朝有一位詩人，叫做柳宗元。他想把國家變得更好，可是有些人不喜歡他的做法。',
    s2: '他被送到很遠很遠的地方去，身邊沒有什麼朋友，心裡很孤單。',
    s3: '冬天來了，山和路都蓋滿了白白的雪，好安靜，一點聲音也沒有。',
    s4: '他想像著一個畫面：好冷好冷的江面上，有一艘小船，船上有一位老漁翁，自己一個人在釣魚。「江」，就是很大的河。漁翁，就是捕魚的老爺爺。',
    qs: '寫這首詩的時候，柳宗元的心情怎麼樣？', qsa: '有一點孤單', qsb: '開心得想唱歌', qsc: '生氣得想打架', ys: '對！他離朋友很遠，覺得孤單，就寫了一個自己釣魚的老爺爺。', ns: '翻回去聽聽看，他身邊有沒有朋友？',
    wr: '四句都聽過了！前兩句，東西一直不見。後兩句，只留下一個人。',
    o3: '詩人會變魔術！第一句，千山鳥飛絕。「絕」，就是一隻也沒有。點一點小鳥，讓牠們全部飛走。', y1: '好多好多座山，一隻鳥也沒有了。', g2: '第二句，萬徑人蹤滅。「徑」是小路，「蹤」是腳印。用雪把腳印都蓋起來！', y2: '好多好多條路，一個腳印也沒有了。好安靜喔。',
    g3: '第三句，孤舟蓑笠翁。老爺爺要出門了，天氣好冷，幫他穿戴好！', y3a: '蓑衣，用草編的雨衣，下雪也不怕。', y3b: '斗笠，用竹子編的帽子，擋住雪花。', y3c: '釣竿也拿好了！', w3: '好大好大的雪地，只剩下一艘小船、一個人。東西越少，看起來越安靜。',
    o4: '換你當漁翁。浮標沉下去的時候，才可以拉竿。安靜的等，不要急！', wt: '噓，還沒有。等浮標沉下去再拉。', f1: '釣到一條魚了！', f2: '第二條！你好有耐心。', f3: '第三條！今天的晚餐有了。', w4: '「獨釣寒江雪」，就是一個人，在冷冷的江上，在大雪裡釣魚。要很安靜、很有耐心。',
    o5: '這首詩裡，還藏著一個祕密！把每一句的第一個字，照順序點出來。', nf: '要點每一句的第一個字，從第一句開始。', sc: '千、萬、孤、獨！連起來念，就是千萬孤獨，非常非常孤單。',
    q1: '「孤獨」是什麼樣的心情？', q1a: '身邊沒有人陪，心裡空空的', q1b: '肚子餓，好想吃飯', q1c: '玩得好開心，停不下來', q1y: '對！每個人有時候都會覺得孤單。', q1n: '想想看，老爺爺的身邊有別人嗎？',
    q2: '看到同學自己一個人，好像很孤單，你可以怎麼做？', q2a: '走過去問：要不要一起玩？', q2b: '假裝沒有看見', q2c: '笑他沒有朋友', q2y: '對！一句話，就能讓別人心裡暖暖的。', q2n: '如果是你自己一個人，你希望別人怎麼做？',
    w5: '柳宗元把孤單寫成詩，心裡就好過一點了。你孤單的時候，也可以說出來、寫下來、畫下來。'
  },
  L: [
    { o: '千山鳥飛絕，', z: 'ㄑㄧㄢ ㄕㄢ ㄋㄧㄠˇ ㄈㄟ ㄐㄩㄝˊ', m: '好多好多座山，鳥全部飛走了，一隻也看不到。', w: [['千山', '好多好多座山'], ['鳥飛', '鳥飛走'], ['絕', '一點也沒有了']] },
    { o: '萬徑人蹤滅。', z: 'ㄨㄢˋ ㄐㄧㄥˋ ㄖㄣˊ ㄗㄨㄥ ㄇㄧㄝˋ', m: '好多好多條小路，連一個人的腳印也沒有。', w: [['萬徑', '好多好多條小路'], ['人蹤', '人的腳印'], ['滅', '不見了']] },
    { o: '孤舟蓑笠翁，', z: 'ㄍㄨ ㄓㄡ ㄙㄨㄛ ㄌㄧˋ ㄨㄥ', m: '孤單的小船上，有一位穿蓑衣、戴斗笠的老爺爺，', w: [['孤舟', '孤單的一艘小船'], ['蓑', '用草編的雨衣'], ['笠', '用竹子編的帽子'], ['翁', '老爺爺']] },
    { o: '獨釣寒江雪。', z: 'ㄉㄨˊ ㄉㄧㄠˋ ㄏㄢˊ ㄐㄧㄤ ㄒㄩㄝˇ', m: '自己一個人，在寒冷的江上，在大雪中釣魚。', w: [['獨', '自己一個人'], ['釣', '釣魚'], ['寒江', '寒冷的江面'], ['雪', '下著雪']] }
  ],
  art: () => gwPic(gwSnowV(`${gwBoat({ x: 160, y: 196, k: 1.05 })}${gwYu({ x: 150, y: 192, k: .78, s: 1, l: 1, r: 1, ln: -2 })}${gwSnow(18, 160)}`), 360, 210, '雪地裡釣魚的老爺爺'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#efe0bd"/><path d="M0 176H360V210H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 82, y: 196, k: 1.25, h: 'cap', c: '#5b86c4', b: '#3a3140', a: 'point' })}${gwMan({ x: 236, y: 196, k: 1.05, h: 'cap', c: '#7a8794', b: '#6b5a4a', a: 'hold', f: 'sad' })}${gwMan({ x: 304, y: 198, k: 1.05, h: 'cap', c: '#a9713f', b: '#6b5a4a', a: 'hold', f: 'sad' })}${gwLab(82, 38, '柳宗元')}`, 360, 210, '柳宗元說他的想法'), 's1'],
      [() => gwPic(`${gwBg.day('#dfe7ef')}${gwMt(300, 140, 100, 96, '#a9b9cd')}${gwMt(186, 140, 80, 64, '#b9c6d6')}${gwBg.land(138, '#c2cfa4')}<path d="M40 214Q120 190 180 170T330 138" fill="none" stroke="#efe2c0" stroke-width="20" stroke-linecap="round"/>${gwMan({ x: 116, y: 200, k: 1.05, h: 'cap', c: '#5b86c4', b: '#3a3140', a: 'down', f: 'sad' })}`), 's2'],
      [() => gwPic(gwSnowV(`${gwPine(56, 176, .8, 1)}${gwPine(300, 172, .9, 1)}${gwSnow(26, 190)}`, { riv: 0 }) + '', 360, 210), 's3'],
      [() => gwPic(gwSnowV(`${gwBoat({ x: 176, y: 200, k: 1.15 })}${gwYu({ x: 164, y: 196, k: .86, s: 1, l: 1, r: 1, ln: -6 })}${gwSnow(20, 170)}`), 360, 210), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🪄', n: '變不見', o: 'o3', run: async x => {
      const B = [[60, 52], [132, 34], [206, 74], [276, 40], [324, 82]], F = [[40, 158], [92, 150], [146, 160], [206, 148], [262, 160], [318, 150]], gb = new Set(), gf = new Set(); let st = 1, W = {};
      const foot = (a, b) => `<g fill="#8094ab"><ellipse cx="${a - 7}" cy="${b + 4}" rx="6" ry="9"/><ellipse cx="${a + 8}" cy="${b - 5}" rx="6" ry="9"/></g>`;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="下雪的山和路">${gwSnowV(`${st < 3 ? B.map(([a, b], i) => (gb.has(i) ? '' : gwT('b' + i, a, b, 27, gwBird({ x: a, y: b + 4, k: .95, fly: 1, c: ['#6db3e8', '#ee7f8d', '#f5b83d', '#8fcf5a', '#c79be0'][i], t: '#0002' })))).join('') + F.map(([a, b], i) => (gf.has(i) ? '' : st === 2 ? gwT('f' + i, a, b, 26, foot(a, b)) : foot(a, b))).join('') : ''}${st > 2 ? gwBoat({ x: 180, y: 206, k: 1.25 }) + gwYu({ x: 166, y: 202, k: .95, s: W.s, l: W.l, r: W.r, ln: -8, f: W.r ? 'smile' : 'sad' }) : ''}${gwSnow(16, 150)}`)}</svg>`;
      x.el.innerHTML = `<div id="gwLn">${gwLnB(x, 0)}</div><div id="gwPc">${pic()}</div><div id="gwQ"></div>`; const D = () => { $('gwPc').innerHTML = pic(); }, q = s => $('gwPc').querySelector(s);
      await gwOn(x, $('gwPc'), f => { gb.add(+f[1]); beep([[900 - gb.size * 90, .08]]); D(); return gb.size >= 5; }, () => q('[data-f^=b]')); x.ok('y1'); await x.nextBtn('下一句 ▶');
      st = 2; $('gwLn').innerHTML = gwLnB(x, 1); D(); x.mo('g2'); await gwOn(x, $('gwPc'), f => { gf.add(+f[1]); beep([[700 - gf.size * 70, .08]]); D(); return gf.size >= 6; }, () => q('[data-f^=f]')); x.ok('y2'); await x.nextBtn('下一句 ▶');
      st = 3; $('gwLn').innerHTML = gwLnB(x, [2, 3]); D(); x.mo('g3'); $('gwQ').innerHTML = `<div class="gwact" style="--n:3"><button data-f="s"><i>🌾</i>蓑衣</button><button data-f="l"><i>👒</i>斗笠</button><button data-f="r"><i>🎣</i>釣竿</button></div>`;
      await gwOn(x, $('gwQ'), (f, b) => { W[f] = 1; b.disabled = true; b.classList.add('ok'); D(); x.ok({ s: 'y3a', l: 'y3b', r: 'y3c' }[f]); return W.s && W.l && W.r; }, () => $('gwQ').querySelector('button:not(:disabled)')); await x.wait(gvAuto() ? 1800 : 300); x.win('w3');
    } },
    { i: '🎣', n: '安靜釣魚', o: 'o4', run: async x => {
      let n = 0, s = 'still', tm = 0, up = 0; const fs = (a, b, k = 1) => `<g transform="translate(${a} ${b}) scale(${k})" ${gwST()}><path d="M22 0L38-11V11Z" fill="#ff9a5c"/><ellipse rx="24" ry="13" fill="#ffb13c"/><circle cx="-12" cy="-3" r="2.6" fill="${GI}"/></g>`;
      const pic = () => `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="${s === 'sink' ? '浮標沉下去了' : '浮標浮著'}">${gwSnowV(`${gwBoat({ x: 128, y: 200, k: 1.3 })}${gwYu({ x: 118, y: 196, k: 1, s: 1, l: 1, r: 1, ln: up ? -60 : -4, f: up ? 'laugh' : 'smile' })}${up ? fs(210, 146, .9) : `<g ${s === 'wig' ? 'class="gwlaf"' : ''}><g transform="translate(210 ${s === 'sink' ? 208 : 192})"><ellipse cx="0" cy="8" rx="${s === 'sink' ? 30 : 16}" ry="${s === 'sink' ? 8 : 4}" fill="none" stroke="#fff" stroke-width="3" ${s === 'sink' ? 'class="gwring"' : ''}/><path d="M-9 ${s === 'sink' ? 4 : 0}A9 9 0 0 1 9 ${s === 'sink' ? 4 : 0}Z" fill="#e2402f" ${gwST(2.4)}/>${s === 'sink' ? '' : `<path d="M-9 0A9 9 0 0 0 9 0Z" fill="#fff" ${gwST(2.4)}/>`}</g></g>${s === 'sink' ? gwLab(262, 188, '沉下去了！', 22, '#c8402f') : ''}`}${gwSnow(16, 150)}`)}</svg>`;
      x.el.innerHTML = `<div id="gwPc">${pic()}</div><div class="gwgot" id="gwCn"></div><div class="gwact" style="--n:1"><button data-f="p"><i>🎣</i>拉竿</button></div>`; const D = () => { $('gwPc').innerHTML = pic(); $('gwCn').innerHTML = [0, 1, 2].map(i => `<span class="${i < n ? 'ok' : ''}">🐟</span>`).join(''); };
      const K = GV.k, go = z => { clearTimeout(tm); if (x.dead()) return; s = z; D(); if (z === 'sink') gwSfx('splash'); tm = setTimeout(() => go(z === 'still' ? (Math.random() < .45 ? 'wig' : 'sink') : z === 'wig' ? (Math.random() < .6 ? 'sink' : 'still') : 'still'), (z === 'still' ? 1500 + Math.random() * 1600 : z === 'wig' ? 1300 : 3600) / (K > 1 ? 3 : 1)); }; x.on(() => clearTimeout(tm)); D(); await x.wait(gvAuto() ? 5200 : 500); go('still');
      await gwOn(x, x.el, () => { if (up) return; if (s !== 'sink') { x.no('wt'); go('still'); return; } clearTimeout(tm); up = 1; n++; D(); x.ok('f' + n); if (n >= 3) return true; setTimeout(() => { if (x.dead()) return; up = 0; go('still'); }, 1900 / (K > 1 ? 4 : 1)); }, w => ((w || s === 'sink') && !up ? x.el.querySelector('[data-f]') : null));
      await x.wait(gvAuto() ? 2000 : 300); x.win('w4');
    } },
    { i: '🔐', n: '藏字祕密', o: 'o5', run: async x => {
      let n = 0; x.el.innerHTML = `<div class="gwtx p">${x.P.L.map((l, i) => { const Z = l.z.split(' '); return `<p class="gwl${gwFit(l)}>${[...l.o].map((c, j) => (/[，。]/.test(c) ? `<span class="gwpu">${c}</span>` : `<button class="gwpk" data-f="${i}:${j}">${gwZ1(c, Z[j])}</button>`)).join('')}</p>`; }).join('')}</div>`;
      await gwOn(x, x.el, (f, b) => { if (f !== n + ':0') return void (b.classList.contains('ok') || x.no('nf')); b.classList.add('ok'); n++; beep([[330 + n * 70, .14]]); return n >= 4; }, w => x.el.querySelector(`[data-f="${w ? n + ':2' : n + ':0'}"]`));
      x.el.insertAdjacentHTML('beforeend', gwBig('千萬孤獨', 'ㄑㄧㄢ ㄨㄢˋ ㄍㄨ ㄉㄨˊ')); x.ok('sc'); await x.nextBtn('再想一想 ▶'); x.el.innerHTML = ''; await gwQuiz(['q1', 'q2'].map(q => ({ q, o: [q + 'a', q + 'b', q + 'c'], y: q + 'y', n: q + 'n' })), 'w5')(x);
    } }
  ],
  more: [
    ['柳宗元是誰？', '<p>柳宗元（773～819）是唐朝有名的文學家，散文寫得特別好，後來的人把他算進「唐宋八大家」，就是唐朝和宋朝八位最會寫文章的人。</p>'],
    ['真的有一千座山嗎？', '<p>沒有真的去數。「千」和「萬」在這裡是「很多很多」的意思。先說好多好多，再說一個也沒有，最後只剩一個人，感覺就更安靜了。</p>'],
    ['藏字是故意的嗎？', '<p>每一句的第一個字連起來，剛好是「千萬孤獨」。柳宗元有沒有故意這樣寫，我們不知道。不過很多老師都喜歡用這個方法來記這首詩。</p>'],
    ['「滅」不是把火弄熄嗎？', '<p>「滅」有弄熄的意思，像「滅火」。它也有消失、不見的意思，這裡說的是腳印都不見了。</p>']
  ]
};
