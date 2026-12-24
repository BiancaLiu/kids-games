/* 【astro/astro.js】天文館：太陽系、星座、銀河、四季星空、小測驗 */
/* ===== 天文館：太陽系、月亮、星座、太空小百科、天文小測驗 ===== */
// [代號, 中文, 英文, 大小, 顏色, 英文小知識, 中文小知識]
const PLANETS = [
  ['sun', '太陽', 'Sun', 66, 'radial-gradient(circle at 40% 40%,#fff6a8,#ffd23f 45%,#ff8f00)', 'The Sun is a star. It gives us light and heat.', '太陽是一顆恆星，給我們光和熱。'],
  ['mercury', '水星', 'Mercury', 16, 'radial-gradient(circle at 35% 35%,#e0dbd3,#9e958a)', 'Mercury is the closest planet to the Sun.', '水星是離太陽最近的行星。'],
  ['venus', '金星', 'Venus', 25, 'radial-gradient(circle at 35% 35%,#fff0c2,#e2b65c)', 'Venus is the hottest planet.', '金星是最熱的行星。'],
  ['earth', '地球', 'Earth', 27, 'radial-gradient(circle at 30% 30%,#7fd36b 0 18%,transparent 19%),radial-gradient(circle at 65% 60%,#5cb85c 0 16%,transparent 17%),radial-gradient(circle at 35% 35%,#7ec3ff,#1e6fd9)', 'Earth is our home. It has air and water.', '地球是我們的家，有空氣和水。'],
  ['mars', '火星', 'Mars', 20, 'radial-gradient(circle at 35% 35%,#ff9e7a,#c1440e)', 'Mars is the red planet.', '火星是紅色的行星。'],
  ['jupiter', '木星', 'Jupiter', 56, 'repeating-linear-gradient(180deg,#e9c99c 0 12%,#c98b52 12% 20%,#f1dcbc 20% 30%),#d9a066', 'Jupiter is the biggest planet.', '木星是最大的行星。'],
  ['saturn', '土星', 'Saturn', 46, 'radial-gradient(circle at 35% 35%,#fff1c4,#d9b763)', 'Saturn has big, beautiful rings.', '土星有又大又漂亮的光環。'],
  ['uranus', '天王星', 'Uranus', 34, 'radial-gradient(circle at 35% 35%,#d8fbff,#6fd3dc)', 'Uranus spins on its side.', '天王星是側躺著轉的。'],
  ['neptune', '海王星', 'Neptune', 33, 'radial-gradient(circle at 35% 35%,#9dc0ff,#2c52c9)', 'Neptune is the farthest planet from the Sun.', '海王星是離太陽最遠的行星。']];
const MOONS = [['mp_new', '🌑', '新月', 'New moon'], ['mp_crescent', '🌒', '眉月', 'Crescent moon'], ['mp_half', '🌓', '上弦月', 'Half moon'], ['mp_gibbous', '🌔', '盈凸月', 'Gibbous moon'], ['mp_full', '🌕', '滿月', 'Full moon']];
const MOONFACT = [['spf_moon', 'The Moon goes around the Earth.', '月亮繞著地球轉。'], ['spf_moonlight', 'The Moon does not make its own light. It shines with light from the Sun.', '月亮自己不會發光，是太陽的光照在它身上。'], ['spf_moonmonth', 'The Moon changes its shape over about one month.', '月亮大約一個月變完一輪形狀。']];
// 星座：[代號, 中文, 英文, 星星座標, 連線, 英文小知識, 中文小知識]
const CONS = [
  ['con_bigdipper', '北斗七星', 'Big Dipper', [[8, 30], [24, 27], [38, 33], [50, 42], [54, 64], [80, 68], [84, 45]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]], 'The Big Dipper looks like a big spoon.', '北斗七星看起來像一支大湯匙。'],
  ['con_orion', '獵戶座', 'Orion', [[50, 8], [32, 20], [68, 22], [43, 50], [50, 52], [57, 54], [34, 86], [68, 84]], [[1, 0], [0, 2], [1, 3], [2, 5], [3, 4], [4, 5], [3, 6], [5, 7]], 'Orion has three stars in a row, like a belt.', '獵戶座有三顆排成一排的星星，像一條腰帶。'],
  ['con_cassiopeia', '仙后座', 'Cassiopeia', [[8, 34], [29, 66], [50, 40], [71, 68], [92, 30]], [[0, 1], [1, 2], [2, 3], [3, 4]], 'Cassiopeia looks like the letter W.', '仙后座看起來像英文字母 W。'],
  [
 'con_scorpius',
 '天蠍座',
 'Scorpius',
 [[22, 22], [30, 33], [36, 44], [42, 56], [45, 68], [53, 79], [65, 85], [77, 80], [83, 69], [76, 62], [10, 30], [24, 8]],
 [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [0, 10], [0, 11]],
 'Scorpius looks like a scorpion with a curly tail.',
 '天蠍座像一隻有彎彎尾巴的蠍子。'
],
  ['con_leo', '獅子座', 'Leo', [[30, 18], [18, 28], [20, 44], [34, 52], [64, 50], [86, 64], [74, 36]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]], 'Leo looks like a lion.', '獅子座看起來像一隻獅子。'],
  ['con_polaris', '北極星', 'North Star', [[50, 50]], [], 'The North Star helps people find north.', '北極星可以幫人找到北方。']];
const SPACEW = [
 ['sw_astronaut', '🧑‍🚀', '太空人', 'Astronaut'],
 ['sw_rocket', '🚀', '火箭', 'Rocket'],
 ['sw_telescope', '🔭', '望遠鏡', 'Telescope'],
 ['sw_satellite', '🛰️', '人造衛星', 'Satellite'],
 ['sw_comet', '☄️', '彗星', 'Comet'],
 ['sw_shootingstar', '🌠', '流星', 'Shooting star'],
 ['sw_galaxy', '🌌', '銀河', 'Galaxy'],
 ['sw_star', '⭐', '星星', 'Star'],
 ['sw_planet', '🪐', '行星', 'Planet'],
 ['sw_ufo', '🛸', '幽浮', 'UFO']
];
// 測驗：[代號, 英文題目, 中文題目, 答案, 選項來源]
const AQ = [
 ['q_biggest', 'Which planet is the biggest?', '哪一顆行星最大？', 'jupiter', 'p'],
 ['q_red', 'Which one is the red planet?', '哪一顆是紅色的行星？', 'mars', 'p'],
 ['q_rings', 'Which planet has big rings?', '哪一顆行星有大大的光環？', 'saturn', 'p'],
 ['q_home', 'Which planet is our home?', '哪一顆行星是我們的家？', 'earth', 'p'],
 ['q_closest', 'Which planet is the closest to the Sun?', '哪一顆行星離太陽最近？', 'mercury', 'p'],
 ['q_hottest', 'Which planet is the hottest?', '哪一顆行星最熱？', 'venus', 'p'],
 ['q_farthest', 'Which planet is the farthest from the Sun?', '哪一顆行星離太陽最遠？', 'neptune', 'p'],
 ['q_side', 'Which planet spins on its side?', '哪一顆行星側躺著轉？', 'uranus', 'p'],
 ['q_star', 'Which one is a star?', '哪一個是恆星？', 'sun', 'p'],
 ['q_full', 'Which one is a full moon?', '哪一個是滿月？', 'mp_full', 'm'],
 ['q_new', 'Which one is a new moon?', '哪一個是新月？', 'mp_new', 'm'],
 ['q_spoon', 'Which one looks like a big spoon?', '哪一個看起來像大湯匙？', 'con_bigdipper', 'c'],
 ['q_w', 'Which one looks like the letter W?', '哪一個看起來像字母 W？', 'con_cassiopeia', 'c'],
 ['q_belt', 'Which one has three stars in a row?', '哪一個有三顆排成一排的星星？', 'con_orion', 'c']
];
/* ===== 天文館加碼：銀河、四季星空、更多「為什麼」 ===== */
WHY.push(
  ['day', '🌗', 'Why do we have day and night?', '為什麼有白天和黑夜？'],
  ['seasons', '🍂', 'Why do we have four seasons?', '為什麼有春夏秋冬？'],
  ['sky', '🌤️', 'Why is the sky blue?', '天空為什麼是藍色的？'],
  ['rainbow', '🌈', 'How is a rainbow made?', '彩虹是怎麼來的？'],
  ['twinkle', '✨', 'Why do stars twinkle?', '星星為什麼會一閃一閃？'],
  ['gravity', '🍎', "Why don't we fall off the Earth?", '我們為什麼不會從地球掉下去？'],
  ['thunder', '⚡', 'Why do we see lightning before thunder?', '為什麼先看到閃電，才聽到雷聲？'],
  ['dino', '🦕', 'Where did the dinosaurs go?', '恐龍到哪裡去了？']);
Object.assign(WHYS, {
  day: [
 ['The Earth spins around and around, like a spinning top.', '地球一直在自己轉圈圈，像一個陀螺。', '🌍🌀'],
 ['It takes one day, 24 hours, to spin once.', '轉一圈要一天，也就是 24 小時。', '🌍🕛'],
 ['The side facing the Sun has day. The other side has night.', '面向太陽的那一邊是白天，背對太陽的那一邊是晚上。', 'd'],
 ['When it is day here, it is night on the other side of the world!', '我們這裡是白天的時候，地球另一邊是晚上！', '☀️🧒 🌙😴']
],
  seasons: [
 ['The Earth goes around the Sun once a year.', '地球繞著太陽轉，一年轉一圈。', '🌍➡️☀️'],
 ['The Earth is tilted. It leans to one side.', '地球是斜斜的，往一邊歪著。', 't'],
 ['When our side leans toward the Sun, the sunlight is strong. It is summer!', '我們這一邊歪向太陽時，陽光很強，就是夏天！', '☀️😎🏖️'],
 ['When our side leans away from the Sun, the sunlight is weak. It is winter!', '我們這一邊背著太陽歪時，陽光比較弱，就是冬天！', '❄️🧣⛄'],
 ['In between, we have spring and autumn.', '在中間的時候，就是春天和秋天。', '🌸🍂']
],
  sky: [
 ['Sunlight looks white, but it has all the colors of the rainbow.', '太陽光看起來是白色的，其實裡面有彩虹的所有顏色。', '☀️🌈'],
 ['When sunlight hits the air, blue light bounces around the most.', '太陽光碰到空氣時，藍色的光最會到處彈來彈去。', '☀️💨🔵'],
 ['Blue light comes to our eyes from all over the sky. So the sky looks blue!', '藍光從天空的每個地方跑進我們的眼睛，所以天空是藍色的！', '👀🔵🏞️'],
 ['At sunset, light goes through more air. Red and orange light get through, so the sky turns orange.', '黃昏時，光要穿過更多空氣，留下紅色和橘色的光，天空就變成橘紅色。', '🌇🧡']
],
  rainbow: [
 ['You need sunshine and raindrops.', '彩虹需要陽光，也需要小雨滴。', '☀️💧'],
 ['Sunlight goes into a raindrop and bends.', '陽光跑進雨滴裡，會轉彎。', '☀️➡️💧'],
 ['The light splits into colors: red, orange, yellow, green, blue, indigo and violet.', '光分成七種顏色：紅、橙、黃、綠、藍、靛、紫。', '🔴🟠🟡🟢🔵🟣'],
 ['To see a rainbow, stand with the Sun behind you.', '想看到彩虹，要背對太陽站著。', '🌈🧒☀️']
],
  twinkle: [
 ['Stars are giant balls of hot, glowing gas, very far away.', '星星是又大又燙、會發光的氣體球，離我們非常遠。', '⭐🔥'],
 ['Their light travels a long way to reach us.', '它們的光要跑好遠好遠，才到得了地球。', '⭐➡️🌍'],
 ['Our air moves and wiggles. It bends the starlight a little.', '我們的空氣一直在動，會把星光弄得歪來歪去。', '💨〰️⭐'],
 ['So the stars seem to twinkle! In space, astronauts see stars that do not twinkle.', '所以星星看起來一閃一閃！在太空裡的太空人，看到的星星就不會閃。', '✨🧑‍🚀']
],
  gravity: [
 ['Gravity is a pull. Big things pull other things toward them.', '重力是一種拉力，很大的東西會把別的東西拉過去。', '🌍🧲'],
 ['The Earth is very big, so it pulls everything toward its center.', '地球很大很大，會把所有東西拉向地球的中心。', '🌍⬇️'],
 ['That is why a ball falls down when you drop it.', '所以手上的球一放開，就會掉下去。', '⚽⬇️'],
 ['People all over the Earth stand with their feet toward the center. Nobody falls off!', '地球上每個地方的人，腳都朝著地球中心，所以沒有人會掉下去！', 'g'],
 ['Gravity also keeps the Moon going around the Earth.', '重力也讓月亮一直繞著地球轉。', '🌍🌙']
],
  thunder: [
 ['Lightning is a giant spark of electricity in the clouds.', '閃電是雲裡面超大的電火花。', '⛈️⚡'],
 ['Lightning makes the air very hot. The air shakes and booms. That is thunder!', '閃電讓空氣變得超級燙，空氣一震動就轟隆一聲，那就是雷聲！', '⚡💥🔊'],
 ['Light is super fast. Sound is much slower.', '光跑得超級快，聲音慢很多。', '💡🚀 🔊🐢'],
 ['So we see the lightning first, and then we hear the thunder.', '所以我們先看到閃電，才聽到雷聲。', '⚡👀 👂'],
 ['Count the seconds in between. Three seconds is about one kilometer away.', '數一數中間隔幾秒，大約 3 秒就是 1 公里遠。', '1️⃣2️⃣3️⃣'],
 ['When there is thunder, stay inside!', '打雷的時候，要待在室內喔！', '🏠⛈️']
],
  dino: [
 ['Dinosaurs lived a long, long time ago.', '恐龍生活在很久很久以前。', '🦕🦖🌋'],
 ['About 66 million years ago, a giant space rock hit the Earth.', '大約六千六百萬年前，一顆巨大的太空岩石撞上地球。', '☄️💥🌍'],
 ['Dust filled the sky and blocked the sunlight. The Earth got cold and dark.', '灰塵佈滿天空、擋住陽光，地球變得又冷又暗。', '🌫️🌑🥶'],
 ['Plants died, and most dinosaurs could not find food.', '植物死掉了，大部分的恐龍找不到東西吃。', '🥀🦖'],
 ['But some small dinosaurs lived on. Birds are their great-great-grandchildren!', '不過有一些小恐龍活了下來，鳥就是牠們的後代！', '🦖➡️🐦']
],
  galaxy: [
 ['We live in a huge galaxy called the Milky Way.', '我們住在一個很大很大的星系裡，它叫做銀河系。', 'G'],
 ['A galaxy is a giant group of stars, gas and dust.', '星系就是一大群星星、氣體和灰塵聚在一起。', '⭐✨☁️'],
 ['The Milky Way is shaped like a spiral. It looks like a giant pinwheel.', '銀河系是螺旋形的，看起來像一個超大的風車。', 'G'],
 ['It has more than one hundred billion stars!', '銀河系裡有超過一千億顆星星！', '⭐⭐⭐⭐⭐'],
 ['Our Sun is just one of them. We live on one of its arms.', '我們的太陽只是其中一顆，住在其中一條旋臂上。', 'H'],
 ['The Milky Way is so big that light takes about one hundred thousand years to cross it!', '銀河系大到光要跑大約十萬年，才能從一邊跑到另一邊！', '💡➡️🌌'],
 ['On a very dark night, it looks like a river of stars across the sky.', '在很暗的晚上，它看起來像天上一條星星的河，所以中文叫它「銀河」。', 'R'],
 ['In a Chinese story, the Weaver Girl star and the Cowherd star live on two sides of the Milky Way.', '中國故事裡，織女星和牛郎星就住在銀河的兩邊。', 'R'],
 ['There are billions of other galaxies in space! The closest big one is the Andromeda Galaxy.', '太空裡還有好幾千億個其他星系！離我們最近的大星系叫做仙女座星系。', '🌌🌀🌌']
]});
function galaxySvg(here) {
  let s = ''; for (let a = 0; a < 2; a++) for (let i = 0; i < 110; i++) { const t = i / 110 * 4.6, r = 10 + t * 26, an = t + a * Math.PI, j = Math.sin(i * 7.3) * 6; s += `<circle cx="${(150 + (r + j) * Math.cos(an)).toFixed(1)}" cy="${(100 + (r + j) * .58 * Math.sin(an)).toFixed(1)}" r="${(2.4 - t * .35 + (i % 3) * .45).toFixed(1)}" fill="${i % 5 ? '#e8ecff' : '#ffe9a8'}" opacity="${(1 - t * .15).toFixed(2)}"/>`; }
  const t = 3.4, r = 10 + t * 26, sx = (150 + r * Math.cos(t)).toFixed(1), sy = (100 + r * .58 * Math.sin(t)).toFixed(1);
  return `<svg viewBox="0 0 300 200" class="wsvg" aria-hidden="true"><defs><radialGradient id="gcore"><stop offset="0" stop-color="#fff6d8"/><stop offset=".4" stop-color="#ffd98a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><ellipse cx="150" cy="100" rx="146" ry="90" fill="#8fa8ff" opacity=".08"/>${s}<ellipse cx="150" cy="100" rx="34" ry="22" fill="url(#gcore)"/>${here ? `<circle cx="${sx}" cy="${sy}" r="7" fill="none" stroke="#ffd23f" stroke-width="2.5"></circle><line x1="${sx}" y1="${+sy + 8}" x2="60" y2="178" stroke="#ffd23f" stroke-width="1.5"/><rect x="2" y="178" width="150" height="20" rx="8" fill="#0b1440" stroke="#ffd23f"/><text x="77" y="192" class="wl">☀️ You are here 我們在這裡</text>` : ''}</svg>`;
}
function riverSvg() {
  let s = ''; for (let i = 0; i < 140; i++) { const x = (i * 37.7) % 300, y = 200 - x * .55 + Math.sin(i * 1.7) * 26 - 16; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.6 + (i % 4) * .35).toFixed(2)}" fill="#fff" opacity="${(.5 + (i % 3) * .2).toFixed(1)}"/>`; }
  for (let i = 0; i < 30; i++) s += `<circle cx="${(i * 71.3) % 300}" cy="${(i * 43.9) % 170}" r=".8" fill="#fff" opacity=".6"/>`;
  return `<svg viewBox="0 0 300 200" class="wsvg" aria-hidden="true"><path d="M-10 196 L310 20 L310 64 L-10 240Z" fill="#b9c6ff" opacity=".18"/>${s}<circle cx="150" cy="48" r="4" fill="#cfe6ff"/><text x="150" y="36" class="wl">Vega 織女星</text><circle cx="178" cy="128" r="3.6" fill="#fff"/><text x="178" y="148" class="wl">Altair 牛郎星</text><path d="M0 200 Q60 186 110 196 T220 190 T300 198 V200Z" fill="#06102e"/></svg>`;
}
const whySceneX = c => c === 'G' ? galaxySvg(false) : c === 'H' ? galaxySvg(true) : c === 'R' ? riverSvg()
  : c === 'd' ? `<svg viewBox="0 0 300 160" class="wsvg" aria-hidden="true"><circle cx="40" cy="80" r="30" fill="#ffd23f"/><text x="40" y="128" class="wl">Sun 太陽</text>${[40, 60, 80, 100, 120].map(y => `<line x1="76" y1="${y}" x2="150" y2="${y}" class="ray"/>`).join('')}<circle cx="210" cy="80" r="50" fill="#13235e"/><path d="M210 30A50 50 0 0 0 210 130Z" fill="#4da3ff"/><text x="178" y="150" class="wl">☀️ Day 白天</text><text x="250" y="150" class="wl">🌙 Night 晚上</text></svg>`
  : c === 't' ? `<svg viewBox="0 0 300 160" class="wsvg" aria-hidden="true"><g transform="rotate(23 150 80)"><line x1="150" y1="10" x2="150" y2="150" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 5"/><circle cx="150" cy="80" r="50" fill="#2d7be0"/><path d="M118 52q20 10 30-6 10 14 30 4" fill="none" stroke="#7fd36b" stroke-width="10" stroke-linecap="round"/><path d="M122 100q18-10 36 6" fill="none" stroke="#7fd36b" stroke-width="10" stroke-linecap="round"/></g><text x="150" y="156" class="wl">Earth leans 地球斜斜的</text></svg>`
  : c === 'g' ? `<svg viewBox="0 0 300 170" class="wsvg" aria-hidden="true"><circle cx="150" cy="85" r="55" fill="#2d7be0"/><circle cx="150" cy="85" r="3" fill="#ffd23f"/>${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} 150 85)"><text x="150" y="20" class="wl" style="font-size:22px">🧍</text><line x1="150" y1="34" x2="150" y2="72" stroke="#ffd23f" stroke-width="2" marker-end="url(#ga)"/></g>`).join('')}<defs><marker id="ga" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffd23f"/></marker></defs></svg>`
  : null;
// 四季星空（從台灣看，北緯 23.5 度，晚上 9 點左右）：真的星星位置算出來
// 星星：[代號, 英文, 中文, 赤經(時), 赤緯(度), 亮度, 顏色, 星座, 顯示名字]
const SKYST = [
  ['con_polaris', 'North Star', '北極星', 2.530, 89.26, 2.0, '#fff8e0', 'umi', 1],
  ['', '', '', 14.845, 74.16, 2.1, '#ffd0a0', 'umi'], ['', '', '', 15.345, 71.83, 3.0, '#fff', 'umi'], ['', '', '', 17.537, 86.59, 4.4, '#fff', 'umi'], ['', '', '', 16.766, 82.04, 4.2, '#fff', 'umi'], ['', '', '', 15.734, 77.79, 4.3, '#fff', 'umi'], ['', '', '', 16.292, 75.76, 4.9, '#fff', 'umi'],
  ['sr_dubhe', 'Dubhe', '天樞', 11.062, 61.75, 1.8, '#ffd9a8', 'uma'], ['', '', '', 11.031, 56.38, 2.4, '#fff', 'uma'], ['', '', '', 11.897, 53.69, 2.4, '#fff', 'uma'], ['', '', '', 12.257, 57.03, 3.3, '#fff', 'uma'], ['', '', '', 12.900, 55.96, 1.8, '#fff', 'uma'], ['', '', '', 13.399, 54.93, 2.2, '#fff', 'uma'], ['', '', '', 13.792, 49.31, 1.9, '#fff', 'uma'],
  ['', '', '', 0.153, 59.15, 2.3, '#fff', 'cas'], ['', '', '', 0.675, 56.54, 2.2, '#ffd9a8', 'cas'], ['', '', '', 0.945, 60.72, 2.5, '#fff', 'cas'], ['', '', '', 1.430, 60.24, 2.7, '#fff', 'cas'], ['', '', '', 1.907, 63.67, 3.4, '#fff', 'cas'],
  ['st_betelgeuse', 'Betelgeuse', '參宿四', 5.919, 7.41, 0.5, '#ff8a4d', 'ori', 1], ['st_rigel', 'Rigel', '參宿七', 5.242, -8.20, 0.1, '#bcd6ff', 'ori', 1], ['', '', '', 5.419, 6.35, 1.6, '#cfe0ff', 'ori'], ['', '', '', 5.533, -0.30, 2.2, '#cfe0ff', 'ori'], ['', '', '', 5.604, -1.20, 1.7, '#cfe0ff', 'ori'], ['', '', '', 5.679, -1.94, 1.8, '#cfe0ff', 'ori'], ['', '', '', 5.796, -9.67, 2.1, '#cfe0ff', 'ori'],
  ['st_sirius', 'Sirius', '天狼星', 6.752, -16.72, -1.46, '#d6ecff', 'cma', 1], ['', '', '', 6.378, -17.96, 2.0, '#fff', 'cma'], ['', '', '', 6.977, -28.97, 1.5, '#fff', 'cma'], ['', '', '', 7.140, -26.39, 1.8, '#fff', 'cma'], ['', '', '', 7.401, -29.30, 2.4, '#fff', 'cma'],
  ['st_procyon', 'Procyon', '南河三', 7.655, 5.22, 0.4, '#fff6d8', 'cmi', 1], ['', '', '', 7.453, 8.29, 2.9, '#fff', 'cmi'],
  ['sr_castor', 'Castor', '北河二', 7.577, 31.89, 1.6, '#fff', 'gem', 1], ['sr_pollux', 'Pollux', '北河三', 7.755, 28.03, 1.1, '#ffd9a8', 'gem', 1], ['', '', '', 6.629, 16.40, 1.9, '#fff', 'gem'],
  ['sr_aldebaran', 'Aldebaran', '畢宿五', 4.599, 16.51, 0.9, '#ffad6b', 'tau', 1], ['', '', '', 5.438, 28.61, 1.7, '#fff', 'tau'], ['sr_pleiades', 'Pleiades', '昴宿星團', 3.791, 24.11, 2.2, '#cfe0ff', 'plei', 1],
  ['sr_capella', 'Capella', '五車二', 5.278, 46.00, 0.1, '#fff2c4', 'aur', 1], ['', '', '', 5.992, 44.95, 1.9, '#fff', 'aur'],
  ['st_regulus', 'Regulus', '軒轅十四', 10.140, 11.97, 1.4, '#e0ebff', 'leo', 1], ['st_denebola', 'Denebola', '五帝座一', 11.818, 14.57, 2.1, '#fff', 'leo', 1], ['', '', '', 10.333, 19.84, 2.0, '#ffd9a8', 'leo'], ['', '', '', 11.235, 20.52, 2.6, '#fff', 'leo'], ['', '', '', 10.278, 23.42, 3.4, '#fff', 'leo'], ['', '', '', 9.764, 23.77, 3.0, '#fff', 'leo'], ['', '', '', 10.122, 16.76, 3.5, '#fff', 'leo'], ['', '', '', 11.237, 15.43, 3.3, '#fff', 'leo'], ['', '', '', 9.879, 26.01, 3.9, '#fff', 'leo'],
  ['st_arcturus', 'Arcturus', '大角星', 14.261, 19.18, -0.05, '#ffb35c', 'boo', 1], ['', '', '', 14.750, 27.07, 2.4, '#fff', 'boo'], ['', '', '', 13.911, 18.40, 2.7, '#fff', 'boo'], ['', '', '', 14.535, 38.31, 3.0, '#fff', 'boo'], ['', '', '', 15.032, 40.39, 3.5, '#fff', 'boo'], ['', '', '', 15.258, 33.31, 3.5, '#fff', 'boo'],
  ['st_spica', 'Spica', '角宿一', 13.420, -11.16, 1.0, '#cfe0ff', 'vir', 1], ['', '', '', 12.694, -1.45, 2.7, '#fff', 'vir'], ['', '', '', 13.036, 10.96, 2.8, '#fff', 'vir'], ['', '', '', 12.927, 3.40, 3.4, '#fff', 'vir'], ['', '', '', 11.845, 1.76, 3.6, '#fff', 'vir'],
  ['', '', '', 12.263, -17.54, 2.6, '#fff', 'crv'], ['', '', '', 12.498, -16.52, 2.9, '#fff', 'crv'], ['', '', '', 12.573, -23.40, 2.7, '#fff', 'crv'], ['', '', '', 12.169, -22.62, 3.0, '#fff', 'crv'],
  ['sr_acrux', 'Acrux', '十字架二', 12.443, -63.10, 0.8, '#cfe0ff', 'cru'], ['', '', '', 12.795, -59.69, 1.3, '#cfe0ff', 'cru'], ['', '', '', 12.519, -57.11, 1.6, '#ffb08a', 'cru'], ['', '', '', 12.252, -58.75, 2.8, '#fff', 'cru'],
  ['sr_alphacen', 'Alpha Centauri', '南門二', 14.660, -60.83, -0.3, '#fff2c4', 'cen', 1],
  ['st_antares', 'Antares', '心宿二', 16.490, -26.43, 1.1, '#ff6a4d', 'sco', 1], ['', '', '', 16.091, -19.81, 2.6, '#fff', 'sco'], ['', '', '', 16.006, -22.62, 2.3, '#fff', 'sco'], ['', '', '', 15.981, -26.11, 2.9, '#fff', 'sco'], ['', '', '', 16.353, -25.59, 2.9, '#fff', 'sco'], ['', '', '', 16.598, -28.22, 2.8, '#fff', 'sco'], ['', '', '', 16.836, -34.29, 2.3, '#ffd9a8', 'sco'], ['', '', '', 16.864, -38.05, 3.0, '#fff', 'sco'], ['', '', '', 16.910, -42.36, 3.6, '#fff', 'sco'], ['', '', '', 17.202, -43.24, 3.3, '#fff', 'sco'], ['', '', '', 17.622, -43.00, 1.9, '#fff', 'sco'], ['', '', '', 17.793, -40.13, 3.0, '#fff', 'sco'], ['', '', '', 17.708, -39.03, 2.4, '#fff', 'sco'], ['', '', '', 17.560, -37.10, 1.6, '#cfe0ff', 'sco'], ['', '', '', 17.513, -37.30, 2.7, '#fff', 'sco'],
  ['', '', '', 18.097, -30.42, 3.0, '#fff', 'sgr'], ['', '', '', 18.350, -29.83, 2.7, '#fff', 'sgr'], ['', '', '', 18.403, -34.38, 1.8, '#fff', 'sgr'], ['', '', '', 18.466, -25.42, 2.8, '#fff', 'sgr'], ['', '', '', 18.761, -26.99, 3.2, '#fff', 'sgr'], ['', '', '', 18.921, -26.30, 2.0, '#cfe0ff', 'sgr'], ['', '', '', 19.116, -27.67, 3.3, '#fff', 'sgr'], ['', '', '', 19.044, -29.88, 2.6, '#fff', 'sgr'],
  ['st_vega', 'Vega', '織女星', 18.616, 38.78, 0.03, '#d6e6ff', 'lyr', 1], ['', '', '', 18.835, 33.36, 3.5, '#fff', 'lyr'], ['', '', '', 18.982, 32.69, 3.3, '#fff', 'lyr'], ['', '', '', 18.746, 37.61, 4.3, '#fff', 'lyr'], ['', '', '', 18.908, 36.90, 4.3, '#fff', 'lyr'],
  ['st_deneb', 'Deneb', '天津四', 20.690, 45.28, 1.25, '#fff', 'cyg', 1], ['', '', '', 20.370, 40.26, 2.2, '#fff', 'cyg'], ['', '', '', 19.512, 27.96, 3.1, '#ffd9a8', 'cyg'], ['', '', '', 20.770, 33.97, 2.5, '#fff', 'cyg'], ['', '', '', 19.750, 45.13, 2.9, '#fff', 'cyg'],
  ['st_altair', 'Altair', '牛郎星', 19.846, 8.87, 0.8, '#fff', 'aql', 1], ['', '', '', 19.771, 10.61, 2.7, '#ffd9a8', 'aql'], ['', '', '', 19.922, 6.41, 3.7, '#fff', 'aql'],
  ['st_markab', 'Markab', '室宿一', 23.079, 15.21, 2.5, '#fff', 'peg', 1], ['st_scheat', 'Scheat', '室宿二', 23.063, 28.08, 2.4, '#ffd0a0', 'peg', 1], ['st_algenib', 'Algenib', '壁宿一', 0.220, 15.18, 2.8, '#e6eeff', 'peg', 1], ['st_alpheratz', 'Alpheratz', '壁宿二', 0.140, 29.09, 2.1, '#e6eeff', 'peg', 1], ['', '', '', 21.736, 9.88, 2.4, '#ffd9a8', 'peg'],
  ['', '', '', 1.162, 35.62, 2.1, '#ffd0a0', 'and'], ['', '', '', 2.065, 42.33, 2.1, '#ffd9a8', 'and'],
  ['st_fomalhaut', 'Fomalhaut', '北落師門', 22.961, -29.62, 1.2, '#fff', 'psa', 1],
  ['', '', '', 3.405, 49.86, 1.8, '#fff', 'per'], ['', '', '', 3.136, 40.96, 2.1, '#fff', 'per'],
  ['sr_canopus', 'Canopus', '老人星', 6.399, -52.70, -0.7, '#fff8e0', 'car', 1],
  ['sr_alphard', 'Alphard', '星宿一', 9.460, -8.66, 2.0, '#ffb08a', 'hya', 1],
  ['', '', '', 2.120, 23.46, 2.0, '#ffd9a8', 'ari'], ['', '', '', 15.578, 26.71, 2.2, '#fff', 'crb'], ['', '', '', 17.582, 12.56, 2.1, '#fff', 'oph'],
  ['sr_achernar', 'Achernar', '水委一', 1.629, -57.24, 0.5, '#cfe0ff', 'eri', 1]];
// 星座連線：[代號, 英文, 中文, 連線(用星星在 SKYST 的順序), 語音]
const SKYI = k => SKYST.findIndex(s => s[0] === k);
const SKYC = [];
(() => { const g = c => SKYST.map((s, i) => s[7] === c ? i : -1).filter(i => i >= 0);
  const add = (id, en, zh, c, path, key) => { const ix = g(c); SKYC.push([id, en, zh, path.map(([a, b]) => [ix[a], ix[b]]), key, ix]); };
  add('uma', 'Big Dipper', '北斗七星', 'uma', [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]], 'con_bigdipper');
  { const p = SKYI('con_polaris'), u = g('umi').filter(i => i !== p); SKYC.push(['umi', 'Little Dipper', '小北斗（小熊座）', [[p, u[2]], [u[2], u[3]], [u[3], u[4]], [u[4], u[0]], [u[0], u[1]], [u[1], u[5]], [u[5], u[4]]], 'cn_umi', [p].concat(u)]); }
  add('cas', 'Cassiopeia', '仙后座', 'cas', [[0, 1], [1, 2], [2, 3], [3, 4]], 'con_cassiopeia');
  add('ori', 'Orion', '獵戶座', 'ori', [[0, 2], [2, 3], [0, 5], [3, 4], [4, 5], [5, 6], [3, 1]], 'con_orion');
  add('cma', 'Big Dog', '大犬座', 'cma', [[0, 1], [0, 3], [3, 2], [3, 4]], 'cn_cma');
  add('cmi', 'Little Dog', '小犬座', 'cmi', [[0, 1]], 'cn_cmi');
  add('gem', 'Gemini', '雙子座', 'gem', [[0, 1], [1, 2], [0, 2]], 'cn_gem');
  add('tau', 'Taurus', '金牛座', 'tau', [[0, 1]], 'cn_tau');
  add('aur', 'Auriga', '御夫座', 'aur', [[0, 1]], 'cn_aur');
  add('leo', 'Leo', '獅子座', 'leo', [[0, 6], [6, 2], [2, 4], [4, 8], [8, 5], [2, 3], [3, 1], [1, 7], [7, 0], [3, 7]], 'con_leo');
  add('boo', 'Bootes', '牧夫座', 'boo', [[0, 1], [1, 5], [5, 4], [4, 3], [3, 0], [0, 2]], 'cn_boo');
  add('vir', 'Virgo', '室女座', 'vir', [[0, 1], [1, 3], [3, 2], [1, 4]], 'cn_vir');
  add('crv', 'Corvus', '烏鴉座', 'crv', [[0, 1], [1, 2], [2, 3], [3, 0]], 'cn_crv');
  add('cru', 'Southern Cross', '南十字座', 'cru', [[0, 2], [1, 3]], 'cn_cru');
  add('sco', 'Scorpius', '天蠍座', 'sco', [[1, 2], [2, 3], [2, 4], [4, 0], [0, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14]], 'con_scorpius');
  add('sgr', 'The Teapot', '人馬座（茶壺）', 'sgr', [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 1], [4, 5], [5, 6], [6, 7], [7, 4], [7, 2]], 'cn_sgr');
  add('lyr', 'Lyra', '天琴座', 'lyr', [[0, 3], [3, 1], [1, 2], [2, 4], [4, 3]], 'cn_lyr');
  add('cyg', 'Cygnus', '天鵝座', 'cyg', [[0, 1], [1, 2], [4, 1], [1, 3]], 'cn_cyg');
  add('aql', 'Aquila', '天鷹座', 'aql', [[1, 0], [0, 2]], 'cn_aql');
  { const pg = g('peg'); SKYC.push(['peg', 'Pegasus', '飛馬座', [[pg[0], pg[1]], [pg[1], pg[3]], [pg[3], pg[2]], [pg[2], pg[0]], [pg[0], pg[4]]], 'cn_peg', pg]); }
  { const a = g('and'), al = SKYI('st_alpheratz'); SKYC.push(['and', 'Andromeda', '仙女座', [[al, a[0]], [a[0], a[1]]], 'cn_and', a]); }
  add('per', 'Perseus', '英仙座', 'per', [[0, 1]], 'cn_per');
})();
// 大圖形（虛線）：[英文, 中文, 星星代號]
const SKYF = { spring: ['uma', 'leo', 'boo', 'vir', 'cru', 'umi'], summer: ['sco', 'sgr', 'lyr', 'cyg', 'aql', 'umi'], autumn: ['peg', 'and', 'cas', 'umi'], winter: ['ori', 'cma', 'gem', 'tau', 'cmi', 'umi'] };
const SKYA = {
 spring: [['Spring Triangle', '春季大三角', ['st_arcturus', 'st_spica', 'st_denebola', 'st_arcturus']]],
 summer: [['Summer Triangle', '夏季大三角', ['st_vega', 'st_deneb', 'st_altair', 'st_vega']]],
 autumn: [['Great Square', '秋季四邊形', []]],
 winter: [['Winter Triangle', '冬季大三角', ['st_betelgeuse', 'st_sirius', 'st_procyon', 'st_betelgeuse']], ['Winter Hexagon', '冬季六邊形', ['st_sirius', 'st_procyon', 'sr_pollux', 'sr_capella', 'sr_aldebaran', 'st_rigel', 'st_sirius']]]
};
// 四季：[代號, 圖示, 英文, 中文, 時間, 恆星時, 說明]
const SEAS = [
  [
 'spring',
 '🌸',
 'Spring sky',
 '春季星空',
 '4 月晚上 9 點左右',
 11.2,
 [
  ['The Big Dipper is high in the north. Follow the two stars at the end of its cup to find the North Star.', '北斗七星高高掛在北方。順著斗口最外面兩顆星往外延伸，就找到北極星。'],
  ['Follow the curve of the Big Dipper’s handle. Arc to Arcturus, then go on to Spica!', '順著北斗七星斗柄的弧線往下畫，先到大角星，再到角宿一！'],
  ['Arcturus, Spica and Denebola make the Spring Triangle.', '大角星、角宿一和五帝座一，連成春季大三角。'],
  ['In southern Taiwan, look very low in the south. You may see the Southern Cross!', '在台灣南部，往南方很低的地方看，有機會看到南十字星！']
 ]
],
  [
 'summer',
 '☀️',
 'Summer sky',
 '夏季星空',
 '7 月晚上 9 點左右',
 16.8,
 [
  ['Vega, Altair and Deneb make the Summer Triangle, high in the east.', '織女星、牛郎星和天津四，在東方高高的天空連成夏季大三角。'],
  ['The Milky Way flows between Vega, the Weaver Girl star, and Altair, the Cowherd star.', '銀河就從織女星和牛郎星的中間流過。'],
  ['Scorpius is in the south. Its red heart is Antares.', '天蠍座在南方，紅紅的心臟是心宿二。'],
  ['Next to Scorpius is the Teapot. Its spout points to the center of our galaxy.', '天蠍座旁邊的人馬座像一個茶壺，壺嘴對著銀河系的中心。']
 ]
],
  [
 'autumn',
 '🍂',
 'Autumn sky',
 '秋季星空',
 '10 月晚上 9 點左右',
 22.6,
 [
  ['The Great Square of Pegasus is high in the sky.', '飛馬座的秋季四邊形，高高掛在天空。'],
  ['In autumn the Big Dipper is very low. Use Cassiopeia, the W, to find the North Star.', '秋天北斗七星很低，可以用仙后座的 W 找北極星。'],
  ['Fomalhaut shines alone, low in the south. People call it the lonely star of autumn.', '北落師門在南方低低的天空獨自發亮，大家叫它「秋天的孤星」。'],
  ['The Summer Triangle is still in the west after dark.', '天黑以後，夏季大三角還在西方的天空。']
 ]
],
  [
 'winter',
 '❄️',
 'Winter sky',
 '冬季星空',
 '1 月晚上 9 點左右',
 5.4,
 [
  ['Orion is high in the south. Find its belt, three stars in a row.', '獵戶座高高在南方。先找到腰帶上排成一排的三顆星。'],
  ['Follow the belt down to Sirius, the brightest star in the night sky.', '順著腰帶往下，就是天狼星，夜空中最亮的恆星。'],
  ['Betelgeuse, Sirius and Procyon make the Winter Triangle.', '參宿四、天狼星和南河三，連成冬季大三角。'],
  ['Six bright stars make the Winter Hexagon. Can you find them all?', '天狼星、南河三、北河三、五車二、畢宿五和參宿七，連成冬季六邊形。你找得到嗎？'],
  ['Very low in the south is Canopus, the second brightest star. In Chinese it is called the Old Man Star.', '南方很低的地方有全天第二亮的星，叫做老人星。']
 ]
]];
SKYA.autumn[0][2] = ['st_markab', 'st_scheat', 'st_alpheratz', 'st_algenib', 'st_markab'];
let seaSel = 'winter', skyLab = 'stars', skyView = 'simple';
function skyPos(ra, dec, lst) { // 台灣：北緯 23.5 度；北在上、東在左（躺著往上看）
  const d = Math.PI / 180, la = 23.5 * d, H = (lst - ra) * 15 * d, de = dec * d;
  const alt = Math.asin(Math.sin(la) * Math.sin(de) + Math.cos(la) * Math.cos(de) * Math.cos(H));
  const az = Math.atan2(-Math.cos(de) * Math.sin(H), Math.sin(de) * Math.cos(la) - Math.cos(de) * Math.cos(H) * Math.sin(la));
  const r = 46 * Math.tan((Math.PI / 2 - alt) / 2);
  return { alt: alt / d, x: 50 - r * Math.sin(az), y: 50 - r * Math.cos(az) };
}
function skyMilky(lst) { // 銀河（銀道）
  const d = Math.PI / 180, aG = 192.85948 * d, dG = 27.12825 * d, lN = 122.93192 * d; let segs = [], cur = [];
  for (let l = 0; l <= 360; l += 4) { const L = l * d, sd = Math.cos(dG) * Math.cos(lN - L), de = Math.asin(sd), ra = (aG + Math.atan2(Math.sin(lN - L), -Math.sin(dG) * Math.cos(lN - L))) / d / 15; const p = skyPos(ra, de / d, lst);
    if (p.alt > -6) cur.push(p); else if (cur.length) { segs.push(cur); cur = []; } }
  if (cur.length) segs.push(cur);
  return segs.map(s => `<polyline points="${s.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')}" class="smw"/>`).join('');
}
// 原本簡單的四季星圖（每季的大三角、四邊形），和台灣完整星空可以切換
const SEASO = [
  ['spring', '🌸', 'Spring sky', '春季星空', '3–5月晚上', [
 ['st_arcturus', 'Arcturus', '大角星', 34, 46, 7, '#ffb35c'],
 ['st_spica', 'Spica', '角宿一', 38, 84, 6, '#cfe0ff'],
 ['st_denebola', 'Denebola', '五帝座一', 72, 60, 5, '#fff'],
 ['st_regulus', 'Regulus', '軒轅十四', 90, 70, 5, '#e0ebff'],
 ['', '', '', 88, 10, 3.5],
 ['', '', '', 88, 22, 3.5],
 ['', '', '', 76, 24, 3.5],
 ['', '', '', 74, 13, 3.5],
 ['', '', '', 63, 15, 3.5],
 ['', '', '', 55, 18, 3.5],
 ['', '', '', 47, 24, 3.5]
], [[0, 1], [1, 2], [2, 0]], [[4, 5], [5, 6], [6, 7], [7, 4], [7, 8], [8, 9], [9, 10], [10, 0], [2, 3]], [[70, 4, 'Big Dipper', '北斗七星'], [44, 70, 'Spring Triangle', '春季大三角']],
    [
 ['In spring, follow the curve of the Big Dipper’s handle. Arc to Arcturus, then go on to Spica!', '春天，順著北斗七星斗柄的弧線往下畫，就找到大角星，再往下就是角宿一！'],
 ['Arcturus, Spica and Denebola make the Spring Triangle.', '大角星、角宿一和五帝座一，連成春季大三角。'],
 ['Arcturus is an orange star. It is the brightest star in the northern half of the sky.', '大角星是橘色的，是北半天空最亮的星星。']
]],
  ['summer', '☀️', 'Summer sky', '夏季星空', '6–8月晚上', [['st_vega', 'Vega', '織女星', 64, 16, 7, '#d6e6ff'], ['st_deneb', 'Deneb', '天津四', 30, 26, 6, '#fff'], ['st_altair', 'Altair', '牛郎星', 44, 70, 6.5, '#fff'], ['st_antares', 'Antares', '心宿二', 84, 84, 6, '#ff6a4d']], [[0, 1], [1, 2], [2, 0]], [], [[50, 42, 'Summer Triangle', '夏季大三角'], [82, 96, 'Scorpius', '天蠍座']],
    [
 ['Vega, Altair and Deneb make the Summer Triangle.', '織女星、牛郎星和天津四，連成夏季大三角。'],
 ['The Milky Way flows between Vega, the Weaver Girl star, and Altair, the Cowherd star.', '銀河就從織女星和牛郎星的中間流過。'],
 ['Summer is the best time to see the Milky Way.', '夏天是看銀河最好的季節。'],
 ['Antares is the red heart of Scorpius.', '心宿二是天蠍座紅紅的心臟。']
]],
  ['autumn', '🍂', 'Autumn sky', '秋季星空', '9–11月晚上', [['st_scheat', 'Scheat', '室宿二', 68, 24, 5.5, '#ffd0a0'], ['st_alpheratz', 'Alpheratz', '壁宿二', 30, 22, 5.5, '#e6eeff'], ['st_algenib', 'Algenib', '壁宿一', 28, 58, 5, '#e6eeff'], ['st_markab', 'Markab', '室宿一', 70, 60, 5.5, '#fff'], ['st_fomalhaut', 'Fomalhaut', '北落師門', 60, 90, 6.5, '#fff']], [[0, 1], [1, 2], [2, 3], [3, 0]], [], [[51, 42, 'Great Square', '秋季四邊形']],
    [['Four stars make a big square. It is the Great Square of Pegasus.', '四顆星連成一個大四邊形，叫做秋季四邊形，也就是飛馬座的身體。'], ['The autumn sky has fewer bright stars.', '秋天的夜空，亮亮的星星比較少。'], ['Fomalhaut shines alone, low in the south. People call it the lonely star of autumn.', '北落師門在南方低低的天空獨自發亮，大家叫它「秋天的孤星」。']]],
  ['winter', '❄️', 'Winter sky', '冬季星空', '12–2月晚上', [
 ['st_betelgeuse', 'Betelgeuse', '參宿四', 66, 18, 7, '#ff8a4d'],
 ['st_procyon', 'Procyon', '南河三', 14, 24, 6, '#fff6d8'],
 ['st_sirius', 'Sirius', '天狼星', 38, 86, 8.5, '#d6ecff'],
 ['st_rigel', 'Rigel', '參宿七', 86, 60, 6, '#bcd6ff'],
 ['', '', '', 72, 44, 3.5],
 ['', '', '', 76, 41, 3.5],
 ['', '', '', 80, 38, 3.5],
 ['', '', '', 84, 20, 4]
], [[0, 1], [1, 2], [2, 0]], [[0, 4], [4, 5], [5, 6], [6, 3], [0, 7], [7, 6]], [[40, 46, 'Winter Triangle', '冬季大三角'], [84, 76, 'Orion', '獵戶座']],
    [
 ['Betelgeuse, Sirius and Procyon make the Winter Triangle.', '參宿四、天狼星和南河三，連成冬季大三角。'],
 ['Sirius is the brightest star in the night sky.', '天狼星是夜空中最亮的恆星。'],
 ['Find Orion’s belt, three stars in a row. Follow it down to Sirius.', '先找到獵戶座腰帶上排成一排的三顆星，順著往下就能找到天狼星。'],
 ['Betelgeuse is a red supergiant star. It is much, much bigger than our Sun.', '參宿四是一顆紅超巨星，比太陽大非常非常多。']
]]];
function seaHtmlSimple() {
  const S = SEASO.find(s => s[0] === seaSel) || SEASO[3], st = S[5];
  const ln = (L, cls) => L.map(([a, b]) => `<line x1="${st[a][3]}" y1="${st[a][4]}" x2="${st[b][3]}" y2="${st[b][4]}" class="${cls}"/>`).join('');
  let bg = ''; for (let i = 0; i < 44; i++) bg += `<circle cx="${(i * 37.3 + 11) % 100}" cy="${(i * 61.7 + 7) % 100}" r="${(.25 + (i % 3) * .18).toFixed(2)}" fill="#fff" opacity=".55"/>`;
  const milky = S[0] === 'summer' ? '<path d="M20 -5 C30 30 56 50 60 105 L80 105 C72 50 46 25 42 -5Z" fill="#c8d3ff" opacity=".2"/>' : '';
  return `<p class="lead">Look up at night! Each season has its own big star pattern. Tap a star to hear its name.<span class="zb">晚上抬頭看！每個季節都有自己的大圖形。點星星聽它的英文名字。</span></p>
    <div class="sseas">${SEASO.map(s => `<button class="${s[0] === S[0] ? 'on' : ''}" data-sea="${s[0]}"><b>${s[1]}</b>${esc(s[2])}<small class="zb">${s[3]}</small></button>`).join('')}</div>
    <div class="ssky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${bg}${milky}${ln(S[7], 'sl2')}${ln(S[6], 'sl1')}</svg>
      ${S[8].map(l => `<span class="slab" style="left:${l[0]}%;top:${l[1]}%">${esc(l[2])}<small>${l[3]}</small></span>`).join('')}
      ${st.map(s => s[0] ? `<button class="sstar" data-sstar="${s[0]}" style="left:${s[3]}%;top:${s[4]}%;--z:${s[5] * 2}px;--c:${s[6]}" aria-label="${esc(s[1])}"><i></i><span>${esc(s[1])}<small>${s[2]}</small></span></button>` : `<i class="sdot" style="left:${s[3]}%;top:${s[4]}%;--z:${s[5] * 2}px"></i>`).join('')}</div>
    <p class="swhen">🗓️ ${esc(S[2])}: ${S[4]} <span class="zh">${S[3]}最好看的時間</span></p>
    <div class="sfacts">${S[9].map((f, i) => `<div class="wtext"><button class="btn ghost small" data-asay="ss_${S[0]}_${i}" data-en="${esc(f[0])}">🔊</button><div><b>${esc(f[0])}</b><span class="zb">${f[1]}</span></div></div>`).join('')}</div>`;
}
const skyViewBar = () => `<div class="slabs sview">${[['simple', '⭐', 'Easy star patterns', '簡單星圖'], ['full', '🔭', 'Whole Taiwan sky', '台灣完整星空']].map(v => `<button class="${skyView === v[0] ? 'on' : ''}" data-sview="${v[0]}">${v[1]} ${v[2]}<small class="zb">${v[3]}</small></button>`).join('')}</div>`;
function seaHtml() { return skyViewBar() + (skyView === 'simple' ? seaHtmlSimple() : seaHtmlFull()); }
function seaHtmlFull() {
  const S = SEAS.find(s => s[0] === seaSel) || SEAS[3], P = SKYST.map(s => skyPos(s[3], s[4], S[5])), up = i => P[i].alt > 0;
  const sz = m => Math.max(1.6, 7.2 - m * 1.45);
  let g = `<circle cx="50" cy="50" r="46" class="shz" fill="url(#skybg)"/>`;
  [30, 60].forEach(a => g += `<circle cx="50" cy="50" r="${(46 * Math.tan((90 - a) * Math.PI / 360)).toFixed(2)}" class="salt"/>`);
  g += `<g clip-path="url(#skyclip)">${skyMilky(S[5])}`;
  for (const C of SKYC) for (const [a, b] of C[3]) if (up(a) && up(b)) g += `<line x1="${P[a].x.toFixed(2)}" y1="${P[a].y.toFixed(2)}" x2="${P[b].x.toFixed(2)}" y2="${P[b].y.toFixed(2)}" class="sl1"/>`;
  for (const A of SKYA[S[0]] || []) { const ix = A[2].map(SKYI); for (let i = 0; i < ix.length - 1; i++) if (up(ix[i]) && up(ix[i + 1])) g += `<line x1="${P[ix[i]].x.toFixed(2)}" y1="${P[ix[i]].y.toFixed(2)}" x2="${P[ix[i + 1]].x.toFixed(2)}" y2="${P[ix[i + 1]].y.toFixed(2)}" class="sl2"/>`; }
  SKYST.forEach((s, i) => { if (up(i) && !s[8]) g += `<circle cx="${P[i].x.toFixed(2)}" cy="${P[i].y.toFixed(2)}" r="${(sz(s[5]) / 7).toFixed(2)}" fill="${s[6]}"/>`; });
  g += `</g>`;
  const dirs = [['N', '北', 50, 1.6], ['S', '南', 50, 98.6], ['E', '東', 1.8, 50], ['W', '西', 98.2, 50]].map(([e, z, x, y]) => `<span class="sdir" style="left:${x}%;top:${y}%">${e}<small>${z}</small></span>`).join('');
  // 名字不要疊在一起：一個一個放，撞到就換位置，真的放不下就先不顯示（點了還是會說）
  const boxes = [[44, 44, 56, 56]], cw = t => t.length * 1.6, fit = r => r[0] > 3 && r[2] < 97 && r[1] > 3 && r[3] < 97 && !boxes.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
  const place = (x, y, w, h, gap, opts) => { for (const o of opts) { const r = o === 'b' ? [x - w / 2, y + gap, x + w / 2, y + gap + h] : o === 'a' ? [x - w / 2, y - gap - h, x + w / 2, y - gap] : o === 'r' ? [x + gap, y - h / 2, x + gap + w, y + h / 2] : o === 'l' ? [x - gap - w, y - h / 2, x - gap, y + h / 2] : [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; if (fit(r)) { boxes.push(r); return o; } } return ''; };
  const big = (s, i) => s[8] && up(i) && (s[5] <= 1.3 || s[0] === 'con_polaris' || s[0] === 'sr_pleiades');
  SKYST.forEach((s, i) => { if (s[8] && up(i)) { const z = sz(s[5]) / 3.6 / 2 + .6; boxes.push([P[i].x - z, P[i].y - z, P[i].x + z, P[i].y + z]); } });
  let stars = '', cons = '', asts = '';
  if (skyLab === 'cons') {
    const F = SKYF[S[0]] || [], rank = C => { const k = F.indexOf(C[0]); return k < 0 ? 99 : k; };
    for (const C of SKYC.slice().sort((a, b) => rank(a) - rank(b))) { const v = C[5].filter(up); if (v.length < Math.ceil(C[5].length / 2)) continue; const x = v.reduce((t, i) => t + P[i].x, 0) / v.length, y = v.reduce((t, i) => t + P[i].y, 0) / v.length, w = Math.max(cw(C[1]) * .95, C[2].length * 2.9) + 2; let o = '', g2 = [3, 7, 11].find(g => (o = place(x, y, w, 6.5, g, g === 3 ? ['c', 'b', 'a', 'r', 'l'] : ['b', 'a', 'r', 'l']))); if (!o) continue; const dx = o === 'r' ? g2 + w / 2 : o === 'l' ? -g2 - w / 2 : 0, dy = o === 'b' ? g2 + 3.25 : o === 'a' ? -g2 - 3.25 : 0; cons += `<button class="scon" data-scon="${C[0]}" style="left:${(x + dx).toFixed(1)}%;top:${(y + dy).toFixed(1)}%">${esc(C[1])}<small>${C[2]}</small></button>`; }
    for (const A of SKYA[S[0]] || []) { const ix = A[2].slice(0, -1).map(SKYI).filter(up); if (ix.length < 3) continue; const x = ix.reduce((t, i) => t + P[i].x, 0) / ix.length, y = ix.reduce((t, i) => t + P[i].y, 0) / ix.length, w = Math.max(cw(A[0]) * .95, A[1].length * 3); if (place(x, y, w, 6.5, 0, ['c', 'b', 'a'])) asts += `<span class="slab" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%">${esc(A[0])}<small>${A[1]}</small></span>`; }
  }
  SKYST.forEach((s, i) => { if (!s[8] || !up(i)) return; let o = ''; if (skyLab === 'stars' ? big(s, i) : s[0] === 'con_polaris') { const z = sz(s[5]) / 3.6 / 2, w = Math.max(cw(s[1]), s[2].length * 3); o = place(P[i].x, P[i].y, w, 6.5, z + .8, ['b', 'a', 'r', 'l']); }
    stars += `<button class="sstar${s[0] === 'con_polaris' ? ' pol' : ''}${o ? ' lb-' + o : ''}" data-sstar="${s[0]}" style="left:${P[i].x.toFixed(1)}%;top:${P[i].y.toFixed(1)}%;--z:${sz(s[5]).toFixed(1)}px;--c:${s[6]}" aria-label="${esc(s[1])}"><i></i>${o ? `<span>${esc(s[1])}<small>${s[2]}</small></span>` : ''}</button>`; });
  return `<p class="lead">This is the whole night sky from Taiwan. Lie down with your head to the north and look up! Tap a star or a star picture.<span class="zb">這是從台灣看到的整片夜空。躺下來，頭朝北方往上看！點星星或星座聽名字。</span></p>
    <div class="sseas">${SEAS.map(s => `<button class="${s[0] === S[0] ? 'on' : ''}" data-sea="${s[0]}"><b>${s[1]}</b>${esc(s[2])}<small class="zb">${s[3]}</small></button>`).join('')}</div>
    <div class="slabs">${[['stars', '⭐', 'Star names', '星星名字'], ['cons', '✨', 'Star pictures', '星座名字'], ['none', '🌌', 'Just the sky', '只看星空']].map(t => `<button class="${skyLab === t[0] ? 'on' : ''}" data-slab="${t[0]}">${t[1]} ${t[2]}<small>${t[3]}</small></button>`).join('')}</div>
    <div class="ssky round"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="skyclip"><circle cx="50" cy="50" r="46"/></clipPath><radialGradient id="skybg"><stop offset="0" stop-color="#0b1440"/><stop offset=".8" stop-color="#14225e"/><stop offset="1" stop-color="#2a3d86"/></radialGradient></defs>${g}</svg>${dirs}${asts}${cons}${stars}<span class="szen">Overhead<small>頭頂</small></span></div>
    <p class="swhen">🗓️ ${esc(S[2])}: ${S[4]} <span class="zh">台灣（北緯 23.5 度）看到的樣子</span></p>
    <div class="sfacts"><div class="wtext"><button class="btn ghost small" data-asay="ss_tw" data-en="From Taiwan, the North Star is always about 23 degrees up in the north, because Taiwan is about 23 degrees north of the equator.">🔊</button><div><b>From Taiwan, the North Star is always about 23 degrees up in the north, because Taiwan is about 23 degrees north of the equator.</b><span class="zb">從台灣看，北極星一直在北方大約 23 度高的地方，因為台灣大約在北緯 23 度。北極星整晚幾乎不動，其他星星都繞著它轉。</span></div></div>${S[6].map((f, i) => `<div class="wtext"><button class="btn ghost small" data-asay="ss2_${S[0]}_${i}" data-en="${esc(f[0])}">🔊</button><div><b>${esc(f[0])}</b><span class="zb">${f[1]}</span></div></div>`).join('')}</div>`;
}
function seaClick(b) {
  if (b.dataset.sea) { S.tap(); seaSel = b.dataset.sea; openAstro(true); const S2 = SEAS.find(s => s[0] === seaSel); speak(S2[2], 'ss_' + seaSel); return true; }
  if (b.dataset.sstar) { S.tap(); const s = SKYST.find(x => x[0] === b.dataset.sstar); if (s) teach({ e: '⭐', n: s[2], en: s[1], sor: s[0] }); return true; }
  if (b.dataset.slab) { S.tap(); skyLab = b.dataset.slab; openAstro(true); return true; }
  if (b.dataset.sview) { S.tap(); skyView = b.dataset.sview; openAstro(true); speak(skyView === 'simple' ? 'Easy star patterns' : 'Whole Taiwan sky', 'sv_' + skyView); return true; }
  if (b.dataset.scon) { S.tap(); const C = SKYC.find(x => x[0] === b.dataset.scon); if (C) teach({ e: '✨', n: C[2], en: C[1], sor: C[4] }); return true; }
  return false;
}
AQ.push(['q_lion', 'Which one looks like a lion?', '哪一個看起來像獅子？', 'con_leo', 'c'], ['q_scorpion', 'Which one looks like a scorpion?', '哪一個看起來像蠍子？', 'con_scorpius', 'c'], ['q_north', 'Which star helps people find north?', '哪一顆星可以幫人找到北方？', 'con_polaris', 'c'], ['q_crescent', 'Which one is a crescent moon?', '哪一個是眉月？', 'mp_crescent', 'm'], ['q_half', 'Which one is a half moon?', '哪一個是上弦月？', 'mp_half', 'm'], ['q_volcano', 'Which planet has the biggest volcano?', '哪一顆行星有最大的火山？', 'mars', 'p'], ['q_wind', 'Which planet has the strongest winds?', '哪一顆行星的風最強？', 'neptune', 'p'], ['q_mostmoons', 'Which planet has the most moons?', '哪一顆行星的衛星最多？', 'saturn', 'p'], ['q_storm', 'Which planet has a giant red storm?', '哪一顆行星有一個超大的紅色風暴？', 'jupiter', 'p']);
let astroTab = 'solar', astroSel = null, astroQ = null, astroOrd = null;
const pBall = (p, sz) => `<i class="pball${p[0] === 'saturn' ? ' ring' : ''}" style="--s:${sz || p[3]}px;background:${p[4]}"></i>`;
const pEmo = k => k === 'sun' ? '☀️' : k === 'earth' ? '🌍' : '🪐';
const conSvg = (c, big) => `<svg viewBox="0 0 100 100" class="consvg${big ? ' big' : ''}" aria-hidden="true">${c[4].map(([a, b]) => `<line x1="${c[3][a][0]}" y1="${c[3][a][1]}" x2="${c[3][b][0]}" y2="${c[3][b][1]}"/>`).join('')}${c[3].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${c[0] === 'con_polaris' ? 6 : 2.8}"/>`).join('')}</svg>`;
function astroInfo(k) { // 點到的東西：圖、名字、小知識
  const p = PLANETS.find(x => x[0] === k); if (p) return { e: pBall(p, 54), pic: pBall(p, Math.min(110, p[3] * 1.7)), key: 'sp_' + k, en: p[2], zh: p[1], fk: 'spf_' + k, fen: p[5], fzh: p[6] };
  const m = MOONS.find(x => x[0] === k); if (m) { const f = MOONFACT[1]; return { e: m[1], pic: `<span class="aemo">${m[1]}</span>`, key: k, en: m[3], zh: m[2], fk: f[0], fen: f[1], fzh: f[2] }; }
  const c = CONS.find(x => x[0] === k); if (c) return { e: '✨', pic: conSvg(c, true), key: k, en: c[2], zh: c[1], fk: 'conf_' + k.slice(4), fen: c[5], fzh: c[6] };
  const w = SPACEW.find(x => x[0] === k); if (w) return { e: w[1], pic: `<span class="aemo">${w[1]}</span>`, key: k, en: w[3], zh: w[2] };
  return null;
}
function astroCard(k) {
  const a = astroInfo(k); if (!a) return '';
  return `<div class="acard"><div class="apic">${a.pic}</div><div><strong>${esc(a.en)}</strong> <span class="zh">${a.zh}</span>${a.fen ? `<p>${esc(a.fen)}<span class="zb">${a.fzh}</span></p>` : ''}<div class="row"><button class="btn ghost small" data-say="${a.key}" data-en="${esc(a.en)}" data-zh="${esc(a.zh)}" data-e="${a.e}">🔊 Name <span class="zh">名字</span></button>${a.fen ? `<button class="btn ghost small" data-asay="${a.fk}" data-en="${esc(a.fen)}">🔊 Fun fact <span class="zh">小知識</span></button>` : ''}</div></div></div>`;
}
function astroQuestion() {
  const q = AQ[Math.floor(Math.random() * AQ.length)], pool = q[4] === 'p' ? PLANETS.map(p => p[0]) : q[4] === 'm' ? MOONS.map(m => m[0]) : CONS.filter(c => c[0] !== 'con_polaris').map(c => c[0]);
  const opts = shuffle(pool.filter(x => x !== q[3])).slice(0, 2).concat(q[3]); return { q, opts: shuffle(opts) };
}
function astroOpt(k) {
  const p = PLANETS.find(x => x[0] === k); if (p) return `${pBall(p, Math.min(54, Math.max(26, p[3])))}<span>${esc(p[2])}</span><small class="zb">${p[1]}</small>`;
  const m = MOONS.find(x => x[0] === k); if (m) return `<span class="aemo s">${m[1]}</span><span>${esc(m[3])}</span><small class="zb">${m[2]}</small>`;
  const c = CONS.find(x => x[0] === k); return `${conSvg(c)}<span>${esc(c[2])}</span><small class="zb">${c[1]}</small>`;
}
function openAstro(keep) {
  stopRide(); const tabs = [['solar', '☀️ Solar system', '太陽系'], ['moon', '🌙 The Moon', '月亮'], ['stars', '✨ Star pictures', '星座'], ['seasons', '🗓️ Seasons sky', '四季星空'], ['galaxy', '🌌 Milky Way', '銀河'], ['space', '🚀 Space words', '太空小百科'], ['why', '❓ Why?', '為什麼？'], ['quiz', '🔎 Space quiz', '天文小測驗']];
  let html = placeHead('🔭', '天文館', 'Planetarium', 'astro') + `<div class="tabs" style="margin-top:0">${tabs.map(t => `<button data-atab="${t[0]}" aria-pressed="${astroTab === t[0]}">${t[1]} <span class="zb">${t[2]}</span></button>`).join('')}</div>`;
  if (astroTab === 'solar') {
    html += `<p class="lead">Tap the Sun or a planet to learn about it. (The sizes are not real sizes.)<span class="zb">點太陽或行星，聽英文、學小知識。（大小只是示意）</span></p>
      <div class="asky"><div class="asolar">${PLANETS.map(p => `<button class="aplanet${astroSel === p[0] ? ' on' : ''}" data-aobj="${p[0]}">${pBall(p)}<span>${esc(p[2])}</span><small class="zb">${p[1]}</small></button>`).join('')}</div></div>
      ${astroSel && PLANETS.some(p => p[0] === astroSel) ? astroCard(astroSel) : ''}`;
    if (!astroOrd) html += `<div class="card"><b>🧩 Planet order <span class="zh">行星排隊</span></b><p>Tap the planets in order, from the closest to the Sun to the farthest. Get 3 coins!<span class="zb">從離太陽最近的開始，照順序點行星，排對拿 3 金幣！</span></p><button class="btn" id="aordGo">▶️ Start <span class="zh">開始</span></button></div>`;
    else {
      const done = astroOrd.got;
      html += `<div class="card aord"><b>🧩 Planet order <span class="zh">行星排隊</span></b><p>${done.length < 8 ? `Which planet comes next? (${done.length} / 8)<span class="zb">下一顆是哪一顆？（${done.length} / 8）</span>` : `You did it! +3 coins<span class="zb">全部排對了！拿到 3 金幣</span>`}</p>
        <div class="atrack">${pBall(PLANETS[0], 40)}${PLANETS.slice(1).map((p, i) => done[i] ? `<span class="aslot ok">${pBall(p, Math.min(40, p[3]))}</span>` : '<span class="aslot">?</span>').join('')}</div>
        ${done.length < 8 ? `<div class="apool">${astroOrd.pool.filter(k => !done.includes(k)).map(k => { const p = PLANETS.find(x => x[0] === k); return `<button data-aord="${k}">${pBall(p, Math.min(40, p[3]))}<span>${esc(p[2])}</span></button>`; }).join('')}</div>` : `<button class="btn" id="aordGo">🔁 Again <span class="zh">再玩一次</span></button>`}</div>`;
    }
  } else if (astroTab === 'moon') {
    html += `<p class="lead">The Moon looks different on different nights. Tap each one.<span class="zb">每天晚上的月亮形狀不一樣，點點看。</span></p>
      <div class="asky amoons">${MOONS.map(m => `<button class="${astroSel === m[0] ? 'on' : ''}" data-aobj="${m[0]}"><span class="aemo">${m[1]}</span><span>${esc(m[3])}</span><small class="zb">${m[2]}</small></button>`).join('')}</div>
      ${astroSel && MOONS.some(m => m[0] === astroSel) ? astroCard(astroSel) : ''}
      <div class="afacts">${MOONFACT.map(f => `<button data-asay="${f[0]}" data-en="${esc(f[1])}">🔊 ${esc(f[1])}<span class="zb">${f[2]}</span></button>`).join('')}</div>`;
  } else if (astroTab === 'stars') {
    html += `<p class="lead">People connect stars to make pictures. Tap a star picture!<span class="zb">把星星連起來就變成圖案，點點看是什麼。</span></p>
      <div class="acons">${CONS.map(c => `<button class="${astroSel === c[0] ? 'on' : ''}" data-aobj="${c[0]}">${conSvg(c)}<span>${esc(c[2])}</span><small class="zb">${c[1]}</small></button>`).join('')}</div>
      ${astroSel && CONS.some(c => c[0] === astroSel) ? astroCard(astroSel) : ''}`;
  } else if (astroTab === 'seasons') { html += seaHtml();
  } else if (astroTab === 'galaxy') { if (whyTopic !== 'galaxy') { whyTopic = 'galaxy'; whyI = 0; } html += `<p class="lead">Our home in space! Tap Next to learn about the Milky Way.<span class="zb">我們在太空裡的家！按「下一步」認識銀河系。</span></p>` + whyHtml(true);
  } else if (astroTab === 'why') { html += whyHtml();
  } else if (astroTab === 'space') {
    html += `<p class="lead">Tap a picture to hear the English word.<span class="zb">點圖片聽英文。</span></p><div class="pks">${SPACEW.map(w => `<button class="pk" data-say="${w[0]}" data-en="${esc(w[3])}" data-zh="${esc(w[2])}" data-e="${w[1]}">${w[1]}<small>${esc(w[3])}</small></button>`).join('')}</div>`;
  } else {
    if (!astroQ) astroQ = { n: 0, ok: 0, cur: astroQuestion(), done: false };
    const Q = astroQ.cur;
    html += astroQ.done ? `<div class="card" style="text-align:center;font-weight:700"><div style="font-size:48px">🏅</div><p>${astroQ.ok} / 8 right! You got ${astroQ.ok} coins!<span class="zb">答對 ${astroQ.ok} / 8 題，拿到 ${astroQ.ok} 個金幣！</span></p><button class="btn" id="aqAgain">Play again <span class="zh">再玩一次</span></button></div>`
      : `<p class="lead">Listen and pick the answer. 1 coin for each right answer, 8 questions. (Question ${astroQ.n + 1}, ${astroQ.ok} right)<span class="zb">聽題目選答案，答對一題 1 金幣，一輪 8 題。（第 ${astroQ.n + 1} 題，答對 ${astroQ.ok} 題）</span></p>
        <div class="bqask"><button class="btn blue" data-asay="${Q.q[0]}" data-en="${esc(Q.q[1])}">🔊 ${esc(Q.q[1])}</button><span class="zh">${Q.q[2]}</span></div>
        <div class="aquiz">${Q.opts.map(k => `<button data-aans="${k}">${astroOpt(k)}</button>`).join('')}</div>`;
  }
  const scQ = ['.asolar', '.amoons', '.acons', '.sseas', '.astro .tabs'], scK = keep ? scQ.map(q => { const e = document.querySelector('#placeView ' + q); return e ? e.scrollLeft : 0; }) : null;
  showPlace(`<div class="astro">${html}</div>`, keep); whyAfter();
  if (scK) scQ.forEach((q, i) => { const e = document.querySelector('#placeView ' + q); if (e && scK[i]) e.scrollLeft = scK[i]; });
  if (astroTab === 'quiz' && astroQ && !astroQ.done && !keep) { const k = astroQ.cur.q[0], t = astroQ.cur.q[1]; setTimeout(() => { if (astroQ && astroQ.cur.q[0] === k) speak(t, k); }, 300); }
}
function astroClick(b) {
  if (whyClick(b)) return true;
  if (seaClick(b)) return true;
  if (b.dataset.atab) { S.tap(); astroTab = b.dataset.atab; astroSel = null; whyTopic = null; if (astroTab === 'quiz') astroQ = null; openAstro(); if (astroTab === 'galaxy') setTimeout(() => { const n = whyNar('galaxy', 0); speak(n[0], n[1]); }, 200); if (astroTab === 'seasons') { const S2 = SEAS.find(x => x[0] === seaSel); speak(S2[2], 'ss_' + seaSel); } return true; }
  if (b.dataset.asay) { S.tap(); speak(b.dataset.en, b.dataset.asay); return true; }
  if (b.dataset.aobj) { S.tap(); astroSel = b.dataset.aobj; const a = astroInfo(astroSel); openAstro(true); teach({ e: a.e, n: a.zh, en: a.en, sor: a.key }); return true; }
  if (b.id === 'aordGo') { S.tap(); astroOrd = { got: [], pool: shuffle(PLANETS.slice(1).map(p => p[0])) }; openAstro(true); speak('Tap the planets in order, from the closest to the Sun.', 'astro_order'); return true; }
  if (b.dataset.aord && astroOrd) {
    const k = b.dataset.aord, want = PLANETS[astroOrd.got.length + 1][0], p = PLANETS.find(x => x[0] === k);
    if (k === want) { S.ok(); astroOrd.got.push(k); speak(p[2], 'sp_' + k); if (astroOrd.got.length === 8) { addLed('astro', { coin: 3 }); S.win(); confetti(['🪐', '⭐', '☀️', '💰']); } }
    else { S.no(); toast(`Not ${p[2]} yet. Which planet is next?|還不是${p[1]}喔，再想想下一顆`); }
    openAstro(true); return true;
  }
  if (b.id === 'aqAgain') { S.tap(); astroQ = null; openAstro(); return true; }
  if (b.dataset.aans && astroQ && !astroQ.done) {
    const k = b.dataset.aans, Q = astroQ.cur, right = k === Q.q[3], a = astroInfo(Q.q[3]);
    astroQ.n++; if (right) { astroQ.ok++; S.ok(); toast(`Right! ${a.en}!|答對了！是${a.zh}`); } else { S.no(); toast(`The answer is ${a.en}.|答案是${a.zh}`); }
    b.classList.add(right ? 'ok' : 'no'); const rb = document.querySelector(`[data-aans="${Q.q[3]}"]`); if (rb) rb.classList.add('ok');
    speak(a.en, a.key);
    if (astroQ.n >= 8) { astroQ.done = true; if (astroQ.ok) addLed('astro', { coin: astroQ.ok }); confetti(['🪐', '🌙', '⭐', '💰']); }
    else astroQ.cur = astroQuestion();
    document.querySelectorAll('[data-aans]').forEach(x => x.disabled = true);
    setTimeout(() => { if (astroTab === 'quiz' && $('placeView').querySelector('.aquiz, #aqAgain') !== null) openAstro(); }, right ? 1100 : 1700);
    return true;
  }
  return false;
}
