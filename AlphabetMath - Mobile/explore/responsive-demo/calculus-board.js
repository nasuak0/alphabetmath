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

/* "Can you make the calc color more golden amber" (user, 2026-12-27): between MINE's yellow and Geometry's orange. */
export const AMBER = natural("Golden amber", "#ffc22e", "#eb9a05", "#8a5200", "130,78,0", "#de8300", "#f6aa18", "#f9b833", "#fbd27a");

/* "Can you attempt to remake our new calc design with this image" (user, 2026-12-27): their picture of the 5 by 5 board with everything on
   it at once: flat squares 1 to 4 (green there), the 5 by 5 one around them (blue), and three overlapping tilted squares (red).
   [flat size it sits in, pegs along the side]; the slopes of their top lines are -1/4, -2/3 and -1/3. No pegs ("remove the white dot"). */
export const THREE = [[5, 1], [5, 2], [4, 1]];
/* u = one box (always a true square); (x0, y0) = the corner the flat squares share; reach = the biggest flat square drawn */
function threeSquares({ colors }, { u, x0, y0, reach = 5, flat = 2.1, tilted = 2.8, tint = 0.05 }) {
  const path = (m, k) => `M${square(m, k).map(([i, j]) => `${f2(x0 + i * u)} ${f2(y0 - j * u)}`).join(" L")} Z`;
  const draw = (m, k, color, width, shade) => `<path d="${path(m, k)}" fill="${shade ? colors.green : "none"}" fill-opacity="${shade}" stroke="${color}" stroke-opacity="${m > 5 ? 0.5 : 1}" stroke-width="${width}" stroke-linejoin="round"/>`;
  let flats = "";
  for (let m = reach; m >= 1; m--) flats += draw(m, 0, colors.green, flat, m <= 5 ? tint : 0);
  return paperGrid(colors.green, x0, y0, u) + flats + THREE.map(([m, k]) => draw(m, k, colors.blue, tilted, tint)).join("");
}
/* 1: the whole picture, as tall as the frame; two bigger, fainter flat squares carry on to the right side */
export const wholePicture = (look) => { const u = (BOTTOM_EDGE - TOP - 2.8) / 5; return threeSquares(look, { u, x0: 1.4, y0: BOTTOM_EDGE - 1.4, reach: 7 }); };
/* 2: closer, so the 5 by 5 square is as wide as the frame; centered, so its top and bottom run past the frame */
export const closePicture = (look) => { const u = (RIGHT - 3.4) / 5; return threeSquares(look, { u, x0: 1.7, y0: 100 + 2.5 * u, flat: 2.6, tilted: 3.4 }); };

/* "Can you draw a gnomon using the same method you used to draw the line for the tile for number theory" (user, 2026-12-27).
   Number Theory's settings (nt-cover): lines 5.4 thick with round ends and corners, on a faint square grid 19 apart, darkest where they
   start and fading outward (0.95, 0.75, 0.45), dots 6.2 with a 2.4 white edge and an open ring at the start, all leaning 4 degrees.
   Here the lines are L shapes: they start at the frame's left side, turn, and end at its bottom, one step apart both ways (true squares).
   The seventh corner lands in the frame's top right corner before the lean; two more fill the gap the lean leaves. */
export function numberGnomon({ colors, c2 }, { dots = false, lean = -4, count = 9, rows = 7, across = 7, from = 1, left } = {}) {
  const w = 5.4, q = (BOTTOM_EDGE - TOP - w / 2) / rows, x0 = left ?? RIGHT - w / 2 - across * q, /* rows = steps up the frame, across = steps to its right side */ y0 = BOTTOM_EDGE;
  const x = (k) => f2(x0 + k * q), y = (k) => f2(y0 - k * q);
  let rules = "", lines = "", pegs = "";
  for (let k = -5; k <= 12; k++) rules += `M${x(k)} -20 V220 `;
  for (let k = -2; k <= 9; k++) rules += `M-20 ${y(k)} H220 `;
  for (let k = from; k <= count; k++) {
    lines += `M-20 ${y(k)} H${x(k)} V220 `;
    if (dots && k < 7) pegs += k === 1 ? `<circle cx="${x(k)}" cy="${y(k)}" r="6.2" fill="#fff" stroke="${colors.blue}" stroke-width="2.4"/>`
      : `<circle cx="${x(k)}" cy="${y(k)}" r="6.2" fill="${c2}" stroke="#fff" stroke-width="2.4"/>`;
  }
  return `<radialGradient id="cal-gnomon-grad" cx="${x(0)}" cy="${y0}" r="190" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${colors.blue}" stop-opacity="0.95"/><stop offset="0.55" stop-color="${c2}" stop-opacity="0.75"/><stop offset="1" stop-color="${c2}" stop-opacity="0.45"/></radialGradient>
    <g transform="rotate(${lean} 100 100)"><path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>
    <path d="${lines.trim()}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${lines.trim()}" fill="none" stroke="url(#cal-gnomon-grad)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>${pegs}</g>`;
}
/* "Just draw a regular gnomon, no need for the tilt" (user, 2026-12-27): the same lines standing straight, no dots. Without the lean the
   seventh L fits exactly: its outer edge touches the frame's top and right sides. */
export const regularGnomon = (look) => numberGnomon(look, { lean: 0, count: 7 });
/* "It looks too rectangular" (user, 2026-12-27): now every L grows from the frame's bottom left corner, so its two arms are exactly as
   long (true squares). It starts at 2 by 2, as they asked before. The tile is wider than tall, so the last ones run past the top. */
const fromCorner = (rows, count) => (look) => numberGnomon(look, { lean: 0, rows, count, from: 2, left: 0 });
export const squareBig = fromCorner(4, 5);   /* 4 steps up, 6 across: the frame's right side lands right where the sixth L would be */
export const squareMore = fromCorner(5, 7);  /* 5 steps up, 7 across, with a thin gap at the right side */
export const squareOnly = fromCorner(5, 5);  /* only the squares that fit whole; the grid fills the rest */

/* "Notice how it all looks uneven, can you make a gnomon that fits the tile frame even if it's odd" (user, 2026-12-27): every L has the
   tile's own shape (wider than tall) and the frame is the last L. n = how many spaces there are across and up; all the white spaces
   across are equal and so are all the ones going up, first and last included. One line thickness, and one shade for each whole L. */
export function evenGnomon({ colors, c2 }, n = 6, w = 5.4) {
  const across = (RIGHT - (n - 1) * w) / n, up = (BOTTOM_EDGE - TOP - (n - 1) * w) / n;
  const x = (k) => f2(k * across + (k - 0.5) * w), y = (k) => f2(BOTTOM_EDGE - k * up - (k - 0.5) * w);
  /* the shade between the tilted squares' deep amber and the frame's amber, t of the way along */
  const mix = (t) => "#" + [1, 3, 5].map((i) => { const [a, b] = [colors.blue, c2].map((h) => parseInt(h.slice(i, i + 2), 16)); return Math.round(a + (b - a) * t).toString(16).padStart(2, "0"); }).join("");
  let rules = "", lines = "";
  for (let k = 1; k < n; k++) {
    rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `;
    const d = `M-12 ${y(k)} H${x(k)} V212`, fade = n > 2 ? (k - 1) / (n - 2) : 0; /* 0 = the first L (darkest), 1 = the last (lightest) */
    lines += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mix(fade)}" stroke-opacity="${f2(0.95 - 0.4 * fade)}" stroke-width="${w}" stroke-linejoin="round"/>`;
  }
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${lines}`;
}

/* "Now can you add the red here" (user, 2026-12-27, with the 5 by 5 board picture again): the picture's three red tilted shapes (THREE) on top
   of evenGnomon. Their corners sit on the same grid points as in the picture; the grid has the tile's shape, so they stretch with it.
   n = 6: the picture's blue square is the fifth L. n = 5: the blue square is the tile's frame, with four L shapes inside, as in the picture. */
export const RED = "#e07800"; /* a deep, bright amber; the darker #c96a00 looked brown */
export function evenRed(look, n = 6, { color = RED, width = 3.4, edge = 1.3, w = 5.4 } = {}) {
  const across = (RIGHT - (n - 1) * w) / n, up = (BOTTOM_EDGE - TOP - (n - 1) * w) / n, half = width / 2;
  /* a corner on the outside of the board touches the frame's inside edge instead of going behind it */
  const x = (k) => f2(Math.min(RIGHT - half, Math.max(half, k * across + (k - 0.5) * w)));
  const y = (k) => f2(BOTTOM_EDGE - Math.min(BOTTOM_EDGE - TOP - half, Math.max(half, k * up + (k - 0.5) * w)));
  /* a thin white edge, like the one around Number Theory's dots, keeps the lines apart where they cross */
  return evenGnomon(look, n, w) + THREE.map(([m, a]) => {
    const d = `M${square(m, a).map(([i, j]) => `${x(i)} ${y(j)}`).join(" L")} Z`;
    return `<path d="${d}" fill="none" stroke="#fff" stroke-width="${f2(width + 2 * edge)}" stroke-linejoin="round"/><path data-red d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"/>`;
  }).join("");
}

/* "Can we make our own gnomon from this" (user, 2026-12-27, about the growing pattern on calculus-grid.html): keep only the two outside sides of
   each tilted square. L number n runs from (1, n) to its corner (n, n - 1) and down to (n - 1, 0), so it drops 1 for every n - 1 across: each new
   L leans less than the one before. They start one step apart on the left, end one step apart at the bottom, and never cross.
   In the tile the left side is x = 1 and the bottom is y = 0. sx, sy = one step across and up; first to last = which L's. */
export function leaningGnomon({ colors, c2 }, { sx, sy, first = 2, last: end = 6, w = 5.4 }) {
  const px = (i) => f2((i - 1) * sx), py = (j) => f2(BOTTOM_EDGE - j * sy), more = 0.7; /* more = how far the ends run on past the frame */
  const mix = (t) => "#" + [1, 3, 5].map((i) => { const [a, b] = [colors.blue, c2].map((h) => parseInt(h.slice(i, i + 2), 16)); return Math.round(a + (b - a) * t).toString(16).padStart(2, "0"); }).join("");
  let rules = "", lines = "";
  for (let k = 1; k * sx < 206; k++) rules += `M${f2(k * sx)} -6 V206 `;
  for (let k = 1; k * sy < 150; k++) rules += `M-6 ${py(k)} H206 `;
  for (let n = first; n <= end; n++) {
    const s = 1 / (n - 1), t = (n - first) / Math.max(1, end - first);
    const d = `M${px(1 - more)} ${py(n + more * s)} L${px(n)} ${py(n - 1)} L${px(n - 1 - more * s)} ${py(-more)}`;
    lines += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mix(t)}" stroke-opacity="${f2(0.95 - 0.4 * t)}" stroke-width="${w}" stroke-linejoin="round"/>`;
  }
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${lines}`;
}
const HIGH = BOTTOM_EDGE - TOP;
/* square steps, so every corner is a true right angle; the ninth reaches the tile's top right corner. (Steps in the tile's own shape were
   tried: the L's turned into arrows.) */
export const ownGnomon = (look) => leaningGnomon(look, { sx: HIGH / 5.4, sy: HIGH / 5.4, last: 9 });

/* "You know how trig angles are just percentage of growth, I kinda want a similar idea here" (user, 2026-12-27): the straight, even gnomon
   (evenGnomon's spacing, the frame is the last L) with lines fanning out of its corner. Each line is a percent: how far up for how far across.
   n = 4 gives 25, 50, 75 and 100 percent. A line meets every L at the same percent of its height, big or small, which is what an angle is.
   from = where the lines start (0 = the corner itself), counted in L's. */
export function percentGnomon({ colors, c2 }, n = 4, { from = 0, w = 5.4, ray = 4.4, edge = 1.4 } = {}) {
  const sx = (RIGHT + w) / n, sy = (BOTTOM_EDGE - TOP + w) / n; /* one step, line thickness included, so all the white gaps are equal */
  const x = (k) => f2(k * sx - w / 2), y = (k) => f2(BOTTOM_EDGE + w / 2 - k * sy);
  let rules = "", ells = "", rays = "";
  for (let k = 1; k < n; k++) {
    rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `;
    ells += `<path d="M-12 ${y(k)} H${x(k)} V212" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/><path d="M-12 ${y(k)} H${x(k)} V212" fill="none" stroke="${c2}" stroke-opacity="0.5" stroke-width="${w}" stroke-linejoin="round"/>`;
  }
  const mix = (t) => "#" + [1, 3, 5].map((i) => { const [a, b] = [c2, colors.blue].map((h) => parseInt(h.slice(i, i + 2), 16)); return Math.round(a + (b - a) * t).toString(16).padStart(2, "0"); }).join("");
  for (let k = 1; k <= n; k++) {
    const d = `M${x(from)} ${y(from * k / n)} L${x(n)} ${y(k)}`;
    rays += `<path d="${d}" stroke="#fff" stroke-width="${f2(ray + 2 * edge)}" fill="none"/><path data-percent="${100 * k / n}" d="${d}" stroke="${mix(k / n)}" stroke-width="${ray}" stroke-linecap="round" fill="none"/>`;
  }
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${ells}${rays}`;
}

/* "Geometric interpretation of the derivative using the gnomon" (user, 2026-12-27): a square of side x grows by a small step dx. What it gains
   is one L (a gnomon) of three pieces: a strip on top (x times dx), a strip on the side (x times dx) and a small corner (dx times dx).
   So x squared grows by 2x for each step, plus a corner that fades away as the step shrinks: the derivative is 2x.
   In the tile: evenGnomon's even spacing, the frame is the edge of the grown square, the last L is filled in, the earlier ones stay pale. */
export function derivativeGnomon({ colors, c1, c2 }, n = 5, w = 5.4) {
  const sx = (RIGHT + w) / n, sy = (BOTTOM_EDGE - TOP + w) / n;
  const x = (k) => f2(k * sx - w / 2), y = (k) => f2(BOTTOM_EDGE + w / 2 - k * sy), a = x(n - 1), b = y(n - 1);
  let rules = "", ells = "";
  for (let k = 1; k < n - 1; k++) {
    rules += `M${x(k)} ${b} V206 M-6 ${y(k)} H${a} `;
    ells += `<path d="M-12 ${y(k)} H${x(k)} V212" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/><path d="M-12 ${y(k)} H${x(k)} V212" fill="none" stroke="${c2}" stroke-opacity="0.45" stroke-width="${w}" stroke-linejoin="round"/>`;
  }
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${ells}
    <path data-strip d="M-6 24 H${a} V${b} H-6 Z M${a} ${b} H206 V206 H${a} Z" fill="${c1}" fill-opacity="0.5"/><path data-corner d="M${a} 24 H206 V${b} H${a} Z" fill="${colors.blue}"/>
    <path d="M-12 ${b} H212 M${a} -12 V212" fill="none" stroke="#fff" stroke-width="${w}"/><path d="M-12 ${b} H212 M${a} -12 V212" fill="none" stroke="${c2}" stroke-width="${w}"/>`;
}

/* "Read this article, try again" (user, 2026-12-27; betterexplained.com, calculus lesson 8): a square is a stack of slices, and every slice is two
   strips and a corner (x + x + 1), so the slices grow 1, 3, 5, 7, 9. In the tile: n slices of even thickness fill the whole frame from its bottom
   left corner, light to rich amber, with every corner piece in deep amber. gap = the white line between slices, thin = around the corners. */
export const slice = (t, from = "#feefcf", to = "#f7b53a") => "#" + [1, 3, 5].map((i) => { const [a, b] = [from, to].map((h) => parseInt(h.slice(i, i + 2), 16)); return Math.round(a + (b - a) * t).toString(16).padStart(2, "0"); }).join("");
export function xrayGnomon({ colors }, n = 5, { gap = 3 } = {}) {
  /* the pieces are separate boxes with one white gap everywhere: between slices, around the corner pieces and along the frame */
  const w = (RIGHT - (n + 1) * gap) / n, h = (HIGH - (n + 1) * gap) / n;
  const box = (name, k, x, y, wide, high, fill) => `<rect data-piece="${name}" data-slice="${k}" x="${f2(x)}" y="${f2(y)}" width="${f2(wide)}" height="${f2(high)}" rx="1.6" fill="${fill}"/>`;
  let art = "";
  for (let k = 1; k <= n; k++) {
    const t = (k - 1) / (n - 1), x = gap + (k - 1) * (w + gap), y = BOTTOM_EDGE - k * (h + gap); /* where this slice's corner piece sits */
    if (k > 1) art += box("strip", k, gap, y, x - 2 * gap, h, slice(t, "#fff3d9", "#f9bf4f")) + box("strip", k, x, y + h + gap, w, BOTTOM_EDGE - gap - (y + h + gap), slice(t, "#fff3d9", "#f9bf4f"));
    art += box("corner", k, x, y, w, h, slice(t, "#fde0a3", colors.blue));
  }
  /* the frame's inside corners are round, so the pieces in the tile's corners follow the same curve */
  return `<clipPath id="cal-xray-clip"><rect x="${gap}" y="${f2(TOP + gap)}" width="${RIGHT - 2 * gap}" height="${f2(HIGH - 2 * gap)}" rx="7.5"/></clipPath><g clip-path="url(#cal-xray-clip)">${art}</g>`;
}

/* "I wanted two forms of growth, linear and exponential, add the second in somehow" (user, 2026-12-27). Linear adds the same amount at every step
   (4, 8, 12, 16); exponential doubles at every step (1, 2, 4, 8, 16). Both end in the tile's top right corner. */
/* the slices of xrayGnomon with any column widths and row heights (each list is shares of the whole); one white gap everywhere */
function sliceBoxes({ colors }, wide, high, gap = 3) {
  const n = wide.length, W = RIGHT - (n + 1) * gap, H = HIGH - (n + 1) * gap, total = (list) => list.reduce((a, b) => a + b, 0);
  const box = (name, k, x, y, w, h, fill) => `<rect data-piece="${name}" data-slice="${k}" x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="1.6" fill="${fill}"/>`;
  let art = "", x = gap, y = BOTTOM_EDGE;
  for (let k = 1; k <= n; k++) {
    const w = W * wide[k - 1] / total(wide), h = H * high[k - 1] / total(high), t = (k - 1) / (n - 1), tint = slice(t, "#fff3d9", "#f9bf4f");
    y -= gap + h;
    if (k > 1) art += box("strip", k, gap, y, x - 2 * gap, h, tint) + box("strip", k, x, y + h + gap, w, BOTTOM_EDGE - gap - (y + h + gap), tint);
    art += box("corner", k, x, y, w, h, slice(t, "#fde0a3", colors.blue));
    x += w + gap;
  }
  return `<clipPath id="cal-slices-clip"><rect x="${gap}" y="${f2(TOP + gap)}" width="${RIGHT - 2 * gap}" height="${f2(HIGH - 2 * gap)}" rx="7.5"/></clipPath><g clip-path="url(#cal-slices-clip)">${art}</g>`;
}
/* A: the even slices are the linear growth (their corner pieces climb in a straight line), and a curve that doubles at every slice is the exponential */
export function growthCurve(look, { line = 5.4, edge = 2.2 } = {}) {
  let d = "";
  for (let x = -0.4; x <= 4.21; x += 0.1) d += `${d ? "L" : "M"}${f2(x * RIGHT / 4)} ${f2(BOTTOM_EDGE - HIGH * 2 ** x / 16)} `;
  return sliceBoxes(look, [1, 1, 1, 1], [1, 1, 1, 1]) + `<path d="${d.trim()}" fill="none" stroke="#fff" stroke-width="${f2(line + 2 * edge)}"/><path data-curve d="${d.trim()}" fill="none" stroke="#ea7d00" stroke-width="${line}"/>`;
}
/* B: one gnomon with both: the steps across are even (linear) and the steps up double (exponential), so the corner pieces climb in a curve */
export const growthBoth = (look) => sliceBoxes(look, [1, 1, 1, 1], [2, 2, 4, 8]);

/* "I like the second one but I need it to look more like my other tiles" (user, 2026-12-27): growthBoth drawn with the other tiles' recipe: bold lines
   in one color, a faint 1 thick grid, white paper, a light tint in a few shapes only (the corner pieces). Steps across are all the same (linear);
   every step up is `times` as high as the one before (exponential); the frame is the last step. Doubling (times 2) squashed the lines down behind
   the words, so it grows by half each time. dots = solid dots with a white edge where the corners climb, as in Number Theory. */
export function growthLines({ colors, c2 }, { n = 6, times = 1.5, w = 4, dots = false } = {}) {
  const x = (k) => (k >= n ? 212 : f2(RIGHT * k / n)), y = (k) => (k >= n ? 18 : k ? f2(BOTTOM_EDGE - HIGH * times ** (k - n)) : 212);
  let rules = "", tints = "", ells = "", cuts = "", pegs = "";
  for (let k = 1; k < n; k++) rules += `M${x(k)} -6 V206 `;
  const rows = Math.round(HIGH / (RIGHT / n)); /* as near to square boxes as fits the frame */
  for (let k = 1; k < rows; k++) rules += `M-6 ${f2(BOTTOM_EDGE - HIGH * k / rows)} H206 `;
  for (let k = 1; k <= n; k++) {
    const left = k > 1 ? x(k - 1) : -12;
    if (k > 1) tints += `<path data-corner="${k}" d="M${left} ${y(k)} H${x(k)} V${y(k - 1)} H${left} Z" fill="${c2}" fill-opacity="0.3"/>`;
    if (k < n) ells += `M-12 ${y(k)} H${x(k)} V212 `;
    if (dots && k < n) pegs += `<circle cx="${x(k)}" cy="${y(k)}" r="6" fill="${colors.blue}" stroke="#fff" stroke-width="2.4"/>`;
  }
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${tints}<path d="${ells.trim()}" fill="none" stroke="${colors.blue}" stroke-width="${w}" stroke-linejoin="round"/>${pegs}`;
}

/* "Maybe use our original reference pic to illustrate it" (user, 2026-12-27): the peg board photo already has both growths in it.
   Linear: the flat squares, one step wider each time (1, 2, 3, 4, 5). Exponential: count the boxes inside the flat 1, the light green tilted one,
   the flat 2 by 2, the dark green tilted one and the flat 4 by 4: 1, 2, 4, 8, 16. A square tilted inside another is always half of it.
   Drawn with the other tiles' recipe (bold lines, faint grid, light tints), on evenGnomon's even steps. n = 4: the frame is the 4 by 4 square;
   n = 5: the frame is the photo's blue 5 by 5 square. */
export const DOUBLING = [[1, 0], [2, 1], [2, 0], [4, 2], [4, 0]]; /* [flat size, steps along the side], smallest first */
export function doublingBoard({ colors, c2 }, { n = 4, w = 4, tint = 0.2 } = {}) {
  const sx = (RIGHT + w) / n, sy = (HIGH + w) / n, half = w / 2;
  const x = (k) => f2(Math.min(RIGHT - half, Math.max(half, k * sx - half))), y = (k) => f2(BOTTOM_EDGE - Math.min(HIGH - half, Math.max(half, k * sy - half)));
  let rules = "", ells = "", tilts = "";
  for (let k = 0.5; k < n; k += 0.5) rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `;
  for (let k = 1; k < n; k++) ells += `M-12 ${y(k)} H${x(k)} V212 `;
  for (const [m, a] of DOUBLING) if (a) tilts += `<path data-tilt="${m}" d="M${square(m, a).map(([i, j]) => `${x(i)} ${y(j)}`).join(" L")} Z" fill="${c2}" fill-opacity="${tint}" stroke="${colors.blue}" stroke-width="${w}" stroke-linejoin="round"/>`;
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/><path d="${ells.trim()}" fill="none" stroke="#f6b437" stroke-width="${w}" stroke-linejoin="round"/>${tilts}`;
}

/* "Use this image but compress it to fit our tile frame" (user, 2026-12-27, about the math grid on calculus-doubling.html): the whole 5 by 5 picture,
   squeezed evenly so its outer square is the tile frame: flat squares, the two doubling squares with their tint, and the other tilted squares dotted.
   numbers = the picture's box counts (1, 2, 4, 8, 16); off, because the tile's words cover the 1 and the 2.
   "16 should be near the very top right edge, not that small" (user, 2026-12-27): gap = 8 ends the 4 by 4 square that far from the frame's top and
   right, and the 5 by 5 one runs past the frame. Then "go back": gap = null, the 5 by 5 square is the frame again. */
export function wholeBoard({ c2 }, { flat = "#f6b437", tilt = "#de8300", dots = "#f3c566", w = 3.4, tint = 0.13, numbers = false, gap = null } = {}) {
  const n = 5, half = w / 2, across = gap === null ? (RIGHT - w) / n : (RIGHT - gap - half) / 4, up = gap === null ? (HIGH - w) / n : (HIGH - gap - half) / 4;
  const x = (k) => f2(half + k * across), y = (k) => f2(BOTTOM_EDGE - half - k * up);
  const path = ([m, a]) => `M${square(m, a).map(([i, j]) => `${x(i)} ${y(j)}`).join(" L")} Z`;
  const doubles = DOUBLING.filter(([, a]) => a), isDouble = ([m, a]) => doubles.some(([p, q]) => p === m && q === a);
  let rules = "", ells = "", art = "";
  for (let k = 1; k < n; k++) { rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `; ells += `M-12 ${y(k)} H${x(k)} V212 `; }
  art += `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>`;
  for (const sq of SQUARES) if (sq[1] && !isDouble(sq)) art += `<path data-dotted d="${path(sq)}" fill="none" stroke="${dots}" stroke-width="1.3" stroke-dasharray="3 3.4"/>`;
  for (const sq of doubles) art += `<path d="${path(sq)}" fill="${tilt}" fill-opacity="${tint}"/>`;
  art += `<path d="${ells.trim()}" fill="none" stroke="${flat}" stroke-width="${w}" stroke-linejoin="round"/>`;
  for (const sq of doubles) art += `<path data-tilt="${sq[0]}" d="${path(sq)}" fill="none" stroke="${tilt}" stroke-width="${w}" stroke-linejoin="round"/>`;
  if (numbers) for (const [i, j, boxes] of [[0.72, 0.7, 1], [1.42, 1, 2], [1.74, 1.72, 4], [2.5, 2.9, 8], [3.7, 3.66, 16]]) art += `<text x="${x(i)}" y="${f2(+y(j) + 4)}" text-anchor="middle" style="font:700 11.5px var(--font-ui)" fill="${tilt}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${boxes}</text>`;
  return art;
}

/* "Can we take all three and create a growth pattern from it: dashed, linear and exponential" (user, 2026-12-27). Every step adds one square of each kind:
   linear: a flat square, 1 step wider (1, 2, 3, 4 wide); dashed: a tilted square of k x k + 1 boxes (2, 5, 10, 17); exponential: 2, 4, 8, 16 boxes.
   Some are the same square: at step 1 the dashed and the exponential, at steps 2 and 4 the linear and the exponential. The photo's other red square
   (13 boxes) belongs to none of the three, so it is left out. Each entry is [flat size, steps along the side], as in SQUARES. */
export const PATTERN = [
  { linear: [1, 0], dashed: [2, 1], double: [2, 1] }, { linear: [2, 0], dashed: [3, 1], double: [2, 0] },
  { linear: [3, 0], dashed: [4, 1], double: [4, 2] }, { linear: [4, 0], dashed: [5, 1], double: [4, 0] },
];
/* the finished pattern in the tile, the 5 by 5 square as the frame (as wholeBoard); dash = "" draws the dashed family as whole lines */
export function growthPattern({ c2 }, { flat = "#f6b437", tilt = "#de8300", third = "#efa325", dash = "5 4", w = 3.4, thin = 2, tint = 0.13 } = {}) {
  const n = 5, half = w / 2, x = (k) => f2(half + k * (RIGHT - w) / n), y = (k) => f2(BOTTOM_EDGE - half - k * (HIGH - w) / n);
  const path = ([m, a]) => `M${square(m, a).map(([i, j]) => `${x(i)} ${y(j)}`).join(" L")} Z`;
  const doubles = PATTERN.map((s) => s.double).filter(([, a]) => a);
  let rules = "", art = "";
  for (let k = 1; k < n; k++) rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `;
  art += `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>`;
  for (const sq of doubles) art += `<path d="${path(sq)}" fill="${tilt}" fill-opacity="${tint}"/>`;
  for (const { dashed: sq } of PATTERN.slice(1)) art += `<path data-third="${sq[0]}" d="${path(sq)}" fill="none" stroke="${third}" stroke-width="${thin}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  art += `<path d="${PATTERN.map(({ linear: [k] }) => `M-12 ${y(k)} H${x(k)} V212`).join(" ")}" fill="none" stroke="${flat}" stroke-width="${w}" stroke-linejoin="round"/>`;
  for (const sq of doubles) art += `<path data-tilt="${sq[0]}" d="${path(sq)}" fill="none" stroke="${tilt}" stroke-width="${w}" stroke-linejoin="round"/>`;
  return art;
}

/* "Can you make it more clean and understandable, let's just start with linear; its very last gnomon should cut halfway through the badge" (user,
   2026-12-27). Only the linear L's, all steps the same size. The middle of the "Ca" badge is at y 45.7 on the draft pages (46.9 in the demo's smaller
   tile); a last L half of an n = 4 step below the frame's top is at 45.93. n = 8 has a last gap, up to the frame, as big as all the others. */
export function linearGnomon({ colors, c2 }, { n = 4, w = 4.4 } = {}) {
  const parts = n === 8 ? 9 : n + 0.5, across = RIGHT / parts, up = HIGH / parts, fine = n === 8 ? 1 : 0.5;
  const x = (k) => f2(k * across), y = (k) => f2(BOTTOM_EDGE - k * up);
  let rules = "";
  for (let k = fine; k < parts; k += fine) rules += `M${x(k)} -6 V206 M-6 ${y(k)} H206 `;
  const ells = Array.from({ length: n }, (_, k) => `M-12 ${y(k + 1)} H${x(k + 1)} V212`).join(" ");
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/><path data-ells d="${ells}" fill="none" stroke="${colors.blue}" stroke-width="${w}" stroke-linejoin="round"/>`;
}

/* "What other design can we use for calculus" (user, 2026-12-27): six ideas, each one true calculus, in the other tiles' recipe (bold deep lines, golden
   second lines, faint grid, light tint; no dots, no tilted frame). Heights are measured up from the frame's bottom. */
export const IDEAS = (() => {
  const DEEP = "#de8300", GOLD = "#f6b437", W = 4, up = (h) => f2(BOTTOM_EDGE - h);
  const line = (d, color = DEEP, w = W, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
  const plot = (f, from = -4, to = 204) => { let d = ""; for (let x = from; x <= to; x += 2) d += `${d ? "L" : "M"}${f2(x)} ${up(f(x))} `; return d.trim(); };
  const grid = ({ c2 }, n = 8, m = 6) => { let d = ""; for (let k = 1; k < n; k++) d += `M${f2(RIGHT * k / n)} -6 V206 `; for (let k = 1; k < m; k++) d += `M-6 ${up(HIGH * k / m)} H206 `; return `<path d="${d.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>`; };
  const hill = (x) => 74 - 42 * Math.cos(2 * Math.PI * (x - 10) / 220), steep = (x) => 42 * 2 * Math.PI / 220 * Math.sin(2 * Math.PI * (x - 10) / 220);
  return {
    /* the space under a curve, filled with bars that touch it at their middles */
    bars(look) {
      const n = 8, w = RIGHT / n; let art = "";
      for (let k = 0; k < n; k++) art += `<rect x="${f2(k * w)}" y="${up(hill((k + 0.5) * w))}" width="${f2(w)}" height="${f2(hill((k + 0.5) * w) + 8)}" fill="${GOLD}" fill-opacity="0.24" stroke="${GOLD}" stroke-width="2.4"/>`;
      return grid(look) + art + line(plot(hill), DEEP, 4.6);
    },
    /* straight lines only: the curve they make touches every one of them (a parabola) */
    strings(look, n = 10) {
      let art = "";
      for (let k = 1; k < n; k++) art += line(`M${f2(RIGHT * k / n)} ${BOTTOM_EDGE} L${RIGHT} ${up(HIGH * k / n)}`, DEEP, 2.8) + line(`M0 ${up(HIGH * k / n)} L${f2(RIGHT * k / n)} ${TOP}`, DEEP, 2.8);
      return grid(look, 10, 10) + art;
    },
    /* half, then half of what is left, forever: 1/2 + 1/4 + 1/8 + ... = 1 */
    halves(look, n = 9) {
      let x = 0, y = TOP, w = RIGHT, h = HIGH, tints = "", cuts = "";
      for (let k = 1; k <= n; k++) {
        const side = (k - 1) % 4, wide = side % 2 === 0, pw = wide ? w / 2 : w, ph = wide ? h : h / 2, px = side === 2 ? x + w / 2 : x, py = side === 3 ? y + h / 2 : y;
        tints += `<rect data-part="${k}" x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="${GOLD}" fill-opacity="${f2(k === 1 ? 0 : 0.1 + 0.085 * k)}"/>`;
        const cut = side === 0 ? px + pw : side === 1 ? py + ph : side === 2 ? px : py;
        cuts += line(wide ? `M${f2(cut)} ${f2(y)} V${f2(y + h)}` : `M${f2(x)} ${f2(cut)} H${f2(x + w)}`, DEEP, f2(Math.max(1.6, 4.4 - 0.35 * k)));
        if (side === 0) x += pw; else if (side === 1) y += ph;
        if (wide) w /= 2; else h /= 2;
      }
      tints += `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="${GOLD}"/>`; /* what is still left */
      return grid(look) + tints + cuts;
    },
    /* one straight line touching the hill at each place: up, flat, down */
    slopes(look) {
      const touch = (at, half) => { const s = steep(at), dx = half / Math.hypot(1, s); return line(`M${f2(at - dx)} ${up(hill(at) - s * dx)} L${f2(at + dx)} ${up(hill(at) + s * dx)}`, GOLD, 4); };
      return grid(look) + `<path d="${plot(hill)} L204 ${up(-8)} L-4 ${up(-8)} Z" fill="${GOLD}" fill-opacity="0.2"/>` + line(plot(hill), DEEP, 4.6) + touch(86, 62) + touch(120, 44) + touch(154, 62);
    },
    /* a wave shut in between two curves that close to one line: it has to close too */
    squeeze(look) {
      const mid = HIGH / 2, open = (x) => 1.2 * 2 ** (x / 34), wave = (x) => mid + open(x) * Math.sin(2 * Math.PI * x / 33);
      let fill = plot((x) => mid + open(x)); for (let x = 204; x >= -4; x -= 2) fill += ` L${f2(x)} ${up(mid - open(x))}`;
      let d = ""; for (let x = -4; x <= 204; x += 0.5) d += `${d ? "L" : "M"}${f2(x)} ${up(wave(x))} `;
      return grid(look) + `<path d="${fill} Z" fill="${GOLD}" fill-opacity="0.2"/>` + line(plot((x) => mid + open(x)), GOLD, 3) + line(plot((x) => mid - open(x)), GOLD, 3) + line(d.trim(), DEEP, 3.8);
    },
    /* every small line shows which way to go from there; the bold curve just follows them (growth that slows down at a limit) */
    field(look) {
      const top = 112, rate = 17, slope = (h) => h * (1 - h / top) / rate, curve = (x) => top / (1 + Math.exp(-(x - 88) / rate));
      let art = "";
      for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) {
        const cx = RIGHT * (i + 0.5) / 10, h = HIGH * (j + 0.5) / 7, s = slope(h), dx = 6.2 / Math.hypot(1, s);
        art += line(`M${f2(cx - dx)} ${up(h - s * dx)} L${f2(cx + dx)} ${up(h + s * dx)}`, GOLD, 2.6);
      }
      return art + line(plot(curve), "#fff", 10) + line(plot(curve), DEEP, 4.8);
    },
  };
})();

/* "Can you just draw numerical approximation of an ODE please" (user, 2026-12-27): Euler's method. The rule (ODE) is y' = y, from y = 1, over x = 0 to 2.
   Each straight step goes the way the rule says at its start, then looks again. More steps come closer to the real curve, e to the x.
   In the tile y = 1 sits just above the words, all steps are the same width, and there are no dots. */
export const euler = (n, end = 2) => Array.from({ length: n + 1 }, (_, k) => [end * k / n, (1 + end / n) ** k]);
export function odeTile({ c2 }, { steps = [4], real = "#f6b437", step = "#de8300", realW = 3.6, stepW = 4.6, gap = 0.24 } = {}) {
  const x = (t) => f2(t / 2 * RIGHT), y = (v) => f2(BOTTOM_EDGE - 44 - (v - 1) * 21), n = Math.max(...steps);
  const path = (pts) => pts.map(([t, v]) => `${x(t)} ${y(v)}`).join(" L"), curve = Array.from({ length: 81 }, (_, k) => [k / 40, Math.exp(k / 40)]);
  /* the lines carry on a little past the frame, so no line end shows */
  const line = (pts, color, w, more = "") => { const [[t0, v0], [t1, v1]] = pts.slice(-2), s = (v1 - v0) / (t1 - t0);
    return `<path ${more} d="M-6 ${f2(y(1) + 0.8)} L${path(pts)} L${x(2.1)} ${y(v1 + 0.1 * s)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`; };
  let rules = "";
  for (let k = 1; k < 8; k++) rules += `M${RIGHT * k / 8} -6 V206 `;
  for (let k = 1; k < 6; k++) rules += `M-6 ${f2(BOTTOM_EDGE - HIGH * k / 6)} H206 `;
  const between = steps.length === 1 ? `<path d="M${path(curve)} L${path(euler(n).reverse())} Z" fill="${real}" fill-opacity="${gap}"/>` : "";
  return `<path d="${rules.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>${between}` +
    line(curve, real, realW, "data-real") + steps.map((m) => line(euler(m), step, stepW, `data-steps="${m}"`)).join("");
}

/* "Maybe we can build the sine cos with the gnomon for calc" (user, 2026-12-27). An L from the bottom left corner is cos across and sin up, so:
   sinCosCircle = L's at 30, 45 and 60 degrees; their corners sit on a circle (squeezed to the frame's shape);
   sinCosWaves = nested L's, even steps across, each as tall as sine there: their corners sit on the sine curve, and what each one adds shrinks like
   cosine (sine's derivative), drawn as the second curve. The top is the middle of the "Ca" badge, as the user asked for the last gnomon. No dots. */
const SIN_TOP = HIGH * 4 / 4.5, sinGrid = (c2, stepX, stepY) => { let d = ""; for (let x = stepX; x < RIGHT; x += stepX) d += `M${f2(x)} -6 V206 `; for (let h = stepY; h < HIGH; h += stepY) d += `M-6 ${f2(BOTTOM_EDGE - h)} H206 `; return `<path d="${d.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.2" stroke-width="1"/>`; };
const ellTo = (x, h) => `M-12 ${f2(BOTTOM_EDGE - h)} H${f2(x)} V212`;
export function sinCosCircle({ c2 }, { angles = [30, 45, 60], wide = 188, ell = "#f6b437", arc = "#de8300", w = 4 } = {}) {
  const at = (deg) => [wide * Math.cos(deg * Math.PI / 180), SIN_TOP * Math.sin(deg * Math.PI / 180)];
  const round = `M-6 ${f2(BOTTOM_EDGE - SIN_TOP)} H0 A${wide} ${f2(SIN_TOP)} 0 0 1 ${wide} ${BOTTOM_EDGE} V212`;
  return sinGrid(c2, wide / 4, SIN_TOP / 4) + `<path d="${round} H-6 Z" fill="${ell}" fill-opacity="0.18"/>` +
    `<path data-ells d="${angles.map((a) => ellTo(...at(a))).join(" ")}" fill="none" stroke="${ell}" stroke-width="${w}" stroke-linejoin="round"/>` +
    `<path d="${round}" fill="none" stroke="${arc}" stroke-width="${w + 0.8}"/>`;
}
export function sinCosWaves({ c2 }, { n = 4, ell = "#f6b437", sine = "#de8300", cosine = "#de8300", w = 3.6 } = {}) {
  const step = RIGHT / (n + 0.5), turn = Math.PI / 2 / n, ells = Array.from({ length: n }, (_, k) => ellTo((k + 1) * step, SIN_TOP * Math.sin((k + 1) * turn))).join(" ");
  const curve = (f) => { let d = ""; for (let k = -0.1; k <= n + 0.601; k += 0.1) d += `${d ? "L" : "M"}${f2(k * step)} ${f2(BOTTOM_EDGE - SIN_TOP * f(k * turn))} `; return d.trim(); };
  return sinGrid(c2, step, SIN_TOP / 4) + `<path data-ells d="${ells}" fill="none" stroke="${ell}" stroke-width="${w}" stroke-linejoin="round"/>` +
    `<path d="${curve(Math.cos)}" fill="none" stroke="${cosine}" stroke-width="2.8" stroke-dasharray="7 5"/><path d="${curve(Math.sin)}" fill="none" stroke="${sine}" stroke-width="4.8"/>`;
}

/* "I meant sine and cos wave, forget about gnomon" (user, 2026-12-27): only the two waves, one full turn across the frame, so the cosine dips to the
   right of the words. The tops are at the middle of the "Ca" badge. shade = a light tint between the waves. No L's, no dots. */
export function waves({ c2 }, { sine = "#de8300", cosine = "#f6b437", w = 5, shade = 0 } = {}) {
  const mid = HIGH / 2, tall = SIN_TOP - mid, turn = 2 * Math.PI / RIGHT;
  const plot = (f, from = -6, to = 206) => { const pts = []; for (let x = from; x <= to; x += 2) pts.push(`${x} ${f2(BOTTOM_EDGE - mid - tall * f(x * turn))}`); return pts; };
  return sinGrid(c2, RIGHT / 8, HIGH / 6) + (shade ? `<path d="M${[...plot(Math.sin), ...plot(Math.cos).reverse()].join(" L")} Z" fill="${cosine}" fill-opacity="${shade}"/>` : "") +
    `<path data-wave="cos" d="M${plot(Math.cos).join(" L")}" fill="none" stroke="${cosine}" stroke-width="${w}" stroke-linejoin="round"/>` +
    `<path data-wave="sin" d="M${plot(Math.sin).join(" L")}" fill="none" stroke="${sine}" stroke-width="${w}" stroke-linejoin="round"/>`;
}

/* "How about concavity instead" (user, 2026-12-27): one curve that bends down like a hill, then up like a cup, by the same amount everywhere (two
   parabolas that meet at the same height and slope, at x = 111, where the bending switches). It passes above the words. No dots, no L's.
   concaveFill = hill and cup in two ambers, each with its inside lightly tinted; concaveLines = two straight lines touching the curve: one lies on top
   of the hill, one underneath the cup (six lines looked messy). */
export const BEND = { hill: 62, turn: 111, cup: 160, top: 121, c: 0.01977 };
export const bendAt = (x) => { const { hill, turn, cup, top, c } = BEND, low = top - 2 * c * (turn - hill) ** 2; return x <= turn ? top - c * (x - hill) ** 2 : low + c * (x - cup) ** 2; };
export const bendSlope = (x) => 2 * BEND.c * (x <= BEND.turn ? BEND.hill - x : x - BEND.cup);
const bendPath = (from, to) => { const pts = []; for (let x = from; x < to; x += 1) pts.push(`${f2(x)} ${f2(BOTTOM_EDGE - bendAt(x))}`); return [...pts, `${to} ${f2(BOTTOM_EDGE - bendAt(to))}`].join(" L"); };
export function concaveFill({ c2 }, { down = "#de8300", up = "#f6b437", w = 5, tint = 0.24 } = {}) {
  const { hill, turn } = BEND, level = f2(BOTTOM_EDGE - bendAt(turn)), stroke = (d, color) => `<path d="M${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`;
  return sinGrid(c2, RIGHT / 8, HIGH / 6) + `<path d="M${bendPath(2 * hill - turn, turn)} Z" fill="#ffa61a" fill-opacity="${tint}"/><path d="M${bendPath(turn, 206)} V${level} Z" fill="${up}" fill-opacity="${tint}"/>` +
    stroke(bendPath(turn, 206), up) + stroke(bendPath(-6, turn), down);
}
export function concaveLines({ c2 }, { curve = "#de8300", touch = "#f6b437", w = 5, thin = 4.2, at = [BEND.hill, BEND.cup], half = 25 } = {}) {
  const lines = at.map((x) => { const s = bendSlope(x), dx = half / Math.hypot(1, s), y = BOTTOM_EDGE - bendAt(x); return `<path data-touch="${x}" d="M${f2(x - dx)} ${f2(y + s * dx)} L${f2(x + dx)} ${f2(y - s * dx)}" stroke="${touch}" stroke-width="${thin}" stroke-linecap="round"/>`; }).join("");
  return sinGrid(c2, RIGHT / 8, HIGH / 6) + lines + `<path d="M${bendPath(-6, 206)}" fill="none" stroke="${curve}" stroke-width="${w}" stroke-linejoin="round"/>`;
}

/* "Try your best to make this image a calc tile design" (user, 2026-12-27): the peg board photo once more. Same pegs as in the photo, squeezed to fill the
   frame, golden amber, no dots; the last L goes through the middle of the "Ca" badge. The calculus in it: a flat square is (x + 1) wide, the tilted square
   inside it that starts one peg along covers x squared + 1 boxes, so its four corners are exactly 2x (2, 4, 6, 8): how fast x squared grows.
   photoClean = the L's 2 to 4 and one tilted square in the last one, its four corners tinted (a second tilted square crowded the words); photoEvery = every square of the photo, the red ones on top. */
export const tiltedSquare = square;
const pegBoard = (c2, steps) => {
  const across = RIGHT / steps, up = HIGH / steps, at = ([i, j]) => `${f2(i * across)} ${f2(BOTTOM_EDGE - j * up)}`, shape = (pts) => `M${pts.map(at).join(" L")} Z`;
  const line = (d, color, w, name) => `<path data-${name} d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`;
  return { grid: sinGrid(c2, across, up), shape, line, ells: (list, color, w) => line(list.map((k) => `M-12 ${f2(BOTTOM_EDGE - k * up)} H${f2(k * across)} V212`).join(" "), color, w, "ells"),
    tilted: (n, a, color, w, edge = 0) => (edge ? line(shape(square(n, a)), "#fff", w + 2 * edge, "edge") : "") + line(shape(square(n, a)), color, w, `tilt="${n},${a}"`) };
};
export function photoClean({ c2 }, { flat = "#f6b437", tilt = "#de8300", tint = 0.34, w = 4 } = {}) {
  const b = pegBoard(c2, 4.5), corners = [[[0, 1], [0, 4], [1, 4]], [[1, 4], [4, 4], [4, 3]], [[4, 3], [4, 0], [3, 0]], [[3, 0], [0, 0], [0, 1]]];
  return b.grid + `<path data-corners d="${corners.map(b.shape).join(" ")}" fill="#ffb52e" fill-opacity="${tint}"/>` + b.ells([2, 3, 4], flat, w) + b.tilted(4, 1, tilt, w + 0.6);
}
export function photoEvery({ c2 }, { flat = "#f6b437", tilt = "#de8300", pale = "#fbd27a", tint = 0.22, w = 3 } = {}) {
  const b = pegBoard(c2, 5.625);
  return b.grid + `<path d="${b.shape(square(4, 2))}" fill="#ffb52e" fill-opacity="${tint}"/>` + b.tilted(3, 1, pale, w - 0.6) + b.tilted(2, 1, pale, w - 0.6) + b.ells([1, 2, 3, 4, 5], flat, w) +
    b.tilted(4, 2, flat, w) + [[4, 1], [5, 1], [5, 2]].map(([n, a]) => b.tilted(n, a, tilt, w + 0.4, 1.3)).join("");
}

/* "I think this suits our idea more" (user, 2026-12-27), sent with a screenshot of my scratch page: four versions of the photo next to the other tiles.
   The same four, with the same letters. A, B and D have see-through "paper" squares: one tilted square inside each L (2, 5 and 10 boxes inside 4, 9 and 16,
   so 2, 4 and 6 are left over: 2x again). C is photoClean, a touch lighter. */
const papers = (b, tint) => [4, 3, 2].map((n) => `<path data-paper="${n}" d="${b.shape(square(n, 1))}" fill="#ffb52e" fill-opacity="${tint}"/>`).join("");
const boldSquares = ({ c2 }, ell, inner) => { const b = pegBoard(c2, 4.5); return b.grid + papers(b, 0.17) + b.ells([2, 3, 4], "#f6b437", ell) + b.tilted(3, 1, "#de8300", inner) + b.tilted(4, 1, "#de8300", 4.4); };
const boldElls = ({ c2 }, ell, wide, tint) => { const b = pegBoard(c2, 4.5); return b.grid + papers(b, tint) + b.tilted(3, 1, "#f6b437", wide) + b.tilted(4, 1, "#f6b437", wide) + b.ells([2, 3, 4], "#de8300", ell); };
export const FOUR = {
  A: ({ c2 }) => { const b = pegBoard(c2, 4.5); return b.grid + papers(b, 0.24) + b.ells([2, 3, 4], "#de8300", 4.4); },
  B: (look) => boldSquares(look, 3.6, 3.2),
  C: (look) => photoClean(look, { tint: 0.3 }),
  D: (look) => boldElls(look, 4.4, 2.8, 0.17),
};
/* The user crossed out C, and on my next scratch page everything but B and D (2026-12-27): no extra diamond, no "every square", no tinted corners. What is
   left has the see-through squares. B and D were on both pages, a little bolder on the second one; those are the ones used here. */
export const FINALISTS = { A: FOUR.A, B: (look) => boldSquares(look, 3.8, 3.6), D: (look) => boldElls(look, 4.6, 3.2, 0.18) };

/* "Can you do the golden L of B with the square of A", then "also give me B golden L with D square" (user, 2026-12-27): B's golden L's over A's see-through
   squares, or over D's squares, which also have a gold line around them. Each one comes twice: with the L's as in B, then with the same L's drawn thicker,
   because gold is a light color and looks thin next to the other tiles. */
const goldMix = ({ c2 }, ell, lines) => { const b = pegBoard(c2, 4.5);
  return b.grid + (lines ? papers(b, 0.18) + b.tilted(3, 1, "#f6b437", 3.2) + b.tilted(4, 1, "#f6b437", 3.2) : papers(b, 0.24)) + b.ells([2, 3, 4], "#f6b437", ell); };
export const MIX = [[3.8, false], [5.4, false], [3.8, true], [5.4, true]].map(([ell, lines]) => (look) => goldMix(look, ell, lines));

/* "B is the best one, we need to fix the tilted square though", "isolate the tilted square on a different calc frame, then fix it and put it back", then "I
   liked 2 too" and "go read my square root article" (user, 2026-12-27). The article (note n6): every square is one step, p across and q up, with area
   p squared + q squared. Before, the steps were (1,1), (2,1), (3,1): a new tilt each time, all fanning out from one peg. Fixed: one step taken 1, 2 and 3 times
   from the same corner, so the sides are parallel, the gaps are even and the tops touch the tops of the L's. In thirds of a peg the step is (3,1), so every
   corner is on a grid point, the sides are 1, 2 and 3 times root 10 and the areas 10, 40 and 90: 1, 4, 9. The big square is the same one as before.
   (Giving each square the same tilt inside its own L piled the lines up on the left.) Used by calculus-fix.html. */
export const stepSquare = (times) => square(4, 1).map(([x, y]) => [x * times / 3, 1 + (y - 1) * times / 3]);
const tiltedSet = ({ c2 }, fixed, { tint = 0.17, ell = 0, lines = true } = {}) => {
  const b = pegBoard(c2, 4.5), [big, middle, small] = fixed ? [3, 2, 1].map(stepSquare) : [4, 3, 2].map((n) => square(n, 1));
  return b.grid + [big, middle, small].map((p) => `<path data-paper d="${b.shape(p)}" fill="#ffb52e" fill-opacity="${tint}"/>`).join("") + (ell ? b.ells([2, 3, 4], "#f6b437", ell) : "") +
    (lines ? b.line(b.shape(middle), "#de8300", 3.6, "tilt") + b.line(b.shape(big), "#de8300", 4.4, "tilt") : "");
};
export const FIX = [false, true].map((fixed) => ({
  alone: (look) => tiltedSet(look, fixed), B: (look) => tiltedSet(look, fixed, { ell: 3.8 }), two: (look) => tiltedSet(look, fixed, { ell: 5.4, tint: 0.24, lines: false }),
}));

/* "Remove the tilted square. If the gnomon is linear, how can we show another higher form of growth" (user, 2026-12-27): only the golden L's (linear, one
   step wider each time), then three ways to add a faster growth, without tilted squares. Curves start at the bottom left and end at the last L's corner.
   curve = the space inside the L's, 1, 4, 9, 16 boxes, as a curve (x squared, drawn at a quarter of its height); curves = x squared and, below it, x cubed
   (a sixteenth); thick = the same even L's, each twice as thick (doubling). Dropped: bold L's number 2, 4 and 8, the small one was cut up by the words. */
export const power = (n) => (x) => x ** n / 4 ** (n - 1);
export const HIGHER = (() => {
  const points = (n) => Array.from({ length: 81 }, (_, k) => k / 20).map((x) => `${f2(x * RIGHT / 4.5)} ${f2(BOTTOM_EDGE - power(n)(x) * HIGH / 4.5)}`), round = 'curve stroke-linecap="round"';
  const fill = (d) => `<path data-under d="${d}" fill="#ffb52e" fill-opacity="0.24"/>`, start = (c2) => pegBoard(c2, 4.5), M = (n) => `M${points(n).join(" L")}`;
  return {
    alone: ({ c2 }) => { const b = start(c2); return b.grid + b.ells([2, 3, 4], "#f6b437", 5.4); },
    curve: ({ c2 }) => { const b = start(c2); return b.grid + fill(`${M(2)} V${BOTTOM_EDGE} Z`) + b.ells([2, 3, 4], "#f6b437", 3.8) + b.line(M(2), "#de8300", 5, round); },
    curves: ({ c2 }) => { const b = start(c2); return b.grid + fill(`${M(2)} L${points(3).reverse().join(" L")} Z`) + b.ells([2, 3, 4], "#f6b437", 3.8) + b.line(M(3), "#de8300", 3.4, round) + b.line(M(2), "#de8300", 5, round); },
    thick: ({ c2 }) => { const b = start(c2); return b.grid + [2, 3, 4].map((k, i) => b.ells([k], "#f6b437", 3 * 2 ** i)).join(""); },
  };
})();

/* "Forget that, just copy vector algebra for calc" (user, 2026-12-27): the Linear Algebra tile's own drawing, the spiral of arrows (la-spiral-cover, at the
   same 1.2 size as on that tile), with its three blues turned into three golden ambers. No line or arrow is moved. Used by calculus-vectors.html. */
const BLUE_TO_AMBER = [["49,71,188", "222,131,0"], ["63,110,199", "238,156,14"], ["75,144,208", "246,180,55"]];
export const vectorCopy = (spiral) => {
  for (const [blue] of BLUE_TO_AMBER) if (!spiral.includes(`rgba(${blue},`)) throw new Error(`the vector drawing has no rgb ${blue} any more`);
  return `<g transform="translate(100 100) scale(1.2) translate(-100 -100)">${BLUE_TO_AMBER.reduce((art, [blue, amber]) => art.replaceAll(`rgba(${blue},`, `rgba(${amber},`), spiral)}</g>`;
};

/* "No, just do the fundamental theorem of calculus" (user, 2026-12-27): a bold curve, the area filled in under it so far, and the next thin slice. A thin
   slice is as tall as the curve, so the curve is how fast the area grows: areaTo's rate of change is heightAt. The curve is a cubic, lowest at x 40 (above the
   words), highest at x 165; the grid is true squares and the slice is one grid step wide. Dropped: a flat top on the slice (it bumped into the curve), lines
   for every slice (they cut up the words) and the running total as a second curve (too busy). Used by calculus-theorem.html. */
const BENDY = 62 * 6 / 125 ** 3;
export const heightAt = (x) => 73.1 - BENDY * (x ** 3 / 3 - 205 * x * x / 2 + 6600 * x);
export const areaTo = (x) => 73.1 * x - BENDY * (x ** 4 / 12 - 205 * x ** 3 / 6 + 3300 * x * x);
export const SLICE = [6 * RIGHT / 9, 7 * RIGHT / 9];
export function theoremTile({ c2 }) {
  const step = RIGHT / 9, [x0, x1] = SLICE, y = (h) => f2(BOTTOM_EDGE - h), floor = BOTTOM_EDGE + 6;
  const along = (a, b) => Array.from({ length: 61 }, (_, k) => a + (b - a) * k / 60).map((x) => `${f2(x)} ${y(heightAt(x))}`).join(" L");
  const under = (a, b) => `M${f2(a)} ${floor} L${along(a, b)} V${floor} Z`;
  let grid = ""; for (let k = 1; k < 9; k++) grid += `M${f2(k * step)} ${TOP} V${BOTTOM_EDGE} `; for (let k = 1; k < 7; k++) grid += `M0 ${y(k * step)} H${RIGHT} `;
  const line = (d, width) => `<path d="${d}" fill="none" stroke="#de8300" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="${grid.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.22" stroke-width="1"/>` + `<path data-area d="${under(-6, x0)}" fill="#ffb52e" fill-opacity="0.3"/>` +
    `<path data-slice d="${under(x0, x1)}" fill="#f6b437" fill-opacity="0.8"/>` + line(`M${f2(x0)} ${floor} V${y(heightAt(x0))} M${f2(x1)} ${floor} V${y(heightAt(x1))}`, 3.6) + line(`M${along(-6, 206)}`, 5);
}

/* "Maybe do this instead" (user, 2026-12-27), with a graph titled "Cosine and Sine Waves Generated from Unit Square Area Exchange": solid cosine, dashed
   sine, a dot at every peak, dip and middle crossing, and a bigger dot where the two are equal (45 degrees, cos squared = sin squared = half the unit square).
   Same graph in golden amber, moved a little to the right so the badge doesn't cover that dot; cosine starts behind the badge. The dots are solid, because the
   user had white dots taken off before. tint fills the space between the waves, from one crossing to the next. Used by calculus-sine-cosine.html. */
export const WAVE = { left: -0.8, right: 6.75, middle: 94, high: 52 };
export const waveX = (t) => (t - WAVE.left) * RIGHT / (WAVE.right - WAVE.left);
export const waveY = (v) => WAVE.middle - v * WAVE.high;
export function sineCosineTile({ c2 }, tint = 0, arrows = "") {
  const P = Math.PI, cosine = "#de8300", sine = "#f6b437", x = (t) => f2(waveX(t)), y = (v) => f2(waveY(v)), end = WAVE.right + 0.2;
  const wave = (f, a, b) => Array.from({ length: 121 }, (_, k) => a + (b - a) * k / 120).map((t) => `${x(t)} ${y(f(t))}`);
  let grid = ""; for (let k = -1; k < 7; k++) if (k && waveX(k * P / 3) > 0) grid += `M${x(k * P / 3)} ${TOP} V${BOTTOM_EDGE} `; for (const v of [1, 0.5, -0.5, -1]) grid += `M0 ${y(v)} H${RIGHT} `;
  const line = (name, points, color, width, more = "") => `<path data-wave="${name}" d="M${points.join(" L")}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const dots = (list, color, r = 4.6) => list.map(([t, v]) => `<circle cx="${x(t)}" cy="${y(v)}" r="${r}" fill="${color}"/>`).join("");
  return `<path d="${grid.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.22" stroke-width="1"/><path d="M0 ${y(0)} H${RIGHT} M${x(0)} ${TOP} V${BOTTOM_EDGE}" fill="none" stroke="${c2}" stroke-opacity="0.5" stroke-width="1.4"/>` +
    (typeof tint === "string" ? tint : tint ? `<path data-between d="M${wave(Math.sin, P / 4, 5 * P / 4).join(" L")} L${wave(Math.cos, P / 4, 5 * P / 4).reverse().join(" L")} Z" fill="#ffb52e" fill-opacity="${tint}"/>` : "") +
    line("sin", wave(Math.sin, WAVE.left - 0.2, end), sine, 4.4, ' stroke-dasharray="7.5 7"') + line("cos", wave(Math.cos, -0.4, end), cosine, 5) + arrows +
    dots([[0, 0], [P / 2, 1], [P, 0], [3 * P / 2, -1], [2 * P, 0]], sine) + dots([[P / 2, 0], [P, -1], [3 * P / 2, 0], [2 * P, 1]], cosine) + dots([[P / 4, Math.SQRT1_2]], cosine, 5.6);
}

/* "Could we add vector arrows to this possibly" (user, 2026-12-27), on the sine and cosine tile with the soft fill.
   along = arrowheads riding both waves, halfway between dots, like the Linear Algebra tile; slopes = an arrow out of each sine dot, pointing the way sine is
   heading there: up, flat, down, flat, which is cosine's 1, 0, -1, 0. Dropped: slopes on cosine or on both waves (they hide in the solid line or crowd the
   tile) and up-and-down arrows for each wave's height (crowded). Used by calculus-arrows.html. */
export const ARROWS = (() => {
  const wave = { sin: Math.sin, cos: Math.cos }, slope = { sin: Math.cos, cos: (t) => -Math.sin(t) }, P = Math.PI, pt = ([x, y]) => `${f2(x)} ${f2(y)}`;
  const heading = (name, t) => { const dx = RIGHT / (WAVE.right - WAVE.left), dy = -slope[name](t) * WAVE.high, long = Math.hypot(dx, dy); return [dx / long, dy / long]; };
  const ahead = ([x, y], [u, v], far) => [x + u * far, y + v * far], spin = ([u, v], a) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)];
  const head = (tip, way, size) => `M${pt(ahead(tip, spin(way, 2.5), size))} L${pt(tip)} L${pt(ahead(tip, spin(way, -2.5), size))}`, on = (name, t) => [waveX(t), waveY(wave[name](t))];
  const draw = (kind, d, color, width) => `<path data-arrow="${kind}" d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rider = (name, color) => [0.75 * P, 1.75 * P].map((t) => draw("along", head(ahead(on(name, t), heading(name, t), 3), heading(name, t), 10), color, 4.4)).join("");
  return {
    along: rider("sin", "#f6b437") + rider("cos", "#de8300"),
    slopes: [0, P / 2, P, 1.5 * P].map((t) => { const from = on("sin", t), way = heading("sin", t), tip = ahead(from, way, 27); return draw("slope", `M${pt(from)} L${pt(tip)} ${head(tip, way, 8.5)}`, "#de8300", 4); }).join(""),
  };
})();

/* "Can you remove the dark amber, make it a different shade of yellow" (user, 2026-12-27): the same sine and cosine tile with arrows, its dark amber (cosine,
   its dots, the arrows) now a yellow, the dashed sine a lighter yellow so the two waves stay apart, and the soft fill yellow too. Tried and dropped:
   #eea20a and #f5a800 (still amber, a bit brown) and #f6b437 (dull). The words keep their dark ink so they can be read. Used by calculus-yellow.html. */
export const WAVE_YELLOWS = {
  golden: { cosine: "#ffb300", sine: "#ffd25e", fill: "#ffc94d" },
  sunny: { cosine: "#ffc800", sine: "#ffe066", fill: "#ffdf5c" },
};
export const yellowTile = (look, { cosine, sine, fill }, arrows) =>
  sineCosineTile(look, 0.3, ARROWS[arrows]).replaceAll("#f6b437", sine).replaceAll("#de8300", cosine).replaceAll("#ffb52e", fill);

/* "Give me the top color, make the line more thin, and add more color somehow" (user, 2026-12-27), with a screenshot of six yellows: the middle one of the
   top row, #f5a800 with #ffcf5c dashes, and arrows from the dots as in that picture. Lines 3.4 and 3 thick (were 5 and 4.4), arrows 2.8 (were 4), smaller
   dots. More color: every space between the waves is filled, not only the middle one, and three versions add a second color to the arrows and the equal dot.
   Dropped: teal (Number Theory's color) and filling each wave down to the middle line (messy). Used by calculus-color-waves.html. */
export function colorWaves({ c2 }, { cos = "#f5a800", sin = "#ffcf5c", arrow = cos, equal = cos, between = [], below, above } = {}) {
  const P = Math.PI, x = (t) => f2(waveX(t)), y = (v) => f2(waveY(v)), first = WAVE.left - 0.2, end = WAVE.right + 0.2;
  const wave = (f, a, b) => Array.from({ length: 81 }, (_, k) => a + (b - a) * k / 80).map((t) => `${x(t)} ${y(f(t))}`);
  let grid = ""; for (let k = -1; k < 7; k++) if (k && waveX(k * P / 3) > 0) grid += `M${x(k * P / 3)} ${TOP} V${BOTTOM_EDGE} `; for (const v of [1, 0.5, -0.5, -1]) grid += `M0 ${y(v)} H${RIGHT} `;
  const fill = (d, [color, opacity]) => `<path data-fill d="${d}" fill="${color}" fill-opacity="${opacity}"/>`, meet = [first, P / 4, 5 * P / 4, end];
  const line = (name, d, color, width, more = "") => `<path data-line="${name}" d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const dots = (list, color, r = 3.7) => list.map(([t, v]) => `<circle cx="${x(t)}" cy="${y(v)}" r="${r}" fill="${color}"/>`).join("");
  return `<path d="${grid.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.22" stroke-width="1"/>` +
    (below ? fill(`M${wave((t) => Math.min(Math.sin(t), Math.cos(t)), first, end).join(" L")} V${BOTTOM_EDGE + 6} H-6 Z`, below) : "") +
    (above ? fill(`M${wave((t) => Math.max(Math.sin(t), Math.cos(t)), first, end).join(" L")} V${TOP - 6} H-6 Z`, above) : "") +
    between.map((look, k) => look ? fill(`M${wave(Math.sin, meet[k], meet[k + 1]).join(" L")} L${wave(Math.cos, meet[k], meet[k + 1]).reverse().join(" L")} Z`, look) : "").join("") +
    `<path d="M0 ${y(0)} H${RIGHT} M${x(0)} ${TOP} V${BOTTOM_EDGE}" fill="none" stroke="${c2}" stroke-opacity="0.5" stroke-width="1.2"/>` +
    line("sin", `M${wave(Math.sin, first, end).join(" L")}`, sin, 3, ' stroke-dasharray="6 5.6"') + line("cos", `M${wave(Math.cos, -0.4, end).join(" L")}`, cos, 3.4) +
    [...ARROWS.slopes.matchAll(/ d="([^"]+)"/g)].map(([, d]) => line("arrow", d, arrow, 2.8)).join("") +
    dots([[0, 0], [P / 2, 1], [P, 0], [3 * P / 2, -1], [2 * P, 0]], sin) + dots([[P / 2, 0], [P, -1], [3 * P / 2, 0], [2 * P, 1]], cos) + dots([[P / 4, Math.SQRT1_2]], equal, 4.6);
}
export const COLOR_WAVES = {
  gold: { between: [["#ffd84d", 0.4], ["#ffb52e", 0.42], ["#ffd84d", 0.4]] },
  orange: { arrow: "#ff8a3d", equal: "#ff8a3d", between: [["#ffd84d", 0.45], ["#ffb52e", 0.42], ["#ff8a3d", 0.28]] },
  coral: { sin: "#ff9a7a", arrow: "#ff6f61", equal: "#ff6f61", between: [["#ffd84d", 0.4], ["#ffb52e", 0.36], ["#ff6f61", 0.18]] },
  blue: { sin: "#7fa6f2", arrow: "#5b8def", equal: "#5b8def", between: [["#a9c4f7", 0.35], ["#ffb52e", 0.36], ["#a9c4f7", 0.35]] },
};
/* "I want all gold please, but we need to fill up that white space", then "not all of it, just some of it" (user, 2026-12-27): the all gold tile with the space
   below both waves filled (the top stays white), or the space above them (the words stay on white). Side spaces a bit deeper than in COLOR_WAVES.gold, so the
   new pale gold doesn't blend into them. Dropped: gold over the whole tile, two extra waves (sine and cosine upside down), echo lines, only the dip on top.
   Used by calculus-gold.html. */
const DEEPER = [["#ffcf3d", 0.5], ["#ffb52e", 0.5], ["#ffcf3d", 0.5]];
export const GOLD_PART = { bottom: { between: DEEPER, below: ["#ffe58a", 0.45] }, top: { between: DEEPER, above: ["#ffe58a", 0.45] } };

/* the faint square grid and a rounded line, shared by the gold drawings below */
const goldGrid = (c2) => { const s = RIGHT / 9; let d = ""; for (let k = 1; k < 9; k++) d += `M${f2(k * s)} ${TOP} V${BOTTOM_EDGE} `; for (let k = 1; k < 7; k++) d += `M0 ${f2(BOTTOM_EDGE - k * s)} H${RIGHT} `; return `<path d="${d.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.22" stroke-width="1"/>`; };
const goldLine = (name, d, color, width, more = "") => `<path data-line="${name}" d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;

/* "Time shifted square wave", "draw a triangle wave or square wave" (user, 2026-12-27): a solid wave and a dashed copy a quarter turn later, with an arrow for
   the shift. All gold and thin lines as in GOLD_PART.bottom, with the space below the solid wave filled and white left above. The square wave is less tall, so
   its low side stays above the words. both = solid square and dashed triangle: the square is high while the triangle climbs and low while it falls, so it is
   the triangle's slope. Used by calculus-square-wave.html. */
const QUARTER = Math.PI / 2, inTurn = (t) => (((t / QUARTER) % 4) + 4) % 4;
export const triangleWave = (t) => { const q = inTurn(t); return q < 1 ? q : q < 3 ? 2 - q : q - 4; };
export const squareWave = (t) => (inTurn(t) < 2 ? 1 : -1);
export const SHIFTED = {
  square: { solid: "square", dashed: "square", middle: 86, high: 40, spaces: [[-1, 0], [1, 2], [3, 4]], arrows: true },
  triangle: { solid: "triangle", dashed: "triangle", middle: 94, high: 52, spaces: [[-1, 0.5], [0.5, 2.5], [2.5, 5]], arrows: true },
  both: { solid: "square", dashed: "triangle", middle: 86, high: 40, spaces: [[-1, 1], [1, 3], [3, 5]], arrows: false },
};
export function shiftedWaves({ c2 }, { solid, dashed, middle, high, spaces, arrows }) {
  const at = { square: squareWave, triangle: triangleWave }, x = (q) => f2(waveX(q * QUARTER)), y = (v) => f2(middle - v * high), join = (pts) => pts.map(([q, v]) => `${x(q)} ${y(v)}`).join(" L");
  const early = 1, corners = (kind, shift) => Array.from({ length: 11 }, (_, k) => k - 3).flatMap((k) => kind === "triangle" ? [[k - shift, triangleWave(k * QUARTER)]] : k % 2 ? [] : [[k - shift, -squareWave((k + 0.5) * QUARTER)], [k - shift, squareWave((k + 0.5) * QUARTER)]]);
  const along = (kind, shift, a, b) => Array.from({ length: 61 }, (_, k) => a + 1e-6 + (b - a - 2e-6) * k / 60).map((q) => [q, at[kind]((q + shift) * QUARTER)]);
  const fill = (d, color, opacity) => `<path data-fill d="${d}" fill="${color}" fill-opacity="${opacity}"/>`, dots = (list, color) => list.map((q) => `<circle cx="${x(q)}" cy="${middle}" r="3.7" fill="${color}"/>`).join("");
  const slide = (q) => { const from = waveX(q * QUARTER), tip = waveX((q + 1) * QUARTER) - 3; return goldLine("arrow", `M${f2(from)} ${middle} H${f2(tip)} M${f2(tip - 6)} ${middle - 5} L${f2(tip)} ${middle} L${f2(tip - 6)} ${middle + 5}`, "#f5a800", 2.8); };
  return goldGrid(c2) + fill(`M${join(corners(solid, early))} V${BOTTOM_EDGE + 6} H-120 Z`, "#ffe58a", 0.45) +
    spaces.map(([a, b], k) => fill(`M${join(along(solid, early, a, b))} L${join(along(dashed, 0, a, b).reverse())} Z`, k === 1 ? "#ffb52e" : "#ffcf3d", 0.5)).join("") +
    `<path d="M0 ${middle} H${RIGHT} M${x(0)} ${TOP} V${BOTTOM_EDGE}" fill="none" stroke="${c2}" stroke-opacity="0.5" stroke-width="1.2"/>` +
    goldLine("dashed", `M${join(corners(dashed, 0))}`, "#ffcf5c", 3, ' stroke-dasharray="6 5.6"') + goldLine("solid", `M${join(corners(solid, early))}`, "#f5a800", 3.4) + (arrows ? slide(1) + slide(3) : "") + dots([1, 3], "#f5a800") + dots([0, 2, 4], "#ffcf5c");
}

/* "Let's go back to this" (user, 2026-12-27), with a screenshot of the first sine and cosine tile (dark amber solid cosine, thick lines, dots, no arrows),
   "I want the soft fill to take up more space, so highlight it like the positive and negative space of concavity": yellow where a wave bends down like a
   hill (above the middle line), orange-gold where it bends up like a cup (below it). middle = both waves, each filled to the middle line, deeper where they
   overlap; tall = the solid wave only, hills filled down to the floor and cups up to the top. Pass bendFill's answer as sineCosineTile's tint.
   Dropped: only the solid wave to the middle line (no bigger than before), only hills or only cups all the way. Used by calculus-bends.html. */
export const BENDS = {
  middle: { waves: ["sin", "cos"], hill: ["#ffd84d", 0.38, WAVE.middle], cup: ["#ffa61a", 0.28, WAVE.middle] },
  tall: { waves: ["cos"], hill: ["#ffd84d", 0.4, BOTTOM_EDGE + 6], cup: ["#ffa61a", 0.3, TOP - 6] },
};
export const bendFill = ({ waves, hill, cup }) => {
  const Q = Math.PI / 2, first = WAVE.left - 0.2, end = WAVE.right + 0.2, turns = { cos: [first, Q, 3 * Q, end], sin: [first, 0, 2 * Q, 4 * Q, end] };
  return waves.flatMap((name) => turns[name].slice(1).map((b, k) => {
    const a = turns[name][k], f = Math[name], up = f((a + b) / 2) > 0, [color, opacity, edge] = up ? hill : cup;
    const top = Array.from({ length: 81 }, (_, n) => a + (b - a) * n / 80).map((t) => `${f2(waveX(t))} ${f2(waveY(f(t)))}`).join(" L");
    return `<path data-bend="${name} ${up ? "hill" : "cup"}" d="M${f2(waveX(a))} ${f2(edge)} L${top} L${f2(waveX(b))} ${f2(edge)} Z" fill="${color}" fill-opacity="${opacity}"/>`;
  })).join("");
};

/* "I didn't ask for hill and cup. Make the line thinner, make sure they're built the same way we built our other tiles, also add arrow" (user, 2026-12-27).
   The other tiles' recipe, read from zmath/tile-covers.js: one color, the frame's own (c2); lines a little see-through (0.65 to 0.9), the main ones 3.6 thick
   as on the Linear Algebra tile (3 at 1.2 size), dashed ones 2.6 with "8 7" dashes as on the Algebra tile (2.2, "7 6" at 1.16); one soft tint (the frame's lighter gold, c1, because c2 looked tan); a 0.15 grid.
   So here: solid cosine, dashed sine, one flat tint over all the space between the waves and the middle line, above and below it, with no second shade.
   riding = arrowheads on both waves like the Linear Algebra tile; dots = an arrow out of each sine dot, the way sine is heading. Solid dots only, because the
   user had white dots taken off. Used by calculus-built.html. */
export function builtWaves({ c1, c2 }, arrows = "riding") {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c2.slice(i, i + 2), 16)), ink = (o) => `rgba(${r},${g},${b},${o})`, P = Math.PI, x = (t) => f2(waveX(t)), y = (v) => f2(waveY(v));
  const first = WAVE.left - 0.2, end = WAVE.right + 0.2, plot = (f, from = first) => Array.from({ length: 241 }, (_, k) => from + (end - from) * k / 240).map((t) => `${x(t)} ${y(f(t))}`);
  const slope = { sin: Math.cos, cos: (t) => -Math.sin(t) }, heading = (name, t) => { const dx = RIGHT / (WAVE.right - WAVE.left), dy = -slope[name](t) * WAVE.high, long = Math.hypot(dx, dy); return [dx / long, dy / long]; };
  const head = ([px, py], [u, v], size) => { const side = (a) => `${f2(px + size * (u * Math.cos(a) - v * Math.sin(a)))} ${f2(py + size * (u * Math.sin(a) + v * Math.cos(a)))}`; return `M${side(2.55)} L${f2(px)} ${f2(py)} L${side(-2.55)}`; };
  const line = (name, d, o, width, more = "") => `<path data-line="${name}" d="${d}" fill="none" stroke="${ink(o)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const ride = (name, times, o) => times.map((t) => { const [u, v] = heading(name, t); return line("arrow", head([waveX(t) + u * 3, waveY(Math[name](t)) + v * 3], [u, v], 8.5), o, 3.2); }).join("");
  const reach = [0, P / 2, P, 1.5 * P].map((t) => { const [u, v] = heading("sin", t), from = [waveX(t), waveY(Math.sin(t))], tip = [from[0] + u * 26, from[1] + v * 26]; return line("arrow", `M${from.map(f2).join(" ")} L${tip.map(f2).join(" ")} ${head(tip, [u, v], 7.5)}`, 0.95, 3); }).join("");
  const dots = (list, o) => list.map(([t, v]) => `<circle cx="${x(t)}" cy="${y(v)}" r="4.2" fill="#fff"/><circle cx="${x(t)}" cy="${y(v)}" r="4.2" fill="${ink(o)}"/>`).join("");
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') +
    `<path data-tint d="M${plot((t) => Math.max(Math.sin(t), Math.cos(t), 0)).join(" L")} L${plot((t) => Math.min(Math.sin(t), Math.cos(t), 0)).reverse().join(" L")} Z" fill="${c1}" fill-opacity="0.3"/>` +
    `<path d="M0 ${y(0)} H${RIGHT}" fill="none" stroke="${ink(0.4)}" stroke-width="1.2"/>` +
    line("sin", `M${plot(Math.sin).join(" L")}`, 0.75, 2.6, ' stroke-dasharray="8 7"') + line("cos", `M${plot(Math.cos, -0.4).join(" L")}`, 0.9, 3.6) +
    (arrows === "riding" ? ride("sin", [0.75 * P, 1.75 * P], 0.8) + ride("cos", [0.75 * P, 1.75 * P], 0.95) : reach) +
    dots([[0, 0], [P / 2, 1], [P, 0], [1.5 * P, -1], [2 * P, 0]], 0.75) + dots([[P / 4, Math.SQRT1_2], [P / 2, 0], [P, -1], [1.5 * P, 0], [2 * P, 1]], 1);
}

/* "Could we do projectile motion instead" (user, 2026-12-27), drawn with the same recipe as builtWaves: one color, 3.6 lines, one soft tint, 0.15 grid,
   solid dots, arrows. A throw leaves from `from` at `deg` degrees and lands back on the ground line; reach = how far a 45 degree throw goes, so throws with the
   same reach have the same starting speed. Dots and arrows sit at shares of the flight time (0 = start, 1 = landing). The tint stays above the ground, so
   the words stay on white. one = arrows for the speed across (always the same) and the speed up or down (shrinks to nothing at the top, then grows);
   three = 45, 60 and 75 degrees at the same speed, with arrowheads on the lines like the Linear Algebra tile.
   Dropped: tint down to the floor (behind the words, 70% of the tile), two throws with one landing spot, the dashed limit line. Used by calculus-throw.html. */
export const THROWS = {
  one: { from: [12, 126], reach: 205.7, arrows: "parts", throws: [{ deg: 64.5, arrows: [0, 0.25, 0.5, 0.75, 1], dots: [0, 0.25, 0.5, 0.75, 1] }] },
  three: { from: [12, 126], reach: 175, arrows: "riding", throws: [{ deg: 45, arrows: [0.3, 0.88], dots: [0.5, 1] }, { deg: 60, arrows: [0.27, 0.68], dots: [0.5, 1] }, { deg: 75, arrows: [0.2, 0.93], dots: [0, 0.5, 1] }] },
  /* "Put it at the bottom of Calculus" (user, 2026-12-27): the ground is now under the word, and the throw rises out of the bottom left corner so its line
     stays clear of the words. The three throws are not done this way: their low lines would run through "Calculus". Used by calculus-throw-low.html. */
  low: { from: [-3, 164.5], reach: 279.6, arrows: "parts", throws: [{ deg: 68.18, arrows: [1, 2, 3, 4, 5].map((k) => k / 6), dots: [1, 2, 3, 4, 5, 6].map((k) => k / 6) }] },
};
/* "Change the ugly dark brown for Calculus and Topic 03 into something better" (same message). [color, how strong "Topic 03" is]: frame = the frame's, the lines'
   and the badge's own gold; deeper = one step darker, as on the other tiles. Passed over: #e08600 and darker (too close to the dark amber they had removed). */
export const WORD_GOLDS = { frame: ["#eb9a05", 1], deeper: ["#da8c00", 0.9], yellow: ["#f5a800", 1] }; // yellow = "all yellow", the same as the lines of cliffThrow
export function throwTile({ c1, c2 }, { from, reach, throws, arrows }) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c2.slice(i, i + 2), 16)), ink = (o) => `rgba(${r},${g},${b},${o})`, rad = Math.PI / 180, [x0, ground] = from;
  const at = (deg, t) => [x0 + Math.cos(deg * rad) * t, ground - Math.sin(deg * rad) * t + t * t / (2 * reach)], speed = (deg, t) => [Math.cos(deg * rad), t / reach - Math.sin(deg * rad)], land = (deg) => 2 * reach * Math.sin(deg * rad);
  const path = (deg) => Array.from({ length: 121 }, (_, k) => at(deg, land(deg) * k / 120).map(f2).join(" ")).join(" L");
  const line = (name, d, o, width) => `<path data-line="${name}" d="${d}" fill="none" stroke="${ink(o)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const arrow = ([x, y], [u, v], head, stem = true) => { const long = Math.hypot(u, v), tip = [x + u, y + v], side = (a) => `${f2(tip[0] + head * (u * Math.cos(a) - v * Math.sin(a)) / long)} ${f2(tip[1] + head * (u * Math.sin(a) + v * Math.cos(a)) / long)}`; return `${stem ? `M${f2(x)} ${f2(y)} L${tip.map(f2).join(" ")} ` : ""}M${side(2.55)} L${tip.map(f2).join(" ")} L${side(-2.55)}`; };
  const dot = ([x, y]) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="4.2" fill="${ink(1)}"/>`;
  const drawn = { parts: (p, [u, v]) => line("across", arrow(p, [u * 40, 0], 6.5), 0.95, 2.8) + (Math.abs(v) > 1e-6 ? line("up", arrow(p, [0, v * 40], 6.5), 0.95, 2.8) : ""),
    riding: (p, [u, v]) => { const long = Math.hypot(u, v); return line("riding", arrow(p, [u * 3 / long, v * 3 / long], 8.5, false), 0.95, 3.2); } }[arrows];
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + `<path data-tint d="${throws.map((q) => `M${path(q.deg)} Z`).join(" ")}" fill="${c1}" fill-opacity="0.3"/>` +
    `<path d="M0 ${ground} H${RIGHT}" fill="none" stroke="${ink(0.4)}" stroke-width="1.2"/>` +
    throws.map((q) => line("throw", `M${path(q.deg)}`, 0.9, 3.6)).join("") +
    throws.map((q) => q.arrows.map((k) => drawn(at(q.deg, k * land(q.deg)), speed(q.deg, k * land(q.deg)))).join("")).join("") +
    throws.map((q) => q.dots.map((k) => dot(at(q.deg, k * land(q.deg)))).join("")).join("");
}

/* Two physics pictures (user, 2026-12-27): "make this the main idea, I want you to draw this in all yellow", then "add a little bit of the idea from here into
   it too". Main: a throw from a height (the thick bar), its first speed as an arrow inside a dashed box with the across and up arrows, the angle, the line
   up to the highest point and the dashed line where it lands. From the second one: dots at even times with their speed arrows and thin dashed drops; more
   = also the across and up or down arrows at those dots, and the arrow for gravity. Every speed arrow has the same scale (27 across), long enough to pull
   away from the curve; the last dot has none, because its arrow would leave the tile. No letters, as on the other tiles. All yellow: only the yellows in YELLOW.
   Used by calculus-cliff.html. */
const YELLOW = { line: "#f5a800", mid: "#ffc22e", light: "#ffd65c", tint: "#ffe58a" };
export const CLIFF = { start: [6, 118], top: 42, land: 186, ground: 164.5 };
export const cliffPath = ({ start: [x0, y0], top, land, ground }) => { const r = Math.sqrt((y0 - top) / (ground - top)), peak = x0 + (land - x0) * r / (1 + r), k = (ground - top) / (land - peak) ** 2; return { peak, y: (x) => top + k * (x - peak) ** 2, slope: (x) => 2 * k * (x - peak) }; };
export function cliffThrow({ c2 }, more = false) {
  const { start: [x0, y0], land, ground, top } = CLIFF, { peak, y, slope } = cliffPath(CLIFF), step = (peak - x0) / 2, stops = [1, 2, 3, 4].map((n) => x0 + n * step);
  const line = goldLine, path = Array.from({ length: 121 }, (_, k) => x0 + (land - x0) * k / 120).map((x) => `${f2(x)} ${f2(y(x))}`).join(" L");
  const arrow = (name, x, u, v, color, width = 2.8, head = 6.5) => { const long = Math.hypot(u, v), tip = [x + u, y(x) + v], side = (a) => `${f2(tip[0] + head * (u * Math.cos(a) - v * Math.sin(a)) / long)} ${f2(tip[1] + head * (u * Math.sin(a) + v * Math.cos(a)) / long)}`; return line(name, `M${f2(x)} ${f2(y(x))} L${tip.map(f2).join(" ")} M${side(2.55)} L${tip.map(f2).join(" ")} L${side(-2.55)}`, color, width); };
  const dot = (x) => `<circle cx="${f2(x)}" cy="${f2(y(x))}" r="4" fill="${YELLOW.line}"/>`, first = 27, up = first * slope(x0), turn = Math.atan(slope(x0)), moving = stops.slice(0, 3), thin = ' stroke-dasharray="3 4.5"';
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + `<path data-tint d="M${path} L${x0} ${ground} Z" fill="${YELLOW.tint}" fill-opacity="0.45"/>` +
    line("axes", `M${x0} 56 V${ground} H${RIGHT}`, YELLOW.mid, 1.8) + line("height", `M${x0} ${y0} V${ground}`, YELLOW.mid, 4.6) + line("highest", `M${f2(peak)} ${top} V${ground}`, YELLOW.light, 3) +
    line("lands", `M${land} ${TOP} V${ground}`, YELLOW.mid, 2.6, ' stroke-dasharray="8 7"') + stops.slice(2).map((x) => line("drop", `M${f2(x)} ${f2(y(x))} V${ground}`, YELLOW.mid, 1.4, thin)).join("") +
    line("box", `M${x0} ${f2(y0 + up)} H${x0 + first} V${y0}`, YELLOW.mid, 1.4, thin) + line("angle", `M${x0 + 14} ${y0} A14 14 0 0 0 ${f2(x0 + 14 * Math.cos(turn))} ${f2(y0 + 14 * Math.sin(turn))}`, YELLOW.mid, 2) +
    line("path", `M${path}`, YELLOW.line, 3.4) +
    arrow("across", x0, first, 0, YELLOW.mid) + arrow("up", x0, 0, up, YELLOW.mid) + arrow("speed", x0, first, up, YELLOW.line, 3) +
    (more ? moving.filter((x) => Math.abs(slope(x)) > 1e-6).map((x) => arrow("across", x, first, 0, YELLOW.mid) + arrow("up", x, 0, first * slope(x), YELLOW.mid)).join("") + line("gravity", `M${f2(peak + 14)} 74 V102 M${f2(peak + 8.5)} 96.5 L${f2(peak + 14)} 102 L${f2(peak + 19.5)} 96.5`, YELLOW.line, 3.4) : "") +
    moving.map((x) => arrow("speed", x, first, first * slope(x), YELLOW.line)).join("") + [x0, ...stops, land].map(dot).join("");
}

/* "I want to use the gnomon for calc to show derivative and integral, just confused how" (user, 2026-12-27). The idea: a box grows by adding an L. One new L =
   how much it grows at this step (the derivative); all the L's added up = the whole box (the integral). 1 + 3 + 5 + 7 = 16 = 4 by 4.
   growBoth = the tile: the L's of the user's favorite B (sides 2, 3 and 4 boxes, so the words stay inside the first one), pale yellow for everything added
   so far, strong yellow with arrows for the newest L. gnomonCard = the two plain pictures that explain it, with true squares and numbers.
   All yellow (YELLOW), 3.4 lines, no tilted squares. Used by calculus-gnomon-both.html. */
export const BOXES = { w: 43, h: 30 };
export function growBoth({ c2 }) {
  const { w, h } = BOXES, X = (n) => n * w, Y = (n) => BOTTOM_EDGE - n * h, ell = (n) => `M0 ${f2(Y(n))} H${X(n)} V${f2(BOTTOM_EDGE)}`;
  const grid = [1, 2, 3, 4].map((n) => `M${X(n)} ${TOP} V${BOTTOM_EDGE} M0 ${f2(Y(n))} H${RIGHT}`).join(" ");
  const out = (x, y, [u, v]) => { const tip = [x + u, y + v], wing = (k) => `${f2(tip[0] - 0.45 * u - k * 0.45 * v)} ${f2(tip[1] - 0.45 * v + k * 0.45 * u)}`; return goldLine("arrow", `M${f2(x)} ${f2(y)} L${tip.map(f2).join(" ")} M${wing(1)} L${tip.map(f2).join(" ")} L${wing(-1)}`, YELLOW.line, 3); };
  return `<path d="${grid}" fill="none" stroke="${c2}" stroke-opacity="0.15" stroke-width="1"/>` +
    `<path data-sum d="M0 ${f2(Y(3))} H${X(3)} V${BOTTOM_EDGE + 6} H0 Z" fill="${YELLOW.tint}" fill-opacity="0.5"/>` +
    `<path data-new d="M0 ${f2(Y(4))} H${X(4)} V${BOTTOM_EDGE + 6} H${X(3)} V${f2(Y(3))} H0 Z" fill="${YELLOW.mid}" fill-opacity="0.6"/>` +
    [2, 3, 4].map((n) => goldLine("ell", ell(n), YELLOW.line, 3.4)).join("") + [1.5, 2.5, 3.5].map((n) => out(X(n), Y(4) - 4, [0, -11])).join("") + [0.5, 1.5, 2.5, 3.5].map((n) => out(X(4) + 4, Y(n), [13, 0])).join("");
}
export function gnomonCard(kind) {
  const u = 26, x0 = 48, base = 114, box = (n) => `M${x0} ${base - n * u} h${n * u} v${n * u} h${-n * u} Z`, band = (n) => `M${x0} ${base - n * u} h${n * u} v${n * u} h${-u} v${-(n - 1) * u} h${-(n - 1) * u} Z`, one = kind === "one";
  const text = (x, y, size, words, weight = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="#2a2522">${words}</text>`, shade = ["", 0.95, 0.7, 0.45, 0.25];
  const small = Array.from({ length: 5 }, (_, n) => `M${x0} ${base - n * u} h${4 * u} M${x0 + n * u} ${base} v${-4 * u}`).join(" ");
  return `<svg viewBox="0 0 200 140" role="img" aria-label="${one ? "A 3 by 3 box and the new L of 7 small boxes" : "The Ls 1, 3, 5 and 7 fill a 4 by 4 box"}">` +
    (one ? `<path d="${box(3)}" fill="${YELLOW.tint}" fill-opacity="0.5"/><path d="${band(4)}" fill="${YELLOW.mid}" fill-opacity="0.75"/>` : [1, 2, 3, 4].map((n) => `<path d="${band(n)}" fill="${YELLOW.mid}" fill-opacity="${shade[n]}"/>`).join("")) +
    `<path d="${small}" fill="none" stroke="${YELLOW.line}" stroke-opacity="0.35" stroke-width="0.8"/>` + (one ? [3, 4] : [1, 2, 3, 4]).map((n) => goldLine("ell", box(n), YELLOW.line, 2.2)).join("") +
    (one ? text(x0 + 1.5 * u, base - 1.5 * u + 5, 15, "9") + text(x0 + 3.5 * u, base - 3.5 * u + 5, 14, "+7") : [1, 3, 5, 7].map((v, k) => text(x0 + (k + 0.5) * u, base - (k + 0.5) * u + 5, 14, v)).join("")) +
    text(100, 131, 11.5, one ? "The new L adds 7" : "1 + 3 + 5 + 7 = 16, the whole box") + "</svg>";
}

/* "No, look at all the other tiles and show me something that would work for calc that fits our aesthetic" (user, 2026-12-27). What the other tiles share: one
   big shape around the middle that repeats, turns and runs off the edges (Algebra, Geometry, Linear Algebra, Number Theory); Analysis is already the graph.
   So: circles inside circles, and straight lines that each touch one circle at a single dot (a tangent: the derivative) and end on the next circle, where the
   next line starts. Each circle is q times the last one, so the pattern repeats like the Geometry squares. The area a touching line sweeps between two circles
   is the area of a circle whose radius is that line (Mamikon's rule), which is the integral side of the picture.
   middle = soft circle in the middle; blades = every second space between the lines is soft. turn = the angle with the least drawing behind the words.
   Passed over: more and smaller circles (too busy), arrowheads, no circles, sine bent in a ring, star and heart curves. Used by calculus-wheel.html. */
export const WHEELS = {
  middle: { r: 36, q: 1.9, n: 8, steps: 2, turn: 35 * Math.PI / 180, soft: "middle" },
  blades: { r: 32, q: 1.75, n: 8, steps: 3, turn: 11 * Math.PI / 180, soft: "blades" },
};
export const wheelLines = ({ r, q, n, steps, turn }) => {
  const at = (k, m) => { const a = turn + 2 * Math.PI * m / n + k * Math.acos(1 / q), R = r * q ** k; return [100 + R * Math.cos(a), 100 + R * Math.sin(a)]; };
  return Array.from({ length: steps }, (_, k) => Array.from({ length: n }, (_, m) => [at(k, m), at(k + 1, m), at(k, m + 1), at(k + 1, m + 1)]));
};
export function touchWheel({ c2 }, look) {
  const { r, q, steps, soft } = look, lines = wheelLines(look), p = (z) => z.map(f2).join(" "), arc = (k, to, sweep) => `A${f2(r * q ** k)} ${f2(r * q ** k)} 0 0 ${sweep} ${p(to)}`;
  const blades = lines.map((ring, k) => ring.filter((_, m) => m % 2 === k % 2).map(([from, end, next, far]) => `<path data-soft d="M${p(from)} L${p(end)} ${arc(k + 1, far, 1)} L${p(next)} ${arc(k, from, 0)} Z" fill="${YELLOW.tint}" fill-opacity="0.6"/>`).join("")).join("");
  const circle = (k) => `<circle cx="100" cy="100" r="${f2(r * q ** k)}" fill="none" stroke="${k === 1 ? YELLOW.mid : YELLOW.line}" stroke-width="${k === 1 ? 2.6 : 3.2}"${k === 1 ? ' stroke-linecap="round" stroke-dasharray="8 7"' : ""}/>`;
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + (soft === "blades" ? blades : `<circle data-soft cx="100" cy="100" r="${r}" fill="${YELLOW.tint}" fill-opacity="0.6"/>`) +
    Array.from({ length: steps }, (_, k) => circle(k)).join("") + lines.map((ring, k) => ring.map(([from, end]) => goldLine("touch", `M${p(from)} L${p(end)}`, k % 2 ? YELLOW.mid : YELLOW.line, 3.4)).join("")).join("") +
    lines.flat().map(([from]) => `<circle cx="${f2(from[0])}" cy="${f2(from[1])}" r="4" fill="${YELLOW.line}"/>`).join("");
}

/* "What if we did this idea instead" (user, 2026-12-27), with three pictures: the sine and cosine tile, and two of a thrown ball with its speed arrows at even
   times. So the waves carry the ball's arrows: the dashed sine is the path (dashed in their picture too), and at each dot the strong arrow is its speed. parts =
   also the across arrow (always the same) and the up or down arrow. The solid cosine is how fast the path goes up or down: a thin dashed line joins each
   dot to the cosine at the same moment. One soft fill, no hill and cup shades, all yellow, thin lines.
   four = the four main dots with every arrow; six = more dots, one arrow each, none at the two crossings (one ran into the badge). Used by calculus-speed-waves.html. */
export const RIDE = {
  four: { points: [0, 0.5, 1, 1.5].map((k) => k * Math.PI), parts: true },
  six: { points: [0, 0.5, 0.75, 1, 1.5, 1.75].map((k) => k * Math.PI), parts: false },
};
export function speedWaves({ c2 }, { points, parts }, size = 0.62) {
  const P = Math.PI, first = WAVE.left - 0.2, end = WAVE.right + 0.2, x = waveX, y = waveY, plot = (g, from = first) => Array.from({ length: 241 }, (_, k) => from + (end - from) * k / 240).map((t) => `${f2(x(t))} ${f2(y(g(t)))}`);
  const across = size * RIGHT / (WAVE.right - WAVE.left), climb = (t) => -size * WAVE.high * Math.cos(t);
  const arrow = (name, t, u, v, color, width) => { const long = Math.hypot(u, v), px = x(t), py = y(Math.sin(t)), tip = [px + u, py + v], side = (a) => `${f2(tip[0] + 6.5 * (u * Math.cos(a) - v * Math.sin(a)) / long)} ${f2(tip[1] + 6.5 * (u * Math.sin(a) + v * Math.cos(a)) / long)}`; return goldLine(name, `M${f2(px)} ${f2(py)} L${tip.map(f2).join(" ")} M${side(2.55)} L${tip.map(f2).join(" ")} L${side(-2.55)}`, color, width); };
  const dot = (t, v, color) => `<circle cx="${f2(x(t))}" cy="${f2(y(v))}" r="4" fill="${color}"/>`, flat = (t) => Math.abs(Math.cos(t)) < 1e-6;
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') +
    `<path data-tint d="M${plot((t) => Math.max(Math.sin(t), Math.cos(t), 0)).join(" L")} L${plot((t) => Math.min(Math.sin(t), Math.cos(t), 0)).reverse().join(" L")} Z" fill="${YELLOW.tint}" fill-opacity="0.5"/>` +
    `<path d="M0 ${y(0)} H${RIGHT}" fill="none" stroke="${YELLOW.mid}" stroke-width="1.4"/>` +
    points.map((t) => goldLine("same", `M${f2(x(t))} ${f2(y(Math.sin(t)))} V${f2(y(Math.cos(t)))}`, YELLOW.mid, 1.4, ' stroke-dasharray="3 4.5"')).join("") +
    goldLine("sin", `M${plot(Math.sin).join(" L")}`, YELLOW.mid, 2.8, ' stroke-dasharray="8 7"') + goldLine("cos", `M${plot(Math.cos, -0.4).join(" L")}`, YELLOW.line, 3.6) +
    points.map((t) => (parts && !flat(t) ? arrow("across", t, across, 0, YELLOW.mid, 2.8) + arrow("climb", t, 0, climb(t), YELLOW.mid, 2.8) : "") + arrow("speed", t, across, flat(t) ? 0 : climb(t), YELLOW.line, 3)).join("") +
    points.map((t) => dot(t, Math.cos(t), YELLOW.line) + dot(t, Math.sin(t), YELLOW.line)).join("");
}

/* "Keep our original idea, don't try to make it turn, I want it to stack up, so let's use the idea of the gnomon for it", then "how can we use the gnomon to
   possibly build this" with the sine and cosine tile (user, 2026-12-27). Each quarter of a wave is a stack of L's from one corner on the middle line: every L is
   one even step wider, and its height is the wave's height there, so the L's corners sit on the wave. The four quarters are the same stack, flipped down for the
   two in the middle; the corners land on the dashed sine, the solid cosine, the dashed sine, the solid cosine. The height each new L adds is as big as the
   other wave is tall there (the derivative), and all of them stacked give the wave's own height (the integral).
   ellSteps = the two plain pictures that explain it. All yellow, no arrows (their picture has none). Used by calculus-ell-waves.html.
   Three L's a quarter; four looked crowded on a small tile. Passed over first: waves turned round the middle (the user stopped it), layers of the same wave, waves on top of L's, bars. */
export const QUARTERS = [["sin", 1], ["cos", -1], ["sin", -1], ["cos", 1]];
export const ellNest = (k, n) => { const [name, way] = QUARTERS[k], from = k * Math.PI / 2; return { from, way, name, corners: Array.from({ length: n + 1 }, (_, i) => { const t = from + i * Math.PI / 2 / n; return [t, Math[name](t)]; }) }; };
export function ellWaves({ c2 }, n = 3) {
  const x = (t) => f2(waveX(t)), y = (v) => f2(waveY(v)), first = WAVE.left - 0.2, end = WAVE.right + 0.2, plot = (g, a) => Array.from({ length: 241 }, (_, i) => a + (end - a) * i / 240).map((t) => `${x(t)} ${y(g(t))}`).join(" L");
  const nests = [0, 1, 2, 3].map((k) => ellNest(k, n)), each = (draw) => nests.map(({ from, corners }) => corners.slice(1).map(([t, v], i) => draw(x(from), x(t), y(v), x(corners[i][0]), y(corners[i][1]), i)).join("")).join("");
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') +
    each((x0, x1, y1, xb, yb, i) => `<path data-ell d="M${x0} ${y1} H${x1} V${y(0)} H${xb} V${yb} H${x0} Z" fill="${i % 2 ? YELLOW.tint : YELLOW.light}" fill-opacity="${i % 2 ? 0.45 : 0.6}"/>`) +
    `<path d="M0 ${y(0)} H${RIGHT}" fill="none" stroke="${YELLOW.mid}" stroke-width="1.6"/>` + each((x0, x1, y1) => goldLine("ell", `M${x0} ${y1} H${x1} V${y(0)}`, YELLOW.mid, 1.8)) +
    goldLine("sin", `M${plot(Math.sin, first)}`, YELLOW.mid, 2.8, ' stroke-dasharray="8 7"') + goldLine("cos", `M${plot(Math.cos, -0.4)}`, YELLOW.line, 3.6) +
    nests.map(({ corners }) => corners.map(([t, v]) => `<circle cx="${x(t)}" cy="${y(v)}" r="3.8" fill="${YELLOW.line}"/>`).join("")).join("") + `<circle cx="${x(2 * Math.PI)}" cy="${y(0)}" r="3.8" fill="${YELLOW.line}"/>`;
}
export function ellSteps(joined, n = 3) {
  const x0 = 52, base = 114, w = 96, h = 92, at = (s) => [x0 + w * s, base - h * Math.sin(s * Math.PI / 2)], p = (q) => q.map(f2).join(" "), list = Array.from({ length: n + 1 }, (_, i) => at(i / n));
  return `<svg viewBox="0 0 200 140" role="img" aria-label="${joined ? "The corners of the Ls joined into a piece of wave" : "Ls stacked from one corner, each adding less height"}">` +
    list.slice(1).map(([a, b], i) => `<path d="M${x0} ${f2(b)} H${f2(a)} V${base} H${f2(list[i][0])} V${f2(list[i][1])} H${x0} Z" fill="${i % 2 ? YELLOW.tint : YELLOW.light}" fill-opacity="${i % 2 ? 0.45 : 0.6}"/>`).join("") +
    list.slice(1).map(([a, b]) => goldLine("ell", `M${x0} ${f2(b)} H${f2(a)} V${base}`, joined ? YELLOW.mid : YELLOW.line, joined ? 1.8 : 2.4)).join("") + goldLine("sides", `M${x0} ${base - h} V${base} H${x0 + w}`, joined ? YELLOW.mid : YELLOW.line, joined ? 1.8 : 2.4) +
    (joined ? goldLine("wave", `M${Array.from({ length: 61 }, (_, i) => p(at(i / 60))).join(" L")}`, YELLOW.line, 3.6) : "") + (joined ? list : list.slice(1)).map((q) => `<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="4" fill="${YELLOW.line}"/>`).join("") +
    `<text x="100" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2a2522">${joined ? "The corners make a wave" : "Each new L adds less height"}</text></svg>`;
}

/* "Do geometric of trig derivative instead" (user, 2026-12-27): the picture that shows why the derivative of sine is cosine. On a circle, the big triangle's
   standing side is the sine and its lying side the cosine. Turn the angle a little (dashed line): the dot moves along the line that touches the circle, and that
   move is the long side of a small triangle with the same shape as the big one, turned on its side. So sine grows by cosine times the move, and cosine shrinks by
   sine times the move. The two filled angles are equal, drawn like the Geometry tile's.
   one = the big and the small triangle; stairs = a step every 18 degrees all the way over the circle (exact rises and runs), so the steps get flatter as
   sine stops growing. The middle sits right of the words, so no line runs through them. All yellow. Passed over: a small whole circle (through the words), the
   whole circle filled. Used by calculus-trig.html. */
export const TRIG = { cx: 84, cy: 164.5, R: 116, one: { deg: 42, step: 24 }, stairs: { deg: 54, step: 18 } };
export const trigPoints = ({ deg, step }) => {
  const { cx, cy, R } = TRIG, a = deg * Math.PI / 180, move = R * step * Math.PI / 180, P = [cx + R * Math.cos(a), cy - R * Math.sin(a)], up = [P[0], P[1] - move * Math.cos(a)];
  return { C: [cx, cy], P, foot: [P[0], cy], up, tip: [up[0] - move * Math.sin(a), up[1]] };
};
export function trigTile({ c2 }, kind) {
  const { cx, cy, R } = TRIG, { deg, step } = TRIG[kind], { C, P, foot, up, tip } = trigPoints(TRIG[kind]), stairs = kind === "stairs", rad = Math.PI / 180;
  const on = (d, r = R, [x, y] = C) => [x + r * Math.cos(d * rad), y - r * Math.sin(d * rad)], p = (q) => q.map(f2).join(" "), arc = (to) => `A${R} ${R} 0 0 0 ${p(to)}`, soft = (d, color, o) => `<path data-soft d="${d} Z" fill="${color}" fill-opacity="${o}"/>`;
  const angle = (at, from, r) => soft(`M${p(at)} L${p(on(from, r, at))} A${r} ${r} 0 0 0 ${p(on(from + deg, r, at))}`, YELLOW.line, 0.45), seg = (name, a, b, color, width, more) => goldLine(name, `M${p(a)} L${p(b)}`, color, width, more);
  const dot = (q) => `<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="4" fill="${YELLOW.line}"/>`, steps = stairs ? Array.from({ length: 180 / step }, (_, k) => { const a = on(k * step), b = on((k + 1) * step); return [a, k * step < 90 ? [a[0], b[1]] : [b[0], a[1]], b]; }) : [];
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + steps.map(([a, corner, b]) => soft(`M${p(b)} L${p(corner)} L${p(a)} ${arc(b)}`, YELLOW.mid, 0.5)).join("") +
    (stairs ? "" : soft(`M${p(C)} L${p(P)} ${arc(on(deg + step))}`, YELLOW.tint, 0.3)) + soft(`M${p(C)} L${p(foot)} L${p(P)}`, YELLOW.tint, 0.65) + (stairs ? "" : soft(`M${p(P)} L${p(up)} L${p(tip)}`, YELLOW.mid, 0.6) + angle(P, 90, 14)) + angle(C, 0, 22) +
    goldLine("ground", `M0 ${cy} H${RIGHT}`, YELLOW.mid, 1.8) + (stairs ? "" : seg("turned", C, on(deg + step), YELLOW.mid, 2.6, ' stroke-dasharray="8 7"')) + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${YELLOW.line}" stroke-width="3.4"/>` +
    steps.map(([a, corner, b]) => goldLine("step", `M${p(a)} L${p(corner)} L${p(b)}`, YELLOW.mid, 2.6)).join("") + goldLine("big", `M${p(C)} L${p(foot)} L${p(P)} Z`, YELLOW.line, 3.4) + (stairs ? "" : goldLine("small", `M${p(P)} L${p(up)} L${p(tip)} Z`, YELLOW.line, 3)) +
    steps.map(([a]) => dot(a)).join("") + [C, foot, P, ...(stairs ? [] : [up, tip])].map(dot).join("");
}

/* "How could we use this idea for our calc" (user, 2026-12-27) with a page called "Why Trig Has That Shape": one square cut into four triangles, the same square as
   a corner square plus a gnomon that grows in L-shaped bands, and the trig curve below with a jump for every band. The four triangles are already the Geometry
   tile, so Calculus takes the other half, on the user's own two waves (solid cosine, dashed sine):
   ells = L's stacked from the bottom left, the words inside the first one, every corner on the solid wave as it climbs. The turns between them are even (40
   degrees), so the standing parts are evenly spaced, and the lying part of each new L is as thick as the wave's jump.
   steps = the jumps alone, every 30 degrees, with one soft fill between the solid wave and the middle line.
   A jump is always the dashed wave's height halfway through the step, times one fixed number: that is the derivative. All the jumps stacked give the wave back:
   the integral. All yellow, nothing turns. Passed over: a true square with the wave beside it (the wave gets squeezed), sec, bars. Used by calculus-jumps.html. */
export const JUMPS = { ells: [240, 280, 320, 360], steps: Array.from({ length: 13 }, (_, k) => k * 30) };
export const jumpPoints = (kind) => JUMPS[kind].map((d) => [waveX(d * Math.PI / 180), waveY(Math.cos(d * Math.PI / 180))]);
export function jumpTile({ c2 }, kind) {
  const pts = jumpPoints(kind), end = WAVE.right + 0.2, plot = (g, a, b, n = 240) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n).map((t) => `${f2(waveX(t))} ${f2(waveY(g(t)))}`).join(" L");
  const soft = (d, color, o) => `<path data-soft d="${d} Z" fill="${color}" fill-opacity="${o}"/>`, before = (i) => pts[i - 1] || [0, BOTTOM_EDGE], low = BOTTOM_EDGE + 6, rad = Math.PI / 180, first = WAVE.left - 0.1;
  const under = kind === "ells" ?
    pts.map(([x, y], i) => i % 2 ? "" : soft(`M0 ${f2(y)} H${f2(x)} V${low} H${f2(before(i)[0])} V${f2(before(i)[1])} H0`, YELLOW.tint, 0.62)).join("") + pts.map(([x, y]) => goldLine("ell", `M0 ${f2(y)} H${f2(x)} V${low}`, YELLOW.mid, 2.6)).join("") :
    soft(`M${plot(Math.cos, first, end)} L${f2(waveX(end))} ${WAVE.middle} H${f2(waveX(first))}`, YELLOW.tint, 0.5) + goldLine("middle", `M0 ${WAVE.middle} H${RIGHT}`, YELLOW.mid, 1.6) +
    pts.slice(1).map(([x, y], i) => soft(`M${f2(pts[i][0])} ${f2(pts[i][1])} H${f2(x)} V${f2(y)} L${plot(Math.cos, JUMPS.steps[i + 1] * rad, JUMPS.steps[i] * rad, 20)}`, YELLOW.mid, 0.6) + goldLine("jump", `M${f2(pts[i][0])} ${f2(pts[i][1])} H${f2(x)} V${f2(y)}`, YELLOW.mid, 2.6)).join("");
  return goldGrid(c2).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + under + goldLine("sin", `M${plot(Math.sin, first, end)}`, YELLOW.mid, 2.8, ' stroke-dasharray="8 7"') + goldLine("cos", `M${plot(Math.cos, -0.4, end)}`, YELLOW.line, 3.6) +
    pts.map(([x, y]) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${kind === "ells" ? 4 : 3.6}" fill="${YELLOW.line}"/>`).join("");
}

/* "Help me brainstorm: for algebra we had the cyclotomic polynomial, for geometry the Bhaskara square, linear algebra a vector curl, number theory the Ulam spiral,
   probability a random walk, analysis a partition, logic a graph network; for calc what can we use to represent it" (user, 2026-12-27). Every tile is one famous
   picture with a name, so these are too, drawn in the empty tile of the live website (calculus-blank-live.html) with the yellow lines the user picked:
   taylor = the Taylor series: a sine wave and the polynomials x, x - x^3/3!, ... that hug it longer and longer, all from one dot;
   bowl = Archimedes filling a parabola with triangles, every new set a quarter of the last one's area; horn = Gabriel's horn, 1/x spun around its middle line.
   Tried and dropped: a saddle surface (messy at the back). The words and the corner label stay clear. Used by calculus-famous.html. */
export const TAYLOR = { x: 24, y: 94, unit: 25, high: 40, powers: [1, 3, 5, 7, 9, 11, 13] };
export const taylorSum = (t, power) => { let term = t, sum = t; for (let k = 3; k <= power; k += 2) { term *= -t * t / (k * (k - 1)); sum += term; } return sum; };
export const BOWL = { x: 130, low: 164, top: 30.48, half: 108 };
export const bowlY = (x) => BOWL.low - (BOWL.low - BOWL.top) * ((x - BOWL.x) / BOWL.half) ** 2;
export const HORN = { y: 94, wide: 56, mouth: 182, unit: 44, gap: 27 };
export const hornR = (x) => HORN.wide / (1 + (HORN.mouth - x) / HORN.unit);
const path = (list) => `M${list.map((q) => q.map(f2).join(" ")).join(" L")}`, along = (a, b, n, g) => Array.from({ length: n + 1 }, (_, i) => g(a + (b - a) * i / n)), blob = (d, color, o) => `<path data-soft d="${d} Z" fill="${color}" fill-opacity="${o}"/>`, pin = ([x, y], r = 4) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="${YELLOW.line}"/>`;
export const FAMOUS = {
  taylor() {
    const { x, y, unit, high, powers } = TAYLOR, at = (g) => (t) => [x + t * unit, y - high * g(t)], from = -x / unit - 0.1, to = (RIGHT - x) / unit + 0.1, sine = along(from, to, 240, at(Math.sin));
    const hug = powers.map((p) => { const pts = along(from, to, 900, at((t) => taylorSum(t, p))), out = pts.findIndex((q, i) => i > 150 && (q[1] < TOP - 8 || q[1] > BOTTOM_EDGE + 8)); return goldLine("hug", path(pts.slice(0, out < 0 ? undefined : out + 1)), YELLOW.mid, 2.6); });
    return blob(`${path(sine)} L${RIGHT + 5} ${y} L-5 ${y}`, YELLOW.tint, 0.55) + goldLine("middle", `M0 ${y} H${RIGHT}`, YELLOW.mid, 1.6) + hug.join("") + goldLine("sine", path(sine), YELLOW.line, 3.6) + pin([x, y], 4.5);
  },
  bowl() {
    const { x, half, top } = BOWL, on = (u) => [x + half * u, bowlY(x + half * u)], sets = [2, 4].map((n) => Array.from({ length: n }, (_, k) => [-1 + 2 * k / n, -1 + (2 * k + 1) / n, -1 + 2 * (k + 1) / n].map(on)));
    return blob(path([on(-1), on(0), on(1)]), YELLOW.tint, 0.4) + sets.map((set, i) => set.map((t) => blob(path(t), i ? YELLOW.mid : YELLOW.light, 0.6)).join("")).join("") +
      sets.map((set, i) => set.map((t) => goldLine("side", path(t), YELLOW.mid, 2.6)).join("")).join("") + goldLine("first", path([on(-1), on(0), on(1)]), YELLOW.line, 3.4) + goldLine("bowl", path(along(x - half, x + half, 160, (v) => [v, bowlY(v)])), YELLOW.line, 3.6) + [-0.75, -0.5, -0.25, 0, 0.25, 0.5].map((u) => pin(on(u))).join("");
  },
  horn() {
    const { y, mouth, gap } = HORN, end = mouth, up = along(-5, end, 160, (x) => [x, y - hornR(x)]), down = along(end, -5, 160, (x) => [x, y + hornR(x)]), rings = Array.from({ length: 8 }, (_, k) => mouth - k * gap).filter((x) => x > 0);
    const arc = (x, side) => { const r = hornR(x), w = r * 0.24; return `M${f2(x)} ${f2(y - r)} A${f2(w)} ${f2(r)} 0 0 ${side} ${f2(x)} ${f2(y + r)}`; };
    return blob(path(up) + ` A${f2(hornR(end) * 0.24)} ${f2(hornR(end))} 0 0 1 ${f2(end)} ${f2(y + hornR(end))} L` + path(down).slice(1), YELLOW.tint, 0.55) + goldLine("middle", `M0 ${y} H${RIGHT}`, YELLOW.mid, 1.6) + rings.map((x, i) => (i ? goldLine("back", arc(x, 1), YELLOW.mid, 2.2, ' stroke-dasharray="5 5"') : goldLine("mouth", arc(x, 1), YELLOW.line, 3.4)) + goldLine("ring", arc(x, 0), i ? YELLOW.mid : YELLOW.line, i ? 2.8 : 3.4)).join("") + goldLine("horn", path(up), YELLOW.line, 3.6) + goldLine("horn", path(down), YELLOW.line, 3.6);
  },
};
export const famousTile = (kind) => goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + FAMOUS[kind]();

/* "What idea would match with the rest of our tile aesthetic" (user, 2026-12-27), after the three famous pictures above, which are mostly graphs like the Analysis
   tile. The other tiles are one shape built by repeating a simple step, with solid lines and dots, running off the edges. So: string art, a curved star made only
   of straight strings. Pegs sit at even gaps on a cross; each string joins peg k on one arm to peg (pegs - k) on the next, and touches the curve at one spot, so
   the string is the curve's slope there (the derivative), and all the strings together make the curve. It also goes back to the peg board photo it all began with.
   lean = the whole star leans a little, like the Geometry design (the frame never does); straight = upright. The words and the corner label stay clear.
   Passed over: rings of a circle, the rings opened up, the sliding ladder's star (its dots bunch up at the tips). Used by calculus-star.html. */
export const STAR = { x: 108, y: 98, arm: 124, pegs: 5, lean: 15, straight: 0 };
export const starPoint = (kind) => { const a = STAR[kind] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return (u, v) => [STAR.x + STAR.arm * (u * c + v * s), STAR.y + STAR.arm * (u * s - v * c)]; };
export function stringStar(kind) {
  const at = starPoint(kind), n = STAR.pegs, quarters = [[1, 1], [-1, 1], [-1, -1], [1, -1]], pegs = Array.from({ length: n - 1 }, (_, k) => (k + 1) / n);
  const edge = `${path(quarters.flatMap(([p, q], i) => along(0, 1, 60, (t) => { const v = i % 2 ? 1 - t : t; return at(p * (1 - v) ** 2, q * v * v); })))} Z`;
  return goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + blob(edge.slice(0, -2), YELLOW.tint, 0.6) + goldLine("arm", `${path([at(-1, 0), at(1, 0)])} ${path([at(0, -1), at(0, 1)])}`, YELLOW.mid, 2.8) +
    quarters.map(([p, q]) => pegs.map((a) => goldLine("string", path([at(p * a, 0), at(0, q * (1 - a))]), YELLOW.mid, 2.8)).join("")).join("") + goldLine("curve", edge, YELLOW.line, 3.6) + pegs.flatMap((a) => [at(a, 0), at(-a, 0), at(0, a), at(0, -a)]).concat([at(0, 0)]).map((q) => pin(q)).join("");
}

/* "Can we use the tilted square to show growth" (user, 2026-12-27): the Pythagoras tree, a famous picture. Every square carries a right triangle on its top with a
   smaller tilted square on each short side, and so on. It shows both growths the user once asked for in one picture: the number of squares doubles at every step
   (1, 2, 4, 8, 16: exponential), and every step adds the same area as the trunk, because the two small squares always add up to the big one (linear).
   It stacks up from the bottom and nothing turns. lean = the 3, 4, 5 triangle; even = two equal sides. One soft fill, all yellow, dots where the triangles
   point. The trunk stands right of the words, and no branch touches the words. Doubling diamonds were undone by the user earlier; nested tilted squares are the
   Geometry tile. Passed over: a tilted square inside every L (crowded, covers the words). Used by calculus-tree.html. */
export const TREE = { steps: 5, lean: { x: 116, y: 172, side: 50, turn: Math.atan2(4, 3) }, even: { x: 106, y: 174, side: 48, turn: Math.PI / 4 } };
export function treeSquares({ x, y, side, turn }, steps = TREE.steps) {
  const out = [], grow = (a, b, step) => {
    if (step >= steps) return;
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]], d = [a[0] + dy, a[1] - dx], c = [b[0] + dy, b[1] - dx], k = Math.cos(turn), s = Math.sin(turn), tip = [d[0] + k * (dx * k + dy * s), d[1] + k * (dy * k - dx * s)];
    out.push({ step, corners: [a, b, c, d], tip }); grow(d, tip, step + 1); grow(tip, c, step + 1);
  };
  grow([x - side / 2, y], [x + side / 2, y], 0);
  return out;
}
export function growthTree(kind) {
  const all = treeSquares(TREE[kind]).sort((a, b) => b.step - a.step), wide = [3.6, 3.5, 3.2, 2.8, 2.4];
  return goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"') + all.map(({ corners }) => blob(path(corners), YELLOW.tint, 0.6)).join("") + all.map(({ corners, step }) => goldLine("square", `${path(corners)} Z`, YELLOW.line, wide[step])).join("") +
    all.filter(({ step }) => step < 3).map(({ tip, step }) => pin(tip, [4.4, 3.8, 3.2][step])).join("");
}

/* "Can we use vector and integral" (user, 2026-12-27). Two pictures with both, built like the other tiles (one big shape, a repeated step, solid lines, dots):
   kepler = Kepler's equal areas, the famous picture Newton explained with calculus. A planet goes round the sun (big dot). The arrows from the
   sun point at it at even times (vectors), the arrow on the planet is its speed (a vector too, the derivative of its place), and every slice it sweeps has the same area (an integral), wide and short near
   the sun, long and thin far away. sum = small arrows joined tip to tail; the big arrow from start to end is all of them added up (the integral).
   The orbit leans so the words stay clear; nothing here is a swirl like Linear Algebra. Passed over: small loops in a big loop (crowded), arrows stacked on a wall
   (looks like a graph). Used by calculus-kepler.html. */
export const ORBIT = { x: 112, y: 88, long: 88, squash: 0.72, lean: 20, times: 8, speed: 30, planet: 7 };
export const orbitAt = (o = ORBIT) => {
  const wide = o.long * Math.sqrt(1 - o.squash ** 2), a = o.lean * Math.PI / 180, turn = (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)], put = (x, y) => turn(x, y).map((v, i) => v + [o.x, o.y][i]);
  const angle = (time) => { const m = 2 * Math.PI * time; let q = m; for (let i = 0; i < 80; i++) q -= (q - o.squash * Math.sin(q) - m) / (1 - o.squash * Math.cos(q)); return q; };
  return { sun: put(o.long * o.squash, 0), place: (time) => { const q = angle(time); return put(o.long * Math.cos(q), -wide * Math.sin(q)); }, speed: (time) => { const q = angle(time), k = o.speed / (o.long * (1 - o.squash * Math.cos(q))); return turn(-o.long * Math.sin(q) * k, -wide * Math.cos(q) * k); } };
};
const speedArrow = (name, a, b, color, width, size) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), wing = (s) => [b[0] - size * Math.cos(t + s), b[1] - size * Math.sin(t + s)]; return goldLine(name, `${path([a, b])} ${path([wing(0.55), b, wing(-0.55)])}`, color, width); };
export const TIPS = { start: [11, 123], count: 9, step: 29, from: 76, to: -76 };
export const tipPoints = () => { const pts = [TIPS.start]; for (let i = 0; i < TIPS.count; i++) { const t = (TIPS.from + (TIPS.to - TIPS.from) * i / (TIPS.count - 1)) * Math.PI / 180, q = pts[i]; pts.push([q[0] + TIPS.step * Math.cos(t), q[1] - TIPS.step * Math.sin(t)]); } return pts; };
export function vectorTile(kind) {
  const grid = goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"');
  if (kind === "sum") { const pts = tipPoints(), end = pts[pts.length - 1]; return grid + blob(path(pts), YELLOW.tint, 0.6) + speedArrow("total", pts[0], end, YELLOW.mid, 4, 11) + pts.slice(1).map((q, i) => speedArrow("vector", pts[i], q, YELLOW.line, 3.4, 8)).join("") + pts.slice(0, -1).map((q) => pin(q)).join(""); }
  const { sun, place, speed } = orbitAt(), n = ORBIT.times, times = Array.from({ length: n }, (_, k) => k / n), planet = place(ORBIT.planet / n), v = speed(ORBIT.planet / n);
  return grid + times.filter((_, k) => k % 2 === 0).map((t) => blob(path([sun, ...along(t, t + 1 / n, 40, place)]), YELLOW.tint, 0.65)).join("") + goldLine("orbit", `${path(along(0, 1, 240, place))} Z`, YELLOW.line, 3.6) +
    times.map((t, k) => k === ORBIT.planet ? goldLine("reach", path([sun, planet]), YELLOW.mid, 2.9) : speedArrow("reach", sun, place(t), YELLOW.mid, 2.9, 9)).join("") + speedArrow("speed", planet, [planet[0] + v[0], planet[1] + v[1]], YELLOW.line, 3.6, 10) + pin(planet, 5.5) + pin(sun, 7);
}

/* "Use this idea and compare it to our current calc cart design" (user, 2026-12-27, with their picture of the sine and cosine tile, plain and with a soft fill):
   the same graph drawn for the Calculus cartridge ("Heat Equation"). The cartridge shows y 48.7 to 151.3 of the 200 square, so it is wider and shorter than a
   tile: the waves keep the tile's exact shape (high / unit is the same), made smaller, and more of them show; nothing is squashed. The first dips sit right of
   the words, so the waves stay off them. Solid cosine, dashed sine, a dot at every peak, dip and middle crossing, a bigger dot where they are equal, all yellow
   and thin (the dark amber and the thick lines were turned down earlier). soft = fills every place where the sine is above the cosine.
   Used by calculus-cart.html. "Can you add arrow to the wave" (user, 2026-12-27): cartArrows = open arrowheads riding both waves like the Linear Algebra
   cartridge, one in every half wave, midway between two dots where the waves are apart (the big dots sit on the other midway spots); the one that would hide
   behind the corner label is left out. A short solid piece carries each arrow on the dashed wave. Used by calculus-cart-arrows.html. */
export const WAVE_CART = { middle: 88, high: 34, dip: 87, unit: 34 * RIGHT / ((WAVE.right - WAVE.left) * WAVE.high), top: 48.72, low: 151.28 };
export const cartX = (t) => WAVE_CART.dip + (t - Math.PI) * WAVE_CART.unit;
export const cartY = (v) => WAVE_CART.middle - v * WAVE_CART.high;
export const cartArrows = () => [["sin", Math.sin, Math.cos], ["cos", Math.cos, (t) => -Math.sin(t)]].flatMap(([name, g, slope]) => [-2, -1, 0, 1, 2, 3].map((k) => 3 * Math.PI / 4 + k * Math.PI)
  .map((t) => ({ name, t, at: [cartX(t), cartY(g(t))], turn: Math.atan2(-WAVE_CART.high * slope(t), WAVE_CART.unit) })).filter(({ at: [x, y] }) => x > 6 && x < RIGHT - 6 && !(x < 30 && y < 74)));
export function waveCart({ c2 }, soft = false, arrows = false) {
  const P = Math.PI, { top, low, unit } = WAVE_CART, first = P + (-4 - WAVE_CART.dip) / unit, last = P + (RIGHT + 4 - WAVE_CART.dip) / unit, put = (g) => (t) => [cartX(t), cartY(g(t))], wave = (g) => path(along(first, last, 300, put(g)));
  const spots = (g, from) => Array.from({ length: 12 }, (_, k) => from + (k - 4) * P / 2).filter((t) => cartX(t) > -4 && cartX(t) < RIGHT + 4).map((t) => put(g)(t)), equal = [-1, 0, 1, 2, 3].map((k) => P / 4 + k * P).filter((t) => cartX(t) > 0 && cartX(t) < RIGHT);
  let grid = ""; for (let k = -6; k < 12; k++) { const x = cartX(k * P / 3); if (x > 0 && x < RIGHT) grid += `M${f2(x)} ${top} V${low} `; } for (const v of [1, 0.5, -0.5, -1, -1.5]) grid += `M0 ${f2(cartY(v))} H${RIGHT} `;
  const fills = [-2, 0, 2].map((k) => [P / 4 + k * P, 5 * P / 4 + k * P]).filter(([a, b]) => cartX(b) > 0 && cartX(a) < RIGHT).map(([a, b]) => blob(`${path(along(a, b, 80, put(Math.sin)))} L${path(along(b, a, 80, put(Math.cos))).slice(1)}`, YELLOW.tint, 0.6)).join("");
  const heads = !arrows ? "" : cartArrows().map(({ name, t, at: [x, y], turn }) => { const g = Math[name], color = name === "cos" ? YELLOW.line : YELLOW.mid, tip = [x + 3 * Math.cos(turn), y + 3 * Math.sin(turn)], wing = (s) => [tip[0] - 6.6 * Math.cos(turn + s), tip[1] - 6.6 * Math.sin(turn + s)];
    return goldLine("arrow", `${path(along(t - 0.32, t + 0.12, 12, put(g)))} ${path([wing(0.6), tip, wing(-0.6)])}`, color, 2.8); }).join("");
  return `<path d="${grid.trim()}" fill="none" stroke="${c2}" stroke-opacity="0.16" stroke-width="0.8"/>` + (soft ? fills : "") + goldLine("middle", `M0 ${WAVE_CART.middle} H${RIGHT}`, YELLOW.mid, 1.2) +
    goldLine("sin", wave(Math.sin), YELLOW.mid, 2.3, ' stroke-dasharray="6 5.4"') + goldLine("cos", wave(Math.cos), YELLOW.line, 2.8) + heads + spots(Math.sin, 0).map(([x, y]) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="2.9" fill="${YELLOW.mid}"/>`).join("") + spots(Math.cos, 0).map((q) => pin(q, 2.9)).join("") + equal.map((t) => pin(put(Math.cos)(t), 3.7)).join("");
}

/* "Open up the calculus tile then draw different waves on it" (user, 2026-12-27), after the cartridge with arrows on the waves. Six waves in one style: solid
   wave, dashed helper line, one soft fill, arrows riding the wave, dots, all yellow and thin, off the words and the corner label.
   pair = their sine and cosine, as on the cartridge; grow = the hills get bigger; fade = they get smaller; cool = one wave getting flatter over time, which is
   what the heat equation does (each line is 0.7 of the one before); mix = two waves of nearly the same speed added together, swelling and shrinking; fast = the
   hills come quicker and quicker. For grow, fade and mix the dashed lines are how tall the wave can get. y is the height above the middle line, x across the tile.
   waveMarks finds the tops and dips (dots) and the middle crossings (an arrow on every third one, so they take turns going up and down; one on each was crowded). Used by calculus-tile-waves.html. */
export const TILE_WAVES = {
  grow: { middle: 94, tall: (x) => 13 * Math.exp(x / 118), wave(x) { return this.tall(x) * Math.sin((x - 4) / 7.4); }, helper: true },
  fade: { middle: 84, tall: (x) => 47 * Math.exp(-x / 150), wave(x) { return this.tall(x) * Math.cos((x - 26) / 7.4); }, helper: true },
  mix: { middle: 88, tall: (x) => 52 * Math.sin((x - 42) * Math.PI / 158), wave(x) { return this.tall(x) * Math.cos((x - 121) / 5.6); }, helper: true },
  fast: { middle: 88, tall: () => 46, wave: (x) => 46 * Math.sin(5.4e-4 * x * x), helper: false },
};
export const waveMarks = (g, from = 3, to = 197) => {
  const slope = (x) => (g(x + 1e-3) - g(x - 1e-3)) / 2e-3, zero = (h) => { const out = []; for (let x = from; x < to; x += 0.25) if (h(x) * h(x + 0.25) < 0) { let a = x, b = x + 0.25; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (h(a) * h(m) <= 0) b = m; else a = m; } out.push(a); } return out; };
  return { tops: zero(slope), crossings: zero(g), slope };
};
const rideArrow = ([x, y], turn, color, size = 7.5, width = 3.2) => { const tip = [x + size * 0.45 * Math.cos(turn), y + size * 0.45 * Math.sin(turn)], wing = (s) => [tip[0] - size * Math.cos(turn + s), tip[1] - size * Math.sin(turn + s)]; return goldLine("arrow", path([wing(0.6), tip, wing(-0.6)]), color, width); };
export function waveTile(kind) {
  const grid = goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"'), P = Math.PI, floor = (y) => goldLine("middle", `M0 ${y} H${RIGHT}`, YELLOW.mid, 1.6), quarter = (g, to = 6.9) => path(along(-0.95, to, 240, (t) => [waveX(t), waveY(g(t))]));
  if (kind === "pair" || kind === "cool") {
    const spot = (g, list, r = 4) => list.map((t) => `<circle cx="${f2(waveX(t))}" cy="${f2(waveY(g(t)))}" r="${r}" fill="${g === Math.sin ? YELLOW.mid : YELLOW.line}"/>`).join(""), ride = (g, slope, list, color) => list.map((t) => rideArrow([waveX(t), waveY(g(t))], Math.atan2(-WAVE.high * slope(t), RIGHT / (WAVE.right - WAVE.left)), color)).join("");
    if (kind === "pair") return grid + blob(`${path(along(P / 4, 5 * P / 4, 80, (t) => [waveX(t), waveY(Math.sin(t))]))} L${path(along(5 * P / 4, P / 4, 80, (t) => [waveX(t), waveY(Math.cos(t))])).slice(1)}`, YELLOW.tint, 0.6) + floor(WAVE.middle) + goldLine("sin", quarter(Math.sin), YELLOW.mid, 2.8, ' stroke-dasharray="8 7"') + goldLine("cos", quarter(Math.cos), YELLOW.line, 3.6) +
      ride(Math.sin, Math.cos, [3 * P / 4, 7 * P / 4], YELLOW.mid) + ride(Math.cos, (t) => -Math.sin(t), [3 * P / 4, 7 * P / 4], YELLOW.line) + spot(Math.sin, [0, P / 2, P, 3 * P / 2, 2 * P]) + spot(Math.cos, [P / 2, P, 3 * P / 2, 2 * P]) + spot(Math.cos, [P / 4, 5 * P / 4], 5);
    const sizes = [1, 0.7, 0.49, 0.343], layer = (k) => (t) => k * Math.cos(t), down = (t, a, b) => speedArrow("cooling", [waveX(t), waveY(a * Math.cos(t))], [waveX(t), waveY(b * Math.cos(t))], YELLOW.line, 3, 7);
    return grid + blob(`${quarter(layer(1))} L${f2(waveX(6.9))} ${WAVE.middle} L${f2(waveX(-0.95))} ${WAVE.middle}`, YELLOW.tint, 0.55) + floor(WAVE.middle) + sizes.slice(1).map((k) => goldLine("cooler", quarter(layer(k)), YELLOW.mid, 2.6)).join("") + goldLine("hot", quarter(layer(1)), YELLOW.line, 3.6) + [P, 2 * P].map((t) => down(t, 0.94, 0.4)).join("") + spot(layer(1), [P / 2, P, 3 * P / 2, 2 * P]);
  }
  const { middle, tall, helper } = TILE_WAVES[kind], g = (x) => TILE_WAVES[kind].wave(x), { tops, crossings, slope } = waveMarks(g), at = (h) => (x) => [x, middle - h(x)], line = path(along(-4, 204, 700, at(g)));
  return grid + blob(`${line} L204 ${middle} L-4 ${middle}`, YELLOW.tint, 0.6) + floor(middle) + (helper ? [1, -1].map((s) => goldLine("limit", path(along(-4, 204, 160, at((x) => s * Math.abs(tall(x))))), YELLOW.mid, 2.4, ' stroke-dasharray="7 6"')).join("") : "") + goldLine("wave", line, YELLOW.line, 3.6) +
    crossings.filter((x) => Math.abs(slope(x)) > 0.9).filter((_, k) => k % 3 === 1).map((x) => rideArrow(at(g)(x), Math.atan2(-slope(x), 1), YELLOW.line, 8.5)).join("") + tops.filter((x) => Math.abs(g(x)) > 9).map((x) => pin(at(g)(x), 3.8)).join("");
}

/* "Do arithmetic sequence" (user, 2026-12-27), after the six waves: the same amount is added every time. Yellow, thin, one soft fill, off the words.
   wave = a wave whose hills and dips are 1, 2, 3, 4... steps tall, with as many dots as steps, so the dashed lines around it are straight;
   stairs = a staircase of dots, 1, 2, 3, 4..., every stair the same step up; arches = half circles from one corner, each wider by the same step.
   Used by calculus-arithmetic.html. */
export const SAME_STEP = { wave: { x: -4, across: 30.5, middle: 98, step: 10, count: 8 }, stairs: { x: -3, across: 29, floor: 127, step: 14, count: 7 }, arches: { x: -14, floor: 127, step: 30, count: 7 } };
export function stepTile(kind) {
  const grid = goldGrid(YELLOW.line).replace('stroke-opacity="0.22"', 'stroke-opacity="0.15"'), dot = (x, y, r, color = YELLOW.line) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="${color}"/>`, from1 = (n) => Array.from({ length: n }, (_, k) => k + 1);
  if (kind === "wave") {
    const { x, across, middle, step, count } = SAME_STEP.wave, top = (k) => [x + k * across, middle + (k % 2 ? -1 : 1) * k * step], ease = (k) => along(0, 1, 40, (t) => [x + (k + t) * across, top(k)[1] + (top(k + 1)[1] - top(k)[1]) * (1 - Math.cos(Math.PI * t)) / 2]);
    const line = path(from1(count).flatMap((k) => ease(k - 1))), limit = (s) => goldLine("limit", `M${x} ${middle} L${x + count * across} ${f2(middle + s * count * step)}`, YELLOW.mid, 2.4, ' stroke-dasharray="7 6"');
    return grid + blob(`${line} L${x + count * across} ${middle} Z`, YELLOW.tint, 0.6) + goldLine("middle", `M0 ${middle} H${RIGHT}`, YELLOW.mid, 1.6) + limit(1) + limit(-1) + goldLine("wave", line, YELLOW.line, 3.6) +
      [2, 5].map((k) => { const a = top(k), b = top(k + 1); return rideArrow([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Math.atan2((b[1] - a[1]) * Math.PI / 2, across), YELLOW.line, 8.5); }).join("") + from1(count - 1).map((k) => from1(k).map((j) => dot(x + k * across, middle + (k % 2 ? -1 : 1) * j * step, j === k ? 3.8 : 2.2, j === k ? YELLOW.line : YELLOW.mid)).join("")).join("");
  }
  if (kind === "stairs") {
    const { x, across, floor, step, count } = SAME_STEP.stairs, line = `M${x} ${floor} ` + from1(count).map((k) => `V${floor - k * step} H${x + k * across}`).join(" ");
    return grid + blob(`${line} V${floor} Z`, YELLOW.tint, 0.6) + goldLine("floor", `M0 ${floor} H${RIGHT}`, YELLOW.mid, 2.6) + goldLine("stairs", line, YELLOW.line, 3.6) + from1(count).map((k) => from1(k).map((j) => dot(x + (k - 0.5) * across, floor - (j - 0.5) * step, 3, j === k ? YELLOW.line : YELLOW.mid)).join("")).join("");
  }
  const { x, floor, step, count } = SAME_STEP.arches, arch = (k) => `M${x} ${floor} A${k * step / 2} ${k * step / 2} 0 0 1 ${x + k * step} ${floor}`;
  return grid + from1(count).filter((k) => k % 2 === 0).map((k) => blob(`${arch(k)} H${x + (k - 1) * step} A${(k - 1) * step / 2} ${(k - 1) * step / 2} 0 0 0 ${x} ${floor}`, YELLOW.tint, 0.6)).join("") + goldLine("floor", `M0 ${floor} H${RIGHT}`, YELLOW.mid, 2.6) + from1(count).map((k) => goldLine("arch", arch(k), YELLOW.line, 3.4)).join("") + from1(count).map((k) => dot(x + k * step, floor, 4)).join("");
}

/* "Change the color of our current calc yellow to something less dirty" (user, 2026-12-27). The dirty part was the brown: the live frame fades to #e0962a and the
   words are #b0730f, both with gray in them. CLEAN = three yellows with no gray or brown at all: c1 to c2 is the frame, line/mid/tint the drawing, words the
   name and "Topic 03", deep the shadow. cleanTile recolors a finished drawing (YELLOW's colors), cleanWords the live words. Used by calculus-clean.html. */
export const CLEAN = {
  sunny: { c1: "#ffdc4a", c2: "#ffb700", deep: "190,130,0", line: "#ffb400", mid: "#ffca3a", tint: "#ffeb99", words: "#eb9c00" },
  lemon: { c1: "#ffe94d", c2: "#ffcc00", deep: "190,150,0", line: "#ffc800", mid: "#ffd840", tint: "#fff09a", words: "#f0ae00" },
  honey: { c1: "#ffd04a", c2: "#ffa200", deep: "190,115,0", line: "#ffa400", mid: "#ffbe40", tint: "#ffe39a", words: "#ee9000" },
  // honey was picked, then "could you dim calc yellow down a little" (user, 2026-12-27): the same honey, a bit softer and less bright; undone ("undo, make it brighter again"), then asked for again ("dim it down").
  // half, softer and softest are the steps around it, so the user can pick a number (calculus-dim.html): each step mixes in more white, never darker, so no brown
  soft: { c1: "#fbce58", c2: "#f7a722", deep: "180,110,5", line: "#f7a824", mid: "#fabf50", tint: "#fce4a4", back: "#fad388", words: "#e38d0a" },
  half: { c1: "#fdcf51", c2: "#fba511", deep: "185,112,3", line: "#fba612", mid: "#fdbf48", tint: "#fee49f", words: "#e98f05" },
  softer: { c1: "#f9d06a", c2: "#f5ae3c", deep: "172,110,20", line: "#f5af3e", mid: "#f8c466", tint: "#fce7b2", words: "#de9020" },
  softest: { c1: "#f7d47e", c2: "#f3b558", deep: "165,110,35", line: "#f3b65a", mid: "#f7ca7c", tint: "#fcebc2", words: "#d99236" },
};
/* "Can you make the yellow frame a little bit darker" (user, 2026-12-27): only the frame, the same two yellows a step deeper (no gray, so no brown); the drawing and the words keep CLEAN.soft.
   Used by calculus-two-waves.html and calculus-two-carts.html, not in the demo */
export const FRAME_DARKER = { ...CLEAN.soft, c1: "#f9c33c", c2: "#f39c12" };
/* "I want calc to be a more darker frame, pick a shade of yellow that will match its counterpart" (user, 2026-12-27), then "I want a golden amber honey color": nearly as strong against white as the other
   tiles' frames; #f0b208 to #dd8c00 starts to look brown, #fcae14 to #e27d00 is too close to Geometry's orange. On the website (data.js), so the draft pages that read the website's colors have it too */
export const FRAME_DEEP = { ...CLEAN.soft, c1: "#ffb722", c2: "#ea8600" };
/* "It looks orange, I want it to look yellow" (user, 2026-12-27), about FRAME_DEEP: the frame, the hill line and the words in a true golden yellow.
   Passed over: "go back to this shade of yellow", with a picture of CLEAN.soft (frame, words) and PAIR.ink (hill line), which are on the website again */
export const FRAME_YELLOW = { ...CLEAN.soft, c1: "#ffc800", c2: "#eeac00", line: ["#fdc21c", "#eba800"], words: "#dd9a00" };
export const cleanTile = (art, { line, mid, tint }) => art.replaceAll(YELLOW.mid, mid).replaceAll(YELLOW.line, line).replaceAll(YELLOW.tint, tint);
export const cleanWords = (cover, { words }, glow = "#fff") => cover.replaceAll("#b0730f", words).replaceAll("rgba(176,115,15,0.62)", words).replaceAll("#fff\"", `${glow}"`); // glow = the soft edge around the words: the color of what is behind them

/* "This is my idea for a new calc design, I want to build a wave out of blocks" (user, 2026-12-27), drawn in yellow on a screenshot of the empty tile. Read off their
   sketch (tile units): block edges at 23, 59, 93, 120, 152, 185 and tops at 126, 107, 89, 104, 67, 50, 64: up, up, down, then the same again higher. Tidied: every
   block is equally wide, and the second hill is the first one exactly 40 higher. The blocks run off the bottom, behind the words, as in the sketch.
   No grid behind them ("can you remove the grid").
   look = "lines" (the sketch), "both" (the sketch with backWave behind it), "fill" (the blocks softly filled) or "wave" (filled, with the wave they build drawn through the middle of every top).
   Used by calculus-tile-only.html and calculus-blocks.html. */
export const BLOCKS = { first: 23, wide: 32.4, tops: [126, 107, 89.5, 104.5, 67, 49.5, 64.5], before: 140, after: 27 };
export const blockTops = () => BLOCKS.tops.map((y, k) => [BLOCKS.first + (k - 0.5) * BLOCKS.wide, y]);
/* "In the background of 1 could you draw an opposite wave going the opposite direction" (user, 2026-12-27): the same blocks in reverse order, so it is high on the
   left and comes down to the right. It uses the same block edges, so every side lines up and the middle block is shared. Lighter, thinner and softly filled, drawn first
   (light lines alone and dashed lines were harder to read). */
export function backWave(color = CLEAN.soft) {
  const { first, wide } = BLOCKS, tops = [...BLOCKS.tops].reverse(), end = 176, left = (k) => first + (k - 1) * wide;
  const skyline = `M${f2(left(0))} ${tops[0]} ` + tops.map((y, k) => `V${y} H${f2(left(k + 1))}`).join(" "), sides = tops.slice(1).map((y, k) => `M${f2(left(k + 1))} ${Math.max(y, tops[k])} V${end}`).join(" ");
  return blob(`${skyline} V${end} H${f2(left(0))}`, color.tint, 0.5) + goldLine("back", skyline, color.back, 2.6) + goldLine("back-sides", sides, color.back, 2.6);
}
/* backWave was "not what I want" (user, 2026-12-27). Other ways to read "an opposite wave going the opposite direction", light lines only, no fill:
   hang = the same blocks upside down, hanging from the top; steps = blocks that go down whenever the front ones go up, and up when they go down;
   curve = a smooth wave, high on the left and coming down to the right. The numbers 196, 164 and 10 keep each one off the front blocks' tops. Used by calculus-opposite.html. */
export function oppositeWave(kind, color = CLEAN.soft) {
  const { first, wide, tops } = BLOCKS, left = (k) => first + (k - 1) * wide;
  if (kind === "curve") {
    const list = [27, ...[...tops].reverse(), 140].map((y, k) => [first + (k - 1.5) * wide, y - 10]), at = (i) => list[Math.min(Math.max(i, 0), list.length - 1)], lean = (i, s) => [list[i][0] + s * wide / 3, list[i][1] + s * (at(i + 1)[1] - at(i - 1)[1]) / 6], n = (v) => v.map(f2).join(" ");
    return goldLine("opposite", `M${n(list[0])} ` + list.slice(1).map((q, i) => `C${n(lean(i, 1))} ${n(lean(i + 1, -1))} ${n(q)}`).join(" "), color.back, 3.2);
  }
  const hang = kind === "hang", ys = tops.map((y) => (hang ? 196 : 164) - y), end = hang ? 24 : 176, near = hang ? Math.min : Math.max;
  return goldLine("opposite", `M${f2(left(0))} ${ys[0]} ` + ys.map((y, k) => `V${y} H${f2(left(k + 1))}`).join(" "), color.back, 2.8) + goldLine("opposite-sides", ys.slice(1).map((y, k) => `M${f2(left(k + 1))} ${near(y, ys[k])} V${end}`).join(" "), color.back, 2.8);
}
export function blockTile(look, color = CLEAN.soft) {
  const { first, wide, tops, before, after } = BLOCKS, end = 176, left = (k) => first + (k - 1) * wide, mids = blockTops();
  const skyline = `M${f2(left(0))} ${tops[0]} ` + tops.map((y, k) => `V${y} H${f2(left(k + 1))}`).join(" ");
  const sides = tops.slice(1).map((y, k) => `M${f2(left(k + 1))} ${Math.max(y, tops[k])} V${end}`).join(" "), fill = blob(`${skyline} V${end} H${f2(left(0))}`, color.tint, 0.6);
  const all = [[mids[0][0] - wide, before], ...mids, [mids.at(-1)[0] + wide, after]], n = (v) => v.map(f2).join(" "), at = (i) => all[Math.min(Math.max(i, 0), all.length - 1)], lean = (i, s) => [all[i][0] + s * wide / 3, all[i][1] + s * (at(i + 1)[1] - at(i - 1)[1]) / 6];
  const wave = `M${n(all[0])} ` + all.slice(1).map((p, i) => `C${n(lean(i, 1))} ${n(lean(i + 1, -1))} ${n(p)}`).join(" "), thin = look === "wave";
  if (look === "both") return backWave(color) + goldLine("sides", sides, color.line, 3.4) + goldLine("blocks", skyline, color.line, 3.4);
  return (look === "lines" ? "" : fill) + goldLine("sides", sides, thin ? color.mid : color.line, thin ? 2.6 : 3.4) + goldLine("blocks", skyline, thin ? color.mid : color.line, thin ? 2.6 : 3.4) +
    (thin ? goldLine("wave", wave, color.line, 3.6) + mids.filter(([x]) => x < RIGHT - 4).map(([x, y]) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="4" fill="${color.line}"/>`).join("") : "");
}

/* "This is my new rough sketch" (user, 2026-12-27), drawn on the empty tile after "let me draw it for you" (the opposite wave): five blocks going down to the right,
   each step down smaller than the last, then nothing. Read off the sketch (tile units): sides at 27, 56, 88, 130, 174 and tops at 57, 92, 111, 130, 138. Tidied: flat
   tops, every block 0.74 times as tall and 1.17 times as wide as the one before; the first top is moved from 57 to 64, just under the corner label it was drawn on.
   Lines only, no fill and no grid. even = the block edges of BLOCKS, so it can sit behind their first sketch. Used by calculus-tile-only.html and calculus-down.html. */
export const DOWN = { first: 27.4, wide: 28.4, wider: 1.17, top: 64, lower: 0.74, count: 5 };
export function downSteps(even = false) {
  const { first, wide, wider, top, lower, count } = DOWN; let x = even ? BLOCKS.first : first;
  return Array.from({ length: count }, (_, k) => { if (k) x += even ? BLOCKS.wide : wide * wider ** (k - 1); return [x, BOTTOM_EDGE - (BOTTOM_EDGE - top) * lower ** k]; }); // [right side, top] of each block
}
export function downTile(color = CLEAN.soft, behind = false) {
  const steps = downSteps(behind), line = (name, d) => goldLine(name, d, behind ? color.back : color.line, behind ? 2.8 : 3.4);
  return line("down", `M-6 ${f2(steps[0][1])} ` + steps.map(([x, y]) => `V${f2(y)} H${f2(x)}`).join(" ") + " V176") + line("down-sides", steps.slice(0, -1).map(([x], k) => `M${f2(x)} ${f2(steps[k + 1][1])} V176`).join(" ")) + (behind ? blockTile("lines", color) : "");
}

/* "Now look" (user, 2026-12-27): red blocks drawn over downTile, climbing to the right. Read off the drawing (tile units): left sides at 60, 88, 128, 161, right sides
   at 101, 135, 179, tops at 92, 68, 44, 28. Each one stands on the top of the one before, starting on the third going-down block; the last runs off the top.
   Tidied: every step up is the same, the left sides use the going-down blocks' own sides, each block reaches CLIMB.over past the next one's left side, and the
   right sides come down until they land on a going-down block. light = the climbing blocks in the lighter yellow, behind. Used by calculus-climb.html. */
export const CLIMB = { up: 23.7, over: 12 };
export function climbBlocks() {
  const down = downSteps(), [s2, s3, s4, s5] = down.slice(1).map((q) => q[0]), top = (k) => down[1][1] - k * CLIMB.up; // sides of blocks 2 to 5; the first climbing top is as high as block 2
  return [{ left: s2, right: s3 + CLIMB.over, from: down[2][1], top: top(0), to: down[3][1] }, { left: s3, right: s4 + CLIMB.over, from: top(0), top: top(1), to: down[4][1] },
    { left: s4, right: s5, from: top(1), top: top(2), to: down[4][1] }, { left: s5 - CLIMB.over, right: RIGHT + 6, from: top(2), top: top(3), to: top(3) }];
}
export function climbTile(color = CLEAN.soft, light = false) {
  const climb = climbBlocks().map(({ left, right, from, top, to }) => goldLine("climb", `M${f2(left)} ${f2(from)} V${f2(top)} H${f2(right)} V${f2(to)}`, light ? color.back : color.line, light ? 2.8 : 3.4)).join("");
  return climb + downTile(color);
}

/* "Refix my current block to make it more professional and give it the same color as the frame, or light" (user, 2026-12-27): climbTile again, on a few rules. Every
   block is NEAT.wide wide, the first side is the only line at the words and leaves a clean gap for them (NEAT.words), and the going-down blocks run off the right edge like the climbing ones run off the top.
   Each going-down block is NEAT.lower times as tall as the one before. The climbing blocks go up by the first step down, so their tops line up with blocks 2 and 1,
   and each is one and a half blocks wide, so its right side lands on the middle of a block (the third one lands on the frame).
   look = "frame" (the frame's own fade from c1 to c2, matched at every height; the frame reaches from y 26.7 to 173.3) or "light" (the same fade, 40% white).
   Used by calculus-tile-only.html and calculus-neat.html. */
export const NEAT = { first: 46, wide: 34, tall: 101, lower: 0.76, count: 6, line: 3.4, white: 0.4, words: [129, 165] };
export function neatBlocks() {
  const { first, wide, tall, lower, count } = NEAT, side = (k) => first + k * wide, top = (k) => BOTTOM_EDGE - tall * lower ** k, up = top(1) - top(0);
  const down = Array.from({ length: count }, (_, k) => ({ right: side(k), top: top(k) }));
  const climb = [0, 1, 2].map((k) => ({ left: side(k + 1), right: side(k + 2) + wide / 2, from: k ? top(1) - (k - 1) * up : top(2), top: top(1) - k * up, to: k < 2 ? top(k + 3) : null }));
  return { down, climb, last: { x: side(4), from: climb[2].top } }; // last = the climbing block that runs off the top
}
export function neatTile(look = "frame", color = CLEAN.soft) {
  const { down, climb, last } = neatBlocks(), white = look === "light" ? NEAT.white : 0, id = `neat-${look}-${++fadeCopies}`;
  const mix = (hex) => "#" + [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (255 - v) * white).toString(16).padStart(2, "0"); }).join("");
  const line = (name, d) => goldLine(name, d, `url(#${id})`, NEAT.line);
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="26.7" x2="0" y2="173.3"><stop offset="0" stop-color="${mix(color.c1)}"/><stop offset="1" stop-color="${mix(color.c2)}"/></linearGradient></defs>`
    + line("climb", climb.map((b) => `M${f2(b.left)} ${f2(b.from)} V${f2(b.top)} ` + (b.to ? `H${f2(b.right)} V${f2(b.to)}` : `H${RIGHT + 6}`)).join(" ") + ` M${f2(last.x)} ${f2(last.from)} V20`)
    + line("down", `M-6 ${f2(down[0].top)} ` + down.map((b) => `V${f2(b.top)} H${f2(Math.min(b.right, RIGHT + 6))}`).join(" "))
    + line("down-sides", down.slice(0, -1).map((b, k) => `M${f2(b.right)} ${f2(down[k + 1].top)} ` + (k ? "V176" : `V${NEAT.words[0]} M${f2(b.right)} ${NEAT.words[1]} V176`)).join(" "));
}

/* "Does my redraw make sense, red is background, yellow is the front, I need the block to be descending" (user, 2026-12-27), drawn on the empty tile: the area under a
   curve. Read off the drawing (tile units): front sides at 36, 64, 92, 116, 140, 167, 197 with tops at 44, 69, 91, 108, 120, 133, 141 and a falling curve through them;
   back sides at 92, 117, 140, 168 with tops at 78, 58, 39 and one at the very top, and a rising curve from x 83. Tidied: all blocks AREA.wide wide on the same sides; each
   front block is AREA.fall times as tall as the one before, each back block AREA.rise times; both curves are the real exponential curves through the middle of every top.
   The back is the frame's fade, lighter; its sides stop on the front blocks, and its curve starts where it meets the front one. The two sides at the words leave a gap,
   and the front starts at x 28, hidden behind the corner label.
   Used by calculus-tile-only.html and calculus-area.html. */
export const AREA = { first: 40, wide: 26.5, tall: 128.2, fall: 0.78, count: 7, back: 3, backTall: 91.1, rise: 1.2, words: [129, 165], front: [3.6, 2.8], behind: [3, 2.4], white: 0.45 };
let fadeCopies = 0; // every drawing gets its own fade: if two share a name and the first tile is hidden, the second one loses its color
const frameFade = (id, { c1, c2 }, white = 0) => {
  const mix = (hex) => "#" + [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (255 - v) * white).toString(16).padStart(2, "0"); }).join("");
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="26.7" x2="0" y2="173.3"><stop offset="0" stop-color="${mix(c1)}"/><stop offset="1" stop-color="${mix(c2)}"/></linearGradient>`;
};
export function areaBlocks() {
  const { first, wide, tall, fall, count, back, backTall, rise } = AREA, middle = (k) => first + (k - 0.5) * wide;
  const down = (x) => BOTTOM_EDGE - tall * fall ** ((x - middle(0)) / wide), up = (x) => BOTTOM_EDGE - backTall * rise ** ((x - middle(back)) / wide); // the two curves
  const blocks = (curve, from) => Array.from({ length: count - from }, (_, i) => ({ left: first + (from + i - 1) * wide, right: first + (from + i) * wide, middle: middle(from + i), top: curve(middle(from + i)) }));
  let a = first, b = middle(back); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (up(m) > down(m)) a = m; else b = m; } // where the curves meet
  return { front: blocks(down, 0), behind: blocks(up, back), down, up, meet: a };
}
export function areaTile(color = CLEAN.soft) {
  const { front, behind, down, up, meet } = areaBlocks(), { words, white } = AREA, copy = ++fadeCopies, near = `area-front-${copy}`, far = `area-behind-${copy}`, n = (v) => v.map(f2).join(" ");
  const curve = (f, from, to, parts = 8) => { // smooth pieces with the curve's own slope at every join
    const h = (to - from) / parts, at = (i) => from + i * h, slope = (x) => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
    return `M${n([from, f(from)])} ` + Array.from({ length: parts }, (_, i) => { const p = at(i), q = at(i + 1); return `C${n([p + h / 3, f(p) + slope(p) * h / 3])} ${n([q - h / 3, f(q) - slope(q) * h / 3])} ${n([q, f(q)])}`; }).join(" ");
  };
  const line = (name, d, id, width) => goldLine(name, d, `url(#${id})`, width), edge = (y) => Math.max(y, 20);
  const backBlocks = behind.map((b, k) => `M${f2(b.left)} ${f2(front[AREA.back - 1 + k].top)} V${f2(edge(b.top))} H${f2(k < behind.length - 1 ? b.right : RIGHT + 6)}`).join(" ");
  const frontTops = `M28 ${f2(front[0].top)} ` + front.map((b, k) => `V${f2(b.top)} H${f2(k < front.length - 1 ? b.right : RIGHT + 6)}`).join(" ");
  const frontSides = front.slice(0, -1).map((b, k) => `M${f2(b.right)} ${f2(front[k + 1].top)} ` + (b.right < 76 ? `V${words[0]} M${f2(b.right)} ${words[1]} V176` : "V176")).join(" ");
  return `<defs>${frameFade(near, color)}${frameFade(far, color, white)}</defs>`
    + line("behind", backBlocks, far, AREA.behind[1]) + line("rising", curve(up, meet, 176), far, AREA.behind[0])
    + line("front", frontTops, near, AREA.front[1]) + line("front-sides", frontSides, near, AREA.front[1]) + line("falling", curve(down, 28, RIGHT + 6), near, AREA.front[0]);
}

/* "Could you redraw calc's wave in the art too, look like this red wave" (user, 2026-12-27), with a picture of the area under a curve: a small hill, a dip, then a fast
   climb, softly filled from 0 to 2 with a line at 2. Read off the picture: hill 1.77 high at 0.6, dip 1.3 at 1.3, height 4 at 2. humpHeight is the cubic with its hill at 0.6
   and its dip at 1.3. All yellow, one soft fill, no letters, numbers or axes. It replaces the website's old wave (#cal-cover), so it is drawn once for each place:
   cart = the cartridge and the Lab's small ones (they show y 49 to 151), above their words; ghost = the big faded one, which starts as a point in its bottom left corner.
   left = where 0 is, wide = one step to the right, base = the floor, high = one step up, under = how far the fill goes on below the floor, fade = the frame's top and bottom. Used by the demo (index.html). */
export const HUMP = {
  cart: { left: -16, wide: 94, base: 151.28, high: 24.4, under: 6, fade: [47.4, 152.6], lines: [3, 2.2] },
  ghost: { left: 0, wide: 92, base: 214, high: 52, under: 0, fade: [14, 214], lines: [3.4, 2.6] },
};
export const humpHeight = (x) => 8.94 * (x ** 3 / 3 - 0.95 * x ** 2 + 0.78 * x);
export function humpWave(place = "cart", color = CLEAN.soft) {
  const { left, wide, base, high, under, fade, lines } = HUMP[place], id = `hump-${place}-${++fadeCopies}`, X = (x) => f2(left + x * wide), Y = (y) => f2(base - y * high);
  const lean = (x) => 8.94 * (x ** 2 - 1.9 * x + 0.78); // how steep it is
  const curve = (to) => `M${X(0)} ${Y(0)} C${X(to / 3)} ${Y(lean(0) * to / 3)} ${X(to * 2 / 3)} ${Y(humpHeight(to) - lean(to) * to / 3)} ${X(to)} ${Y(humpHeight(to))}`; // one piece is exact for a cubic
  const line = (name, d, width) => goldLine(name, d, `url(#${id})`, width);
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${fade[0]}" x2="0" y2="${fade[1]}"><stop offset="0" stop-color="${color.c1}"/><stop offset="1" stop-color="${color.c2}"/></linearGradient></defs>`
    + `<path data-line="area" d="${curve(2)} V${f2(base + under)} H${X(0)} Z" fill="url(#${id})" fill-opacity="0.24"/>` + line("area-end", `M${X(2)} ${Y(humpHeight(2))} V${f2(base + under)}`, lines[1]) + line("hump", curve(2.12), lines[0]);
}

/* "Can you change the rectangle block so it more neat" (user, 2026-12-27), about neatTile: its climbing blocks sat half a block off, which made a maze. Now everything is on
   the same TIDY.count columns, each a fifth of the tile (sides at 40, 80, 120, 160), and every climbing block stands exactly on a going-down one. The going-down blocks keep
   their sketch's shape (each TIDY.lower times as tall, so every step is smaller); the climbing ones go up by the first step, so they are level with blocks 2 and 1.
   Only one side meets the words and it stops above them. look = "same" (all in the frame's fade) "light" (the climbing blocks lighter, as the background),
   or "deep" and "deeper" (TIDY_DEPTH).
   Used by calculus-tile-only.html and calculus-tidy.html. */
export const TIDY = { count: 5, tall: 101, lower: 0.76, back: 2, words: 129, front: 3.4, behind: [3.4, 2.8], white: 0.45 };
export function tidyBlocks() {
  const { count, tall, lower, back } = TIDY, wide = RIGHT / count, down = Array.from({ length: count }, (_, k) => BOTTOM_EDGE - tall * lower ** k), step = down[1] - down[0];
  return { wide, down, up: Array.from({ length: count - back }, (_, i) => down[1] - i * step) }; // tops; the first climbing block is on column TIDY.back
}
/* "You need to make the front block more darker and back block more lighter" (user, 2026-12-27): front = the fade of the going-down blocks from top to bottom, deeper but
   still a pure yellow (nothing grey or brown in it), white = how much white is in the climbing ones. Before this it was the frame's own fade and 45%. */
export const TIDY_DEPTH = { deep: { front: { c1: "#f7a81a", c2: "#ea9000" }, white: 0.6 }, deeper: { front: { c1: "#f09a00", c2: "#dd8200" }, white: 0.7 } };
export function tidyTile(look = "same", color = CLEAN.soft) {
  const { wide, down, up } = tidyBlocks(), { count, back, words, front, behind } = TIDY, depth = TIDY_DEPTH[look], white = depth ? depth.white : TIDY.white, light = look !== "same", copy = ++fadeCopies, near = `tidy-${copy}`, far = `tidy-back-${copy}`;
  const x = (k) => (k < count ? f2(k * wide) : RIGHT + 6), climb = up.map((y, i) => `M${x(back + i)} ${f2(down[back + i - 1])} V${f2(y)} H${x(back + i + 1)}`).join(" ");
  const tops = `M-6 ${f2(down[0])} ` + down.map((y, k) => `V${f2(y)} H${x(k + 1)}`).join(" "), sides = down.slice(1).map((y, k) => `M${x(k + 1)} ${f2(y)} V${k ? 176 : words}`).join(" ");
  return `<defs>${frameFade(near, depth ? depth.front : color)}${frameFade(far, color, light ? white : 0)}</defs>` + goldLine("climb", climb, `url(#${far})`, behind[light ? 1 : 0]) + goldLine("down", tops, `url(#${near})`, front) + goldLine("down-sides", sides, `url(#${near})`, front);
}

/* "Never mind, we'll use the multivariable concept of surface and contour plot from 3D for calculus" (user, 2026-12-27), with a picture of a contour plot: a dip at the top
   left, a hill at the right, a saddle between them, and lines bending like arches below. Our own surface, not a copy: four soft bumps added up, each [x, y, wide, tall,
   how high] in tile units, minus = a dip. Every line joins points of the same height, and the heights are TOPO.step apart. Yellow only: deep in the dip, light on the hill.
   No axes, numbers or grid. contourTile = seen from above, surfaceTile = its dip and hill seen from the side, surfaceTile(SURFACE_MAP) = the same above its own contour map. Used by calculus-tile-only.html and calculus-contour.html. */
export const TOPO = { bumps: [[82, 66, 34, 32, -1], [160, 84, 34, 30, 1], [138, 240, 74, 78, -1.75], [-34, 92, 60, 40, 0.95]], step: 0.2, from: -0.9, to: 0.9, line: 3, deep: "#ea9000", light: "#fbcf5c" };
export const topoHeight = (x, y, bumps = TOPO.bumps) => bumps.reduce((sum, [cx, cy, w, h, up]) => sum + up * Math.exp(-(((x - cx) / w) ** 2) - ((y - cy) / h) ** 2), 0);
const topoSlope = (x, y, bumps = TOPO.bumps) => bumps.reduce(([a, b], [cx, cy, w, h, up]) => { const e = -2 * up * Math.exp(-(((x - cx) / w) ** 2) - ((y - cy) / h) ** 2); return [a + e * (x - cx) / w ** 2, b + e * (y - cy) / h ** 2]; }, [0, 0]);
const blend = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
/* all lines at one height: look at small squares, note where the height is crossed, join the crossings up, then move every point exactly onto the height */
export function topoLines(level, box = [-8, 22, 208, 178], bumps = TOPO.bumps, cell = 2) {
  const [x0, y0, x1, y1] = box, nx = Math.round((x1 - x0) / cell), ny = Math.round((y1 - y0) / cell), at = (i, j) => topoHeight(x0 + i * cell, y0 + j * cell, bumps) - level, cross = new Map(), links = new Map();
  const edge = (i, j, side) => { // side 0 = to the right of (i, j), 1 = down from it
    const key = `${i},${j},${side}`, a = at(i, j), b = side ? at(i, j + 1) : at(i + 1, j); if (a > 0 === b > 0) return null;
    if (!cross.has(key)) { const t = a / (a - b); cross.set(key, [x0 + (i + (side ? 0 : t)) * cell, y0 + (j + (side ? t : 0)) * cell]); } return key;
  };
  const join = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) links.set(p, [...(links.get(p) || []), q]); };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const [top, right, low, left] = [edge(i, j, 0), edge(i + 1, j, 1), edge(i, j + 1, 0), edge(i, j, 1)], hit = [top, right, low, left].filter(Boolean);
    if (hit.length === 2) join(...hit); else if (hit.length === 4) { const same = topoHeight(x0 + (i + 0.5) * cell, y0 + (j + 0.5) * cell, bumps) - level > 0 === at(i, j) > 0; if (same) { join(top, right); join(low, left); } else { join(top, left); join(right, low); } }
  }
  const settle = ([x, y]) => { for (let k = 0; k < 4; k++) { const [a, b] = topoSlope(x, y, bumps), d = (topoHeight(x, y, bumps) - level) / (a * a + b * b || 1); x -= d * a; y -= d * b; } return [x, y]; };
  const seen = new Set(), walk = (start) => { const list = []; let now = start; while (now && !seen.has(now)) { seen.add(now); list.push(cross.get(now)); now = links.get(now).find((k) => !seen.has(k)); } return list; };
  const ends = [...links.keys()].filter((k) => links.get(k).length === 1), out = [];
  for (const k of [...ends, ...links.keys()]) if (!seen.has(k)) { const closed = links.get(k).length === 2, raw = walk(k), every = Math.max(1, Math.round(raw.length / Math.max(6, Math.round(raw.length / 4)))); const pts = raw.filter((_, i) => i % every === 0 || (!closed && i === raw.length - 1)).map(settle); if (raw.length > 5) out.push({ closed, pts }); }
  return out;
}
const topoPath = ({ closed, pts }) => { // smooth pieces that leave every point along the line
  const list = closed ? [...pts, pts[0]] : pts, way = (p, toward) => { const [a, b] = topoSlope(...p), n = Math.hypot(a, b) || 1, s = (-b * toward[0] + a * toward[1]) >= 0 ? 1 : -1; return [-b / n * s, a / n * s]; };
  return `M${list[0].map(f2).join(" ")} ` + list.slice(1).map((q, i) => { const p = list[i], d = [q[0] - p[0], q[1] - p[1]], h = Math.hypot(...d) / 3, u = way(p, d), v = way(q, d); return `C${[p[0] + u[0] * h, p[1] + u[1] * h, q[0] - v[0] * h, q[1] - v[1] * h, ...q].map(f2).join(" ")}`; }).join(" ") + (closed ? "Z" : "");
};
export const topoLevels = () => Array.from({ length: Math.round((TOPO.to - TOPO.from) / TOPO.step) + 1 }, (_, k) => TOPO.from + k * TOPO.step);
const topoColor = (z) => blend(TOPO.deep, TOPO.light, Math.min(1, Math.max(0, (z - TOPO.from) / (TOPO.to - TOPO.from))));
export function contourTile() {
  return topoLevels().map((z) => topoLines(z).map((l) => goldLine("height", topoPath(l), topoColor(z), TOPO.line)).join("")).join("");
}
/* the dip and the hill alone, from the side: a net of small squares, the far ones first, so the near ones hide what is behind them. map = its contour map flat on the floor below */
export const SURFACE = { box: [36, 22, 206, 128], across: 14, deep: 9, turn: -0.42, size: 1.28, tilt: 0.4, lift: 39, line: 1.9, soft: 0.74, at: [108, 82], floor: 0 };
export const SURFACE_MAP = { across: 17, deep: 11, size: 0.84, tilt: 0.36, lift: 23, line: 1.4, at: [124, 63], floor: 50 };
export function surfaceTile(more = {}) {
  const { box: [x0, y0, x1, y1], across, deep, turn, size, tilt, lift, line, soft, at, floor } = { ...SURFACE, ...more }, bumps = TOPO.bumps.slice(0, 2), mid = [(x0 + x1) / 2, (y0 + y1) / 2], [c, s] = [Math.cos(turn), Math.sin(turn)];
  const flat = (x, y) => { const a = x - mid[0], b = y - mid[1]; return [at[0] + size * (a * c - b * s), size * (a * s + b * c)]; }; // turned, seen from above
  const net = [], place = (i, j) => { const x = x0 + i * (x1 - x0) / across, y = y0 + j * (y1 - y0) / deep, z = topoHeight(x, y, bumps), [a, b] = flat(x, y); return { x: a, far: b, y: at[1] + b * tilt - z * lift, z }; };
  for (let j = 0; j < deep; j++) for (let i = 0; i < across; i++) { const q = [place(i, j), place(i + 1, j), place(i + 1, j + 1), place(i, j + 1)]; net.push({ q, far: q.reduce((t, k) => t + k.far, 0), z: q.reduce((t, k) => t + k.z, 0) / 4 }); }
  net.sort((a, b) => a.far - b.far);
  let map = "";
  if (floor) {
    const down = ([x, y]) => { const [a, b] = flat(x, y); return [a, at[1] + floor + b * tilt]; }, corner = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(down);
    map = `<path d="M${corner.map((k) => k.map(f2).join(" ")).join(" L")} Z" fill="#fff" stroke="${CLEAN.soft.tint}" stroke-width="1.6" stroke-linejoin="round"/>`
      + [-0.8, -0.55, -0.3, -0.12, 0.12, 0.3, 0.55, 0.8].map((z) => topoLines(z, [x0, y0, x1, y1], bumps).map(({ closed, pts }) => goldLine("map", `M${pts.map((k) => down(k).map(f2).join(" ")).join(" L")}${closed ? " Z" : ""}`, topoColor(z), 1.8)).join("")).join("");
  }
  return map + net.map(({ q, z }) => `<path d="M${q.map((k) => `${f2(k.x)} ${f2(k.y)}`).join(" L")} Z" fill="${blend(topoColor(z), "#ffffff", soft)}" stroke="${topoColor(z)}" stroke-width="${line}" stroke-linejoin="round"/>`).join("");
}

/* "Go back to your block design, can you use vectors to build it" (user, 2026-12-27): tidyTile("deep") made of vectors. look =
   "steps": the steps are arrows, down in front and up behind, so only the direction that matters has an arrowhead;
   "tips": every edge is an arrow, joined tip to tail (across, down, across, down), too crowded, not shown to the user;
   "slant": one slanted arrow for each block, from its corner to the next one's, over thin blocks: across + down = the slanted arrow, and all of them are joined tip to tail.
   swap = "make it light in front and dark in back" (user, 2026-12-27): the going-down blocks light, the climbing ones deep and as thick as the front.
   An edge that runs off the tile has no arrowhead. Colors and columns as in TIDY and TIDY_DEPTH.deep. Used by calculus-tile-only.html and calculus-vector-blocks.html. */
export const VECTORS = { line: 3.4, back: 2.8, side: 3.4, backSide: 2.8, thin: 2.2, head: 8.5, half: 5, white: 0.5, front: 0.42 }; // white = how light the back is, front = how light the front is when swapped
const vectorLine = (name, [x1, y1], [x2, y2], paint, width) => { // a line with an arrowhead at its end; short ones get a smaller head
  const long = Math.hypot(x2 - x1, y2 - y1), [a, b] = [(x2 - x1) / long, (y2 - y1) / long], head = Math.min(VECTORS.head * width / VECTORS.line, long * 0.66), half = VECTORS.half * head / VECTORS.head, foot = [x2 - a * head, y2 - b * head];
  return goldLine(name, `M${f2(x1)} ${f2(y1)} L${f2(x2 - a * head * 0.7)} ${f2(y2 - b * head * 0.7)}`, paint, width) + `<path data-line="${name}-head" d="M${f2(x2)} ${f2(y2)} L${f2(foot[0] - b * half)} ${f2(foot[1] + a * half)} L${f2(foot[0] + b * half)} ${f2(foot[1] - a * half)} Z" fill="${paint}" stroke="${paint}" stroke-width="1" stroke-linejoin="round"/>`;
};
export function vectorBlocks(look = "steps", color = CLEAN.soft, swap = false) {
  const { wide, down, up } = tidyBlocks(), { count, back, words } = TIDY, { deep } = TIDY_DEPTH, { line, side, thin, white, front: light } = VECTORS, soft = swap ? line : VECTORS.back, backSide = swap ? side : VECTORS.backSide, copy = ++fadeCopies, near = `vector-${copy}`, far = `vector-back-${copy}`, pale = `vector-thin-${copy}`;
  const front = `url(#${near})`, behind = `url(#${far})`, x = (k) => k * wide, slant = look === "slant", edge = RIGHT + 6, out = [], step = down[1] - down[0];
  const across = (k, y, paint, width, name) => (k === count - 1 || look !== "tips" ? goldLine(name, `M${k ? x(k) : -6} ${f2(y)} H${k === count - 1 ? edge : x(k + 1)}`, paint, width) : vectorLine(name, [k ? x(k) : -6, y], [x(k + 1), y], paint, width));
  up.forEach((y, i) => { const k = back + i; // the climbing blocks, behind
    out.push(across(k, y, behind, slant ? thin : soft, "back-across"));
    if (i) out.push(slant ? goldLine("back-side", `M${x(k)} ${f2(down[k - 1])} V${f2(y)}`, behind, thin) : goldLine("back-side", `M${x(k)} ${f2(down[k - 1])} V${f2(up[i - 1])}`, behind, backSide) + vectorLine("back-up", [x(k), up[i - 1]], [x(k), y], behind, soft)); });
  if (slant) up.forEach((y, i) => out.push(vectorLine("back-slant", [x(back + i), y], [x(back + i + 1), y - step], behind, soft)));
  const paint = slant ? `url(#${pale})` : front;
  down.forEach((y, k) => { // the going-down blocks, in front
    out.push(across(k, y, paint, slant ? thin : line, "across")); if (!k) return;
    out.push(slant ? goldLine("side", `M${x(k)} ${f2(down[k - 1])} V${k === 1 ? words : 176}`, paint, thin) : goldLine("side", `M${x(k)} ${f2(y)} V${k === 1 ? words : 176}`, paint, side) + vectorLine("down", [x(k), down[k - 1]], [x(k), y], paint, line)); });
  if (slant) down.forEach((y, k) => out.push(k === count - 1 ? goldLine("slant", `M${x(k)} ${f2(y)} L${edge} ${f2(y + (BOTTOM_EDGE - y) * (1 - TIDY.lower) * (edge - x(k)) / wide)}`, front, line) : vectorLine("slant", [x(k), y], [x(k + 1), down[k + 1]], front, line)));
  return `<defs>${swap ? frameFade(near, color, light) + frameFade(far, deep.front) + frameFade(pale, color, light + 0.1) : frameFade(near, deep.front) + frameFade(far, color, white) + frameFade(pale, color, 0.08)}</defs>` + out.join("");
}

/* "The first block should start halfway through the badge and their edge should be more corner" (user, 2026-12-27; "more corner" = rounder), about vectorBlocks("slant"):
   the first top is at the middle of the corner label (it reaches from y 32.4 to 59) and runs behind it; every block is ROUND.lower times as tall as the one before, which gives the tops
   of the user's own sketch (44, 69, 91, 108, 120); the climbing ones start level with block 2 and go up ROUND.up each. The free top corner of every block is rounded.
   Dark in front, light behind. Then "not that rounded, also remove the arrows now": round went from 8 to 4 and arrows = false;
   arrows = true brings back one slanted arrow per block, joined tip to tail. Then "the arrow shouldn't cut through the block, it should connect them": arrows = "join",
   each arrow goes outside, from the top corner of one block to the top corner of the next; both paths start at the corner of block 2.
   Then "make the blocks as light as they were when we had the arrows on them": light = true (false = the darker yellow).
   Then "keep the lines thick and make them a little more square": thick = true (false = the thin lines from under the arrows) and round from 4 to 2.5.
   Then "can you shade them in with a light yellow for the first block": shade = "first" (only the first block) or "front" (all the going-down blocks), in ROUND.shade. Used by calculus-tile-only.html and calculus-round.html. */
export const ROUND = { first: (32.4 + 59) / 2, lower: 0.78, count: 5, back: 2, up: 17.5, round: 2.5, words: 129, behindLabel: 12, shade: "#fff0c4", climb: 0.22 }; // climb = how light the back arrows are, a little stronger than their blocks
export function roundBlocks() {
  const { first, lower, count, back, up } = ROUND, wide = RIGHT / count, down = Array.from({ length: count }, (_, k) => BOTTOM_EDGE - (BOTTOM_EDGE - first) * lower ** k);
  return { wide, down, up: Array.from({ length: count - back }, (_, i) => down[1] - i * up) };
}
export function roundTile(color = CLEAN.soft, { arrows = false, light = true, thick = !arrows, round: r = ROUND.round, shade = "" } = {}) {
  const { wide, down, up } = roundBlocks(), { count, back, words, lower, behindLabel } = ROUND, { deep } = TIDY_DEPTH, { line, back: soft, thin, white } = VECTORS, copy = ++fadeCopies;
  const near = `round-${copy}`, far = `round-back-${copy}`, pale = `round-thin-${copy}`, melt = `round-shade-${copy}`, climb = `round-climb-${copy}`, paint = (id) => `url(#${id})`, x = (k) => k * wide, edge = RIGHT + 6, last = count - 1, n = (...v) => v.map(f2).join(" "), bold = thick ? line : thin, boldBack = thick ? soft : thin, out = [];
  up.forEach((y, i) => { const k = back + i; out.push(goldLine("back-block", `M${n(x(k), down[k - 1] + r)} V${f2(y + r)} A${r} ${r} 0 0 1 ${n(x(k) + r, y)} H${k === last ? edge : f2(x(k + 1))}`, paint(far), boldBack)); }); // climbing, behind
  const chain = (name, stops, color, width) => stops.slice(1).forEach((to, i) => out.push(to[0] > RIGHT - 1 ? goldLine(name, `M${n(...stops[i])} L${n(...to)}`, color, width) : vectorLine(name, stops[i], to, color, width))); // arrows from stop to stop; one that leaves the tile has no head
  const beyond = (a, b, s = 1.2) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], tops = down.map((y, k) => [x(k + 1), y]), climbs = up.map((y, i) => [x(back + i), y]);
  if (arrows === "join") chain("back-slant", [...climbs, beyond(climbs.at(-1), [RIGHT, climbs.at(-1)[1] * 2 - climbs.at(-2)[1]])], paint(climb), soft);
  if (arrows === true) up.forEach((y, i) => { const from = [x(back + i), i ? up[i - 1] : down[back]], to = [x(back + i + 1), y]; // from the side of its own block to the side of the next; the first starts where the second front arrow ends
    out.push(back + i === last ? goldLine("back-slant", `M${n(...from)} L${n(edge, from[1] + (y - from[1]) * (edge - from[0]) / wide)}`, paint(climb), soft) : vectorLine("back-slant", from, to, paint(climb), soft)); });
  if (shade) down.slice(0, shade === "first" ? 1 : count).forEach((y, k) => out.push(`<path data-line="shade" d="M${n(k ? x(k) : -6, y)} H${k === last ? edge : `${f2(x(k + 1) - r)} A${r} ${r} 0 0 1 ${n(x(k + 1), y + r)}`} V176 H${k ? f2(x(k)) : -6} Z" fill="${shade === "first" ? paint(melt) : ROUND.shade}"/>`)); // alone, the first one melts away above the words, so its edge never cuts through them
  down.forEach((y, k) => out.push(goldLine("block", `M${n(k ? x(k) : behindLabel, y)} ` + (k === last ? `H${edge}` : `H${f2(x(k + 1) - r)} A${r} ${r} 0 0 1 ${n(x(k + 1), y + r)} V${k ? 176 : words}`), paint(arrows || light ? pale : near), bold))); // going down, in front
  if (arrows === "join") chain("slant", [...tops.slice(0, -1), beyond(tops.at(-2), tops.at(-1))], paint(near), line);
  if (arrows === true) down.forEach((y, k) => { const next = BOTTOM_EDGE - (BOTTOM_EDGE - y) * lower, t = k ? 0 : behindLabel / wide, from = [x(k + t), y + (next - y) * t]; // the first arrow starts behind the label
    out.push(k === last ? goldLine("slant", `M${n(...from)} L${n(edge, y + (next - y) * (edge - x(k)) / wide)}`, paint(near), line) : vectorLine("slant", from, [x(k + 1), next], paint(near), line)); });
  return `<defs>${frameFade(near, deep.front)}${frameFade(far, color, white)}${frameFade(climb, color, ROUND.climb)}${frameFade(pale, color, 0.08)}${shade === "first" ? `<linearGradient id="${melt}" gradientUnits="userSpaceOnUse" x1="0" y1="92" x2="0" y2="${words + 3}"><stop offset="0" stop-color="${ROUND.shade}"/><stop offset="1" stop-color="${ROUND.shade}" stop-opacity="0"/></linearGradient>` : ""}</defs>` + out.join("");
}

/* "How could we add detail without shading" (user, 2026-12-27; the shading above was passed over): roundTile with one kind of detail drawn on the same blocks.
   look = "dots": a solid dot with a white rim on the free top corner of every block, as on the Number Theory tile;
   "slices": thin lines cut the blocks into 1, 1, 2, 3 and 4 slices, thinner and thinner (the idea behind an integral);
   "echo": a thin second line inside every block.
   Nothing goes through the words: a line above them stops at ROUND.words. Used by calculus-detail.html. */
export const DETAIL = { dot: 4.1, backDot: 3.5, rim: 1.3, slices: [1, 1, 2, 3, 4], line: 1.5, gap: 6.5, badge: 62 };
export function roundDetail(look = "dots", color = CLEAN.soft) {
  const { wide, down, up } = roundBlocks(), { count, back, round: r, words } = ROUND, { dot, backDot, rim, slices, line, gap, badge } = DETAIL, copy = ++fadeCopies, near = `detail-${copy}`, far = `detail-back-${copy}`, front = `url(#${near})`, behind = `url(#${far})`, x = (k) => k * wide, edge = RIGHT + 6, last = count - 1, before = [], after = [];
  const spot = (cx, cy, size, paint, name) => `<circle data-line="${name}" cx="${f2(cx)}" cy="${f2(cy)}" r="${size}" fill="${paint}" stroke="#fff" stroke-width="${rim}"/>`;
  if (look === "dots") { up.forEach((y, i) => { if (i) before.push(spot(x(back + i), y, backDot, behind, "back-dot")); }); down.forEach((y, k) => { if (k < last) after.push(spot(x(k + 1), y, dot, front, "dot")); }); }
  if (look === "slices") down.forEach((y, k) => { for (let j = 1; j < slices[k]; j++) before.push(goldLine("slice", `M${n2(x(k) + j * wide / slices[k], y)} V176`, front, line)); });
  if (look === "echo") {
    up.forEach((y, i) => { const k = back + i, foot = down[k]; before.push(goldLine("back-echo", `M${n2(x(k) + gap, foot)} V${f2(y + gap + r)} A${r} ${r} 0 0 1 ${n2(x(k) + gap + r, y + gap)} ` + (k === last ? `H${edge}` : `H${f2(x(k + 1) - gap)} V${f2(foot)}`), behind, line)); });
    down.forEach((y, k) => { const foot = k < 2 ? words : 176, right = x(k + 1) - gap, top = y + gap;
      before.push(goldLine("echo", k ? `M${n2(x(k) + gap, foot)} V${f2(top)} ` + (k === last ? `H${edge}` : `H${f2(right - r)} A${r} ${r} 0 0 1 ${n2(right, top + r)} V${foot}`) : `M${n2(right, badge - 10)} V${foot}`, front, line)); });
  }
  return `<defs>${frameFade(near, color, look === "dots" ? 0 : 0.25)}${frameFade(far, color, look === "dots" ? 0.42 : 0.55)}</defs>` + before.join("") + roundTile(color) + after.join("");
}
const n2 = (a, b) => `${f2(a)} ${f2(b)}`;

/* "Could we use the idea of projectile motion and build blocks to show it" (user, 2026-12-27): a thrown ball's flight built out of blocks. Every column is one even step of time.
   The ball's height is a parabola (flightAt), and each block is as tall as fits under it: on the way up its left corner touches the flight, on the way down its right one, at the top
   both. So the steps shrink by the same amount each time (32, 24, 16, 8, then 8, 16, 24 down): that constant change is gravity, and nothing ever cuts through a block.
   look = "blocks" (only the blocks), "ball" (with the flight and the ball at every step) or "arrows" (an arrow from corner to corner, the ball's speed).
   Colors: the blocks as in roundTile, the flight in TIDY_DEPTH.deep. Used by calculus-tile-only.html and calculus-flight.html. */
export const FLIGHT = { count: 8, peak: 4, top: 44, pull: 4, round: 2.5, words: 129, block: 3.2, path: 3.4, ball: 4.6, rim: 1.4 };
export const flightAt = (x) => { const { count, peak, top, pull } = FLIGHT; return top + pull * (x * count / RIGHT - peak - 0.5) ** 2; };
export function flightBlocks() {
  const { count, peak } = FLIGHT, wide = RIGHT / count;
  return { wide, tops: Array.from({ length: count }, (_, k) => flightAt((k <= peak ? k : k + 1) * wide)), stops: Array.from({ length: count + 1 }, (_, k) => [k * wide, flightAt(k * wide)]) };
}
export function flightTile(look = "ball", color = CLEAN.soft) {
  const { count, peak, round: r, words, block, path, ball, rim } = FLIGHT, { wide, tops, stops } = flightBlocks(), copy = ++fadeCopies, near = `flight-${copy}`, pale = `flight-block-${copy}`, front = `url(#${near})`, light = `url(#${pale})`, x = (k) => k * wide, foot = (at) => (at < 80 ? words : 176), out = [];
  tops.forEach((y, k) => { const left = x(k), right = x(k + 1), up = k <= peak, down = k >= peak; // each block draws its top and its free side, so no line is drawn twice
    if (k === peak && look === "ball") return out.push(goldLine("block", `M${n2(left, foot(left))} V${f2(y)} M${n2(right, y)} V${foot(right)}`, light, block)); // the flight itself is the top of the highest block
    out.push(goldLine("block", (up && k ? `M${n2(left, foot(left))} V${f2(y + r)} A${r} ${r} 0 0 1 ${n2(left + r, y)}` : `M${n2(k ? left : -6, y)}`) + (down && k < count - 1 ? ` H${f2(right - r)} A${r} ${r} 0 0 1 ${n2(right, y + r)} V${foot(right)}` : ` H${k === count - 1 ? RIGHT + 6 : f2(right)}`), light, block)); });
  if (look === "ball") {
    const line = Array.from({ length: 107 }, (_, i) => -6 + i * 2).map((at) => n2(at, flightAt(at)));
    out.push(goldLine("flight", `M${line.join(" L")}`, front, path));
    stops.slice(1, -1).forEach(([cx, cy]) => out.push(`<circle data-line="ball" cx="${f2(cx)}" cy="${f2(cy)}" r="${ball}" fill="${front}" stroke="#fff" stroke-width="${rim}"/>`));
  }
  if (look === "arrows") stops.slice(1).forEach((to, i) => out.push(i === count - 1 ? goldLine("speed", `M${n2(...stops[i])} L${n2(...to)}`, front, path) : vectorLine("speed", stops[i], to, front, path)));
  return `<defs>${frameFade(near, TIDY_DEPTH.deep.front)}${frameFade(pale, color, look === "blocks" ? 0 : 0.12)}</defs>` + out.join("");
}

/* "Never mind, I want to build a sine wave and a cosine wave, build a single page for this" (user, 2026-12-27): one full turn of both waves across the tile, sine in front in the frame's
   own honey yellow ("make sure the block has the same honey yellow", it was deeper before; then "a little darker" = PAIR.ink), cosine behind in a lighter honey, with a dot at every eighth of a turn (not at the first one, it would touch the corner label). Starting the turn at the left edge keeps both waves above the words.
   look = "waves" (the smooth waves) or "blocks" (the same two waves built out of even blocks: every column is one block wide, its height read off the wave at the column's middle).
   "Use the blocks now, put that in" (user, 2026-12-27): the blocks are on the demo's Calculus tile, and with PAIR_CART on its cartridge. Used by calculus-two-waves.html and index.html. */
export const PAIR = { middle: 96, tall: 50, line: 3.4, back: 3, dot: 4.6, backDot: 4, rim: 1.4, dots: 8, columns: 16, round: 2, light: 0.2, label: 14, ink: { c1: "#f7b53c", c2: "#f0930e" }, backInk: CLEAN.soft }; // light = how much white is mixed into the back wave: 0.2 since "the cosine blocks seem a little faint, make them slightly opaque" (user, 2026-12-27), 0.38 before. ink = the front wave, "make the sine slightly more orange" (user, 2026-12-27), a small step from the frame's fade (CLEAN.soft). Just before: "I want the interior color for the design to match the frame gradient" (user, 2026-12-27): both waves have the frame's own fade, the back one mixed with some white (light). Before that a darker front, #f3a900 to #e59700, and backInk #f9bf3f to #f29e14 with light 0.25; // ink = the dark wave: "go back to that orange, just make it less orange", then "less orange" once more (user, 2026-12-27; the step before was #f0a000 to #df8c00), between the orange one (#ee9600 to #dc8000) and the golden yellow (#f7b500 to #eda400, "more yellow", taken back), backInk (mixed with a quarter white) = the cosine's: "make cosine a little darker and sine even more darker" (user, 2026-12-27). Before that one ink for both, #f8b22a to #ed9608, light 0.36, "a little darker" twice than the frame (#fbce58 to #f7a722; one step lighter: #f9bf3f to #f29e14, light 0.42; the first, deeper one was #f7a81a to #ea9000); // label = where the cosine starts, hidden behind the corner label
export const PAIR_CART = { middle: 89, tall: 33, floor: 151.28, below: 5, words: [0, 0, 0, 0] }; // the same waves a little lower, to fit the cartridge above its words
export const pairAt = (kind, x, { middle, tall, long = RIGHT } = PAIR) => middle - tall * Math[kind](x / long * 2 * Math.PI); // long = how wide one full turn is
/* the first colors, the ones in the user's screenshot ("open up this page and compare it to our original design"): deep honey in front, pale honey behind */
export const PAIR_FIRST = { ...PAIR, light: 0.42, ink: TIDY_DEPTH.deep.front, backInk: CLEAN.soft };
/* "Different variations of the sine and cosine wave, a little less blocky, still blocks", then "not softer, our blocks here are a lot and much smaller, I want slightly bigger ones"
   (user, 2026-12-27): the same square steps, fewer and bigger (16 across is the size in the demo). On calculus-bigger-blocks.html. twelve sits a little lower so its step stays clear of the corner label; label: 18 starts the cosine one step later, so nothing peeks out under it */
export const BIGGER = { now: PAIR_FIRST, fourteen: { ...PAIR_FIRST, columns: 14, label: 18 }, twelve: { ...PAIR_FIRST, columns: 12, middle: 97.5, tall: 48, label: 18 }, ten: { ...PAIR_FIRST, columns: 10 } };
/* "Can you make a slightly bigger version of our current one" (user, 2026-12-27): the very same picture, steps and all, 17% bigger, so the end of the turn runs off the right edge (at 15% the next step's side sat right on the edge and peeked out). On calculus-slightly-bigger.html */
const grow = 1.17;
export const PAIR_GROWN = { ...PAIR_FIRST, long: RIGHT * grow, tall: PAIR.tall * grow, line: PAIR.line * grow, back: PAIR.back * grow, round: PAIR.round * grow, label: 18 };
/* "I'll go with what I have now, but how do we shade it in" (user, 2026-12-27): the current picture, shaded in three ways. On calculus-shade-waves.html */
const SHADE = { c1: "#fff3c9", c2: "#ffebb0" }; // a clean light yellow: the waves' own honey mixed with white looked tan
export const PAIR_SHADED = { front: { ...PAIR, shade: "front" }, both: { ...PAIR, shade: "both" }, between: { ...PAIR, shade: "between" }, cosine: { ...PAIR, shade: "cosine", light: 0, label: -6 } }; // swapping the two colors, then the two waves' places, was tried and taken back ("I regret that immediately, go back to the original", user, 2026-12-27); label: -6 = the cosine starts at the left edge, so its blocks go up behind the corner label and come out past it ("don't just shade it in, add the block on top of it", "it's supposed to go past the badge", user, 2026-12-27; running it flat under the label was an error); light: 0 = "give the cosine the gradient of the frame" (user, 2026-12-27): the frame's own fade with no white mixed in; cosine = "remove the shading here and shade for cosine only" (user, 2026-12-27) Its shade in the cosine's own color was tried and taken back ("go back").
PAIR_SHADED.sine = { ...PAIR_SHADED.cosine, shade: "front" }; // "make a third tile, but this time the sine is shaded" (user, 2026-12-27): the same picture, only the shade is under the sine
/* "We're going to have to remove the shade, or make it a lattice, sort of dots, to keep the mostly white frame idea going" (user, 2026-12-27): fill = "dots" puts an even lattice of small dots
   under the shaded wave instead of the solid yellow. One dot in the middle of every block's column (gap = one block), and a dot too close to one of the two lines, or behind the words, is left out, so none is cut. Tighter lattices (half a block) looked too fine at the tile's real size.
   floor = the bottom edge of the tile or cartridge: the rows are counted up from it, so the last row is never cut by the frame; on the cartridge they go on below it (below = how many rows), for the big background picture. */
export const LATTICE = { gap: 12.5, start: 6.25, size: 1.9, clear: 4.8, floor: 169.52, below: 0, white: 0.1, words: [6, 128, 75, 166] };
const latticeDots = (under, lines, { gap, start, size, clear, floor, below, words: [left, top, right, bottom] }) => {
  const far = (x, y) => lines.every((line) => line.slice(1).every(([bx, by], i) => { const [ax, ay] = line[i], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - ax - t * dx, y - ay - t * dy) >= clear; }));
  let d = "";
  for (let x = start; x < RIGHT; x += gap) for (let y = floor - gap / 2 + below * gap; y > under(x); y -= gap) if (!(x > left && x < right && y > top && y < bottom) && far(x, y)) d += `M${n2(x - size, y)} a${size} ${size} 0 1 0 ${2 * size} 0 a${size} ${size} 0 1 0 ${-2 * size} 0 Z`; // one path with all the dots
  return d;
};
export function pairTile(look = "waves", color = CLEAN.soft, place = PAIR, detail = "") {
  const { label, line, back, dot, backDot, rim, dots, columns, round: r, light, long, shade, fill, ink, backInk } = { long: RIGHT, shade: "", fill: "solid", ...PAIR, ...place }, copy = ++fadeCopies, near = `pair-${copy}`, far = `pair-back-${copy}`, front = `url(#${near})`, behind = `url(#${far})`;
  const wave = (kind, whole) => "M" + Array.from({ length: 107 }, (_, i) => -6 + i * 2).filter((x) => whole || kind === "sin" || x >= label).map((x) => n2(x, pairAt(kind, x, place))).join(" L");
  const steps = (kind, whole) => { const wide = long / columns, first = whole || kind === "sin" ? 0 : Math.max(0, Math.floor(label / wide)), tops = Array.from({ length: Math.min(columns, Math.ceil((RIGHT + 6) / wide)) }, (_, k) => pairAt(kind, (k + 0.5) * wide, place)); // the tops of the blocks, joined by their sides, with softly rounded corners
    return tops.slice(1).reduce((d, y, k) => { if (k < first) return d; const from = tops[k], x = (k + 1) * wide, way = Math.sign(y - from), q = Math.min(r, Math.abs(y - from) / 2); return q < 0.05 ? d : `${d} H${f2(x - q)} Q${n2(x, from)} ${n2(x, from + way * q)} V${f2(y - way * q)} Q${n2(x, y)} ${n2(x + q, y)}`; }, `M${n2(whole || kind === "sin" ? -6 : label, tops[first])}`) + ` H${RIGHT + 6}`; };
  const path = look === "blocks" ? steps : wave, spots = (kind, size, paint) => look === "blocks" ? "" : Array.from({ length: dots - 2 }, (_, k) => (k + 2) * RIGHT / dots).map((x) => `<circle data-line="${kind}-dot" cx="${f2(x)}" cy="${f2(pairAt(kind, x, place))}" r="${size}" fill="${paint}" stroke="#fff" stroke-width="${rim}"/>`).join("");
  /* "how could we add more detail to the block": detail = "dots" (a dot on every second step), "full" (thin lines from the sine's steps to the middle line, so every step is a whole block) or "curve" (the smooth waves, thin, through the steps: messy, not shown) */
  const thin = `pair-thin-${copy}`, paint = `url(#${thin})`, wide = long / columns, mid = (k) => (k + 0.5) * wide, clear = (x, y) => x > 42 || y > 66, more = { behind: "", front: "" };
  if (detail === "dots") for (const [kind, size, tint, where] of [["cos", 3.7, behind, "behind"], ["sin", 4.2, front, "front"]]) for (let k = 1; k < columns; k += 2) { const x = mid(k), y = pairAt(kind, x, place); if (clear(x, y)) more[where] += `<circle data-line="${kind}-dot" cx="${f2(x)}" cy="${f2(y)}" r="${size}" fill="${tint}"/>`; } // no white rim: it would cut the short steps apart
  if (detail === "full") { for (let k = 1; k < columns; k++) { const a = pairAt("sin", mid(k - 1), place), b = pairAt("sin", mid(k), place), near = Math.abs(a - place.middle) < Math.abs(b - place.middle) ? a : b; if ((a - place.middle) * (b - place.middle) > 0) more.behind += goldLine("side", `M${n2(k * wide, near)} V${f2(place.middle)}`, paint, 1.5); } more.behind += goldLine("middle", `M-6 ${f2(place.middle)} H${RIGHT + 6}`, paint, 1.5); }
  if (detail === "curve") more.behind = goldLine("cos-curve", wave("cos"), behind, 1.5) + goldLine("sin-curve", wave("sin"), paint, 1.5);
  /* "how do we shade it in" (user, 2026-12-27): shade = "front" (under the sine), "both" (under each wave, the back one paler), "between" (the space between the two waves) or "cosine" (under the cosine only, all of it: also the corner above the sine by the label, "the cosine should have additional shading on the left side", user, 2026-12-27). Light yellow (SHADE), one flat shade each; the back wave's shade starts where the two waves first meet (an eighth of a turn), so nothing shows around the corner label */
  const area = (kind) => `${path(kind, true)} V180 H-6 Z`, tint = (name, d, paint, cut = "") => `<path data-shade="${name}" d="${d}" fill="${paint}" fill-rule="evenodd"${cut}/>`, meet = ` clip-path="url(#pair-meet-${copy})"`, soft = `pair-soft-${copy}`, softer = `pair-softer-${copy}`;
  const outline = (kind) => look === "blocks" ? Array.from({ length: columns }, (_, k) => pairAt(kind, mid(k), place)).flatMap((y, k) => [[k * wide, y], [(k + 1) * wide, y]]) : Array.from({ length: 101 }, (_, i) => [i * 2, pairAt(kind, i * 2, place)]);
  const under = (kind) => (x) => pairAt(kind, look === "blocks" ? mid(Math.min(columns - 1, Math.floor(x / wide))) : x, place), dotted = `pair-dots-${copy}`;
  const shades = !shade ? "" : fill === "dots" ? `<path data-shade="${shade === "cosine" ? "cos" : "sin"}" data-fill="dots" d="${latticeDots(under(shade === "cosine" ? "cos" : "sin"), [outline("sin"), outline("cos")], { ...LATTICE, ...place })}" fill="url(#${dotted})"/>` : shade === "cosine" ? tint("cos", area("cos"), `url(#${soft})`) : shade === "between" ? tint("between", `${area("sin")} ${area("cos")}`, `url(#${soft})`, meet) : (shade === "both" ? tint("cos", area("cos"), `url(#${softer})`, meet) : "") + tint("sin", area("sin"), `url(#${soft})`);
  return `<defs>${shade && fill === "dots" ? frameFade(dotted, CLEAN.soft, LATTICE.white) : shade ? frameFade(soft, SHADE) + frameFade(softer, SHADE, 0.55) + `<clipPath id="pair-meet-${copy}"><rect x="${f2(long / 8)}" y="0" width="${RIGHT}" height="200"/></clipPath>` : ""}${detail ? frameFade(thin, ink, 0.15) : ""}${frameFade(near, ink)}${frameFade(far, backInk, light)}</defs>` + shades + more.behind.replace(/<circle.*/, "") + goldLine("cos", path("cos"), behind, back) + spots("cos", backDot, behind) + (more.behind.match(/<circle.*/) || [""])[0] + goldLine("sin", path("sin"), front, line) + spots("sin", dot, front) + more.front;
}

/* "Could you make a blockier version of our original" (user, 2026-12-27): the website's own Calculus drawing (three smooth waves, soft fill under the big one) built out of the same blocks as
   PAIR. The heights are read off the original's own lines (paths = the "d" of its four paths: fill, big wave, top wave, low wave), at the middle of every block. On calculus-blocky-original.html.
   same = like the original, only the top wave a little higher, so the blocks of the two waves don't touch. clean = the same two waves slid five blocks to the left (they repeat every two thirds of the tile), so the
   words sit under the hill with no lines behind them, and without the faint low wave; the top wave starts behind the corner label (label) */
export const WEBSITE_WAVES = ["M-5 112.1 C-4.17 113.42 -1.67 117.37 0 120 C1.67 122.63 3.33 125.33 5 127.9 C6.67 130.47 8.33 133.03 10 135.4 C11.67 137.77 13.33 140.08 15 142.1 C16.67 144.12 18.33 145.95 20 147.5 C21.67 149.05 23.33 150.38 25 151.4 C26.67 152.42 28.33 153.18 30 153.6 C31.67 154.02 33.33 154.12 35 153.9 C36.67 153.68 38.33 153.12 40 152.3 C41.67 151.48 43.33 150.38 45 149 C46.67 147.62 48.33 145.87 50 144 C51.67 142.13 53.33 140.05 55 137.8 C56.67 135.55 58.33 133.02 60 130.5 C61.67 127.98 63.33 125.33 65 122.7 C66.67 120.07 68.33 117.32 70 114.7 C71.67 112.08 73.33 109.45 75 107 C76.67 104.55 78.33 102.15 80 100 C81.67 97.85 83.33 95.82 85 94.1 C86.67 92.38 88.33 90.9 90 89.7 C91.67 88.5 93.33 87.52 95 86.9 C96.67 86.28 98.33 86 100 86 C101.67 86 103.33 86.28 105 86.9 C106.67 87.52 108.33 88.5 110 89.7 C111.67 90.9 113.33 92.38 115 94.1 C116.67 95.82 118.33 97.85 120 100 C121.67 102.15 123.33 104.55 125 107 C126.67 109.45 128.33 112.08 130 114.7 C131.67 117.32 133.33 120.07 135 122.7 C136.67 125.33 138.33 127.98 140 130.5 C141.67 133.02 143.33 135.55 145 137.8 C146.67 140.05 148.33 142.13 150 144 C151.67 145.87 153.33 147.62 155 149 C156.67 150.38 158.33 151.48 160 152.3 C161.67 153.12 163.33 153.68 165 153.9 C166.67 154.12 168.33 154.02 170 153.6 C171.67 153.18 173.33 152.42 175 151.4 C176.67 150.38 178.33 149.05 180 147.5 C181.67 145.95 183.33 144.12 185 142.1 C186.67 140.08 188.33 137.77 190 135.4 C191.67 133.03 193.33 130.47 195 127.9 C196.67 125.33 198.33 122.63 200 120 C201.67 117.37 204.17 113.42 205 112.1 L205 200 L-5 200 Z","M-5 112.1 C-4.17 113.42 -1.67 117.37 0 120 C1.67 122.63 3.33 125.33 5 127.9 C6.67 130.47 8.33 133.03 10 135.4 C11.67 137.77 13.33 140.08 15 142.1 C16.67 144.12 18.33 145.95 20 147.5 C21.67 149.05 23.33 150.38 25 151.4 C26.67 152.42 28.33 153.18 30 153.6 C31.67 154.02 33.33 154.12 35 153.9 C36.67 153.68 38.33 153.12 40 152.3 C41.67 151.48 43.33 150.38 45 149 C46.67 147.62 48.33 145.87 50 144 C51.67 142.13 53.33 140.05 55 137.8 C56.67 135.55 58.33 133.02 60 130.5 C61.67 127.98 63.33 125.33 65 122.7 C66.67 120.07 68.33 117.32 70 114.7 C71.67 112.08 73.33 109.45 75 107 C76.67 104.55 78.33 102.15 80 100 C81.67 97.85 83.33 95.82 85 94.1 C86.67 92.38 88.33 90.9 90 89.7 C91.67 88.5 93.33 87.52 95 86.9 C96.67 86.28 98.33 86 100 86 C101.67 86 103.33 86.28 105 86.9 C106.67 87.52 108.33 88.5 110 89.7 C111.67 90.9 113.33 92.38 115 94.1 C116.67 95.82 118.33 97.85 120 100 C121.67 102.15 123.33 104.55 125 107 C126.67 109.45 128.33 112.08 130 114.7 C131.67 117.32 133.33 120.07 135 122.7 C136.67 125.33 138.33 127.98 140 130.5 C141.67 133.02 143.33 135.55 145 137.8 C146.67 140.05 148.33 142.13 150 144 C151.67 145.87 153.33 147.62 155 149 C156.67 150.38 158.33 151.48 160 152.3 C161.67 153.12 163.33 153.68 165 153.9 C166.67 154.12 168.33 154.02 170 153.6 C171.67 153.18 173.33 152.42 175 151.4 C176.67 150.38 178.33 149.05 180 147.5 C181.67 145.95 183.33 144.12 185 142.1 C186.67 140.08 188.33 137.77 190 135.4 C191.67 133.03 193.33 130.47 195 127.9 C196.67 125.33 198.33 122.63 200 120 C201.67 117.37 204.17 113.42 205 112.1","M-5 91.5 C-4.17 91.58 -1.67 92.05 0 92 C1.67 91.95 3.33 91.65 5 91.2 C6.67 90.75 8.33 90.12 10 89.3 C11.67 88.48 13.33 87.45 15 86.3 C16.67 85.15 18.33 83.82 20 82.4 C21.67 80.98 23.33 79.4 25 77.8 C26.67 76.2 28.33 74.5 30 72.8 C31.67 71.1 33.33 69.3 35 67.6 C36.67 65.9 38.33 64.2 40 62.6 C41.67 61 43.33 59.43 45 58 C46.67 56.57 48.33 55.18 50 54 C51.67 52.82 53.33 51.75 55 50.9 C56.67 50.05 58.33 49.38 60 48.9 C61.67 48.42 63.33 48.08 65 48 C66.67 47.92 68.33 48.08 70 48.4 C71.67 48.72 73.33 49.2 75 49.9 C76.67 50.6 78.33 51.55 80 52.6 C81.67 53.65 83.33 54.87 85 56.2 C86.67 57.53 88.33 59.05 90 60.6 C91.67 62.15 93.33 63.83 95 65.5 C96.67 67.17 98.33 68.88 100 70.6 C101.67 72.32 103.33 74.13 105 75.8 C106.67 77.47 108.33 79.1 110 80.6 C111.67 82.1 113.33 83.53 115 84.8 C116.67 86.07 118.33 87.23 120 88.2 C121.67 89.17 123.33 90 125 90.6 C126.67 91.2 128.33 91.58 130 91.8 C131.67 92.02 133.33 92.08 135 91.9 C136.67 91.72 138.33 91.28 140 90.7 C141.67 90.12 143.33 89.33 145 88.4 C146.67 87.47 148.33 86.35 150 85.1 C151.67 83.85 153.33 82.38 155 80.9 C156.67 79.42 158.33 77.83 160 76.2 C161.67 74.57 163.33 72.82 165 71.1 C166.67 69.38 168.33 67.58 170 65.9 C171.67 64.22 173.33 62.55 175 61 C176.67 59.45 178.33 57.95 180 56.6 C181.67 55.25 183.33 53.98 185 52.9 C186.67 51.82 188.33 50.83 190 50.1 C191.67 49.37 193.33 48.85 195 48.5 C196.67 48.15 198.33 47.95 200 48 C201.67 48.05 204.17 48.67 205 48.8","M-5 163.9 C-4.17 163.3 -1.67 161.53 0 160.3 C1.67 159.07 3.33 157.75 5 156.5 C6.67 155.25 8.33 153.98 10 152.8 C11.67 151.62 13.33 150.45 15 149.4 C16.67 148.35 18.33 147.37 20 146.5 C21.67 145.63 23.33 144.83 25 144.2 C26.67 143.57 28.33 143.07 30 142.7 C31.67 142.33 33.33 142.08 35 142 C36.67 141.92 38.33 141.98 40 142.2 C41.67 142.42 43.33 142.8 45 143.3 C46.67 143.8 48.33 144.45 50 145.2 C51.67 145.95 53.33 146.83 55 147.8 C56.67 148.77 58.33 149.88 60 151 C61.67 152.12 63.33 153.3 65 154.5 C66.67 155.7 68.33 156.95 70 158.2 C71.67 159.45 73.33 160.78 75 162 C76.67 163.22 78.33 164.4 80 165.5 C81.67 166.6 83.33 167.67 85 168.6 C86.67 169.53 88.33 170.38 90 171.1 C91.67 171.82 93.33 172.45 95 172.9 C96.67 173.35 98.33 173.63 100 173.8 C101.67 173.97 103.33 174.02 105 173.9 C106.67 173.78 108.33 173.5 110 173.1 C111.67 172.7 113.33 172.17 115 171.5 C116.67 170.83 118.33 170 120 169.1 C121.67 168.2 123.33 167.17 125 166.1 C126.67 165.03 128.33 163.88 130 162.7 C131.67 161.52 133.33 160.23 135 159 C136.67 157.77 138.33 156.53 140 155.3 C141.67 154.07 143.33 152.75 145 151.6 C146.67 150.45 148.33 149.38 150 148.4 C151.67 147.42 153.33 146.5 155 145.7 C156.67 144.9 158.33 144.15 160 143.6 C161.67 143.05 163.33 142.67 165 142.4 C166.67 142.13 168.33 141.98 170 142 C171.67 142.02 173.33 142.18 175 142.5 C176.67 142.82 178.33 143.32 180 143.9 C181.67 144.48 183.33 145.18 185 146 C186.67 146.82 188.33 147.78 190 148.8 C191.67 149.82 193.33 150.95 195 152.1 C196.67 153.25 198.33 154.47 200 155.7 C201.67 156.93 204.17 158.87 205 159.5"]; // the website's smooth waves (fill, big, top, low) until 2026-12-27, when Number 1 took their place there
export const ORIGINAL = { same: { slide: 0, lift: 5, low: 0.5, label: -6 }, clean: { slide: 5, lift: 8, low: 0, label: 14 } };
/* "How can we keep the white space idea like our other tiles" (user, 2026-12-27), after Number 1 went live with yellow under the whole wave: the same drawing with less yellow.
   fill: solid = live now, none = only the lines, dots = one dot per block, only inside the hill (the user's own lattice idea), fade = yellow at the top of the hill that melts into white before
   the words (fadeEnd = where it is all white). "Maybe the yellow shade should be in the middle of the tile" (user): middle = only the hill's own three steps, down to where they start,
   white all around, like Algebra's filled middle; closed = the same with a pale line along the bottom (base). Used by calculus-whiter.html */
export const WHITER = { none: { ...ORIGINAL.same, fill: "none" }, dots: { ...ORIGINAL.same, fill: "dots" }, fade: { ...ORIGINAL.same, fill: "fade" }, middle: { ...ORIGINAL.same, fill: "middle" }, closed: { ...ORIGINAL.same, fill: "middle", base: true } };
/* "Why don't we use more of a faint yellow for number 1's shade" (user, 2026-12-27), after "no nvm" to the yellow in the middle: Number 1 with the same shade everywhere it is now, only paler.
   faint = how much white is mixed in (0 = live now). Used by calculus-whiter.html */
export const FAINT = [0.35, 0.55, 0.75].map((faint) => ({ ...ORIGINAL.same, faint }));
export const FAINT_MIX = { ...ORIGINAL.same, faint: 0.65 }; // PICKED: "I want a mix of 2 and 3" (user, 2026-12-27), after "a mix of now and 2" (0.275); on the website and in the demo, with the frame back to CLEAN.soft ("make the frame lighter")
export function originalBlocks(paths, look = ORIGINAL.same) {
  const { columns, round, line, back } = PAIR, { slide, lift, low, label, fill = "solid", fadeEnd = 138, base = false, faint = 0 } = look, wide = RIGHT / columns, copy = ++fadeCopies, id = (name) => `orig-${name}-${copy}`, paint = (name) => `url(#${id(name)})`;
  const tops = (d) => { const n = d.match(/-?[\d.]+/g).map(Number), pts = [[n[0], n[1]]]; for (let i = 6; i < n.length; i += 6) pts.push([n[i], n[i + 1]]); // the points the curve goes through
    return Array.from({ length: columns }, (_, k) => { let x = (k + 0.5 + slide) * wide; if (x > RIGHT) x -= RIGHT * 2 / 3; const i = pts.findIndex((q) => q[0] >= x), [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }); };
  const steps = (d, up = 0, from0 = -6) => { const t = tops(d).map((y) => y - up), first = Math.max(0, Math.floor(from0 / wide)); return t.slice(1).reduce((s, y, k) => { if (k < first) return s; const from = t[k], x = (k + 1) * wide, way = Math.sign(y - from), q = Math.min(round, Math.abs(y - from) / 2);
    return q < 0.05 ? s : `${s} H${f2(x - q)} Q${n2(x, from)} ${n2(x, from + way * q)} V${f2(y - way * q)} Q${n2(x, y)} ${n2(x + q, y)}`; }, `M${n2(from0, t[first])}`) + ` H${RIGHT + 6}`; };
  const big = steps(paths[1]), top = steps(paths[2], lift, label), bottom = low ? steps(paths[3]) : "";
  const corners = (d, up = 0) => tops(d).flatMap((y, k) => [[k * wide, y - up], [(k + 1) * wide, y - up]]), hill = tops(paths[1]); // corners = the same steps as points, so the dots can keep off the lines
  const melt = `<linearGradient id="${id("soft")}" gradientUnits="userSpaceOnUse" x1="0" y1="${f2(Math.min(...hill))}" x2="0" y2="${fadeEnd}"><stop offset="0" stop-color="#ffe59a"/><stop offset="1" stop-color="#ffe59a" stop-opacity="0"/></linearGradient>`;
  const left = 5 * wide, right = 11 * wide; // the hill's steps are columns 6 to 11, standing on the step next to them
  const shade = fill === "none" ? "" : fill === "middle" ? `<path data-shade="big" d="M${n2(left, hill[4])}${hill.slice(5, 11).map((y, k) => ` V${f2(y)} H${f2(left + (k + 1) * wide)}`).join("")} V${f2(hill[4])} Z" fill="${paint("soft")}"/>${base ? goldLine("base", `M${n2(left, hill[4])} H${f2(right)}`, paint("top"), back) : ""}` : fill === "dots" ? `<path data-shade="big" data-fill="dots" d="${latticeDots((x) => x < 50 || x > 150 ? 200 : hill[Math.floor(x / wide)], [corners(paths[1]), corners(paths[2], lift), ...(low ? [corners(paths[3])] : [])], LATTICE)}" fill="${paint("soft")}"/>` : `<path data-shade="big" d="${big} V180 H-6 Z" fill="${paint("soft")}"/>`;
  return `<defs>${frameFade(id("big"), PAIR.ink)}${frameFade(id("top"), PAIR.backInk, PAIR.light)}${frameFade(id("low"), PAIR.backInk, low)}${fill === "solid" || fill === "middle" ? frameFade(id("soft"), SHADE, faint) : fill === "dots" ? frameFade(id("soft"), CLEAN.soft, LATTICE.white) : fill === "fade" ? melt : ""}</defs>${shade}` +
    (low ? goldLine("low", bottom, paint("low"), back) : "") + goldLine("top", top, paint("top"), back) + goldLine("big", big, paint("big"), line);
}

/* "Shift the sine and cosine around a little more, then generate me new waves, also their blocks should have a little bit more width" (user, 2026-12-27): 13 blocks across instead of 16.
   Everything is counted in blocks, so both waves always peak on a block or between two: turn = one full turn, start = where the sine starts to rise, front = the dark wave.
   On calculus-new-waves.html. A wave whose first block is hidden behind the corner label starts there, so nothing shows left of the label.
   left and more sit a little higher (middle, tall), so the light wave stays clear of the words */
export const NEW_WAVES = { right: { turn: 14, start: 1.5, front: "sin" }, left: { turn: 14, start: -1, front: "sin", middle: 91, tall: 45 }, swap: { turn: 12, start: 0.5, front: "cos" }, more: { turn: 10, start: 0.5, front: "sin", middle: 91, tall: 45 } };
export function newWaves(look, across = 13) {
  const { middle, tall, line, back, round, light, label, turn, start, front } = { ...PAIR, ...look }, wide = RIGHT / across, copy = ++fadeCopies, near = `new-${copy}`, far = `new-back-${copy}`;
  const steps = (kind) => { const tops = Array.from({ length: across }, (_, k) => middle - tall * Math[kind]((k + 0.5 - start) / turn * 2 * Math.PI));
    return tops.slice(1).reduce((d, y, k) => { const from = tops[k], x = (k + 1) * wide, way = Math.sign(y - from), q = Math.min(round, Math.abs(y - from) / 2);
      return q < 0.05 ? d : `${d} H${f2(x - q)} Q${n2(x, from)} ${n2(x, from + way * q)} V${f2(y - way * q)} Q${n2(x, y)} ${n2(x + q, y)}`; }, `M${n2(tops[0] < 59 ? Math.min(label, wide - round - 1) : -6, tops[0])}`) + ` H${RIGHT + 6}`; };
  const behind = front === "sin" ? "cos" : "sin";
  return `<defs>${frameFade(near, PAIR.ink)}${frameFade(far, PAIR.backInk, light)}</defs>` + goldLine(behind, steps(behind), `url(#${far})`, back) + goldLine(front, steps(front), `url(#${near})`, line);
}

/* "Make a block out of this" (user, 2026-12-27), with a screenshot of the sine and cosine tile (sineCosineTile): the solid dark cosine in front, the dashed light sine behind, a dot at every quarter
   turn, and (fill) the soft fill between the two from where they cross to where they cross again. No grid ("can you remove the grid", said about the blocks before). 13 wide blocks, as NEW_WAVES.swap.
   The dashes are the corners of the blocks: the gaps sit in the middle of every top and of every tall side, so the steps still read. On calculus-picture-blocks.html.
   Then "can you remove the dots and make them just blocks" (user, 2026-12-27) = just: no dots, no dashes, both waves solid */
export const DASHED_BLOCKS = { across: 13, turn: 12, start: 0.5, gap: 7, tallSide: 16, dot: 4.8, backDot: 4.3 };
export function dashedBlocks(fill = false, just = false) {
  const { middle, tall, line, back, round, light, label } = PAIR, { across, turn, start, gap, tallSide, dot, backDot } = DASHED_BLOCKS, wide = RIGHT / across, copy = ++fadeCopies, id = (name) => `pic-${name}-${copy}`, paint = (name) => `url(#${id(name)})`;
  const height = (kind, at) => middle - tall * Math[kind]((at - start) / turn * 2 * Math.PI), half = gap / 2;
  const steps = (kind, from0 = -6, dashed = false) => { const tops = Array.from({ length: across }, (_, k) => height(kind, k + 0.5)), top = (k) => dashed ? ` H${f2((k + 0.5) * wide - half)} M${n2((k + 0.5) * wide + half, tops[k])}` : "";
    return tops.slice(1).reduce((d, y, k) => { const from = tops[k], x = (k + 1) * wide, way = Math.sign(y - from), q = Math.min(round, Math.abs(y - from) / 2), mid = (from + y) / 2;
      return `${d} H${f2(x - q)} Q${n2(x, from)} ${n2(x, from + way * q)}${dashed && Math.abs(y - from) > tallSide ? ` V${f2(mid - way * half)} M${n2(x, mid + way * half)}` : ""} V${f2(y - way * q)} Q${n2(x, y)} ${n2(x + q, y)}${top(k + 1)}`; }, `M${n2(from0, tops[0])}${top(0)}`) + ` H${RIGHT + 6}`; };
  const dots = (kind, first, size, name) => just ? "" : [0, 1, 2, 3, 4].map((i) => start + first + i * turn / 4).filter((at) => at > 0 && at < across).map((at) => `<circle data-line="${kind}-dot" cx="${f2(at * wide)}" cy="${f2(height(kind, at))}" r="${size}" fill="${paint(name)}"/>`).join("");
  const meet = start + turn / 8, area = (kind) => `${steps(kind)} V180 H-6 Z`;
  return `<defs>${frameFade(id("front"), PAIR.ink)}${frameFade(id("back"), PAIR.backInk, light)}${fill ? frameFade(id("soft"), SHADE) + `<clipPath id="${id("meet")}"><rect x="${f2(meet * wide)}" y="0" width="${f2(turn / 2 * wide)}" height="200"/></clipPath>` : ""}</defs>` +
    (fill ? `<path data-shade="between" d="${area("sin")} ${area("cos")}" fill="${paint("soft")}" fill-rule="evenodd" clip-path="${paint("meet")}"/>` : "") +
    goldLine("sin", steps("sin", -6, !just), paint("back"), back) + dots("sin", 0, backDot, "back") + goldLine("cos", steps("cos", label - 2), paint("front"), line) + dots("cos", turn / 4, dot, "front");
}

/* "Just continue to generate different waves" (user, 2026-12-27): six more, 13 wide blocks each, in the frame's own fade. Every wave gives the height of a block from its middle u (0.5 to 12.5, in blocks);
   turns are 6, 8, 12 or 20 blocks, so the tops and bottoms stay even. front = the strong wave, back = the pale one. All stay clear of the corner label and the words. On calculus-more-waves.html */
const turnSin = (u, turn, start = 0.5) => Math.sin((u - start) / turn * 2 * Math.PI), turnCos = (u, turn, start = 0.5) => Math.cos((u - start) / turn * 2 * Math.PI);
const bump = (u) => 14 + 36 * Math.exp(-(((u - 6.5) / 3) ** 2)); // tallest in the middle of the tile
export const MORE_WAVES = {
  long: { front: (u) => 96 - 50 * turnSin(u, 20, 1.5), back: (u) => 96 - 50 * turnCos(u, 20, 1.5) },
  growing: { front: (u) => 92 - (10 + 3.3 * u) * turnSin(u, 8), back: (u) => 92 - (10 + 3.3 * u) * turnCos(u, 8) },
  fading: { front: (u) => 92 - (54 - 3.3 * u) * turnSin(u, 8, 1.5), back: (u) => 92 - (54 - 3.3 * u) * turnCos(u, 8, 1.5) },
  small: { front: (u) => 96 - 50 * turnSin(u, 12), back: (u) => 96 - 22 * turnCos(u, 6) },
  climbing: { front: (u) => 126 - 5.2 * u - 18 * turnSin(u, 6), back: (u) => 126 - 5.2 * u - 18 * turnCos(u, 6) },
  middle: { front: (u) => 96 - bump(u) * turnCos(u, 6, 6.5), back: (u) => 96 - bump(u) * turnSin(u, 6, 6.5) },
};
export function moreWaves({ front, back }, across = 13) {
  const wide = RIGHT / across, { line, back: thin, round, light, label, ink, backInk } = PAIR, copy = ++fadeCopies, near = `more-${copy}`, far = `more-back-${copy}`;
  const steps = (wave) => { const tops = Array.from({ length: across }, (_, k) => wave(k + 0.5));
    return tops.slice(1).reduce((d, y, k) => { const from = tops[k], x = (k + 1) * wide, way = Math.sign(y - from), q = Math.min(round, Math.abs(y - from) / 2);
      return q < 0.05 ? d : `${d} H${f2(x - q)} Q${n2(x, from)} ${n2(x, from + way * q)} V${f2(y - way * q)} Q${n2(x, y)} ${n2(x + q, y)}`; }, `M${n2(tops[0] < 59 ? label - 2 : -6, tops[0])}`) + ` H${RIGHT + 6}`; };
  return `<defs>${frameFade(near, ink)}${frameFade(far, backInk, light)}</defs>` + goldLine("back", steps(back), `url(#${far})`, thin) + goldLine("front", steps(front), `url(#${near})`, line);
}

/* "More cosine and sine waves" (user, 2026-12-27; MORE_WAVES above, with growing, fading and climbing ones, was not what they wanted): only real sine and cosine, always the same turn, height and middle,
   a quarter turn apart. turn and start count in blocks. For moreWaves; on calculus-more-waves.html */
const realPair = (turn, start, middle, tall, cosineInFront) => { const sine = (u) => middle - tall * turnSin(u, turn, start), cosine = (u) => middle - tall * turnCos(u, turn, start); return cosineInFront ? { front: cosine, back: sine } : { front: sine, back: cosine }; };
export const SINE_COSINE = {
  wide: realPair(16, 1.5, 96, 50), classic: realPair(12, 1.5, 96, 50), short: realPair(8, 1.5, 90, 48),
  many: realPair(6, 0.5, 84, 36), valley: realPair(10, 1.5, 96, 50, true), hill: realPair(12, 6.5, 82, 37, true),
};
