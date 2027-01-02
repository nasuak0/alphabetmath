/* DRAFT: "mix these two ideas together, generate me several images" (user, 2027-01-01, with two pictures):
   1. Number 1 with even blocks, without and with the yellow grid (calculus-tile-grid.html)
   2. the wide bars, valley and hill: one joined line, light yellow under it, thin darker lines between the bars (calculus-bars.html, before the 4 rows)
   Every height is a real curve at the middle of a bar. Checked with SymPy. Nothing here changes the demo or the real app (zmath/). */
export const INK = `<defs>
  <linearGradient id="mx-dark" gradientUnits="userSpaceOnUse" x1="0" y1="46" x2="0" y2="150"><stop offset="0" stop-color="#f9b520"/><stop offset="1" stop-color="#ea9a00"/></linearGradient>
  <linearGradient id="mx-light" gradientUnits="userSpaceOnUse" x1="0" y1="34" x2="0" y2="130"><stop offset="0" stop-color="#ffcf60"/><stop offset="1" stop-color="#fbb92c"/></linearGradient>
  <linearGradient id="mx-soft" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="170"><stop offset="0" stop-color="#fff4d9"/><stop offset="1" stop-color="#ffefc9"/></linearGradient></defs>`;
const f2 = (v) => +v.toFixed(2);
/* a wave in `count` bars. `peak` = the bar at the top (0 is the first bar), `half` = bars from a top to the next bottom */
const wave = ({ count, peak, half, middle, size }) => Array.from({ length: count }, (_, k) => f2(middle - size * Math.cos(Math.PI * (k - peak) / half)));
/* one joined line with round corners */
function stepLine(tops, round = 3) {
  const wide = 200 / tops.length; let d = `M-6 ${tops[0]}`;
  tops.forEach((y, k) => {
    const next = tops[k + 1], x = f2((k + 1) * wide); if (next === undefined) { d += "H206"; return; }
    if (Math.abs(next - y) < 0.01) return;
    const way = Math.sign(next - y), r = Math.min(round, Math.abs(next - y) / 2);
    d += `H${f2(x - r)}Q${x} ${y} ${x} ${f2(y + way * r)}V${f2(next - way * r)}Q${x} ${next} ${f2(x + r)} ${next}`;
  });
  return d;
}
const line = (tops, ink, thick = 4, round) => `<path data-step d="${stepLine(tops, round)}" fill="none" stroke="url(#${ink})" stroke-width="${thick}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* main = the dark line with the bars under it; light = the second line; cols = how many grid squares across; gridY = the height of one grid line;
   every = a darker line after this many bars; behind = the light line goes behind the yellow */
function drawing({ main, light, lightThick, lightRound, mainRound, cols = main.length, gridY, every = 1, behind }) {
  const square = 200 / cols, wide = 200 / main.length; let grid = "", edges = "";
  for (let k = 0; k <= cols; k++) grid += `M${f2(k * square)} 20V180`;
  for (let y = gridY % square; y < 180; y += square) if (y > 20) grid += `M-6 ${f2(y)}H206`;
  for (let k = every; k < main.length; k += every) edges += `M${f2(k * wide)} ${f2(Math.max(main[k - 1], main[k]))}V180`;
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/>${light && behind ? line(light, "mx-light", lightThick, lightRound) : ""}
    <path d="${stepLine(main, mainRound)}V180H-6Z" fill="url(#mx-soft)"/>
    <path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".42" stroke-width="1.1"/>
    <path d="${edges}" fill="none" stroke="#f8cb66" stroke-width="1.8"/>
    ${light && !behind ? line(light, "mx-light", lightThick, lightRound) : ""}${line(main, "mx-dark", 4, mainRound)}`;
}

const W9 = 200 / 9, W7 = 200 / 7;
/* the climb of the wide bars: a cubic, lowest in the middle of bar 2 and highest in the middle of bar 6 */
const S = (u) => 3 * u * u - 2 * u * u * u;
const climb = (x) => 126 - 58 * S((x - 1.5 * W7) / (4 * W7));

export const MIXES = [
  { name: "Bars inside", // Number 1 as it is, 15 blocks; the lines between the bars replace its faint wave
    art: () => drawing({ main: wave({ count: 15, peak: 7, half: 5, middle: 120.65, size: 33.05 }), light: wave({ count: 15, peak: 4, half: 5, middle: 65.05, size: 21.75 }), lightThick: 3.4, mainRound: 2, lightRound: 2, cols: 7.5, gridY: 87.6 }) },
  { name: "Wide blocks", // Number 1 in 9 bars. The line goes over "TOPIC 03" (y 129.9) and between the two lines of words (y 144), not through them
    art: () => drawing({ main: wave({ count: 9, peak: 4, half: 3, middle: 115.8, size: 28.2 }), light: wave({ count: 9, peak: 2, half: 3, middle: 43.3 + 0.75 * W9, size: 0.75 * W9 }), gridY: 87.6 }) },
  { name: "One hill", // only the hill of Number 1, higher; the line stays above the words
    art: () => drawing({ main: wave({ count: 9, peak: 4, half: 4, middle: 89, size: 41 }), gridY: 89 }) },
  { name: "Big and small", // the same curve twice: 7 wide bars, and 14 small blocks moved up by 27 (21 blocks had steps that were almost flat)
    art: () => drawing({ main: Array.from({ length: 7 }, (_, k) => f2(climb((k + 0.5) * W7))), light: Array.from({ length: 14 }, (_, k) => f2(climb((k + 0.5) * W7 / 2) - 27)), lightThick: 3.4, lightRound: 2, gridY: 126 }) },
  { name: "Two hills", // two waves, a quarter wave apart; they meet on bars 4 and 8, and the light one goes behind the hill
    art: () => drawing({ main: wave({ count: 9, peak: 4, half: 4, middle: 92, size: 38 }), light: wave({ count: 9, peak: 2, half: 4, middle: 92, size: 38 }), behind: true, gridY: 92 }) },
  { name: "Open middle", // the valley below and the hill above, white between them
    art: () => drawing({ main: wave({ count: 9, peak: 0, half: 4, middle: 118, size: 20 }), light: wave({ count: 9, peak: 4, half: 4, middle: 60, size: 16 }), gridY: 87 }) },
];
