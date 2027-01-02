/* DRAFT: a Calculus tile with a smooth wave on a square wave (user, 2027-01-01): "look closely at our other tile designs and then generate a calc design that
   looks similar, using references from the internet", then three pictures: a smooth wave on a square wave (falling and climbing) and on a zigzag wave.
   Style taken from the other tiles: thick round lines, dots with a white ring where lines meet, a faint grid, light to dark gold, one main point.
   Math (SymPy): the smooth wave is the first wave of the Fourier series, 4/pi times as tall as the square wave;
   it meets the square wave at asin(pi/4)/pi = 0.28754 of each half wave. The zigzag was tried too, but its exact smooth wave (8/pi^2)
   is so close to it that the second line looked broken. Used by calculus-smooth-sharp.html.
   (calculus-fourier.js is the version of a second chat on the same request. It is not used here.) */
const f = (v) => +v.toFixed(2);
const HALF = 104, MID = 106; // half a wave = just over half the tile, so the main point stands in the middle

/* the gradients; put this once on the page */
export const INK = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="ss-sharp" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="208" y2="0"><stop offset="0" stop-color="#f6ae1c"/><stop offset="1" stop-color="#ea9a00"/></linearGradient>
  <linearGradient id="ss-smooth" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="208" y2="0"><stop offset="0" stop-color="#ffd87c"/><stop offset="1" stop-color="#ffc546"/></linearGradient></defs></svg>`;

const grid = (step, x0, y0) => {
  let d = "";
  for (let x = x0 % step; x < 206; x += step) d += `M${f(x)} 20V180`;
  for (let y = y0 - Math.ceil((y0 - 20) / step) * step; y < 180; y += step) d += `M-6 ${f(y)}H206`;
  return `<path d="${d}" fill="none" stroke="#ffc02e" stroke-opacity=".26" stroke-width="1"/>`;
};
/* a real sine wave as curves, with the exact slope at both ends of each piece */
const sine = (height, mid = MID, from = -HALF / 4, to = 2.25 * HALF, pieces = 30) => {
  const y = (x) => mid - height * Math.sin(Math.PI * x / HALF), slope = (x) => -height * Math.PI / HALF * Math.cos(Math.PI * x / HALF), w = (to - from) / pieces;
  let d = `M${f(from)} ${f(y(from))}`;
  for (let i = 0; i < pieces; i++) { const a = from + i * w, b = a + w; d += `C${f(a + w / 3)} ${f(y(a) + slope(a) * w / 3)} ${f(b - w / 3)} ${f(y(b) - slope(b) * w / 3)} ${f(b)} ${f(y(b))}`; }
  return d;
};
const stroke = (d, color, wide) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${wide}" stroke-linecap="round" stroke-linejoin="round"/>`;
const full = (x, y, r = 5.4) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r + 1.9}" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#efa208"/>`;
const open = (x, y, r = 4.1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r + 2.9}" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fff" stroke="#f3a50c" stroke-width="2.4"/>`;
const target = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="10.6" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="8.2" fill="none" stroke="#f0a508" stroke-opacity=".55" stroke-width="2"/><circle cx="${f(x)}" cy="${f(y)}" r="5.2" fill="#ea9a00"/>`;

/* the square wave and its first smooth wave: full dots = the sharp corners, open dots = where the two waves meet */
export function square(tall = 41) {
  const top = MID - tall, low = MID + tall, cross = 0.28754177 * HALF;
  const meets = [[cross, top], [HALF - cross, top], [HALF + cross, low], [2 * HALF - cross, low]];
  return grid(20.5, HALF, MID) + stroke(sine(4 / Math.PI * tall), "url(#ss-smooth)", 5) + stroke(`M-8 ${top}H${HALF}V${low}H212`, "url(#ss-sharp)", 5.4)
    + meets.map(([x, y]) => open(x, y)).join("") + full(HALF, top) + full(HALF, low) + target(HALF, MID);
}
