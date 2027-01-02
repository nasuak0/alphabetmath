/* DEMO ONLY: the Calculus tiles with wide bars. One drawing for two places: the draft pages and the demo's panel (calculus-picks.js).
   bars("valley" or "hill")                   page calculus-bars.html: "can you put this in the calc tweak please" (user, 2027-01-01)
   falling(with blocks or not)                page calculus-band-bars.html: "put both in the calc tweak" (user, the same day)
   growth("steady", "squares" or "doubling")  page calculus-growth-bars.html: "put these two in the calc tweak as well" (steady and squares)
   fourRows()                                 page calculus-bar-rows.html: "remake 4 rows using the block/bar idea" (user, the same day)
   The dark line uses the gradient #bar-line, the light line #bar-light and the soft blocks #band-soft; each place makes them itself (INK has all three).
   Nothing here changes the real app (zmath/). */
export const INK = `<defs><linearGradient id="bar-line" gradientUnits="userSpaceOnUse" x1="0" y1="46" x2="0" y2="150"><stop offset="0" stop-color="#f9b520"/><stop offset="1" stop-color="#ea9a00"/></linearGradient>
  <linearGradient id="bar-light" gradientUnits="userSpaceOnUse" x1="0" y1="46" x2="0" y2="150"><stop offset="0" stop-color="#ffc847"/><stop offset="1" stop-color="#f0a508"/></linearGradient>
  <linearGradient id="band-soft" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="150"><stop offset="0" stop-color="#fff0c6"/><stop offset="1" stop-color="#ffe6ae"/></linearGradient></defs>`;
const f2 = (v) => +v.toFixed(2);
/* Every bar has the same width. Its height comes from a real cubic, which is not drawn: lowest at u = 0, highest at u = 1.
   The lowest and the highest point are in the middle of a bar, so no two bars next to each other look the same. */
const BARS = 7, W = 200 / BARS, middle = (k) => (k + 0.5) * W;   // "make the width of the block bigger" (user, 2027-01-01): 7 bars, before 10
const S = (u) => 3 * u * u - 2 * u * u * u;
const shapes = {
  valley: (x) => 122 - 88 * S((x - middle(2)) / 150),
  hill: (x) => 120 - 72 * S((x - middle(1)) / (middle(5) - middle(1))),
};
/* "I like these two, could you make them more like the second image a little" (user, 2027-01-01). The second image is the tile with
   the yellow grid on calculus-tile-grid.html. From it: one joined line with round corners, its yellow, and its grid, also over the
   yellow. The wide bars stay, with thin lines between them. Not taken over: its two lighter lines.
   Before: loose tops 5.5 thick, and two more tiles with dashed bars. */
const LINE = 4, ROUND = 3;
const GRID_Y = { valley: 122, hill: 126.9 };   // where a grid line goes across: on the lowest bar, or between the tops, so no grid line runs right next to a top
/* "make this like the 4 rows, keep the design the same, I just want the 4 row design a little" (user, 2027-01-01): the yellow under the line
   is 4 repeating rows with white gaps, like the "4 rows" tile in the demo's panel (`echo` in calculus-picks.js): 8 thick, gaps of 10, each
   row whiter than the one before. Every row keeps the same distance to the line on all sides. The rows lie over the grid, and the grid shows the edges
   of the bars. Before: one yellow area, url(#cal-gold-soft), with the grid and thin darker bar lines (#f8cb66, 1.8) over it; with rows that looked busy. */
const ROWS = { count: 4, thick: 8, gap: 10, color: [255, 228, 168], fade: 0.75 };
const roundPath = (points, round) => points.map(([x, y], i, all) => {
  const [px, py] = all.at(i - 1), [nx, ny] = all[(i + 1) % all.length], a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y), r = Math.min(round, a / 2, b / 2);
  return `${i ? "L" : "M"}${f2(x + (px - x) / a * r)} ${f2(y + (py - y) / a * r)}Q${f2(x)} ${f2(y)} ${f2(x + (nx - x) / b * r)} ${f2(y + (ny - y) / b * r)}`;
}).join("") + "Z";
/* smallest = a step smaller than this is left out of the rows */
function rows(tops, smallest = 6) {
  const bars = tops.length, W = 200 / bars;
  const edge = (far) => { // the line's own shape, `far` away from it: in every bar the lowest top within reach, moved down
    const reach = tops.flatMap((y, k) => [{ from: k ? k * W - far : -40, to: k < bars - 1 ? (k + 1) * W + far : 240, y: y + far }]);
    const cuts = [...new Set([-10, 210, ...reach.flatMap((r) => [r.from, r.to])])].filter((x) => x >= -10 && x <= 210).sort((a, b) => a - b), parts = [];
    for (let i = 0; i < cuts.length - 1; i++) {
      const mid = (cuts[i] + cuts[i + 1]) / 2, y = Math.max(...reach.filter((r) => r.from < mid && mid < r.to).map((r) => r.y)), last = parts.at(-1);
      if (last && Math.abs(last.y - y) < smallest) last.y = Math.max(last.y, y); else parts.push({ x: cuts[i], y }); // no tiny steps: under the top of the hill they made a small bump
    }
    const points = parts.flatMap(({ x, y }, i) => (i ? [[x, parts[i - 1].y], [x, y]] : [[x, y]]));
    return [...points, [210, points.at(-1)[1]]];
  };
  return Array.from({ length: ROWS.count }, (_, i) => {
    const from = i * (ROWS.thick + ROWS.gap), white = i / (ROWS.count - 1) * ROWS.fade;
    return `<path data-row d="${roundPath([...edge(from), ...edge(from + ROWS.thick).reverse()], 2.5)}" fill="rgb(${ROWS.color.map((v) => Math.round(v + (255 - v) * white))})"/>`;
  }).join("");
}
/* one joined line with round corners over the bars */
function stepLine(tops, first = 0, from = -6) {
  const W = 200 / tops.length; let step = `M${from} ${tops[first]}`;
  tops.forEach((y, k) => {
    if (k < first) return;
    const next = tops[k + 1], x = f2((k + 1) * W); if (next === undefined) { step += `H206`; return; }
    const way = Math.sign(next - y), r = Math.min(ROUND, Math.abs(next - y) / 2);
    step += `H${f2(x - r)}Q${x} ${y} ${x} ${f2(y + way * r)}V${f2(next - way * r)}Q${x} ${next} ${f2(x + r)} ${next}`;
  });
  return step;
}
/* gridY = the height of one grid line, `behind` is drawn between the grid and the rows */
function drawing(tops, gridY, { behind = "", smallest } = {}) {
  let grid = ""; for (let k = 0; k <= BARS; k++) grid += `M${f2(k * W)} 20V180`;
  for (let y = gridY % W; y < 180; y += W) if (y > 20) grid += `M-6 ${f2(y)}H206`;
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/>
    <path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".42" stroke-width="1.1"/>${behind}
    ${rows(tops, smallest)}
    <path data-step d="${stepLine(tops)}" fill="none" stroke="url(#bar-line)" stroke-width="${LINE}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const count = (height) => Array.from({ length: BARS }, (_, k) => f2(height(k)));

export const bars = (shape) => drawing(count((k) => shapes[shape](middle(k))), GRID_Y[shape]);

/* A line that falls from the top left to the bottom right. Every bar is as high as a real sine wave at the middle of the bar: the hilltop is the middle
   of bar 2 and the valley the middle of bar 6. The wave is W times the square root of 2 high, so the bars half way up and down end exactly on a grid
   line. `blocks`: one soft block on top of the line for each bar. Heights checked with SymPy. */
export function falling(blocks) {
  const MIDDLE = 96, TALL = W * Math.SQRT2, BLOCK = 17, tops = count((k) => MIDDLE - TALL * Math.sin((k + 1) * Math.PI / 4));
  const side = (far) => tops.flatMap((y, k) => [[k ? k * W : -10, y - far], [k < BARS - 1 ? (k + 1) * W : 210, y - far]]);
  return drawing(tops, MIDDLE, { behind: blocks ? `<path d="${roundPath([...side(BLOCK), ...side(0).reverse()], 3)}" fill="url(#band-soft)"/>` : "" });
}

/* How much each kind of growth has added after k steps. All start at y 126, just above the words, in the bottom left corner like on the peg board.
   Steady: the flat squares on the board, the side grows by the same amount each time.
   Squares: the boxes inside those flat squares, 1, 4, 9, 16 and so on; each new L shape is bigger (3, 5, 7, 9, 11, 13 boxes).
   Doubling: every step up is twice as big as the one before, so it soon leaves the tile.
   grid = where the grid lines go across, so that no grid line runs right next to a top. */
const GROWTH = {
  steady: { height: (k) => k * W / 2, grid: 11.71 },
  squares: { height: (k) => ((k + 1) ** 2 - 1) * 84 / 48, grid: 20.1 },
  doubling: { height: (k) => (2 ** k - 1) * 4.5, grid: 17.8 },
};
export const growth = (kind) => drawing(count((k) => 126 - GROWTH[kind].height(k)), GROWTH[kind].grid, { smallest: 0.01 }); // its rows show every step, also the small ones

/* "Can you remake 4 rows using the block/bar idea, but remove the grid after" (user, 2027-01-01): the "4 rows" tile of the demo's panel (`evenRows` in
   calculus-picks.js) with our wide bars. The same two waves, the dark sine and the light cosine, and the same 4 rows under them, but 8 bars (before 16 blocks),
   lines as thick as on the other bar tiles, rounder corners and no grid. One bar is 45 degrees of a full turn, so there are only two sizes of steps
   (33.94 and 14.06), and the two waves have exactly the same height in bars 2 and 6: there they cross. The waves are in the middle of the tile, with the
   same space above and below. The light line starts behind the corner label, like on "4 rows". Heights from SymPy. */
export function fourRows() {
  const MIDDLE = 100, TALL = 48, tops = (kind) => Array.from({ length: 8 }, (_, k) => f2(MIDDLE - TALL * Math[kind](k * Math.PI / 4)));
  const dark = tops("sin"), light = tops("cos");
  const line = (d, ink, thick) => `<path data-step d="${d}" fill="none" stroke="url(#${ink})" stroke-width="${thick}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/>${rows([dark[0], ...light.slice(1)])}${line(stepLine(light, 0, 14), "bar-light", 3.6)}${line(stepLine(dark), "bar-line", LINE)}`;
}
