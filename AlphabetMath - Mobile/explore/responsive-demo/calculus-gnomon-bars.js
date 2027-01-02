/* DRAFT: "derivative of Euclid's gnomon" (user, 2027-01-01), drawn with the bars of calculus-sine-bars.js. Page: calculus-gnomon-bars.html.
   A gnomon is the L shape that makes a shape one step bigger and keeps its corners. Here each L is two bars and a small corner box. When both sides of a
   rectangle grow by dx, it gets x·dx + y·dx + dx·dx bigger. Divide by dx and make dx very small: the corner goes away and x + y stays, the two bars (for a
   square: 2x). So the bars are strong and the corners are pale. The two bars of every L are as long as the two sides of the rectangle inside that L.
   Kept from the December drafts: no tilt, even steps, the shared corner at the bottom left, and the gnomon fills the whole frame. New: the color is only in the
   bars, with a white row between two L shapes.
   Also tried: dark corners, only one L (empty), four L shapes without white rows (too full), a true square on the right side (does not fill the frame), wide boxes.
   Nothing here changes the app or the demo. */
const f2 = (v) => +v.toFixed(2);
const W = 20, GAP = 3, BOTTOM = 170;
const BADGE = 27;   // the top bar starts behind the "Ca" badge, else a thin yellow edge shows around the badge; it still counts from 0
const INSIDE = [[100, 40], [140, 80], [180, 120]];   // the rectangle inside each L: wide, high
export const INK = `<defs><linearGradient id="gb-side" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="0"><stop offset="0" stop-color="#ffdc8c"/><stop offset=".5" stop-color="#ffbe2b"/><stop offset="1" stop-color="#ea9a00"/></linearGradient></defs>`;
export function gnomonBars() {
  let grid = "", bars = "", corners = "";
  for (let x = 0; x <= 200; x += W) grid += `M${x} 20V180`;
  for (let y = BOTTOM; y > 20; y -= W) grid += `M-6 ${y}H206`;
  const box = (x, y, wide, high) => `<rect x="${f2(x + GAP / 2)}" y="${f2(y + GAP / 2)}" width="${f2(wide - GAP)}" height="${f2(high - GAP)}" rx="4"/>`;
  for (const [x, y] of INSIDE) {
    const top = BOTTOM - y - W;
    bars += (top < 40 ? box(BADGE, top, x - BADGE, W) : box(0, top, x, W)) + box(x, top + W, W, y); corners += box(x, top, W, W);
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/><g fill="url(#gb-side)">${bars}</g><g fill="#ffedbf">${corners}</g>`;
}

/* The newest version. "Use the bar/block design to redo the gnomon", then "include the loose thick bars too" (user, the same day). From the bar tiles
   (calculus-bar-tiles.js): one joined line with a round corner, 4 rows that get whiter, and the grid. The line is the edge of the shape before it grows, and the
   rows are smaller L shapes. Outside the line: the new L, two loose thick bars as long as the two sides, and the pale corner box.
   All white gaps around the thick bars are the same (`gap`), and every grid line runs in the middle of a row or in the middle of the white
   between two rows, never right next to a row. Also tried: thinner and thicker bars, rows cut at the corner, a dark
   corner box, and without the thick bars a line with a step at the corner. */
const SIDE = 166.5, TOP = 64, THICK = 20, LINE = 4;   // the shape's right side and top; the line keeps free of the "Ca" badge
const ROWS = { count: 4, thick: 8, gap: 10, color: [255, 228, 168], fade: 0.75 };   // the same rows as on the bar tiles
export const LINE_INK = `<defs><linearGradient id="gb-line" gradientUnits="userSpaceOnUse" x1="0" y1="46" x2="0" y2="150"><stop offset="0" stop-color="#f9b520"/><stop offset="1" stop-color="#ea9a00"/></linearGradient></defs>`;
export function gnomonLine() {
  const step = ROWS.thick + ROWS.gap, square = step * 1.5, first = ROWS.thick / 2, right = SIDE + LINE / 2, top = TOP - LINE / 2, gap = (200 - right - THICK) / 2, x = f2(right + gap), y = f2(top - gap - THICK);
  let grid = "", rows = "";
  for (let k = 1; k < 6; k++) grid += `M${f2(SIDE - first - k * square)} ${TOP}V180M-6 ${f2(TOP + first + k * square)}H${SIDE}`;
  const row = (far, r = 2.5) => { // one L shape, 8 thick, with the same round corner inside and outside
    const a = f2(SIDE - far), b = f2(TOP + far), c = f2(a - ROWS.thick), d = f2(b + ROWS.thick);
    return `M-10 ${b}H${f2(a - r)}q${r} 0 ${r} ${r}V190H${c}V${f2(d + r)}q0 -${r} -${r} -${r}H-10Z`;
  };
  for (let i = 0; i < ROWS.count; i++) {
    const white = i / (ROWS.count - 1) * ROWS.fade, color = ROWS.color.map((v) => Math.round(v + (255 - v) * white));
    rows += `<path d="${row(i * step)}" fill="rgb(${color})"/>`;
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".42" stroke-width="1.1"/>
    ${rows}<path d="M-10 ${TOP}H${SIDE - 3}q3 0 3 3V190" fill="none" stroke="url(#gb-line)" stroke-width="${LINE}"/>
    <g fill="url(#gb-side)"><rect x="${BADGE}" y="${y}" width="${right - BADGE}" height="${THICK}" rx="4"/><rect x="${x}" y="${top}" width="${THICK}" height="130" rx="4"/></g>
    <rect x="${x}" y="${y}" width="${THICK}" height="${THICK}" rx="4" fill="#ffedbf"/>`;
}
