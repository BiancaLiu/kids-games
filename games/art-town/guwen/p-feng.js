/* 【guwen/p-feng.js】古文好好玩・古詩：楓橋夜泊（提燈籠找風景、用哪裡感覺、敲鐘） */
/* 夜晚的江邊；k(東西) 是亮度 */
const gwNt = (l = () => 1, h = '') => { const g = (n, s) => `<g opacity="${l(n)}">${s}</g>`; return `<rect width="360" height="240" fill="#22305c"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(i * 83 + 60) % 356}" cy="${(i * 37 + 10) % 70}" r="${1.4 + i % 3 * .5}" fill="#fff6d0"/>`).join('')}${g('moon', gwMoon(34, 84, 19))}<path d="M-4 118Q90 104 180 114T364 106V150H-4Z" fill="#34466b" ${gwST()}/>${g('tem', gwTemple(296, 112, .62))}<path d="M-4 134H364V244H-4Z" fill="#2f4f7a" ${gwST()}/><path d="M30 168q10-6 20 0t20 0M200 222q10-6 20 0t20 0M290 190q10-6 20 0t20 0" stroke="#7fa0c8" stroke-width="3" fill="none" stroke-linecap="round"/>${g('map', gwMaple(112, 146, .82))}${g('crow', gwBird({ x: 172, y: 58, k: .95, fly: 1, c: '#4a4a5e', t: '#2b2a3a', b: '#f2b705' }))}${g('fire', gwBoat({ x: 236, y: 166, k: .5 }) + gwFlame(236, 160, .72))}${g('boat', gwBoat({ x: 108, y: 206, k: 1.15, c: 'cab' }) + gwMan({ x: 74, y: 202, k: .56, h: 'cap', c: '#7a8fb8', b: '#3a3140', a: 'sit', f: 'sad' }))}${h}`; };
GWP.feng = {
  k: 'p', t: '楓橋夜泊', z: 'ㄈㄥ ㄑㄧㄠˊ ㄧㄝˋ ㄅㄛˊ', who: '張繼', when: '唐朝・一千兩百多年前',
  T: {
    one: '半夜睡不著，躺在船上，聽到「噹」的一聲鐘響。',
    s1: '唐朝有一位詩人，叫做張繼。那時候國家在打仗，他離開家，一個人在外面。',
    s2: '有一天，他坐的船經過蘇州，停在一座叫做楓橋的橋邊過夜。「夜泊」，就是晚上把船停在岸邊。',
    s3: '已經很晚了，天氣好冷。他心裡有煩惱，躺在船上，翻來翻去睡不著。',
    s4: '就在這個時候，遠遠的寺廟傳來鐘聲，噹，噹，噹。他就把這個晚上看到的、聽到的，寫成了一首詩。',
    qs: '張繼晚上睡在哪裡？', qsa: '停在岸邊的船上', qsb: '寺廟裡', qsc: '大樹上', ys: '對！「夜泊」就是晚上把船停在岸邊。', ns: '翻回去看看圖，他躺在什麼上面？',
    wr: '四句都聽過了！閉上眼睛，你看得到那個晚上嗎？',
    o3: '天好黑，什麼也看不清楚。拖著燈籠照一照，把詩裡的六樣東西找出來！', moon: '找到月亮了！「月落」，月亮快要掉下去了。', crow: '找到烏鴉了！「烏啼」，就是烏鴉在叫。', map: '找到江邊的楓樹了！葉子紅紅的。', fire: '找到漁火了！就是漁船上的燈火。', tem: '找到寒山寺了！它在蘇州城的外面。', boat: '找到張繼的船了！他是出門在外的客人，所以叫做客船。', w3: '六樣東西都找到了！一首詩，就是一個安靜的晚上。',
    o4: '這些東西，張繼是怎麼知道的？用眼睛看，用耳朵聽，用皮膚感覺，還是在心裡想？', k1: '月亮快要落下去了', k2: '烏鴉在叫', k3: '冷冷的霜', k4: '漁船上的燈火', k5: '心裡的煩惱', k6: '半夜的鐘聲', nk: '再想一想，這個要用哪裡，才會知道？', yk: '對了！', gb: '最後，半夜到了。你來敲寒山寺的鐘！敲三下。', bl: '噹～鐘聲從寺廟，傳過水面，傳到張繼的船上。這就是「夜半鐘聲到客船」。', w4: '好的詩，不只有看到的。聲音、冷冷的感覺、心情，都可以寫進去。',
    o5: '「愁」，就是心裡有煩惱、不開心。張繼沒有說自己多難過，只說：對著楓樹和漁火，睡不著。',
    q1: '晚上睡不著，你可以怎麼辦？', q1a: '跟家人說說心裡的事', q1b: '一直玩手機', q1c: '大聲叫醒所有的人', q1y: '對！說出來，心裡就會輕鬆一點。張繼是把它寫成詩。', q1n: '心裡有煩惱的時候，誰可以幫你？',
    q2: '想把晚上寫得很安靜，哪一句比較好？', q2a: '遠遠的，傳來一聲狗叫', q2b: '大家都在大聲唱歌', q2c: '車子叭叭叭的叫', q2y: '對！因為很安靜，才聽得到遠遠的聲音。鐘聲也是這樣。', q2n: '哪一句讀起來，感覺四周都沒有別的聲音？',
    w5: '今天晚上，聽聽看你的房間有什麼聲音？你也可以寫下來。'
  },
  L: [
    { o: '月落烏啼霜滿天，', z: 'ㄩㄝˋ ㄌㄨㄛˋ ㄨ ㄊㄧˊ ㄕㄨㄤ ㄇㄢˇ ㄊㄧㄢ', m: '月亮快落下去了，烏鴉在叫，天氣冷得好像滿天都是霜。', w: [['月落', '月亮快要落下去'], ['烏啼', '烏鴉在叫'], ['霜', '很冷的時候，結成的白白的冰'], ['滿天', '整個天空']] },
    { o: '江楓漁火對愁眠。', z: 'ㄐㄧㄤ ㄈㄥ ㄩˊ ㄏㄨㄛˇ ㄉㄨㄟˋ ㄔㄡˊ ㄇㄧㄢˊ', m: '我對著江邊的楓樹和漁船的燈火，心裡有煩惱，睡不著。', w: [['江楓', '江邊的楓樹'], ['漁火', '漁船上的燈火'], ['對', '對著'], ['愁', '心裡有煩惱'], ['眠', '睡覺']] },
    { o: '姑蘇城外寒山寺，', z: 'ㄍㄨ ㄙㄨ ㄔㄥˊ ㄨㄞˋ ㄏㄢˊ ㄕㄢ ㄙˋ', m: '蘇州城外面，有一座寒山寺，', w: [['姑蘇', '蘇州這個地方的另一個名字'], ['城外', '城的外面'], ['寒山寺', '一座寺廟的名字']] },
    { o: '夜半鐘聲到客船。', z: 'ㄧㄝˋ ㄅㄢˋ ㄓㄨㄥ ㄕㄥ ㄉㄠˋ ㄎㄜˋ ㄔㄨㄢˊ', m: '半夜裡，寺廟的鐘聲，傳到了我的船上。', w: [['夜半', '半夜'], ['鐘聲', '敲鐘的聲音'], ['到', '傳到'], ['客船', '載著出門在外的人的船']] }
  ],
  art: () => gwPic(gwNt(), 360, 230, '晚上停在江邊的船').replace('0 0 360 230', '0 14 360 210'),
  st: [
    { i: '📖', n: '聽故事', o: '', run: gwStory([
      [() => gwPic(`${gwBg.day('#d3dce4')}${gwBg.land(140, '#b9c49a')}<path d="M30 214Q130 190 200 170T350 140" fill="none" stroke="#efe2c0" stroke-width="22" stroke-linecap="round"/>${gwMan({ x: 120, y: 200, k: 1.2, h: 'cap', c: '#7a8fb8', b: '#3a3140', f: 'sad' })}${gwHouse(320, 146, .6)}${gwLab(120, 50, '張繼')}`), 's1'],
      [() => gwPic(`${gwBg.night(12)}<path d="M-4 120Q90 108 180 118T364 112V150H-4Z" fill="#4f6a5a" ${gwST()}/>${gwBg.water(140, '#3f6a96')}<g ${gwST()}><path d="M200 152Q270 70 344 152H314Q270 112 230 152Z" fill="#b9a48a"/></g>${gwMaple(180, 144, .6)}${gwBoat({ x: 96, y: 190, k: 1.2, c: 'cab' })}${gwLab(272, 74, '楓橋', 24)}`), 's2'],
      [() => gwPic(`<rect width="360" height="240" fill="#22305c"/>${gwMoon(300, 52, 22)}<path d="M-4 150H364V244H-4Z" fill="#2f4f7a" ${gwST()}/>${gwBoat({ x: 180, y: 196, k: 2.4 })}${gwMan({ x: 180, y: 178, k: 1.15, h: 'cap', c: '#7a8fb8', b: '#3a3140', a: 'sit', f: 'sad' })}<circle cx="226" cy="74" r="6" fill="#fff" ${gwST(2)}/><text x="238" y="64" font-size="34">💭</text>`, 360, 210, '睡不著的張繼'), 's3'],
      [() => gwPic(gwNt(() => 1, `${[24, 48, 74].map(r => `<circle cx="296" cy="84" r="${r}" fill="none" stroke="#ffe27a" stroke-width="4" opacity="${1 - r / 100}"/>`).join('')}${gwLab(286, 36, '噹～', 26, '#c8402f')}`), 360, 230, '鐘聲'), 's4']
    ], { q: 'qs', o: ['qsa', 'qsb', 'qsc'], y: 'ys', n: 'ns', back: 1 }) },
    { i: '🏮', n: '點燈籠', o: 'rd', run: gwRead('wr') },
    { i: '🔦', n: '提燈籠找', o: 'o3', run: async x => {
      const T = [['moon', 36, 84], ['crow', 176, 52], ['map', 112, 92], ['fire', 236, 150], ['tem', 296, 84], ['boat', 108, 196]], NM = { moon: '月', crow: '烏', map: '江楓', fire: '漁火', tem: '寒山寺', boat: '客船' }, got = {};
      x.el.innerHTML = `<svg viewBox="0 0 360 230" class="gwpic drag" id="gwC" aria-label="黑漆漆的江邊"></svg><div class="gwgot" id="gwCn"></div>${gwArr}`; const D = p => { $('gwC').innerHTML = `<defs><radialGradient id="gwRg"><stop offset="0" stop-color="#000"/><stop offset=".62" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient><mask id="gwMk"><rect width="360" height="240" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="62" fill="url(#gwRg)"/>${T.filter(t => got[t[0]]).map(t => `<circle cx="${t[1]}" cy="${t[2]}" r="46" fill="url(#gwRg)"/>`).join('')}</mask></defs>${gwNt()}<rect width="360" height="240" fill="#0b1026" opacity=".95" mask="url(#gwMk)"/><g transform="translate(${p[0]} ${p[1] - 14}) scale(.62)" ${gwST()}><path d="M0-34V-20"/><path d="M-12-20H12V-14H-12Z" fill="#f2b705"/><path d="M0-14C20-14 24 0 24 8S16 30 0 30S-24 16-24 8S-20-14 0-14Z" fill="#ff6b4a"/><path d="M-12 30H12V36H-12Z" fill="#f2b705"/></g>`; $('gwCn').innerHTML = T.map(t => `<span class="${got[t[0]] ? 'ok' : ''}">${got[t[0]] ? NM[t[0]] : '？'}</span>`).join(''); };
      await gwSeek(x, $('gwC'), T, { p: [180, 130], r: 30, btn: $('gwAr'), draw: D, got: k => { got[k] = 1; x.mo(k, 'good'); S.ok(); if (k === 'crow') gwSfx('crow'); } }); await x.wait(gvAuto() ? 2600 : 300); x.win('w3');
    } },
    { i: '🔔', n: '看聽感覺', o: 'o4', run: async x => {
      const I = [['k1', 'e', '🌙'], ['k2', 'r', '🐦‍⬛'], ['k3', 's', '❄️'], ['k4', 'e', '🔥'], ['k5', 'h', '💭'], ['k6', 'r', '🔔']]; let n = 0; const B = [['e', '👀', '眼睛看'], ['r', '👂', '耳朵聽'], ['s', '🖐️', '皮膚感覺'], ['h', '❤️', '心裡想']];
      x.el.innerHTML = `<div id="gwIt"></div><div class="gwact" style="--n:2" id="gwQ">${B.map(b => `<button data-f="${b[0]}"><i>${b[1]}</i>${b[2]}</button>`).join('')}</div><div class="gwgot" id="gwCn"></div>`; const D = () => { $('gwIt').innerHTML = `<div class="gwclue"><span>${I[n][2]}</span></div><div class="gwcap">${x.p(I[n][0])}</div>`; }; D(); await x.wait(gvAuto() ? 6400 : 200);
      x.say(I[0][0]); await gwOn(x, $('gwQ'), f => { if (f !== I[n][1]) return void x.no('nk'); S.ok(); $('gwCn').insertAdjacentHTML('beforeend', `<span class="ok">${I[n][2]} ${B.find(b => b[0] === f)[1]}</span>`); n++; if (n === 1) x.mo('yk', 'good'); if (n < I.length) { D(); setTimeout(() => x.dead() || x.say(I[n] ? I[n][0] : 'yk'), 700); } return n >= I.length; }, w => $('gwQ').querySelector(`[data-f="${w ? (I[n][1] === 'e' ? 's' : 'e') : I[n][1]}"]`));
      x.mo('gb'); let c = 0; const P = () => gwPic(gwNt(() => 1, `${c ? [0, 1, 2, 3].map(i => `<circle cx="296" cy="84" r="${40 + i * 52}" fill="none" stroke="#ffe27a" stroke-width="5" opacity="${.8 - i * .17}" class="gwfade"/>`).join('') : ''}`), 360, 230, '寒山寺和船'); x.el.innerHTML = `<div id="gwPc">${P()}</div><div class="gwact" style="--n:1"><button data-f="b"><svg viewBox="-60 -104 120 112" width="96" height="88" style="margin:0 auto">${gwBell(0, 0, 1)}</svg>敲一下</button></div>`;
      await gwOn(x, x.el, () => { c++; gwSfx('bell'); $('gwPc').innerHTML = P(); return c >= 3; }, () => x.el.querySelector('[data-f]')); x.mo('bl', 'good'); await x.wait(gvAuto() ? 5200 : 300); x.win('w4');
    } },
    { i: '💡', n: '用用看', o: 'o5', mute: 1, run: gwUse('愁', 'ㄔㄡˊ', 'o5', ['q1', 'q2'], 'w5') }
  ],
  more: [
    ['張繼是誰？', '<p>張繼是唐朝詩人，留下來的詩不多，生平也不太清楚。可是因為這一首詩，一千多年來大家都記得他，也記得寒山寺。</p>'],
    ['寒山寺現在還在嗎？', '<p>還在，在中國江蘇省的蘇州。寺廟重修過好幾次。每年除夕，很多人會去聽鐘聲。</p>'],
    ['半夜真的會敲鐘嗎？', '<p>宋朝的歐陽修懷疑過，說半夜不是敲鐘的時候。後來有人查了，唐朝蘇州那一帶的寺廟，真的有半夜敲鐘的習慣。</p>'],
    ['為什麼我看過「漁父」？', '<p>《全唐詩》寫「江楓漁父對愁眠」，漁父是捕魚的老人。課本和大部分選集寫「漁火」。</p>'],
    ['霜怎麼會滿天？', '<p>霜其實是結在地上的，不會在天空飛。詩人是說，冷冷的空氣包圍著他，好像滿天都是霜。</p>']
  ]
};
