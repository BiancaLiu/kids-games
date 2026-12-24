/* 【core/ui.js】音效、提示、對話框、彩帶、下面的分頁 show() */
/* ===== 小工具：聲音、提示、對話框、彩帶 ===== */
let AC = null;
function beep(notes) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); let t = AC.currentTime; for (const [f, d] of notes) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .8; } } catch (e) {} }
const S = { tap: () => beep([[660, .08]]), ok: () => beep([[523, .1], [659, .1], [784, .18]]), win: () => beep([[523, .12], [659, .12], [784, .12], [1047, .3]]), no: () => beep([[260, .16]]) };
let toastT; function toast(m) { const t = $('toast'); const [en, zh] = String(m).split('|'); t.innerHTML = esc(en) + (zh ? '<small>' + esc(zh) + '</small>' : ''); t.hidden = false; placeToast(); clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 3200); }
function placeToast() { // 單字卡開著時，提示移到卡片上面，不要蓋住英文和音標
  const t = $('toast'), s = $('say'); if (!t || t.hidden) return;
  t.style.bottom = s && !s.hidden ? (s.offsetHeight + 96 + 12) + 'px' : '';
}
function dialog(html, btns) {
  return new Promise(res => {
    $('dlgCard').innerHTML = html + '<div class="row" style="justify-content:center">' + btns.map((b, i) => `<button class="btn ${b[1] || ''}" data-i="${i}">${b[0]}</button>`).join('') + '</div>';
    $('dlg').hidden = false;
    $('dlgCard').querySelectorAll('button[data-i]').forEach(x => (x.onclick = () => { $('dlg').hidden = true; res(+x.dataset.i); }));
  });
}
function confetti(set) { const e = set || ['🎉', '⭐', '✨', '🎊', '💛']; for (let i = 0; i < 26; i++) { const s = document.createElement('span'); s.className = 'confetti'; s.textContent = e[i % e.length]; s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * .6 + 's'; document.body.appendChild(s); setTimeout(() => s.remove(), 2600); } }

/* ===== 分頁 ===== */
const VIEWS = ['draw', 'puzzle', 'chest', 'house', 'farm'];
let farmTimer = null;
function show(v) {
  if (!VIEWS.includes(v)) v = 'house';
  VIEWS.forEach(x => ($('v-' + x).hidden = x !== v));
  $('nav').querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.v === v ? 'page' : 'false'));
  clearInterval(farmTimer);
  if (v === 'puzzle') { $('pzList').hidden = false; $('pzPlay').hidden = true; renderGallery(); }
  if (v === 'chest') renderChest();
  if (v === 'house') { $('townView').hidden = false; $('roomView').hidden = true; renderTown(); }
  if (v === 'farm') { renderFarmTab(); farmTimer = setInterval(() => { if (farmTab !== 'kitchen') renderFarmTab(); }, 1000); }
  if (v !== 'house') walking++;
  $('say').hidden = true;
  if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v);
  window.scrollTo(0, 0);
}
$('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { S.tap(); show(b.dataset.v); } });
window.addEventListener('hashchange', () => show(location.hash.slice(1)));
