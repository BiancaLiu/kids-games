/* 【guwen/p-shi.js】古文好好玩・古詩：石灰吟（從石頭變成白牆、石頭說的話） */
const gwYuQ = o => gwMan(Object.assign({ h: 'boy', c: '#5b86c4' }, o)), gwWork = o => gwMan(Object.assign({ h: 'wrap', w: '#e8d9b5', s: 1, c: '#a9713f', p: '#7a5a42', b: '#3a3140' }, o));
const gwKiln = (x, y, k = 1, f = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-52 0Q-54-66-22-84H22Q54-66 52 0Z" fill="#b98a68" ${gwST()}/><path d="M-46-26H46M-40-52H40M-20-26V0M20-26V0M0-52V-26" ${gwST(2)} opacity=".6"/><path d="M-20 0V-18Q0-36 20-18V0Z" fill="${f ? '#ff9a3c' : '#4a3a34'}" ${gwST()}/>${f ? gwFlame(0, 0, 1) + '<path d="M-8-88q-10-14 0-26M8-88q10-14 0-26" fill="none" stroke="#c9c2c9" stroke-width="7" stroke-linecap="round" class="gwfly"/>' : ''}</g>`;
const gwHam = (x, y, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" ${gwST()}><path d="M0 46V-6" stroke-width="10"/><path d="M0 46V-6" stroke="#c08a50" stroke-width="5"/><rect x="-20" y="-30" width="40" height="26" rx="4" fill="#8b929c"/></g>`;
const gwRk2 = (x, y, k = 1, c = '#8f97a3') => `<g transform="translate(${x} ${y}) scale(${k})" ${gwST()}><path d="M-34 0L-30-28L-10-42L20-38L36-14L30 0Z" fill="${c}"/><path d="M-14-40l10 14l-8 12M18-36l-4 16" fill="none" stroke-width="2"/></g>`;
GWP.shi = {
  k: 'p', t: '石灰吟', z: 'ㄕˊ ㄏㄨㄟ ㄧㄣˊ', who: '于謙', when: '明朝・六百年前',
  T: {
    one: '一塊灰灰的石頭，要被敲、被燒，最後變成雪白的牆。它說：我不怕！',
    s1: '明朝有一個人叫做于謙。傳說他還是小孩的時候，看到山腳下的工人，正在做一種白白的東西，叫做石灰。',
    s2: '工人先用大鐵鎚，在深山裡敲呀敲，把一塊一塊的石頭敲下來。',
    s3: '再把石頭放進大窯裡，用很熱很熱的火燒。石頭燒過以後，加一點水，就變成白白的粉。這就是石灰。',
    s4: '把石灰塗在牆上，牆就變得又白又亮。于謙想：石頭被敲、被燒，都不害怕，最後把乾淨的白色留給大家。我也要當這樣的人！',
    qs: '石頭最後變成了什麼？', qsa: '雪白的石灰', qsb: '一塊黃金', qsc: '一顆糖果', ys: '對！經過好多辛苦，變得又白又乾淨。', ns: '翻回去看看，牆壁變成什麼顏色？',
    wr: '這首詩好有力氣！可以大聲的念一遍。',
    o3: '一起來做石灰！第一步：用鐵鎚把山上的石頭敲下來。', t2: '第二步：放進窯裡燒。按一按，讓火變大！', t3: '第三步：加一點水。哇，冒煙了！它變成白白的粉了。', t4: '第四步：把石灰塗在牆上。用手指刷一刷！', y4: '牆壁變得好白、好亮！', w3: '千錘萬擊、烈火焚燒、粉骨碎身，最後留下清清白白的顏色。',
    o4: '其實于謙不只是在說石頭，他也在說人。配配看，石頭的事像人的什麼事？', no4: '再想想看，哪一個比較像？', b1: '千錘萬擊：遇到好多好多困難。', b2: '烈火焚燒：很辛苦，也不害怕。', b3: '留清白：一輩子都做誠實、乾淨的人。', q4: '于謙長大以後，會是什麼樣的大官？', q4a: '不拿別人的錢，認真保護大家', q4b: '收很多禮物，變得很有錢', q4y: '對！他真的做到了，大家都很尊敬他。', q4n: '想想看，他說要把什麼留在人間？', w4: '說石頭，其實是說自己。把心裡的願望，藏在一樣東西裡，這叫做「借物說志」。',
    o5: '「要留清白在人間」的「清白」，就是乾乾淨淨、沒有做壞事。',
    p1: '哪一個小朋友做到了「清白」？', p1a: '撿到錢，馬上交給老師', p1b: '拿了同學的橡皮擦，說不是我', p1c: '打破東西，說是別人做的', p1y: '對！誠實的人，心裡最輕鬆。', p1n: '找找看，誰沒有說謊，也沒有拿別人的東西？',
    p2: '練習鋼琴好辛苦，手都痠了，可以學石灰的什麼？', p2a: '不怕困難，繼續練習', p2b: '馬上不要學了', p2c: '生鋼琴的氣', p2y: '對！休息一下，再繼續，就會越來越棒。', p2n: '石頭被敲、被燒的時候，有沒有害怕？',
    w5: '你想把什麼好東西留給大家？笑聲？還是一幅畫？'
  },
  L: [
    { o: '千錘萬擊出深山，', z: 'ㄑㄧㄢ ㄔㄨㄟˊ ㄨㄢˋ ㄐㄧˊ ㄔㄨ ㄕㄣ ㄕㄢ', m: '經過好多次敲打，石頭才從深山裡出來，', w: [['千錘萬擊', '敲了好多好多次'], ['出', '出來'], ['深山', '很深的山裡']] },
    { o: '烈火焚燒若等閒。', z: 'ㄌㄧㄝˋ ㄏㄨㄛˇ ㄈㄣˊ ㄕㄠ ㄖㄨㄛˋ ㄉㄥˇ ㄒㄧㄢˊ', m: '用很大的火來燒，它也覺得沒有什麼。', w: [['烈火', '很大的火'], ['焚燒', '用火燒'], ['若', '好像'], ['等閒', '很平常，沒有什麼']] },
    { o: '粉骨碎身全不怕，', z: 'ㄈㄣˇ ㄍㄨˇ ㄙㄨㄟˋ ㄕㄣ ㄑㄩㄢˊ ㄅㄨˊ ㄆㄚˋ', m: '就算全身變成粉，也一點都不怕，', w: [['粉骨碎身', '全身碎成粉。石灰是白白的粉'], ['全不怕', '一點都不怕']] },
    { o: '要留清白在人間。', z: 'ㄧㄠˋ ㄌㄧㄡˊ ㄑㄧㄥ ㄅㄞˊ ㄗㄞˋ ㄖㄣˊ ㄐㄧㄢ', m: '只要把乾乾淨淨的白色，留在這個世界上。', w: [['要留', '要留下來'], ['清白', '乾淨的白色。也是說做人誠實、沒有做壞事'], ['在', ''], ['人間', '這個世界']] }
  ],
  art: () => gwPic(`${gwBg.day()}${gwMt(80, 150, 110, 110, '#8f97a3')}${gwBg.land(146, '#c9d3a0')}${gwKiln(270, 190, 1)}${gwRk2(180, 204, 1)}${gwYuQ({ x: 104, y: 204, k: 1.05, a: 'point', f: 'wow' })}`, 360, 210, '小小的于謙看工人燒石灰'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day()}${gwMt(70, 150, 110, 120, '#8f97a3')}${gwBg.land(146, '#c9d3a0')}${gwKiln(286, 180, .8)}${gwYuQ({ x: 150, y: 202, k: 1.15, a: 'wow', f: 'wow' })}${gwLab(150, 58, '于謙', 24)}`), 's1'],
      [() => gwPic(`${gwBg.day()}${gwMt(250, 214, 190, 220, '#8f97a3')}${gwBg.land(186, '#c9d3a0')}${gwWork({ x: 90, y: 204, k: 1.15, a: 'point' })}${gwHam(150, 112, 50, 1.1)}${gwRk2(196, 200, .8)}${gwRk2(300, 204, .7)}<path d="M178 96l14-12M184 112l18-2M176 82l4-16" ${gwST(4)} stroke="#ffb02e"/>${gwLab(100, 48, '鏘！鏘！', 26, '#c8402f')}`), 's2'],
      [() => gwPic(`<rect width="360" height="240" fill="#4a3f5a"/><path d="M0 180H360V240H0Z" fill="#6a5a4a" ${gwST()}/>${gwKiln(210, 190, 1.5)}${gwWork({ x: 70, y: 204, k: 1.05, a: 'point' })}${gwLab(312, 60, '好熱！', 24, '#ff9a3c')}`, 360, 210, '窯裡的大火'), 's3'],
      [() => gwPic(`${gwBg.day()}${gwBg.land(150)}<path d="M150 50H340V178H150Z" fill="#fff" ${gwST()}/><path d="M138 54L160 24H330L352 54Z" fill="#6f8396" ${gwST()}/><path d="M232 110H272V178H232Z" fill="#a9713f" ${gwST()}/><path d="M168 70l10 8M312 76l-8 10M172 130l12-4" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>${gwYuQ({ x: 84, y: 204, k: 1.15, a: 'up', f: 'laugh' })}`), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 3 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🔨', n: '做石灰', o: 'o3', run: async x => {
      x.el.innerHTML = '<div id="gwPc"></div>'; const V = h => { $('gwPc').innerHTML = `<svg viewBox="0 0 360 230" class="gwpic" role="img" aria-label="做石灰">${h}</svg>`; }; let n = 0;
      const A = [[80, 84], [160, 60], [240, 72], [120, 140], [210, 140]], hit = new Set(), D1 = l => V(`${gwBg.day()}${gwMt(180, 236, 220, 226, '#a8aeb8')}${A.map(([a, b], i) => gwT(i, a, b, 34, hit.has(i) ? gwRk2(a - 60 + i * 40, 226, .56) : gwRk2(a, b + 20, 1, '#c3c8d0'))).join('')}${l != null ? `<g class="gwshk">${gwHam(A[l][0] + 34, A[l][1] - 20, -40, 1)}</g>` : gwHam(322, 90, 20, 1)}`); D1(); await x.rest(100);
      await gwOn(x, $('gwPc'), f => { const i = +f; if (hit.has(i)) return; hit.add(i); gwSfx('crack'); D1(i); return hit.size >= 5; }, () => $('gwPc').querySelector(`[data-f="${A.findIndex((_, i) => !hit.has(i))}"]`)); S.ok(); await x.nextBtn('拿去燒 ▶');
      const D2 = () => V(`<rect width="360" height="240" fill="#4a3f5a"/><path d="M0 190H360V240H0Z" fill="#6a5a4a" ${gwST()}/>${gwKiln(180, 200, 1.7, n > 0)}${n ? gwFlame(180, 204, 1.2 + n * .5) : ''}${gwT('f', 180, 170, 80, '')}${gwLab(66, 60, ['好冷', '一百度', '四百度', '七百度', '九百度！'][n], 24, '#ffb13c')}`); D2(); x.mo('t2'); await x.rest(100);
      await gwOn(x, $('gwPc'), () => { n++; gwSfx('wind'); D2(); return n >= 4; }, () => $('gwPc').querySelector('[data-f]')); S.ok(); await x.nextBtn('加水看看 ▶'); let w = 0;
      const D3 = () => V(`<rect width="360" height="240" fill="#efe0bd"/><path d="M0 190H360V240H0Z" fill="#c9a874" ${gwST()}/><path d="M96 120H264L244 206H116Z" fill="#8a5b3a" ${gwST()}/>${w ? `<path d="M106 134Q180 92 254 134Z" fill="#fff" ${gwST()}/>${[130, 180, 230].map((a, i) => `<path d="M${a} 96q-12-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" class="gwfly" style="animation-delay:${-i * .4}s"/>`).join('')}` : `${gwRk2(150, 134, .7, '#e8e6e0')}${gwRk2(206, 134, .7, '#e8e6e0')}`}${gwT('w', 300, 70, 44, `<g transform="translate(300 90) rotate(${w ? -50 : 0})" ${gwST()}><path d="M-24-36H24L18 6H-18Z" fill="#7cc4de"/><path d="M-24-36Q0-60 24-36" fill="none" stroke-width="4"/></g>`)}`); D3(); await x.rest(100); if (!w) await gwOn(x, $('gwPc'), () => { w = 1; gwSfx('splash'); D3(); return true; }, () => $('gwPc').querySelector('[data-f]')); x.mo('t3', 'good'); await x.rest(300); await x.nextBtn('塗在牆上 ▶');
      const R = [[90, 70], [160, 70], [230, 70], [290, 80], [290, 116], [220, 116], [150, 116], [84, 124], [84, 160], [150, 164], [220, 164], [290, 164]]; let q = 0; x.mo('t4'); x.el.innerHTML = `<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC"></svg>${gwPb('🖌️ 刷一下')}`;
      const D4 = () => { const d = R.slice(0, q).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(''); $('gwC').innerHTML = `${gwBg.day()}${gwBg.land(180)}<path d="M50 44H324V196H50Z" fill="#a89878" ${gwST()}/><path d="M80 60l14 12M250 90l-14 16M120 150l16-6" ${gwST(2)} opacity=".5"/>${q ? `<clipPath id="gwCp"><path d="M52 46H322V194H52Z"/></clipPath><path d="${q === 1 ? d + 'l1 0' : d}" clip-path="url(#gwCp)" fill="none" stroke="#fff" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<path d="M50 44H324V196H50Z" fill="${q < R.length ? 'none' : '#fff'}" ${gwST()}/><path d="M36 48L62 18H312L338 48Z" fill="#6f8396" ${gwST()}/>${q < R.length ? `<circle cx="${R[q][0]}" cy="${R[q][1]}" r="18" fill="#ffd23f" opacity=".75" class="gwping"/><g transform="translate(${R[q][0]} ${R[q][1]})" ${gwST()}><path d="M-18-8H18V8H-18Z" fill="#e8d9b5"/><path d="M0 8V34" stroke-width="7"/></g>` : '<path d="M90 70l12 10M280 74l-10 12M180 120l0 16M172 128h16" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>'}`; }; D4();
      await gwPath(x, $('gwC'), R, k => { q = k; D4(); }, { r: 38 }); $('gwPb').parentNode.remove(); x.ok('y4'); await x.rest(300); x.win('w3');
    } },
    { i: '🪨', n: '石頭的話', o: 'o4', run: async x => {
      x.el.innerHTML = '<div id="gwQ"></div>'; await gwPair(x, $('gwQ'), [['1', '🔨 千錘萬擊', '遇到好多困難'], ['2', '🔥 烈火焚燒', '很辛苦也不怕'], ['3', '🤍 留清白', '當誠實的人']], 'no4', k => x.mo('b' + k, 'good')); await x.rest(300); await x.nextBtn('猜猜于謙 ▶'); $('gwQ').innerHTML = gwPic(`<rect width="360" height="150" fill="#f3dcb4"/><path d="M0 130H360V150H0Z" fill="#c9a874" ${gwST()}/>${gwMan({ x: 180, y: 142, k: 1.15, h: 'cap', c: '#b8322a', b: '#3a3140' })}`, 360, 150, '長大的于謙'); await x.ask($('gwQ'), { q: 'q4', o: ['q4a', 'q4b'], y: 'q4y', n: 'q4n' }); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('要留清白在人間', 'ㄧㄠˋ ㄌㄧㄡˊ ㄑㄧㄥ ㄅㄞˊ ㄗㄞˋ ㄖㄣˊ ㄐㄧㄢ', 'o5', ['p1', 'p2'], 'w5') }
  ],
  more: [
    ['石灰是什麼？可以玩嗎？', '<p>石灰石燒過以後，會變成生石灰，加水會變得非常燙，會燙傷人，所以絕對不可以自己玩。遊戲裡看看就好。</p>'],
    ['于謙是什麼樣的人？', '<p>他是明朝的大官。國家有危險的時候，他站出來保護北京城。他去見大官從來不帶禮物，說兩個袖子裡只有清風，「兩袖清風」就是這樣來的。</p>'],
    ['這首詩真的是于謙寫的嗎？', '<p>大家都這樣說，可是于謙自己的詩集裡，找不到這一首。有的學者認為是後來的人寫的，再說成是他寫的。</p>'],
    ['為什麼跟我看過的字不一樣？', '<p>這首詩有好幾個版本，像「千錘萬鑿」、「渾不怕」、「粉身碎骨」，意思都差不多。</p>']
  ]
};
