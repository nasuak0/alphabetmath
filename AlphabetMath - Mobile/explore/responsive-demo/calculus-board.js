/* Draft drawings for the CALCULUS tile (2026-12-27): the user's peg board picture, drawn from its geometry.
   6 by 6 pegs. Five flat squares (sides 1 to 5) share the bottom left peg, and six tilted squares each fit
   exactly inside a flat one, corners touching its sides. Used only by calculus-design.html; not in the demo or the app. */
const STEP = 26, LEFT = 35, BOTTOM = 165; /* peg spacing, and where the bottom left peg sits in the tile's 200 by 200 drawing */
const X = (i) => LEFT + i * STEP, Y = (j) => BOTTOM - j * STEP;

/* a square inside the flat n by n one: its corners sit `a` pegs along each side (a = 0 is the flat square itself) */
const square = (n, a) => [[a, n], [n, n - a], [n - a, 0], [0, a]];
/* [flat size, pegs along the side, which band of the picture]; the first ones are drawn at the back */
export const SQUARES = [
  [3, 1, "yellow"], [2, 1, "lime"],
  [1, 0, "green"], [2, 0, "green"], [3, 0, "green"], [4, 0, "green"], [5, 0, "blue"],
  [4, 2, "green"], [4, 1, "red"], [5, 1, "red"], [5, 2, "red"],
];

/* "Can we just start with the gnomon first" (user, 2026-12-27): only the five flat squares that share a corner.
   Each one adds an L shape (a gnomon) of 1, 3, 5, 7, then 9 small squares. */
export const GNOMON_FROM_1 = SQUARES.filter(([, a]) => a === 0);
/* "It needs to start with the first 2 boxes on the x axis and the first two on the y axis" (user, same day):
   no 1 by 1 square, so it starts at 2 by 2 and the L shapes add 5, 7, then 9. */
export const GNOMON = GNOMON_FROM_1.filter(([n]) => n >= 2);

export function board({ colors, peg, width = 2.3, sides = true, squares = SQUARES }) {
  const bands = squares.map(([n, a, band]) =>
    `<path d="M${square(n, a).map(([i, j]) => `${X(i)} ${Y(j)}`).join(" L")} Z" fill="none" stroke="${colors[band]}" stroke-width="${width}" stroke-linejoin="round"/>`).join("");
  let pegs = "";
  for (let i = sides ? -1 : 0; i <= (sides ? 6 : 5); i++) for (let j = 0; j <= 5; j++) {
    const off = i < 0 || i > 5; /* the extra pegs that fill the wide tile's left and right sides */
    pegs += `<circle cx="${X(i)}" cy="${Y(j)}" r="2.5" fill="#fff" stroke="${peg}" stroke-width="1.2"${off ? ' opacity="0.45"' : ""}/>`;
  }
  return bands + pegs;
}

/* one color family, like every other tile: the picture's bands become darker and lighter golds */
export const GOLD = { colors: { blue: "#b0730f", green: "#c9861d", red: "#e0962a", lime: "#f0bd55", yellow: "#f0bd55" }, peg: "#c9861d" };
/* the rubber bands' own colors */
export const PICTURE = { colors: { blue: "#2f5f8f", green: "#2f8562", red: "#d23c36", lime: "#9ccb6b", yellow: "#e3d67c" }, peg: "#a9a59c" };

/* "Change calculus yellow to something more natural" (user, 2026-12-27): softer, earthier yellows for the whole tile.
   c1 and c2 = the frame, light to dark; ink = the words; deep = the frame's shadow; the bands go dark to light. */
const natural = (name, c1, c2, ink, deep, blue, green, red, light) =>
  ({ name, c1, c2, ink, deep, colors: { blue, green, red, lime: light, yellow: light }, peg: green });
export const NOW = natural("Now", "#ffce4d", "#e0962a", "#b0730f", "140,90,10", "#b0730f", "#c9861d", "#e0962a", "#f0bd55");
export const NATURAL = [
  natural("Honey", "#f0c063", "#c98a2b", "#8f5e14", "120,78,18", "#94621a", "#b57a26", "#cf9238", "#e6bd6e"),
  natural("Wheat", "#e3c988", "#b8934a", "#7d6128", "104,80,34", "#7f632b", "#9f7f3e", "#b8964f", "#d8bf87"),
  natural("Ochre", "#dda74a", "#a96f1e", "#7a4d10", "100,64,14", "#7d5113", "#9a671c", "#b98231", "#d9ad66"),
  natural("Sand", "#dcc8a6", "#a98b60", "#6f5836", "92,73,46", "#725b39", "#927850", "#ab8f66", "#cdb794"),
  natural("Olive", "#cfc46a", "#8f8a3a", "#66621f", "80,77,26", "#686422", "#858034", "#a09a49", "#c6c07e"),
];

/* "Can you make it more natural yellow please" (user, 2026-12-27): NATURAL went too brown, so these stay truly yellow. */
export const YELLOWS = [
  natural("Sunflower", "#ffd84a", "#e3ac12", "#8a6a00", "120,92,0", "#c79500", "#dba90f", "#ecbd22", "#f6d768"),
  natural("Buttercup", "#ffe36b", "#eabf1f", "#806a00", "116,96,0", "#c9a300", "#dcb512", "#eac72f", "#f5df7a"),
  natural("Lemon", "#fff07a", "#e6cf1e", "#756800", "106,95,0", "#bfa900", "#d3bd0c", "#e3cf2c", "#f2e67c"),
  natural("Corn", "#fbdc6f", "#dcae35", "#7f6212", "112,86,18", "#b98f1f", "#cfa42f", "#dfb845", "#eed183"),
  natural("Banana", "#f9e79a", "#d9bd4a", "#746319", "102,88,24", "#b59c2e", "#c8ae3f", "#d8c057", "#ebdb92"),
];

/* "More like the yellow here please" (user, 2026-12-27), with a picture of nine yellows; these are its exact colors, row by row. */
export const SWATCHES = ["#e8960d", "#f7d104", "#f7e772", "#f7b402", "#f7f700", "#f7d804", "#f8ef7a", "#f7f2c7", "#f6ba00"];
export const MINE = natural("Your yellows", "#f7d804", "#f7b402", "#8f5d00", "124,82,0", "#e8960d", "#f7b402", "#f7d104", "#f7e772");

/* "More like this please" (user, 2026-12-27), drawn over the tile: five open L shapes that start at the tile's left edge
   and end at its bottom edge (no closed squares), each one thicker than the one before.
   stepX = how far apart the columns are; 26 is the same as the rows (true squares), 33 reaches the right side as drawn. */
export const THICK = [2.4, 3.5, 4.7, 5.9, 7.1];
/* dots: the white pegs on the lines; off since "remove the white dot please" (user, same day) */
export function ells({ colors, peg, stepX = STEP, widths = THICK, dots = false, grid = true }) {
  const x = (i) => 9 + i * stepX;
  /* a faint grid like the Geometry tile's (same line width; yellow needs 0.3 to look as faint as its orange at 0.15), lined up with the L shapes */
  let rules = "";
  if (grid) {
    for (let i = 0; x(i) < 206; i++) rules += `M${x(i)} -6 V206 `;
    for (let j = -1; Y(j) > -6; j++) rules += `M-6 ${Y(j)} H206 `;
  }
  const paper = grid ? `<path d="${rules.trim()}" fill="none" stroke="${colors.green}" stroke-opacity="0.3" stroke-width="1.36"/>` : "";
  const lines = widths.map((w, k) =>
    `<path d="M-6 ${Y(k + 1)} H${x(k + 1)} V206" fill="none" stroke="${k === widths.length - 1 ? colors.blue : colors.green}" stroke-width="${w}" stroke-linejoin="round"/>`).join("");
  let pegs = "";
  if (dots) for (let i = 0; x(i) < 200; i++) for (let j = 0; j <= 5; j++)
    pegs += `<circle cx="${x(i)}" cy="${Y(j)}" r="2.5" fill="#fff" stroke="${peg}" stroke-width="1.2"${i > 5 ? ' opacity="0.45"' : ""}/>`;
  return paper + lines + pegs;
}

/* "The gnomon has to fit the whole tile frame" (user, 2026-12-27). Inside the frame the drawing shows x 0 to 200, y 30.48 to 169.52.
   (x0, y0) = the corner everything grows from; sx, sy = one step across and up; u = the size of the square grid boxes.
   The outer edge of the biggest L touches the frame's top and right sides. */
const TOP = 30.48, RIGHT = 200;
function frameElls({ colors }, { x0, y0, sx, sy, widths, u, v = u }) {
  const n2 = (n) => +n.toFixed(2);
  let rules = "";
  for (let x = x0 % u || u; x < 206; x += u) rules += `M${n2(x)} -6 V206 `;
  for (let y = y0; y > 24; y -= v) rules += `M-6 ${n2(y)} H206 `;
  return `<path d="${rules.trim()}" fill="none" stroke="${colors.green}" stroke-opacity="0.3" stroke-width="1.36"/>` +
    widths.map((w, k) => `<path d="M-12 ${n2(y0 - (k + 1) * sy)} H${n2(x0 + (k + 1) * sx)} V212" fill="none" stroke="${k === widths.length - 1 ? colors.blue : colors.green}" stroke-width="${w}" stroke-linejoin="round"/>`).join("");
}
const last = THICK[4] / 2, U = (RIGHT - last) / 15;
/* five L shapes, each 3 grid boxes wider and 2 taller than the one before, so the grid boxes stay true squares */
export const fitted = (look) => frameElls(look, { x0: 0, y0: TOP + last + 10 * U, sx: 3 * U, sy: 2 * U, widths: THICK, u: U });
export const fittedWide = (look) => frameElls(look, { x0: 0, y0: TOP + last + 10 * U, sx: 3 * U, sy: 2 * U, widths: THICK, u: 3 * U, v: 2 * U });
/* true squares: the fifth touches the top, and two more run past the top to reach the right side */
const S = (169.52 - TOP - last) / 5, SEVEN = [...THICK, 8.3, 9.5];
export const fittedSquares = (look) => frameElls(look, { x0: RIGHT - SEVEN[6] / 2 - 7 * S, y0: 169.52, sx: S, sy: S, widths: SEVEN, u: S });

/* "Not a gradient, and give its 90 degree corners more of a curve" (user, 2026-12-27): the same five L shapes in one solid yellow,
   with rounded corners that open up as the L shapes grow. The biggest one is drawn as a filled shape, so its outside still
   touches the frame all the way around while its inside corner is rounded. */
export const CURVES = [8, 10.5, 13, 15.5, 18];
function smoothElls({ colors }, { u, v, color = colors.green, curves = CURVES }) {
  const n2 = (n) => +n.toFixed(2), y0 = TOP + last + 10 * U;
  let rules = "";
  for (let x = u; x < 206; x += u) rules += `M${n2(x)} -6 V206 `;
  for (let y = y0; y > 24; y -= v) rules += `M-6 ${n2(y)} H206 `;
  const small = THICK.slice(0, 4).map((w, k) => {
    const x = n2((k + 1) * 3 * U), y = n2(y0 - (k + 1) * 2 * U), r = curves[k];
    return `<path d="M-12 ${y} H${n2(x - r)} A${r} ${r} 0 0 1 ${x} ${n2(y + r)} V212" fill="none" stroke="${color}" stroke-width="${w}"/>`;
  }).join("");
  const x = n2(RIGHT - THICK[4]), y = n2(TOP + THICK[4]), r = curves[4];
  return `<path d="${rules.trim()}" fill="none" stroke="${colors.green}" stroke-opacity="0.3" stroke-width="1.36"/>` + small +
    `<path d="M-12 ${y} H${n2(x - r)} A${r} ${r} 0 0 1 ${x} ${n2(y + r)} V212 H212 V-12 H-12 Z" fill="${color}"/>`;
}
export const smooth = (look) => smoothElls(look, { u: U, v: U });             /* small grid */
export const smoothWide = (look) => smoothElls(look, { u: 3 * U, v: 2 * U }); /* big grid */

/* "Draw each rate of growth on a separate calc tile" (user, 2026-12-27): the tilted squares of the peg board picture, one rate per tile.
   [down, across, flat size n, pegs along the side a]; the slope of the tilted top line is down / across = a / (n - a). */
export const RATES = [[1, 4, 5, 1], [1, 3, 4, 1], [1, 2, 3, 1], [2, 3, 5, 2], [1, 1, 4, 2]];
const f2 = (n) => +n.toFixed(2), BOTTOM_EDGE = 169.52;
const paperGrid = (color, x0, y0, u) => {
  let d = "";
  for (let x = x0 - Math.floor((x0 + 1) / u) * u; x < 206; x += u) if (x > 1) d += `M${f2(x)} -6 V206 `;
  for (let y = y0 - Math.floor((y0 - 24) / u) * u; y < 176; y += u) d += `M-6 ${f2(y)} H206 `;
  return `<path d="${d.trim()}" fill="none" stroke="${color}" stroke-opacity="0.3" stroke-width="1.36"/>`;
};
/* the five growing L shapes, all tilted to one rate. Every band is the same width on both arms, like a real gnomon, so the corners
   step along the line halfway between the arms. The middle corner is centered up and down and sits on a grid crossing (so the
   slope can be counted in boxes), and the biggest corner touches the frame's right side. */
export function tiltedGnomon({ colors }, [down, across], widths = THICK) {
  const tilt = Math.atan2(down, across), c = Math.cos(tilt), s = Math.sin(tilt), far = 420;
  const sx = (RIGHT - last) / 5, sy = sx * Math.tan(Math.PI / 4 - tilt);
  return paperGrid(colors.green, 3 * sx, 100, 2 * U) + widths.map((w, k) => {
    const x = (k + 1) * sx, y = 100 - (k - 2) * sy;
    return `<path d="M${f2(x - far * c)} ${f2(y - far * s)} L${f2(x)} ${f2(y)} L${f2(x - far * s)} ${f2(y + far * c)}" fill="none" stroke="${k === 4 ? colors.blue : colors.green}" stroke-width="${w}" stroke-linejoin="round"/>`;
  }).join("");
}
/* one tilted square inside its flat square, as in the picture; the flat one fills the frame's height */
export function oneSquare({ colors }, [, , n, a]) {
  const w = 4.6, u = (BOTTOM_EDGE - TOP - w) / n, x0 = (RIGHT - n * u) / 2, y0 = BOTTOM_EDGE - w / 2;
  const path = (k) => square(n, k).map(([i, j]) => `${f2(x0 + i * u)} ${f2(y0 - j * u)}`).join(" L");
  return paperGrid(colors.green, x0, y0, u) + `<path d="M${path(0)} Z" fill="none" stroke="${colors.green}" stroke-width="${w}" stroke-linejoin="round"/>` +
    `<path d="M${path(a)} Z" fill="none" stroke="${colors.blue}" stroke-width="${w}" stroke-linejoin="round"/>`;
}

/* "Redo it based off this please" (user, 2026-12-27, with the peg board picture again): each tile zooms in on the picture from its bottom
   left corner, so one tilted square fills the frame's height. The flat squares around and inside it all share that corner, as in the
   picture, and bigger ones carry on to the right side. n = the flat square the tilted one sits in, a = pegs along its side (0 = none). */
export function pictureTile({ colors }, n, a, flat = 3, tilted = 5.2) {
  const u = (BOTTOM_EDGE - TOP - flat) / n, x0 = flat / 2, y0 = BOTTOM_EDGE - flat / 2;
  const path = (m, k) => `M${square(m, k).map(([i, j]) => `${f2(x0 + i * u)} ${f2(y0 - j * u)}`).join(" L")} Z`;
  let flats = "";
  for (let m = 1; x0 + m * u < RIGHT; m++) flats += `<path d="${path(m, 0)}" fill="none" stroke="${colors.green}" stroke-width="${flat}" stroke-linejoin="round"/>`;
  flats += `<path d="M${x0} -6 V${f2(y0)} H206" fill="none" stroke="${colors.green}" stroke-width="${flat}" stroke-linejoin="round"/>`;
  return paperGrid(colors.green, x0, y0, u) + flats + (a ? `<path d="${path(n, a)}" fill="none" stroke="${colors.blue}" stroke-width="${tilted}" stroke-linejoin="round"/>` : "");
}
