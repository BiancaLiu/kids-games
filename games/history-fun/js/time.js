/* 【time.js】世界時光機：地圖、轉年代、看連線、找找看，還有各國對照表 */
(() => {
  HS.STOPS.sort((a, b) => a.y - b.y); // 新的站寫在 stops-a～d.js，照年份排好
  const { $, $$, S, IC, LANE, stamp, fmt, esc, seen, see, jiu } = HS, ST = HS.STOPS, NOW = new Date().getFullYear();
  const SH = { ice: '3 萬年前', farm: '1 萬年前', pyr: '4,500 年前', bronze: '3,200 年前', think: '2,500 年前', qin: '前 221', silk: '100', tang: '750', vik: '1000', mongol: '1280', plague: '1350', zheng: '1420', colum: '1500', voc: '1624', sun: '1685', us76: '1776', tamb: '1815', opium: '1840', y1869: '1869', y1895: '1895', ww1: '1914', y1930: '1930', y1945: '1945', y1969: '1969', y1989: '1989', now: '現在' };
  /* 每一站，這個地區正在什麼時代（對照表用） */
  const ERA = {
    tw: { ice: '舊石器時代', farm: '舊石器時代', pyr: '新石器時代', bronze: '新石器時代', think: '新石器時代', qin: '新石器時代', silk: '鐵器時代', tang: '鐵器時代', vik: '鐵器時代', mongol: '鐵器時代', plague: '原住民各族', zheng: '原住民各族', colum: '原住民各族', voc: '荷蘭、西班牙來了', sun: '清朝統治', us76: '清朝統治', tamb: '清朝統治', opium: '清朝統治', y1869: '清朝統治', y1895: '日本統治', ww1: '日本統治', y1930: '日本統治', y1945: '戰後', y1969: '戒嚴時期', y1989: '走向民主', now: '民主時代' },
    cn: { ice: '舊石器時代', farm: '新石器時代', pyr: '新石器時代', bronze: '商朝', think: '春秋時代', qin: '秦朝', silk: '東漢', tang: '唐朝', vik: '北宋', mongol: '元朝', plague: '元朝末年', zheng: '明朝', colum: '明朝', voc: '明朝末年', sun: '清朝', us76: '清朝', tamb: '清朝', opium: '清朝', y1869: '清朝', y1895: '清朝', ww1: '中華民國', y1930: '中華民國', y1945: '內戰', y1969: '中華人民共和國', y1989: '中華人民共和國', now: '中華人民共和國' },
    jk: { farm: '繩文時代', pyr: '繩文時代', bronze: '繩文時代', think: '彌生時代', qin: '彌生時代', silk: '彌生時代', tang: '奈良時代', vik: '平安時代', mongol: '鎌倉時代', plague: '室町時代', zheng: '朝鮮王朝', colum: '戰國時代', voc: '江戶時代', sun: '江戶時代', us76: '江戶時代', tamb: '江戶時代', opium: '江戶時代', y1869: '明治時代', y1895: '明治時代' },
    eu: { ice: '舊石器時代', farm: '中石器時代', pyr: '新石器時代', bronze: '青銅時代', think: '古希臘', qin: '羅馬共和國', silk: '羅馬帝國', tang: '中世紀', vik: '中世紀', mongol: '中世紀', plague: '中世紀', zheng: '文藝復興', colum: '文藝復興', voc: '大航海時代', sun: '科學革命', us76: '工業革命', tamb: '工業革命', opium: '工業革命', y1869: '工業時代', y1895: '帝國時代', ww1: '第一次世界大戰', y1930: '兩次大戰之間', y1945: '第二次世界大戰', y1969: '冷戰', y1989: '冷戰結束', now: '歐盟' },
    us: { voc: '殖民時期', sun: '殖民時期', us76: '美國獨立', tamb: '往西邊擴張', opium: '往西邊擴張', y1869: '南北戰爭以後', y1895: '工業時代', ww1: '工業時代', y1930: '大蕭條', y1945: '戰後', y1969: '太空競賽', y1989: '網路時代' },
    me: { pyr: '埃及古王國', bronze: '埃及新王國', think: '波斯帝國', qin: '托勒密埃及', silk: '羅馬時代', tang: '阿拔斯王朝', vik: '法蒂瑪王朝', mongol: '馬木留克', zheng: '帖木兒帝國', colum: '鄂圖曼帝國', voc: '薩法維波斯' },
    se: { pyr: '印度河文明', bronze: '吠陀時代', think: '列國時代', qin: '孔雀王朝', vik: '朱羅王朝', mongol: '吳哥王朝', plague: '滿者伯夷', sun: '大城王朝' }, af: { qin: '庫施王國', silk: '阿克蘇姆', vik: '迦納王國', plague: '馬利帝國', colum: '貝南王國', sun: '阿散蒂王國' }, la: { bronze: '奧爾梅克', think: '薩波特克', qin: '納斯卡', silk: '特奧蒂瓦坎', tang: '馬雅', vik: '馬雅', mongol: '奇穆王國', plague: '阿茲特克', zheng: '印加帝國' }, oc: {} };
  ST.forEach(s => { if (s.sh) SH[s.id] = s.sh; Object.keys(s.era || {}).forEach(k => ERA[k] && (ERA[k][s.id] = s.era[k])); }); HS.SH = SH; HS.ERA = ERA; HS.EV = {}; ST.forEach((s, i) => Object.keys(s.ev).forEach(l => s.ev[l].forEach(e => (HS.EV[e[0]] = { id: e[0], at: i, stop: s.id, lane: l, place: e[1], lon: e[2], lat: e[3], when: e[4], icon: e[5], t: e[6], x: e[7], hv: e[8] })))); const EV = HS.EV;
  const evs = s => Object.values(s.ev).flat().map(e => EV[e[0]]);
  const ago = y => { const n = NOW - y; return n > 9000 ? `大約 ${Math.round(n / 10000)} 萬年前` : n > 1200 ? `大約 ${(Math.round(n / 100) * 100).toLocaleString()} 年前` : n < 12 ? '就是現在' : `大約 ${n > 300 ? Math.round(n / 10) * 10 : n} 年前`; };
  const gen = y => { const n = Math.round((NOW - y) / 25); return n < 2 ? '' : `，爺爺的爺爺這樣一直往上數，大約 ${n > 100 ? (Math.round(n / 10) * 10).toLocaleString() : n} 代`; };
  let cur = ST.findIndex(s => s.id === 'voc'), M = null, open = null, mode = 'look', got = [], view = 'map', trail = null;
  const heavy = '<span class="hv">' + IC.adult + '這一張比較沉重，建議和大人一起看</span>';

  HS.time = (o = {}) => { if (o.at != null) cur = typeof o.at === 'string' ? ST.findIndex(s => s.id === o.at) : o.at; view = o.view || 'map'; trail = o.trail || null; open = o.ev || null; mode = 'look'; view === 'map' ? mapView(o) : table(); };

  /* ---------- 地圖 ---------- */
  function mapView(o = {}) {
    HS.page('time', HS.bar(trail ? trail.n : '世界時光機') + `<main class="tm"><section class="sky"><div id="map" role="group" aria-label="世界地圖，可以左右轉"></div><div class="yr"><b id="yL"></b><span id="yN"></span></div>${trail ? '' : `<button class="tog" id="tog">${IC.grid}<span>各國對照表</span></button>`}<button class="tn l" id="mL" aria-label="地圖往左轉">${IC.back}</button><button class="tn r" id="mR" aria-label="地圖往右轉">${IC.next}</button></section>
      <nav class="dial" aria-label="選年代"><button class="da" id="dP" aria-label="往以前">${IC.back}</button><div class="dt" id="dial"><i class="dp"></i>${ST.map((s, i) => `<button data-i="${i}"><b>${SH[s.id]}</b><span>${s.n}</span></button>`).join('')}<i class="dp"></i></div><button class="da" id="dN" aria-label="往現在">${IC.next}</button><i class="needle"></i></nav>
      <section class="pan" id="pan" aria-live="polite"></section></main>`, () => { off(); trail ? HS.trails() : HS.home(); });
    M = HS.map($('#map')); M.on(tap); M.to(o.lon == null ? 118 : o.lon, 1);
    $('#mL').onclick = () => { S.tick(); M.turn(-55); }; $('#mR').onclick = () => { S.tick(); M.turn(55); }; if ($('#tog')) $('#tog').onclick = () => { S.tap(); off(); table(cur); };
    const D = $('#dial'), scr = (i, sm) => { const b = $$('button', D)[i]; D.scrollTo({ left: b.offsetLeft - (D.clientWidth - b.offsetWidth) / 2, behavior: sm && !HS.still() ? 'smooth' : 'auto' }); };
    D.onclick = e => { const b = e.target.closest('button'); if (b) scr(+b.dataset.i, 1); }; $('#dP').onclick = () => scr(Math.max(0, cur - 1), 1); $('#dN').onclick = () => scr(Math.min(ST.length - 1, cur + 1), 1);
    let tm = 0; const pickC = () => { const c = D.scrollLeft + D.clientWidth / 2; let b = 0, bd = 1e9; $$('button', D).forEach((x, i) => { const d = Math.abs(x.offsetLeft + x.offsetWidth / 2 - c); if (d < bd) { bd = d; b = i; } }); return b; };
    D.addEventListener('scroll', () => { if (!D.isConnected) return; const b = pickC(); if (b !== +D.dataset.c) { D.dataset.c = b; S.tick(); $$('button', D).forEach((x, i) => x.classList.toggle('on', i === b)); const s = ST[b]; $('#yL').textContent = s.lb; $('#yN').textContent = s.n; } clearTimeout(tm); tm = setTimeout(() => { if (!D.isConnected || !M) return; const n = pickC(); if (n !== cur) { cur = n; open = null; mode = 'look'; stop(); } }, 140); }, { passive: true });
    HS._scr = scr; scr(cur); D.dataset.c = cur; $$('button', D)[cur].classList.add('on'); stop(o.lon != null);
  }
  const off = () => { if (M) M.off(); M = null; };
  function stop(keep) { // 換到這一站
    const s = ST[cur]; $('#yL').textContent = s.lb; $('#yN').textContent = s.n; HS.setCfg({ last: s.id });
    const extra = trail ? trail.legs.filter(l => l.ev && l.stop === s.id).map(l => l.ev) : [];
    M.set(evs(s).concat(extra).map(e => ({ id: e.id, lon: e.lon, lat: e.lat, lane: e.lane, tag: e.tag || (s.ev[e.lane] && s.ev[e.lane].length > 1 ? e.place.slice(0, 5) : LANE[e.lane][0]), label: esc(e.place + '：' + e.t), html: stamp(e.icon, e.lane, { mark: !trail && seen(e.id) }) })));
    if (trail) { M.lines(HS.trLines(s.id)); return HS.trPanel(); }
    open ? card(open) : intro(); if (!keep && !open) { const h = evs(s).find(e => e.lane === 'tw'); if (h && s.id === 'voc') M.to(118); }
  }
  const lnTo = (l, k) => Array.isArray(l[k]) ? l[k] : EV[l[k]];
  const nm = v => Array.isArray(v) ? v[0] : v.place;
  const kind = { go: '有人或東西走過去', same: '沒見過面，卻很像', hit: '這件事影響了那件事' };
  function intro() {
    const s = ST[cur], n = evs(s).length, r = evs(s).filter(e => seen(e.id)).length, ok = HS.best('s-' + s.id); open = null; mode = 'look'; M.lines([]);
    $('#pan').innerHTML = `<p class="one">${s.one}</p><p class="ago">${ago(s.y)}${gen(s.y)}</p><div class="acts"><button class="big" id="fd">${IC.find}<span>${ok ? '再玩一次找找看' : '找找看'}</span></button><span class="rd">看過 ${r}／${n} 張郵票${ok ? '，這一站蓋過章了' : ''}</span></div>
      <h3>${IC.link}這時候的連線</h3><div class="lks">${s.ln.map((l, i) => `<button data-l="${i}" class="k-${l[2]}"><b>${l[3]}</b><small>${nm(lnTo(l, 0))} ${l[2] === 'same' ? '和' : '→'} ${nm(lnTo(l, 1))}</small></button>`).join('')}</div><h3>這時候的世界</h3><div class="evl">${evs(s).map(e => `<button data-e="${e.id}">${stamp(e.icon, e.lane, { mark: seen(e.id) })}<span><i style="color:${LANE[e.lane][1]}">${LANE[e.lane][0]}</i><b>${e.t}</b></span></button>`).join('')}</div>`;
    $('#fd').onclick = () => { S.tap(); find(); }; lkClick(); $$('[data-e]', $('#pan')).forEach(b => (b.onclick = () => { S.tap(); card(b.dataset.e, 1); })); HS.say([s.lb + '，' + s.n, s.one]);
  }
  const lkClick = () => $$('[data-l]', $('#pan')).forEach(b => (b.onclick = () => { S.go(); link(+b.dataset.l); }));
  function top() { if (innerWidth < 900) { const p = $('#pan'); p.scrollTop = 0; scrollTo({ top: 0, behavior: 'auto' }); } else $('#pan').scrollTop = 0; }
  HS.top = top;
  function card(id, mv) {
    const s = ST[cur], e = EV[id], ls = s.ln.map((l, i) => [l, i]).filter(([l]) => l[0] === id || l[1] === id); open = id; see(id); $$('.mb', $('#map')).forEach(b => b.classList.toggle('on', b.dataset.id === id)); M.lines(ls.map(x => x[0])); if (mv) M.to(e.lon);
    $('#pan').innerHTML = `<article class="card">${stamp(e.icon, e.lane, { cap: SH[s.id], mark: 1 })}<div><p class="pl" style="color:${LANE[e.lane][1]}">${LANE[e.lane][0]}・${e.place}</p><h2>${e.t}</h2><p class="wh">${e.when}</p></div></article><p class="tx">${e.x}</p>${e.hv ? heavy : ''}${ls.length ? `<h3>${IC.link}和別的地方的連線</h3><div class="lks">${ls.map(([l, i]) => `<button data-l="${i}" class="k-${l[2]}"><b>${l[3]}</b><small>${nm(lnTo(l, 0))} ${l[2] === 'same' ? '和' : '→'} ${nm(lnTo(l, 1))}</small></button>`).join('')}</div>` : ''}<div class="acts"><button class="mid" id="bk2">${IC.back}<span>看這一站全部</span></button></div>`;
    $('#bk2').onclick = () => { S.tap(); $$('.mb.on').forEach(b => b.classList.remove('on')); M.to(e.lon); intro(); }; lkClick(); top(); HS.say([LANE[e.lane][0] + '，' + e.t, e.x]);
  }
  function link(i) {
    const s = ST[cur], l = s.ln[i], a = lnTo(l, 0), b = lnTo(l, 1), lo = v => Array.isArray(v) ? v[1] : v.lon; M.lines([l]); [l[0], l[1]].forEach(k => typeof k === 'string' && see(k)); $$('.mb', $('#map')).forEach(x => x.classList.toggle('on', x.dataset.id === l[0] || x.dataset.id === l[1]));
    M.fit(lo(a), lo(b));
    const sm = v => Array.isArray(v) ? `<span class="pt">${v[0]}</span>` : `<button data-e="${v.id}">${stamp(v.icon, v.lane)}<small>${v.place}</small></button>`;
    $('#pan').innerHTML = `<div class="two k-${l[2]}">${sm(a)}<i>${l[2] === 'same' ? '像' : IC.next}</i>${sm(b)}</div><p class="kd">${kind[l[2]]}</p><h2 class="lh">${l[3]}</h2><p class="tx">${l[4]}</p>${l[5] ? heavy : ''}<div class="acts"><button class="mid" id="bk2">${IC.back}<span>看這一站全部</span></button></div>`;
    $$('[data-e]', $('#pan')).forEach(x => (x.onclick = () => { S.tap(); card(x.dataset.e, 1); })); $('#bk2').onclick = () => { S.tap(); $$('.mb.on').forEach(x => x.classList.remove('on')); M.to(lo(a)); intro(); }; top(); HS.say([l[3], l[4]]);
  }
  /* ---------- 找找看：在地圖上把答案點出來 ---------- */
  function find() {
    const s = ST[cur]; mode = 'find'; got = []; open = null; M.lines([]); $$('.mb', $('#map')).forEach(b => b.classList.remove('on')); let miss = 0;
    const show = m => { $('#pan').innerHTML = `<div class="ask">${jiu(m && m[0] === 'no' ? 'no' : '')}<div><h2>${s.q[0]}</h2><p>${m ? m[1] : '在地圖上點郵票。地圖可以左右轉。'}</p></div></div><div class="slots">${s.q[1].map((_, i) => got[i] ? stamp(EV[got[i]].icon, EV[got[i]].lane) : '<i></i>').join('')}</div><div class="acts"><button class="mid" id="bk2">${IC.back}<span>先不玩</span></button>${miss > 1 ? `<button class="mid" id="hp">${IC.hint}<span>提示</span></button>` : ''}</div>`; $('#bk2').onclick = () => { S.tap(); $$('.mb.yes').forEach(b => b.classList.remove('yes')); intro(); }; if ($('#hp')) $('#hp').onclick = () => { const l = s.q[1].find(l => !got.some(g => EV[g].lane === l)), e = evs(s).find(e => e.lane === l); S.tap(); M.to(e.lon); M.cls(e.id, 'glow', true); setTimeout(() => M && M.cls(e.id, 'glow', false), 2600); }; };
    show(); top(); HS.say(s.q[0]);
    find.tap = id => {
      const e = EV[id]; if (got.includes(id)) return; if (!s.q[1].includes(e.lane) || got.some(g => EV[g].lane === e.lane)) { miss++; S.no(); M.shake(id); return show(['no', `這裡是${e.place}：${e.t}。再找找看！`]); }
      got.push(id); see(id); M.cls(id, 'yes', true); if (got.length < s.q[1].length) { S.ok(); return show(['ok', `對，${e.place}！還有 ${s.q[1].length - got.length} 個。`]); }
      S.stamp(); mode = 'look'; const pay = HS.done('s-' + s.id, 1, 1); HS.confetti(); const nx = cur < ST.length - 1;
      $('#pan').innerHTML = `<div class="ask">${jiu()}<div><h2>找到了！</h2><p>${s.q[2]}</p></div></div><div class="slots">${got.map(g => stamp(EV[g].icon, EV[g].lane, { mark: 1 })).join('')}</div><p class="pay">${pay ? `${IC.coin} 這一站蓋章了，得到 1 枚金幣` : '這一站蓋過章了'}</p><div class="acts">${nx ? `<button class="big" id="nx"><span>下一站：${ST[cur + 1].n}</span>${IC.next}</button>` : ''}<button class="mid" id="bk2"><span>看這一站全部</span></button></div>`;
      if (nx) $('#nx').onclick = () => { S.go(); HS._scr(cur + 1, 1); }; $('#bk2').onclick = () => { S.tap(); intro(); }; top(); HS.say(['找到了！', s.q[2]]);
    };
  }
  function tap(id, b) { if (!id) return; if (trail) return HS.trTap(id); if (mode === 'find') return find.tap(id); S.tap(); card(id); }
  HS.tmap = () => ({ M, cur, scr: HS._scr, evs });

  /* ---------- 各國對照表 ---------- */
  function table(at) {
    const max = innerWidth < 600 ? 3 : innerWidth < 960 ? 5 : 8, def = innerWidth < 600 ? ['tw', 'cn', 'eu'] : innerWidth < 960 ? ['tw', 'cn', 'eu', 'us'] : ['tw', 'cn', 'jk', 'me', 'eu', 'us']; let on = (HS.cfg().cols || []).filter(k => LANE[k]).slice(0, max); if (!on.length) on = def;
    HS.page('table', HS.bar('各國對照表') + `<main class="tb"><p class="tbh">同一列就是同一個時候。選你想比的地方，最多 ${max} 個。</p><div class="cols" id="cols"></div><div id="grid"></div></main>`, () => HS.home());
    $('#bk').insertAdjacentHTML('afterend', ''); const draw = () => {
      $('#cols').innerHTML = Object.keys(LANE).map(k => `<button data-k="${k}" aria-pressed="${on.includes(k)}" style="--c:${LANE[k][1]}">${LANE[k][0]}</button>`).join('') + `<button class="tomap" id="tomap">${IC.map}看地圖</button>`;
      $('#tomap').onclick = () => { S.tap(); HS.time({}); };
      $('#grid').innerHTML = `<div class="gr" style="--n:${on.length}"><div class="gh"><i></i>${on.map(k => `<b style="background:${LANE[k][1]}">${LANE[k][0]}</b>`).join('')}</div>${ST.map((s, i) => `<div class="row" data-r="${i}"><button class="ry" data-s="${i}"><b>${SH[s.id]}</b><small>${s.n}</small></button>${on.map(k => { const era = ERA[k][s.id], pe = i && ERA[k][ST[i - 1].id]; return `<div class="ce" style="--c:${LANE[k][1]};--t:${LANE[k][2]}">${era && era !== pe ? `<em>${era}</em>` : ''}${(s.ev[k] || []).map(e => `<button data-e="${e[0]}">${stamp(e[5], k, { mark: seen(e[0]) })}<span>${e[6]}</span></button>`).join('') || '<span class="no">還沒放郵票</span>'}</div>`; }).join('')}${s.ln.filter(l => EV[l[0]] && EV[l[1]] && on.includes(EV[l[0]].lane) && on.includes(EV[l[1]].lane) && EV[l[0]].lane !== EV[l[1]].lane).map(l => { const a = EV[l[0]].lane, b = EV[l[1]].lane; return `<button class="rl k-${l[2]}" data-s="${i}" data-ln="${s.ln.indexOf(l)}">${IC.link}<span><b>${LANE[a][0]} ${l[2] === 'same' ? '↔' : '→'} ${LANE[b][0]}</b>${l[3]}</span></button>`; }).join('')}</div>`).join('')}</div>`;
    }; draw();
    $('#cols').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (on.includes(k)) { if (on.length < 2) return HS.toast('至少要留一個地方'); on = on.filter(x => x !== k); } else { if (on.length >= max) { HS.toast(`先關掉一個，最多比 ${max} 個`); return S.no(); } on = Object.keys(LANE).filter(x => on.includes(x) || x === k); } S.tap(); HS.setCfg({ cols: on }); draw(); };
    $('#grid').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.tap(); if (b.dataset.e) { const v = EV[b.dataset.e]; cur = v.at; HS.time({ at: v.at, ev: v.id, lon: v.lon }); } else if (b.dataset.ln) { HS.time({ at: +b.dataset.s }); setTimeout(() => { if (M && cur === +b.dataset.s) link(+b.dataset.ln); }, 60); } else HS.time({ at: +b.dataset.s }); };
    const r = $(`[data-r="${at == null ? cur : at}"]`); if (r) scrollTo(0, Math.max(0, r.getBoundingClientRect().top + scrollY - 190)); HS.say([]);
  }
  HS.table = at => table(at);
})();
