/* 【jobs/jobs.js】工作好好玩：大廳、努力之路、上一天班、下班後、興趣卡、謝謝牆、存檔 */
/* 存檔在 kg_world.jobs：{ d: { 職業: { p: 努力之路過幾關, n: 上過幾天班, s: 最多星星, at } }, f: { 職業: [4 個感覺 0～2] }, th: [[職業, 哪一句, 日期]], hw: { 職業: 1 }, en: { 英文: [中文, 圖] }, fit: 穿哪件制服 } */
/* 薪水：真的一個月 1,000 元 = 遊戲 1 金幣（JB[k].pay）。還沒走完努力之路是「見習生」，領一半；
   加上表現（每 3 顆星 1 金幣）和英文（第一次就選對，1 個 1 金幣，最多 8）。同一份工作一天只領一次 */
const JB_PAYMAX = 100, jbFull = k => Math.min(JB_PAYMAX, Math.round(JB[k].pay / 1000)), JB_ENMAX = 8; // 一天最多發 100 金幣，免得只玩薪水最高的
let jbS = null, jbView = 'hall', jbSrcOpen = false;
const jbSay = {}; // 要錄音的英文：代號 → 句子（tools 的錄音清單從 window.jbTest.say 拿）
const jbK = (k, en) => { jbSay['jb_' + k] = en; return `data-asay="jb_${k}" data-en="${esc(en)}"`; };
const jbHard = () => get('kg_jb_lv', 'easy') === 'hard';
const jbOf = w => { const J = w.jobs = w.jobs || {}; J.d = J.d || {}; J.f = J.f || {}; J.th = J.th || []; J.hw = J.hw || {}; J.en = J.en || {}; return J; };
const jbGet = () => jbOf(world());
const jbSet = fn => { const w = world(); fn(jbOf(w)); saveWorld(w); };
const jbToday = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const jbClock = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), n = String(m % 60).padStart(2, '0'); return (h < 5 ? '半夜 ' : h < 7 ? '清晨 ' : h < 12 ? '早上 ' : h < 18 ? '下午 ' : '晚上 ') + ((h + 11) % 12 + 1) + ':' + n; };
const jbMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
/* 中文朗讀：只有這台裝置有「台灣中文」的聲音才出現按鈕，沒有就不放（不用別種口音） */
const jbTwV = () => { try { return speechSynthesis.getVoices().find(v => /^zh[-_]TW/i.test(v.lang)) || null; } catch (e) { return null; } };
const jbZhBtn = t => (jbTwV() ? `<button class="jbzh" data-jbzh="${esc(t)}" aria-label="聽中文">👂<small>中文</small></button>` : '');
function jbZhSay(t, cb) { try { AU.pause(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF▶️]/gu, '')), v = jbTwV(); if (!v) return; u.voice = v; u.lang = 'zh-TW'; u.rate = .9; if (cb) u.onend = u.onerror = cb; window.__utz = u; speechSynthesis.speak(u); } catch (e) {} }
const jbHush = () => { try { AU.pause(); speechSynthesis.cancel(); } catch (e) {} }; // 離開時不要繼續念
const jbHear = (k, en) => `<button class="btn ghost small jbhear" ${jbK(k, en)} aria-label="Listen">🔊</button>`;
const jbTop = (t, back, r = '') => `<div class="jbtop"><button class="btn ghost small" data-jb="${back}">⬅️<span class="zh">${back === 'hall' ? '大廳' : back === 'quit' ? '離開' : '職缺'}</span></button><strong>${t}</strong>${r}</div>`;
const jbDone = (J, k) => (J.d[k] || {}).n > 0;

function openJobs(keep) { jbView = 'hall'; jbS = null; jbRender(keep); }
function jbRender(keep) {
  stopRide(); if (jbS) return;
  const V = { hall: jbHall, card: jbCardHtml, wall: jbWall, adult: jbAdult, words: jbWords, pay: jbPayHtml }[jbView];
  showPlace(`<div id="jbs">${V ? V() : (jbView.startsWith('ind:') ? jbInd(jbView.slice(4)) : jbView.startsWith('mix:') ? jbMixHtml(jbView.slice(4)) : jbJob(jbView))}</div>`, keep);
}
/* ---------- 大廳：產業 → 職缺 → 種類 ---------- */
const jbPlays = j => [j[5].play].concat((j[5].kinds || []).map(q => q[5])).filter(k => JB_ORDER.includes(k)); // 這個職缺現在可以上班的職業
const jbFind = k => { for (const I of JB_IND) for (const j of I[5]) if (jbPlays(j).includes(k)) return [I, j]; return null; };
let jbAllOn = false; // 「看全部的工作」有沒有打開
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('jball')) jbAllOn = e.target.open; }, true);
function jbPicks(J) { // 今天推薦 3 種：先放做到一半的，再放今天輪到、還沒做過的（每天不一樣）
  const N = JB_ORDER.length, d = jbToday().split('-').reduce((t, x) => t * 31 + +x, 7), half = JB_ORDER.filter(k => { const x = J.d[k]; return x && (x.p || 0) < 3 && (x.p || x.n); }).slice(0, 1), R = Array.from({ length: N }, (_, i) => JB_ORDER[(d + i * 17) % N]).filter((k, i, a) => a.indexOf(k) === i && !half.includes(k));
  return half.concat(R.filter(k => !jbDone(J, k)), R.filter(k => jbDone(J, k))).slice(0, 3);
}
function jbHall() {
  const J = jbGet(), n = JB_ORDER.filter(k => jbDone(J, k)).length, hard = jbHard(), fit = J.fit;
  const me = Object.assign({ hs: 0, shirt: '#ffd23f' }, fit && JB[fit] ? { fit } : {}, { face: n ? 'happy' : 'smile' });
  let h = placeHead('👷', '工作好好玩', 'Fun jobs', 'jb_hall'); jbSay.jb_hall = 'Fun jobs';
  h += `<div class="jbhero"><div>${jbManSvg(me)}</div><div><p><b>What do you want to be today?</b><span class="zb">今天想當什麼？去應徵、上班、領薪水！</span></p><div class="row">${jbHear('hero', 'What do you want to be today?')}${jbZhBtn('今天想當什麼？去應徵、上班、領薪水！')}</div>
    <div class="jbfits">${n ? `<button data-jbfit=""${fit ? '' : ' class="on"'} aria-label="便服">👕</button>` + JB_ORDER.filter(k => jbDone(J, k)).map(k => `<button data-jbfit="${k}"${fit === k ? ' class="on"' : ''} aria-label="${JB[k].zh}的制服">${JB[k].e}</button>`).join('') + '<small>換制服</small>' : '<small>🎽 上完一天班，就能得到制服</small>'}</div></div></div>`;
  h += `<div class="jblv" role="group" aria-label="難度"><button data-jblv="easy" aria-pressed="${!hard}">🌱 Easy <span class="zh">輕鬆</span></button><button data-jblv="hard" aria-pressed="${hard}">🔥 Hard <span class="zh">挑戰</span></button></div>`;
  h += `<h3 class="jbh">🏙️ All industries <span class="zh">先選產業，再看有哪些工作</span></h3><div class="jbinds">${JB_IND.map(I => { const P = I[5].flatMap(jbPlays), c = P.filter(k => jbDone(J, k)).length; return `<button data-jb="ind:${I[0]}" style="--c:${I[4]}">${c ? `<i>☀️ ${c}/${P.length}</i>` : ''}<b>${I[1]}</b><span>${esc(I[3])}</span><small>${I[2]}・${I[5].length} 種</small></button>`; }).join('')}</div>`;
  h += `<h3 class="jbh">📣 Today's jobs <span class="zh">今天推薦，馬上可以上班</span></h3><div class="jbcards">${jbPicks(J).map(k => jbCard(k, J)).join('')}</div>`;
  h += `<details class="jball"${jbAllOn ? ' open' : ''}><summary>👀 See all ${JB_ORDER.length} jobs <span class="zh">看全部的工作</span></summary><div class="jbcards">${JB_IND.flatMap(I => I[5].flatMap(jbPlays)).map(k => jbCard(k, J)).join('')}</div></details>`;
  h += `<div class="jbtwo"><button data-jb="card">🧭<b>My likes <span class="zb">我的興趣卡</span></b><small>${JB_ORDER.filter(k => J.f[k]).length}/${JB_ORDER.length}</small></button><button data-jb="wall">💌<b>Thank-you wall <span class="zb">謝謝牆</span></b><small>${J.th.length} 張</small></button><button data-jb="words">📒<b>Job English <span class="zb">工作英文本</span></b><small>${Object.keys(J.en).length} 個</small></button><button data-jb="pay">💰<b>Pay and effort <span class="zb">薪水和努力</span></b><small>比一比</small></button></div>`;
  return h + `<p style="text-align:center;margin:14px 0 0"><button class="btn ghost small" data-jb="adult">👨‍👩‍👧 給大人看：設計和資料來源</button></p>`;
}
function jbCard(k, J) { const D = JB[k], d = J.d[k] || {}, full = (d.p || 0) >= 3; return `<button class="jbcard" data-jb="job:${k}" style="--c:${D.c}"><span class="jbpic">${jbManSvg(JB_WHO[k])}</span><span class="jbinfo"><b>${D.e} ${esc(D.en)}</b><strong>${D.zh}</strong><small>${D.what}</small><span class="jbst"><i class="${full ? 'ok' : ''}">${full ? '🎖️ 正式員工' : '🔰 見習生'}</i><i>💰 ${full ? jbFull(k) : Math.round(jbFull(k) / 2)} 起</i>${d.n ? `<i class="ok">☀️ ${d.n} 天</i>` : ''}</span></span></button>`; }
/* 一個產業的職缺 */
function jbInd(id) {
  const I = JB_IND.find(x => x[0] === id), J = jbGet(); jbSay['jb_i_' + id] = I[3];
  let h = jbTop(`${I[1]} ${esc(I[3])} <span class="zh">${I[2]}</span>`, 'hall', `<button class="btn ghost small" data-asay="jb_i_${id}" data-en="${esc(I[3])}" aria-label="Listen">🔊</button>`) + `<p class="lead">Job openings<span class="zb">這個產業的職缺。點名字可以聽英文</span></p><div class="jbopen">`;
  h += I[5].map(j => {
    const [c, e, zh, en, w, o] = j, on = JB_ORDER.includes(o.play), kp = jbPlays(j).length, E = o.ep && EP_JOB[o.ep]; jbSay['jb_j_' + c] = en;
    let x = `<div class="jbjob${on || kp ? ' on' : ''}" style="--c:${I[4]}"><div class="jbjh"><b>${e}</b><button class="jbjn" data-asay="jb_j_${c}" data-en="${esc(en)}">${esc(en)} 🔊<span>${zh}</span></button>${on ? `<button class="btn small green" data-jb="job:${o.play}">應徵</button>` : kp ? '' : '<em>之後開放</em>'}</div><p>${w}</p>${on ? `<p class="jbneed">🎒 要準備：${JB[o.play].prep}</p><p class="jbneed">💰 ${JB[o.play].paySay}</p>` : E ? `<p class="jbneed">💰 平均一個月${epMoney(E[4])}（勞動部，所有年資平均）</p>` : ''}`;
    if (o.kinds) x += `<details class="jbkinds"${jbKinds === c || kp ? ' open' : ''}><summary>🔀 ${zh}有 ${o.kinds.length} 種，看看哪裡不一樣</summary>${o.kinds.map((q, i) => { const Q = q[4] && EP_JOB[q[4]]; jbSay[`jb_k_${c}_${i}`] = q[2]; return `<div><b>${q[0]}</b><button data-asay="jb_k_${c}_${i}" data-en="${esc(q[2])}">${esc(q[2])} 🔊<span>${q[1]}</span><small>${q[3]}${Q ? `<br>💰 平均一個月${epMoney(Q[4])}` : ''}</small></button>${JB_ORDER.includes(q[5]) ? `<button class="btn small green" data-jb="job:${q[5]}">應徵</button>` : kp ? '<em>之後開放</em>' : ''}</div>`; }).join('')}</details>${JB_MIX[c] ? `<button class="btn ghost small" data-jb="mix:${c}">🧩 Which one? <span class="zh">玩「哪一種${zh}？」</span></button>` : ''}`;
    if (o.go) x += `<button class="btn ghost small" data-jb="go:${o.go}">${o.go === 'tech' ? '🏭 去科技園區看他們怎麼工作' : '🏪 去「我的店」當老闆'}</button>`;
    return x + '</div>';
  }).join('') + '</div>';
  return h;
}
let jbKinds = '';
/* ---------- 一種職業 ---------- */
function jbJob(k) {
  const D = JB[k], J = jbGet(), d = J.d[k] || {}, p = d.p || 0, full = p >= 3; jbSay['jb_n_' + k] = D.en;
  let h = jbTop(`${D.e} ${esc(D.en)} <span class="zh">${D.zh}</span>`, 'hall', `<button class="btn ghost small" data-asay="jb_n_${k}" data-en="${esc(D.en)}" aria-label="Listen">🔊</button>`);
  h += `<div class="jbbanner" style="--c:${D.c}">${jbBg(D.bg, { day: 1 })}${jbManSvg(JB_WHO[k])}<span class="jbrank">${full ? '🎖️ 正式員工' : '🔰 見習生'}</span></div>`;
  h += `<div class="card jbabout"><p><b>${esc(D.whatEn)}</b><span class="zb">${D.what}。${D.help}</span></p><div class="row">${jbHear('w_' + k, D.whatEn)}${jbZhBtn(D.what + '。' + D.help)}<span class="jbwhen">⏰ ${D.when}</span></div></div>`;
  h += `<h3 class="jbh">☀️ Go to work <span class="zh">上一天班，領薪水</span></h3><button class="btn jbbig green" data-jb="play:day:0">🎒 Start my day <span class="zb">${d.n ? '再上一天班' : '今天開始上班！'}（薪水 ${full ? jbFull(k) : Math.round(jbFull(k) / 2)} 金幣起${d.at === jbToday() ? '，今天領過了' : ''}）</span></button>`;
  h += `<h3 class="jbh">🪜 Get ready <span class="zh">努力之路：變成正式員工</span></h3><p class="jbsub">${full ? '🎖️ 你已經是正式員工，領全薪！' : `見習生領一半的薪水。走完這 3 關，就能領全薪 ${jbFull(k)} 金幣。失敗沒關係，練習以後會變容易！`}</p><ol class="jbpath">${D.path.map((s, i) => `<li class="${i < p ? 'ok' : i === p ? 'now' : ''}"><button data-jb="play:path:${i}"${i > p ? ' disabled' : ''}><i>${i < p ? '✅' : i === p ? '▶️' : '🔒'}</i><span><b>${s.t}</b><small>${esc(s.en)}</small></span></button></li>`).join('')}</ol>`;
  if (J.f[k]) h += `<h3 class="jbh">💛 After work <span class="zh">下班後的想法</span></h3><div class="jbfeels">${D.feel.map((f, i) => { const v = (J.f[k] || [])[i]; return `<span>${f[0]} ${f[1]}<b>${v == null ? '' : (f[2][0] === '!' ? JB_TOUGH : JB_FACE)[v][0]}</b></span>`; }).join('')}</div>${J.hw[k] ? '<p class="jbhome ok">🏠 ✅ 回家任務完成了！</p>' : `<div class="jbhome"><p>🏠 <b>回家任務</b>：${D.home}</p>${jbBtn(`data-jb="hw:${k}"`, "✅ I did it! <span class=\"zh\">我做到了</span>", 'small')}</div>`}`;
  h += `<details class="scbox jbfacts"><summary>🔎 更認識這份工作（給想知道更多的你）</summary>${D.facts.map(f => `<p><b>${f[0]}</b>${f[1]}</p>`).join('')}<button class="btn ghost small" data-jb="path">🪜 去學校看「升學之路」</button></details>`;
  return h;
}
/* 薪水和努力比一比 */
function jbPayHtml() {
  const mx = Math.max(...JB_ORDER.map(k => JB[k].pay));
  return jbTop('💰 Pay and effort <span class="zh">薪水和努力</span>', 'hall') + `<p class="lead">每份工作的薪水不一樣，要準備的事也不一樣。<span class="zb">遊戲裡 1 金幣，等於真的 1,000 元，一天最多發 ${JB_PAYMAX} 金幣</span></p><div class="card">${JB_ORDER.map(k => `<div class="jbpay"><p>${JB[k].e} <b>${JB[k].zh}</b><span>${JB[k].prepE}</span></p><i><u style="width:${JB[k].pay / mx * 100}%;background:${JB[k].c}"></u></i><small>${JB[k].paySay}</small></div>`).join('')}</div><div class="card"><h4>💡 為什麼會不一樣？</h4><p class="why" style="margin:0">要讀多久、會不會危險、要不要半夜上班、有多少人會做，都會影響薪水。薪水比較多，不代表那個人比較重要。少了其中一種工作，大家的生活都會亂掉。</p></div>`;
}
/* 工作英文本 */
function jbWords() {
  const J = jbGet(), L = Object.entries(J.en); return jbTop('📒 Job English <span class="zh">工作英文本</span>', 'hall') + (L.length ? `<p class="lead">上班用過的英文，點一下再聽一次。<span class="zb">一共 ${L.length} 個</span></p><div class="jbwl">${L.map(([en, [zh, e]]) => `<button data-asay="${jbEk(en)}" data-en="${esc(en)}"><b>${e}</b><span>${esc(en)}<small>${zh}</small></span></button>`).join('')}</div>` : '<div class="card jbempty"><p>📒</p><p>還沒有英文。去上一天班，用過的英文就會自動記在這裡！</p></div>');
}
/* ---------- 玩一關 ---------- */
function jbStart(k, mode, i) { // mode：path 一次一關；day 從頭到尾 4 件事
  const D = JB[k]; jbS = { k, mode, i, e: 100, late: 0, stars: [], n: {}, tries: 0, en: {}, enOk: 0 };
  if (mode === 'day') jbS.i = 0; jbIntro();
}
const jbTask = () => JB[jbS.k][jbS.mode][jbS.i];
function jbHud(T) {
  if (jbS.mode === 'path') return `<div class="jbhud"><span>🪜 努力之路 ${jbS.i + 1} / 3</span></div>`;
  const e = Math.round(jbS.e); return `<div class="jbhud"><span>🕐 ${jbClock(jbMin(T.start) + jbS.late)}</span><span class="jben${e < 40 ? ' low' : ''}" aria-label="體力 ${e}">${e < 40 ? '🥵' : '💪'}<i><u style="width:${e}%"></u></i></span><span class="jbdots">${JB[jbS.k].day.map((_, j) => `<i class="${j < jbS.i ? 'ok' : j === jbS.i ? 'on' : ''}"></i>`).join('')}</span></div>`;
}
function jbIntro() {
  const T = jbTask(), D = JB[jbS.k], id = `t_${jbS.k}_${jbS.mode[0]}${jbS.i}`, path = jbS.mode === 'path'; jbSay['jb_' + id] = T.say;
  showPlace(`<div id="jbs" class="jbplay" style="--c:${D.c}">${jbTop(`${D.e} <span class="zh">${D.zh}</span>`, 'quit')}${jbHud(T)}
    <div class="jbsayb"><button class="btn ghost small" data-asay="jb_${id}" data-en="${esc(T.say)}" aria-label="Listen">🔊</button><p><small>${esc(T.say)}</small><b id="jbDo">${T.do}</b></p>${jbZhBtn(T.do)}</div>
    <div class="jbstage" id="jbStage"></div><div class="jbctl" id="jbCtl"></div>
    <div class="jbover" id="jbOver"><div class="card"><div class="jbbigman">${jbManSvg(Object.assign({}, JB_WHO[jbS.k], { face: !path && jbS.e < 40 ? 'tired' : 'happy' }))}</div><h3>${T.t}</h3><p class="en">${esc(T.en)}</p>${path ? `<p class="why">${T.why}</p>` : `<p class="why">🕐 ${jbClock(jbMin(T.start) + jbS.late)}${jbS.e < 40 ? '<br>🥵 體力快用完了，動作會變慢、比較容易出錯' : ''}</p>`}${jbBtn('data-jb="go"', '▶️ Start <span class="zb">開始</span>', 'jbbig')}</div></div></div>`);
  speak(T.say, 'jb_' + id);
}
function jbGo() {
  const T = jbTask(); $('jbOver').hidden = true; let ended = false; const el = $('jbStage'), ctl = $('jbCtl'), me = jbS;
  const G = me.G = { el, ctl, o: T, hard: jbHard(), tired: me.mode === 'day' ? Math.max(0, Math.min(1, (45 - me.e) / 45)) : 0, tries: me.tries, bad: window.__jbBad, word: (en, zh, e, first) => { me.en[en] = [zh, e]; if (first) me.enOk++; }, say: (t, hold) => { const d = $('jbDo'); if (d) { d.textContent = t; d.classList.remove('hi'); void d.offsetWidth; d.classList.add('hi'); } }, end: r => { if (ended || jbS !== me) return; ended = true; G.over = true; jbResult(r); } };
  JBG[T.g](G);
  jbTo('#jbs .jbhud'); // 手機：把上一頁那一列捲上去，按鈕才不會被下面的分頁擋住
}
const jbTo = q => { const e = document.querySelector(q), h = document.querySelector('header'); if (e) window.scrollTo(0, Math.max(0, scrollY + e.getBoundingClientRect().top - (h ? h.offsetHeight : 0) - 6)); };
function jbResult(r) {
  const T = jbTask(), D = JB[jbS.k], o = $('jbOver'), path = jbS.mode === 'path', st = r.stars || 0; jbS.G = null;
  if (r.fail) { // 失敗是努力的一部分：再練一次會變容易
    jbS.tries++; o.innerHTML = `<div class="card"><div class="jbbigman">${jbManSvg(Object.assign({}, JB_WHO[jbS.k], { fit: '', face: 'sad' }))}</div><h3>Not yet! <span class="zh">還沒成功</span></h3><p class="why">${r.msg}</p><p class="jbgrow">🌱 練習第 ${jbS.tries} 次：你變厲害了一點，下一次會比較容易</p>${jbBtn('data-jb="retry"', '💪 Practice again <span class="zb">再練一次</span>', 'jbbig')}</div>`; o.hidden = false; jbSay.jb_notyet = 'Not yet! Practice makes you better.'; jbTo('#jbOver .card'); return speak(jbSay.jb_notyet, 'jb_notyet');
  }
  for (const a in r.n || {}) jbS.n[a] = (jbS.n[a] || 0) + r.n[a]; jbS.stars.push(st); S.win(); if (st === 3) confetti(['⭐', '✨', D.e]);
  let btn, tip = path ? '' : `<p class="jbtip">💡 ${T.tip}</p>`;
  if (path) {
    jbSet(J => { const d = J.d[jbS.k] = J.d[jbS.k] || {}; d.p = Math.max(d.p || 0, jbS.i + 1); });
    btn = jbS.i < 2 ? jbBtn('data-jb="next"', '➡️ Next <span class="zb">下一關</span>', 'jbbig green') : jbBtn('data-jb="ready"', "🎒 I'm ready! <span class=\"zb\">變成正式員工了，去上班！</span>", 'jbbig green');
    if (jbS.tries) tip = `<p class="jbgrow">🌱 你練習了 ${jbS.tries} 次才成功，沒有放棄，最棒！</p>`;
  } else {
    jbS.e = Math.max(5, jbS.e - T.cost * (jbHard() ? 1.3 : 1.1)); const last = jbS.i === D.day.length - 1;
    btn = last ? jbBtn('data-jb="off"', '🏁 Go home <span class="zb">下班！</span>', 'jbbig green') : `<p class="jbrestq">現在體力 ${Math.round(jbS.e)}。要先休息一下嗎？</p><div class="row jbmid">${jbBtn('data-jb="rest"', '🪑 Rest <span class="zb">坐一下、喝水（晚 15 分鐘）</span>', 'blue')}${jbBtn('data-jb="next"', '➡️ Keep going <span class="zb">繼續工作</span>', 'green')}</div>`;
  }
  jbSay.jb_good = 'Good job!';
  o.innerHTML = `<div class="card"><div class="jbstars">${[1, 2, 3].map(x => `<i class="${x <= st ? 'on' : ''}">⭐</i>`).join('')}</div><h3>Good job! <span class="zh">${T.t}完成</span></h3><p class="why">${r.msg}</p>${tip}${btn}</div>`; o.hidden = false; jbTo('#jbOver .card'); speak('Good job!', 'jb_good');
}
/* ---------- 下班後 ---------- */
function jbOff() {
  const D = JB[jbS.k], J = jbGet(), old = jbDone(J, jbS.k), day = jbToday(), sum = jbS.stars.reduce((a, b) => a + b, 0), full = ((J.d[jbS.k] || {}).p || 0) >= 3, paid = (J.d[jbS.k] || {}).at === day;
  const slip = { full, base: full ? jbFull(jbS.k) : Math.round(jbFull(jbS.k) / 2), star: Math.floor(sum / 3), en: Math.min(JB_ENMAX, jbS.enOk), paid }, pay = paid ? 0 : slip.base + slip.star + slip.en;
  jbSet(x => { const d = x.d[jbS.k] = x.d[jbS.k] || {}; d.n = (d.n || 0) + 1; d.s = Math.max(d.s || 0, sum); d.at = day; if (!old) x.fit = jbS.k; for (const w in jbS.en) x.en[w] = jbS.en[w]; });
  if (pay) addLed('jobpay', { coin: pay }, jbS.k); try { kgEv(`工作好好玩：當了一天${D.zh}${pay ? ' 💰+' + pay : ''}`); } catch (e) {}
  jbS.off = { pay, first: !old, sum, slip }; jbS.f = []; jbS.step = 0; confetti([D.e, '🎉', '⭐']); jbAfter();
}
function jbAfter() {
  const k = jbS.k, D = JB[k], O = jbS.off, st = jbS.step; let h = '', en = '';
  if (st === 0) {
    en = 'Pay day! Here is your pay.'; const E = Object.entries(jbS.n), L = O.slip, r = (a, b, c = '') => `<div class="${c}"><span>${a}</span><b>${b}</b></div>`;
    h = `<h3>🏁 Pay day! Here is your pay. <span class="zb">下班了！現在是${jbClock(jbMin(D.off) + jbS.late)}，來領薪水</span></h3>
      <div class="jbslip"><p>🧾 PAY SLIP 薪水單 <small>${D.e} ${D.zh}・${jbToday()}</small></p>${r(`Base pay 基本薪水<small>${L.full ? '🎖️ 正式員工全薪' : `🔰 見習生領一半，走完努力之路就有 ${jbFull(k)}`}</small>`, '💰 ' + L.base)}${r(`Great work 工作表現<small>⭐ ${O.sum} 顆，每 3 顆 1 金幣</small>`, '+ ' + L.star)}${r(`English 說英文<small>第一次就選對 ${jbS.enOk} 個，最多算 ${JB_ENMAX} 個</small>`, '+ ' + L.en)}${r('Total 一共', '💰 ' + (L.base + L.star + L.en), 'tot')}${L.paid ? '<p class="pd">今天已經領過這份工作的薪水了，明天再來領。這次多練習，也很棒！</p>' : ''}</div>
      <p class="jbreal">💡 真的薪水：${D.paySay}。遊戲裡 1 金幣，等於 1,000 元。</p>
      <div class="jbsum">${E.map(([a, n]) => `<span><b>${n}</b>${a}</span>`).join('')}<span><b>${Math.round(jbS.e)}</b>剩下的體力</span></div>
      <p class="why">你玩了幾分鐘，真的${D.zh}要做好久，明天還要再來。${D.real}</p>${O.first ? `<p class="jbgot">🎽 得到${D.zh}的制服！</p>` : ''}${jbBtn('data-jb="after"', '➡️ Next <span class="zb">看看今天用的英文</span>', 'jbbig')}`;
  } else if (st === 1) {
    en = 'Look at all the English you used!'; const L = Object.entries(jbS.en);
    h = `<div class="jbrdr"><button class="jbrd" data-jbrd="1"></button></div><h3>📒 Look at all the English you used! <span class="zb">今天上班用了 ${L.length} 個英文，點一下再聽一次</span></h3><div class="jbwl">${L.slice(0, 24).map(([w, [zh, e]]) => `<button data-asay="${jbEk(w)}" data-en="${esc(w)}"><b>${e}</b><span>${esc(w)}<small>${zh}</small></span></button>`).join('')}</div>${jbBtn('data-jb="after"', '➡️ Next <span class="zb">想一想今天</span>', 'jbbig')}`;
  } else if (st === 2) {
    en = 'How did you feel?'; const n = jbS.f.filter(x => x != null).length;
    h = `<h3>💭 How did you feel? <span class="zb">你覺得怎麼樣？沒有對或錯，每個人都不一樣</span></h3>${D.feel.map((f, i) => { const T = f[2][0] === '!' ? JB_TOUGH : JB_FACE; return `<div class="jbrate${f[2][0] === '!' ? ' tough' : ''}"><p>${f[0]} ${f[1]}</p><div>${T.map((t, v) => `<button data-jbf="${i}:${v}" class="${jbS.f[i] === v ? 'on' : ''}"><b>${t[0]}</b><small>${t[1]}</small></button>`).join('')}</div></div>`; }).join('')}${jbBtn('data-jb="after"' + (n < 4 ? ' disabled' : ''), '➡️ Next <span class="zb">選好了</span>', 'jbbig')}`;
  } else if (st === 3) {
    en = 'Thank you for your hard work!';
    h = `<h3>💌 Say thank you <span class="zb">跟${D.zh}說謝謝</span></h3><div class="jbwithout"><b>${D.without[0]}</b><p><strong>如果沒有人做這份工作……</strong>${D.without[1]}</p></div><p class="why">${D.help}今天你知道他們有多努力了。選一張謝卡，貼到謝謝牆上：</p><div class="jbthx">${D.thanks.map((t, i) => `<button data-jbth="${i}">💌<span>${t}</span></button>`).join('')}</div>`;
  } else {
    en = 'See you next time!';
    h = `<h3>🏠 One thing to do at home <span class="zb">回家任務</span></h3><p class="jbmission">${D.home}</p><p class="why">真的做到了，回來這裡按「我做到了」，謝卡上會多一顆愛心 ❤️</p>${jbMini()}<div class="row jbmid">${jbBtn('data-jb="card"', '🧭 My likes <span class="zb">看我的興趣卡</span>', '')}${jbBtn('data-jb="hall"', '👷 More jobs <span class="zb">試別的工作</span>', 'green')}</div>`;
  }
  jbSay['jb_a' + st] = en; showPlace(`<div id="jbs" class="jbafter" style="--c:${D.c}"><div class="card">${h}</div></div>`, st === 2 && jbS.f.length > 0); if (st === 1) { if (jrOpen()) return; } if (!(st === 2 && jbS.f.length)) speak(en, 'jb_a' + st);
}
/* ---------- 今天用的英文：打開就自己從頭念到尾，右上角一顆按鈕（停／再念一次） ----------
   每一句都是點下去會播的那個錄音。按「停」以後，下次也先不念，再按一次又會自己念（存在 kg_jb_rd），跟易經學堂一樣 */
const JR = { on: null, i: 0, n: 0, url: '', t: 0, wait: 0, hand: 0 }; // on 要念的 [[哪一塊, 英文, 代號]]、i 念到第幾塊、n 第幾次念、url 正在播的檔、wait 手機不給出聲，等碰一下畫面、hand 自己在捲畫面
const jrBtn = () => document.querySelector('#jbs .jbrd'), jrAuto = () => get('kg_jb_rd', 1) !== 0;
const jrList = () => [[document.querySelector('#jbs h3'), jbSay.jb_a1, 'jb_a1']].concat([...document.querySelectorAll('#jbs .jbwl button')].map(b => [b, b.dataset.en, b.dataset.asay]));
function jrMark() { // 按鈕的字，還有正在念的那一塊（變黃色，在畫面外面就捲過去）
  const b = jrBtn(); if (!b) return; document.querySelectorAll('#jbs .jbnow').forEach(e => e.classList.remove('jbnow'));
  b.classList.toggle('on', !!JR.on); b.textContent = JR.on ? '⏹ 停' : jrAuto() ? '🔊 再念一次' : '🔊 念給我聽'; b.setAttribute('aria-label', JR.on ? '停止，先不要念' : '從頭念這一頁');
  if (!JR.on) return; const e = JR.on[JR.i][0]; e.classList.add('jbnow'); if (JR.hand) return;
  const r = e.getBoundingClientRect(), T = b.getBoundingClientRect().bottom + 8; if (r.top < T || r.bottom > innerHeight - 95) window.scrollBy({ top: r.top - T - 12, behavior: 'smooth' });
}
function jrStop() { if (JR.on) { if (AU.src === JR.url) AU.pause(); try { speechSynthesis.cancel(); } catch (e) {} } jrEnd(); }
function jrEnd() { JR.n++; clearTimeout(JR.t); JR.on = null; JR.wait = 0; jrMark(); }
function jrRun() { const L = jrList(); JR.n++; clearTimeout(JR.t); JR.on = L; JR.i = 0; JR.wait = 0; JR.hand = 0; try { speechSynthesis.cancel(); } catch (e) {} jrStep(); }
function jrStep() {
  const n = JR.n, [e, en, k] = JR.on[JR.i]; if (!e.offsetParent) return jrStop(); jrMark(); // 走出這一頁就停
  AU.pause(); AU.src = AUP.url[k] || ('audio/' + k + '.mp3'); JR.url = AU.src; AU.currentTime = 0;
  const p = AU.play(); if (p) p.catch(x => {
    if (n !== JR.n || (x && x.name === 'AbortError')) return; if (x && x.name === 'NotAllowedError') { jrEnd(); JR.wait = 1; return; }
    if (!ttsSpeak(en)) return jrNext(n); JR.t = setTimeout(() => jrNext(n), 3000 + en.length * 120); window.__utt.onend = window.__utt.onerror = () => jrNext(n); // 錄音載不下來：跟點一下一樣，改用備用的聲音，再往下念
  });
}
function jrNext(n) { if (n !== JR.n || !JR.on) return; clearTimeout(JR.t); JR.t = setTimeout(() => { if (n !== JR.n) return; if (++JR.i < JR.on.length) jrStep(); else jrEnd(); }, 450); }
function jrOpen() { JR.hand = 0; const h = document.querySelector('header'); $('jbs').style.setProperty('--jrh', (h && getComputedStyle(h).position === 'sticky' ? h.offsetHeight : 0) + 'px'); if (jrAuto()) { jrRun(); return true; } jrEnd(); return false; } // 先前按過停：只念標題，跟以前一樣
function jrClick() { const go = !JR.on; put('kg_jb_rd', go ? 1 : 0); if (go) jrRun(); else jrStop(); }
AU.addEventListener('ended', () => { if (JR.on && AU.src === JR.url) jrNext(JR.n); });
AU.addEventListener('timeupdate', () => { if (JR.on && AU.src === JR.url && !JR.on[JR.i][0].offsetParent) jrStop(); });
AU.addEventListener('play', () => { if (JR.on && AU.src !== JR.url) jrEnd(); }); // 別的聲音要播了，就讓它播
AU.addEventListener('pause', () => { if (JR.on && AU.src === JR.url && AU.paused && !AU.ended && AU.currentTime > 0) jrEnd(); }); // 來電話、鎖螢幕，被手機停掉
document.addEventListener('visibilitychange', () => { if (document.hidden && JR.on) jrStop(); });
window.addEventListener('kgrest', e => { if (e.detail && e.detail.resting) jrStop(); }); // 休息時間到了
for (const t of ['wheel', 'touchmove']) window.addEventListener(t, () => { JR.hand = 1; }, { passive: true }); // 自己在捲畫面，就不要搶
for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (JR.wait) setTimeout(() => { if (JR.wait && !JR.on && jrBtn() && jrBtn().offsetParent) jrRun(); }, 90); }); // 手機第一次碰畫面才給出聲
/* ---------- 興趣卡 ---------- */
function jbLikes(J) { // 每種感覺的平均（0～2），只看玩過的
  const a = {}, t = []; for (const k of JB_ORDER) (J.f[k] || []).forEach((v, i) => { if (v == null) return; const c = JB[k].feel[i][2]; if (c[0] === '!') t.push([c.slice(1), v]); else { a[c] = a[c] || [0, 0]; a[c][0] += v; a[c][1]++; } });
  return { a: Object.entries(a).map(([k, [s, n]]) => [k, s / n]).sort((x, y) => y[1] - x[1]), t };
}
function jbMini() { const L = jbLikes(jbGet()).a.filter(x => x[1] >= 1.5).slice(0, 3); return L.length ? `<p class="jbgrow">🧭 到現在為止，你最喜歡：${L.map(([k]) => JB_LIKE[k][0] + JB_LIKE[k][1]).join('、')}</p>` : ''; }
function jbCardHtml() {
  const J = jbGet(), L = jbLikes(J), n = JB_ORDER.filter(k => J.f[k]).length; let h = jbTop('🧭 My likes <span class="zh">我的興趣卡</span>', 'hall');
  if (!n) return h + '<div class="card jbempty"><p>🌱</p><p>還沒有上過班，卡片是空的。<br>去試一種工作，回來就會看到你喜歡什麼！</p></div>';
  h += `<p class="lead">這張卡會跟著你長大一直變。多試幾種工作，會更認識自己！<span class="zb">已經試了 ${n} / ${JB_ORDER.length} 種工作</span></p><div class="card"><h4>💛 我喜歡的感覺</h4>${L.a.map(([k, v]) => `<div class="jbbarl"><span>${JB_LIKE[k][0]} ${JB_LIKE[k][1]}<small>${JB_LIKE[k][2]}</small></span><i><u style="width:${12 + v * 44}%"></u></i><b>${JB_FACE[Math.round(v)][0]}</b></div>`).join('')}</div>`;
  h += `<div class="card"><h4>💪 工作辛苦的地方，我覺得……</h4>${L.t.map(([k, v]) => `<div class="jbtough"><span>${JB_BADGE[k][0]} ${JB_BADGE[k][1]}</span><b>${JB_TOUGH[v][0]} ${JB_TOUGH[v][1]}</b></div>`).join('')}<p class="jbsub">每一種工作都有辛苦的地方。知道自己比較能接受哪一種，也很重要。</p></div>`;
  const top = L.a.filter(x => x[1] >= 1.5).slice(0, 3), ids = [...new Set(top.flatMap(([k]) => JB_LIKE[k][3].slice(0, 3)))].filter(i => EP_JOB[i]).slice(0, 8), left = JB_ORDER.filter(k => !J.f[k]);
  if (ids.length) h += `<div class="card"><h4>🔭 這些工作，可能也有你喜歡的感覺</h4><div class="jbmore">${ids.map(i => { const E = EP_JOB[i]; return `<button data-say="${E[0]}" data-en="${esc(E[3])}" data-zh="${esc(E[2])}" data-e="${E[1]}"><b>${E[1]}</b>${E[2]}</button>`; }).join('')}</div><p class="jbsub">這不是考試結果，只是下一個可以去認識的方向。</p></div>`;
  if (left.length) h += `<p class="jbsub" style="text-align:center">還沒試過：${left.map(k => JB[k].e + JB[k].zh).join('、')}</p>`;
  return h;
}
/* ---------- 謝謝牆 ---------- */
function jbWall() {
  const J = jbGet(); let h = jbTop('💌 Thank-you wall <span class="zh">謝謝牆</span>', 'hall');
  h += '<p class="lead">每天的生活，都有好多人幫忙。這裡是你寫的謝卡。<span class="zb">做完回家任務，卡片上會有愛心</span></p>';
  return h + (J.th.length ? `<div class="jbnotes">${J.th.slice().reverse().map(([k, i, d], x) => (JB[k] ? `<div style="--c:${JB[k].c};--r:${[-2, 1.5, -1, 2][x % 4]}deg">${jbManSvg(Object.assign({}, JB_WHO[k], { face: 'happy' }))}<p>${JB[k].thanks[i] || ''}</p><small>給 ${JB[k].zh}・${d}${J.hw[k] ? ' ❤️' : ''}</small></div>` : '')).join('')}</div>` : '<div class="card jbempty"><p>💌</p><p>還沒有謝卡。上完一天班，就可以寫第一張！</p></div>');
}
/* ---------- 給大人看 ---------- */
function jbAdult() {
  return jbTop('👨‍👩‍👧 給大人看', 'hall') + `<div class="card jbad"><h4>想讓孩子得到什麼</h4><ul><li><b>上一天班：</b>先用見習生的身分去做。6、7 件真的會做的事，包括一次出狀況。體力會用完，累了就容易出錯，要自己決定什麼時候休息。</li><li><b>英文：</b>認工具、聽客人和病人說話、選一句回答，都是上班會用到的。挑戰模式會把中文收起來。</li><li><b>努力之路：</b>要領全薪，就要像真的一樣去學、去考。會失敗；練習越多次，關卡會變得越容易。</li><li><b>同一種職業有很多種：</b>老師、導遊、工程師、廚師、醫師都可以玩「哪一種？」，看看差在哪裡、要準備的有什麼不同。</li><li><b>下班後：</b>分開問「喜歡哪一部分」和「哪種辛苦能接受」，慢慢累積成興趣卡。它是聊天的開始，不是測驗結果。</li><li><b>珍惜：</b>看看沒有這份工作會怎樣，寫一張謝卡，再做一件真的回家任務。</li></ul><h4>我們守住的原則</h4><ul><li>每種工作一樣值得尊敬。薪水照台灣真的薪水比例，旁邊一起放「要準備什麼」，讓孩子看到努力和收入的關係，不拿來排高低。</li><li>同一份工作一天領一次薪水，金幣不會越刷越多。</li><li>不用「不讀書就會變成那樣」來嚇孩子。</li><li>護理師的關卡不出現藥名和劑量；遇到真的急事，請找大人和 119。</li></ul><h4>可以跟孩子聊的 3 個問題</h4><ul><li>今天哪一件事最累？如果每天都要做，你會怎麼照顧自己？</li><li>我們家今天用到了誰的工作？</li><li>如果你很想做這份工作，明天可以先練習什麼？</li></ul><details class="epsrc"${jbSrcOpen ? ' open' : ''}><summary>📎 資料來源（2026 年 12 月 24 日查證）</summary><ul>${JB_SRC.map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul><p>薪水、上班時間會因公司、縣市和年資不同；考試規定每年可能調整，請以主辦單位最新公告為準。遊戲把一天縮成幾分鐘，有些地方簡化了。</p></details></div>`;
}
/* ---------- 點擊 ---------- */
function jbClick(b) {
  const d = b.dataset;
  if (d.jbzh) { jbZhSay(d.jbzh); return true; }
  if (d.jbrd) { S.tap(); jrClick(); return true; }
  if (d.asay) { S.tap(); jrStop(); speak(d.en, d.asay); return true; }
  if (d.jblv) { S.tap(); put('kg_jb_lv', d.jblv); jbRender(true); return true; }
  if (d.jbfit != null) { S.tap(); jbSet(J => { J.fit = d.jbfit || ''; }); jbRender(true); return true; }
  if (d.jbf && jbS) { S.tap(); const [i, v] = d.jbf.split(':').map(Number); jbS.f[i] = v; jbAfter(); return true; }
  if (d.jbth != null && jbS) { const k = jbS.k; S.win(); confetti(['💌', '❤️', '✨']); jbSet(J => { J.th.push([k, +d.jbth, jbToday()]); if (J.th.length > 60) J.th = J.th.slice(-60); }); jbS.step = 4; jbAfter(); return true; }
  const c = d.jb; if (!c) return false; S.tap(); $('say').hidden = true; const [a, x, y] = c.split(':');
  if (a === 'hall') { jbS = null; jbView = 'hall'; jbRender(); return true; }
  if (a === 'job') { jbS = null; jbView = x; jbRender(); speak(JB[x].en, 'jb_n_' + x); return true; }
  if (['card', 'wall', 'adult', 'words', 'pay'].includes(a)) { jbS = null; jbView = a; jbRender(); return true; }
  if (a === 'ind') { jbS = null; jbView = c; jbRender(); const I = JB_IND.find(q => q[0] === x); speak(I[3], 'jb_i_' + x); return true; }
  if (a === 'mix') { jbS = null; jbMx = null; jbView = c; jbRender(); jbEn(jbMx.L[0][3]); return true; }
  if (a.startsWith('mix')) { jbMixAct(a, x); return true; }
  if (a === 'go') { if (x === 'tech') { tcSel = null; tcOrd = null; openTech(); return true; } if (x === 'biz') { bizView = 'home'; openBiz(); return true; } }
  if (a === 'path') { jbS = null; scTab = 'path'; openSchool(true); return true; }
  if (a === 'hw') { jbSet(J => { J.hw[x] = 1; }); S.win(); confetti(['🏠', '❤️', '⭐']); toast('Wonderful! Thank you!|太棒了！你讓今天變得更好了'); jbRender(true); return true; }
  if (a === 'play') { jbStart(jbView, x, +y); return true; }
  if (!jbS) return true;
  if (a === 'quit') { jbHush(); const k = jbS.k; if (jbS.mode === 'day' && jbS.i > 0) { dialog('<div class="big">🎒</div><p>Leave work now?<span class="zb">現在離開，今天上班的進度不會留下來喔</span></p>', [['🎒 Stay <span class="zh">繼續上班</span>', 'green'], ['Leave <span class="zh">離開</span>', 'ghost']]).then(r => { if (r === 1) { jbS = null; jbView = k; jbRender(); } }); return true; } jbS = null; jbView = k; jbRender(); return true; }
  if (a === 'go') { jbGo(); return true; }
  if (a === 'retry') { jbIntro(); return true; }
  if (a === 'ready') { const k = jbS.k; jbStart(k, 'day', 0); return true; }
  if (a === 'rest') { jbS.e = Math.min(100, jbS.e + 30); jbS.late += 15; jbS.i++; jbIntro(); return true; }
  if (a === 'next') { jbS.i++; jbS.tries = 0; jbIntro(); return true; }
  if (a === 'off') { jbOff(); return true; }
  if (a === 'after') { if (jbS.step === 2) { const k = jbS.k, f = jbS.f.slice(0, 4); jbSet(J => { J.f[k] = f; }); } jbS.step++; jbAfter(); return true; }
  return true;
}
$('placeView').addEventListener('click', e => { const b = e.target.closest('#jbs button'); if (!b || !(b.dataset.jb || b.dataset.jbf || b.dataset.jbth != null || b.dataset.jblv || b.dataset.jbfit != null || b.dataset.jbzh || b.dataset.jbrd || b.dataset.asay)) return; e.stopPropagation(); jbClick(b); }, true);
try { speechSynthesis.addEventListener('voiceschanged', () => { if (!jbS && $('jbs') && !$('placeView').hidden) jbRender(true); }); } catch (e) {}
window.openJobs = openJobs;
window.jbTest = { mx: () => jbMx, start: (k, m, i) => { jbStart(k, m, i); if (i) { jbS.i = i; jbIntro(); } }, st: () => jbS, JR, AU, G: () => jbS && jbS.G, ids: JB_ORDER, JB, solve: k => jbSolve(jbMapOf(k)), maps: Object.keys(JB_MAPS), say: () => { // 所有會念到的英文
    const E = en => (jbSay[jbEk(en)] = en);
    for (const k of JB_ORDER) { jbSay['jb_n_' + k] = JB[k].en; jbSay['jb_w_' + k] = JB[k].whatEn; for (const m of ['path', 'day']) JB[k][m].forEach((t, i) => { jbSay[`jb_t_${k}_${m[0]}${i}`] = t.say; (t.items || []).forEach(x => t.g === 'gear' && E(x[2])); (t.lines || []).forEach(L => { E(L[0]); L.slice(2).forEach(o => E(o[0])); }); (t.L || []).forEach(x => /[a-z]/i.test(x[2]) && E(x[2])); (t.E || []).forEach(E); if (JBG[t.g] && JBG[t.g].say) JBG[t.g].say(t).forEach(E); }); }
    for (const I of JB_IND) { jbSay['jb_i_' + I[0]] = I[3]; for (const j of I[5]) { jbSay['jb_j_' + j[0]] = j[3]; (j[5].kinds || []).forEach((q, i) => (jbSay[`jb_k_${j[0]}_${i}`] = q[2])); } }
    JB_TRASH.forEach(x => E(x[2])); JB_NEED.forEach(x => E(x[2])); JB_MEMO.concat(JB_GUEST).forEach(x => E(x[2])); JB_CLASS.forEach(x => E(x[0])); JB_SPELL.forEach(x => E(x[1])); JB_SPOT.forEach(x => { E(x[1]); E(x[4]); E(x[8]); }); Object.values(JB_MIX).flat().forEach(x => E(x[2])); Object.values(JB_FRAC).forEach(x => E(x[0])); for (let n = 4; n <= 12; n++) E(jbNumEn(n)); for (let n = 0; n <= 3; n++) E(jbMisEn(n)); Object.values(JB_STEPS).flat().forEach(x => E(x[2])); for (const k in JB_BREAD) { E(JB_BREAD[k][1]); for (const n of [1, 2, 3]) E(jbOrderEn(k, n)); } E('Thank you for your help!'); E('Thank you! It smells great!');
    Object.assign(jbSay, { jb_hall: 'Fun jobs', jb_hero: 'What do you want to be today?', jb_notyet: 'Not yet! Practice makes you better.', jb_good: 'Good job!', jb_a0: 'Pay day! Here is your pay.', jb_a1: 'Look at all the English you used!', jb_a2: 'How did you feel?', jb_a3: 'Thank you for your hard work!', jb_a4: 'See you next time!', jobs: 'Fun jobs' }); return jbSay; } };
{ const tc3 = window.townCheck; window.townCheck = () => { // 上線前檢查：地圖有位置、每一關都有玩法、程式關卡都走得到、感覺和工作代號都存在
  const r = tc3(), bad = r.problems;
  if (TOWN.indexOf('jobs') < 0 || TOWN.indexOf('jobs') >= TSLOT.length) bad.push('工作好好玩：小鎮地圖上沒有位置');
  for (const m of Object.keys(JB_MAPS)) if (!jbSolve(jbMapOf(m))) bad.push(`工作好好玩：程式關卡 ${m} 走不到`);
  for (const k of JB_ORDER) { const D = JB[k]; if (!D || !JB_WHO[k]) { bad.push(`工作好好玩：沒有 ${k}`); continue; } if (D.path.length !== 3 || D.day.length < 3) bad.push(`工作好好玩 ${D.zh}：關卡數不對`); for (const t of D.path.concat(D.day)) if (!JBG[t.g]) bad.push(`工作好好玩 ${D.zh}：沒有 ${t.g} 這種玩法`); for (const f of D.feel) if (f[2][0] === '!' ? !JB_BADGE[f[2].slice(1)] : !JB_LIKE[f[2]]) bad.push(`工作好好玩 ${D.zh}：沒有 ${f[2]} 這種感覺`); }
  for (const I of JB_IND) for (const j of I[5]) { if (j[5].play && !JB[j[5].play]) bad.push(`工作好好玩 ${j[2]}：沒有 ${j[5].play} 這種職業`); for (const e of [j[5].ep].concat((j[5].kinds || []).map(q => q[4]))) if (e && !EP_JOB[e]) bad.push(`工作好好玩 ${j[2]}：升學之路沒有 ${e}`); }
  for (const c in JB_MIX) { const j = jbMixJob(c); if (!j || j[1][5].kinds.length !== JB_MIX[c].length) bad.push(`工作好好玩 ${c}：「哪一種？」的題目和種類對不起來`); }
  for (const k of JB_ORDER) if (!jbFind(k)) bad.push(`工作好好玩 ${JB[k].zh}：沒有放進產業清單`);
  for (const [k, L] of Object.entries(JB_LIKE)) for (const i of L[3]) if (!EP_JOB[i]) bad.push(`工作好好玩 ${k}：升學之路沒有 ${i}`);
  r.sayKeys.push(...Object.keys(window.jbTest.say())); r.ok = !bad.length; return r; }; }
