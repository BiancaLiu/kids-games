/* 【guwen/base.js】古文好好玩・先認識：古文時光機（古是什麼、朝代、五言七言、押韻、古字、字少意思多） */
GWP.base = {
  k: 'b', t: '古文時光機', T: {
    one: '什麼是古詩？什麼是古文？坐上時光機去看看！',
    o1: '坐上時光機，按一下就往以前飛。看看有什麼東西不見了！',
    y0: '這是現在。有手機，有汽車，還有飛機。', y1: '一百年前。還沒有手機，想跟遠方的朋友說話，要寫信。',
    y2: '一千年前，這時候叫做宋朝。沒有電燈，也沒有火車，出門要騎馬或坐船。',
    y2b: '宋朝是一個朝代。同一家人當皇帝、管國家的那段時間，就叫一個朝代。', y3: '一千三百年前，是另一個朝代，叫做唐朝。好多有名的詩，都是唐朝人寫的。',
    y4: '兩千三百年前，好幾個國家常常打仗，所以叫戰國時代。那時候還沒有紙，字要寫在竹片上。',
    w1: '「古」就是很久以前。古時候的人寫的詩，叫做古詩。古時候的人寫的文章，叫做古文。',
    o2: '古詩有一個祕密，藏在字的數目裡。一個字一個字點點看，數一數！',
    c5: '這一句有五個字。', c7: '這一句有七個字。',
    q2: '一句五個字的詩，叫做什麼詩？', q2a: '五言詩', q2b: '七言詩', q2c: '五字經', y_2: '對！「言」在這裡就是「字」。一句五個字，叫五言詩。', n_2: '數一數，剛剛那一句有幾個字？',
    w2: '記住了！一句五個字是五言詩，一句七個字是七言詩。',
    o3: '點一個字，聽聽它的聲音。哪三個字的尾巴聲音很像？把它們找出來！',
    g1: '光', g2: '霜', g3: '鄉', g4: '月', g5: '地', g6: '頭', n_3: '這個字的尾巴聲音不一樣。再聽聽看！',
    w3: '光、霜、鄉，嘴巴最後都張得大大的，聲音很像。句子最後一個字的聲音很像，就叫押韻，念起來特別好聽。',
    o4: '古時候的字，好多你早就認識了！點一個字，再點它的圖。',
    m1: '目，就是眼睛。眼睛看東西的樣子，叫目光。', m2: '足，就是腳。用腳踢的球，叫足球。', m3: '犬，就是狗。幫忙帶路的狗，叫導盲犬。', m4: '舟，就是船。端午節划的船，叫龍舟。', m5: '日，就是太陽。早上太陽出來，叫日出。', m6: '食，就是吃。可以吃的東西，叫食物。', n_4: '再想想看，有沒有聽過這個字的詞呢？',
    w4: '看不懂古字的時候，想一想你會的詞，常常就猜得出來。',
    o5: '古文還有一個祕密：字很少，意思卻很多。猜猜看這兩句在說什麼！',
    q5: '「日出而作」是什麼意思？', q5a: '太陽出來了，就開始工作', q5b: '今天出門寫作業', q5c: '太陽出來了，就去睡覺', y_5: '對！「日出」是太陽出來，「作」是工作。四個字就說完了。', n_5: '「日」就是太陽，太陽出來了，要做什麼呢？',
    q6: '「日入而息」是什麼意思？', q6a: '太陽下山了，就休息', q6b: '每天都要嘆氣', q6c: '太陽下山了，才起床', y_6: '對！「日入」是太陽下山，「息」是休息。', n_6: '「息」就是休息的息喔。',
    w5: '你已經會看古文了！接下來，每一篇都有故事可以聽，也有遊戲可以玩。'
  },
  art: () => gwPic(`<rect width="360" height="210" fill="#28345a"/><g fill="none" stroke="#6f86c9" stroke-width="7" opacity=".7"><circle cx="180" cy="108" r="150"/><circle cx="180" cy="108" r="118"/><circle cx="180" cy="108" r="88"/></g>${[[30, 30], [330, 40], [60, 180], [312, 176], [98, 60], [270, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#ffe9a8"/>`).join('')}<g transform="translate(180 176)" stroke="${GI}" stroke-width="4" stroke-linejoin="round"><path d="M-62 0Q-76-104 0-118Q76-104 62 0Z" fill="#e0a63a"/><path d="M-44-18Q-52-84 0-94Q52-84 44-18Z" fill="#bfe6f5"/><path d="M-70 0H70L58 18H-58Z" fill="#c8402f"/><path d="M0-118V-136" /><circle cx="0" cy="-140" r="7" fill="#ff7b5a"/></g><svg x="146" y="82" width="70" height="78" viewBox="0 0 120 130">${gwMo('wow').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`, 360, 210, '小墨坐在時光機裡'),
  st: [
    { i: '🚀', n: '時光機', o: 'o1', run: async x => {
      const Y = [['現在', '📱 🚗 ✈️', '#bfe6ff', 'y0'], ['一百年前', '✉️ 🚂 ⛵', '#cfe3c8', 'y1'], ['一千年前・宋朝', '🐎 ⛵ 🏮', '#f3ddb0', 'y2'], ['一千三百年前・唐朝', '🐎 🪕 🏯', '#f5cfa6', 'y3'], ['兩千三百年前・戰國', '🎋 🐂 🏹', '#d9c79c', 'y4']];
      for (let i = 0; i < Y.length; i++) {
        const [t, e, c, k] = Y[i]; x.el.innerHTML = `<div class="gwtime" style="--c:${c}"><div class="gwyr">${t}</div><div class="gwem">${e.split(' ').map((s, j) => `<span style="--d:${j}">${s}</span>`).join('')}</div>${i === 4 ? `<div class="gwbam">${['日', '出', '而', '作'].map(s => `<i>${s}</i>`).join('')}</div>` : ''}</div><div class="gwcap">${x.p(k)}${i === 2 ? x.p('y2b') : ''}</div><div class="gwline">${Y.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`;
        x.say(i === 2 ? [k, 'y2b'] : i ? k : ['o1', k]); if (i < 4) { await x.nextBtn(['往以前飛！🚀', '再往前！🚀', '再往前！🚀', '飛到最遠的地方！🚀'][i]); x.el.classList.add('fly'); S.ok(); await x.wait(650); x.el.classList.remove('fly'); } else await x.nextBtn('看完了 ▶');
      }
      x.win('w1');
    }, mute: 1 },
    { i: '🥁', n: '數一數', o: 'o2', run: async x => {
      for (const [s, z, k] of [['床前明月光', 'ㄔㄨㄤˊ ㄑㄧㄢˊ ㄇㄧㄥˊ ㄩㄝˋ ㄍㄨㄤ', 'c5'], ['朝辭白帝彩雲間', 'ㄓㄠ ㄘˊ ㄅㄞˊ ㄉㄧˋ ㄘㄞˇ ㄩㄣˊ ㄐㄧㄢ', 'c7']]) {
        x.el.innerHTML = `<div class="gwcnt n${s.length}">${[...s].map((c, i) => `<button data-n="${i}"><b>${gwZ1(c, z.split(' ')[i])}</b><i></i></button>`).join('')}</div><p class="gwbigno" id="gwBn">0</p>`; let n = 0;
        await new Promise(r => { x.el.onclick = e => { const b = e.target.closest('[data-n]'); if (!b || b.classList.contains('on')) return; n++; b.classList.add('on'); b.querySelector(':scope > i').textContent = n; $('gwBn').textContent = n; beep([[330 + n * 60, .14]]); if (n === s.length) r(); }; });
        x.el.onclick = null; x.ok(k); await x.nextBtn(k === 'c5' ? '再數一句 ▶' : '考考我 ▶');
      }
      x.el.innerHTML = ''; await x.ask(x.el, { q: 'q2', o: ['q2a', 'q2b', 'q2c'], y: 'y_2', n: 'n_2' }); x.win('w2');
    } },
    { i: '🎵', n: '聽尾巴', o: 'o3', run: async x => {
      const Z = { g1: 'ㄍㄨㄤ', g2: 'ㄕㄨㄤ', g3: 'ㄒㄧㄤ', g4: 'ㄩㄝˋ', g5: 'ㄉㄧˋ', g6: 'ㄊㄡˊ' }, got = [];
      x.el.innerHTML = `<div class="gwball">${gwShuf(Object.keys(Z)).map(k => `<button data-k="${k}">${gwZ1(x.T[k], Z[k])}</button>`).join('')}</div>`;
      await new Promise(r => { let last = ''; x.el.onclick = async e => { const b = e.target.closest('[data-k]'); if (!b || b.disabled) return; const k = b.dataset.k, first = last !== k; last = k; x.el.querySelectorAll('button').forEach(q => q.classList.toggle('sel', q === b)); await x.say(k, { must: 1 }); if (x.dead() || last !== k) return; if ('g1g2g3'.includes(k)) { if (!got.includes(k)) got.push(k); b.classList.add('ok'); b.disabled = true; S.ok(); if (got.length === 3) r(); } else if (first) { b.classList.add('no'); x.no('n_3'); } }; });
      x.win('w3');
    } },
    { i: '🧩', n: '猜古字', o: 'o4', run: async x => {
      const M = [['目', '👁️', 'm1', 'ㄇㄨˋ'], ['足', '🦶', 'm2', 'ㄗㄨˊ'], ['犬', '🐕', 'm3', 'ㄑㄩㄢˇ'], ['舟', '🛶', 'm4', 'ㄓㄡ'], ['日', '☀️', 'm5', 'ㄖˋ'], ['食', '🍚', 'm6', 'ㄕˊ']]; let a = null, n = 0;
      x.el.innerHTML = `<div class="gwmat"><div>${gwShuf(M.map((_, i) => i)).map(i => `<button data-a="${i}">${gwZ1(M[i][0], M[i][3])}</button>`).join('')}</div><div>${gwShuf(M.map((_, i) => i)).map(i => `<button data-b="${i}">${M[i][1]}</button>`).join('')}</div></div>`;
      await new Promise(r => { x.el.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.a != null) { S.tap(); a = b; x.el.querySelectorAll('[data-a]').forEach(q => q.classList.toggle('sel', q === b)); return; } if (b.dataset.b == null) return; if (!a) { x.el.querySelectorAll('[data-a]:not(:disabled)').forEach(q => { q.classList.add('hey'); setTimeout(() => q.classList.remove('hey'), 700); }); return; } if (a.dataset.a === b.dataset.b) { [a, b].forEach(q => { q.classList.remove('sel'); q.classList.add('ok'); q.disabled = true; }); x.ok(M[+b.dataset.b][2]); a = null; if (++n === 6) r(); } else { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); x.no('n_4'); } }; });
      await x.wait(5200); x.win('w4');
    } },
    { i: '💡', n: '字少意思多', o: 'o5', run: async x => {
      await x.wait(gvAuto() ? 5600 : 300); await gwQuiz([{ q: 'q5', o: ['q5a', 'q5b', 'q5c'], y: 'y_5', n: 'n_5', pic: gwBig('日出而作', 'ㄖˋ ㄔㄨ ㄦˊ ㄗㄨㄛˋ') }, { q: 'q6', o: ['q6a', 'q6b', 'q6c'], y: 'y_6', n: 'n_6', pic: gwBig('日入而息', 'ㄖˋ ㄖㄨˋ ㄦˊ ㄒㄧˊ') }], 'w5')(x);
    } }
  ]
};
