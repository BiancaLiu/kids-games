/* 【core.js】共用：存檔、金幣、音效、朗讀。
   存檔：每一課最好成績放 kg_best（cf-課，1＝學完，2～6＝練習到第幾級），登入雲端後換電腦也在；設定和讀到哪一頁放 kg_cf（只在這台）。金幣加進 kg_coins。 */
window.CF = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };
  const cfg = () => obj(store.get('kg_cf', {})), setCfg = o => store.set('kg_cf', Object.assign(cfg(), o));
  const best = id => +obj(store.get('kg_best', {}))['cf-' + id] || 0;
  function setBest(id, v) { const b = obj(store.get('kg_best', {})), k = 'cf-' + id, old = +b[k] || 0; if (v > old) { b[k] = v; store.set('kg_best', b); } return old; }
  const coins = () => { const P = obj(store.get('phx2', {})), n = x => Math.max(0, Math.trunc(+x || 0)); return n(store.get('kg_coins', 0)) + ['6', '8', '11', '12'].reduce((t, a) => t + n((P[a] || {}).coins), 0); };
  const addCoins = n => store.set('kg_coins', Math.max(0, Math.trunc(+store.get('kg_coins', 0) || 0)) + n);

  let rnd = Math.random;
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = (a, b) => { let v; do v = R(a, b); while (!v); return v; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), snap = (x, s) => Math.round(x / s) * s;
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const num = (x, p = 2) => { let s = String(+(+x).toFixed(p)); if (s === '-0') s = '0'; return s.replace('-', '−'); };

  let ac = null;
  const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; };
  function tone(seq) {
    if (cfg().mute || !audio()) return; let t = ac.currentTime;
    for (const [f, d, type = 'triangle', v = .14] of seq) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d + .02); t += d * .8;
    }
  }
  const S = {
    tap: () => tone([[660, .06, 'sine', .07]]), tick: () => tone([[880, .03, 'sine', .04]]), ok: () => tone([[523, .1], [659, .1], [784, .2]]),
    hmm: () => tone([[392, .14, 'sine', .1], [349, .18, 'sine', .1]]), win: () => tone([[523, .12], [659, .12], [784, .12], [1047, .32]])
  };
  addEventListener('pointerdown', audio, { capture: true });

  /* ---------- 朗讀 ----------
     只播錄好的聲音（聲音 C）；還沒錄的時候整個關掉、不顯示按鈕，不用裝置自己的聲音。
     window.CFV = { 句子: [包, 第幾個] }，voice/p包.json 是 base64 的 mp3。 */
  const VOX = location.hostname === 'biancaliu.github.io' ? '/kids-games-audio/games/calc-fun/' : ''; // 朗讀檔在第二個網站（說明在 kids-games 的 README「朗讀檔放在哪裡」）；試玩版和自己電腦上用旁邊的資料夾
  const V = () => window.CFV || {}, cache = {}, packs = {}; let tok = 0, live = [], onstate = () => {};
  const hasVoice = () => Object.keys(V()).length > 0;
  /* 畫面上的字（可以有 HTML 和 $式子$）→ 要念的句子 */
  function lines(h) {
    let t = String(h).replace(/\$([^$|]+)(?:\|([^$]+))?\$/g, (m, a, b) => b || CF.sayM(a)).replace(/<br\s*\/?>|<\/p>|<\/li>/g, '。').replace(/<[^>]+>/g, '');
    t = t.replace(/&lt;/g, '小於').replace(/&gt;/g, '大於').replace(/&amp;/g, '和').replace(/[「」『』（）]/g, m => '（）'.includes(m) ? '，' : '').replace(/\s+/g, ' ').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g, '$1').replace(/ *([，、：。？！]) */g, '$1');
    return (t.match(/[^。？！]+[。？！]?/g) || []).map(s => s.trim().replace(/^[，、：]+/, '').replace(/，{2,}/g, '，').replace(/，([。？！])/g, '$1')).filter(s => /[\p{L}\p{N}]/u.test(s)).map(s => /[。？！]$/.test(s) ? s : s.replace(/[，、：；]+$/, '') + '。');
  }
  async function buf(s) {
    const [p, i] = V()[s]; packs[p] = packs[p] || fetch(VOX + 'voice/p' + p + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { delete packs[p]; throw e; });
    const b = (await packs[p])[i]; if (cache[s]) return cache[s]; const bin = atob(b), u = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) u[j] = bin.charCodeAt(j);
    return cache[s] = await new Promise((ok, no) => audio().decodeAudioData(u.buffer, ok, no));
  }
  function hush() { tok++; live.forEach(x => { try { x.stop(); } catch (e) {} }); live = []; onstate(false); }
  async function say(h, force) {
    hush(); if (!hasVoice() || (CF.mute && !force)) return; const me = tok, L = lines(h).filter(s => V()[s]); if (!L.length || !audio()) return; onstate(true);
    try {
      for (const s of L) {
        const b = await buf(s); if (me !== tok) return;
        await new Promise(ok => { const x = ac.createBufferSource(); x.buffer = b; x.connect(ac.destination); x.onended = ok; x.start(); live = [x]; }); if (me !== tok) return;
        await new Promise(ok => setTimeout(ok, 260)); if (me !== tok) return;
      }
    } catch (e) {} if (me === tok) onstate(false);
  }
  addEventListener('kgrest', hush); document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });

  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!CF.fast;
  /* 動畫：step(0～1)，回傳停止用的函式 */
  function anim(ms, step, done) { if (still()) { step(1); done && done(); return () => {}; } let id, t0; const f = t => { t0 = t0 || t; const k = Math.min(1, (t - t0) / ms); step(k); if (k < 1) id = requestAnimationFrame(f); else done && done(); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); }
  function confetti(n = 28) {
    if (still()) return; const c = ['#e2452f', '#ffc72e', '#0f8ea0', '#7fcfe3', '#ff9b6a'], d = document.createElement('div'); d.className = 'conf';
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * .3}s;animation-duration:${1.2 + Math.random()}s"></i>`).join(''); document.body.append(d); setTimeout(() => d.remove(), 2700);
  }
  return { $, $$, store, cfg, setCfg, best, setBest, coins, addCoins, R, pick, mix, nz, clamp, snap, gcd, num, S, say, hush, lines, hasVoice, onSpeak(f) { onstate = f; }, still, anim, confetti, seed(f) { rnd = f || Math.random; }, LESSONS: [], STAGES: [] };
})();
