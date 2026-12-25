/* 【psy/l-swit.js】心理學好好玩・第一站：一次做兩件事（先按數字再按注音、換來換去按、比快慢） */
const PSBO = ['ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄉ', 'ㄊ'];
const psTrail = async (x, O, head) => { // O = 要按的順序
  const pos = psShuf(Array.from({ length: 12 }, (_, i) => i)); x.put(`${head}<div class="pstrail">${pos.map(i => `<button data-t="${O[i]}" class="${/\d/.test(O[i]) ? 'nu' : 'bo'}">${O[i]}</button>`).join('')}</div>`); x.hush(); let k = 0, bad = 0, t0 = performance.now(), last = t0, nud = 0;
  const st = x.every(500, () => { if (performance.now() - last > 6000 && !nud) { nud = 1; const b = [...document.querySelectorAll('.pstrail button')].find(b => b.dataset.t === O[k]); if (b) b.classList.add('nud'); } });
  await x.tap('[data-t]', b => { if (b.dataset.t !== O[k]) { bad++; S.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); return; } b.classList.add('ok'); b.classList.remove('nud'); b.disabled = true; beep([[380 + k * 35, .06]]); nud = 0; last = performance.now(); if (++k === 12) return 1; }, L => L.findIndex(b => b.dataset.t === O[k])); st(); S.ok(); return { t: Math.round(performance.now() - t0), w: bad };
};
PSL.swit = {
  T: {
    q: '兩件事一起做，會比較快嗎？',
    a1: '一邊看影片，一邊寫功課。你覺得功課會寫得比較快，還是比較慢？', a1a: '比較快', a1b: '差不多', a1c: '比較慢',
    b1: '第一輪，一種一種來。先按數字，從一按到六。再按注音，照順序按六個。', b2: '第二輪，換來換去。先按一個數字，再按一個注音，再按下一個數字，一直換。', b3: '兩輪都是按十二下。準備好就開始。',
    r0: '兩輪都按了十二下，線越短越快。', r1: '換來換去比較慢！每換一次，腦袋都要停一下，想想現在該按哪一種。', r2: '這次換來換去沒有比較慢。可能是第二輪比較熟了。所以研究員會找很多人來試，再看平均。',
    y1: '兩件都要動腦的事，腦袋沒辦法同時做好。看起來像一起做，其實是很快地換來換去。', y2: '按按看：讓問問在兩張桌子中間跑。每換一次，就要多花一點點時間。', y2b: '每次只有一點點，換很多次，加起來就很多了。而且換來換去，也比較容易做錯。',
    y3: '練到自動的事，就可以一起做。像是一邊散步，一邊聊天。可是路口有車的時候，還是要先停下來專心看。',
    q1: '想快一點寫完功課，哪一種做法比較好？', q1a: '先專心寫完，再看影片', q1b: '寫一題，看一段影片，再寫一題', q1c: '開著影片一起寫', y11: '對！不用換來換去，就省下很多時間。', n1: '數一數，這樣要換幾次呢？',
    q2: '哪兩件事，比較可以一起做？', q2a: '一邊擦桌子，一邊聽歌', q2b: '一邊寫作文，一邊算數學', q2c: '一邊看書，一邊跟人講電話', y21: '對！擦桌子不太需要動腦，可以邊擦邊聽歌。', n2: '兩件都要動腦的話，腦袋就要一直換。',
    card: '腦袋做兩件難的事，是在換來換去。一次專心做一件，常常比較快。',
    home: '請家人一個數字、一個注音，輪流往下說。再請他先說完數字，再說注音。比比看，哪一種比較快。'
  },
  art: () => psPic(`<path d="M20 150H150V188H20ZM210 150H340V188H210Z" fill="#d9a873" ${PST}/>${psBook(84, 150, 1.2, '#39a05e')}<rect x="236" y="92" width="80" height="54" rx="6" fill="#33415f" ${PST}/><path d="M268 106L288 119L268 132Z" fill="#fff"/>${psG(180, 150, 1, psWen('wow'))}<path d="M140 40Q180 16 220 40m-13-3l14 4l-2-14M140 40l-2-14m2 14l14-3" fill="none" ${PST} stroke-width="4"/>`, '問問在功課和影片中間跑'),
  st: [
    { i: '🤔', n: '猜猜看', run: async x => { await x.pick({ pic: psPic(`<path d="M0 150H360V200H0Z" fill="#d9a873" ${PST}/>${psF('yu', { x: 180, y: 176, k: 1.15, a: 'hold', f: 'think' })}<path d="M30 138H330V158H30Z" fill="#b98448" ${PST}/>${psBook(120, 138, 1.1, '#39a05e')}${psPhone(256, 138, 1.2)}`, '邊看影片邊寫功課'), p: 'a1', o: ['a1a', 'a1b', 'a1c'] }); } },
    { i: '1️⃣', n: '一種一種', run: async x => { await x.card({ b: 'b1', h: '<div class="psord"><b class="nu">1</b><b class="nu">2</b><b class="nu">3</b>…<b class="bo">ㄅ</b><b class="bo">ㄆ</b><b class="bo">ㄇ</b>…</div>', p: 'b3', btn: '開始' }); x.me('swit', { a: await psTrail(x, ['1', '2', '3', '4', '5', '6', ...PSBO], '<p class="pscnt">1 → 6，再 ㄅ → ㄊ</p>') }); } },
    { i: '🔀', n: '換來換去', run: async x => { await x.card({ b: 'b2', h: '<div class="psord"><b class="nu">1</b><b class="bo">ㄅ</b><b class="nu">2</b><b class="bo">ㄆ</b><b class="nu">3</b><b class="bo">ㄇ</b>…</div>', btn: '開始' }); const m = x.me('swit') || {}; m.b = await psTrail(x, PSBO.flatMap((b, i) => [String(i + 1), b]), '<p class="pscnt">1 → ㄅ → 2 → ㄆ → 3 …</p>'); x.me('swit', m); const a = (m.a || { t: 9000, w: 0 }), b = m.b, f = t => (t / 1000).toFixed(1) + ' 秒'; await x.card({ h: x.bars([['一種一種', a.t, '#2f9c8c', f(a.t)], ['換來換去', b.t, '#e8503a', f(b.t)]]) + `<p class="pscnt">按錯：${a.w} 次和 ${b.w} 次</p>`, p: ['r0', b.t > a.t * 1.05 ? 'r1' : 'r2'], btn: '下一關 ▶' }); } },
    { i: '💡', n: '為什麼', run: async x => {
      await x.card({ pic: psPic(`${psBrain(180, 172, 1.7)}<g transform="translate(180 76)"><path d="M-70-34Q0-74 70-34m-16-4l17 5l-3-17M70 100Q0 130-70 100m16 4l-17-5l3 17" fill="none" stroke="#ff6f52" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`, '腦袋換來換去'), p: 'y1' });
      let n = 0; x.put(`<div class="psbox">${x.p('y2')}</div><div class="psfig" id="psFg"></div><p class="psc psbignum" id="psN">多花 0.0 秒</p>`); const dr = () => { $('psFg').innerHTML = psPic(`<path d="M20 150H150V188H20ZM210 150H340V188H210Z" fill="#d9a873" ${PST}/>${psBook(50, 150, 1, '#39a05e')}<rect x="270" y="100" width="62" height="44" rx="6" fill="#33415f" ${PST}/><path d="M294 111L311 122L294 133Z" fill="#fff"/>${psG(n % 2 ? 236 : 116, 150, .95, psWen(n > 5 ? 'wow' : 'smile'))}`, '兩張桌子'); }; dr();
      while (n < 8) { await x.next(`換到${n % 2 ? '功課' : '影片'} ▶`); n++; S.tap(); dr(); $('psN').textContent = `換了 ${n} 次，多花 ${(n * .3).toFixed(1)} 秒`; } x.add(x.bub('y2b', 'think')); await x.next();
      await x.card({ pic: psPic(`<path d="M0 150H360V200H0Z" fill="#a5d67c" ${PST}/>${psTree(40, 152, .8)}${psTree(326, 152, .8)}${psF('mei', { x: 142, y: 186, k: 1.05, f: 'laugh' })}${psF('ama', { x: 224, y: 186, k: 1.2, f: 'laugh', a: 'wave' })}`, '邊散步邊聊天'), p: 'y3', btn: '下一關 ▶' });
    } },
    { i: '🌱', n: '用用看', run: x => x.quiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y11', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y21', n: 'n2' }]) }
  ],
  more: [['給大人：這一課的來源', '<p>美國心理學會整理的研究（Rogers 和 Monsell 1995；Rubinstein、Meyer、Evans 2001）：在兩件事之間切換，每次只多花零點幾秒，但一直換，加起來就多，也比較容易出錯；越複雜的事，切換花的時間越多。遊戲裡的「一次 0.3 秒」只是示意。</p>']]
};
