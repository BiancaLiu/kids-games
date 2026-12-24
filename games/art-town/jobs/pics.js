/* 【jobs/pics.js】工作好好玩：手畫圖（SVG）：人物和制服、上班的地方、麵包 */
/* 後來加的職業，制服和地方寫在這兩個表（jobs/data-b.js 起）：JB_FIT.代號 = { top 上衣, leg 褲子, arm 袖子, hair 要不要藏長髮, extra 身上的東西, hat 帽子 }；JB_SCENE.代號 = o => 360×240 的背景 */
const JB_FIT = {}, JB_SCENE = {};
/* 人物：100×130。o = { fit: 制服, face: smile happy tired sad angry sleepy, skin, hair, hs: 髮型 0 短 1 長 2 丸子 3 白髮, shirt } */
function jbMan(o = {}) {
  const sk = o.skin || '#ffd9b8', hr = o.hair || '#4a3426', f = o.fit, face = o.face || 'smile', L = '#4a3a55', X = JB_FIT[f] || {};
  let s = '';
  // 腳
  const leg = { baker: '#90a4ae', clean: '#37474f', nurse: '#26a69a', game: '#455a8a', fire: '#3b3f46', teacher: '#5d6b8a', guide: '#8d7b5c' }[f] || X.leg || o.pants || '#5c7cba';
  s += `<ellipse cx="50" cy="126" rx="25" ry="4" fill="#000" opacity=".12"/><rect x="38" y="102" width="10" height="20" rx="4" fill="${leg}"/><rect x="52" y="102" width="10" height="20" rx="4" fill="${leg}"/><rect x="34" y="118" width="15" height="7" rx="3.5" fill="${L}"/><rect x="51" y="118" width="15" height="7" rx="3.5" fill="${L}"/>`;
  // 長髮在後面
  if (o.hs === 1 && !(f === 'baker' || f === 'clean' || f === 'fire' || X.hair)) s += `<path d="M22 38 Q20 74 32 76 H68 Q80 74 78 38Z" fill="${hr}"/>`;
  // 手和身體
  const top = { baker: '#ffffff', clean: '#ff8f3a', nurse: '#4db6ac', game: '#9575cd', fire: '#c98a3a', teacher: '#5c9ded', guide: '#ff8a65' }[f] || X.top || o.shirt || '#ffd23f', arm = f === 'clean' ? '#3f51b5' : X.arm || top, hand = f === 'clean' ? '#fdd835' : f === 'fire' ? '#37474f' : sk;
  s += `<path d="M33 76 Q20 84 22 98" stroke="${arm}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M67 76 Q80 84 78 98" stroke="${arm}" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="22" cy="101" r="5.5" fill="${hand}"/><circle cx="78" cy="101" r="5.5" fill="${hand}"/>`;
  s += `<path d="M32 76 Q32 68 42 68 H58 Q68 68 68 76 L70 106 Q50 112 30 106Z" fill="${top}"${f === 'baker' ? ' stroke="#d7ccc8" stroke-width="1"' : ''}/>`;
  if (f === 'baker') s += `<path d="M41 68 Q50 78 59 68 L55 74 L50 71 L45 74Z" fill="#e53935"/>${[82, 90, 98].map(y => `<circle cx="45" cy="${y}" r="1.7" fill="#90a4ae"/><circle cx="55" cy="${y}" r="1.7" fill="#90a4ae"/>`).join('')}`;
  if (f === 'clean') s += `<path d="M31 86 H69 L69.6 92 H30.6Z M30.2 98 H69.8 L70 103 H30Z" fill="#fff59d"/><path d="M40 68 V86 M60 68 V86" stroke="#fff59d" stroke-width="4"/>`;
  if (f === 'fire') s += `<path d="M31 88 H69 L69.6 94 H30.6Z" fill="#fff176"/><path d="M31 90 H69 V92 H31Z" fill="#cfd8dc"/><path d="M50 69 V108" stroke="#8d5d1f" stroke-width="2"/><path d="M38 69 L36 106 M62 69 L64 106" stroke="#37474f" stroke-width="3.4"/><rect x="38" y="96" width="8" height="7" rx="1.5" fill="#b0762c"/><path d="M18 93 l9 2 M82 93 l-9 2" stroke="#fff176" stroke-width="4"/>`;
  if (f === 'nurse') s += `<path d="M43 68 L50 78 L57 68" fill="${sk}"/><path d="M41 69 Q40 88 50 88 Q60 88 59 69" fill="none" stroke="#37474f" stroke-width="2.2"/><circle cx="50" cy="90" r="3.4" fill="#cfd8dc" stroke="#37474f" stroke-width="1.4"/><rect x="57" y="82" width="9" height="6" rx="1" fill="#fff"/><path d="M35 97 h11 v6 h-11z" fill="#37998f"/>`;
  if (f === 'game') s += `<path d="M42 68 Q50 78 58 68" fill="none" stroke="#7e57c2" stroke-width="3"/><path d="M46 74 v8 M54 74 v8" stroke="#ede7f6" stroke-width="1.6"/><path d="M39 94 H61 L63 104 H37Z" fill="#7e57c2"/>`;
  if (X.extra) s += X.extra;
  if (f === 'teacher') s += `<path d="M42 68 L50 80 L58 68Z" fill="#fff"/><path d="M50 78 V108" stroke="#3f7fd0" stroke-width="2"/><circle cx="54" cy="88" r="1.6" fill="#fff"/><circle cx="54" cy="97" r="1.6" fill="#fff"/><g transform="rotate(-8 78 92)"><rect x="68" y="84" width="21" height="26" rx="2" fill="#ef5350"/><rect x="71" y="88" width="15" height="6" rx="1" fill="#fff"/><path d="M69 84 V110" stroke="#c62828" stroke-width="2"/></g><circle cx="76" cy="103" r="5" fill="${sk}"/>`;
  if (f === 'guide') s += `<path d="M31 76 Q32 68 42 68 L46 107 Q36 109 30 106Z M69 76 Q68 68 58 68 L54 107 Q64 109 70 106Z" fill="#00897b"/><rect x="34" y="92" width="9" height="8" rx="1.5" fill="#00695c"/><rect x="57" y="92" width="9" height="8" rx="1.5" fill="#00695c"/><path d="M43 69 L50 86 L57 69" fill="none" stroke="#fdd835" stroke-width="2"/><rect x="45" y="85" width="10" height="12" rx="1.5" fill="#fff" stroke="#b0bec5"/><circle cx="50" cy="89.5" r="2" fill="#90a4ae"/><path d="M47 94 h6" stroke="#90a4ae" stroke-width="1.4"/><path d="M79 101 V52" stroke="#8d6e63" stroke-width="2.6" stroke-linecap="round"/><path d="M80 52 L99 58 L80 66Z" fill="#e53935"/>`;
  // 頭
  s += `<circle cx="24.5" cy="44" r="5" fill="${sk}"/><circle cx="75.5" cy="44" r="5" fill="${sk}"/><circle cx="50" cy="42" r="26" fill="${sk}"/>`;
  s += o.hs === 1 ? `<path d="M24 44 Q22 14 50 14 Q78 14 76 44 Q70 28 56 27 Q40 38 24 44Z" fill="${hr}"/>` : o.hs === 2 ? `<circle cx="50" cy="11" r="9" fill="${hr}"/><path d="M24 40 Q24 14 50 14 Q76 14 76 40 Q64 26 50 26 Q36 26 24 40Z" fill="${hr}"/>` : `<path d="M24 42 Q20 13 50 14 Q80 13 76 42 Q74 30 66 27 Q60 33 48 27 Q36 34 30 28 Q25 33 24 42Z" fill="${o.hs === 3 ? '#cfd8dc' : hr}"/>`;
  // 臉
  const eye = { sleepy: `<path d="M36 45 Q40 48 44 45 M56 45 Q60 48 64 45" stroke="${L}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, tired: `<path d="M36 43 H44 M56 43 H64" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="45.5" r="2.4" fill="${L}"/><circle cx="60" cy="45.5" r="2.4" fill="${L}"/>`, happy: `<path d="M35.5 46 Q40 40 44.5 46 M55.5 46 Q60 40 64.5 46" stroke="${L}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, angry: `<path d="M34 38 L44 41 M66 38 L56 41" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="45.5" r="3" fill="${L}"/><circle cx="60" cy="45.5" r="3" fill="${L}"/>` }[face] || `<circle cx="40" cy="44.5" r="3.3" fill="${L}"/><circle cx="60" cy="44.5" r="3.3" fill="${L}"/><circle cx="41.2" cy="43.3" r="1" fill="#fff"/><circle cx="61.2" cy="43.3" r="1" fill="#fff"/>`;
  const mouth = { sad: 'M43 58 Q50 52 57 58', angry: 'M43 58 Q50 53 57 58', tired: 'M44 57 Q47 55 50 57 Q53 59 56 57', sleepy: 'M47 57 Q50 60 53 57', happy: 'M41 53 Q50 65 59 53Z' }[face] || 'M42 54 Q50 61 58 54';
  s += eye + `<path d="${mouth}" stroke="${L}" stroke-width="2.4" fill="${face === 'happy' ? '#e57373' : 'none'}" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="33" cy="53" rx="4.5" ry="3" fill="#ff8a80" opacity=".5"/><ellipse cx="67" cy="53" rx="4.5" ry="3" fill="#ff8a80" opacity=".5"/>`;
  if (face === 'tired') s += '<path d="M77 26 Q72 34 77 36 Q82 34 77 26Z" fill="#64b5f6"/>';
  if (o.specs) s += `<circle cx="40" cy="45" r="7.5" fill="#fff" fill-opacity=".25" stroke="#37474f" stroke-width="1.8"/><circle cx="60" cy="45" r="7.5" fill="#fff" fill-opacity=".25" stroke="#37474f" stroke-width="1.8"/><path d="M47.5 45 H52.5" stroke="#37474f" stroke-width="1.8"/>`;
  // 帽子
  if (f === 'baker') s += `<path d="M29 24 Q18 20 22 10 Q27 0 38 4 Q50 -6 62 4 Q73 0 78 10 Q82 20 71 24Z" fill="#fff" stroke="#d7ccc8" stroke-width="1.2"/><path d="M29 22 H71 V31 Q50 26 29 31Z" fill="#fafafa" stroke="#d7ccc8" stroke-width="1.2"/>`;
  if (f === 'clean') s += `<path d="M25 30 Q26 7 50 7 Q74 7 75 30 Q50 22 25 30Z" fill="#fdd835" stroke="#f9a825" stroke-width="1.2"/><path d="M22 32 Q50 20 78 32 Q82 36 76 36 Q50 26 24 36 Q18 36 22 32Z" fill="#fbc02d"/><path d="M47 8 h6 v14 h-6z" fill="#fff59d"/>`;
  if (f === 'fire' && !o.nohat) s += `<path d="M24 31 Q24 5 50 5 Q76 5 76 31Z" fill="#fbc02d" stroke="#c49000" stroke-width="1.4"/><path d="M17 33 Q50 19 83 33 Q84 38 76 37 Q50 27 24 37 Q16 38 17 33Z" fill="#f9a825"/><path d="M43 12 Q50 9 57 12 V22 Q50 27 43 22Z" fill="#e53935"/>`;
  if (f === 'game') s += `<path d="M24 42 Q22 9 50 9 Q78 9 76 42" fill="none" stroke="#37474f" stroke-width="4"/><rect x="18" y="37" width="10" height="16" rx="5" fill="#26c6da"/><rect x="72" y="37" width="10" height="16" rx="5" fill="#26c6da"/>`;
  if (X.hat && !o.nohat) s += X.hat;
  if (f === 'guide') s += `<path d="M25 44 Q22 60 40 62" fill="none" stroke="#37474f" stroke-width="2.4"/><circle cx="41" cy="62" r="3" fill="#37474f"/><rect x="20" y="38" width="8" height="12" rx="4" fill="#37474f"/>`;
  return s;
}
const jbManSvg = (o, cls = '') => `<svg class="jbman ${cls}" viewBox="0 -8 100 140" aria-hidden="true">${jbMan(o)}</svg>`;
const JB_WHO = { // 每種職業的主角（男生女生、老少都有，不讓孩子覺得哪種工作只有誰能做）
  baker: { fit: 'baker', hs: 1, hair: '#5d4037' }, clean: { fit: 'clean', hs: 2, hair: '#3e2723', skin: '#f2c49b' }, nurse: { fit: 'nurse', hs: 0, hair: '#37342f' }, game: { fit: 'game', hs: 1, hair: '#6d3b2a', specs: 1 },
  fire: { fit: 'fire', hs: 0, hair: '#212121', skin: '#f6cda6' },
  teacher: { fit: 'teacher', hs: 0, hair: '#3e2723', specs: 1 }, guide: { fit: 'guide', hs: 2, hair: '#4e342e', skin: '#f2c49b' },
  angry: { hs: 0, hair: '#5d4037', shirt: '#ef5350', face: 'angry' }
};
const JB_CUST = [{ hs: 1, shirt: '#f48fb1', hair: '#6d4c41' }, { hs: 3, shirt: '#a1887f', skin: '#f6cda6' }, { hs: 0, shirt: '#64b5f6' }, { hs: 2, shirt: '#aed581', hair: '#212121', skin: '#e0ac7e' }];
/* 地方的背景：360×240 */
function jbScene(k, o = {}) {
  let s = ''; if (JB_SCENE[k]) return JB_SCENE[k](o);
  if (k === 'bakery') {
    s += `<rect width="360" height="240" fill="#ffe9cc"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 30} 0 V150" stroke="#ffdcb0" stroke-width="2"/>`).join('')}<rect y="150" width="360" height="90" fill="#c98f5a"/><rect y="150" width="360" height="8" fill="#b0713f"/>`;
    s += `<rect x="16" y="22" width="92" height="66" rx="6" fill="${o.night ? '#1a2a52' : '#bfe6ff'}" stroke="#8d5a34" stroke-width="5"/><path d="M62 22 V88 M16 55 H108" stroke="#8d5a34" stroke-width="3"/>${o.night ? '<circle cx="86" cy="40" r="8" fill="#fff3b0"/><circle cx="34" cy="38" r="1.6" fill="#fff"/><circle cx="46" cy="70" r="1.4" fill="#fff"/>' : '<circle cx="86" cy="40" r="9" fill="#ffd23f"/>'}`;
    s += `<rect x="236" y="26" width="108" height="8" rx="3" fill="#a0622f"/><rect x="236" y="68" width="108" height="8" rx="3" fill="#a0622f"/>${[248, 280, 312].map((x, i) => `<g transform="translate(${x},${4 + 2}) scale(.52)">${jbBreadG(['toast', 'bolo', 'croi'][i])}</g><g transform="translate(${x},${46}) scale(.52)">${jbBreadG(['bean', 'bag', 'bolo'][i])}</g>`).join('')}`;
  }
  if (k === 'street' || k === 'rain') {
    const r = k === 'rain', dawn = o.dawn;
    s += `<defs><linearGradient id="jbsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r ? '#5b6b83' : dawn ? '#3b4a86' : '#7cc8ff'}"/><stop offset="1" stop-color="${r ? '#8fa0b5' : dawn ? '#ffb38a' : '#e3f5ff'}"/></linearGradient></defs><rect width="360" height="130" fill="url(#jbsk)"/>`;
    if (!r) s += `<circle cx="306" cy="${dawn ? 92 : 34}" r="18" fill="#ffd23f"/>`;
    [[0, 44, '#ffab91'], [62, 66, '#fff59d'], [126, 38, '#a5d6a7'], [196, 58, '#90caf9'], [262, 46, '#ce93d8']].forEach(([x, y, c], i) => { s += `<rect x="${x}" y="${y}" width="${[58, 60, 66, 62, 60][i]}" height="${130 - y}" fill="${c}"${r ? ' opacity=".75"' : ''}/>`; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) s += `<rect x="${x + 10 + a * 24}" y="${y + 10 + b * 22}" width="14" height="13" rx="2" fill="${dawn || r ? '#ffe082' : '#e1f5fe'}"/>`; });
    s += `<rect y="126" width="360" height="22" fill="#cfd8dc"/><rect y="146" width="360" height="94" fill="${r ? '#4a545c' : '#78848c'}"/>${[10, 100, 190, 280].map(x => `<rect x="${x}" y="190" width="50" height="6" rx="2" fill="#fff" opacity=".7"/>`).join('')}`;
    s += `<rect x="334" y="60" width="8" height="70" fill="#8d6e63"/><circle cx="338" cy="50" r="24" fill="#66bb6a"/><circle cx="322" cy="62" r="14" fill="#5cb260"/>`;
  }
  if (k === 'ward') {
    s += `<rect width="360" height="240" fill="${o.day ? '#e8f6f5' : '#c5d6e6'}"/><rect y="150" width="360" height="90" fill="${o.day ? '#cfe8e4' : '#a9bccd'}"/><rect y="146" width="360" height="6" fill="#80a9b3"/><rect x="134" y="20" width="92" height="62" rx="6" fill="${o.day ? '#ffe0b2' : '#14224a'}" stroke="#fff" stroke-width="5"/><path d="M180 20 V82" stroke="#fff" stroke-width="3"/>${o.day ? '<circle cx="180" cy="72" r="14" fill="#ffb74d"/>' : '<path d="M206 34 a11 11 0 1 0 8 18 a9 9 0 0 1 -8 -18" fill="#fff3b0"/><circle cx="152" cy="40" r="1.6" fill="#fff"/><circle cx="164" cy="62" r="1.4" fill="#fff"/>'}`;
    s += `<rect x="20" y="30" width="60" height="44" rx="5" fill="#fff"/><path d="M44 42 h12 v-8 h-12z M50 28" fill="none"/><path d="M50 38 v24 M38 50 h24" stroke="#4db6ac" stroke-width="7" stroke-linecap="round"/><circle cx="310" cy="48" r="20" fill="#fff" stroke="#78909c" stroke-width="3"/><path d="M310 48 V34 M310 48 L${o.day ? '310 60' : '318 54'}" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (k === 'station') {
    s += `<rect width="360" height="240" fill="${o.night ? '#7f8bb5' : '#e6eef5'}"/><rect y="170" width="360" height="70" fill="#9aa5ad"/><rect x="118" y="20" width="230" height="152" fill="#cfd8dc" stroke="#90a4ae" stroke-width="4"/>${[44, 68, 92].map(y => `<path d="M118 ${y} H348" stroke="#b0bec5" stroke-width="2"/>`).join('')}`;
    s += `<g><rect x="134" y="84" width="150" height="78" rx="8" fill="#e53935"/><path d="M284 102 H322 L338 128 V162 H284Z" fill="#ef5350"/><path d="M290 108 H318 L329 126 H290Z" fill="#b3e5fc"/><rect x="134" y="124" width="204" height="8" fill="#fff"/><rect x="144" y="66" width="140" height="12" rx="2" fill="#eceff1"/><path d="M156 66 v12 M176 66 v12 M196 66 v12 M216 66 v12 M236 66 v12 M256 66 v12" stroke="#90a4ae" stroke-width="3"/><rect x="292" y="92" width="18" height="10" rx="4" fill="#42a5f5"/><circle cx="172" cy="164" r="15" fill="#263238"/><circle cx="172" cy="164" r="6" fill="#cfd8dc"/><circle cx="300" cy="164" r="15" fill="#263238"/><circle cx="300" cy="164" r="6" fill="#cfd8dc"/><text x="208" y="114" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">119</text></g>`;
    s += `<rect x="18" y="34" width="76" height="110" rx="6" fill="#fff3e0" stroke="#bcaaa4" stroke-width="3"/><path d="M56 34 V144" stroke="#bcaaa4" stroke-width="2"/><circle cx="50" cy="90" r="3" fill="#8d6e63"/><circle cx="62" cy="90" r="3" fill="#8d6e63"/>`;
  }
  if (k === 'class') { // 教室
    s += `<rect width="360" height="240" fill="${o.late ? '#ffe3c2' : '#fff6dd'}"/><rect y="176" width="360" height="64" fill="#d9a066"/><path d="M0 200 H360 M0 222 H360" stroke="#c98d52" stroke-width="2"/><rect x="60" y="16" width="240" height="104" rx="5" fill="#2e7d5b" stroke="#a9794a" stroke-width="7"/><rect x="150" y="121" width="60" height="6" rx="2" fill="#8d5a34"/><path d="M78 100 q8 -8 16 0 M270 34 l10 10 M280 34 l-10 10" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none"/><rect x="8" y="28" width="38" height="60" rx="4" fill="${o.late ? '#ff9e6b' : '#bfe6ff'}" stroke="#fff" stroke-width="4"/><path d="M27 28 V88 M8 58 H46" stroke="#fff" stroke-width="2.5"/><circle cx="332" cy="44" r="16" fill="#fff" stroke="#8d6e63" stroke-width="3"/><path d="M332 44 V34 M332 44 L${o.late ? '334 54' : '340 47'}" stroke="#37474f" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  if (k === 'trip') { // 帶團的路上
    s += `<rect width="360" height="240" fill="#a9e1ff"/><circle cx="318" cy="36" r="18" fill="#ffd54f"/><path d="M30 40 q14 -20 32 0 q16 -12 28 0z M190 28 q12 -16 26 0 q12 -10 22 0z" fill="#fff"/><path d="M0 150 L60 70 L104 128 L150 58 L214 140 L262 92 L330 150Z" fill="#7fc08a"/><path d="M0 160 L90 112 L170 160 L250 118 L360 166 V180 H0Z" fill="#5fae72"/><g transform="translate(272,72)"><rect x="8" y="24" width="32" height="70" fill="#80cbc4"/>${[24, 38, 52, 66].map(y => `<path d="M4 ${y} H44 L40 ${y + 12} H8Z" fill="#4db6ac"/>`).join('')}<rect x="16" y="10" width="16" height="14" fill="#4db6ac"/><path d="M24 -8 V10" stroke="#4db6ac" stroke-width="3"/></g><rect y="164" width="360" height="76" fill="#8b979e"/><rect y="164" width="360" height="8" fill="#e0e6e8"/>${[14, 104, 194, 284].map(x => `<rect x="${x}" y="206" width="52" height="6" rx="2" fill="#fff" opacity=".8"/>`).join('')}`;
  }
  if (k === 'inn') s += '<rect width="360" height="240" fill="#ffe8c9"/><rect y="150" width="360" height="90" fill="#c98f5a"/><circle cx="60" cy="34" r="18" fill="#ef5350"/><circle cx="180" cy="34" r="18" fill="#ef5350"/><circle cx="300" cy="34" r="18" fill="#ef5350"/>';
  if (k === 'stairs') {
    s += `<rect width="360" height="240" fill="#4b5674"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 32}" y="${214 - i * 16}" width="${340 - i * 32}" height="${26 + i * 16}" fill="${i % 2 ? '#a9b4c8' : '#bcc6d8'}"/><text x="${30 + i * 32}" y="${227 - i * 16}" font-size="9" font-weight="800" fill="#4b5674">${i + 1}F</text>`).join('')}<path d="M20 170 L340 10" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/><rect x="292" y="12" width="52" height="24" rx="4" fill="#43a047"/><text x="318" y="29" text-anchor="middle" font-size="14" fill="#fff" font-weight="900">EXIT</text>`;
  }
  if (k === 'office') {
    s += `<rect width="360" height="240" fill="#ece6fa"/><rect y="156" width="360" height="84" fill="#c9bbe8"/><rect x="22" y="20" width="96" height="70" rx="6" fill="${o.night ? '#1a2a52' : '#bfe6ff'}" stroke="#fff" stroke-width="5"/>${o.night ? '<circle cx="96" cy="38" r="7" fill="#fff3b0"/>' : '<path d="M30 78 q16 -20 32 0 q16 -26 48 0z" fill="#a5d6a7"/>'}<rect x="250" y="24" width="24" height="32" fill="#fff59d" transform="rotate(-4 262 40)"/><rect x="284" y="26" width="24" height="32" fill="#f8bbd0" transform="rotate(5 296 42)"/><rect x="316" y="24" width="24" height="32" fill="#b3e5fc"/><path d="M255 36 h13 M255 43 h10 M290 38 h13 M321 36 h13 M321 43 h9" stroke="#7e6aa8" stroke-width="2"/>`;
    s += `<rect x="60" y="150" width="240" height="12" rx="4" fill="#8d6e63"/><rect x="74" y="162" width="10" height="66" fill="#795548"/><rect x="276" y="162" width="10" height="66" fill="#795548"/><rect x="146" y="78" width="92" height="60" rx="6" fill="#37474f"/><rect x="152" y="84" width="80" height="48" rx="3" fill="#102a43"/><path d="M160 94 h30 M160 102 h44 M168 110 h30 M168 118 h20" stroke="#69f0ae" stroke-width="3" stroke-linecap="round"/><rect x="186" y="138" width="12" height="12" fill="#546e7a"/>`;
  }
  return s;
}
/* 麵包：64×64。b = 烤的顏色 */
const JB_BAKE = [[255, 243, 214], [250, 214, 150], [231, 165, 78], [168, 98, 38], [62, 40, 30]];
function jbBakeCol(t) { // t：0 生、1 剛好、1.6 焦
  const p = Math.max(0, Math.min(3.999, t < 1 ? t * 2 : 2 + (t - 1) * 3.4)), i = Math.floor(p), f = p - i; return 'rgb(' + JB_BAKE[i].map((c, j) => Math.round(c + (JB_BAKE[i + 1][j] - c) * f)).join(',') + ')';
}
function jbBreadG(k, c = '#e7a54e', d = '#b56f28') {
  if (k === 'toast') return `<path d="M10 28 Q6 12 20 12 H44 Q58 12 54 28 V50 Q54 54 50 54 H14 Q10 54 10 50Z" fill="${d}"/><path d="M14 28 Q12 16 22 16 H42 Q52 16 50 28 V49 H14Z" fill="#fff0cf"/>`;
  if (k === 'croi') return `<path d="M6 42 Q8 18 32 16 Q56 18 58 42 Q52 46 46 36 Q32 26 18 36 Q12 46 6 42Z" fill="${c}" stroke="${d}" stroke-width="2.5"/><path d="M20 21 L24 32 M32 17 V29 M44 21 L40 32" stroke="${d}" stroke-width="2.5"/>`;
  if (k === 'bag') return `<g transform="rotate(-32 32 32)"><rect x="2" y="22" width="60" height="20" rx="10" fill="${c}" stroke="${d}" stroke-width="2.5"/><path d="M14 26 l6 11 M26 26 l6 11 M38 26 l6 11" stroke="#fff0cf" stroke-width="4" stroke-linecap="round"/></g>`;
  if (k === 'bean') return `<ellipse cx="32" cy="36" rx="26" ry="19" fill="${c}" stroke="${d}" stroke-width="2.5"/><circle cx="32" cy="29" r="5" fill="#4e342e"/><ellipse cx="22" cy="28" rx="6" ry="3" fill="#fff" opacity=".4"/>`;
  return `<path d="M6 42 Q6 14 32 14 Q58 14 58 42 Q58 52 32 52 Q6 52 6 42Z" fill="${c}" stroke="${d}" stroke-width="2.5"/><path d="M16 22 L46 48 M28 16 L56 40 M48 20 L18 48 M36 15 L8 38" stroke="${d}" stroke-width="2" opacity=".75"/>`;
}
const jbBreadSvg = (k, c, d) => `<svg viewBox="0 0 64 64" aria-hidden="true">${jbBreadG(k, c, d)}</svg>`;
const jbBg = (k, o) => `<svg class="jbbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${jbScene(k, o)}</svg>`;
