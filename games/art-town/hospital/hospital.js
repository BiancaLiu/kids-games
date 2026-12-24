/* 【hospital/hospital.js】醫院：科別、認識身體 */
/* ===== 醫院：各科別和認識身體 ===== */
// 科別：[代號, 圖, 中文, 英文, 介紹, 相關的字]
const DEPTS = [
  ['d_internal', '🩺', '內科', 'Internal medicine', '發燒、咳嗽、肚子痛，先看內科。醫生會用聽診器聽心跳和呼吸。', ['stethoscope', 'fever', 'thermometer']],
  ['d_surgery', '🏥', '外科', 'Surgery', '受傷要縫傷口、或是需要開刀，外科醫生會幫忙。開刀時病人會睡著，不會痛。', ['surgeon', 'stitches', 'bandage']],
  ['d_kids', '🧸', '小兒科', 'Pediatrics', '專門照顧小朋友的醫生。打預防針、量身高體重也在這裡。', ['vaccine', 'height', 'doctor']],
  ['d_dentist', '🦷', '牙科', 'Dentist', '檢查牙齒、補蛀牙。每天早晚刷牙，少吃糖，牙齒才會健康。', ['tooth', 'cavity', 'toothbrush']],
  ['d_eye', '👁️', '眼科', 'Eye doctor', '檢查眼睛和視力。看書看螢幕要離遠一點，常常看遠方讓眼睛休息。', ['eyechart', 'glasses', 'eyes']],
  ['d_ent', '👂', '耳鼻喉科', 'Ear, nose and throat', '耳朵痛、鼻塞、喉嚨痛，可以看耳鼻喉科。', ['ears', 'nose', 'throat']],
  ['d_skin', '🖐️', '皮膚科', 'Skin doctor', '皮膚癢、長疹子、被蚊子咬腫起來，可以看皮膚科。出太陽要擦防曬。', ['skin', 'mosquito', 'sunscreen']],
  ['d_bone', '🦴', '骨科', 'Bone doctor', '骨頭斷了或扭到腳，骨科醫生會照 X 光，需要時打石膏固定。', ['xray', 'crutch', 'bones']],
  ['d_chinese', '🌿', '中醫', 'Chinese medicine', '中醫是傳統的醫學。醫生會看舌頭、把脈，也可能用針灸或草藥幫忙調養身體。', ['pulse', 'acupuncture', 'herbs']],
  ['d_er', '🚑', '急診', 'Emergency room', '很緊急、很嚴重的時候要去急診。在台灣打 119 可以叫救護車。', ['ambulance', 'wheelchair', 'nurse']]
];
// 醫院裡的字：[代號, 圖, 中文, 英文]
const HWORDS = [
 ['doctor', '🧑‍⚕️', '醫生', 'Doctor'],
 ['nurse', '👩‍⚕️', '護理師', 'Nurse'],
 ['patient', '🛌', '病人', 'Patient'],
 ['medicine', '💊', '藥', 'Medicine'],
 ['stethoscope', '🩺', '聽診器', 'Stethoscope'],
 ['fever', '🤒', '發燒', 'Fever'],
 ['surgeon', '🧑‍⚕️', '外科醫生', 'Surgeon'],
 ['stitches', '🧵', '縫傷口', 'Stitches'],
 ['vaccine', '💉', '預防針', 'Vaccine'],
 ['height', '📏', '身高', 'Height'],
 ['tooth', '🦷', '牙齒', 'Tooth'],
 ['cavity', '🍬', '蛀牙', 'Cavity'],
 ['eyechart', '🔤', '視力表', 'Eye chart'],
 ['throat', '🗣️', '喉嚨', 'Throat'],
 ['mosquito', '🦟', '蚊子', 'Mosquito'],
 ['xray', '🩻', 'X 光', 'X-ray'],
 ['crutch', '🩼', '拐杖', 'Crutch'],
 ['pulse', '💓', '把脈', 'Pulse'],
 ['acupuncture', '📍', '針灸', 'Acupuncture'],
 ['herbs', '🌿', '草藥', 'Herbs'],
 ['ambulance', '🚑', '救護車', 'Ambulance'],
 ['wheelchair', '🦽', '輪椅', 'Wheelchair']
];
// 器官：[代號, 中文, 英文, 介紹, 顏色]
const ORGANS = [
  ['brain', '腦', 'Brain', '身體的指揮中心。想事情、記東西、說話、動手動腳，都是腦在指揮。', '#f4a6b8'],
  ['lungs', '肺', 'Lungs', '有左右兩個。吸氣時把空氣裡的氧氣帶進身體，吐氣時把二氧化碳送出去。', '#f59aa8'],
  ['heart', '心臟', 'Heart', '像幫浦一樣一直跳，把血液送到全身。大小差不多和自己的拳頭一樣。', '#e2445a'],
  ['liver', '肝臟', 'Liver', '肚子裡很大的器官，幫忙處理吃進來的養分，也幫忙清除對身體不好的東西。', '#b8614a'],
  ['stomach', '胃', 'Stomach', '像一個會動的袋子，把吃進來的食物和胃液攪在一起，慢慢消化。', '#f2a65a'],
  ['smallint', '小腸', 'Small intestine', '很長很長，捲在肚子中間，負責吸收食物裡的養分。', '#f7b8a2'],
  ['largeint', '大腸', 'Large intestine', '圍在小腸外面，吸收剩下的水分，把用不到的東西變成便便。', '#d98a6c'],
  ['kidneys', '腎臟', 'Kidneys', '有兩個，形狀像豆子，在背後腰的地方。它們過濾血液，把多餘的水和廢物變成尿尿。', '#c0504d'],
  ['bladder', '膀胱', 'Bladder', '把尿尿存起來，裝滿了就會想上廁所。', '#f6d55c']
];
// 外面看得到的、全身都有的：[代號, 圖, 中文, 英文, 介紹]
const BODYP = [
  ['eyes', '👀', '眼睛', 'Eyes', '看東西、分辨顏色。看書要保持距離，常常看遠方休息。'],
  ['ears', '👂', '耳朵', 'Ears', '聽聲音。耳朵裡面還能幫我們保持平衡。'],
  ['nose', '👃', '鼻子', 'Nose', '聞味道，也讓空氣進出身體。'],
  ['mouth', '👄', '嘴巴', 'Mouth', '吃東西、喝水、說話和唱歌。'],
  ['teeth', '🦷', '牙齒', 'Teeth', '把食物咬斷、磨碎。小朋友會換牙，大人的牙齒要用一輩子。'],
  ['tongue', '👅', '舌頭', 'Tongue', '嚐出酸、甜、苦、鹹等味道，也幫忙說話。'],
  ['skin', '✋', '皮膚', 'Skin', '包住全身、保護身體，也能感覺冷、熱、痛和摸到的東西。'],
  ['bones', '🦴', '骨頭', 'Bones', '撐起身體，保護腦和心臟。大人全身大約有 206 塊骨頭。'],
  ['muscles', '💪', '肌肉', 'Muscles', '拉動骨頭，讓我們跑、跳、拿東西。心臟也是一種肌肉喔。'],
  ['blood', '🩸', '血液', 'Blood', '在血管裡流動，把氧氣和養分送到全身。']
];
// 身體圖（原創，Q 版小朋友，器官寶寶有小臉；座標 viewBox 70 -6 270 540）
const ORG_SHAPE = {
  brain: '<path d="M150 95 C140 60 175 40 200 48 C225 40 260 60 250 95 C255 110 235 118 200 114 C165 118 145 110 150 95Z" fill="#FFB3CF" stroke="#E57FA6" stroke-width="3"/><path d="M200 52 L200 108 M165 72 q10 -8 20 0 M215 70 q10 -8 22 2" stroke="#E57FA6" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle stroke="none" cx="192.2" cy="90" r="3.5999999999999996" fill="#8A3A5C"/><circle stroke="none" cx="207.8" cy="90" r="3.5999999999999996" fill="#8A3A5C"/><circle stroke="none" cx="193.39999999999998" cy="88.65" r="1.35" fill="#fff"/><circle stroke="none" cx="209.0" cy="88.65" r="1.35" fill="#fff"/><path d="M196.1 94.5 Q200 98.7 203.9 94.5" stroke="#8A3A5C" stroke-width="1.9500000000000002" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="186.5" cy="94.5" rx="3.9000000000000004" ry="2.4000000000000004" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="213.5" cy="94.5" rx="3.9000000000000004" ry="2.4000000000000004" fill="#FF7FA0" opacity=".55"/>',
  lungs: '<path d="M200 204 L200 228 M200 228 L186 240 M200 228 L214 240" stroke="#EE91AB" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M188 236 C170 228 140 250 138 292 C137 308 150 314 166 308 L190 298 Z" fill="#FFC4D3" stroke="#EE91AB" stroke-width="3" stroke-linejoin="round"/><path d="M212 236 C230 228 260 250 262 292 C263 308 250 314 234 308 L210 298 Z" fill="#FFC4D3" stroke="#EE91AB" stroke-width="3" stroke-linejoin="round"/><circle stroke="none" cx="156.28" cy="286" r="2.64" fill="#8A3A5C"/><circle stroke="none" cx="167.72" cy="286" r="2.64" fill="#8A3A5C"/><circle stroke="none" cx="157.16" cy="285.01" r="0.9900000000000001" fill="#fff"/><circle stroke="none" cx="168.6" cy="285.01" r="0.9900000000000001" fill="#fff"/><path d="M159.14 289.3 Q162 292.38 164.86 289.3" stroke="#8A3A5C" stroke-width="1.4300000000000002" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="152.1" cy="289.3" rx="2.8600000000000003" ry="1.7600000000000002" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="171.9" cy="289.3" rx="2.8600000000000003" ry="1.7600000000000002" fill="#FF7FA0" opacity=".55"/><circle stroke="none" cx="232.28" cy="286" r="2.64" fill="#8A3A5C"/><circle stroke="none" cx="243.72" cy="286" r="2.64" fill="#8A3A5C"/><circle stroke="none" cx="233.16" cy="285.01" r="0.9900000000000001" fill="#fff"/><circle stroke="none" cx="244.6" cy="285.01" r="0.9900000000000001" fill="#fff"/><path d="M235.14 289.3 Q238 292.38 240.86 289.3" stroke="#8A3A5C" stroke-width="1.4300000000000002" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="228.1" cy="289.3" rx="2.8600000000000003" ry="1.7600000000000002" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="247.9" cy="289.3" rx="2.8600000000000003" ry="1.7600000000000002" fill="#FF7FA0" opacity=".55"/>',
  heart: '<path d="M208 292 C190 278 180 268 180 256 C180 246 188 240 196 240 C202 240 206 244 208 248 C210 244 214 240 220 240 C228 240 236 246 236 256 C236 268 226 278 208 292Z" fill="#FF5C7A" stroke="#D93A5B" stroke-width="3" stroke-linejoin="round"/><ellipse cx="191" cy="250" rx="3.5" ry="5" fill="#fff" opacity=".7"/><circle stroke="none" cx="201.24" cy="262" r="3.12" fill="#5A1424"/><circle stroke="none" cx="214.76" cy="262" r="3.12" fill="#5A1424"/><circle stroke="none" cx="202.28" cy="260.83" r="1.1700000000000002" fill="#fff"/><circle stroke="none" cx="215.79999999999998" cy="260.83" r="1.1700000000000002" fill="#fff"/><path d="M204.62 265.9 Q208 269.54 211.38 265.9" stroke="#5A1424" stroke-width="1.6900000000000002" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="196.3" cy="265.9" rx="3.3800000000000003" ry="2.08" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="219.7" cy="265.9" rx="3.3800000000000003" ry="2.08" fill="#FF7FA0" opacity=".55"/>',
  liver: '<path d="M140 314 C150 302 190 300 214 306 C222 308 222 318 212 324 C195 338 165 346 148 342 C136 338 134 322 140 314Z" fill="#E48A6C" stroke="#B8614A" stroke-width="3" stroke-linejoin="round"/><circle cx="198" cy="332" r="4" fill="#9BD66A"/><circle stroke="none" cx="165.76" cy="320" r="2.88" fill="#5A2A1C"/><circle stroke="none" cx="178.24" cy="320" r="2.88" fill="#5A2A1C"/><circle stroke="none" cx="166.72" cy="318.92" r="1.08" fill="#fff"/><circle stroke="none" cx="179.20000000000002" cy="318.92" r="1.08" fill="#fff"/><path d="M168.88 323.6 Q172 326.96 175.12 323.6" stroke="#5A2A1C" stroke-width="1.56" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="161.2" cy="323.6" rx="3.12" ry="1.92" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="182.8" cy="323.6" rx="3.12" ry="1.92" fill="#FF7FA0" opacity=".55"/>',
  stomach: '<path d="M226 304 C246 294 268 306 263 328 C258 346 236 352 222 342 C214 336 218 326 228 328 C238 330 246 324 244 315 C242 308 234 306 226 310 Z" fill="#FFB86B" stroke="#E08A35" stroke-width="3" stroke-linejoin="round"/><circle stroke="none" cx="245.32" cy="316" r="2.16" fill="#6A3A10"/><circle stroke="none" cx="254.68" cy="316" r="2.16" fill="#6A3A10"/><circle stroke="none" cx="246.04" cy="315.19" r="0.81" fill="#fff"/><circle stroke="none" cx="255.4" cy="315.19" r="0.81" fill="#fff"/><path d="M247.66 318.7 Q250 321.22 252.34 318.7" stroke="#6A3A10" stroke-width="1.1700000000000002" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="241.9" cy="318.7" rx="2.3400000000000003" ry="1.4400000000000002" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="258.1" cy="318.7" rx="2.3400000000000003" ry="1.4400000000000002" fill="#FF7FA0" opacity=".55"/>',
  smallint: '<path d="M176 368 H224 Q232 368 232 376 Q232 384 224 384 H176 Q168 384 168 392 Q168 400 176 400 H210" stroke="#F09A8C" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M176 368 H224 Q232 368 232 376 Q232 384 224 384 H176 Q168 384 168 392 Q168 400 176 400 H210" stroke="#FFD1C7" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle stroke="none" cx="196.36" cy="367" r="1.68" fill="#7A3A30"/><circle stroke="none" cx="203.64" cy="367" r="1.68" fill="#7A3A30"/><circle stroke="none" cx="196.92000000000002" cy="366.37" r="0.63" fill="#fff"/><circle stroke="none" cx="204.2" cy="366.37" r="0.63" fill="#fff"/><path d="M198.18 369.1 Q200 371.06 201.82 369.1" stroke="#7A3A30" stroke-width="0.9099999999999999" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="193.7" cy="369.1" rx="1.8199999999999998" ry="1.1199999999999999" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="206.3" cy="369.1" rx="1.8199999999999998" ry="1.1199999999999999" fill="#FF7FA0" opacity=".55"/>',
  largeint: '<path d="M156 420 L156 360 Q156 348 168 348 L232 348 Q244 348 244 360 L244 410" stroke="#D98A5E" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 420 L156 360 Q156 348 168 348 L232 348 Q244 348 244 360 L244 410" stroke="#FFC08F" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 420 L156 360 Q156 348 168 348 L232 348 Q244 348 244 360 L244 410" stroke="#F0A070" stroke-width="12" fill="none" stroke-dasharray="2 8"/><circle stroke="none" cx="195.58" cy="347" r="2.04" fill="#6A3A10"/><circle stroke="none" cx="204.42" cy="347" r="2.04" fill="#6A3A10"/><circle stroke="none" cx="196.26000000000002" cy="346.235" r="0.765" fill="#fff"/><circle stroke="none" cx="205.1" cy="346.235" r="0.765" fill="#fff"/><path d="M197.79 349.55 Q200 351.93 202.21 349.55" stroke="#6A3A10" stroke-width="1.105" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="192.35" cy="349.55" rx="2.21" ry="1.36" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="207.65" cy="349.55" rx="2.21" ry="1.36" fill="#FF7FA0" opacity=".55"/>',
  kidneys: '<path d="M150 340 C140 340 136 352 140 362 C144 372 154 370 154 362 C150 358 150 350 156 346 C156 342 154 340 150 340Z" fill="#E0706C" stroke="#B04845" stroke-width="2"/><path d="M250 340 C260 340 264 352 260 362 C256 372 246 370 246 362 C250 358 250 350 244 346 C244 342 246 340 250 340Z" fill="#E0706C" stroke="#B04845" stroke-width="2"/><circle stroke="none" cx="143.88" cy="355" r="1.44" fill="#5A1A18"/><circle stroke="none" cx="150.12" cy="355" r="1.44" fill="#5A1A18"/><circle stroke="none" cx="144.35999999999999" cy="354.46" r="0.54" fill="#fff"/><circle stroke="none" cx="150.6" cy="354.46" r="0.54" fill="#fff"/><path d="M145.44 356.8 Q147 358.48 148.56 356.8" stroke="#5A1A18" stroke-width="0.78" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="141.6" cy="356.8" rx="1.56" ry="0.96" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="152.4" cy="356.8" rx="1.56" ry="0.96" fill="#FF7FA0" opacity=".55"/><circle stroke="none" cx="249.88" cy="355" r="1.44" fill="#5A1A18"/><circle stroke="none" cx="256.12" cy="355" r="1.44" fill="#5A1A18"/><circle stroke="none" cx="250.35999999999999" cy="354.46" r="0.54" fill="#fff"/><circle stroke="none" cx="256.6" cy="354.46" r="0.54" fill="#fff"/><path d="M251.44 356.8 Q253 358.48 254.56 356.8" stroke="#5A1A18" stroke-width="0.78" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="247.6" cy="356.8" rx="1.56" ry="0.96" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="258.4" cy="356.8" rx="1.56" ry="0.96" fill="#FF7FA0" opacity=".55"/>',
  bladder: '<ellipse cx="200" cy="422" rx="15" ry="12" fill="#FFE36E" stroke="#E0BB2E" stroke-width="3"/><circle stroke="none" cx="195.06" cy="421" r="2.28" fill="#6A5410"/><circle stroke="none" cx="204.94" cy="421" r="2.28" fill="#6A5410"/><circle stroke="none" cx="195.82" cy="420.145" r="0.855" fill="#fff"/><circle stroke="none" cx="205.7" cy="420.145" r="0.855" fill="#fff"/><path d="M197.53 423.85 Q200 426.51 202.47 423.85" stroke="#6A5410" stroke-width="1.2349999999999999" fill="none" stroke-linecap="round"/><ellipse stroke="none" cx="191.45" cy="423.85" rx="2.4699999999999998" ry="1.52" fill="#FF7FA0" opacity=".55"/><ellipse stroke="none" cx="208.55" cy="423.85" rx="2.4699999999999998" ry="1.52" fill="#FF7FA0" opacity=".55"/>'
};
// 身體上的位置：腦縮小放進頭頂的窗口（不畫小臉），心臟縮小放在兩肺中間
const ORG_FIG = {
 brain: '<g transform="translate(200 72) scale(.72) translate(-200 -80)"><path d="M150 95 C140 60 175 40 200 48 C225 40 260 60 250 95 C255 110 235 118 200 114 C165 118 145 110 150 95Z" fill="#FFB3CF" stroke="#E57FA6" stroke-width="3"/><path d="M200 52 L200 108 M165 72 q10 -8 20 0 M215 70 q10 -8 22 2" stroke="#E57FA6" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>',
 heart: '<g transform="translate(208 268) scale(.78) translate(-208 -268)">' + ORG_SHAPE.heart + '</g>'
};
const ORG_G = (k, extra, fig) => `<g${extra || ''}>${(fig && ORG_FIG[k]) || ORG_SHAPE[k]}</g>`;
const ORG_ICON = k => `<svg viewBox="${{ brain: '140 38 120 86', lungs: '132 198 136 120', heart: '172 232 72 68', liver: '130 296 96 56', stomach: '208 290 64 64', smallint: '158 358 84 52', largeint: '138 334 124 100', kidneys: '126 330 148 48', bladder: '180 404 40 36' }[k]}" width="58" height="52" style="vertical-align:middle">${ORG_G(k)}</svg>`;
function bodySvg(sel) {
  return `<svg class="bodysvg" viewBox="70 -6 270 540" role="img" aria-label="Organs inside the body">
  <ellipse cx="200" cy="522" rx="105" ry="10" fill="#BFE0F5"/><path d="M118 228 C94 244 86 290 88 330" stroke="#FFDCC0" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M282 228 C312 218 324 190 320 164" stroke="#FFDCC0" stroke-width="30" stroke-linecap="round" fill="none"/><circle cx="88" cy="338" r="18" fill="#FFD0AE"/><circle cx="320" cy="154" r="18" fill="#FFD0AE"/><rect x="152" y="430" width="38" height="72" rx="16" fill="#FFDCC0"/><rect x="210" y="430" width="38" height="72" rx="16" fill="#FFDCC0"/><path d="M140 512 C140 492 194 490 194 506 L194 514 Q194 518 190 518 L144 518 Q140 518 140 512Z" fill="#FF8FB1"/><path d="M206 506 C206 490 260 492 260 512 Q260 518 256 518 L210 518 Q206 518 206 514Z" fill="#FF8FB1"/><rect x="112" y="196" width="176" height="252" rx="60" fill="#FFDCC0"/><rect x="130" y="212" width="140" height="226" rx="46" fill="#FFF8F0" stroke="#FFC9D6" stroke-width="3" stroke-dasharray="6 6"/><circle cx="116" cy="128" r="14" fill="#FFD0AE"/><circle cx="284" cy="128" r="14" fill="#FFD0AE"/><circle cx="200" cy="118" r="86" fill="#FFDCC0"/><ellipse cx="200" cy="74" rx="52" ry="38" fill="#FFF8F0" stroke="#FFC9D6" stroke-width="3" stroke-dasharray="6 6"/><path d="M102 61 Q102 70 111 70 Q102 70 102 79 Q102 70 93 70 Q102 70 102 61Z" fill="#FFD54A"/><path d="M300 85 Q300 92 307 92 Q300 92 300 99 Q300 92 293 92 Q300 92 300 85Z" fill="#FF8FB1"/><path d="M92 224 Q92 230 98 230 Q92 230 92 236 Q92 230 86 230 Q92 230 92 224Z" fill="#8FD3FF"/>
  ${ORGANS.slice().sort((a, b) => (b[0] === 'kidneys') - (a[0] === 'kidneys')).map(o => ORG_G(o[0], ` class="org${sel === o[0] ? ' on' : ''}" data-org="${o[0]}" tabindex="0" role="button" aria-label="${o[2]} ${o[1]}"`, true)).join('')}
  </svg>`;
}
let hospTab = 'dept', orgSel = 'heart', bodyQ = null;
function openHospital(keep) {
  const tabs = `<div class="tabs" style="margin-top:0"><button data-htab="dept" aria-pressed="${hospTab === 'dept'}">🩺 Doctors <span class="zb">看醫生</span></button><button data-htab="body" aria-pressed="${hospTab === 'body'}">🫀 My body <span class="zb">認識身體</span></button><button data-htab="quiz" aria-pressed="${hospTab === 'quiz'}">🔎 Find it <span class="zb">找器官遊戲</span></button></div>`;
  let html = placeHead('🏥', '醫院', 'Hospital', 'hospital') + tabs;
  if (hospTab === 'dept') {
    html += `<p class="lead">Sick or hurt? Which doctor do you see? Tap to hear the English. Only doctors and grown-ups decide about medicine. Never take it by yourself.<span class="zb">生病或受傷的時候，要看哪一科呢？點一科聽英文。藥要由醫生和大人決定，自己不可以亂吃。</span></p><div class="words">${HWORDS.slice(0, 4).map(x => `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${x[1]}"><b>${x[1]}</b>${esc(x[3])}<small>${x[2]}</small></button>`).join('')}</div><div class="depts">${DEPTS.map(d => `<div class="dept"><button class="dh" data-say="${d[0]}" data-en="${esc(d[3])}" data-zh="${esc(d[2])}" data-e="${d[1]}"><b>${d[1]}</b><span><strong>${esc(d[3])} 🔊</strong><small>${d[2]}</small></span></button><p>${TXT_EN[d[0]]}<span class="zb">${d[4]}</span></p><div class="dt">${d[5].map(k => { const x = HWORDS.find(h => h[0] === k) || BODYP.find(h => h[0] === k) || THINGS.find(h => h[0] === k) || (k === 'glasses' ? ['glasses', '👓', '眼鏡', 'Glasses'] : null); return x ? `<button data-say="${x[0]}" data-en="${esc(x[3])}" data-zh="${esc(x[2])}" data-e="${x[1]}">${x[1]} ${esc(x[3])} <span class="zh">${x[2]}</span></button>` : ''; }).join('')}</div></div>`).join('')}</div>`;
  } else if (hospTab === 'body') {
    const o = ORGANS.find(x => x[0] === orgSel) || BODYP.find(x => x[0] === orgSel), isOrg = ORGANS.some(x => x[0] === orgSel);
    html += `<p class="lead">Tap a part of the body to hear it and learn what it does.<span class="zb">點身體裡的器官，聽英文、看它在做什麼。</span></p><div class="bodywrap">${bodySvg(orgSel)}<div class="orginfo" id="orgInfo">${o ? `<div class="oi-e">${isOrg ? ORG_ICON(o[0]) : o[1]}</div><strong>${esc(isOrg ? o[2] : o[3])} <span class="zh">${isOrg ? o[1] : o[2]}</span></strong><button class="btn small ghost" data-say="${o[0]}" data-en="${esc(isOrg ? o[2] : o[3])}" data-zh="${esc(isOrg ? o[1] : o[2])}" data-e="${esc(isOrg ? ORG_ICON(o[0]) : o[1])}">🔊 ${esc(isOrg ? o[2] : o[3])}</button><p>${TXT_EN[o[0]]}<span class="zb">${isOrg ? o[3] : o[4]}</span></p>` : ''}</div></div>
      <h3>Inside my body <span class="zh">身體裡面的器官</span></h3><div class="words">${ORGANS.map(x => `<button data-org="${x[0]}"${x[0] === orgSel ? ' class="on"' : ''}><b>${ORG_ICON(x[0])}</b>${esc(x[2])}<small>${x[1]}</small></button>`).join('')}</div>
      <h3>All over my body <span class="zh">全身都有的</span></h3><div class="words">${BODYP.map(x => `<button data-org="${x[0]}"${x[0] === orgSel ? ' class="on"' : ''}><b>${x[1]}</b>${esc(x[3])}<small>${x[2]}</small></button>`).join('')}</div>`;
  } else {
    if (!bodyQ) bodyQ = { n: 0, ok: 0, ask: null, done: false };
    if (!bodyQ.ask && !bodyQ.done) bodyQ.ask = ORGANS[Math.floor(Math.random() * ORGANS.length)][0];
    const q = ORGANS.find(x => x[0] === bodyQ.ask);
    html += bodyQ.done ? `<div class="card" style="text-align:center;font-weight:700"><div style="font-size:48px">🏅</div><p>${bodyQ.ok} / 10 right! You got ${bodyQ.ok} coins!<span class="zb">答對 ${bodyQ.ok} / 10 題，拿到 ${bodyQ.ok} 個金幣！</span></p><button class="btn" id="bqAgain">Play again <span class="zh">再玩一次</span></button></div>`
      : `<p class="lead">Listen, then tap that part on the body. 1 coin for each right answer, 10 questions. (Question ${bodyQ.n + 1}, ${bodyQ.ok} right)<span class="zb">聽英文，在身體上點出那個器官。答對一題 1 金幣，一輪 10 題。（第 ${bodyQ.n + 1} 題，答對 ${bodyQ.ok} 題）</span></p><div class="bqask"><button class="btn blue" data-say="${q[0]}" data-en="${esc(q[2])}" data-zh="${esc(q[1])}" data-e="${esc(ORG_ICON(q[0]))}">🔊 Find the ${esc(q[2].toLowerCase())}</button><span class="zh">找出「${q[1]}」</span></div><div class="bodywrap quiz">${bodySvg(null)}</div>`;
  }
  showPlace(html, keep);
  if (hospTab === 'quiz' && !bodyQ.done && !keep) { const a = bodyQ.ask, o = ORGANS.find(x => x[0] === a); setTimeout(() => { if (bodyQ && bodyQ.ask === a) speak('Find the ' + o[2].toLowerCase(), 'find_' + a); }, 300); }
}
function hospClick(b) {
  if (b.dataset.htab) { S.tap(); hospTab = b.dataset.htab; if (hospTab === 'quiz') bodyQ = null; return openHospital(), true; }
  if (b.id === 'bqAgain') { S.tap(); bodyQ = null; return openHospital(), true; }
  const org = b.dataset.org; if (!org) return false;
  if (hospTab === 'quiz' && bodyQ && !bodyQ.done) {
    const right = org === bodyQ.ask, q = ORGANS.find(x => x[0] === bodyQ.ask);
    bodyQ.n++; if (right) { bodyQ.ok++; S.ok(); toast(`Right! This is the ${q[2].toLowerCase()}.|答對了！這是${q[1]}`); } else { S.no(); toast(`Not quite. The ${q[2].toLowerCase()} is the part that lights up.|不對喔，${q[1]}在亮起來的地方`); }
    const g = $('placeView').querySelector(`.bodysvg [data-org="${bodyQ.ask}"]`); if (g) g.classList.add('on');
    teach({ e: ORG_ICON(q[0]), n: q[1], en: q[2], sor: q[0] });
    bodyQ.ask = null;
    if (bodyQ.n >= 10) { bodyQ.done = true; if (bodyQ.ok) addLed('body', { coin: bodyQ.ok }); confetti(['🫀', '🧠', '🫁', '💰']); }
    setTimeout(() => { if (hospTab === 'quiz' && !$('placeView').hidden) openHospital(); }, right ? 1100 : 1700);
    return true;
  }
  S.tap(); orgSel = org; openHospital(true);
  const o = ORGANS.find(x => x[0] === org), p = BODYP.find(x => x[0] === org);
  teach(o ? { e: ORG_ICON(o[0]), n: o[1], en: o[2], sor: o[0] } : { e: p[1], n: p[2], en: p[3], sor: p[0] });
  return true;
}
