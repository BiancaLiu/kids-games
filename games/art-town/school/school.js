/* 【school/school.js】學校：分頁、教室、作業、點擊 */
const scDay = () => { const d = get('kg_school', {}) || {}; const today = new Date().toDateString(); return d.day === today ? d : { day: today }; };
function scDone(k, coin, why) { const d = scDay(); if (d[k]) return false; d[k] = 1; put('kg_school', d); if (coin) addLed('school', { coin }, why || k); return true; }
// 句子的錄音代號
const scLineKey = (pre, i, j) => 'scl_' + pre + '_' + i + (j == null ? '' : '_' + j);
function scWordsHtml(list) {
  return `<div class="row scra"><button class="btn small" id="scReadAll">🔊 Read all words<small class="zb">一鍵念全部單字</small></button></div><div class="words scw">${list.map(x => `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${esc(scIcon(x[1], 48))}"><b>${scIcon(x[1], 36)}</b>${esc(x[3])}<small>${x[2]}</small></button>`).join('')}</div>`;
}
const scLine = (key, en, zh, cls) => `<button class="scline ${cls || ''}" data-line="${key}" data-en="${esc(en)}"><span>🔊</span> ${esc(en)}<small class="zb">${zh}</small></button>`;
// 場景：[代號, x, y, 大小]（代號是單字），人物：[人, x, 腳底 y, 高, 姿勢, 單字代號]
const SC_SCENE = {
  class: {
 bg: 'class',
 items: [
  ['sc_blackboard', 200, 62, 110],
  ['sc_chalk', 140, 112, 22],
  ['sc_beraser', 262, 112, 22],
  ['clock', 330, 40, 30],
  ['globe', 46, 120, 34],
  ['sc_bell', 362, 82, 22],
  ['sc_desk', 120, 196, 62],
  ['sc_desk', 220, 196, 62],
  ['sc_desk', 320, 196, 62],
  ['sc_textbook', 112, 172, 20],
  ['notebook', 212, 172, 20],
  ['pencil', 312, 172, 20],
  ['backpack', 368, 222, 28]
 ],
 ppl: [['teacher', 70, 186, 112, 'point', 'sc_teacher'], ['student', 120, 228, 62, 'up', 'sc_student'], ['student2', 220, 228, 62, '', 'sc_classmate'], ['student3', 320, 228, 62, '', 'sc_student']]
},
  homework: {
 bg: 'home',
 items: [['sc_desk', 200, 200, 120], ['sc_worksheet', 180, 152, 34], ['pencil', 224, 156, 26], ['sc_contactbook', 260, 156, 28], ['sc_eraser', 146, 160, 20], ['sc_sticker', 330, 60, 30], ['sc_score', 70, 60, 34]],
 ppl: [['student2', 110, 226, 96, 'hold', 'sc_student'], ['student', 330, 226, 90, '', 'sc_classmate']]
},
  play: {
 bg: 'play',
 items: [['slide', 70, 150, 64], ['swing', 180, 140, 56], ['seesaw', 290, 182, 50], ['sc_monkeybars', 360, 150, 60], ['sc_sandbox', 110, 222, 34], ['sc_hopscotch', 220, 226, 26], ['sc_fountain', 30, 214, 30], ['sc_flag', 210, 52, 30], ['sc_track', 330, 228, 34]],
 ppl: [['student', 160, 226, 70, 'cheer', 'run'], ['student2', 260, 226, 70, 'up', 'jump'], ['student3', 360, 226, 60, 'up', 'climb']]
},
  nurse: {
 bg: 'nurse',
 items: [
  ['bed', 320, 190, 70],
  ['sc_firstaid', 160, 140, 34],
  ['sc_icepack', 200, 140, 26],
  ['thermometer', 236, 140, 26],
  ['bandage', 272, 140, 26],
  ['sc_eyechart', 50, 70, 40],
  ['sc_heightchart', 30, 170, 40],
  ['sc_scale', 90, 214, 32],
  ['tissues', 236, 100, 26],
  ['sc_sanitizer', 200, 100, 26],
  ['sc_cottonball', 272, 100, 24]
 ],
 ppl: [['nurse', 150, 226, 104, 'hold', 'sc_nurse'], ['student', 250, 226, 72, '', 'sc_student']]
},
  courts: {
 bg: 'courts',
 items: [['sc_tenniscourt', 100, 74, 40], ['sc_racket', 150, 80, 30], ['sc_hoop', 300, 70, 52], ['basketball', 340, 104, 26], ['sc_net', 100, 170, 34], ['sc_volleyball', 150, 160, 26], ['sc_baseballfield', 300, 170, 54], ['sc_bat', 350, 190, 26], ['sc_glove', 254, 196, 24], ['sc_helmet', 254, 150, 24]],
 ppl: [['student', 60, 118, 54, 'hold', 'sc_tenniscourt'], ['student3', 250, 118, 54, 'up', 'sc_shoot'], ['student2', 60, 226, 54, 'up', 'sc_serve'], ['coach', 370, 236, 56, '', 'sc_coach']]
},
  lab: {
 bg: 'lab',
 items: [
  ['sc_microscope', 120, 140, 40],
  ['sc_testtube', 170, 140, 30],
  ['sc_beaker', 210, 140, 32],
  ['sc_magnet', 250, 140, 28],
  ['sc_battery', 290, 140, 26],
  ['sc_lightbulb', 330, 140, 28],
  ['goggles', 120, 96, 26],
  ['sc_labcoat', 360, 80, 36],
  ['sc_bean', 250, 100, 22],
  ['sc_leaf', 290, 100, 24],
  ['sc_vinegar', 210, 100, 26],
  ['sc_bakingsoda', 170, 100, 26]
 ],
 ppl: [['scientist', 60, 226, 110, 'point', 'sc_scientist'], ['student3', 230, 228, 68, 'hold', 'sc_student']]
},
  clean: { bg: 'clean', items: [], ppl: [['janitor', 46, 226, 90, 'hold', 'sc_student'], ['teacher', 96, 226, 100, 'point', 'sc_teacher']] },
  computer: {
 bg: 'pc',
 items: [['sc_computer', 110, 150, 46], ['sc_computer', 200, 150, 46], ['sc_laptop', 290, 150, 44], ['sc_keyboard', 110, 182, 26], ['sc_mouse', 140, 186, 20], ['headphones', 200, 116, 26], ['sc_printer', 360, 170, 36], ['robot', 360, 110, 30], ['sc_internet', 300, 60, 30]],
 ppl: [['teacher', 46, 226, 100, 'point', 'sc_teacher'], ['student', 200, 228, 62, '', 'sc_student']]
},
  gym: {
 bg: 'gym',
 items: [['sc_tabletennis', 100, 150, 46], ['sc_volleyball', 180, 120, 28], ['basketball', 220, 120, 28], ['jumprope', 260, 120, 28], ['frisbee', 300, 120, 28], ['sc_dodgeball', 340, 120, 26], ['sc_mat', 220, 214, 40], ['sc_whistle', 46, 100, 28]],
 ppl: [['coach', 46, 226, 100, '', 'sc_coach'], ['student2', 300, 226, 72, 'cheer', 'sc_warmup'], ['student', 360, 226, 72, 'up', 'sc_stretch']]
}
};
const SC_BG = {
  class: '<rect width="400" height="160" fill="#fff4d6"/><rect y="160" width="400" height="80" fill="#e8c48f"/><rect x="300" y="20" width="0" height="0"/><rect x="10" y="20" width="40" height="60" fill="#cfeeff" stroke="#c98d55" stroke-width="3"/>',
  home: '<rect width="400" height="170" fill="#e6f3ff"/><rect y="170" width="400" height="70" fill="#d9b98a"/><rect x="290" y="80" width="80" height="60" fill="#fff" stroke="#c98d55" stroke-width="3"/><path d="M300 96 h60 M300 110 h50 M300 124 h40" stroke="#bbb"/>',
  play: '<rect width="400" height="130" fill="#bfe6ff"/><circle cx="360" cy="34" r="18" fill="#ffd23f"/><rect y="130" width="400" height="110" fill="#8fd26a"/><path d="M0 238 H400" stroke="#6ab04c" stroke-width="4"/>',
  nurse: '<rect width="400" height="170" fill="#fdeef0"/><rect y="170" width="400" height="70" fill="#e9e2d6"/><rect x="140" y="152" width="150" height="8" fill="#c98d55"/><rect x="140" y="112" width="150" height="6" fill="#c98d55"/><path d="M360 20 h20 v20 h-20z" fill="#e5533d"/><path d="M366 26 h8 v8 h-8z" fill="#fff"/>',
  courts: '<rect width="400" height="240" fill="#7cc95b"/><rect x="20" y="20" width="170" height="100" fill="#3a9bd5" stroke="#fff" stroke-width="2"/><path d="M105 20 v100" stroke="#fff" stroke-width="2"/><rect x="210" y="20" width="170" height="100" fill="#e9a45c" stroke="#fff" stroke-width="2"/><circle cx="295" cy="120" r="20" fill="none" stroke="#fff" stroke-width="2"/><rect x="20" y="130" width="170" height="100" fill="#ffcf7a" stroke="#fff" stroke-width="2"/><path d="M105 130 v100" stroke="#fff" stroke-width="3"/><rect x="210" y="130" width="170" height="100" fill="#6ab04c" stroke="#fff" stroke-width="2"/>',
  lab: '<rect width="400" height="170" fill="#e8f3ff"/><rect y="170" width="400" height="70" fill="#cfd8e3"/><rect x="100" y="150" width="260" height="10" fill="#555"/><rect x="100" y="110" width="260" height="6" fill="#8e6a4a"/>',
  clean: '<rect width="400" height="160" fill="#eaf7ee"/><rect y="160" width="400" height="80" fill="#d7ccb9"/><path d="M0 200 H400 M0 220 H400 M100 160 V240 M200 160 V240 M300 160 V240" stroke="#c4b89f"/>',
  pc: '<rect width="400" height="160" fill="#efe8ff"/><rect y="160" width="400" height="80" fill="#cfc6e8"/><rect x="80" y="172" width="250" height="8" fill="#8e6a4a"/>',
  gym: '<rect width="400" height="160" fill="#fff0e0"/><rect y="160" width="400" height="80" fill="#e5b777"/><path d="M0 200 H400" stroke="#fff" stroke-width="3"/><rect x="160" y="100" width="200" height="6" fill="#8e6a4a"/>'
};
function scSceneSvg(a) {
  const S0 = SC_SCENE[a]; if (!S0) return ''; const W = SCHOOL[a][6];
  const nm = k => { const x = W.find(w => w[0] === k) || Object.values(SCHOOL).flatMap(s => s[6]).find(w => w[0] === k); return x; };
  let s = `<svg class="scsvg" viewBox="0 0 400 240" role="img" aria-label="${esc(SCHOOL[a][2])}">${SC_BG[S0.bg]}`;
  for (const [k, x, y, sz] of S0.items) { const w = nm(k); if (!w) continue; const e = w[1]; s += `<g class="sci" data-sk="${k}" tabindex="0">` + (e.startsWith('S:') ? `<svg x="${x - sz / 2}" y="${y - sz / 2}" width="${sz}" height="${sz}" viewBox="0 0 40 40">${SCI[e.slice(2)]}</svg>` : `<text x="${x}" y="${y + sz * .35}" font-size="${sz}" text-anchor="middle">${e}</text>`) + '</g>'; }
  if (a === 'clean') s += scCleanSvg();
  S0.ppl.forEach(([p, x, fy, h, pose, k], i) => { s += `<g class="sci scp" data-sk="${k}" data-pi="${i}" tabindex="0">${xPerson(x, fy, h, { ...PPL[p], pose })}</g>`; });
  return s + '<g id="scBub"></g></svg>';
}
function scCleanSvg() {
  const pos = { dust: [150, 200], spill: [250, 214], desk: [170, 120], toilet: [320, 150], trash: [360, 214], hands: [250, 100] }; let s = '<rect x="120" y="120" width="100" height="8" fill="#c98d55"/><rect x="130" y="128" width="6" height="40" fill="#8e6a4a"/><rect x="204" y="128" width="6" height="40" fill="#8e6a4a"/><rect x="225" y="80" width="50" height="40" fill="#cfeeff" stroke="#aaa"/>';
  for (const m of SC_MESS) { const [x, y] = pos[m[0]], done = scClean.includes(m[0]); s += `<g class="sci mess${done ? ' clean' : ''}" data-mess="${m[0]}" tabindex="0"><text x="${x}" y="${y + 12}" font-size="34" text-anchor="middle">${done ? '✨' : m[1]}</text>${done || m[0] === 'toilet' || m[0] === 'hands' || m[0] === 'trash' ? '' : `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#a0522d" stroke-dasharray="3 3" opacity=".5"/>`}${!done && m[0] === 'toilet' ? `<text x="${x + 18}" y="${y - 10}" font-size="16">💨</text>` : ''}${!done && m[0] === 'trash' ? `<text x="${x}" y="${y - 14}" font-size="16" text-anchor="middle">📦</text>` : ''}${!done && m[0] === 'hands' ? `<text x="${x}" y="${y - 22}" font-size="14" text-anchor="middle">🦠</text>` : ''}</g>`; }
  return s;
}
function scTabsHtml() {
  return `<div class="sctabs">${SC_TABS.map(t => { const A = t === 'library' ? ['📚', '單字圖書館', 'Word library'] : t === 'path' ? ['🪜', '升學之路', 'School path'] : SCHOOL[t]; return `<button class="${t === scTab ? 'on' : ''}" data-sctab="${t}"><b>${A[0]}</b>${esc(A[2])}<small class="zb">${A[1]}</small></button>`; }).join('')}</div>`;
}
function scBody() {
  if (scTab === 'path') return epHtml();
  if (scTab === 'library') return `<div class="schoolv">${schoolLibraryHtml()}</div>`;
  const A = SCHOOL[scTab]; let h = `<div class="schoolv"><h3 class="sch">${A[0]} ${esc(A[2])} <span class="zh">${A[1]}</span></h3><p class="lead">${esc(A[4])}<span class="zb">${A[5]}</span></p><div class="scscene">${scSceneSvg(scTab)}</div>`;
  h += tkHtml(tkSchoolCtx(scTab));
  if (scTab === 'homework') h += scHwHtml();
  if (scTab === 'nurse') h += `<div class="scbox"><h4>💬 Talk to the nurse <span class="zh">跟保健室阿姨說</span></h4><div class="scprob">${SC_NURSE.map((n, i) => `<button class="btn ghost small" data-nurse="${i}">${n[4]} ${esc(n[0])}<small class="zb">${n[1]}</small></button>`).join('')}</div><div id="scChat" class="scchat"></div></div>`;
  if (scTab === 'courts') h += `<div class="scbox"><h4>📣 How to play <span class="zh">怎麼玩</span></h4>${Object.entries(SC_COURT).map(([k, c]) => `<div class="sccard"><b>${c[0]} ${esc(c[1])} <span class="zh">${c[2]}</span></b>${c[3].map((l, j) => scLine(scLineKey('court', k, j), l[0], l[1])).join('')}</div>`).join('')}</div>`;
  if (scTab === 'lab') h += scLabHtml();
  if (scTab === 'clean') h += scCleanHtml();
  if (scTab === 'gym') h += `<div class="scbox"><h4>🏅 The PE teacher teaches <span class="zh">體育老師教你</span></h4><div class="scprob">${SC_GYM.map(g => `<button class="btn ghost small" data-gym="${g[0]}">${g[1]} ${esc(g[2])}<small class="zb">${g[3]}</small></button>`).join('')}</div><div id="scGym"></div></div>`;
  return h + scWordsHtml(A[6]) + '</div>';
}
function openSchool(keep) {
  showPlace(placeHead('🏫', '學校', 'School', 'school') + `<div id="schoolV">${scTabsHtml()}<div id="scBody">${scBody()}</div></div>`, keep);
}
function scRender() { raStop(); const b = $('scBody'); if (!b) return openSchool(true); b.innerHTML = scBody(); document.querySelectorAll('.sctabs button').forEach(x => x.classList.toggle('on', x.dataset.sctab === scTab)); }

// 一鍵念全部：一個一個念，念到的框起來
let raQ = null;
function raStop() { if (!raQ) return; clearTimeout(raQ.t); AU.onended = AU.onerror = null; raQ.list.forEach(b => b.classList.remove('on')); const bt = $(raQ.btn); if (bt) bt.innerHTML = raQ.label; raQ = null; scTalkOn = false; }
function raStart(list, btnId, label, each) {
  if (raQ) { raStop(); return; } if (!list.length) return;
  raQ = { list, i: -1, btn: btnId, label, t: 0 }; const bt = $(btnId); if (bt) bt.innerHTML = '⏹ Stop<small class="zb">停下來</small>';
  const next = () => {
    if (!raQ) return; if (raQ.i >= 0) raQ.list[raQ.i].classList.remove('on'); raQ.i++;
    if (raQ.i >= raQ.list.length) { const q = raQ; raStop(); if (q.fin) q.fin(); else if (q.done !== false) toast('All done! Great listening!|全部念完了！'); return; }
    const b = raQ.list[raQ.i]; b.classList.add('on'); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (each) each(b, raQ.i);
    let fired = false; const go = () => { if (fired || !raQ) return; fired = true; clearTimeout(raQ.t); AU.onended = AU.onerror = null; raQ.t = setTimeout(next, 450); };
    AU.onended = go; AU.onerror = go; raQ.t = setTimeout(go, 7000);
    speak(b.dataset.en, b.dataset.say || b.dataset.line);
  };
  next();
}
// 作業
function scHwPool() { return Object.values(SCHOOL).flatMap(s => s[6]).filter(w => !w[1].startsWith('P:') && !/ /.test(w[3]) && w[3].length <= 10); }
function scHwNew(kind) {
  const pool = scHwPool(), pick = []; while (pick.length < 5) { const w = pool[rnd(0, pool.length - 1)]; if (pick.every(x => x[3] !== w[3])) pick.push(w); }
  if (kind === 'w') scHw = { qs: pick.map(w => { const opts = [w]; while (opts.length < 3) { const o = pool[rnd(0, pool.length - 1)]; if (opts.every(x => x[3] !== o[3])) opts.push(o); } return { w, opts: opts.sort(() => Math.random() - .5) }; }), i: 0, ok: 0, wrong: 0 };
  else scSpk = { qs: pick, i: 0 };
}
function scHwHtml() {
  let h = '<div class="scbox"><h4>✏️ Writing homework <span class="zh">寫的作業：選出對的英文字</span></h4>';
  if (!scHw) h += `<button class="btn" id="scHwW">✏️ Start 開始寫</button>`;
  else if (scHw.i >= scHw.qs.length) h += `<p class="scok">🎉 You got ${scHw.ok} of 5 right! <span class="zh">答對 ${scHw.ok} 題！</span></p><button class="btn ghost small" id="scHwW">🔁 Again 再寫一次</button>`;
  else { const q = scHw.qs[scHw.i]; h += `<p class="schwq"><span class="big">${scIcon(q.w[1], 64)}</span><span>${scHw.i + 1} / 5 · ${q.w[2]}</span></p><div class="scopts">${q.opts.map(o => `<button class="btn ghost" data-hwpick="${o[0]}">${esc(o[3])}</button>`).join('')}</div>`; }
  h += '</div><div class="scbox"><h4>🗣️ Speaking homework <span class="zh">說的作業：聽一聽，大聲跟著說</span></h4>';
  if (!scSpk) h += `<button class="btn" id="scHwS">🗣️ Start 開始說</button>`;
  else if (scSpk.i >= scSpk.qs.length) h += `<p class="scok">🌟 You said all 5 words! <span class="zh">5 個字都說完了！</span></p><button class="btn ghost small" id="scHwS">🔁 Again 再說一次</button>`;
  else { const w = scSpk.qs[scSpk.i]; h += `<p class="schwq"><span class="big">${scIcon(w[1], 64)}</span><span><b class="scen">${esc(w[3])}</b> ${w[2]} · ${scSpk.i + 1} / 5</span></p><div class="scopts"><button class="btn ghost" id="scSpkHear" data-say="${w[0]}" data-en="${esc(w[3])}">🔊 Listen 聽</button>${scMic() ? '<button class="btn ghost" id="scSpkMic">🎤 Say it 我來說</button>' : ''}<button class="btn" id="scSpkOk">✅ I said it! 我說了</button></div><p id="scMicOut" class="zb"></p>`; }
  return h + '</div>';
}
const scMic = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
// 實驗室
function scLabHtml() {
  let h = `<div class="scbox"><h4>🧪 Experiments <span class="zh">做實驗（請大人陪你一起做）</span></h4><div class="scprob">${SC_EXP.map((x, i) => `<button class="btn ghost small${scExp && scExp.i === i ? ' on' : ''}" data-exp="${i}">${x[0]} ${esc(x[1])}<small class="zb">${x[2]} · ${x[3]}</small></button>`).join('')}</div>`;
  if (scExp) { const X = SC_EXP[scExp.i], st = X[4]; h += `<div class="scexp"><div class="scsteps">${st.slice(0, scExp.s + 1).map((p, j) => `<div class="scstep${j === scExp.s ? ' now' : ''}"><span class="big">${p[0]}</span>${scLine(scLineKey('exp', scExp.i, j), p[1], p[2])}</div>`).join('')}</div>${scExp.s < st.length - 1 ? '<button class="btn" id="scExpNext">➡️ Next step 下一步</button>' : '<p class="scok">🎉 Experiment done! <span class="zh">實驗完成！</span></p>'}</div>`; }
  return h + '</div>';
}
// 打掃
function scCleanHtml() {
  const W = SCHOOL.clean[6], f = k => W.find(w => w[0] === k);
  return `<div class="scbox"><h4>🧰 Pick a tool <span class="zh">選一樣工具</span></h4><div class="sctools">${SC_TOOLS.map(k => { const w = f(k); return `<button class="${scTool === k ? 'on' : ''}" data-tool="${k}"><b>${scIcon(w[1], 34)}</b>${esc(w[3])}<small>${w[2]}</small></button>`; }).join('')}</div><p class="zb">${scClean.length} / ${SC_MESS.length} clean 乾淨了</p>${scClean.length === SC_MESS.length ? '<button class="btn ghost small" id="scCleanAgain">🔁 Again 再打掃一次</button>' : ''}</div>`;
}
function scBubble(i, text) {
  const g = document.getElementById('scBub'), p = (SC_SCENE[scTab] || {}).ppl; if (!g || !p || !p[i]) return; const [, x, fy, h] = p[i], y = fy - h - 8, w = Math.min(230, 18 + text.length * 6.2), bx = Math.max(4, Math.min(396 - w, x - w / 2));
  g.innerHTML = text ? `<rect x="${bx}" y="${y - 26}" width="${w}" height="24" rx="10" fill="#fff" stroke="#8e6a4a"/><text x="${bx + w / 2}" y="${y - 9}" font-size="11" text-anchor="middle" font-weight="700">${esc(text)}</text>` : '';
}
function scWord(k) { return Object.values(SCHOOL).flatMap(s => s[6]).find(w => w[0] === k); }
function scTeach(k) { const w = scWord(k); if (!w) return; teach({ e: scIcon(w[1], 48), n: w[2], en: w[3], sor: w[0], withSor: true }); }
function schoolClick(e) {
  const root = e.target.closest('#schoolV'); if (!root) return false;
  const t = e.target.closest('button,[data-sk],[data-mess]'); if (!t) return true;
  if (t.id === 'placeBack') return false;
  const d = t.dataset;
  if (d.sctab) { S.tap(); scTab = d.sctab; scRender(); if (SCHOOL[scTab]) speak(SCHOOL[scTab][2], 'scw_' + scTab); else if (scTab === 'path') speak('School path', 'ep_tab'); return true; }
  if (scTab === 'path' && epClick(t, d)) return true;
  if (t.id === 'scReadAll') { raStart([...document.querySelectorAll('.schoolv .scw button')], 'scReadAll', '🔊 Read all words<small class="zb">一鍵念全部單字</small>'); return true; }
  if (t.id === 'scTalk') {
    if (raQ) { raStop(); scBubble(0, ''); return true; }
    const a = scTab, T = SC_TALK[a]; scTalkOn = true;
    raStart([...document.querySelectorAll('#scTalkLines .scline')], 'scTalk', scTalkLabel(a), (b, i) => { scBubble(0, ''); scBubble(T[i][0], scShort(T[i][1])); });
    if (raQ) raQ.fin = () => { scBubble(0, ''); if (scTab !== a) return; S.win(); toast('Great listening! Now try the quiz.|聽完了！來做小測驗。'); scQzNew(a); scQzShow(true); };
    return true;
  }
  if (t.id === 'scQzGo') { S.tap(); raStop(); scQzNew(scTab); scQzShow(true); return true; }
  if (d.qz != null && d.qz !== '' && scQz) {
    const q = scQz.qs[scQz.n], a = scQz.a; if (!q || a !== scTab) return true;
    if (+d.qz === q.i) { S.ok(); t.classList.add('good'); scQz.n++; if (scQz.n >= scQz.qs.length) { confetti(['🎯', '⭐', '🪙']); if (scDone('talk_' + a, 3)) toast('Quiz done! +3 coins|答對了！+3 金幣'); else toast('All right! Great job!|全部答對！好棒！'); setTimeout(() => scQzShow(false), 600); } else setTimeout(() => scQzShow(true), 600); }
    else { S.no(); t.classList.add('bad'); t.disabled = true; }
    return true;
  }
  if (d.mess) {
    const m = SC_MESS.find(x => x[0] === d.mess); if (!m || scClean.includes(m[0])) return true;
    if (!scTool) { S.no(); toast('Pick a tool first!|先選一樣工具！'); return true; }
    if (scTool !== m[2]) { S.no(); const w = scWord(m[2]); toast(`Try another tool. Hint: ${w[3]}|換一樣工具試試看，提示：${w[2]}`); return true; }
    S.ok(); scClean.push(m[0]); const w = scWord(m[3]); speak(w[3], w[0]); scTool = null; scRender();
    if (scClean.length === SC_MESS.length) { S.win(); confetti(['🧹', '✨', '🫧', '⭐']); if (scDone('clean', 5)) toast('So clean! +5 coins|好乾淨！+5 金幣'); else toast('So clean! Thank you!|好乾淨！謝謝你！'); }
    return true;
  }
  if (d.sk) { S.tap(); const g = t; g.classList.remove('bounce'); void g.getBoundingClientRect(); g.classList.add('bounce'); scTeach(d.sk); return true; }
  if (d.line) { S.tap(); raStop(); speak(d.en, d.line); t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 1500); return true; }
  if (d.say) { S.tap(); raStop(); teach({ e: d.e || '🔊', n: d.zh || '', en: d.en, sor: d.say, withSor: true }); return true; }
  if (t.id === 'scHwW') { S.tap(); scHwNew('w'); scRender(); return true; }
  if (d.hwpick) {
    const q = scHw.qs[scHw.i]; if (d.hwpick === q.w[0]) { S.ok(); speak(q.w[3], q.w[0]); if (!scHw.wrong) scHw.ok++; scHw.i++; scHw.wrong = 0; if (scHw.i >= 5) { confetti(['✏️', '⭐', '💯']); if (scDone('hww', 5)) toast('Homework done! +5 coins|作業寫完了！+5 金幣'); } setTimeout(scRender, 500); }
    else { S.no(); scHw.wrong++; t.classList.add('bad'); t.disabled = true; }
    return true;
  }
  if (t.id === 'scHwS') { S.tap(); scHwNew('s'); scRender(); setTimeout(() => { const w = scSpk.qs[0]; speak(w[3], w[0]); }, 300); return true; }
  if (t.id === 'scSpkOk') { S.ok(); scSpk.i++; if (scSpk.i >= 5) { confetti(['🗣️', '⭐', '🌟']); if (scDone('hws', 5)) toast('Great speaking! +5 coins|說得好棒！+5 金幣'); } scRender(); if (scSpk.i < 5) { const w = scSpk.qs[scSpk.i]; setTimeout(() => speak(w[3], w[0]), 300); } return true; }
  if (t.id === 'scSpkMic') {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, w = scSpk.qs[scSpk.i], out = $('scMicOut');
    try { const r = new R(); r.lang = 'en-US'; r.maxAlternatives = 3; out.textContent = '🎤 我在聽…'; r.onresult = ev => { const heard = [...ev.results[0]].map(a => a.transcript.toLowerCase()); const ok = heard.some(h => h.includes(w[3].toLowerCase().split(' ')[0])); out.textContent = ok ? `👍 I heard "${heard[0]}"! 說得很好！` : `我聽到 "${heard[0]}"，再試一次，或按「我說了」`; if (ok) S.ok(); }; r.onerror = () => { out.textContent = '聽不到，沒關係，說完按「我說了」就好'; }; r.start(); } catch (er) { out.textContent = '這台裝置不能用麥克風，說完按「我說了」就好'; }
    return true;
  }
  if (d.nurse) {
    S.tap(); raStop(); const i = +d.nurse, n = SC_NURSE[i], c = $('scChat');
    c.innerHTML = `<div class="scmsg kid">${scLine(scLineKey('nurse', i, 0), n[0], n[1], 'kid')}</div><div class="scmsg nurse"><span class="big">${n[4]}</span>${scLine(scLineKey('nurse', i, 1), n[2], n[3], 'tch')}</div>`;
    raStart([...c.querySelectorAll('.scline')], '', '', (b, j) => scBubble(j ? 0 : 1, j ? n[2].split('.')[0] + '.' : n[0])); raQ.done = false;
    return true;
  }
  if (d.gym) {
    S.tap(); raStop(); const g = SC_GYM.find(x => x[0] === d.gym), el = $('scGym'), k = SC_GYM.indexOf(g);
    el.innerHTML = `<div class="sccard"><b>${g[1]} ${esc(g[2])} <span class="zh">${g[3]}</span></b>${g[4].map((l, j) => scLine(scLineKey('gym', g[0], j), l[0], l[1], 'tch')).join('')}</div>`;
    raStart([...el.querySelectorAll('.scline')], '', '', (b, j) => scBubble(0, g[4][j][0].split(/[.!]/)[0] + '!')); raQ.done = false;
    return true;
  }
  if (d.exp != null && d.exp !== '') { S.tap(); raStop(); scExp = { i: +d.exp, s: 0 }; scRender(); const p = SC_EXP[scExp.i][4][0]; speak(p[1], scLineKey('exp', scExp.i, 0)); return true; }
  if (t.id === 'scExpNext') { S.tap(); const X = SC_EXP[scExp.i]; scExp.s++; scRender(); const p = X[4][scExp.s]; speak(p[1], scLineKey('exp', scExp.i, scExp.s)); if (scExp.s === X[4].length - 1) { S.win(); confetti([X[0], '✨', '🔬']); if (scDone('exp' + scExp.i, 2)) toast('Experiment done! +2 coins|實驗完成！+2 金幣'); } return true; }
  if (d.tool) { S.tap(); scTool = scTool === d.tool ? null : d.tool; const w = scWord(d.tool); if (scTool) speak(w[3], w[0]); scRender(); return true; }
  if (t.id === 'scCleanAgain') { S.tap(); scClean = []; scTool = null; scRender(); return true; }
  return false;
}
