/* DRAFT: "something more like this please" (user, 2027-01-01), with two pictures: square numbers drawn as dots, and a hand drawing of L shapes (gnomons) from
   one corner with a dot at each step. Page: calculus-gnomon-dots.html.
   The first dot is 1. Every L adds the next odd number of dots (3, 5, 7, 9) and makes the next square: 4, 9, 16, 25. Each L has 2 dots more than the L before.
   As in the hand drawing, the lines go through the dots, and one line goes up and one goes across from the first dot. Light at the first dot, dark at the last L.
   The dots lie on the grid, and the whole square stands beside the words. Also tried: white rings around the dots (they cut the lines into pieces), 5 L shapes
   (small and full), open dots at the corners, and a big drawing behind the words.
   Nothing here changes the app or the demo. */
const f2 = (v) => +v.toFixed(2);
const COUNT = 4, STEP = 27, LEFT = 82, BOTTOM = 154, LINE = 4, DOT = 5.6;
const SHADES = [[255, 232, 178], [255, 200, 74], [240, 164, 12], [234, 154, 0]];   // first dot to last L
const shade = (t) => { const p = t * (SHADES.length - 1), i = Math.min(SHADES.length - 2, Math.floor(p)), u = p - i; return `rgb(${SHADES[i].map((v, k) => Math.round(v + (SHADES[i + 1][k] - v) * u))})`; };
const X = (i) => LEFT + i * STEP, Y = (j) => BOTTOM - j * STEP;
const stops = SHADES.map((c, i) => `<stop offset="${f2(i / (SHADES.length - 1))}" stop-color="rgb(${c})"/>`).join("");
const side = (id, x, y) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${LEFT}" y1="${BOTTOM}" x2="${x}" y2="${y}">${stops}</linearGradient>`;
export const INK = `<defs>${side("gd-up", LEFT, Y(COUNT))}${side("gd-across", X(COUNT), BOTTOM)}</defs>`;
export function gnomonDots() {
  let grid = "", dots = "", lines = `<path d="M${LEFT} ${BOTTOM}V${Y(COUNT)}" stroke="url(#gd-up)"/><path d="M${LEFT} ${BOTTOM}H${X(COUNT)}" stroke="url(#gd-across)"/>`;
  for (let x = LEFT - 2 * STEP; x <= 200; x += STEP) grid += `M${x} 20V180`;
  for (let y = BOTTOM % STEP; y < 180; y += STEP) grid += `M-6 ${y}H206`;
  const spot = (i, j, color) => `<circle cx="${X(i)}" cy="${Y(j)}" r="${DOT}" fill="${color}"/>`;
  for (let k = 0; k <= COUNT; k++) {
    const color = shade(k / COUNT);
    if (k) lines += `<path d="M${LEFT} ${Y(k)}H${X(k)}V${BOTTOM}" stroke="${color}"/>`;
    for (let i = 0; i <= k; i++) dots += spot(i, k, color);
    for (let j = 0; j < k; j++) dots += spot(k, j, color);
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/>
    <g fill="none" stroke-width="${LINE}" stroke-linejoin="round">${lines}</g>${dots}`;
}

/* The version after that. "It needs to fill up the whole frame in an even way", "think partition geometry" (user, the same day). A partition cuts the whole frame
   into equal parts with nothing left over: 7 boxes across and 5 up, each 28.6 by 27.8, so the gaps are even in both directions. One dot is in the middle of
   every box, so the dots keep half a box of white to the frame on all sides. The boxes form L shapes from the bottom left corner: 3 (the words stand there,
   so it has no dots), then 5, 7, 9 and 11 dots, 35 boxes in all. Each L still has 2 more than the L before.
   Also tried: 5 by 5 boxes (true square numbers, but the boxes are much wider than high), 4 by 4, dots on the edges of the boxes (the frame cuts them in half),
   and a soft yellow behind every second L (less white). */
const ACROSS = 7, UP = 5, FRAME = { top: 30.48, bottom: 169.52 };   // inside the tile's frame: x 0 to 200
const WIDE = 200 / ACROSS, HIGH = (FRAME.bottom - FRAME.top) / UP, EVEN = ["#ffd984", "#ffc64f", "#f5ae25", "#ea9a00"];
export function evenDots() {
  const x = (i) => f2((i + 0.5) * WIDE), y = (j) => f2(FRAME.bottom - (j + 0.5) * HIGH);
  let grid = "", lines = "", dots = "";
  for (let i = 1; i < ACROSS; i++) grid += `M${f2(i * WIDE)} 20V180`;
  for (let j = 1; j < UP; j++) grid += `M-6 ${f2(FRAME.top + j * HIGH)}H206`;
  for (let k = 1; k < UP; k++) {
    const corner = k + ACROSS - UP, color = EVEN[k - 1], spot = (i, j) => `<circle cx="${x(i)}" cy="${y(j)}" r="5.2" fill="${color}"/>`;
    lines += `<path d="M${x(0)} ${y(k)}H${x(corner)}V${y(0)}" stroke="${color}"/>`;
    for (let i = 0; i <= corner; i++) dots += spot(i, k);
    for (let j = 0; j < k; j++) dots += spot(corner, j);
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/>
    <g fill="none" stroke-width="${LINE}" stroke-linejoin="round">${lines}</g>${dots}`;
}

/* The newest version. "Make it more like this" (user, the same day), with a picture of the 5 by 5 test, and the peg board photo: "can you add this idea on to it".
   The frame is cut into 5 by 5 equal boxes, 40 by 27.8, with a dot in each. The L shapes have 1, 3, 5, 7 and 9 dots, so the squares are 1, 4, 9, 16 and 25.
   The photo's idea: a tilted square inside each flat square, with its corners on the dots. All of them share the dot one step above the first dot. The other
   corners are one step along each side, so each square leans less than the one before. On a true square grid they are true squares with 2, 5 and 10 boxes
   inside (1 + 1, 1 + 4, 1 + 9, the Pythagoras rule, checked with SymPy). Here they are as wide as the boxes, like everything on the tile.
   They are soft and lie behind the L shapes, so the words stay clear. squareDots(false) = without them. Also tried: strong tilted squares with pale L shapes
   (dark lines behind the words), the photo's other squares too (full), a soft yellow inside the squares, and dashes. */
const SIZE = 5, BOX = { wide: 200 / SIZE, high: (FRAME.bottom - FRAME.top) / SIZE };
const ELL = ["#ffefc9", "#ffe09a", "#ffc95a", "#f6ae22", "#ea9a00"], TILT = ["", "", "#ffe9ba", "#ffdf9c", "#ffd47c"];
export function squareDots(tilt = true) {
  const x = (i) => f2((i + 0.5) * BOX.wide), y = (j) => f2(FRAME.bottom - (j + 0.5) * BOX.high);
  let grid = "", lines = "", dots = "", tilted = "";
  for (let i = 1; i < SIZE; i++) grid += `M${f2(i * BOX.wide)} 20V180M-6 ${f2(FRAME.top + i * BOX.high)}H206`;
  for (let k = 0; k < SIZE; k++) {
    const spot = (i, j) => `<circle cx="${x(i)}" cy="${y(j)}" r="${DOT}" fill="${ELL[k]}"/>`;
    if (k) lines += `<path d="M${x(0)} ${y(k)}H${x(k)}V${y(0)}" stroke="${ELL[k]}"/>`;
    for (let i = 0; i <= k; i++) dots += spot(i, k);
    for (let j = 0; j < k; j++) dots += spot(k, j);
    if (tilt && k > 1) tilted += `<path d="M${x(0)} ${y(1)}L${x(1)} ${y(k)}L${x(k)} ${y(k - 1)}L${x(k - 1)} ${y(0)}Z" stroke="${TILT[k]}"/>`;
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/>
    <g fill="none" stroke-linejoin="round"><g stroke-width="3.4">${tilted}</g><g stroke-width="${LINE}">${lines}</g></g>${dots}`;
}
