/* 【school/data.js】學校：各教室的內容（課文、保健中心、球場、實驗、電腦、體育…） */
/* ===== 學校：教室、作業、操場、保健中心、球場、實驗室、打掃、電腦教室、體育室 ===== */
// 全身的人（自己畫的）：cx 中心、fy 腳底、h 身高
function xPerson(cx, fy, h, o) {
  o = o || {}; const u = h / 100, t = fy - h, f = n => n.toFixed(1), skin = o.skin || '#f6d2b0', hair = o.hair || '#3b2a20', shirt = o.shirt || '#4f8be8', pants = o.pants || '#2f3e66', shoe = o.shoe || '#5a3a2a';
  const sh = [cx - 13 * u, t + 29 * u], sh2 = [cx + 13 * u, t + 29 * u];
  const hand = o.pose === 'up' ? [cx + 16 * u, t + 2 * u] : o.pose === 'point' ? [cx + 33 * u, t + 26 * u] : o.pose === 'hold' ? [cx + 10 * u, t + 44 * u] : [cx + 17 * u, t + 56 * u];
  const hand2 = o.pose === 'cheer' ? [cx - 16 * u, t + 2 * u] : o.pose === 'hold' ? [cx - 10 * u, t + 44 * u] : [cx - 17 * u, t + 56 * u];
  const handR = o.pose === 'cheer' ? [cx + 16 * u, t + 2 * u] : hand;
  const arm = (a, b, c) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${c}" stroke-width="${f(7 * u)}" stroke-linecap="round"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="${f(3.8 * u)}" fill="${skin}"/>`;
  let s = `<ellipse cx="${f(cx)}" cy="${f(fy)}" rx="${f(16 * u)}" ry="${f(3 * u)}" fill="rgba(0,0,0,.15)"/>`;
  // 腳
  if (o.skirt) s += `<line x1="${f(cx - 6 * u)}" y1="${f(t + 66 * u)}" x2="${f(cx - 6 * u)}" y2="${f(fy - 4 * u)}" stroke="${skin}" stroke-width="${f(6 * u)}"/><line x1="${f(cx + 6 * u)}" y1="${f(t + 66 * u)}" x2="${f(cx + 6 * u)}" y2="${f(fy - 4 * u)}" stroke="${skin}" stroke-width="${f(6 * u)}"/>`;
  else s += `<line x1="${f(cx - 6 * u)}" y1="${f(t + 56 * u)}" x2="${f(cx - 6 * u)}" y2="${f(fy - 4 * u)}" stroke="${pants}" stroke-width="${f(8.5 * u)}" stroke-linecap="round"/><line x1="${f(cx + 6 * u)}" y1="${f(t + 56 * u)}" x2="${f(cx + 6 * u)}" y2="${f(fy - 4 * u)}" stroke="${pants}" stroke-width="${f(8.5 * u)}" stroke-linecap="round"/>`;
  s += `<ellipse cx="${f(cx - 7.5 * u)}" cy="${f(fy - 2.5 * u)}" rx="${f(6 * u)}" ry="${f(3 * u)}" fill="${shoe}"/><ellipse cx="${f(cx + 7.5 * u)}" cy="${f(fy - 2.5 * u)}" rx="${f(6 * u)}" ry="${f(3 * u)}" fill="${shoe}"/>`;
  // 身體
  if (o.coat) s += `<path d="M${f(cx - 14 * u)} ${f(t + 27 * u)} h${f(28 * u)} l${f(3 * u)} ${f(47 * u)} h${f(-34 * u)} z" fill="${o.coat}" stroke="#cfd6dd" stroke-width="${f(.8 * u)}"/>`;
  s += `<rect x="${f(cx - 13 * u)}" y="${f(t + 26 * u)}" width="${f(26 * u)}" height="${f(32 * u)}" rx="${f(6 * u)}" fill="${o.coat || shirt}"/>`;
  if (o.coat) s += `<path d="M${f(cx)} ${f(t + 27 * u)} v${f(30 * u)}" stroke="#cfd6dd" stroke-width="${f(1 * u)}"/><path d="M${f(cx - 5 * u)} ${f(t + 27 * u)} L${f(cx)} ${f(t + 36 * u)} L${f(cx + 5 * u)} ${f(t + 27 * u)}" fill="${shirt}"/>`;
  if (o.skirt) s += `<path d="M${f(cx - 13 * u)} ${f(t + 52 * u)} h${f(26 * u)} l${f(5 * u)} ${f(16 * u)} h${f(-36 * u)} z" fill="${o.skirt}"/>`;
  if (o.cross) s += `<rect x="${f(cx + 2 * u)}" y="${f(t + 33 * u)}" width="${f(8 * u)}" height="${f(2.6 * u)}" fill="#e5533d"/><rect x="${f(cx + 4.7 * u)}" y="${f(t + 30.3 * u)}" width="${f(2.6 * u)}" height="${f(8 * u)}" fill="#e5533d"/>`;
  if (o.whistle) s += `<path d="M${f(cx - 6 * u)} ${f(t + 26 * u)} L${f(cx)} ${f(t + 40 * u)} L${f(cx + 6 * u)} ${f(t + 26 * u)}" fill="none" stroke="#e5533d" stroke-width="${f(1.2 * u)}"/><rect x="${f(cx - 2.5 * u)}" y="${f(t + 39 * u)}" width="${f(6 * u)}" height="${f(3.5 * u)}" rx="${f(1.5 * u)}" fill="#c0c6cc"/>`;
  s += arm(sh2, handR, o.coat || shirt) + arm(sh, hand2, o.coat || shirt);
  if (o.holding) s += `<text x="${f(handR[0])}" y="${f(handR[1] + 4 * u)}" font-size="${f(15 * u)}" text-anchor="middle">${o.holding}</text>`;
  // 頭
  s += `<rect x="${f(cx - 3.5 * u)}" y="${f(t + 21 * u)}" width="${f(7 * u)}" height="${f(6 * u)}" fill="${skin}"/>`;
  if (o.long) s += `<path d="M${f(cx - 12 * u)} ${f(t + 12 * u)} Q${f(cx - 15 * u)} ${f(t + 32 * u)} ${f(cx - 9 * u)} ${f(t + 34 * u)} H${f(cx + 9 * u)} Q${f(cx + 15 * u)} ${f(t + 32 * u)} ${f(cx + 12 * u)} ${f(t + 12 * u)} Z" fill="${hair}"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(t + 13 * u)}" r="${f(11 * u)}" fill="${skin}"/>`;
  s += `<path d="M${f(cx - 11.5 * u)} ${f(t + 13 * u)} Q${f(cx - 11 * u)} ${f(t)} ${f(cx)} ${f(t + 1 * u)} Q${f(cx + 11 * u)} ${f(t)} ${f(cx + 11.5 * u)} ${f(t + 13 * u)} Q${f(cx + 6 * u)} ${f(t + 6 * u)} ${f(cx - 11.5 * u)} ${f(t + 13 * u)} Z" fill="${hair}"/>`;
  if (o.bun) s += `<circle cx="${f(cx)}" cy="${f(t - 1 * u)}" r="${f(5 * u)}" fill="${hair}"/>`;
  if (o.cap) s += `<path d="M${f(cx - 9 * u)} ${f(t + 3 * u)} h${f(18 * u)} l${f(-2 * u)} ${f(-6 * u)} h${f(-14 * u)} z" fill="#fff" stroke="#e0e0e0" stroke-width="${f(.6 * u)}"/><rect x="${f(cx - 1 * u)}" y="${f(t - 2 * u)}" width="${f(2 * u)}" height="${f(4.5 * u)}" fill="#e5533d"/><rect x="${f(cx - 2.2 * u)}" y="${f(t - .8 * u)}" width="${f(4.4 * u)}" height="${f(2 * u)}" fill="#e5533d"/>`;
  s += `<circle cx="${f(cx - 4 * u)}" cy="${f(t + 13 * u)}" r="${f(1.4 * u)}" fill="#2b2620"/><circle cx="${f(cx + 4 * u)}" cy="${f(t + 13 * u)}" r="${f(1.4 * u)}" fill="#2b2620"/><path d="M${f(cx - 3.5 * u)} ${f(t + 17 * u)} Q${f(cx)} ${f(t + 20 * u)} ${f(cx + 3.5 * u)} ${f(t + 17 * u)}" stroke="#a0522d" stroke-width="${f(1.1 * u)}" fill="none" stroke-linecap="round"/>`;
  if (o.glasses) s += `<g fill="none" stroke="#333" stroke-width="${f(.9 * u)}"><circle cx="${f(cx - 4 * u)}" cy="${f(t + 13 * u)}" r="${f(3.3 * u)}"/><circle cx="${f(cx + 4 * u)}" cy="${f(t + 13 * u)}" r="${f(3.3 * u)}"/><path d="M${f(cx - .7 * u)} ${f(t + 13 * u)} h${f(1.4 * u)}"/></g>`;
  if (o.goggles) s += `<rect x="${f(cx - 9 * u)}" y="${f(t + 9.5 * u)}" width="${f(18 * u)}" height="${f(7 * u)}" rx="${f(3 * u)}" fill="rgba(120,200,255,.55)" stroke="#5b8def" stroke-width="${f(1 * u)}"/>`;
  return s;
}
const PPL = {
  teacher: { shirt: '#7a5cc7', skirt: '#2f3e66', long: true, hair: '#4a2f1f', glasses: true, shoe: '#333' },
  student: { shirt: '#ffb020', pants: '#3a6bd1', hair: '#222' },
  student2: { shirt: '#ff7aa8', skirt: '#3a6bd1', long: true, hair: '#3b2a20' },
  student3: { shirt: '#3cb44b', pants: '#555', hair: '#6b3f22' },
  nurse: { shirt: '#ffffff', skirt: '#ffffff', cap: true, cross: true, hair: '#2b2620', bun: true, shoe: '#ddd' },
  coach: { shirt: '#e5533d', pants: '#222', whistle: true, hair: '#111' },
  scientist: { shirt: '#5b8def', pants: '#444', coat: '#ffffff', goggles: true, hair: '#555' },
  janitor: { shirt: '#3a9bd5', pants: '#3a9bd5', hair: '#333' }
};
const pplSvg = (k, w, h, pose) => `<svg viewBox="0 0 50 104" width="${w}" height="${h}" aria-hidden="true">${xPerson(25, 102, 98, { ...PPL[k], pose })}</svg>`;
// 沒有合適表情符號的東西，自己畫小圖（40×40）
const SCI = {
  desk: '<rect x="4" y="14" width="32" height="5" rx="1" fill="#c98d55"/><rect x="6" y="19" width="4" height="16" fill="#8e6a4a"/><rect x="30" y="19" width="4" height="16" fill="#8e6a4a"/><rect x="10" y="20" width="20" height="8" fill="#b07a48"/>',
  board: '<rect x="2" y="6" width="36" height="24" rx="2" fill="#2f6b4f" stroke="#8e6a4a" stroke-width="3"/><path d="M8 14 h12 M8 20 h18" stroke="#fff" stroke-width="1.5"/><rect x="8" y="31" width="24" height="3" fill="#8e6a4a"/>',
  chalk: '<rect x="8" y="17" width="24" height="6" rx="2" fill="#fff" stroke="#bbb" transform="rotate(-25 20 20)"/><rect x="10" y="24" width="20" height="5" rx="2" fill="#ffd23f" stroke="#c9a000" transform="rotate(-10 20 26)"/>',
  beraser: '<rect x="6" y="14" width="28" height="9" rx="2" fill="#5b8def"/><rect x="6" y="23" width="28" height="5" fill="#666"/>',
  monkeybars: '<path d="M6 36 V8 M34 36 V8" stroke="#e5533d" stroke-width="3"/><path d="M6 9 H34" stroke="#e5533d" stroke-width="3"/><path d="M11 9 v-4 M17 9 v-4 M23 9 v-4 M29 9 v-4" stroke="#ffb020" stroke-width="2.5"/><path d="M6 5 H34" stroke="#ffb020" stroke-width="2.5"/>',
  hoop: '<rect x="18" y="14" width="4" height="24" fill="#888"/><rect x="8" y="2" width="24" height="15" rx="1" fill="#fff" stroke="#e5533d" stroke-width="2"/><ellipse cx="20" cy="17" rx="7" ry="2" fill="none" stroke="#ff7a00" stroke-width="2"/><path d="M14 18 L16 25 H24 L26 18" fill="none" stroke="#ccc"/>',
  dustpan: '<path d="M6 18 h20 l6 14 h-32 z" fill="#3cb44b"/><rect x="24" y="8" width="4" height="12" rx="2" fill="#2a8a3a" transform="rotate(30 26 14)"/>',
  mop: '<rect x="19" y="2" width="3" height="26" fill="#c98d55"/><path d="M10 28 h20 l2 8 h-24 z" fill="#ddd"/><path d="M11 36 v3 M15 36 v3 M19 36 v3 M23 36 v3 M27 36 v3" stroke="#ccc" stroke-width="2"/>',
  tbrush: '<rect x="18" y="2" width="4" height="24" rx="2" fill="#5b8def"/><ellipse cx="20" cy="31" rx="8" ry="6" fill="#ffffff" stroke="#aaa"/><path d="M13 31 h14 M14 28 h12 M14 34 h12" stroke="#bbb"/>',
  beaker: '<path d="M11 6 h18 v4 h-2 v18 a7 7 0 0 1 -7 7 h0 a7 7 0 0 1 -7 -7 v-18 h-2 z" fill="rgba(200,230,255,.7)" stroke="#5b8def" stroke-width="1.5"/><path d="M13 22 h14 v6 a6 6 0 0 1 -14 0 z" fill="#3cb44b" opacity=".8"/>',
  whistle: '<rect x="8" y="16" width="18" height="12" rx="6" fill="#c0c6cc" stroke="#888"/><rect x="24" y="17" width="10" height="5" fill="#c0c6cc" stroke="#888"/><circle cx="14" cy="22" r="2.5" fill="#888"/><path d="M8 20 Q2 10 12 6" stroke="#e5533d" stroke-width="2" fill="none"/>',
  racket: '<ellipse cx="17" cy="15" rx="10" ry="12" fill="none" stroke="#e5533d" stroke-width="3"/><path d="M11 9 L23 21 M9 15 h16 M17 5 v20" stroke="#ccc" stroke-width=".8"/><rect x="22" y="25" width="4" height="13" rx="2" fill="#333" transform="rotate(-30 24 31)"/>',
  track: '<ellipse cx="20" cy="22" rx="17" ry="11" fill="#e5533d"/><ellipse cx="20" cy="22" rx="11" ry="6" fill="#3cb44b"/><path d="M3 22 h6 M31 22 h6" stroke="#fff"/>',
  fieldbb: '<path d="M20 36 L4 20 L20 4 L36 20 Z" fill="#c98d55"/><path d="M20 30 L10 20 L20 10 L30 20 Z" fill="#3cb44b"/><rect x="18" y="33" width="4" height="4" fill="#fff"/>'
};
const scIcon = (e, sz) => { sz = sz || 40; if (e.startsWith('P:')) return pplSvg(e.slice(2), sz * .5, sz * 1.04); if (e.startsWith('S:')) return `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${SCI[e.slice(2)]}</svg>`; return e; };
// 每個地方的單字：[代號（也是錄音和雙語音標的檔名）, 圖, 中文, 英文]
const SCHOOL = {
  class: ['🏫', '教室', 'Classroom', '#ffd23f', 'The teacher is teaching. Tap the teacher, the kids and the things to hear the English.', '老師在上課。點老師、小朋友和東西，聽英文。', [
    ['sc_teacher', 'P:teacher', '老師', 'Teacher'], ['sc_student', 'P:student', '學生', 'Student'], ['sc_classmate', 'P:student2', '同學', 'Classmate'], ['sc_desk', 'S:desk', '書桌', 'Desk'], ['chair', '🪑', '椅子', 'Chair'], ['sc_blackboard', 'S:board', '黑板', 'Blackboard'], ['sc_chalk', 'S:chalk', '粉筆', 'Chalk'], ['sc_beraser', 'S:beraser', '板擦', 'Board eraser'],
    ['sc_textbook', '📕', '課本', 'Textbook'], ['notebook', '📒', '筆記本', 'Notebook'], ['pencil', '✏️', '鉛筆', 'Pencil'], ['pen', '🖊️', '原子筆', 'Pen'], ['sc_eraser', '🩶', '橡皮擦', 'Eraser'], ['ruler', '📏', '尺', 'Ruler'], ['sc_pencilcase', '👝', '鉛筆盒', 'Pencil case'], ['backpack', '🎒', '書包', 'Backpack'],
    ['globe', '🌍', '地球儀', 'Globe'], ['clock', '🕰️', '時鐘', 'Clock'], ['sc_bell', '🔔', '上下課鐘', 'School bell'], ['scissors', '✂️', '剪刀', 'Scissors'], ['crayons', '🖍️', '蠟筆', 'Crayons'], ['sc_raisehand', '✋', '舉手', 'Raise your hand'], ['sc_listen', '👂', '聽', 'Listen'], ['sc_read', '📖', '讀', 'Read'], ['sc_write', '✍️', '寫', 'Write']]],
  homework: ['📝', '作業', 'Homework', '#ffb020', 'Do your homework! Writing homework: pick the right word. Speaking homework: listen and say it.', '寫作業！寫的作業：選對的英文字。說的作業：聽一聽，跟著說。', [
    ['sc_homework', '📝', '作業', 'Homework'], ['sc_worksheet', '📄', '學習單', 'Worksheet'], ['sc_spelling', '🔤', '拼字', 'Spelling'], ['sc_sentence', '💬', '句子', 'Sentence'], ['sc_question', '❓', '問題', 'Question'], ['sc_answer', '✅', '答案', 'Answer'], ['sc_handin', '📥', '交作業', 'Hand in'], ['sc_readaloud', '📢', '大聲唸', 'Read aloud'], ['sc_practice', '🔁', '練習', 'Practice'], ['sc_score', '💯', '分數', 'Score'], ['sc_sticker', '⭐', '貼紙', 'Sticker'], ['sc_contactbook', '📘', '聯絡簿', 'Contact book']]],
  play: ['🛝', '操場', 'Playground', '#7cc95b', 'Recess! Let\'s play on the playground.', '下課了！到操場玩。', [
    ['sc_playground', '🛝', '操場', 'Playground'], ['slide', '🛝', '溜滑梯', 'Slide'], ['swing', '🎠', '鞦韆', 'Swing'], ['seesaw', '⚖️', '翹翹板', 'Seesaw'], ['sc_sandbox', '🪣', '沙坑', 'Sandbox'], ['sc_monkeybars', 'S:monkeybars', '攀爬架', 'Monkey bars'], ['sc_track', 'S:track', '跑道', 'Running track'], ['sc_hopscotch', '🔢', '跳格子', 'Hopscotch'],
    ['run', '🏃', '跑', 'Run'], ['jump', '🤸', '跳', 'Jump'], ['climb', '🧗', '爬', 'Climb'], ['sc_tag', '🙌', '玩鬼抓人', 'Play tag'], ['sc_recess', '⏰', '下課時間', 'Recess'], ['sc_fountain', '🚰', '飲水機', 'Water fountain'], ['sc_flag', '🚩', '旗桿', 'Flagpole']]],
  nurse: ['🩹', '健康中心', 'Health center', '#ff9aa2', 'Not feeling well? Talk to the school nurse. Tap a problem to hear what you can say.', '不舒服嗎？跟保健室阿姨說。點一個問題，聽聽英文怎麼說。', [
    ['sc_healthcenter', '🏥', '健康中心', 'Health center'], ['sc_nurse', 'P:nurse', '護理師阿姨', 'School nurse'], ['bandage', '🩹', 'OK 繃', 'Bandage'], ['sc_icepack', '🧊', '冰敷袋', 'Ice pack'], ['thermometer', '🌡️', '體溫計', 'Thermometer'], ['sc_firstaid', '🧰', '急救箱', 'First-aid kit'], ['sc_cottonball', '☁️', '棉花球', 'Cotton ball'], ['bed', '🛏️', '床', 'Bed'],
    ['sc_scale', '⚖️', '體重計', 'Scale'], ['sc_heightchart', '📏', '身高尺', 'Height chart'], ['sc_eyechart', '👁️', '視力表', 'Eye chart'], ['tissues', '🧻', '面紙', 'Tissues'], ['mask', '😷', '口罩', 'Face mask'], ['sc_sanitizer', '🧴', '乾洗手', 'Hand sanitizer'], ['rest', '😴', '休息', 'Rest'], ['sc_water', '💧', '喝水', 'Drink water']]],
  courts: ['🏀', '球場', 'Sports courts', '#ff8c42', 'Tennis, basketball, volleyball and baseball. Tap a court to learn how to play.', '網球、籃球、排球和棒球。點一個球場，學怎麼玩。', [
    ['sc_tenniscourt', '🎾', '網球場', 'Tennis court'], ['sc_racket', 'S:racket', '球拍', 'Racket'], ['sc_tennisball', '🎾', '網球', 'Tennis ball'], ['sc_net', '🥅', '球網', 'Net'],
    ['sc_basketballcourt', '🏀', '籃球場', 'Basketball court'], ['basketball', '🏀', '籃球', 'Basketball'], ['sc_hoop', 'S:hoop', '籃框', 'Hoop'], ['sc_dribble', '⛹️', '運球', 'Dribble'], ['sc_shoot', '🎯', '投籃', 'Shoot'],
    ['sc_volleyballcourt', '🏐', '排球場', 'Volleyball court'], ['sc_volleyball', '🏐', '排球', 'Volleyball'], ['sc_serve', '🙌', '發球', 'Serve'], ['sc_pass', '🤲', '接球', 'Pass'],
    ['sc_baseballfield', 'S:fieldbb', '棒球場', 'Baseball field'], ['baseball', '⚾', '棒球', 'Baseball'], ['sc_bat', '🏏', '球棒', 'Bat'], ['sc_glove', '🧤', '棒球手套', 'Glove'], ['sc_helmet', '⛑️', '打擊頭盔', 'Helmet'], ['sc_homerun', '🏠', '全壘打', 'Home run']]],
  lab: ['🔬', '實驗室', 'Science lab', '#5b8def', 'Science time! Wear goggles, then try an experiment step by step.', '自然課！先戴護目鏡，再一步一步做實驗。', [
    ['sc_lab', '🔬', '實驗室', 'Science lab'], ['sc_scientist', 'P:scientist', '科學家', 'Scientist'], ['sc_microscope', '🔬', '顯微鏡', 'Microscope'], ['sc_testtube', '🧪', '試管', 'Test tube'], ['sc_beaker', 'S:beaker', '燒杯', 'Beaker'], ['goggles', '🥽', '護目鏡', 'Goggles'], ['sc_labcoat', '🥼', '實驗衣', 'Lab coat'], ['magnifier', '🔍', '放大鏡', 'Magnifying glass'],
    ['sc_magnet', '🧲', '磁鐵', 'Magnet'], ['sc_battery', '🔋', '電池', 'Battery'], ['sc_lightbulb', '💡', '燈泡', 'Light bulb'], ['sc_wire', '〰️', '電線', 'Wire'], ['sc_bean', '🫘', '豆子', 'Bean'], ['sc_leaf', '🍃', '葉子', 'Leaf'], ['sc_bakingsoda', '🧂', '小蘇打', 'Baking soda'], ['sc_vinegar', '🍶', '醋', 'Vinegar'], ['sc_bubbles', '🫧', '泡泡', 'Bubbles'],
    ['sc_chemistry', '⚗️', '化學', 'Chemistry'], ['sc_physics', '⚡', '物理', 'Physics'], ['sc_biology', '🌱', '生物', 'Biology'], ['sc_experiment', '🧫', '實驗', 'Experiment']]],
  clean: ['🧹', '打掃時間', 'Cleaning time', '#3cb44b', 'Cleaning time! Pick a tool, then tap the mess to clean it.', '打掃時間！先選工具，再點髒的地方把它清乾淨。', [
    ['sc_broom', '🧹', '掃把', 'Broom'], ['sc_dustpan', 'S:dustpan', '畚箕', 'Dustpan'], ['sc_mop', 'S:mop', '拖把', 'Mop'], ['sc_bucket', '🪣', '水桶', 'Bucket'], ['sc_rag', '🧽', '抹布', 'Rag'], ['sc_trashcan', '🗑️', '垃圾桶', 'Trash can'], ['sc_recycling', '♻️', '資源回收', 'Recycling'], ['sc_trashbag', '🛍️', '垃圾袋', 'Trash bag'],
    ['sc_toilet', '🚽', '馬桶', 'Toilet'], ['sc_toiletbrush', 'S:tbrush', '馬桶刷', 'Toilet brush'], ['sc_sink', '🚰', '洗手台', 'Sink'], ['sc_rgloves', '🧤', '橡膠手套', 'Rubber gloves'], ['soap', '🧼', '肥皂', 'Soap'], ['sponge', '🧽', '海綿', 'Sponge'],
    ['sc_sweep', '🧹', '掃地', 'Sweep the floor'], ['sc_mopfloor', '💦', '拖地', 'Mop the floor'], ['sc_wipe', '✨', '擦桌子', 'Wipe the desk'], ['sc_scrub', '🫧', '刷馬桶', 'Scrub the toilet'], ['sc_takeout', '🗑️', '倒垃圾', 'Take out the trash'], ['sc_washhands', '🙌', '洗手', 'Wash your hands']]],
  computer: ['💻', '電腦教室', 'Computer room', '#8e4ad8', 'Computer class! Listen to the teacher and tap the things to hear the English.', '電腦課！聽老師說，點東西聽英文。', [
    ['sc_computerroom', '💻', '電腦教室', 'Computer room'], ['sc_computer', '🖥️', '電腦', 'Computer'], ['sc_laptop', '💻', '筆記型電腦', 'Laptop'], ['sc_keyboard', '⌨️', '鍵盤', 'Keyboard'], ['sc_mouse', '🖱️', '滑鼠', 'Mouse'], ['sc_screen', '🖥️', '螢幕', 'Screen'], ['headphones', '🎧', '耳機', 'Headphones'], ['sc_printer', '🖨️', '印表機', 'Printer'],
    ['sc_type', '⌨️', '打字', 'Type'], ['sc_click', '👆', '點一下', 'Click'], ['sc_save', '💾', '存檔', 'Save'], ['sc_internet', '🌐', '網路', 'Internet'], ['sc_password', '🔒', '密碼', 'Password'], ['sc_coding', '🧩', '寫程式', 'Coding'], ['robot', '🤖', '機器人', 'Robot']]],
  gym: ['🏓', '體育室', 'PE room', '#e5533d', 'PE class! Tap a sport and the coach will teach you.', '體育課！點一種運動，體育老師教你怎麼玩。', [
    ['sc_pe', '🤸', '體育課', 'PE class'], ['sc_coach', 'P:coach', '體育老師', 'PE teacher'], ['sc_tabletennis', '🏓', '桌球', 'Table tennis'], ['sc_paddle', '🏓', '桌球拍', 'Paddle'], ['sc_volleyball', '🏐', '排球', 'Volleyball'], ['basketball', '🏀', '籃球', 'Basketball'], ['jumprope', '🪢', '跳繩', 'Jump rope'], ['frisbee', '🥏', '飛盤', 'Frisbee'], ['sc_dodgeball', '🔴', '躲避球', 'Dodgeball'],
    ['sc_mat', '🟦', '軟墊', 'Mat'], ['sc_whistle', 'S:whistle', '哨子', 'Whistle'], ['sc_warmup', '🔥', '暖身', 'Warm up'], ['sc_stretch', '🧘', '伸展', 'Stretch'], ['sc_team', '👫', '隊伍', 'Team'], ['sc_throw', '🤾', '丟', 'Throw'], ['sc_catch', '🧤', '接', 'Catch']]]
};
const SC_TABS = Object.keys(SCHOOL).concat('path', 'library');
// 老師上課要說的話
const SC_LESSON = [
 ['Good morning, class!', '各位同學早安！'],
 ['Good morning, teacher!', '老師早安！', 1],
 ['Please open your books to page ten.', '請把書翻到第十頁。'],
 ['Who knows the answer? Raise your hand.', '誰知道答案？請舉手。'],
 ['I know! The answer is seven.', '我知道！答案是七。', 1],
 ['Great job! Let\'s read together.', '很棒！我們一起唸。'],
 ['Your homework is page eleven.', '回家作業是第十一頁。'],
 ['Class is over. See you tomorrow!', '下課了，明天見！']
];
// 跟保健室阿姨說：[小朋友說, 中文, 阿姨說, 中文, 阿姨在做的事]
const SC_NURSE = [
  ['I fell down and hurt my knee.', '我跌倒了，膝蓋受傷。', 'Let me clean it and put on a bandage. You were brave!', '我幫你把傷口洗乾淨，貼上 OK 繃。你好勇敢！', '🩹'],
  ['I bumped my head.', '我撞到頭了。', 'Sit down here. I will put an ice pack on it and tell your teacher.', '坐在這裡，我幫你冰敷，也會告訴你的老師。', '🧊'],
  ['I feel hot and tired.', '我覺得很熱、很累。', 'Let\'s take your temperature. Lie down and rest. I will call your family.', '我們來量體溫。躺下來休息，我會打電話給你的家人。', '🌡️'],
  ['My nose is bleeding.', '我流鼻血了。', 'Lean forward and pinch your nose. Breathe through your mouth.', '頭往前低，捏住鼻子，用嘴巴呼吸。', '🧻'],
  ['I have a tummy ache.', '我肚子痛。', 'Lie down on the bed and rest. Drink a little warm water.', '躺在床上休息，喝一點溫開水。', '🛏️'],
  ['I feel sad today.', '我今天很難過。', 'Thank you for telling me. Do you want to talk about it? I am here for you.', '謝謝你告訴我。你想說說看嗎？我會陪你。', '💛']];
// 球場怎麼玩
const SC_COURT = {
  tennis: ['🎾', 'Tennis', '網球', [['Hold the racket and hit the ball over the net.', '拿好球拍，把球打過網。'], ['The ball can bounce one time.', '球可以彈地一次。']]],
  basket: ['🏀', 'Basketball', '籃球', [['Dribble the ball and pass it to a teammate.', '運球，把球傳給隊友。'], ['Shoot the ball into the hoop to score.', '把球投進籃框就得分。']]],
  volley: ['🏐', 'Volleyball', '排球', [['Serve the ball over the net.', '把球發過網。'], ['Pass the ball with your arms. Don\'t let it touch the ground.', '用手臂接球，不要讓球落地。']]],
  base: ['⚾', 'Baseball', '棒球', [['Swing the bat and hit the ball.', '揮棒，把球打出去。'], ['Run to first base! A home run means you run all the way home.', '跑向一壘！全壘打就是一路跑回本壘。']]]
};
// 實驗：[圖, 英文, 中文, 科目, [步驟...]]，步驟 [圖, 英文, 中文]
const SC_EXP = [
  ['🌋', 'Baking soda volcano', '小蘇打火山', 'Chemistry 化學', [['🥽', 'Put on your goggles.', '先戴上護目鏡。'], ['🧂', 'Put baking soda in a cup.', '在杯子裡放小蘇打。'], ['🍶', 'Pour in some vinegar.', '倒一點醋進去。'], ['🫧', 'Look! Lots of bubbles come out. The gas is called carbon dioxide.', '你看！跑出好多泡泡，這種氣體叫二氧化碳。']]],
  ['🌈', 'Color mixing', '顏色混合', 'Physics 物理', [['🧪', 'Fill two test tubes with water.', '兩支試管裝水。'], ['🔵', 'Add blue color to one and yellow to the other.', '一支加藍色，一支加黃色。'], ['🟢', 'Mix them together. Now it is green!', '把它們倒在一起，變成綠色了！']]],
  ['💡', 'Light a bulb', '讓燈泡亮起來', 'Physics 物理', [['🔋', 'Get a battery, two wires and a light bulb.', '準備一顆電池、兩條電線和一個燈泡。'], ['〰️', 'Connect the wires from the battery to the bulb.', '用電線把電池和燈泡接起來。'], ['💡', 'The circuit is closed, so electricity flows. The bulb lights up!', '電路接成一圈，電就會流過去，燈泡亮了！']]],
  ['🧲', 'Magnet test', '磁鐵測試', 'Physics 物理', [['🧲', 'Hold a magnet.', '拿一塊磁鐵。'], ['📎', 'Bring it close to a paper clip. It sticks!', '靠近迴紋針，吸住了！'], ['🪵', 'Try a wooden block. It does not stick. Magnets pull iron.', '試試木頭積木，吸不起來。磁鐵會吸鐵。']]],
  ['🌱', 'Grow a bean', '種豆子', 'Biology 生物', [['🫘', 'Put a bean on a wet cotton ball.', '把豆子放在濕的棉花上。'], ['💧', 'Give it water every day.', '每天給它喝水。'], ['☀️', 'Put it near the window for sunlight.', '放在窗邊曬太陽。'], ['🌱', 'After a few days, a root and a sprout grow!', '過幾天，長出根和芽了！']]],
  ['🔬', 'Look at a leaf', '用顯微鏡看葉子', 'Biology 生物', [['🍃', 'Put a tiny piece of leaf on the slide.', '把一小片葉子放在玻片上。'], ['🔬', 'Look through the microscope.', '用顯微鏡看。'], ['🟩', 'You can see tiny cells! Living things are made of cells.', '可以看到小小的細胞！生物都是由細胞組成的。']]]
];
// 打掃：[髒的地方, 圖, 要用的工具, 句子代號]
const SC_MESS = [['dust', '🟤', 'sc_broom', 'sc_sweep'], ['spill', '💦', 'sc_mop', 'sc_mopfloor'], ['desk', '🖍️', 'sc_rag', 'sc_wipe'], ['toilet', '🚽', 'sc_toiletbrush', 'sc_scrub'], ['trash', '🗑️', 'sc_trashbag', 'sc_takeout'], ['hands', '🤲', 'soap', 'sc_washhands']];
const SC_TOOLS = ['sc_broom', 'sc_mop', 'sc_rag', 'sc_toiletbrush', 'sc_trashbag', 'soap'];
// 電腦課老師說的話
const SC_PC = [['Today we will learn to type.', '今天我們來學打字。'], ['Put your fingers on the keyboard.', '把手指放在鍵盤上。'], ['Move the mouse and click the icon.', '移動滑鼠，點一下圖示。'], ['Don\'t forget to save your work.', '別忘了存檔。'], ['Never tell anyone your password.', '密碼不要告訴別人。']];
// 體育室：[代號, 圖, 英文, 中文, [老師說...]]
const SC_GYM = [
  ['tt', '🏓', 'Table tennis', '桌球', [['Hold the paddle like a handshake.', '握桌球拍要像握手一樣。'], ['Hit the ball so it bounces on the other side.', '把球打到對面的桌子上彈一下。']]],
  ['vb', '🏐', 'Volleyball', '排球', [['Bend your knees and put your arms together.', '膝蓋彎一點，兩隻手臂併攏。'], ['Bump the ball up high.', '把球往上墊高。']]],
  ['bb', '🏀', 'Basketball', '籃球', [['Bounce the ball with your fingertips.', '用指尖拍球。'], ['Bend your knees, then shoot.', '膝蓋彎下去，再投籃。']]],
  ['jr', '🪢', 'Jump rope', '跳繩', [['Swing the rope over your head.', '把繩子從頭上甩過去。'], ['Jump when the rope comes to your feet. Count with me: one, two, three!', '繩子到腳下時跳起來。跟我數：一、二、三！']]],
  ['fr', '🥏', 'Frisbee', '飛盤', [['Hold the frisbee flat and flick your wrist.', '飛盤拿平，手腕輕輕一甩。'], ['Catch it with two hands, like a sandwich.', '用兩隻手像夾三明治一樣接住。']]],
  ['db', '🔴', 'Dodgeball', '躲避球', [['Throw the soft ball below the shoulders.', '軟軟的球要丟在肩膀以下。'], ['Dodge the ball! If it hits you, go outside the line.', '躲開球！被打到就到線外面。']]]
];
// 每間教室的對話：[說話的人（場景人物編號）, 英文, 中文]
const SC_TALK = {
  class: SC_LESSON.map(l => [l[2] ? 1 : 0, l[0], l[1]]),
  homework: [
 [0, 'Let\'s do our homework together!', '我們一起寫作業吧！'],
 [1, 'Okay! Let\'s look at the contact book first.', '好啊！先看聯絡簿。'],
 [0, 'We need to write five words and read a sentence aloud.', '我們要寫五個字，還要大聲唸一個句子。'],
 [1, 'How do you spell ruler?', 'ruler 怎麼拼？'],
 [0, 'R, U, L, E, R. Ruler!', 'R、U、L、E、R，ruler！'],
 [1, 'Thanks! Now let\'s read the sentence aloud.', '謝謝！現在我們大聲唸句子。'],
 [0, 'I like to read books with my friends.', '我喜歡和朋友一起看書。'],
 [1, 'We are done! Let\'s hand it in tomorrow.', '寫完了！明天交作業吧。']
],
  play: [
 [0, 'The bell rang! It\'s recess!', '鐘聲響了！下課了！'],
 [1, 'Let\'s go to the playground!', '我們去操場吧！'],
 [2, 'I want to go down the slide.', '我想玩溜滑梯。'],
 [0, 'Let\'s play tag! You\'re it!', '我們來玩鬼抓人！你當鬼！'],
 [1, 'Wait for me! I\'m coming!', '等等我！我來了！'],
 [2, 'Let\'s take turns on the swings.', '我們輪流盪鞦韆。'],
 [0, 'I\'m thirsty. Let\'s get a drink at the water fountain.', '我口渴了，我們去飲水機喝水。'],
 [1, 'There\'s the bell! Let\'s go back to class.', '鐘聲響了！我們回教室吧。']
],
  nurse: [
 [1, 'Excuse me. I don\'t feel well.', '不好意思，我不太舒服。'],
 [0, 'Come in and sit down. What happened?', '進來坐下。發生什麼事了？'],
 [1, 'I fell down on the playground. My knee hurts.', '我在操場跌倒了，膝蓋好痛。'],
 [0, 'Let me see. I will clean it and put on a bandage.', '我看看。我幫你洗乾淨，貼上 OK 繃。'],
 [1, 'Ouch! It stings a little.', '哎喲！有一點刺刺的。'],
 [0, 'You are very brave. Do you want an ice pack too?', '你好勇敢。要不要也冰敷一下？'],
 [1, 'Yes, please. Thank you!', '好，麻煩你了。謝謝！'],
 [0, 'You\'re welcome. Rest for a few minutes, then go back to class.', '不客氣。休息幾分鐘，再回教室。']
],
  courts: [
 [3, 'Welcome to the sports courts! What do you want to play?', '歡迎來到球場！你想玩什麼？'],
 [0, 'I like tennis. Can I have a racket?', '我喜歡網球。可以給我一支球拍嗎？'],
 [3, 'Here you are. Hit the ball over the net.', '給你。把球打過網。'],
 [1, 'I want to play basketball. Watch me shoot!', '我想打籃球。看我投籃！'],
 [3, 'Nice shot! Two points!', '投得好！得兩分！'],
 [2, 'Let\'s play volleyball. I\'ll serve!', '我們來打排球，我來發球！'],
 [3, 'Good serve! Pass the ball to your team.', '發得好！把球傳給隊友。'],
 [0, 'This is fun! Let\'s play baseball next time.', '好好玩！下次我們來打棒球。']
],
  lab: [
 [0, 'Welcome to the science lab. First, put on your goggles.', '歡迎來到實驗室。先戴上護目鏡。'],
 [1, 'Okay! My goggles are on.', '好！我戴好護目鏡了。'],
 [0, 'Today we will look at a leaf with a microscope.', '今天我們用顯微鏡看葉子。'],
 [1, 'Wow! What are those little boxes?', '哇！那些小格子是什麼？'],
 [0, 'They are cells. All living things are made of cells.', '那是細胞。所有生物都是由細胞組成的。'],
 [1, 'Can we do the volcano experiment too?', '我們也可以做火山實驗嗎？'],
 [0, 'Yes! Mix baking soda and vinegar. Look at the bubbles!', '可以！把小蘇打和醋混在一起。看，好多泡泡！'],
 [1, 'Cool! Science is fun!', '好酷！自然課好好玩！']
],
  clean: [
 [1, 'It\'s cleaning time! Everyone, please help.', '打掃時間到了！大家一起幫忙。'],
 [0, 'What should I do, teacher?', '老師，我要做什麼？'],
 [1, 'Please sweep the floor with the broom.', '請用掃把掃地。'],
 [0, 'Okay! Where is the dustpan?', '好！畚箕在哪裡？'],
 [1, 'It\'s next to the trash can. Then mop the floor.', '在垃圾桶旁邊。掃完再拖地。'],
 [0, 'The floor is wet. Be careful!', '地板濕濕的，小心！'],
 [1, 'Thank you! After cleaning, wash your hands with soap.', '謝謝你！打掃完要用肥皂洗手。'],
 [0, 'Our classroom is so clean now!', '我們的教室現在好乾淨！']
],
  computer: [
 [0, 'Welcome to computer class! Please sit down.', '歡迎來上電腦課！請坐下。'],
 [1, 'Teacher, how do I turn on the computer?', '老師，電腦要怎麼開？'],
 [0, 'Press the power button. Then put on your headphones.', '按電源鍵，再戴上耳機。'],
 [1, 'I see the screen! What do I click?', '我看到螢幕了！我要點哪裡？'],
 [0, 'Move the mouse and click the paint icon.', '移動滑鼠，點一下畫畫的圖示。'],
 [1, 'I drew a robot! Can I print it?', '我畫了一個機器人！可以印出來嗎？'],
 [0, 'Yes! Save your work first, then click print.', '可以！先存檔，再按列印。'],
 [1, 'Okay! And I will never tell anyone my password.', '好！我也絕對不會把密碼告訴別人。']
],
  gym: [
 [0, 'Line up, everyone! Let\'s warm up first.', '大家排好隊！我們先暖身。'],
 [1, 'Should we run around the gym?', '我們要繞著體育館跑步嗎？'],
 [0, 'Yes, run two laps. Then we will stretch.', '對，跑兩圈，然後伸展。'],
 [2, 'Teacher, what are we playing today?', '老師，我們今天玩什麼？'],
 [0, 'Today we will play dodgeball. Make two teams.', '今天玩躲避球，分成兩隊。'],
 [1, 'I\'m on the red team!', '我是紅隊！'],
 [0, 'Throw the soft ball below the shoulders. Ready? Go!', '軟球要丟在肩膀以下。準備好了嗎？開始！'],
 [2, 'Oops, the ball hit me. I\'ll go outside the line.', '哎呀，我被球打到了，我去線外面。']
]
};
const SC_START = {
 class: ['Start class', '開始上課'],
 homework: ['Start homework time', '開始寫作業'],
 play: ['Start recess', '開始下課'],
 nurse: ['Visit the nurse', '去保健室'],
 courts: ['Start playing', '開始打球'],
 lab: ['Start science class', '開始自然課'],
 clean: ['Start cleaning time', '開始打掃'],
 computer: ['Start computer class', '開始電腦課'],
 gym: ['Start PE class', '開始體育課']
};
const SC_ADULT = new Set(['teacher', 'nurse', 'coach', 'scientist']);
const scTalkKey = (a, i) => a === 'class' ? scLineKey('class', i) : scLineKey('talk_' + a, i);
const scTalkLabel = a => `▶️ ${esc(SC_START[a][0])}<small class="zb">${SC_START[a][1]}</small>`;
const scShort = s => { const m = s.match(/^[^.!?]*[.!?]/); const t = m ? m[0] : s; return t.length > 34 ? t.slice(0, 32) + '…' : t; };
let scQz = null;
function scQzNew(a) {
  const T = SC_TALK[a], idx = T.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 2);
  scQz = { a, n: 0, qs: idx.map(i => { const o = [i]; while (o.length < 3) { const j = rnd(0, T.length - 1); if (!o.includes(j)) o.push(j); } return { i, o: o.sort(() => Math.random() - .5) }; }) };
}
function scQzHtml(a) {
  if (scQz && scQz.a === a) {
    const T = SC_TALK[a];
    if (scQz.n >= scQz.qs.length) return `<p class="scok">🎉 You got them all! <span class="zh">全部答對了！</span></p><button class="btn ghost small" id="scQzGo">🔁 Quiz again 再考一次</button>`;
    const q = scQz.qs[scQz.n], l = T[q.i];
    return `<div class="scqz"><h4>🎯 Quiz ${scQz.n + 1} / ${scQz.qs.length} <span class="zh">小測驗：聽一聽，這句是什麼意思？</span></h4><button class="scline ${SC_ADULT.has(SC_SCENE[a].ppl[l[0]][0]) ? 'tch' : 'kid'}" id="scQzHear" data-line="${scTalkKey(a, q.i)}" data-en="${esc(l[1])}"><span>🔊</span> ${esc(l[1])}</button><div class="scqzo">${q.o.map(j => `<button class="btn ghost" data-qz="${j}">${esc(T[j][2])}</button>`).join('')}</div></div>`;
  }
  const done = scDay()['talk_' + a];
  return `<div class="row"><button class="btn ghost small" id="scQzGo">🎯 Quiz 小測驗${done ? '' : ' +3 🪙'}</button></div><p class="zb">${done ? '✅ You earned today\'s coins here. 這裡今天的金幣拿到了，還可以再練習。' : 'Listen to the talk, then answer 2 questions to earn 3 coins. 聽完對話，答對 2 題就有 3 金幣。'}</p>`;
}
function scTalkHtml(a) {
  const T = SC_TALK[a]; if (!T) return ''; const P = SC_SCENE[a].ppl;
  return `<div class="scbox"><div class="row"><button class="btn" id="scTalk">${scTalkOn ? '⏹ Stop<small class="zb">停下來</small>' : scTalkLabel(a)}</button></div><div class="sclines" id="scTalkLines">${T.map((l, i) => scLine(scTalkKey(a, i), l[1], l[2], SC_ADULT.has(P[l[0]][0]) ? 'tch' : 'kid')).join('')}</div><div id="scQz">${scQzHtml(a)}</div></div>`;
}
function scQzShow(say) { const el = $('scQz'); if (!el) return; el.innerHTML = scQzHtml(scTab); if (say && scQz && scQz.n < scQz.qs.length) { const a = scTab, i = scQz.qs[scQz.n].i, l = SC_TALK[a][i]; setTimeout(() => speak(l[1], scTalkKey(a, i)), 300); } }
let scTab = 'class', scHw = null, scSpk = null, scTool = null, scClean = [], scType = null, scExp = null, scTalkOn = false;
window.scState = () => ({ scHw, scSpk, scClean, scType, SC_MESS }); // 給測試用
window.scTalkTest = fin => { if (fin) { const f = raQ && raQ.fin; raStop(); if (f) f(); } return { qz: scQz, on: !!raQ }; };
