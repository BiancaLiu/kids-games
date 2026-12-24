/* 【school/path.js】升學之路：畫面和點擊 */
/* ===== 學校：升學之路（畫面和點擊）===== */
let epSt = 'k', epBr = { h: 'gen', u: 'uni' }, epGrp = null, epQz = null, epPay = false;
const epMoney = n => n >= 10000 ? '約 ' + (Math.round(n / 1000) / 10) + ' 萬元' : n.toLocaleString() + ' 元';
const epKey = () => (EP_BR[epSt] ? epBr[epSt] : epSt);
function epChips(list, read) {
  return (read ? `<div class="row scra"><button class="btn small" id="scReadAll">🔊 Read all words<small class="zb">一鍵念全部單字</small></button></div>` : '')
    + `<div class="words scw">${list.map(x => `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${esc(x[1])}"><b>${x[1]}</b>${esc(x[3])}<small>${esc(x[2])}</small></button>`).join('')}</div>`;
}
function epJobsHtml(ids, title) {
  const max = 100000;
  return `<div class="epjobs">${title ? `<p class="eph5">${title}</p>` : ''}${ids.map(id => { const J = EP_JOB[id]; const w = Math.max(6, Math.min(100, J[4] / max * 100));
    return `<button class="epjob" data-say="${J[0]}" data-en="${esc(J[3])}" data-zh="${esc(J[2])}" data-e="${J[1]}"><b>${J[1]}</b><span class="epjn">${esc(J[2])}<small>${esc(J[3])}</small></span><span class="eppay">${epMoney(J[4])}<i style="width:${w}%"${J[4] > max ? ' class="over"' : ''}></i></span></button>`; }).join('')}</div>`;
}
const EP_PAYNOTE = '<p class="epnote">💡 這是每個月的全國平均，剛開始工作通常比較少。城市、公司和經驗不同，差很多。資料：勞動部 114 年職類別薪資調查（2025 年 7 月）。</p>';
function epStairs() {
  const i0 = EP_STAGES.findIndex(s => s[0] === epSt);
  return `<div class="epstairs" role="list">${EP_STAGES.map((s, i) => `<button role="listitem" class="epstep${s[0] === epSt ? ' on' : ''}${i < i0 ? ' past' : ''}" data-ep="${s[0]}" style="--h:${44 + i * 15}px;--c:${s[7]}" aria-label="${esc(s[2])} ${esc(s[3])}">${s[0] === epSt ? '<span class="epkid">🧒</span>' : ''}<b>${s[1]}</b><span>${EP_SHORT[s[0]]}</span></button>`).join('')}</div>`;
}
function epPayHtml() {
  const mx = 60000, mx2 = 120;
  return `<div class="scbox eppaybox"><h4>💰 Pay check <span class="zh">薪水比一比</span></h4>
    <p class="eph5">剛開始工作，一個月平均多少？</p>
    ${EP_START.map(([n, v]) => `<div class="epbar"><span>${n}</span><i style="width:${v / mx * 100}%"></i><b>${epMoney(v)}</b></div>`).join('')}
    <div class="epbar min"><span>2026 年最低工資</span><i style="width:${EP_MINWAGE / mx * 100}%"></i><b>${EP_MINWAGE.toLocaleString()} 元</b></div>
    <p class="epnote">資料：勞動部 114 年初任人員薪資統計（平均數）；最低工資是勞動部公告，每小時 196 元。</p>
    <p class="eph5">所有上班的人，一年薪水排中間的那一位（中位數）</p>
    ${EP_MEDIAN.map(([n, v]) => `<div class="epbar y"><span>${n}</span><i style="width:${v / mx2 * 100}%"></i><b>一年 ${v} 萬</b></div>`).join('')}
    <p class="epnote">資料：主計總處 114 年受僱員工全年總薪資（含獎金）。</p>
    <p class="epsay">🌈 平均來說，讀到越高的學位，薪水常常比較多；可是每個人都不一樣。很會修飛機的技師，平均一個月約 5.8 萬元，比很多大學畢業的工作還多。選自己喜歡、擅長、願意一直練習的路，最重要！</p></div>`;
}
function epQuizHtml() {
  if (!epQz) return `<div class="scbox"><h4>❓ Quiz <span class="zh">升學小測驗（答完 5 題，今天第一次 +5 金幣）</span></h4><button class="btn" id="epQzGo">❓ Start 開始</button></div>`;
  if (epQz.n >= epQz.qs.length) return `<div class="scbox"><h4>❓ Quiz <span class="zh">升學小測驗</span></h4><p class="scok">🎉 You got ${epQz.ok} of 5 right on the first try! <span class="zh">第一次就答對 ${epQz.ok} 題！</span></p><button class="btn ghost small" id="epQzGo">🔁 Again 再玩一次</button></div>`;
  const q = EP_QUIZ[epQz.qs[epQz.n]];
  return `<div class="scbox" id="epQzBox"><h4>❓ ${epQz.n + 1} / 5 <span class="zh">${esc(q[0])}</span></h4><div class="scopts">${q[1].map((o, i) => `<button class="btn ghost" data-epqa="${i}">${esc(o)}</button>`).join('')}</div></div>`;
}
function epHtml() {
  const S0 = EP_STAGES.find(s => s[0] === epSt), k = epKey(), I = EP_INFO[k], br = EP_BR[epSt], B = br && br.find(b => b[0] === k);
  const nm = B || [k, S0[1], S0[2], S0[3], S0[4]];
  let h = `<div class="schoolv epv"><h3 class="sch">🪜 School path <span class="zh">升學之路</span></h3>
    <p class="lead">Tap a step to see what you learn and how you go up.<span class="zb">點一階樓梯，看看學什麼、怎麼往上走。每一條路都很好，也可以以後再回來讀書！</span></p>${epStairs()}`;
  if (br) h += `<div class="epbr">${br.map(b => `<button class="${b[0] === k ? 'on' : ''}" data-epbr="${b[0]}"><b>${b[1]}</b>${esc(b[2])}<small>${esc(b[3])}</small></button>`).join('')}</div>`;
  h += `<div class="scbox epst" style="--c:${S0[7]}"><h4><button class="epname" data-say="${nm[4]}" data-en="${esc(nm[3])}" data-zh="${esc(nm[2])}" data-e="${nm[1]}">🔊</button> ${nm[1]} ${esc(nm[3])} <span class="zh">${esc(nm[2])}</span></h4>
    <p class="eptags"><span>🎂 ${S0[5]}</span><span>⏳ ${k === 'jc' ? '5 年' : k === 'tech' ? '四技 4 年、二技 2 年' : k === 'uni' ? '通常 4 年' : S0[6]}</span>${k === 'jc' ? '<span>📜 副學士</span>' : k === 'uni' || k === 'tech' ? '<span>📜 學士</span>' : k === 'm' ? '<span>📜 碩士</span>' : k === 'd' ? '<span>📜 博士</span>' : ''}</p>
    ${scLine('ep_s_' + k, I.say[0], I.say[1])}
    <ul class="eplist">${I.info.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  h += `<div class="scbox"><h4>📚 What you learn <span class="zh">學什麼</span></h4>${epChips(EP_SUBJ[k], true)}</div>`;
  h += `<div class="scbox"><h4>🪜 How to go up <span class="zh">怎麼往上走</span></h4><ol class="eplist epup">${I.up.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`;
  h += `<div class="scbox"><h4>🏫 Schools <span class="zh">學校例子（只是例子，不是排名）</span></h4><p class="epsch">${I.sch.map(x => `<span>${esc(x)}</span>`).join('')}</p></div>`;
  if (k === 'uni' || k === 'tech') {
    h += `<div class="scbox"><h4>🧭 18 groups of majors <span class="zh">18 個學群：點一個看看</span></h4><div class="epgrp">${EP_GROUPS.map(g => `<button class="${epGrp === g[0] ? 'on' : ''}" data-epg="${g[0]}"><b>${g[1]}</b>${esc(g[2])}<small>${esc(g[3])}</small></button>`).join('')}</div>`;
    const G = EP_GROUPS.find(g => g[0] === epGrp);
    if (G) h += `<div class="epgsel" id="epGrpBox"><p class="eph5">${G[1]} ${esc(G[2])}學群：可以讀 ${esc(G[4])}……</p>${epJobsHtml(G[5], '畢業可以做的工作（每月平均薪水）')}${EP_PAYNOTE}</div>`;
    h += '</div>';
  }
  if (EP_JOBS_AT[k]) h += `<div class="scbox"><h4>💼 Jobs <span class="zh">${k === 'm' || k === 'd' ? '讀完可以做的工作（例子）' : '畢業可以做的工作（例子）'}</span></h4>${epJobsHtml(EP_JOBS_AT[k])}${EP_PAYNOTE}</div>`;
  if (k === 'gen') h += `<div class="scbox"><h4>💼 Jobs <span class="zh">畢業以後</span></h4><p class="epsay">普通高中畢業的人，大多再讀大學或科技大學；也可以先工作，以後再回來讀書。</p><button class="btn ghost small" data-ep="u">🏛️ 去看大學的 18 學群和工作</button></div>`;
  if (k === 'e' || k === 'j' || k === 'k') h += `<div class="scbox"><h4>💼 Jobs <span class="zh">工作</span></h4><p class="epsay">現在最重要的工作就是：好好玩、好好學，找到自己喜歡的事！不管以後想當廚師、醫師、飛機修理師還是科學家，都從這裡開始。</p></div>`;
  h += epPay ? epPayHtml() : `<div class="scbox"><button class="btn ghost" id="epPayGo">💰 Pay check 薪水比一比</button></div>`;
  h += epQuizHtml();
  h += `<details class="scbox epsrc"><summary>📎 資料來源（給大人看；2026 年 12 月查證）</summary><ul>${EP_SRC.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul>
    <p>薪水是全國平均，會因城市、公司、年資不同而差很多。學校只是舉例，不是排名。入學規定每年可能調整，請以各考試單位最新公告為準。</p></details>`;
  return h + '</div>';
}
function epClick(t, d) {
  if (d.ep) { S.tap(); epSt = d.ep; epGrp = null; scRender(); const s = EP_STAGES.find(x => x[0] === epSt); const k = epKey(), B = EP_BR[epSt] && EP_BR[epSt].find(b => b[0] === k); speak(B ? B[3] : s[3], B ? B[4] : s[4]); return true; }
  if (d.epbr) { S.tap(); epBr[epSt] = d.epbr; epGrp = null; scRender(); const B = EP_BR[epSt].find(b => b[0] === d.epbr); speak(B[3], B[4]); return true; }
  if (d.epg) { S.tap(); epGrp = epGrp === d.epg ? null : d.epg; scRender(); const G = EP_GROUPS.find(g => g[0] === epGrp); if (G) { speak(G[3], 'ep_g_' + G[0]); const b = $('epGrpBox'); if (b) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } return true; }
  if (t.id === 'epPayGo') { S.tap(); epPay = true; scRender(); return true; }
  if (t.id === 'epQzGo') { S.tap(); epQz = { qs: shuffle(EP_QUIZ.map((_, i) => i)).slice(0, 5), n: 0, ok: 0, wrong: 0 }; scRender(); const b = $('epQzBox'); if (b) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return true; }
  if (d.epqa != null && d.epqa !== '' && epQz) {
    const q = EP_QUIZ[epQz.qs[epQz.n]]; if (!q) return true;
    if (+d.epqa === q[2]) {
      S.ok(); t.classList.add('right'); if (!epQz.wrong) epQz.ok++; epQz.n++; epQz.wrong = 0;
      if (epQz.n >= 5) { confetti(['🎓', '⭐', '🪙']); if (scDone('path_quiz', 5)) toast('Quiz done! +5 coins|測驗完成！+5 金幣'); else toast('Great job!|好棒！'); }
      setTimeout(() => { scRender(); const b = $('epQzBox'); if (b) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 500);
    } else { S.no(); epQz.wrong++; t.classList.add('bad'); t.disabled = true; }
    return true;
  }
  return false;
}
