/* 【fate/fate.js】命運好好玩：大廳、輸入生日、總覽、每一種命盤的頁面、大運、流年、流月 */
/* 生日是個人資料，規則（改這一區時不能破壞）：
   1. 只在這台裝置裡算，不放進 kg_world（會跟著孩子的存檔走）、使用紀錄、一起玩、管理頁。
   2. 按「記住」才會存；預設只存這台（kg_fate_fam）。家長登入後自己選了「存進我的帳號」，才放進他帳號裡單獨的一份（見 fate/fam.js）；刪掉的人雲端也會刪。
   3. #fate 裡面的點擊、選單在 window 就攔下來自己處理，使用紀錄（rest/rest.js 會記每個按鈕上的字、再送到雲端）看不到這裡按了什麼。
   4. 每一頁最上面的標題都固定是「命運好好玩」，使用紀錄只會知道孩子來過這一區。 */
TOWN.push('fate'); PLACES.fate = ['🔮', '命運好好玩', 'Fortune fun', '#8e7cc3']; TSLOT.push([470, 220, 15]);
const FCITY = [
  ['台灣', '臺北市|25.04|121.56 新北市|25.01|121.46 基隆市|25.13|121.74 桃園市|24.99|121.30 新竹市|24.80|120.97 新竹縣|24.84|121.02 苗栗縣|24.56|120.82 臺中市|24.15|120.67 彰化縣|24.08|120.54 南投縣|23.91|120.68 雲林縣|23.71|120.54 嘉義市|23.48|120.45 嘉義縣|23.46|120.33 臺南市|22.99|120.20 高雄市|22.63|120.30 屏東縣|22.67|120.49 宜蘭縣|24.75|121.75 花蓮縣|23.98|121.60 臺東縣|22.76|121.14 澎湖縣|23.57|119.58 金門縣|24.43|118.32 連江縣（馬祖）|26.16|119.95'.split(' ').map(s => s.concat('|Asia/Taipei'))],
  ['亞洲', '香港|22.30|114.17|Asia/Hong_Kong 澳門|22.20|113.54|Asia/Macau 上海|31.23|121.47|Asia/Shanghai 北京|39.90|116.40|Asia/Shanghai 廣州|23.13|113.26|Asia/Shanghai 成都|30.57|104.07|Asia/Shanghai 東京|35.68|139.69|Asia/Tokyo 大阪|34.69|135.50|Asia/Tokyo 首爾|37.57|126.98|Asia/Seoul 新加坡|1.29|103.85|Asia/Singapore 吉隆坡|3.14|101.69|Asia/Kuala_Lumpur 曼谷|13.75|100.50|Asia/Bangkok 胡志明市|10.78|106.70|Asia/Ho_Chi_Minh 河內|21.03|105.85|Asia/Bangkok 雅加達|-6.21|106.85|Asia/Jakarta 馬尼拉|14.60|120.98|Asia/Manila'.split(' ')],
  ['美洲', '紐約|40.71|-74.01|America/New_York 波士頓|42.36|-71.06|America/New_York 芝加哥|41.88|-87.63|America/Chicago 休士頓|29.76|-95.37|America/Chicago 丹佛|39.74|-104.99|America/Denver 洛杉磯|34.05|-118.24|America/Los_Angeles 舊金山|37.77|-122.42|America/Los_Angeles 西雅圖|47.61|-122.33|America/Los_Angeles 檀香山|21.31|-157.86|Pacific/Honolulu 溫哥華|49.28|-123.12|America/Vancouver 多倫多|43.65|-79.38|America/Toronto'.split(' ')],
  ['歐洲、大洋洲、非洲', '倫敦|51.51|-0.13|Europe/London 巴黎|48.86|2.35|Europe/Paris 柏林|52.52|13.40|Europe/Berlin 阿姆斯特丹|52.37|4.90|Europe/Amsterdam 雪梨|-33.87|151.21|Australia/Sydney 墨爾本|-37.81|144.96|Australia/Melbourne 布里斯本|-27.47|153.03|Australia/Brisbane 奧克蘭|-36.85|174.76|Pacific/Auckland 約翰尼斯堡|-26.20|28.05|Africa/Johannesburg'.split(' ')]
].map(([n, l]) => [n, l.map(s => { const [c, a, o, z] = s.split('|'); return [c, +a, +o, z]; })]);
const FCITYS = FCITY.flatMap(g => g[1]);
const FHOUR = ['23～1 點', '1～3 點', '3～5 點', '5～7 點', '7～9 點', '9～11 點', '11～13 點', '13～15 點', '15～17 點', '17～19 點', '19～21 點', '21～23 點'];
const FELC = ['#66bb6a', '#ef5350', '#c79a5b', '#90a4ae', '#42a5f5'];

let fV = 'hall', fMe = null, fR = null, fVote = {}, fF = null, fW = null, fPal = 0, fTry = null, fPick = {};
const FKEY = 'kg_fate_me', fKid = () => get('cloud_kid', '') || '';
function fForget() { fMe = null; fPid = null; fR = null; fVote = {}; fTry = null; fPick = {}; fLoad(); } // 清掉「只看這次」的人，回到名單

/* ---------- 英文發音 ---------- */
const fSayKey = en => 'fa_' + en.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 60);
const fHear = (en, zh, e, cls = '') => `<button class="fhear ${cls}" data-fsay="${esc(en)}" data-fz="${esc(zh || '')}" data-fe="${e || '🔮'}" aria-label="聽 ${esc(en)}">🔊</button>`;
const fEn = (en, zh, e) => `<span class="fengl">${esc(en)} ${fHear(en, zh, e)}</span>`;

/* ---------- 計算 ---------- */
function fCalc() {
  if (!fMe) return null; if (fR && fR.me === fMe) return fR;
  const b = fMe, B = FTE.base(b), o = { me: b, B }; o.bz = FTE.bazi(b, B); o.sky = FTE.sky(B.utc); if (!b.noHour) o.ang = FTE.angles(B.utc, b.lat, b.lon);
  o.hd = FTE.humanDesign(B.utc); if (b.noHour) o.scan = FTE.dayScan(b);
  o.lun = FTE.lunar(FTE.jdn(b.y, b.m, b.d)); o.zw = FTE.ziwei(b, B, b.noHour ? (fTry == null ? undefined : fTry) : B.hz);
  o.ani = o.lun ? FTE.md(o.lun.y - 4, 12) : o.bz.P[0].z; o.life = FTE.lifeNo(b.y, b.m, b.d); o.nine = FTE.nine(o.bz.Y); o.maya = FTE.maya(FTE.jdn(b.y, b.m, b.d));
  o.sign = Math.floor(o.sky.Sun / 30); o.moon = Math.floor(o.sky.Moon / 30); o.asc = o.ang ? Math.floor(o.ang.asc / 30) : null; return fR = o;
}
/* 每一種算出來「是哪一型」：[代號, 這一種的名字, 圖, 型的名字, 一句話, 特質] */
function fTypes() {
  const r = fCalc(); if (!r) return []; const g = FGAN[r.bz.me], s = FSIGN[r.sign], a = FANI[r.ani], n = FNUM[r.life.n], k = FNINE[r.nine], m = FMAYA[r.maya.sign], H = FHD[r.hd.type], st = FSTONE[r.me.m - 1], L = [];
  L.push(['bazi', '八字（六柱）', g.e, g.n + '日主', g.tag, g.tr]);
  if (r.zw) { const z = fZwMain(r.zw); L.push(['ziwei', '紫微斗數', FZW[z.s[0]].e, z.s.join('、') + (z.bor ? '（借對面）' : ''), FZW[z.s[0]].tag, FZW[z.s[0]].tr]); } else L.push(['ziwei', '紫微斗數', '⏰', '要有時辰才能算', '不知道的話，可以 12 個時辰都看看', []]);
  L.push(['hd', '人類圖', H[1], H[0] + (r.me.noHour ? '（' + r.scan.type.find(t => t[0] === r.hd.type)[1] + '%）' : ' ' + r.hd.prof), H[2], H[5].split(' ')]);
  L.push(['astro', '星座星盤', s.e, '太陽' + s.n, s.tag, s.tr], ['ani', '生肖', a.e, '屬' + a.n, a.tag, a.tr], ['num', '生命靈數', n.e, n.n, n.tag, n.tr], ['nine', '九星', k.e, k.n, k.tag, k.tr], ['maya', '馬雅曆', m.e, r.maya.num + ' ' + m.n, m.d, m.tr], ['stone', '誕生石', '💎', st[0], '代表' + st[6], []]);
  return L;
}
const fZwMain = c => { const p = c.pals[0]; return p.main.length ? { s: p.main } : { s: c.pals[6].main, bor: 1 }; }; // 命宮沒有主星時，看對面的遷移宮

/* ---------- 外框 ---------- */
function openFate(keep) { fLoad(); fV = 'hall'; fEd = fAskDel = null; fRender(keep); fmOpen(); }
const FVIEW = {}; // 頁面代號 → 畫面（play.js 也會加）
function fRender(keep) {
  stopRide(); const v = fV.split(':'); let h; try { h = (FVIEW[v[0]] || FVIEW.hall)(v[1]); } catch (e) { console.error(e); h = '<p class="fcard">這一頁算到一半卡住了，請回大廳再試一次。</p>'; }
  showPlace(placeHead('🔮', '命運好好玩', 'Fortune fun', 'fa_fortune_fun') + `<div id="fate">${h}</div>`, keep);
}
const fTop = (t, back = 'hall') => `<div class="ftop"><button class="fbk" data-fv="${back}">⬅️ ${back === 'hall' ? '大廳' : back === 'all' ? '總覽' : '返回'}</button><b>${t}</b></div>${FWHO.includes(fV.split(':')[0]) ? fWho() : ''}`;
const fFoot = '<p class="ffoot">🔮 這是好玩的文化遊戲，不是科學，也不會決定你的未來。像不像，你自己說了算。</p>';
const fTr = tr => `<div class="ftrs">${tr.map(t => `<span>${FTRAIT[t][0]} ${FTRAIT[t][1]} <small>${FTRAIT[t][2]}</small></span>`).join('')}</div>`;
function fType(o, lab) { // 一張完整的「你是這一型」
  return `<article class="fcard ftype"><div class="fbig">${o.e}</div><div class="flab">${lab}</div><h3>${o.n}</h3>${o.en ? fEn(o.en, o.n, o.e) : ''}<p class="ftag">${o.tag}</p><p>${o.desc}</p>${o.say ? `<p class="fsent">${esc(o.say)} ${fHear(o.say, o.tag, o.e)}</p>` : ''}${o.tr && o.tr.length ? fTr(o.tr) : ''}
    ${o.more ? `<div class="fmore"><h4>🎒 學習和做事的時候</h4><p>${o.more[0]}</p><h4>👫 和朋友在一起</h4><p>${o.more[1]}</p><h4>🔋 累了的時候</h4><p>${o.more[2]}</p></div>` : ''}
    ${o.tryIt && o.tryIt.length ? `<h4>🎯 可以試試</h4><ul>${o.tryIt.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${o.job ? `<h4>🧭 長大後可能喜歡的方向</h4><p>${o.job}</p>` : ''}${o.tip ? `<p class="ftip">💡 ${o.tip}</p>` : ''}</article>`;
}
const fHow = (t, h) => `<details class="fhow"><summary>🧮 ${t}</summary><div>${h}</div></details>`;
const fSeen = {}; // 這次打開看過的介紹：第一次進來是打開的，再來就收起來
const fIntro = k => { const I = FINTRO[k]; return I ? `<details class="fcard fint"${fSeen[k] ? '' : ' open'}><summary><span>📖 ${I[0]}</span></summary><p>${I[1]}</p>${I[2] ? `<h4>${/^(run|year|month)$/.test(k) ? '🧮 怎麼算？' : '🌏 從哪裡來？'}</h4><p>${I[2]}</p>` : ''}<h4>👀 怎麼看？</h4><ul>${I[3].split('|').map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''; };
const fBar = k => fTop({ bazi: '🏯 八字六柱', run: '🛤️ 大運', year: '📅 流年', month: '🗓️ 流月' }[k], fMe ? 'all' : 'hall') + `<div class="fseg fbar" role="group">${FBZ.map(x => `<button data-fv="${x[0]}" aria-pressed="${x[0] === k}">${x[1]} ${x[2]}</button>`).join('')}</div>`;
const fNeed = () => `<div class="fcard fneed"><p>先告訴我生日，才能算出你的型。</p><button class="fbtn" ${fPid ? `data-fa="edit:${fPid}"` : 'data-fv="form"'}>✨ 輸入生日</button></div>`;
const FOWL = `<svg viewBox="0 0 120 120" class="fowl" aria-hidden="true"><ellipse cx="60" cy="112" rx="34" ry="5" fill="#000" opacity=".18"/><path d="M24 40 Q22 18 36 26 Q60 12 84 26 Q98 18 96 40 Q104 100 60 106 Q16 100 24 40Z" fill="#b79be8"/><path d="M38 66 Q60 54 82 66 Q84 98 60 101 Q36 98 38 66Z" fill="#efe6ff"/><g fill="#fff" stroke="#6a51a3" stroke-width="3"><circle cx="45" cy="46" r="14"/><circle cx="75" cy="46" r="14"/></g><g class="fblink" fill="#2b2350"><circle cx="46" cy="47" r="6.5"/><circle cx="74" cy="47" r="6.5"/></g><g fill="#fff"><circle cx="48" cy="44" r="2.2"/><circle cx="76" cy="44" r="2.2"/></g><path d="M55 56 L65 56 L60 65Z" fill="#ffb02e"/><path d="M28 26 L60 4 L92 26 Q60 16 28 26Z" fill="#4b3a8c"/><path d="M60 9 l2 4 4 .6 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.6Z" fill="#ffd23f"/><circle cx="60" cy="88" r="13" fill="#8fd8ff" opacity=".9"/><path d="M52 84 Q56 78 62 79" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 102 h28 l-4 7 h-20Z" fill="#ffb02e"/></svg>`;

/* ---------- 大廳 ---------- */
const FBZ = [['bazi', '🏯', '八字', 'Eight characters', '四柱、日主、五行'], ['run', '🛤️', '大運', 'Ten-year luck', '十年換一次'], ['year', '📅', '流年', 'This year', '這一年的主題'], ['month', '🗓️', '流月', 'This month', '這個月的主題']]; // 八字六柱這一組：四頁上面都有切換的按鈕
const FSYS = [['ziwei', '🌌', '紫微斗數', 'Purple star', '12 個宮和 14 顆主星'], ['hd', '🧬', '人類圖', 'Human design', '五種類型、九個中心'], ['astro', '♈', '星座星盤', 'Star signs', '太陽、月亮、上升'], ['ani', '🐲', '十二生肖', 'Chinese zodiac', '你屬什麼動物'], ['num', '🔢', '生命靈數', 'Life number', '生日加起來的數字'], ['nine', '🧿', '九星', 'Nine stars', '一年一顆星'], ['maya', '🌽', '馬雅曆', 'Maya calendar', '260 天轉一圈'], ['stone', '💎', '誕生石', 'Birthstone', '每個月的寶石和花']];
FVIEW.hall = () => {
  const T = fMe ? fTypes() : [], tm = Object.fromEntries(T.map(t => [t[0], t]));
  let h = `<div class="fhero">${FOWL}<div><h2>Who am I? ${fHear('Who am I?', '我是誰？', '🦉')}</h2><p>看看古時候和世界各地的人，怎麼用生日和星星來認識自己！</p></div></div>`;
  if (fMe) h += fHallMe(T) + fAskWhere(true);
  else if (fPid) h += fHallNo() + fAskWhere(true);
  else h += `<div class="fcard fme"><p><b>輸入生日和時辰，一次算出 9 種「我是哪一型」</b><br>還有性格、可以試試的事，和你的大運、流年、流月。家人的生日也可以記下來，點一下就換人看。</p><div class="frow"><button class="fbtn" data-fv="form">🎂 輸入生日</button><button class="fbtn b2" data-fa="demo">👀 先看範例</button></div><button class="fbtn b2 fwide" data-fv="mb">🌈 MBTI 風格 16 型測驗</button><small>🔒 在這台裝置裡算。要不要記住、存在哪裡，都由你選。</small></div>`;
  const bt = fMe ? fNowRows() : {};
  h += `<h3 class="fh">🏯 八字六柱 <small>Six pillars</small></h3><div class="fgrid four">${FBZ.map(s => `<button class="ftile z" data-fv="${s[0]}"><i>${s[1]}</i><b>${s[2]}</b><small>${s[0] === 'bazi' && tm.bazi ? tm.bazi[3] : bt[s[0]] || s[4]}</small></button>`).join('')}</div>`;
  h += `<h3 class="fh">🌈 MBTI 風格・16 型人格 <small>不用生日</small></h3><div class="fgrid three"><button class="ftile m" data-fp="mb:28"><i>🌈</i><b>MBTI 16 型</b><small>28 題，測出四個字母</small></button><button class="ftile m" data-fp="mb:7"><i>🔋</i><b>I 型還是 E 型</b><small>7 題快測</small></button><button class="ftile m" data-fv="mb"><i>📖</i><b>16 型圖鑑</b><small>介紹和每一型</small></button></div><p class="fnt">題目是我們自己寫的練習版，不是官方的 MBTI® 測驗。</p>`;
  h += `<h3 class="fh">🎂 其他用生日算的 <small>Birthday charts</small></h3><div class="fgrid">${FSYS.map(s => `<button class="ftile" data-fv="${s[0]}"><i>${tm[s[0]] ? tm[s[0]][2] : s[1]}</i><b>${s[2]}</b><small>${tm[s[0]] ? tm[s[0]][3] : s[4]}</small></button>`).join('')}</div>`;
  h += `<h3 class="fh">🎲 動手玩 <small>Play</small></h3><div class="fgrid">${FPLAY.map(s => `<button class="ftile p" data-fv="${s[0]}"><i>${s[1]}</i><b>${s[2]}</b><small>${s[3]}</small></button>`).join('')}</div>`;
  h += `<details class="fhow fcard"><summary>🤔 這些是真的嗎？</summary><div><p>命理是以前的人想認識自己、安排生活留下來的文化，很有故事，也很好玩。科學家做過實驗，沒有找到「生日可以算出性格或未來」的證據。</p><p>那為什麼常常覺得好準？因為很多句子放在誰身上都有點像，心理學叫「巴納姆效應」（Barnum effect）。所以每一張結果都可以按「像我」或「不太像」，最懂你的人是你自己。</p></div></details>
    <details class="fhow fcard"><summary>🔒 給大人：生日資料怎麼處理</summary><div><ul><li>全部在這台裝置裡計算，不會傳去別的網站。</li><li>按「記住」才會存。預設只存在這台；家長登入後可以選「存進我的帳號」，手機和平板就能共用。</li><li>存進帳號的名單跟孩子的遊戲存檔分開放，別的家庭、一起玩和管理頁都看不到。網站的管理者在資料庫後台還是有辦法打開。</li><li>使用紀錄只會記「來過命運好好玩」，看不到按了什麼。</li><li>在「家人名單」可以刪掉任何一個人，帳號裡的也會一起刪。</li><li>這一區不寫生病、意外、死亡或破財的預言，也不拿來決定看病、花錢或交朋友。</li></ul></div></details>`;
  return h;
};

/* ---------- 輸入生日 ---------- */
const fDef = () => ({ cal: 'solar', y: '', m: '', d: '', leap: 0, h: '', mi: 0, city: '臺北市', sex: '', zi: 'late', solar: false, nick: '', e: '' });
FVIEW.form = () => {
  if (!fF) fF = fDef(); const f = fF, ed = fEd && fmList().some(p => p.id === fEd), now = new Date().getFullYear(), opt = (v, t, cur) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${t}</option>`;
  const sel = (k, first, list, lab) => `<select data-ff="${k}" aria-label="${lab}">${first ? opt('', first, f[k]) : ''}${list.map(([v, t]) => opt(v, t, f[k])).join('')}</select>`, rng = (a, b2, s = '') => Array.from({ length: b2 - a + 1 }, (_, i) => [a + i, a + i + s]);
  const years = rng(1920, now, '').reverse().map(([y]) => [y, `${y}${y > 1911 ? '（民國 ' + (y - 1911) + '）' : ''}`]), dn = f.cal === 'lunar' ? 30 : f.y && f.m ? new Date(f.y, f.m, 0).getDate() : 31;
  const lp = f.cal === 'lunar' && f.y ? (FTE.lyMonths(+f.y).find(x => x[1]) || [])[0] : 0;
  const seg = (k, L) => `<div class="fseg" role="group">${L.map(([v, t]) => `<button data-fs="${k}:${v}" aria-pressed="${String(f[k]) === String(v)}">${t}</button>`).join('')}</div>`;
  return fTop(ed ? '✏️ 改資料' : '🎂 輸入生日') + `<div class="fcard fform"><p class="fpriv">🔒 在這台裝置裡算，不會傳去別的網站。按「記住」才會存。</p>
    <h4>這是誰？</h4><input type="text" data-fn="nick" maxlength="10" value="${esc(f.nick || '')}" placeholder="寫小名就好，像：媽媽、小寶" aria-label="名字或小名" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><div class="femo" role="group" aria-label="選一個圖案">${FEMO.map((e, i) => `<button data-fa="emo:${i}" aria-pressed="${f.e === e}">${e}</button>`).join('')}</div>
    <h4>哪一天出生？</h4>${seg('cal', [['solar', '國曆'], ['lunar', '農曆']])}<div class="f3">${sel('y', '年', years, '年')}${sel('m', '月', rng(1, 12, ' 月'), '月')}${sel('d', '日', rng(1, dn, ' 日'), '日')}</div>${lp && +f.m === lp ? `<label class="fck"><input type="checkbox" data-fk="leap"${f.leap ? ' checked' : ''}> 是閏 ${lp} 月</label>` : ''}
    <h4>幾點出生？</h4><div class="f3 f2">${sel('h', '不知道', rng(0, 23, ' 點').map(([v, t]) => [v, (v < 5 ? '半夜 ' : v < 11 ? '早上 ' : v < 13 ? '中午 ' : v < 18 ? '下午 ' : '晚上 ') + t + '・' + FTE.ZHI[Math.floor((v + 1) / 2) % 12] + '時']), '幾點')}${f.h === '' ? '' : sel('mi', '', rng(0, 59, ' 分'), '幾分')}</div><small>不知道也可以玩，紫微和上升星座會請你試試不同的時辰。</small>
    <h4>在哪裡出生？</h4><select data-ff="city" aria-label="出生地">${FCITY.map(([g, L]) => `<optgroup label="${g}">${L.map(c => opt(c[0], c[0], f.city)).join('')}</optgroup>`).join('')}</select><small>沒有你的城市，就選同一個時區、最近的那一個。</small>
    <h4>大運和大限照哪一種排？</h4>${seg('sex', [['m', '男生排法'], ['f', '女生排法'], ['', '不選']])}<small>想看「大運」就要選一個。古時候的排法，男女的方向不同。</small>
    <details class="fhow"><summary>⚙️ 進階：不同老師的算法</summary><div><h4>晚上 11 點以後算哪一天？</h4>${seg('zi', [['late', '算隔天（常見）'], ['mid', '12 點才換天']])}<label class="fck"><input type="checkbox" data-fk="solar"${f.solar ? ' checked' : ''}> 用真太陽時（照出生地太陽的位置校正）</label><small>台灣以前有日光節約時間，會自動扣掉一小時。</small></div></details>
    <button class="fbtn fwide" data-fa="go:1">${ed ? '💾 存好，看結果' : '📌 記住，看結果'}</button><p class="fsub fctr">會${fmAcc(fmGet()) ? '存進你的帳號，別台也看得到' : '存在這台裝置'}</p>${ed ? '' : '<button class="fbtn b2 fwide" data-fa="go:0">👀 只看這次，不要記</button>'}</div>`;
};
function fBuild(f) { // 填的生日 → 計算要用的資料；填錯就回傳 err
  const c = FCITYS.find(x => x[0] === f.city) || FCITYS[0]; if (!f.y || !f.m || !f.d) return { err: 'Pick your birthday first.|先選好年、月、日' };
  let y = +f.y, m = +f.m, d = +f.d;
  if (f.cal === 'lunar') { const lys = FTE.lyMonths(y); if (+f.leap && !lys.some(x => x[0] === m && x[1])) f = Object.assign(f, { leap: 0 }); let j = FTE.jdn(...FTE.newYear(y)), ok = 0; for (const [mm, lp, n] of lys) { if (mm === m && !!lp === !!(+f.leap)) { if (d > n) return { err: `That month has ${n} days.|農曆那個月只有 ${n} 天` }; j += d - 1; ok = 1; break; } j += n; } if (!ok) return { err: 'Pick your birthday first.|先選好年、月、日' }; [y, m, d] = FTE.fromJdn(j); }
  else { const t = new Date(y, m - 1, d); if (t.getMonth() !== m - 1) return { err: 'That day is not on the calendar.|日曆上沒有這一天' }; }
  if (new Date(y, m - 1, d) > new Date()) return { err: 'That day has not come yet.|這一天還沒到喔' }; const no = f.h === '' || f.h == null;
  return { me: { y, m, d, h: no ? 12 : +f.h, mi: no ? 0 : +f.mi || 0, noHour: no, zone: c[3], lat: c[1], lon: c[2], sex: f.sex || '', zi: f.zi || 'late', solar: !!f.solar, f: Object.assign({}, f) } };
}
function fDemo() { fF = Object.assign(fDef(), { y: 2016, m: 5, d: 20, h: 10, mi: 30, city: '臺北市', sex: 'f', demo: true, nick: '範例小朋友', e: '🐰' }); fSubmit(0); fF = null; }

/* ---------- 總覽 ---------- */
FVIEW.all = () => {
  if (!fMe) return fTop('總覽') + fqLine() + fNeed(); const T = fTypes(), cnt = {}; T.forEach(t => t[5].forEach(x => (cnt[x] = (cnt[x] || 0) + 1))); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]), mx = top[0][1], vs = T.filter(t => t[5].length), yes = vs.filter(t => fVote[t[0]] === 1).length, voted = vs.filter(t => fVote[t[0]] != null).length;
  let h = fTop('🌟 總覽') + (fMe.demo ? '<p class="fnote">👀 這是虛構的範例。<button class="fln" data-fa="mine">換成我的生日</button></p>' : '');
  h += `<div class="fcard"><h3>大家最常說你…</h3><p class="fsub">把每一種的特質加起來，看哪個出現最多次。</p><div class="fbars">${top.slice(0, 5).map(([k, n]) => `<div><span>${FTRAIT[k][0]} ${FTRAIT[k][1]}</span><i><u style="width:${n / mx * 100}%"></u></i><b>${n} 種</b>${fHear(FTRAIT[k][2], FTRAIT[k][1], FTRAIT[k][0])}</div>`).join('')}</div></div>`;
  h += fqLine() + fNowCard() + `<h3 class="fh">9 種「我是哪一型」</h3><p class="fsub w">點卡片看性格和建議，再按像不像你。</p><div class="flist">${T.map(t => `<div class="fcard fitem"><button class="fopen" data-fv="${t[0]}"><i>${t[2]}</i><span><small>${t[1]}</small><b>${t[3]}</b><em>${t[4]}</em></span><u>›</u></button>${t[5].length ? `<div class="fvote" role="group" aria-label="像不像我"><button data-fvo="${t[0]}:1" aria-pressed="${fVote[t[0]] === 1}">👍 像我</button><button data-fvo="${t[0]}:0" aria-pressed="${fVote[t[0]] === 0}">🤔 不太像</button></div>` : ''}</div>`).join('')}</div>`;
  h += `<div class="fcard fsum"><h3>你自己說了算</h3>${voted ? `<p>你按了 ${voted} 張，<b>${yes} 張像你</b>。${voted === vs.length ? (yes === vs.length ? '每一張都像？很多句子放在誰身上都有點像，這就是巴納姆效應！' : yes > vs.length / 2 ? '有像也有不像，很正常。留下你喜歡的，其他當故事聽。' : '不太像也很好，你比命盤有趣多了。') : ''}</p>` : '<p>每一張都按按看，再來看你的答案。</p>'}</div><button class="fbtn fwide" data-fv="year">📅 看今年的流年</button>${fFoot}`;
  return h;
};

/* ---------- 六柱八字 ---------- */
const fPil = (p, me, lab, sub, cls = '') => `<div class="fpil ${cls}"><small>${lab}</small>${p ? `<em>${me == null ? '' : lab === '日柱' ? '自己' : FTEN[FTE.ten(me, p.g)][0]}</em><b style="--c:${FELC[FTE.elG(p.g)]}">${FTE.GAN[p.g]}</b><b style="--c:${FELC[FTE.elZ(p.z)]}">${FTE.ZHI[p.z]}</b><small>${FTE.HID[p.z].map(g => FTE.GAN[g]).join('')}</small>` : '<em></em><b class="q">？</b><b class="q">？</b><small></small>'}<small class="fs">${sub || ''}</small></div>`;
FVIEW.bazi = () => {
  if (!fMe) return fBar('bazi') + fIntro('bazi') + fNeed(); const r = fCalc(), o = r.bz, g = FGAN[o.me], now = Date.now(), ny = FTE.yearOf(now, new Date().getFullYear()), run = FTE.runAt(o, now), P = o.P;
  let h = fBar('bazi') + fIntro('bazi') + fType(Object.assign({}, g, { n: g.n + '日主' }), '出生那天的天干，代表你自己');
  h += `<div class="fcard"><h3>我的六柱</h3><p class="fsub">四柱是出生的年、月、日、時，再加上現在的大運和今年的流年，合起來六柱。</p><div class="fpils">${fPil(P[0], o.me, '年柱', '根')}${fPil(P[1], o.me, '月柱', '苗')}${fPil(P[2], o.me, '日柱', '花', 'me')}${fPil(P[3], o.me, '時柱', '果')}${run ? fPil(run.p, o.me, '大運', run.y0 + '起', 'frn') : `<div class="fpil frn"><small>大運</small><p>${o.run ? `${o.run.list[0].y0} 年開始` : '點「大運」選排法'}</p></div>`}${fPil(FTE.yearGz(ny), o.me, '流年', String(ny), 'frn')}</div>${fMe.noHour ? '<p class="ftip">⏰ 不知道時辰，所以時柱先空著，只用前面三柱算。</p>' : ''}</div>`;
  h += `<div class="fcard"><h3>每一根柱子在說什麼？</h3>${P.map((p, i) => { const t = p && FTE.ten(o.me, p.g); return `<div class="fpx"><b>${FPILTX[i][0]}・${FPILTX[i][1]}${p ? ' ' + FTE.gzName(p) : ''}</b><p>${FPILTX[i][2]}</p>${!p ? '<p class="fsub">不知道時辰，先不看這一柱。</p>' : i === 2 ? `<p>你的日主是「${FTE.GAN[p.g]}」，就是上面那張卡。</p>` : `<p>天干是<b>${FTEN[t][0]}</b>：${FTENX[t][0]}。${FTENX[t][1]}</p>`}</div>`; }).join('')}<div class="fpx"><b>大運・流年</b><p>這兩根會一直換。<button class="fln" data-fv="run">🛤️ 看我的大運</button> <button class="fln" data-fv="year">📅 看我的流年</button></p></div></div>`;
  const mx = Math.max(...o.cnt), mn = Math.min(...o.cnt), lo = o.cnt.indexOf(mn), tot = o.cnt.reduce((a, b) => a + b, 0);
  h += `<div class="fcard"><h3>五行小水杯</h3><p class="fsub">${tot} 個字裡，木火土金水各有幾個。</p><div class="fcups">${FEL.map((e, i) => `<div><i style="--c:${e[3]};--h:${o.cnt[i] / mx * 100}%"></i><b>${e[1]} ${e[0]} ${o.cnt[i]}</b>${fHear(e[2], e[0], e[1])}</div>`).join('')}</div>${FEL.map((e, i) => o.cnt[i] === mx ? `<p><b>最多的是${e[0]}</b>（${e[4]}）：${e[5]}</p>` : '').join('')}<h4>${mn ? '比較少' : '沒有'}的是${FEL.filter((e, i) => o.cnt[i] === mn).map(e => e[1] + e[0]).join('、')}，可以從生活裡補一點${FEL[lo][0]}</h4><ul>${FEL[lo][6].map(x => `<li>${x}</li>`).join('')}</ul><small>少不代表不好，每個人的杯子都不一樣。</small></div>`;
  h += fNowCard();
  h += fHow('怎麼算的？', `<p>一年從「立春」開始，一個月從「節」開始，所以跟國曆、農曆的日子不太一樣。用太陽真正走到哪裡來算。</p><p>你的排盤時間：${fTime(r)}。</p>${o.ming ? `<p>也有老師把「胎元、命宮」加進來變六柱：胎元 ${FTE.gzName(o.tai)}、命宮 ${FTE.gzName(o.ming)}。</p>` : ''}<p>一天從晚上 11 點還是半夜 12 點開始，老師們說法不同，可以在「改生日」的進階裡換。</p>`);
  return h + fFoot;
};
const fTime = r => { const L = new Date(r.B.loc), z = n => String(n).padStart(2, '0'); return `${L.getUTCFullYear()}/${L.getUTCMonth() + 1}/${L.getUTCDate()}${fMe.noHour ? '（時辰不知道）' : ` ${z(L.getUTCHours())}:${z(L.getUTCMinutes())}，${FTE.ZHI[r.B.hz]}時`}${r.B.dst > 0 && !fMe.noHour ? '，已扣掉日光節約時間' : ''}${fMe.solar && !fMe.noHour ? '，真太陽時' : ''}${r.lun ? `，農曆 ${r.lun.y} 年${r.lun.leap ? '閏' : ''} ${r.lun.m} 月 ${r.lun.d} 日` : ''}`; };

/* ---------- 紫微斗數 ---------- */
const FZPOS = [[4, 3], [4, 2], [4, 1], [3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4]]; // 地支在方格的哪裡（子在下排右邊第二格）
function fZwText(c, i) { // 這一格的說明
  const p = c.pals[i], F = FPAL[p.n], bor = !p.main.length, M = bor ? c.pals[(i + 6) % 12].main : p.main, hs = c.hua.filter(h => h.p === p);
  return `<h3>${F[1]} ${p.n === '僕役' ? '交友宮' : p.n + (p.n.endsWith('宮') ? '' : '宮')}：${F[0]}</h3><p class="fsub">講的是${F[2]}。${p.body ? '這裡也是「身宮」，長大以後會越來越重要。' : ''}</p>${M.map(s => `<p><b>${FZW[s].e} ${s}${bor ? '（從對面借來）' : ''}</b>：${i ? `在「${F[0]}」這件事上，你` : '你這個人'}比較${FZW[s].st}。</p>`).join('')}${hs.map(h => `<p class="fhua">${FHUA[h.h][0]} <b>${h.n}化${h.h}</b>：${FHUA[h.h][2]}。</p>`).join('')}${p.aux.length ? `<p class="fsub">小星星：${p.aux.join('、')}</p>` : ''}`;
}
FVIEW.ziwei = () => {
  if (!fMe) return fTop('🌌 紫微斗數') + fIntro('ziwei') + fNeed(); const r = fCalc(), c = r.zw; let h = fTop('🌌 紫微斗數', 'all') + fIntro('ziwei');
  if (fMe.noHour) h += `<div class="fcard"><h3>⏰ 猜猜看你是哪個時辰</h3><p>紫微一定要有出生時辰。每個時辰的命宮都不同，點點看，哪一個最像你？也可以問問家人。</p><div class="fhours">${FTE.ZHI.split('').map((z, i) => { const q = FTE.ziwei(fMe, r.B, i); if (!q) return ''; const m = fZwMain(q); return `<button data-fa="try:${i}" aria-pressed="${fTry === i}"><b>${z}時</b><small>${FHOUR[i]}</small><span>${FZW[m.s[0]].e} ${m.s.join('')}</span></button>`; }).join('')}</div></div>`;
  if (!c) return h + fFoot; const m = fZwMain(c), T = m.s.map(s => FZW[s]);
  h += T.map((t, i) => fType(Object.assign({}, t, { n: t.n + '星' }), i ? '同一宮的另一顆主星' : m.bor ? '命宮沒有主星，借對面遷移宮的' : '你的命宮主星')).join('');
  const cell = p => { const [ro, co] = FZPOS[p.z], hu = n => { const x = c.hua.find(q => q.n === n); return x ? `<sup class="h${'祿權科忌'.indexOf(x.h)}">${x.h}</sup>` : ''; }; return `<button class="fzc${p.i === fPal ? ' on' : ''}${p.i === 0 ? ' me' : ''}" style="grid-area:${ro}/${co}" data-fpal="${p.i}"><span class="mn">${p.main.map(s => s + hu(s)).join('<br>') || '<i>沒有主星</i>'}</span><span class="ax">${p.aux.map(s => s + hu(s)).join(' ')}</span><span class="pn">${p.n === '僕役' ? '交友' : p.n}${p.body ? '・身' : ''}</span><small>${FTE.GAN[p.g]}${FTE.ZHI[p.z]}${p.age ? ` ${p.age[0]}～${p.age[1]}` : ''}</small></button>`; };
  h += `<div class="fcard fzcard"><h3>我的 12 宮</h3><p class="fsub">點一格，看那一格講什麼。</p><div class="fzw">${c.pals.map(cell).join('')}<div class="fzm"><b>${FTE.gzName(c.yp)}年</b><span>農曆 ${c.L.leap ? '閏' : ''}${c.L.m} 月 ${c.L.d} 日 ${FTE.ZHI[c.hz]}時</span><span>${c.juN}</span></div></div><div id="fzt">${fZwText(c, fPal)}</div></div>`;
  if (!fMe.sex) h += fPickSex('大限（十年走一格）');
  h += `<div class="fcard"><h3>小星星小辭典</h3><p class="fsub">12 宮裡的小字是輔星，每顆都有自己的個性。</p><div class="faux">${Object.entries(FAUX).map(([k, t]) => `<span><b>${k}</b> ${t}</span>`).join('')}</div></div>`;
  h += fHow('怎麼算的？', `<p>用農曆的年、月、日和時辰，把 14 顆主星和小星星放進 12 個宮。閏月 15 日以前算這個月，16 日以後算下個月。</p><p>「四化」每個門派不完全一樣，這裡庚年用太陽、武曲、太陰、天同，跟大部分台灣排盤一樣。</p><p>格子下面的數字是「大限」，用虛歲算，十年走一格。</p>`);
  return h + fFoot;
};

/* ---------- 人類圖 ---------- */
const FHPOS = { head: [160, 34], ajna: [262, 74], throat: [300, 168], g: [160, 160], heart: [262, 262], sacral: [160, 302], solar: [58, 262], spleen: [20, 168], root: [58, 74] }; // 自己排的「九顆燈」，不是官方的圖
function fHdSvg(H) {
  const ln = {}; FTE.CH.forEach(([a, b]) => { const x = FTE.GC[a], y = FTE.GC[b], k = [x, y].sort().join('-'); ln[k] = ln[k] || 0; if (H.ch.some(c => c[0] === a && c[1] === b)) ln[k]++; });
  let s = '<defs><radialGradient id="fhg"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffc93c"/></radialGradient></defs>';
  for (const k in ln) { const [x, y] = k.split('-').map(c => FHPOS[c]); s += `<line x1="${x[0]}" y1="${x[1]}" x2="${y[0]}" y2="${y[1]}" stroke="${ln[k] ? '#ffc93c' : '#6b5ba8'}" stroke-width="${ln[k] ? 7 : 2}" stroke-linecap="round"${ln[k] ? '' : ' stroke-dasharray="3 7"'}/>`; }
  for (const c in FHPOS) { const [x, y] = FHPOS[c], on = H.def.has(c); s += `<g>${on ? `<circle cx="${x}" cy="${y}" r="35" fill="#ffd95e" opacity=".3"/>` : ''}<circle cx="${x}" cy="${y}" r="27" fill="${on ? 'url(#fhg)' : '#efeaff'}" stroke="${on ? '#e5a100' : '#a99bd6'}" stroke-width="3"/><text x="${x}" y="${y - 1}" text-anchor="middle" font-size="19">${FHDCEN[c][1]}</text><text x="${x}" y="${y + 17}" text-anchor="middle" font-size="12" font-weight="800" fill="#3a2d66">${FHDCEN[c][0]}</text></g>`; }
  return `<svg viewBox="-20 -8 360 350" class="fhd" role="img" aria-label="九個中心：亮的是${[...H.def].map(c => FHDCEN[c][0]).join('、') || '沒有'}">${s}</svg>`;
}
FVIEW.hd = () => {
  if (!fMe) return fTop('🧬 人類圖') + fIntro('hd') + fNeed(); const r = fCalc(), H = r.hd, t = FHD[H.type], a = FHDAUTH[H.auth], [l1, l2] = H.prof.split('/').map(Number); let h = fTop('🧬 人類圖', 'all') + fIntro('hd');
  if (fMe.noHour) h += `<div class="fcard"><h3>⏰ 不知道時辰</h3><p>一整天裡，每種類型佔多少時間：</p><div class="fbars">${r.scan.type.map(([k, n]) => `<div><span>${FHD[k][1]} ${FHD[k][0]}</span><i><u style="width:${n}%"></u></i><b>${n}%</b></div>`).join('')}</div><small>下面先用中午 12 點算給你看，只能參考。</small></div>`;
  h += fType({ n: t[0], e: t[1], en: t[3], tag: t[2], desc: t[4], tr: t[5].split(' '), tryIt: t[7], tip: t[8], say: t[9], more: FHDMORE[H.type] }, '你的類型');
  h += `<p class="fnote">👥 ${FHDMORE[H.type][3]}</p>`;
  h += `<div class="fcard"><h3>怎麼做事最順？</h3><p>${t[6]}</p><h4>${a[0]} 做決定的方法：${a[1]}</h4><p>${a[2]}</p><h4>${FHDLINE[l1][0]}${FHDLINE[l2][0]} 人生角色 ${H.prof}</h4><p><b>${l1} ${FHDLINE[l1][1]}</b>（自己看得到）：${FHDLINE[l1][2]}。<br><b>${l2} ${FHDLINE[l2][1]}</b>（別人先發現）：${FHDLINE[l2][2]}。</p></div>`;
  h += `<div class="fcard fdark"><h3>我的九顆燈</h3><p class="fsub">亮的燈是固定的力量；沒亮的燈會跟著環境變，能學到很多。</p>${fHdSvg(H)}<div class="fcen">${Object.keys(FHDCEN).map(c => `<p class="${H.def.has(c) ? 'on' : ''}"><b>${FHDCEN[c][1]} ${FHDCEN[c][0]}</b> ${FHDCEN[c][H.def.has(c) ? 2 : 3]}</p>`).join('')}</div></div>`;
  if (H.ch.length) h += `<div class="fcard"><h3>連起來的線：我的天賦</h3>${H.ch.map(([x, y]) => `<p>✨ <b>${x}-${y}</b> ${FHDCH[x + '-' + y]}</p>`).join('')}</div>`;
  h += fHow('怎麼算的？', `<p>把天空分成 64 格（跟易經 64 卦一樣多），看出生時和出生前太陽走 88 度那一刻，13 個天體各在哪一格。兩頭都有的線會亮，燈就跟著亮。</p><div class="fgates"><table><tr><th></th><th>出生前</th><th>出生時</th></tr>${FTE.BODIES.map(b => `<tr><td>${({ Earth: '🌍 地球', NNode: '☊ 北交點', SNode: '☋ 南交點' })[b] || FPLANET[b][0] + ' ' + FPLANET[b][1]}</td><td>${H.D[b].g}.${H.D[b].l}</td><td>${H.P[b].g}.${H.P[b].l}</td></tr>`).join('')}</table></div><p>人類圖是 1987 年以後才有的新系統，混合了星座、易經和其他傳統。這裡的圖和說明都是自己做的，跟任何人類圖機構沒有關係。</p>`);
  return h + fFoot;
};

/* ---------- 星座星盤 ---------- */
function fWheel(r) {
  const a0 = r.ang ? r.ang.asc : r.sign * 30, C = 160, xy = (lon, R) => { const t = (180 + lon - a0) * Math.PI / 180; return [C + R * Math.cos(t), C - R * Math.sin(t)]; }; let s = `<circle cx="160" cy="160" r="152" fill="#4b3a8c"/><circle cx="160" cy="160" r="112" fill="#3c3170"/><circle cx="160" cy="160" r="46" fill="#2b2350"/>`;
  for (let i = 0; i < 12; i++) { const [x1, y1] = xy(i * 30, 112), [x2, y2] = xy(i * 30, 152), [tx, ty] = xy(i * 30 + 15, 132); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a99bd6"/><text x="${tx}" y="${ty + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="${['#ff9d8a', '#c9e08a', '#ffe08a', '#9ad7ff'][i % 4]}">${FSIGN[i].n.slice(0, 2)}</text>`; }
  const pl = Object.keys(FPLANET).map(k => [k, r.sky[k]]).sort((x, y) => x[1] - y[1]); let last = -99, ring = 0; pl.forEach(([k, lon]) => { ring = lon - last < 11 ? (ring + 1) % 3 : 0; last = lon; const [x, y] = xy(lon, 96 - ring * 21), [d1, d2] = xy(lon, 112); s += `<circle cx="${d1}" cy="${d2}" r="3" fill="#ffd23f"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19">${FPLANET[k][0]}</text>`; });
  if (r.ang) { const [x, y] = xy(a0, 112), [x2, y2] = xy(a0, 46); s += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#ffd23f" stroke-width="3"/><text x="160" y="157" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">上升</text><text x="160" y="174" text-anchor="middle" font-size="12" font-weight="800" fill="#ffd23f">${FSIGN[r.asc].n}</text>`; }
  return `<svg viewBox="0 0 320 320" class="fskyw" role="img" aria-label="出生時的星盤">${s}</svg>`;
}
FVIEW.astro = () => {
  if (!fMe) return fTop('♈ 星座星盤') + fIntro('astro') + fNeed(); const r = fCalc(), s = FSIGN[r.sign], mo = FSIGN[r.moon]; let h = fTop('♈ 星座星盤', 'all') + fIntro('astro') + fType(s, '你的太陽星座，代表核心的自己');
  const mp = r.scan ? r.scan.moon : null;
  h += `<div class="fcard"><h3>🌙 月亮星座：${mp && mp.length > 1 ? mp.map(([k, n]) => `${FSIGN[k].n} ${n}%`).join('、') : mo.n}</h3><p class="fsub">代表心情和安全感。${mp && mp.length > 1 ? '那天月亮剛好換星座，要有時間才能確定。' : ''}</p>${(mp || [[r.moon]]).map(([k]) => `<p>${FMOON[k]}。${FMOON2[k]}</p>`).join('')}<h3>🌅 上升星座：${r.ang ? FSIGN[r.asc].n : '要有時間才能算'}</h3>${r.ang ? `<p class="fsub">代表別人第一眼看到的你。</p><p>${FASC[r.asc]}。${FASC2[r.asc]}</p>` : '<p>上升星座大約兩小時換一個，問問家人你幾點出生吧。</p>'}</div>`;
  h += `<div class="fcard fdark"><h3>出生那一刻的天空</h3>${fWheel(r)}<div class="fpls">${Object.entries(FPLANET).map(([k, p]) => `<div><span>${p[0]} ${p[1]} ${fHear(p[2], p[1], p[0])}</span><b>${FSIGN[Math.floor(r.sky[k] / 30)].n} ${Math.floor(r.sky[k] % 30)}°</b><small>${p[3]}</small></div>`).join('')}</div></div>`;
  h += `<div class="fcard"><h3>其他行星在說什麼？</h3>${Object.keys(FPTX).map(k => { const q = Math.floor(r.sky[k] / 30); return `<p><b>${FPLANET[k][0]} ${FPLANET[k][1]}在${FSIGN[q].n}</b><br>${FPTX[k]}的時候，你的樣子是「${FSTY[q]}」。</p>`; }).join('')}<p class="fsub">天王星、海王星、冥王星走得很慢，跟你差不多年紀的人都一樣，所以不特別說。</p></div>`;
  h += fHow('怎麼算的？', '<p>用天文程式算出太陽、月亮和行星真正的位置，再看落在黃道 12 等分的哪一份。所以在兩個星座交界那天出生，也能算得準。</p><p>天文館看到的星座大小不一樣，跟這裡的 12 等分不是同一回事喔！</p>');
  return h + fFoot;
};

/* ---------- 生肖、靈數、九星、馬雅、誕生石 ---------- */
FVIEW.ani = () => {
  if (!fMe) return fTop('🐲 十二生肖') + fIntro('ani') + fNeed(); const r = fCalc(), a = FANI[r.ani], z2 = r.bz.P[0].z, md = FTE.md, tri = [0, 4, 8].map(i => FANI[md(r.ani + i, 12)]), pair = FANI[md(1 - r.ani, 12)], ny = FTE.yearOf(Date.now(), new Date().getFullYear()), cur = FANI[md(ny - 4, 12)];
  let h = fTop('🐲 十二生肖', 'all') + fIntro('ani') + fType(Object.assign({}, a, { n: '屬' + a.n }), `農曆 ${r.lun ? r.lun.y : r.me.y} 年出生`);
  if (z2 !== r.ani) h += `<div class="fcard"><h3>你在兩個生肖中間！</h3><p>用農曆新年換生肖，你屬${a.n}；八字用「立春」換，就變成${FANI[z2].n}。兩種說法都有人用，挑你喜歡的吧。</p></div>`;
  h += `<div class="fcard"><h3>故事裡的好夥伴</h3><p>三個一組的好隊友：${tri.map(x => x.e + x.n).join('、')}</p><p>悄悄幫忙的好朋友：${pair.e}${pair.n}</p><small>這是傳統的說法。真正的好朋友，屬什麼都可以。</small><h3>今年是${cur.e}${cur.n}年</h3><p>${cur === a ? '是你的本命年！以前的人會穿紅色的衣服幫自己加油，適合好好照顧自己、想想新目標。' : `今年可以學學${cur.n}：${cur.desc}`}</p></div>`;
  return h + fHow('怎麼算的？', '<p>用農曆換：正月初一以前出生，還算前一年的生肖。</p>') + fFoot;
};
FVIEW.num = () => {
  if (!fMe) return fTop('🔢 生命靈數') + fIntro('num') + fNeed(); const r = fCalc(), n = FNUM[r.life.n], b = r.me, ds = `${b.y}${b.m}${b.d}`.split('').filter(x => x !== '0'), have = new Set(ds.map(Number));
  let h = fTop('🔢 生命靈數', 'all') + fIntro('num') + `<div class="fcard"><h3>來加加看！</h3><p class="fadd">${ds.join(' + ')} = <b>${r.life.sum}</b>${r.life.sum > 9 ? r.life.n === r.life.sum ? '（11、22、33 是特別的數，不再加）' : ` → ${String(r.life.sum).split('').join(' + ')} = <b>${FTE.digits(r.life.sum)}</b>${FTE.digits(r.life.sum) > 9 && r.life.n !== FTE.digits(r.life.sum) ? ` → <b>${r.life.n}</b>` : ''}` : ''}</p></div>` + fType(n, '你的生命靈數');
  h += `<div class="fcard"><h3>生日裡的九宮格</h3><p class="fsub">生日有出現的數字會亮起來。</p><div class="f9">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<span class="${have.has(x) ? 'on' : ''}">${x}<small>${'主見 合作 表達 條理 變化 照顧 思考 目標 分享'.split(' ')[x - 1]}</small></span>`).join('')}</div><p>沒亮的不是缺點，是可以慢慢練的地方。</p></div>`;
  return h + fHow('怎麼算的？', '<p>把西元生日每個數字加起來，加到剩一位數。有些老師會先把年、月、日各自加好再合起來，11、22、33 會不會出現就可能不同。</p>') + fFoot;
};
FVIEW.nine = () => { if (!fMe) return fTop('🧿 九星') + fIntro('nine') + fNeed(); const r = fCalc(), k = FNINE[r.nine], ny = FTE.yearOf(Date.now(), new Date().getFullYear()), c = FTE.nine(ny); return fTop('🧿 九星', 'all') + fIntro('nine') + fType(k, '你出生那年的星') + `<div class="fcard"><h3>今年輪到 ${FNINE[c].e} ${FNINE[c].n}</h3><p>${c === r.nine ? '跟你同一顆！適合當主角，也要記得休息。' : `可以學學它：${FNINE[c].desc}`}</p></div>` + fHow('怎麼算的？', '<p>九顆星一年輪一顆，從立春開始換。日本很流行，叫「九星氣學」；台灣看風水的人也會用。</p>') + fFoot; };
FVIEW.maya = () => { if (!fMe) return fTop('🌽 馬雅曆') + fIntro('maya') + fNeed(); const r = fCalc(), m = r.maya, s = FMAYA[m.sign]; return fTop('🌽 馬雅曆', 'all') + fIntro('maya') + `<article class="fcard ftype"><div class="fbig">${s.e}</div><div class="flab">馬雅的 260 天曆</div><h3>${m.num} ${s.n}</h3><span class="fengl">${esc(s.en)}</span><p class="ftag">${s.d}</p>${fTr(s.tr)}<p>數字 ${m.num} 的意思是「${FTONE[m.num]}」。</p><h4>🎯 可以試試</h4><ul><li>畫一個代表「${s.n}」的圖案當自己的標誌</li><li>每 13 天回頭看一次：這一輪學會了什麼</li></ul></article><div class="fcard"><h3>兩個輪子一起轉</h3><div class="fmy"><span>${m.num}</span><i>×</i><span>${s.e}</span></div><p>13 個數字和 20 個日子像兩個齒輪，13 × 20 = 260 天才會再碰到同一組。你是第 ${m.n} 天。</p></div>` + fHow('怎麼算的？', '<p>用學者最常用的對照（GMT 584283）：2012 年 12 月 21 日是 4 Ajaw。網路上流行的「13 月亮曆」是現代人另外設計的，結果會不一樣。</p><p>日子的名字用馬雅語，動物是幫助記憶的圖。</p>') + fFoot; };
FVIEW.stone = () => { const pick = fPick.stone || (fMe ? fMe.m : new Date().getMonth() + 1), s = FSTONE[pick - 1]; return fTop('💎 誕生石・生日花', fMe ? 'all' : 'hall') + fIntro('stone') + `<div class="fseg wrap" role="group">${FSTONE.map((x, i) => `<button data-fa="stone:${i + 1}" aria-pressed="${pick === i + 1}">${i + 1} 月</button>`).join('')}</div><article class="fcard ftype"><svg viewBox="0 0 100 80" class="fgem"><path d="M22 10 H78 L96 32 L50 76 L4 32Z" fill="${s[2]}" stroke="#5a4a7a" stroke-width="2.5"/><path d="M22 10 L36 32 L50 10 L64 32 L78 10 M4 32 H96 M36 32 L50 76 L64 32" fill="none" stroke="#fff" stroke-width="2" opacity=".75"/></svg><h3>${s[0]}</h3>${fEn(s[1], s[0], '💎')}<p class="ftag">代表${s[6]}</p><h3>${s[5]} ${s[3]}</h3>${fEn(s[4], s[3], s[5])}<h4>🎯 可以試試</h4><ul><li>用${s[0]}的顏色畫一張卡片送給 ${pick} 月生日的人</li><li>去花店或公園找找${s[3]}，畫下它有幾片花瓣</li></ul></article>` + fHow('從哪裡來的？', '<p>誕生石是珠寶業整理出來的月份表，有些月份不只一種寶石。生日花是歐美的傳統，不同國家的表也不太一樣。</p>') + fFoot; };

/* ---------- 大運、流年、流月 ---------- */
const fT = (me, p, z) => FTE.ten(me, z ? FTE.HID[p.z][0] : p.g); // 干支對日主是哪一個十神（z：看地支的主氣）
const fRel = (me, g, nm) => { const a = FTE.elG(me), b = FTE.elG(g), d = FTE.md(b - a, 5), A = FEL[a][0], B = FEL[b][0], y = (me ^ g) & 1, w = [`兩個都是${A}`, `${A}生${B}，它是你生出來的`, `${A}剋${B}，是你管得住的`, `${B}剋${A}，它管得住你`, `${B}生${A}，它會照顧你`][d]; return `${nm}「${FTE.GAN[g]}」是${FYS[g % 2]}${B}，你的日主「${FTE.GAN[me]}」是${FYS[me % 2]}${A}：${w}；陰陽${y ? '不同' : '一樣'}，所以叫<b>${FTEN[FTE.ten(me, g)][0]}</b>。`; };
const fDt = ms => { const d = new Date(ms + 288e5); return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`; }, fNowY = () => FTE.yearOf(Date.now(), new Date().getFullYear()), fMonAt = ms => { const y = new Date(ms).getUTCFullYear(), Y = FTE.yearOf(ms, y); return [Y, FTE.flowMonths(Y).find(x => x.t0 <= ms && ms < x.t1)]; };
const fAge = q => Math.floor(q.a0) + '～' + (Math.floor(q.a0) + 9) + ' 歲';
function fNowRows() { // 大廳、總覽用的一行：現在是哪一段
  const r = fCalc(), me = r.bz.me, now = Date.now(), run = FTE.runAt(r.bz, now), y = fNowY(), M = fMonAt(now)[1], z = p => FTE.gzName(p) + ' ' + FTEN[fT(me, p)][2];
  return { run: run ? z(run.p) : r.bz.run ? r.bz.run.list[0].y0 + ' 年開始' : '點進來選排法', year: z(FTE.yearGz(y)), month: z(M.p) };
}
function fNowCard() {
  const n = fNowRows(), tx = { run: '十年的大背景', year: fNowY() + ' 年的主題', month: '這個月的主題' };
  return `<div class="fcard"><h3>⏳ 現在的你：大運、流年、流月</h3><p class="fsub">點一個，看它是什麼、怎麼算、你的是什麼意思。</p><div class="fnow">${FBZ.slice(1).map(x => `<button data-fv="${x[0]}"><i>${x[1]}</i><span><small>${x[2]}・${tx[x[0]]}</small><b>${n[x[0]]}</b></span><u>›</u></button>`).join('')}</div></div>`;
}
const fPickSex = w => `<div class="fcard fpick"><h3>要看${w}，先選一種排法</h3><p>古時候的規則，男生和女生數的方向不同，所以要先選。</p><div class="frow"><button class="fbtn" data-fa="sex:m">男生排法</button><button class="fbtn b2" data-fa="sex:f">女生排法</button></div></div>`;
const fThm = (t, lab) => `<div class="fthm"><i>${FTEN[t][1]}</i><div><small>${lab}</small><b>${FTEN[t][2]}</b><em>${FTEN[t][0]}</em></div></div>`;
const fDo = (k, acts) => `<div class="fcard fdo"><h3>✅ 可以做的三件小事</h3><p class="fsub">挑一件，做到就打勾。</p>${acts.slice(0, 3).map((a, i) => `<button data-fa="do:${k}:${i}" aria-pressed="${!!fPick[k + ':' + i]}"><i>${fPick[k + ':' + i] ? '✅' : '⬜'}</i>${a}</button>`).join('')}</div>`;
const fSec = (ic, t, sub, body) => `<div class="fcard"><h3>${ic} ${t}</h3><p class="fsub">${sub}</p>${body}</div>`;

/* 大運 */
let fRunI = null;
FVIEW.run = () => {
  let h = fBar('run') + fIntro('run'); if (!fMe) return h + fNeed(); const r = fCalc(), o = r.bz, ME = o.me; if (!o.run) return h + fPickSex('大運') + fFoot;
  const now = Date.now(), cur = o.run.list.indexOf(FTE.runAt(o, now)), i = fRunI == null ? Math.max(0, cur) : fRunI, q = o.run.list[i], t = fT(ME, q.p), t2 = fT(ME, q.p, 1), days = o.run.yrs * 3, kid = q.a0 < 15, yy = Math.floor(o.run.yrs), mm = Math.floor((o.run.yrs - yy) * 12), P0 = o.P[0], yang = P0.g % 2 === 0;
  h += `<div class="fcard"><h3>🧮 你的大運怎麼算出來？</h3><ol class="fstep"><li>你是<b>${FTE.gzName(P0)}年</b>出生，「${FTE.GAN[P0.g]}」是${yang ? '陽' : '陰'}年，用${fMe.sex === 'm' ? '男生' : '女生'}排法，所以<b>${o.run.fw ? '順排（往後數）' : '逆排（往前數）'}</b>。</li><li>從生日到${o.run.fw ? '下一個' : '上一個'}「節」有 <b>${days.toFixed(1)} 天</b>，三天算一歲，大約 <b>${yy ? yy + ' 歲' : ''}${mm ? (yy ? '又 ' : '') + mm + ' 個月' : yy ? '' : '不到 1 個月'}</b>開始第一個大運。</li><li>從月柱<b>${FTE.gzName(o.P[1])}</b>${o.run.fw ? '往後' : '往前'}一組一組數，每組十年：${o.run.list.slice(0, 4).map(x => FTE.gzName(x.p)).join(' → ')}…</li></ol>${fMe.noHour ? '<p class="ftip">⏰ 沒有出生時辰，開始的年紀可能差幾個月。</p>' : ''}</div>`;
  h += `<div class="fcard"><h3>我的大運時間表</h3><p class="fsub">點一段看說明。${cur < 0 ? `現在還沒開始第一個大運，${o.run.list[0].y0} 年開始。小時候先看月柱「${FTE.gzName(o.P[1])}」。` : '黃色是現在。'}</p><div class="frl">${o.run.list.map((x, k) => { const a = FTEN[fT(ME, x.p)]; return `<button data-fa="run:${k}" class="${k === cur ? 'now' : ''}" aria-pressed="${k === i}"><b>${FTE.gzName(x.p)}</b><span>${a[1]} ${a[2]}</span><small>${x.y0}～${x.y0 + 9}<br>${fAge(x)}</small></button>`; }).join('')}</div></div>`;
  const big = (tt, lab, g, nm) => `${fThm(tt, lab)}<p>${FTENX[tt][kid ? 2 : 3]}</p><p class="fsub">${fRel(ME, g, nm)}</p>`;
  h += `<article class="fcard"><h3>🛤️ ${FTE.gzName(q.p)}大運：${q.y0}～${q.y0 + 9} 年，${fAge(q)}${i === cur ? '（現在）' : ''}</h3>${big(t, `上面的字「${FTE.GAN[q.p.g]}」`, q.p.g, '天干')}${big(t2, `下面的字「${FTE.ZHI[q.p.z]}」`, FTE.HID[q.p.z][0], `地支「${FTE.ZHI[q.p.z]}」裡面主要的`)}${t === t2 ? '<p class="ftip">💡 上下兩個字是同一個主題，這十年會特別明顯。</p>' : ''}<h4>🎒 學習</h4><p>${FTEN[t][3]}</p><h4>💼 工作和生活</h4><p>${FTEN[t][4]}</p><p class="ftip">💡 ${FTEN[t][5]}；${FTEN[t2][5]}。</p></article>`;
  h += `<div class="fcard"><h3>這十年裡的每一個流年</h3><p class="fsub">點一年，看那一年的主題。</p><div class="fys">${Array.from({ length: 10 }, (_, k) => { const y = q.y0 + k, a = FTEN[fT(ME, FTE.yearGz(y))]; return `<button data-fa="goy:${y}" class="${y === fNowY() ? 'now' : ''}"><small>${y}</small><b>${FTE.gzName(FTE.yearGz(y))}</b><span>${a[1]}</span><small>${a[2]}</small></button>`; }).join('')}</div></div>`;
  return h + fDo('r' + i, [FTEN[t][6][0], FTEN[t][6][1], FTEN[t2][6][t === t2 ? 2 : 0]]) + fFoot;
};
/* 流年、流月 */
const fYr = (y, b) => `<div class="fyr"><button data-fa="wy:-1" aria-label="前一年"${y <= Math.max(b.y, 1921) ? ' disabled' : ''}>◀</button><b>${y} 年</b><button data-fa="wy:1" aria-label="後一年"${y >= 2099 ? ' disabled' : ''}>▶</button></div>`;
const fPn = p => `${FPAL[p.n][1]}「${FPAL[p.n][0]}」`, fHz = x => x.filter(q => q.p).map(q => q.h === '祿' ? `🍀 ${fPn(q.p)}比較順，可以多做一點。` : q.h === '忌' ? `🎯 ${fPn(q.p)}要多一點耐心，慢慢來。` : '').filter(Boolean).map(t => `<p>${t}</p>`).join('');
const fInitW = () => { if (!fW) fW = { y: fNowY(), m: new Date().getMonth() + 1 }; return fW; };
FVIEW.year = () => {
  let h = fBar('year') + fIntro('year'); if (!fMe) return h + fNeed(); const r = fCalc(), b = r.me, ME = r.bz.me, { y } = fInitW(), yp = FTE.yearGz(y), mid = Date.UTC(y, 6, 15), t = fT(ME, yp), t2 = fT(ME, yp, 1), run = FTE.runAt(r.bz, mid), rt = run && fT(ME, run.p), an = FANI[yp.z], py = FTE.yearNo(b.m, b.d, y), N = FNYEAR[py];
  h += `<div class="fcard fwhen">${fYr(y, b)}<div class="fys">${Array.from({ length: 5 }, (_, k) => { const Y = y - 2 + k, a = FTEN[fT(ME, FTE.yearGz(Y))]; return `<button data-fa="goy:${Y}" aria-pressed="${Y === y}" class="${Y === fNowY() ? 'now' : ''}"${Y < Math.max(b.y, 1921) || Y > 2099 ? ' disabled' : ''}><small>${Y}</small><b>${FTE.gzName(FTE.yearGz(Y))}</b><span>${a[1]}</span><small>${a[2]}</small></button>`; }).join('')}</div></div>`;
  h += `<article class="fcard"><h3>📅 ${y} ${FTE.gzName(yp)}年：你的主題是「${FTEN[t][2]}」</h3><p class="fsub">從 ${y} 年立春（${fDt(FTE.termMs(y, 1))}）到 ${y + 1} 年立春（${fDt(FTE.termMs(y + 1, 1))}）前。</p>${fThm(t, `天干「${FTE.GAN[yp.g]}」帶來的主題`)}<p>${FTENX[t][4]}</p><h4>🎒 學習</h4><p>${FTEN[t][3]}</p><h4>💼 工作和生活</h4><p>${FTEN[t][4]}</p><p class="ftip">💡 ${FTEN[t][5]}</p>${fThm(t2, `地支「${FTE.ZHI[yp.z]}」帶來的主題`)}<p>${t === t2 ? '跟上面是同一個主題，今年會特別明顯。' : FTENX[t2][4]}</p></article>`;
  h += `<div class="fcard"><h3>🧮 怎麼算出來的？</h3><p>${fRel(ME, yp.g, `${y} 年的天干`)}</p><p>${fRel(ME, FTE.HID[yp.z][0], `地支「${FTE.ZHI[yp.z]}」裡面主要的`)}</p></div>`;
  h += run ? fSec('🛤️', `放在大運裡一起看`, `${FTE.gzName(run.p)}大運，${run.y0}～${run.y0 + 9} 年`, `<p>這十年的大背景是「${FTEN[rt][2]}」，今年的天氣是「${FTEN[t][2]}」。${rt === t ? '兩個一樣，這個主題會更明顯，也更要記得休息和換換口味。' : `可以用「${FTEN[t][6][1]}」來幫忙這十年的功課。`}</p><button class="fln" data-fv="run">🛤️ 看大運</button>`) : fSec('🛤️', '放在大運裡一起看', '大運是十年的大背景', `<p>${r.bz.run ? `那一年還沒開始第一個大運，先看流年就好。` : '選好排法，就可以跟大運一起看。'}</p><button class="fln" data-fv="run">🛤️ 看大運</button>`);
  if (r.zw) { const zf = FTE.zwFlow(r.zw, y, 1); h += fSec('🌌', `紫微流年走到${fPn(zf.year)}`, `${FTE.gzName(yp)}年，看${FTE.ZHI[yp.z]}宮`, `<p>${FPAL[zf.year.n][3]}</p>${fHz(zf.yhua)}`); } else h += '<p class="fnote">⏰ 有出生時辰，才會多出紫微的流年。</p>';
  h += fSec(N[0], `靈數流年 ${py}：${N[1]}`, '九年一圈，從 1 到 9', `<div class="f9y">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<span class="${i === py ? 'on' : ''}">${FNYEAR[i][0]}<small>${i}</small></span>`).join('')}</div><p>${N[2]}。</p>`);
  h += fSec(an.e, `${an.n}年`, FTE.newYear(y).slice(1).join('/') + ' 農曆新年開始', `<p>${an === FANI[r.ani] ? '這是你的本命年，適合照顧自己、訂新目標。' : `這一年可以學學${an.n}：${an.desc}`}</p>`);
  h += `<div class="fcard"><h3>🗓️ 這一年的 12 個流月</h3><p class="fsub">點一個月，看那個月的主題。</p><div class="fys six">${FTE.flowMonths(y).map(x => { const a = FTEN[fT(ME, x.p)], d = new Date(x.t0 + 288e5), on = x.t0 <= Date.now() && Date.now() < x.t1; return `<button data-fa="gom:${d.getUTCFullYear()}:${d.getUTCMonth() + 1}" class="${on ? 'now' : ''}"><small>${fDt(x.t0)}起</small><b>${FTE.gzName(x.p)}</b><span>${a[1]}</span><small>${a[2]}</small></button>`; }).join('')}</div></div>`;
  return h + fDo('y' + y, [FTEN[t][6][0], FTEN[t2][6][t === t2 ? 2 : 1], N[3][0]]) + fFoot;
};
FVIEW.month = () => {
  let h = fBar('month') + fIntro('month'); if (!fMe) return h + fNeed(); const r = fCalc(), b = r.me, ME = r.bz.me; fInitW(); if (!fW.m) fW.m = new Date().getMonth() + 1; const { y, m } = fW, n = new Date(), isNow = y === n.getFullYear() && m === n.getMonth() + 1;
  const mid = isNow ? Date.now() : Date.UTC(y, m - 1, 20, 4), [Y, fm] = fMonAt(mid), yp = FTE.yearGz(Y), t = fT(ME, fm.p), t2 = fT(ME, fm.p, 1), ty = fT(ME, yp), dd = new Date(mid + 288e5), L = FTE.lunar(FTE.jdn(dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate())), sl = FTE.sunLon(mid), hs = FHOUSE[FTE.md(Math.floor(sl / 30) - r.sign, 12)], ss = FSIGN[Math.floor(sl / 30)], pm = FTE.monthNo(b.m, b.d, y, m), N = FNYEAR[pm];
  h += `<div class="fcard fwhen">${fYr(y, b)}<div class="fseg wrap" role="group">${Array.from({ length: 12 }, (_, i) => `<button data-fa="wm:${i + 1}" aria-pressed="${m === i + 1}">${i + 1} 月</button>`).join('')}</div></div>`;
  h += `<article class="fcard"><h3>🗓️ ${FTE.gzName(fm.p)}月：你的主題是「${FTEN[t][2]}」</h3><p class="fsub">${fDt(fm.t0)}～${fDt(fm.t1 - 864e5)}，${isNow ? '就是現在。' : ''}八字的月從節氣開始，所以不是從 1 號算。</p>${fThm(t, `天干「${FTE.GAN[fm.p.g]}」帶來的主題`)}<p>${FTENX[t][5]}</p><h4>🎒 學習</h4><p>${FTEN[t][3]}</p><h4>💼 工作和生活</h4><p>${FTEN[t][4]}</p><p class="ftip">💡 ${FTEN[t][5]}</p>${fThm(t2, `地支「${FTE.ZHI[fm.p.z]}」帶來的主題`)}<p>${t === t2 ? '跟上面是同一個主題，這個月會特別明顯。' : FTENX[t2][5]}</p></article>`;
  h += `<div class="fcard"><h3>🧮 怎麼算出來的？</h3><p>${fRel(ME, fm.p.g, '這個月的天干')}</p><p>${fRel(ME, FTE.HID[fm.p.z][0], `地支「${FTE.ZHI[fm.p.z]}」裡面主要的`)}</p></div>`;
  h += fSec('📅', '放在流年裡一起看', `${FTE.gzName(yp)}年`, `<p>今年的主題是「${FTEN[ty][2]}」，這個月是「${FTEN[t][2]}」。${ty === t ? '這個月是今年主題最明顯的時候。' : '先顧好這個月的小事，今年的事也會往前走。'}</p><button class="fln" data-fv="year">📅 看流年</button>`);
  if (r.zw && L) { const zf = FTE.zwFlow(r.zw, L.y, L.m); h += fSec('🌌', `紫微流月走到${fPn(zf.month)}`, `農曆 ${L.leap ? '閏' : ''}${L.m} 月`, `<p>${FPAL[zf.month.n][3]}</p>${fHz(zf.mhua)}`); }
  h += fSec(ss.e, `太陽照到你的${hs[1]}「${hs[0]}」`, `這時太陽在${ss.n}，從你的${FSIGN[r.sign].n}開始數`, `<p>${hs[2]}。</p>`) + fSec(N[0], `靈數流月 ${pm}：${N[1]}`, `${y} 年是你的 ${FTE.yearNo(b.m, b.d, y)} 號年，加上 ${m} 月`, `<p>${N[2]}。</p>`);
  return h + fDo('m' + y + '-' + m, [FTEN[t][6][m % 3], N[3][m % 3], hs[2].split('，')[0]]) + fFoot;
};

/* ---------- 點擊：在 window 就攔下來，不讓使用紀錄看到 ---------- */
function fGoTo(v) { if (v !== 'form') fSeen[fV.split(':')[0]] = 1; fV = v; $('say').hidden = true; fRender(); }
function fClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.fsay) { S.tap(); return teach({ e: d.fe, n: d.fz, en: d.fsay, sor: fSayKey(d.fsay) }); }
  if (d.fv) { S.tap(); if (d.fv === 'form') { fF = null; fEd = null; } fPal = 0; fRunI = null; if (typeof fpReset === 'function') fpReset(); return fGoTo(d.fv); }
  if (d.fs) { S.tap(); const [k, v] = d.fs.split(':'); fF[k] = v; return fRender(true); }
  if (d.fvo) { S.tap(); const [k, v] = d.fvo.split(':'); if (fVote[k] === +v) delete fVote[k]; else fVote[k] = +v; fSave(); return fRender(true); }
  if (d.fpal) { S.tap(); fPal = +d.fpal; return fRender(true); }
  if (d.fp) return fpClick(d.fp, b);
  if (!d.fa) return; const [a, x, y] = d.fa.split(':');
  if (a === 'go') return fSubmit(+x); if (a === 'demo') return fDemo(); if (fmClick(a, x)) return;
  if (a === 'forget' || a === 'mine') { S.ok(); fForget(); fF = null; if (a === 'forget') toast('All clear!|清掉了'); return fGoTo(a === 'mine' ? 'form' : 'hall'); }
  S.tap();
  if (a === 'try') { fTry = +x; fR = null; fPal = 0; return fRender(true); }
  if (a === 'stone') { fPick.stone = +x; return fRender(true); }
  if (a === 'sex') { fMe = Object.assign({}, fMe, { sex: x, f: Object.assign({}, fMe.f, { sex: x }) }); fR = null; fSave(); return fRender(true); }
  if (a === 'run') { fRunI = +x; return fRender(true); }
  if (a === 'goy') { fInitW(); fW.y = +x; return fGoTo('year'); } if (a === 'gom') { fW = { y: +x, m: +y }; return fGoTo('month'); }
  if (a === 'wy') { fW.y += +x; return fRender(true); } if (a === 'wm') { fW.m = +x; return fRender(true); }
  if (a === 'do') { const k = x + ':' + y; fPick[k] = !fPick[k]; if (fPick[k]) { S.win(); confetti(['✅', '⭐']); } return fRender(true); }
}
function fChange(e) { const t = e.target, d = t.dataset; if (!fF) return; if (d.ff) { fF[d.ff] = t.value; if (d.ff === 'h' || d.ff === 'y' || d.ff === 'm') { if (d.ff !== 'h') { const mx = fF.cal === 'lunar' ? 30 : fF.y && fF.m ? new Date(fF.y, fF.m, 0).getDate() : 31; if (+fF.d > mx) fF.d = ''; } fRender(true); } } if (d.fk) { fF[d.fk] = t.checked ? (d.fk === 'leap' ? 1 : true) : (d.fk === 'leap' ? 0 : false); } }
const fIn = e => e.target && e.target.closest && e.target.closest('#fate');
window.addEventListener('input', e => { if (fIn(e)) { e.stopPropagation(); const d = e.target.dataset; if (fF && d.fn) fF[d.fn] = e.target.value; if (d.fq) fP[d.fq] = e.target.value; } }, true);
window.addEventListener('click', e => { if (fIn(e)) { e.stopPropagation(); fClick(e); } }, true);
window.addEventListener('change', e => { if (fIn(e)) { e.stopPropagation(); fChange(e); } }, true);
