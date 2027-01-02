/* DRAFT and DEMO: a Calculus tile from the Romeo and Juliet model (user, 2027-01-01, with a picture of the model: "use this idea for a calc design").
   The model: dx/dt = -y and dy/dt = x. x is Juliet's love and y is Romeo's love. SymPy gives x = cos t and y = sin t, so the two loves are two equal
   waves, and Romeo is always a quarter turn behind Juliet. The slope of each wave comes from the height of the other one.

   The drawing: one full turn is 160 wide. On the tile a wave is 40 high, on the cartridge 28, and the middle line is at y 90. Each time one wave is at its top or its valley,
   the other one crosses the middle line. Full dots, hollow dots and dashed lines showed these moments at first; "remove the dots and the dotted line" (user,
   the same evening). There was also a faint grid with squares of 20; then "remove the grid" (user). The inside is white now, with only the waves and the bars.
   The waves go over and under each other like a braid. Waves, not the circle that usually goes with this model: no round designs for Calculus (user). Used by calculus-romeo-juliet.html and, since the same evening ("add it to the demo"), by the demo (the tile: calculus-picks.js).
   THE WEBSITE HAS THIS DRAWING since the same evening ("website too", user): #cal-lovers and #cal-lovers-cart in zmath/tile-covers.js are made by this file.
   A change here changes only the demo's tile and the draft page, until it is put in zmath/tile-covers.js again. */
const PI = Math.PI, f = (v) => +v.toFixed(2);
const TURN = 160, START = 60, K = 2 * PI / TURN;   // START = where Juliet is at her top
const juliet = ({ middle, tall }) => ({ y: (x) => middle - tall * Math.cos(K * (x - START)), slope: (x) => tall * K * Math.sin(K * (x - START)) });
const romeo = ({ middle, tall }) => ({ y: (x) => middle - tall * Math.sin(K * (x - START)), slope: (x) => -tall * K * Math.cos(K * (x - START)) });
/* "make a cartridge too" (user, 2027-01-01). middle = the middle line, tall = the height of a wave, floor = where the bars end, line = the thickness of a wave,
   id = the name of its colors. The cartridge shows less height than the tile (y 48 to 152, and 56 to 144 when it is small in the Lab), so its waves are less high.
   It is drawn 1.36 times as big on the screen, so its lines are thinner here and have the same thickness there */
export const TILE = { middle: 90, tall: 40, floor: 176, line: 4.6, step: TURN / 6, wide: 22, id: "rj" };
export const CARTRIDGE = { middle: 90, tall: 28, floor: 158, line: 3.4, step: TURN / 8, wide: 16, id: "rj-cart" };

/* an exact curve: every piece has the true height and the true slope of the formula at both ends */
const curve = ({ y, slope }, from = -6, to = 206, pieces = Math.ceil((to - from) / 6)) => {
  const w = (to - from) / pieces;
  let d = `M${f(from)} ${f(y(from))}`;
  for (let i = 0; i < pieces; i++) {
    const a = from + i * w, b = a + w;
    d += `C${f(a + w / 3)} ${f(y(a) + slope(a) * w / 3)} ${f(b - w / 3)} ${f(y(b) - slope(b) * w / 3)} ${f(b)} ${f(y(b))}`;
  }
  return d;
};
const path = (d, ink, thick, more = "") => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${thick}" stroke-linejoin="round" ${more}/>`;
/* the end of each wave has the color that the frame has beside it, like on the demo's two waves */
const gradient = (id, from, to) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="200" y2="130"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
const shade = (id, from) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="#fff1cc"/></linearGradient>`;

/* "could you add blocks/bars underneath it, maybe in a neat fashion, in an even order with the same width" (user, 2027-01-01). There is one
   bar exactly under Juliet's top. step = from bar to bar, wide = the width of a bar. "Increase the bar width a little more, so there are
   fewer underneath", "only do it for the tile" (user, the same evening): the tile has 8 bars, 22 wide, with one under the top and one
   under the valley. Tried the same evening and not kept: 9 bars (18.6 wide), and 8 bars (20 wide) with a thin one at the right edge; "go back to 8" (user).
   The cartridge keeps 11 bars, 16 wide. All bars have the same width and the same white space between them. Each bar is as high as it can be without going
   through a wave (in calculus: a lower sum). under = the waves that the bars stay below.
   "Give me both lovers" (user, the same day): "juliet" and "romeo" are two tiles, and the bars have a light tint of their own wave. With "both" no bar goes
   through a wave. Then "just Juliet's bar": "juliet" is the pick, and the page shows only that one. Every bar fades to a lighter yellow at the
   bottom: almost white (#fffaf0) at first, then "make the color at the bottom slightly darker" (user, the same evening) */
const ROUND = 2.5;
const bars = (under, ink, { step, wide, floor, middle, tall }) => Array.from({ length: 25 }, (_, k) => START + (k - 12) * step).filter((x) => x + wide / 2 > 1 && x - wide / 2 < 196).map((x) => {
  const left = f(x - wide / 2), right = f(x + wide / 2), low = Math.max(...under.flatMap((who) => Array.from({ length: wide * 4 + 1 }, (_, i) => who.y(left + i / 4))));
  const top = f(middle + tall - low < 2 ? middle + tall : low);   // the bars beside a valley are all as low as the valley, so they are even
  return `<path data-bar d="M${left} ${floor}V${f(top + ROUND)}Q${left} ${top} ${f(left + ROUND)} ${top}H${f(right - ROUND)}Q${right} ${top} ${right} ${f(top + ROUND)}V${floor}Z" fill="${ink}"/>`;
}).join("");

/* The crossings. The wave that goes under stops before the other wave (at) and goes on after it, so there is no white paint that can cut the bars ("fix both",
   user, 2027-01-01). Each end is cut along the other wave: a small four-sided piece in the wave's own color. space = from the middle of the other wave to the cut */
const split = (who, other, at, from, color, line) => {
  const w = line / 2, space = line - 0.1, a = Math.atan(who.slope(at)), b = Math.atan(other.slope(at)), far = space / Math.abs(Math.sin(a - b)) * Math.cos(a);
  const end = (side) => {
    const x = at + side * far, y = who.y(x), t = Math.atan(who.slope(x)), n = [-Math.sin(t), Math.cos(t)], v = [Math.cos(b), Math.sin(b)], long = w / (v[0] * n[0] + v[1] * n[1]);
    const cut = (s) => `${f(x + s * long * v[0])} ${f(y + s * long * v[1])}`, back = (s) => `${f(x + side * 2 * Math.cos(t) + s * w * n[0])} ${f(y + side * 2 * Math.sin(t) + s * w * n[1])}`;
    return `<path d="M${cut(1)}L${back(1)}L${back(-1)}L${cut(-1)}Z" fill="${color}"/>`;
  };
  return path(curve(who, from, at - far - 0.8), color, line) + end(-1) + end(1) + path(curve(who, at + far + 0.8), color, line);
};

/* under = "juliet", "romeo" or "both". At x 0 both waves start right at the frame, and the start of Romeo is hidden under Juliet */
export const romeoAndJuliet = ({ under = "juliet", size = TILE } = {}) => {
  const { line, id } = size, she = juliet(size), he = romeo(size), ink = (name) => `url(#${id}-${name})`;
  return `<defs>${gradient(id + "-juliet", "#ffdc74", "#fbb726")}${gradient(id + "-romeo", "#f9b92a", "#ec9c03")}${shade(id + "-bar-both", "#ffdf98")}${shade(id + "-bar-juliet", "#ffe6a8")}${shade(id + "-bar-romeo", "#ffd88c")}</defs>`
    + bars({ juliet: [she], romeo: [he], both: [she, he] }[under], ink("bar-" + under), size)
    + split(he, she, 160, 0, ink("romeo"), line) + split(she, he, 80, -6, ink("juliet"), line);
};
