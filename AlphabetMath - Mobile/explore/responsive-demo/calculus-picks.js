/* DEMO ONLY: a small "Tweaks" panel that switches the Calculus tile.
   "From the first image I only want F and G, let's try putting these 2 and our four in our original image in the demo as a tweak" (user, 2026-12-27).
   First image = calculus-mixes.html with C to H, so F and G. Second image = the same page before that: Number 1, Sine and cosine, and C and D as they were there (before their top line was changed).
   R to W were added later the same day. It only changes what is inside #cal-tile-composed on this page: the tile on Menu and Library. The cartridge, the Lab and the real app (zmath/) stay as they are.
   The choice is remembered in this browser. Taken out of the demo on 2027-01-01 ("remove the calc tile tweak", user) and
   put back the same day ("bring back the calc tile tweak", user): index.html loads it. Since then it has "Current" in the short list and starts there,
   and in the demo its designs have the Amber gold colors of calculus-look.js. Draft pages (calculus-f-and-g, calculus-more-like-f-and-g,
   calculus-sine-and-cosine, calculus-your-idea) use its drawings too, in the older honey colors. */
/* the demo's golden copy of Number 1 (calculus-look.js); a draft page does not have it, so it gets the website's drawing and colors */
const GOLD = !!document.getElementById("cal-gold"), NUMBER_ONE = GOLD ? "#cal-gold" : "#cal-cover";
/* honey -> Amber gold, for the lines; the pale yellows inside stay */
const LINES = { "#f7b53c": "#f9b520", "#f0930e": "#ea9a00", "#fcd879": "#ffd163", "#f9b94e": "#f5b42c", "#fbce58": "#ffc847", "#f7a722": "#f0a508", "#eb9c14": "#e39a00", "#dc8604": "#d08600" };
const golden = (c) => (GOLD && LINES[c]) || c;
const BLOCKS = 16, KEY = "demo-calculus-tile-3", f = (v) => +v.toFixed(2);
/* the tops of the blocks, from 0 on: middle = how low the wave sits, tall = its height, turns = how many full waves */
const wave = (kind, middle, tall, turns = 1, blocks = BLOCKS) => Array.from({ length: blocks }, (_, k) => middle - tall * Math[kind]((k + 0.5) / blocks * turns * 2 * Math.PI));
/* the tops joined by their sides, with softly rounded corners, the same way as Number 1 */
const steps = (t, from = -6, first = 0, soft = 2) => t.slice(1).reduce((d, y, k) => {
  if (k < first) return d;
  const y0 = t[k], x = (k + 1) * 200 / t.length, way = Math.sign(y - y0), q = Math.min(soft, Math.abs(y - y0) / 2, 100 / t.length);
  return q < 0.05 ? d : `${d} H${f(x - q)} Q${f(x)} ${f(y0)} ${f(x)} ${f(y0 + way * q)} V${f(y - way * q)} Q${f(x)} ${f(y)} ${f(x + q)} ${f(y)}`;
}, `M${from} ${f(t[first])}`) + " H206";
const line = (d, paint, width) => `<path d="${d}" fill="none" stroke="url(#${paint})" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const light = (t) => line(steps(t, 14, 1), "pick-light", 3); // starts behind the corner label; running it to the left edge, with yellow in that corner, was tried and undone ("undo it", user, 2026-12-27)
const dark = (t) => line(steps(t), "pick-dark", 3.4);
const yellow = (t, soft) => `<path d="${steps(t, -6, 0, soft)} V180 H-6 Z" fill="#fff"/><path d="${steps(t, -6, 0, soft)} V180 H-6 Z" fill="url(#pick-soft)"/>`; // white first, so a wave behind it is hidden

const sin = wave("sin", 96, 50), cos = wave("cos", 96, 50), cut = cos.map((y, k) => (k < 2 ? Math.max(y, sin[k]) : y));
const low = wave("sin", 120.64, 33.04);
const apart = (turns, blocks) => { const front = wave("sin", 126, 30, turns, blocks); return yellow(front) + light(wave("cos", 66, 30, turns, blocks)) + dark(front); };
/* "Can you generate me more waves" (user, 2026-12-27): R to W. Like Number 1, F and G: two waves that never touch, plain yellow under the bottom one, nothing behind the words; the top wave has Number 1's
   darker color. low and high = the height of the bottom and top wave at x (0 to 200) */
const round = (x, long, shift = 0) => (x / long + shift) * 2 * Math.PI; // where x is on a wave that repeats every "long"
const zigzag = (a) => 2 / Math.PI * Math.asin(Math.sin(a)), flat = (a) => Math.max(-1, Math.min(1, 1.5 * Math.sin(a)));
const fin = (x) => { const far = (((x + 60) % 176) + 176) % 176; return far < 128 ? far / 64 - 1 : 1 - (far - 128) / 24; }; // climbs slowly for 128, then falls fast for 48
const two = (blocks, low, high) => {
  const at = (h) => Array.from({ length: blocks }, (_, k) => h((k + 0.5) * 200 / blocks)), front = at(low), back = at(high);
  return yellow(front) + line(back[0] < 59 ? steps(back, 8) : steps(back), "pick-top", 3) + dark(front);
};
/* "Can you build a block version of this idea I had" (user, 2026-12-27, with their own sketch: yellow blocks going down under a falling curve, red blocks climbing behind them). The two curves are the steps
   themselves now. The sizes are measured from the sketch: every falling block is 78% as tall as the one before (100% to 22% of the first), blocks 26.67 wide, and the climbing ones start where the third
   block stands and end just under the frame, each about 15% taller. Lines only, like the sketch; bars = also the thin sides of every block, which stop above the words */
const fallAndClimb = (bars) => {
  const FLOOR = 169.5, WIDE = 200 / 7.5, MEET = 2, sides = Array.from({ length: 7 }, (_, k) => (k + 0.5) * WIDE); // sides = where each block starts
  const fall = sides.map((_, k) => 126 * 0.78 ** k), up = (133.5 / fall[MEET]) ** (1 / (6 - MEET)), climb = sides.map((_, k) => fall[MEET] * up ** (k - MEET));
  const path = (tall, from, start) => sides.slice(from + 1).reduce((d, x, i) => {
    const y0 = FLOOR - tall[from + i], y = FLOOR - tall[from + i + 1], way = Math.sign(y - y0);
    return `${d} H${f(x - 2)} Q${f(x)} ${f(y0)} ${f(x)} ${f(y0 + way * 2)} V${f(y - way * 2)} Q${f(x)} ${f(y)} ${f(x + 2)} ${f(y)}`;
  }, `M${f(start)} ${f(FLOOR - tall[from])}`) + " H206";
  const thin = sides.slice(1).map((x, i) => `M${f(x)} ${f(FLOOR - (i + 1 > MEET ? climb : fall)[i + 1])} V${x < 75 ? 127 : 176}`).join(" ");
  return (bars ? line(thin, "pick-side", 1.8) : "") + line(path(climb, MEET, sides[MEET] + 6), "pick-light", 3) + line(path(fall, 0, 18), "pick-dark", 3.4); // the first step starts behind the corner label
};
/* Number 1, copied from the website's own drawing, with two of its lines in another color (user, 2026-12-27):
   top = "make the top wave even darker, I want it to match cosine": it was already darker than the lighter wave (the cosine), so it has the color of the darker wave, faded over its own height
         so it looks the same: both average #f4a526
   low = the faint wave under the yellow: "delete it", then "bring back the faint line, make it slightly more faint": a third of the way from its old color (#fde7ac to #fbd391) to the yellow behind it */
const RECOLOR = { top: "url(#pick-top)", low: "url(#pick-low)" };
const numberOne = [...document.querySelectorAll(NUMBER_ONE + " > path")].map((p) => {
  const copy = p.cloneNode(), paint = RECOLOR[p.dataset.line];
  if (paint) copy.setAttribute("stroke", paint);
  return copy.outerHTML;
}).join("");
const cosine = (blocks, soft) => { // the Cosine tile with any number of blocks and any softness of the corners
  const s = wave("sin", 96, 50, 1, blocks), c = wave("cos", 96, 50, 1, blocks);
  return yellow(c, soft) + line(steps(s, -6, 0, soft), "pick-light", 3) + line(steps(c, 8, 0, soft), "pick-deep", 3.4);
};
/* "can you change the yellow shade of sine and cosine, something that would allow it to be vibrant yet still respect the white motif", then "look at all our other tiles, notice they have white space" (user,
   2026-12-27): on the other tiles the inside is white and the color is in the lines, with a small patch of fill at most. So the yellow is only between the wave and the middle of the tile (y 96, the waves'
   own middle: the real "area under a curve"), in a clean yellow instead of cream. Before: down to the bottom, #fffbe8 to #ffe070, and before that `<g opacity=".6">${yellow(...)}</g>` */
const sunny = (t) => `<path d="${steps(t)} V96 H-6 Z" fill="url(#pick-sunny)"/>`;
/* "can you draw a grid for calc too" (user, 2026-12-27): a faint grid like Geometry, Number Theory, Probability and Analysis have (lines 1 thick, the tile's own color, see-through), over the yellow and
   behind the waves. True squares of 25: two blocks wide, with lines on the waves' tops, middle and valleys (y 46, 96, 146). Yellow is a pale color, so it is a bit stronger than the others' 10% */
const grid = `<path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `M${k * 25} 20 V180`).join(" ")} ${[21, 46, 71, 96, 121, 146, 171].map((y) => `M-6 ${y} H206`).join(" ")}" fill="none" stroke="#f9b52e" stroke-opacity=".26" stroke-width="1"/>`;
/* "can you make the yellow shade be a mix between the cos and sin colors" (user, 2026-12-27): pick-mix is the honey halfway between the two lines' colors, but brighter: at full strength (#fac75b to #f5a62e)
   the sine nearly vanished in it, and mixed with white it looked tan. Before: pick-sunny */
const valley = (t) => `<path d="${steps(t.map((y) => Math.max(y, 96)))} Z" fill="url(#pick-mix)"/>`; // everything above the middle line is flattened onto it, so only the valley is left
/* "give me fill + soft blocks, and then the deeper, and then the light honey block version, make a tweak and put them in the demo" (user, 2026-12-27, with a picture of my four test drawings): the same two
   waves (the cosine one step darker), a fill under the whole cosine down to the bottom, and one short block, 16 tall, with soft corners under each of its steps. Neighbours that touch are one shape, so
   their corners are round too; the top corners stay square, the wave covers them. The big version is calculus-white-in-shade.html */
const rounded = (points) => points.map(([x, y, most], i) => { // a closed shape through the points [x, y, how round this corner is]
  const [px, py] = points.at(i - 1), [nx, ny] = points[(i + 1) % points.length], before = Math.hypot(px - x, py - y), after = Math.hypot(nx - x, ny - y), r = Math.min(most, before / 2, after / 2);
  return `${i ? "L" : "M"}${f(x + ((px - x) * r) / before)} ${f(y + ((py - y) * r) / before)} Q${f(x)} ${f(y)} ${f(x + ((nx - x) * r) / after)} ${f(y + ((ny - y) * r) / after)}`;
}).join(" ") + " Z";
const softBlocks = (fill, blocks, white = false) => { // fill = null: no fill, white inside; white = the yellow turns white near the frame (see nearFrame)
  const TALL = 16, SOFT = 2.5, WIDE = 200 / BLOCKS, FIRST = 2, groups = []; // FIRST = the first two steps are behind the corner label
  cos.slice(FIRST).forEach((y, i) => { const last = groups.at(-1), step = { x: (i + FIRST) * WIDE, y }; last && Math.abs(last.at(-1).y - y) < TALL ? last.push(step) : groups.push([step]); });
  const edge = (group, down, soft) => [[group[0].x, group[0].y + down, soft],
    ...group.slice(1).flatMap((step, i) => (Math.abs(step.y - group[i].y) > 0.01 ? [[step.x, group[i].y + down, soft], [step.x, step.y + down, soft]] : [])),
    [group.at(-1).x + WIDE, group.at(-1).y + down, soft]];
  const masked = (mask, art) => (white ? `<g mask="url(#${mask})">${art}</g>` : art);
  return (fill ? masked("pick-near-frame", yellow(cut).replace("pick-soft", fill)) : "") + masked("pick-near-side", `<path d="${groups.map((g) => rounded([...edge(g, 0, 0), ...edge(g, TALL, SOFT).reverse()])).join(" ")}" fill="url(#${blocks})"/>`)
    + light(cos).replace("pick-light", "pick-cosine") + dark(sin);
};
/* "can you make the short block a repeating echo, so there's a gap, then another short block, then a gap and so forth" (user, 2026-12-27): rows of short steps under the waves with white gaps between them,
   each row a little whiter. Every row keeps the same distance to the wave on all sides, so the gaps are even; moving the same blocks straight down made a messy checkerboard */
const echo = (thick, gap, rows, paint = null, tops = cut, loops = false) => { // loops = the wave goes on past the frame, so the rows bend there too; tops = the steps that the rows follow; paint = the color of each row (a function), or a gradient for rows on yellow: they fade into the yellow behind them instead of into white
  const HONEY = [255, 228, 168], FADE = 0.75, N = tops.length, WIDE = 200 / N, xs = Array.from({ length: 441 }, (_, i) => i / 2 - 10); // FADE = how white the last row is
  const top = (x) => { const k = Math.floor(x / WIDE); return tops[loops ? ((k % N) + N) % N : Math.max(0, Math.min(N - 1, k))]; };
  const edge = (far) => { // the steps' own shape, "far" away from the wave: at every x the lowest step within reach, moved down
    const ys = xs.map((x) => { let y = 0; for (let u = -far; u <= far; u += 0.5) y = Math.max(y, top(x + 0.25 + u)); return y + far; });
    return [[xs[0], ys[0]], ...ys.flatMap((y, i) => (i && Math.abs(y - ys[i - 1]) > 0.01 ? [[xs[i], ys[i - 1]], [xs[i], y]] : [])), [xs.at(-1), ys.at(-1)]]
      .filter(([x, y], i, all) => !i || Math.hypot(x - all[i - 1][0], y - all[i - 1][1]) > 0.01); // a step exactly at the end gives the same point twice, and that broke the shape
  };
  return Array.from({ length: rows }, (_, i) => {
    const from = i * (thick + gap), white = i / (rows - 1) * FADE;
    const color = typeof paint === "function" ? paint(i) : paint ? `url(#${paint})" opacity="${f(1 - white)}` : `rgb(${HONEY.map((v) => Math.round(v + (255 - v) * white))})`;
    return `<path d="${rounded([...edge(from), ...edge(from + thick).reverse()].map(([x, y]) => [x, y, 2.5]))}" fill="${color}"/>`;
  }).join("");
};
/* "give me deeper, but as we get close to the edge of the frame I want it to transition to white" (user, 2026-12-27): masks, a soft-edged shape the yellow only shows inside of. Over the last 45 before the
   frame (left, right and bottom; the tile shows y 30.5 to 169.5) the fill goes smoothly to white. The blocks only fade on the right, where they run into the frame, so the ones at the bottom stay whole.
   A smooth fade, not steps: the stepped echo was undone */
const nearFrame = (id, x, wide, floor, blur) => `<filter id="${id}-blur" filterUnits="userSpaceOnUse" x="-80" y="-80" width="360" height="360"><feGaussianBlur stdDeviation="${blur}"/></filter>
  <mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="0" width="220" height="200"><rect x="${x}" y="-60" width="${wide}" height="${60 + floor}" rx="10" fill="#fff" filter="url(#${id}-blur)"/></mask>`;
/* "if we take the design idea and pattern of the 4 rows tile and the current tile and mix them together, it would match the design pattern of the other subjects" (user, 2026-12-29): the hill and the top wave of
   Number 1, with the repeating rows of "4 rows" inside the hill, so it is one shape nested in itself, like Algebra's rings and Number Theory's squares. 7 thick with gaps of 7 keeps every nested hill clean;
   8 with 10 left a sliver at the bottom, and lines instead of rows left thin spikes or looked empty. The 5th row is below the frame, it only sets how fast the rows get whiter */
const HILL = [129.78, 146.15, 153.68, 149.82, 135.98, 116.7, 98.53, 87.6, 87.6, 98.53, 116.7, 135.98, 149.82, 153.68, 146.15, 129.78]; // the tops of Number 1's hill, from #cal-cover
const websiteLine = (name) => document.querySelector(`${NUMBER_ONE} > path[data-line="${name}"]`)?.outerHTML ?? "";
/* "look at our other tile designs and create a calc tile using our block motif, to create something that matches the aesthetic" (user, 2026-12-29). What the other tiles share: bold lines (about 5), one shape
   that repeats and runs out of the frame, dark in the middle and lighter outside, full and hollow dots with a white ring, a faint grid, and white inside. So: our sine in blocks, repeated every 26.
   It is also a famous picture of calculus: "+ C", all the curves with the same slope at every x. Full dot = the highest point of a wave, hollow dot = the lowest.
   26 and 38 are chosen so that no dot is cut off by the frame (y 30.5 to 169.5); the one dot behind the words is left out */
const family = () => {
  const GAP = 26, TALL = 38, MIDDLE = 100, DARK = [243, 160, 24], PALE = [251, 215, 130], rows = [-3, -2, -1, 0, 1, 2, 3];
  const paint = (row) => `rgb(${DARK.map((v, i) => Math.round(v + (PALE[i] - v) * Math.abs(row) / 3))})`, tops = (row) => wave("sin", MIDDLE + row * GAP, TALL);
  const lines = `<path d="${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `M${k * 25} 20 V180`).join(" ")} ${[25, 50, 75, 100, 125, 150, 175].map((y) => `M-6 ${y} H206`).join(" ")}" fill="none" stroke="#f9b52e" stroke-opacity=".18" stroke-width="1"/>`;
  const full = (row) => { const y = f(Math.min(...tops(row))); return y > 35 && y < 130 ? `<circle cx="50" cy="${y}" r="5" fill="${paint(row)}" stroke="#fff" stroke-width="2"/>` : ""; };
  const hollow = (row) => { const y = f(Math.max(...tops(row))); return y > 35 && y < 165 ? `<circle cx="150" cy="${y}" r="6" fill="#fff"/><circle cx="150" cy="${y}" r="4" fill="#fff" stroke="${paint(row)}" stroke-width="2.2"/>` : ""; };
  return lines + rows.map((row) => `<path d="${steps(tops(row))}" fill="none" stroke="${paint(row)}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`).join("") + rows.map((row) => full(row) + hollow(row)).join("");
};
/* "a sine wave moved down (+C) I like the most, can you pair it with current and 4 rows as our speculative calculus designs" (user, 2026-12-29): the first test drawing of the family, exactly as they saw it:
   a bit more space between the waves (27), taller waves (40), a deeper honey in the middle, no dots */
const honey = (far) => `rgb(${(GOLD ? [234, 154, 0] : [240, 147, 14]).map((v, i) => Math.round(v + ((GOLD ? [255, 214, 120] : [251, 214, 130])[i] - v) * far))})`; // far = 0: deep honey, 1: pale honey
const bold = (tops, far) => `<path d="${steps(tops)}" fill="none" stroke="${honey(far)}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const faintGrid = `<g opacity=".6">${grid}</g>`, moved = (tops, down) => tops.map((y) => y + down);
const plusC = faintGrid + [-3, -2, -1, 0, 1, 2, 3].map((row) => bold(wave("sin", 100 + row * 27, 40), Math.abs(row) / 3)).join("");
/* "can you make maybe one or two examples of a mix between + C and current" (user, 2026-12-29): four mixes; three were deleted the same day (hills, yellow hills, two waves), and + C with yellow under its dark
   wave stayed. Then "if we combine yellow + C with the 4 row design, we can make a tile that matches the other subjects": the + C waves stay bold, and the yellow becomes rows with white gaps.
   Rows + C: + C from the dark wave up, and the 4 rows below it (8 thick, gaps of 11: 10 left thin white spikes under the top).
   Stripes: all the waves of + C, and the space between them is yellow, white, yellow, white from the dark wave down */
const under = (tops, paint = "url(#pick-soft)") => `<path d="${steps(tops)} V180 H-6 Z" fill="${paint}"/>`;
const plusCWave = (row) => wave("sin", 100 + row * 27, 40);
/* "I like Rows + C, but change the gradient: the rows should be darker, and it gets lighter as it goes up to the top" (user, 2026-12-29): one gradient over all 8 shapes, from deep honey in the bottom row to pale
   honey in the top wave. Before: the rows had the pale honey of the 4 rows and got whiter downward, and the dark wave was the darkest.
   Then "the rows take the color of the dark wave, so they get lighter, and the wave takes the color of the rows" (user, 2026-12-29): the two halves of the gradient traded places, so the dark wave is the
   deepest again. Inside each half it still gets lighter going up. Before the trade: rows (3 - row) / 7, waves (4 - row) / 7 */
const rowsPlusC = faintGrid + echo(8, 11, 4, (row) => honey((7 - row) / 7), plusCWave(0), true) + [-3, -2, -1, 0].map((row) => bold(plusCWave(row), -row / 7)).join("");
const stripesPlusC = under(plusCWave(0), "#fff0c8") + under(plusCWave(1), "#fff") + under(plusCWave(2), "#fff5d9") + under(plusCWave(3), "#fff") + plusC;
/* "nvm, take Yellow + C, and the yellow shade at the bottom, make it into the 4 rows design, that's it" (user, 2026-12-29): all the waves of + C stay, and the solid yellow is now 4 rows: one row, 8 thick like
   in "4 rows", right under the dark wave and under each of the three waves below it, with white between them. The honey of "4 rows", but it only gets 40% whiter downward instead of 75%, so all 4 rows
   can be seen between the lines. Before: the solid yellow = under(plusCWave(0)) + plusC */
const rowUnder = (row, tops = plusCWave) => echo(8, 0, 1, () => `rgb(${[255, 228, 168].map((v) => Math.round(v + (255 - v) * row / 3 * 0.4))})`, tops(row), true);
const yellowRows = [0, 1, 2, 3].map((row) => rowUnder(row)).join("") + plusC;
/* "the block design is a little uneven", then "do it only for Yellow + C and the second image" (= "4 rows"), "for the second image can you add a grid to it" (user, 2027-01-01). Even blocks: all blocks have the
   same width, with one block at every top and valley (before: two, so the tops looked twice as wide), and every height is the real wave at the middle of its block.
   Yellow + C: 14 blocks, so the top stays at x 50 and the valley at x 150. Its faint grid has squares two blocks wide.
   4 rows: still 16 blocks, moved half a block (k instead of k + 0.5), so the sine and the cosine both get one block at the top and they cross in the middle of a block. Middle 98, not 96, so the cosine stays
   clear of the corner label. Gaps of 11, not 10: 10 left a thin sliver under the first top. The grid has squares of 25 (two blocks), with lines on the tops, the middle and the valleys, behind the rows.
   Before: Yellow + C = yellowRows, 4 rows = echo(8, 10, 4) + light(cos).replace("pick-light", "pick-cosine") + dark(sin) */
const squares = (size, y, look) => `<path d="${Array.from({ length: Math.ceil(200 / size) + 1 }, (_, k) => `M${f(k * size)} 20V180`).join("")}${Array.from({ length: Math.ceil(160 / size) }, (_, k) => `M-6 ${f((y % size) + k * size)}H206`).filter((d) => +d.split(" ")[1].split("H")[0] >= 20).join("")}" fill="none" ${look}/>`;
const evenRow = (row) => wave("sin", 100 + row * 27, 40, 1, 14);
const evenYellow = squares(200 / 7, 100, 'stroke="#f9b52e" stroke-opacity=".16" stroke-width="1"') + [0, 1, 2, 3].map((row) => rowUnder(row, evenRow)).join("")
  + [-3, -2, -1, 0, 1, 2, 3].map((row) => bold(evenRow(row), Math.abs(row) / 3)).join("");
const centered = (kind) => Array.from({ length: BLOCKS }, (_, k) => 98 - 50 * Math[kind](k / BLOCKS * 2 * Math.PI));
const evenSin = centered("sin"), evenCos = centered("cos"), evenCut = evenCos.map((y, k) => (k < 2 ? Math.max(y, evenSin[k]) : y));
const evenRows = squares(25, 98, 'stroke="#ffc02e" stroke-opacity=".42" stroke-width="1.1"') + echo(8, 11, 4, null, evenCut) + light(evenCos).replace("pick-light", "pick-cosine") + dark(evenSin);
const { bars, falling, growth, fourRows } = await import("./calculus-bar-tiles.js?v=" + Date.now()); // always the newest drawing, like index.html does for this file
/* The demo starts with a wave and its slope, drawn from the real formulas in calculus-real-waves.js (user, 2027-01-01: "redraw this using math to be an
   actual wave in calculus so it is not randomly generated", then "two waves, not one"). Before it, the same day ("go back to our original design, Number 1
   but wavy, and keep the same color"): the three smooth waves of the website's tile from before the blocks, commit cf99a68.
   Since that evening calculus-look.js puts the two waves on the tile and the cartridge, in a golden gradient (#cal-waves); a draft page draws them here. */
const { twoWaves } = await import("./calculus-real-waves.js?v=" + Date.now());
const WAVES = document.getElementById("cal-waves") ? '<use href="#cal-waves"/>' : twoWaves((name) => `url(#cal-${name})`);

/* The tile from the Romeo and Juliet model, with bars under Juliet's wave (user, 2027-01-01: "use this idea for a calc design", "just Juliet's bar", "add it
   to the demo"). It is first in the panel and the demo starts with it; the cartridge keeps the two waves */
const { romeoAndJuliet } = await import("./calculus-romeo-juliet.js?v=" + Date.now());

const PICKS = {
  lovers: { name: "Two lovers", about: "Romeo and Juliet: two waves that chase each other, with even bars under Juliet", art: romeoAndJuliet() },
  wavy: { name: "Two waves", about: "A wave and its slope, drawn from the real formulas", art: WAVES },
  now: { name: "Number 1", about: "The blocks that were the website's tile until 2027-01-01, in gold", art: `<use href="${NUMBER_ONE}"/>` },
  one: { name: "Number 1", art: numberOne }, // the website's own tile, with the two colors above
  /* "can you make the current calc tile like this again" (user, 2026-12-27, with a picture of Short blocks from calculus-white-in-shade.html, before it was filled): only the short blocks, in the light honey
     of that picture, white everywhere else (90% white) = softBlocks(null, "pick-short"). Then the repeating echo (see echo). The demo starts on it */
  mix: { name: "Hill rows", about: "The hill of the current tile, with the repeating rows inside it", art: echo(7, 7, 5, null, HILL) + websiteLine("top") + websiteLine("big") },
  dots: { name: "Dots", about: "Our sine blocks, repeated, with a dot on every top and valley", art: family() },
  plusc: { name: "+ C", about: "The same sine wave, moved up and down", art: plusC },
  pluscyellow: { name: "Yellow + C", about: "+ C, with 4 yellow rows from the dark wave down", art: evenYellow },
  rowsplusc: { name: "Rows + C", about: "+ C above, the 4 rows below", art: rowsPlusC },
  stripes: { name: "Stripes + C", about: "+ C with yellow and white between the waves", art: stripesPlusC },
  /* "can you put this in the calc tweak please" (user, 2027-01-01), with a picture of the two tiles of calculus-bars.html */
  barsvalley: { name: "Bars valley", about: "Wide bars with 4 rows: down, then up", art: bars("valley") },
  barshill: { name: "Bars hill", about: "Wide bars with 4 rows: up to a hilltop", art: bars("hill") },
  /* "put both in the calc tweak" (the two tiles of calculus-band-bars.html), then "put these two in the calc tweak as well" (Steady and Squares of calculus-growth-bars.html; user, 2027-01-01) */
  barsfall: { name: "Falling", about: "Wide bars with 4 rows: falling to the right", art: falling(false) },
  barsfallblocks: { name: "Fall + blocks", about: "Falling, with one soft block on top of the line for each bar", art: falling(true) },
  barssteady: { name: "Steady", about: "Growth: the same step each time", art: growth("steady") },
  barssquares: { name: "Squares", about: "Growth: each step is a little bigger", art: growth("squares") },
  /* "can you remake 4 rows using the block/bar idea, but remove the grid after" (user, 2027-01-01); the tile before it is `short`, in "All tiles" */
  barsrows: { name: "4 rows + bars", about: "4 rows, drawn with wide bars and without the grid", art: fourRows() },
  short: { name: "4 rows", about: "Repeating blocks: 4 rows with white gaps, and a yellow grid", art: evenRows },
  soft: { name: "Soft blocks", about: "Yellow under the cosine, with honey blocks that repeat", // "for the soft block can you do the same thing but not with the white" (user, 2026-12-27); one row = softBlocks("pick-fill", "pick-block")
    art: yellow(cut).replace("pick-soft", "pick-fill") + echo(8, 10, 4, "pick-block") + light(cos).replace("pick-light", "pick-cosine") + dark(sin) },
  deeper: { name: "Deeper", about: "Soft blocks, with the blocks one step deeper", art: softBlocks("pick-fill", "pick-block-deep") },
  deepfade: { name: "Deep fade", about: "Deeper, with the yellow turning white near the frame", art: softBlocks("pick-fill", "pick-block-deep", true) },
  honey: { name: "Honey", about: "Light honey blocks, with a paler yellow behind them", art: softBlocks("pick-fill-pale", "pick-block-pale") },
  /* "nvm, just give me my sine and cos wave please" (user, 2026-12-27), after the falling and climbing blocks: the original again, as in the picture they keep sending, yellow under the whole cosine */
  /* "put the blocks with the grid in the demo" (user, 2026-12-27): exactly the Blocks of calculus-new-vs-picture.html, so with its yellow (pick-blocks), and the demo starts on it */
  original: { name: "Blocks", about: "Your sine and cosine blocks with the grid", art: yellow(cut).replace("pick-soft", "pick-blocks") + grid + light(cos) + dark(sin) },
  /* "using the grid, place the yellow shade strategically so there's more white space" (user, 2026-12-27): yellow only in the cosine's valley, in the center of the tile, from the middle grid line (y 96) down
     to the wave, between the grid lines at 50 and 150 (where a cosine is below its middle). 88% white, Blocks is 49% */
  valley: { name: "Valley", about: "Blocks, with yellow only in the cosine's valley", art: valley(cos) + grid + light(cos) + dark(sin) },
  /* the yellow was removed ("remove the yellow shade from the original sine and cos"), 12 wider steps were tried and dropped ("more blocky like it used to"), then, with a picture of this tile with its
     yellow: "you see this blocky design, slightly go back to it" (user, 2026-12-27) = the same 16 steps with the yellow back, but only about 60% as strong */
  sincos: { name: "Cos shade", about: "Sine and cosine, yellow under the cosine", art: sunny(cut) + grid + light(cos) + dark(sin) },
  /* "can you give me two sine and cosine, one with cos shaded like now and one with sin shaded" (user, 2026-12-27): the same two lines, only the yellow moves */
  sinshade: { name: "Sin shade", about: "Sine and cosine, yellow under the sine", art: sunny(sin) + grid + light(cos) + dark(sin) },
  /* "in this design, how do we show it is cosine with the wave shade here" (user, 2026-12-27): the same two waves, but the line on the edge of the yellow (the cosine) is the bold one, and the corner under
     the label is yellow too, because it is under the cosine. Then "give cosine sin's darker color and give sin cosine's weaker color": the two colors traded places.
     Then "give cos an even darker shade than sine now, thus illustrating how it controls the shade": the cosine is one step darker still, around the color of the word "Calculus" (#e38d0a) */
  cos: { name: "Cosine", about: "The yellow belongs to the cosine", art: cosine(24, 4) }, // was cosine(16, 2); "too blocky for people to visually understand, can we make it somewhat less blocky" (user, 2026-12-27)
  c: { name: "C", art: light(wave("cos", 65, 21)) + yellow(low) + dark(low) },
  d: { name: "D", art: light(wave("cos", 90, 46)) + yellow(low) + dark(low) },
  f: { name: "F", art: apart(1.5, 18) },
  g: { name: "G", art: apart(1.25, 15) },
  fg: { name: "F + G", about: "F and G combined", art: apart(4 / 3, 16) }, // "combine these two", with a picture of F and G (user, 2026-12-27): ends on a hill like G, with the whole flat top like F
  r: { name: "R", about: "Quick top wave", art: two(15, (x) => 126 - 30 * Math.sin(round(x, 160)), (x) => 58 - 17 * Math.cos(round(x, 80))) },
  s: { name: "S", about: "Big arch", art: two(18, (x) => 126 - 30 * Math.sin(round(x, 400 / 3)), (x) => 92 - 54 * Math.sin(x / 200 * Math.PI)) },
  t: { name: "T", about: "Zigzag", art: two(18, (x) => 126 - 32 * zigzag(round(x, 400 / 3)), (x) => 68 - 32 * zigzag(round(x, 400 / 3, 0.25))) },
  u: { name: "U", about: "Flat tops", art: two(15, (x) => 126 - 27 * flat(round(x, 160)), (x) => 61 - 20 * flat(round(x, 160, 0.25))) },
  v: { name: "V", about: "Slow up, fast down", art: two(16, (x) => 127 - 30 * fin(x), (x) => 62 - 22 * fin(x - 50)) },
  w: { name: "W", about: "Bounces", art: two(16, (x) => 156 - 60 * Math.abs(Math.cos((x - 37.5) / 100 * Math.PI)), (x) => 60 + 22 * Math.cos(round(x - 37.5, 100))) },
};

/* "I want to add a short tweak where I decide if these two tiles can replace our current design" (user, 2026-12-29, with a picture of "8 + gap 8, 5 rows" and "8 + gap 10, 4 rows"): the panel opens with only
   the website's tile and these two. The other tiles are behind "All tiles". Then "delete the 5 rows, I will go with 4 rows" (user, 2026-12-29); 5 rows was echo(8, 8, 5) with FADE 0.8 */
const MAIN = ["lovers", "wavy", "now", "pluscyellow", "rowsplusc", "stripes", "barsvalley", "barshill", "barsfall", "barsfallblocks", "barssteady", "barssquares", "barsrows"]; // "now" is back in the short list since 2027-01-01, and the six with bars are new that day; then "wavy"; "lovers" came last and is what the demo starts with

const fade = (id, a, b, y1 = 26.7, y2 = 173.3) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}"><stop offset="0" stop-color="${golden(a)}"/><stop offset="1" stop-color="${golden(b)}"/></linearGradient>`;
const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (key) => { try { localStorage.setItem(KEY, key); } catch { /* private window: it just isn't remembered */ } };

function start(tile) {
  const words = [...tile.querySelectorAll(":scope > text")].map((t) => t.outerHTML).join(""); // the tile's own words
  const button = (key) => { const { name, about, art } = PICKS[key]; return `<button type="button" class="pick" data-pick="${key}"${about ? ` title="${about}"` : ""}><svg viewBox="0 30 200 140" aria-hidden="true">${art}</svg>${name}</button>`; };
  const box = document.createElement("div");
  box.id = "calculus-picks";
  box.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${nearFrame("pick-near-frame", 22.5, 155, 147, 11.25)}${nearFrame("pick-near-side", -60, 242, 240, 9)}${fade("bar-line", "#f7b53c", "#f0930e", 46, 150)}${fade("bar-light", "#fbce58", "#f7a722", 46, 150)}${fade("band-soft", "#fff0c6", "#ffe6ae", 40, 150)}${fade("pick-cosine", "#fbce58", "#f7a722")}${fade("pick-short", "#ffefc2", "#ffe4a8")}${fade("pick-fill", "#fff3c9", "#ffebb0", 45, 170)}${fade("pick-block", "#ffe9b0", "#ffdc92", 45, 170)}${fade("pick-block-deep", "#ffe39c", "#ffd47c", 45, 170)}${fade("pick-fill-pale", "#fff8df", "#fff3cc", 45, 170)}${fade("pick-block-pale", "#ffecb8", "#ffe09c", 45, 170)}${fade("pick-dark", "#f7b53c", "#f0930e")}${fade("pick-top", "#f7b53c", "#f0930e", 34.3, 99.4)}${fade("pick-low", "#feebb8", "#fcdda3")}${fade("pick-deep", "#eb9c14", "#dc8604")}${fade("pick-side", "#fdeab4", "#fce09a")}${fade("pick-light", "#fcd879", "#f9b94e")}${fade("pick-soft", "#fff6d7", "#fff0c4")}${fade("pick-blocks", "#fff3c9", "#ffebb0")}${fade("pick-sunny", "#ffefb0", "#ffe584", 46, 146)}${fade("pick-mix", "#ffde85", "#ffcb5c", 96, 146)}</defs></svg>
  <style>
    #calculus-picks { position: fixed; right: 16px; bottom: 16px; z-index: 2147482000; font: 600 12px/1.3 var(--font-ui, system-ui, sans-serif); color: #2b2320; }
    #calculus-picks button { appearance: none; border: 0; font: inherit; color: inherit; cursor: pointer; }
    #calculus-picks .panel { width: 652px; padding: 10px 12px 12px; border-radius: 16px; background: #faf9f7; box-shadow: 0 12px 40px rgba(0,0,0,.18), 0 0 0 .5px rgba(0,0,0,.08); }
    #calculus-picks .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    #calculus-picks .panel.all { width: 811px; }
    #calculus-picks .head .more { margin-left: auto; width: auto; padding: 0 10px; }
    #calculus-picks .head button { width: 26px; height: 26px; border-radius: 8px; background: none; }
    #calculus-picks .head button:hover { background: rgba(0,0,0,.06); }
    #calculus-picks .grid { display: grid; grid-template-columns: repeat(11, 1fr); gap: 4px; }
    #calculus-picks .grid.main { grid-template-columns: repeat(7, 1fr); }
    #calculus-picks .panel.all .grid.main { width: 628px; margin-bottom: 8px; }
    #calculus-picks .pick { padding: 4px 4px 5px; border-radius: 10px; background: none; white-space: nowrap; letter-spacing: -.01em; min-width: 0; }
    #calculus-picks .pick:hover { background: rgba(0,0,0,.05); }
    #calculus-picks .pick[aria-pressed="true"] { background: #2b2320; color: #fff; }
    #calculus-picks .pick svg { display: block; width: 100%; border-radius: 7px; background: #fff; outline: 1px solid #f4a426; outline-offset: -1px; margin-bottom: 4px; }
    #calculus-picks .open { padding: 10px 14px; border-radius: 999px; background: #2b2320; color: #fff; box-shadow: 0 6px 20px rgba(0,0,0,.2); }
    #calculus-picks [hidden] { display: none; }
  </style>
  <div class="panel" role="group" aria-label="Calculus tile"><div class="head"><span>Tweak: Calculus tile</span><button type="button" class="more" aria-expanded="false">All tiles</button><button type="button" class="close" aria-label="Hide the tweak">✕</button></div>
  <div class="grid main">${MAIN.map(button).join("")}</div><div class="grid rest" hidden>${Object.keys(PICKS).filter((key) => !MAIN.includes(key)).map(button).join("")}</div></div>
  <button type="button" class="open" hidden>Calculus tile</button>`;
  document.body.appendChild(box);
  const panel = box.querySelector(".panel"), open = box.querySelector(".open"), buttons = [...box.querySelectorAll(".pick")];
  const pick = (key) => { tile.innerHTML = PICKS[key].art + words; buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === key))); };
  const hide = (away) => { panel.hidden = away; open.hidden = !away; };
  buttons.forEach((b) => b.addEventListener("click", () => { pick(b.dataset.pick); save(b.dataset.pick); }));
  box.querySelector(".close").addEventListener("click", () => hide(true));
  open.addEventListener("click", () => hide(false));
  const more = box.querySelector(".more"), rest = box.querySelector(".rest");
  const showAll = (all) => { rest.hidden = !all; panel.classList.toggle("all", all); more.textContent = all ? "Show fewer" : "All tiles"; more.setAttribute("aria-expanded", String(all)); };
  more.addEventListener("click", () => showAll(rest.hidden));
  pick(PICKS[saved()] ? saved() : MAIN[0]);
}

export { steps, line, dark, yellow, fallAndClimb }; // for the draft pages that draw in the same style
const tile = document.getElementById("cal-tile-composed");
if (tile && tile.querySelector(":scope > use")) start(tile);
else console.error("[calculus-picks] the Calculus tile's drawing was not found");
