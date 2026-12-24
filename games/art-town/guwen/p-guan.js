/* 【guwen/p-guan.js】古文好好玩・古詩：登鸛雀樓（把詩變成圖、一層一層往上爬） */
/* 從鸛雀樓看出去的風景：n 站在第幾層（0 門口、1～3 樓上）。越高，前面的東西掉得越低，後面的就露出來 */
const gwView = n => {
  const st = `stroke="${GI}" stroke-width="2.6" stroke-linejoin="round"`, d = (a, id) => `<g class="gwlay" id="${id}" style="transform:translateY(${a[n]}px)">`, roof = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" ${st}><rect x="-30" y="-30" width="60" height="34" fill="#f0dcb6"/><path d="M-44-26Q-32-32-24-52H24Q32-32 44-26Z" fill="#7a8794"/><rect x="-8" y="-20" width="16" height="24" fill="#a9713f"/></g>`;
  return `<defs><linearGradient id="gwSk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc8ea"/><stop offset=".6" stop-color="#ffe0a8"/><stop offset="1" stop-color="#ffc27a"/></linearGradient></defs><rect width="360" height="240" fill="url(#gwSk)"/>
    ${gwCloud(70, 40, 1)}${gwCloud(236, 26, .8)}<g data-f="sun">${gwSun(120, 74, 19)}</g><path d="M0 118L46 66L84 98L126 60L176 112L214 92L250 118Z" fill="#7d93b8" ${st}/><path d="M236 112H360V136H200Z" fill="#4fa3c7"/><path d="M262 118h20M300 124h26M326 116h18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><g data-f="bird" class="gwfly" id="l4" style="opacity:${n > 2 ? 1 : 0};transition:opacity .8s">${gwStork(306, 66, .62, true)}</g>
    ${d([0, 0, -64, 6], 'l1')}<path d="M0 122Q90 104 190 118T360 132V330H0Z" fill="#a9cf7f" ${st}/><path d="M-6 214Q70 206 96 178T190 150T300 132L330 128L352 134Q250 152 214 172T130 226T60 262H-6Z" fill="#e5b45c" ${st}/><path d="M30 224q30-6 50-24M150 178q30-14 60-18M240 152q20-6 40-10" stroke="#fff3cf" stroke-width="3" fill="none" stroke-linecap="round"/><g data-f="boat" transform="translate(176 172)" ${st}><path d="M-20 0H20L13 11H-13Z" fill="#a9713f"/><path d="M0 0V-30L18-6H0" fill="#fff"/></g><g transform="translate(286 184)" font-size="24" text-anchor="middle"><text>🐂</text></g>${gwTree(330, 214, .42)}${gwTree(36, 176, .34)}</g>
    ${d([-42, -42, 150, 210], 'l2')}<path d="M-6 112Q60 92 130 104T260 98T366 108V420H-6Z" fill="#8fbf6b" ${st}/>${roof(56, 178, 1.05)}${roof(168, 190, 1.25)}${roof(292, 180, 1.1)}<g data-f="cat" transform="translate(168 124)" font-size="30" text-anchor="middle"><text>🐈</text></g></g>
    ${d([0, 158, 250, 300], 'l3')}<path d="M-6 150H366V460H-6Z" fill="#cbb693" ${st}/>${[[22, 1.9], [104, 2.1], [190, 2], [270, 2.15], [348, 1.9]].map(([a, k], i) => gwTree(a, 218, k, i % 2 ? '#4f9a5b' : '#3f8a55')).join('')}<path d="M-6 206H366M-6 226H366" stroke="#a48c66" stroke-width="3"/></g>`;
};
GWP.guan = {
  k: 'p', t: '登鸛雀樓', z: 'ㄉㄥ ㄍㄨㄢˋ ㄑㄩㄝˋ ㄌㄡˊ', who: '王之渙', when: '唐朝・一千三百年前',
  T: {
    one: '爬得越高，看得越遠。二十個字，裝下好大好大的風景。',
    s1: '很久以前，黃河旁邊有一座三層的高樓。黃河是一條很長很長的大河，河水黃黃的。',
    s2: '有一種嘴巴長長的大水鳥，叫做鸛雀。牠們常常停在樓上休息，所以這座樓就叫鸛雀樓。',
    s3: '一千三百年前的唐朝，有一位詩人叫做王之渙。詩人，就是寫詩的人。',
    s4: '有一天，太陽快下山了，他爬上鸛雀樓，看見好遠好遠的風景，就寫下了這首詩。',
    qs: '這座樓為什麼叫鸛雀樓？', qsa: '因為鸛雀常常停在樓上', qsb: '因為樓長得像一隻鳥', qsc: '因為樓裡在賣小鳥', ys: '對！大水鳥鸛雀常常停在樓上，所以叫鸛雀樓。', ns: '我們翻回去聽聽看，大水鳥都停在哪裡？',
    wr: '四句都聽過了！一句五個字，一共四句，這種詩叫做五言絕句。',
    o3: '換你來當大詩人，把詩變成圖！', g1: '白日依山盡。把太陽往下拉，拉到山的後面。', g1y: '太陽靠著山落下去了，天空變成橘紅色。', g2: '黃河入海流。用手指沿著黃河畫過去，帶河水流到大海。', g2y: '嘩啦嘩啦，黃河流進大海了！',
    g3: '欲窮千里目。想看到更遠更遠的地方，怎麼做最好？', g3a: '再往上爬一層樓', g3b: '蹲下來看', g3c: '把眼睛閉起來', y3: '對！這就是最後一句，更上一層樓。', n3: '想想看，站在高的地方，還是低的地方，看得比較遠？',
    w3: '前兩句，寫他看到的風景。後兩句，寫他心裡想到的事：站得高，才能看得遠。',
    o4: '來爬鸛雀樓！照著詩的順序點字，就能踩著字，一階一階往上爬。', c0: '門口都是大樹，什麼也看不到。快點爬上去吧！', c1: '第一層到了，看得到屋頂了！找找看，貓在哪裡？', c2: '第二層到了，看得到黃河了！找找看，小船在哪裡？', c3: '第三層到了！看得到高山、太陽，還有大海！找找看，鸛雀在哪裡？', nc: '下一個字不是這個。在心裡念一遍這一句，再找找看。',
    f1: '找到了！貓咪在屋頂上曬太陽。', f2: '找到了！小船在黃河上慢慢走。', f3: '找到了！鸛雀飛過來跟你打招呼。', w4: '每爬高一層，就多看到好多東西。這就是「更上一層樓」！',
    o5: '「更上一層樓」現在的人還常常說。已經做得不錯了，還想再進步，就叫更上一層樓。',
    q1: '哪一個人可以說「我要更上一層樓」？', q1a: '小安會游二十公尺了，想練到五十公尺', q1b: '小安站在電梯門口等電梯', q1c: '小安覺得會一點點就夠了', y1: '對！已經會了，還想再進步，就是更上一層樓。', n1: '想想看，誰還想讓自己再進步？',
    q2: '你畫的圖得到稱讚了。想要更上一層樓，可以怎麼做？', q2a: '多看多畫，試試新的畫法', q2b: '以後都不畫了', q2c: '搬到高一點的房子住', y2: '對！多練習、試新的方法，就會越來越厲害。', n2: '「更上一層樓」是說，做得比現在更好喔。',
    w5: '這首詩在說看風景，也在說學習。想看得更遠，就再往上一層！'
  },
  L: [
    { o: '白日依山盡，', z: 'ㄅㄞˊ ㄖˋ ㄧ ㄕㄢ ㄐㄧㄣˋ', m: '太陽靠著山，慢慢落下去，看不見了。', w: [['白日', '亮亮的太陽'], ['依', '靠著'], ['山', '高高的山'], ['盡', '到最後，看不見了']] },
    { o: '黃河入海流。', z: 'ㄏㄨㄤˊ ㄏㄜˊ ㄖㄨˋ ㄏㄞˇ ㄌㄧㄡˊ', m: '黃河一直流，一直流，流進大海裡。', w: [['黃河', '一條很長的大河，河水黃黃的'], ['入海', '流進大海'], ['流', '水一直往前走']] },
    { o: '欲窮千里目，', z: 'ㄩˋ ㄑㄩㄥˊ ㄑㄧㄢ ㄌㄧˇ ㄇㄨˋ', m: '想要看到一千里那麼遠的地方，', w: [['欲', '想要'], ['窮', '一直到底，這裡是看到最遠的地方'], ['千里', '很遠很遠。里，是古時候算路有多長的單位'], ['目', '眼睛，這裡是眼睛看到的地方']] },
    { o: '更上一層樓。', z: 'ㄍㄥˋ ㄕㄤˋ ㄧˋ ㄘㄥˊ ㄌㄡˊ', m: '就要再往上爬一層樓。', w: [['更', '再'], ['上', '往上爬'], ['一層樓', '一層樓，跟現在的意思一樣']] }
  ],
  art: () => gwPic(`<rect width="360" height="210" fill="#ffd9a0"/>${gwSun(66, 84, 24)}<path d="M0 134L40 88L80 122L118 84L168 134Z" fill="#8296bd" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/><path d="M0 132H360V210H0Z" fill="#a9cf7f" stroke="${GI}" stroke-width="3"/><path d="M-6 190Q80 186 120 166T360 138V152Q220 166 170 188T60 216H-6Z" fill="#e5b45c" stroke="${GI}" stroke-width="3"/>${gwTower(262, 204, 1.02)}${gwStork(120, 56, .5)}`, 360, 210, '黃河旁邊的鸛雀樓'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`<rect width="360" height="210" fill="#bfe6ff"/>${gwCloud(80, 40)}<path d="M0 128H360V210H0Z" fill="#a9cf7f" stroke="${GI}" stroke-width="3"/><path d="M-6 180Q90 176 150 160T366 140V158Q230 170 180 190T80 216H-6Z" fill="#e5b45c" stroke="${GI}" stroke-width="3"/><path d="M40 192q30-4 50-12M190 168q40-10 80-14" stroke="#fff3cf" stroke-width="3" fill="none" stroke-linecap="round"/>${gwTower(236, 160, .8)}<g font-size="18" font-weight="900" fill="${GI}" stroke="#fff" stroke-width="4" paint-order="stroke"><text x="52" y="172">黃河</text></g>`, 360, 210, '黃河和高樓'), 's1'],
      [() => gwPic(`<rect width="360" height="210" fill="#bfe6ff"/>${gwCloud(300, 40)}<g transform="translate(150 330)">${gwTower(0, 0, 1.5)}</g>${gwStork(68, 96, 1.05)}${gwStork(270, 150, 1.15, true)}${gwStork(150, 60, .8)}`, 360, 210, '鸛雀停在樓上'), 's2'],
      [() => gwPic(`<rect width="360" height="210" fill="#f6e3bd"/><path d="M0 172H360V210H0Z" fill="#d8b98a" stroke="${GI}" stroke-width="3"/>${gwMan({ x: 128, y: 190, k: 1.42, h: 'cap', c: '#5b86c4', b: '#3a3140', a: 'hold' })}<g transform="translate(250 176)" stroke="${GI}" stroke-width="3" stroke-linejoin="round"><path d="M-62-30H62V-20H-62Z" fill="#a9713f"/><path d="M-50-20V14M50-20V14" stroke-width="9"/><path d="M-40-32L-26-54H36L24-32Z" fill="#fff"/><path d="M-16-48v10M-4-48v10M8-48v10" stroke-width="2.6"/><rect x="40" y="-44" width="16" height="13" rx="3" fill="#34466b"/></g><g font-size="22" font-weight="900" fill="${GI}"><text x="212" y="66">王之渙</text></g>`, 360, 210, '詩人王之渙'), 's3'],
      [() => gwPic(`<rect width="360" height="210" fill="#ffc98a"/>${gwSun(70, 90, 26, '#ff7f3c')}<path d="M0 150L46 92L92 134L138 90L200 150Z" fill="#8296bd" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/><path d="M0 146H360V210H0Z" fill="#9cc274" stroke="${GI}" stroke-width="3"/><path d="M-6 196Q70 188 120 172T360 150V162Q210 178 160 198T60 216H-6Z" fill="#e5b45c" stroke="${GI}" stroke-width="3"/><path d="M196 172H360V210H196Z" fill="#cbb693" stroke="${GI}" stroke-width="3"/><path d="M196 172V146M236 172V146M276 172V146M316 172V146M196 146H360" stroke="#b8402f" stroke-width="7"/>${gwMan({ x: 268, y: 178, k: 1.12, h: 'cap', c: '#5b86c4', b: '#3a3140', a: 'point', f: 'wow', flip: 1 })}<path d="M196 160H360" stroke="#b8402f" stroke-width="6"/>`, 360, 210, '王之渙在樓上看風景'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🎨', n: '詩變圖', o: 'o3', mute: 1, run: async x => {
      const RV = [[20, 204], [70, 196], [112, 178], [160, 164], [214, 156], [266, 148], [316, 140]], pic = (sy, r, wet) => { const t = Math.max(0, Math.min(1, (sy - 40) / 92)), sky = `rgb(${[191, 255].map((a, i) => 0) && Math.round(170 + 85 * t)},${Math.round(218 - 30 * t)},${Math.round(250 - 140 * t)})`; return `<rect width="360" height="230" fill="${sky}"/>${gwCloud(250, 44, .9)}<g id="gwS" style="cursor:grab">${gwSun(110, sy, 25, t > .6 ? '#ff6f3c' : '#ffb13c')}</g><path d="M0 150L44 92L86 128L132 84L196 150Z" fill="#8296bd" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/><path d="M290 132H360V152H250Z" fill="#4fa3c7" stroke="${GI}" stroke-width="3"/><path d="M0 148Q120 138 240 148L360 150V230H0Z" fill="#a9cf7f" stroke="${GI}" stroke-width="3"/><path d="M-6 214Q66 210 104 188T210 164T322 142" fill="none" stroke="${GI}" stroke-width="${28}"/><path d="M-6 214Q66 210 104 188T210 164T322 142" fill="none" stroke="#e9dcc0" stroke-width="22"/>${wet ? `<path d="M-6 214Q66 210 104 188T210 164T322 142" fill="none" stroke="#e5a93c" stroke-width="22" pathLength="100" stroke-dasharray="${wet} 200"/>` : ''}${r ? RV.map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${i < r.n ? 0 : 7}" fill="#fff" stroke="${GI}" stroke-width="2.6"/>`).join('') + (r.n < 7 ? `<circle cx="${RV[r.n][0]}" cy="${RV[r.n][1]}" r="15" fill="none" stroke="#c8402f" stroke-width="4" class="gwping"/>` : '') : ''}<path d="M322 128h38v34h-52z" fill="#4fa3c7" stroke="${GI}" stroke-width="3" stroke-linejoin="round"/><path d="M330 146h16M340 154h14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`; };
      x.el.innerHTML = `<div class="gwln1" id="gwL1"></div><svg viewBox="0 0 360 230" class="gwpic drag" id="gwC" role="img" aria-label="山、太陽和黃河"></svg><div class="frow" id="gwH"></div>`; const C = $('gwC'), ln = i => { $('gwL1').innerHTML = `<p class="gwl">${gwZs(x.P.L[i].o, x.P.L[i].z)}</p>`; };
      let mode = 1, sy = 40, go; ln(0); C.innerHTML = pic(sy); x.mo('g1', 'quiet'); x.say(['o3', 'g1']); let hit = 0, rv = { n: 0 };
      const draw = () => { C.innerHTML = mode === 1 ? pic(sy) : pic(150, rv, rv.n ? rv.n / 7 * 100 : 0); };
      gwDrag(x, C, ([a, b], t) => { if (mode === 1) { if (t === 'down') { hit = Math.abs(a - 110) < 60 && Math.abs(b - sy) < 60; return hit; } sy = Math.max(40, Math.min(150, b)); draw(); if (sy > 138 && t !== 'down') { mode = 0; sy = 150; draw(); go(); } return true; } if (mode === 2) { while (rv.n < 7 && Math.hypot(a - RV[rv.n][0], b - RV[rv.n][1]) < 34) { rv.n++; beep([[300 + rv.n * 60, .1]]); draw(); if (rv.n === 7) { mode = 0; go(); } } return true; } return false; });
      $('gwH').innerHTML = '<button class="gwbtn b2" id="gwHb">⬇ 太陽往下</button>'; $('gwHb').onclick = e => { e.stopPropagation(); if (mode === 1) { sy = Math.min(150, sy + 28); S.tap(); draw(); if (sy > 138) { mode = 0; sy = 150; draw(); go(); } } else if (mode === 2 && rv.n < 7) { rv.n++; beep([[300 + rv.n * 60, .1]]); draw(); if (rv.n === 7) { mode = 0; go(); } } };
      await new Promise(r => (go = r)); $('gwHb').hidden = true; x.ok('g1y'); await x.nextBtn('下一句 ▶');
      ln(1); mode = 2; draw(); $('gwHb').hidden = false; $('gwHb').textContent = '➡ 河水往前流'; x.mo('g2'); await new Promise(r => (go = r)); $('gwHb').hidden = true; x.ok('g2y'); await x.nextBtn('下一句 ▶');
      ln(2); $('gwH').innerHTML = ''; await x.ask($('gwH'), { q: 'g3', o: ['g3a', 'g3b', 'g3c'], y: 'y3', n: 'n3' }); ln(3); x.win('w3');
    } },
    { i: '🏯', n: '爬高樓', o: 'o4', run: async x => {
      const L = x.P.L, pure = i => [...L[i].o].filter(c => /[\u3400-\u9fff]/.test(c)), R = [[0], [1], [2, 3]], F = [['cat', '貓', 'f1'], ['boat', '小船', 'f2'], ['bird', '鸛雀', 'f3']];
      x.el.innerHTML = `<div class="gwfl" id="gwFl"></div><svg viewBox="0 0 360 240" class="gwpic" id="gwVw" role="img" aria-label="從樓上看出去的風景">${gwView(0)}</svg><div id="gwSta"></div>`; const flr = n => { $('gwFl').innerHTML = [3, 2, 1, 0].reverse().map(i => `<span class="${i === n ? 'on' : i < n ? 'ok' : ''}">${i ? '第 ' + i + ' 層' : '門口'}</span>`).join('<i>›</i>'); }; flr(0);
      await x.wait(gvAuto() ? 6200 : 200); x.mo('c0');
      for (let n = 0; n < 3; n++) {
        const W = R[n].flatMap(pure), Z = R[n].flatMap(i => L[i].z.split(' ')), N = W.length, tiles = gwShuf(W.map((c, i) => [c, i])), H = 14, sw = 360 / (N + 1.6);
        const hop = k => `<svg viewBox="0 0 360 150" class="gwstairs">${W.map((c, i) => { const y = 140 - (i + 1) * (N > 5 ? 9 : H), a = (i + 1) * sw; return `<rect x="${a}" y="${y}" width="${sw + 1}" height="${150 - y}" fill="${i < k ? '#fff3d0' : '#d9c6a0'}" stroke="${GI}" stroke-width="2.6"/>${i < k ? `<text x="${a + sw / 2}" y="${y + (N > 5 ? 24 : 32)}" text-anchor="middle" font-size="${N > 5 ? 21 : 30}" font-weight="900" class="gwkai" fill="${GI}">${c}</text>` : ''}`; }).join('')}<g class="gwhop" style="transform:translate(${k ? k * sw + sw / 2 : sw / 2}px,${k ? 140 - k * (N > 5 ? 9 : H) : 142}px)">${gwMan({ k: .5, h: 'cap', c: '#5b86c4', b: '#3a3140' })}</g></svg>`;
        $('gwSta').innerHTML = `<div id="gwHop">${hop(0)}</div><div class="gwtiles n${N}">${tiles.map(([c, i]) => `<button data-t="${i}">${gwZ1(c, Z[i])}</button>`).join('')}</div><div class="frow"><button class="gwbtn b3" id="gwHint">🔊 聽這一句</button></div>`; $('gwHint').onclick = e => { e.stopPropagation(); gvSay(R[n].map(i => L[i].o)); }; x.show($('gwSta'));
        await new Promise(r => { let k = 0; $('gwSta').onclick = e => { const b = e.target.closest('[data-t]'); if (!b || b.disabled) return; if (W[+b.dataset.t] === W[k]) { k++; b.disabled = true; b.classList.add('ok'); beep([[320 + k * 40, .1]]); $('gwHop').innerHTML = hop(k); if (k === N) r(); } else { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450); x.no('nc'); } }; });
        S.ok(); await gvSay(R[n].map(i => L[i].o)); if (x.dead()) return; await x.wait(200); $('gwSta').innerHTML = ''; flr(n + 1); for (const [id, a] of [['l1', [0, 0, -64, 6]], ['l2', [-42, -42, 150, 210]], ['l3', [0, 158, 250, 300]]]) $(id).style.transform = `translateY(${a[n + 1]}px)`; $('l4').style.opacity = n > 1 ? 1 : 0; $('gwVw').scrollIntoView({ block: 'center', behavior: 'smooth' }); await x.wait(900);
        x.mo('c' + (n + 1)); const [k, , f] = F[n], g = $('gwVw').querySelector(`[data-f=${k}]`), bx = g.getBBox(), hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), m = g.getCTM(), q = $('gwVw').getCTM(), M = q.inverse().multiply(m); hit.setAttribute('r', 34); hit.setAttribute('fill', 'transparent'); hit.setAttribute('cx', M.a * (bx.x + bx.width / 2) + M.e); hit.setAttribute('cy', M.d * (bx.y + bx.height / 2) + M.f); hit.id = 'gwHit'; hit.style.cursor = 'pointer'; $('gwVw').appendChild(hit);
        const nud = setTimeout(() => hit.classList.add('gwping'), 7000); x.on(() => clearTimeout(nud)); await new Promise(r => { hit.addEventListener('click', e => { e.stopPropagation(); r(); }); }); clearTimeout(nud); hit.remove(); g.classList.add('gwfound'); x.ok(f); if (n < 2) await x.nextBtn('再爬高一層 ▶');
      }
      await x.wait(gvAuto() ? 2600 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: async x => { const H = document.createElement('div'); x.el.appendChild(H); H.innerHTML = gwBig('更上一層樓', 'ㄍㄥˋ ㄕㄤˋ ㄧˋ ㄘㄥˊ ㄌㄡˊ'); x.say('o5'); await x.nextBtn('出題吧 ▶'); H.remove(); await gwQuiz([{ q: 'q1', o: ['q1a', 'q1b', 'q1c'], y: 'y1', n: 'n1' }, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y2', n: 'n2' }], 'w5')(x); } }
  ],
  more: [
    ['王之渙是誰？', '<p>王之渙（688～742）是唐朝詩人。他寫的詩大部分都不見了，留到今天的只有六首，這一首最有名。</p>'],
    ['鸛雀樓在哪裡？', '<p>在中國山西省的永濟，黃河旁邊。宋朝人沈括寫過，這座樓有三層。原來的樓後來毀掉了，現在看到的是 2002 年重新蓋好的。</p>'],
    ['在樓上看得到大海嗎？', '<p>其實看不到，大海離那裡還有好幾百公里。詩人是看著黃河往遠方流，在心裡想像它最後流進大海的樣子。</p>'],
    ['「窮」不是沒有錢嗎？', '<p>「窮」在古文裡常常是「到底、到最後」的意思。「窮千里目」就是把一千里內的風景都看完。沒有錢，古人常用另一個字「貧」。</p>'],
    ['給大人：這首詩真的是王之渙寫的嗎？', '<p>《全唐詩》收在王之渙名下，題目底下註明「一作朱斌詩」，也有人說作者是朱斌。課本和大部分選集都寫王之渙。</p>']
  ]
};
