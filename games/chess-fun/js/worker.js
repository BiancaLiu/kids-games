/* 【worker.js】電腦對手在背景想，畫面才不會卡住 */
importScripts('xq.js', 'ch.js', 'gm.js', 'ot.js', 'bq.js', 'ck.js', 'go.js', 'brain.js', 'review.js');
onmessage = e => { const { id, kind, q } = e.data; let r = null; try { r = BRAIN[kind](q); } catch (x) { r = { err: String(x) }; } postMessage({ id, r }); };
