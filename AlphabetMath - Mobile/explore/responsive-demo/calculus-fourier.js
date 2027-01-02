/* DRAFT: a Calculus tile from three pictures that the user sent (2027-01-01): a smooth wave together with a wave of straight lines (Fourier series).
   Drawn with what the other tiles share: thick lines, round dots with a white ring where lines meet, a faint grid, light to dark color, a white inside and
   one main point. The heights are exact (SymPy): first wave of a square wave = 4/pi times its height, of a triangle wave = 8/pi^2 times; the second wave is
   3 times faster, 1/3 as tall for the square and 1/9 (and the other way up) for the triangle.
   Picked from six tries: the defaults of fourier(). Tried, not kept: dark straight line, dashed straight line, two or three waves (crowded), and the triangle
   wave (its two lines run over each other). Used by calculus-fourier.html. Nothing here changes the app or the demo. */
const f = (v) => +v.toFixed(2), PI = Math.PI;
export const INK = `<defs>
  <linearGradient id="fo-dark" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="200" y2="150"><stop offset="0" stop-color="#ffbe2b"/><stop offset=".55" stop-color="#f0a40c"/><stop offset="1" stop-color="#ea9a00"/></linearGradient>
  <linearGradient id="fo-light" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="200" y2="150"><stop offset="0" stop-color="#ffdc8c"/><stop offset="1" stop-color="#ffc64a"/></linearGradient>
  <linearGradient id="fo-mid" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="200" y2="150"><stop offset="0" stop-color="#ffd368"/><stop offset="1" stop-color="#f8b62c"/></linearGradient>
  <linearGradient id="fo-block" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="170"><stop offset="0" stop-color="#ffe5a8"/><stop offset=".6" stop-color="#fff2d0"/><stop offset="1" stop-color="#fff9ea"/></linearGradient></defs>`;
/* one full turn is as wide as the tile; `mid` = the height of the main point, `tall` = the height of the straight wave */
export function fourier({ kind = "square", mid = 107, tall = 40, smooth = "dark", straight = "light", wide = 5, straightWide = 5, dash = "", terms = [1], fill = true, dots = true, bars = "", barWide = 25, grid: square = 20, shift = 0 } = {}) {
  const size = (n) => (kind === "square" ? 4 / (PI * n) : 8 / (PI * PI * n * n) * (n % 4 === 1 ? 1 : -1));
  const wave = (last) => (x) => mid - tall * [1, 3, 5, 7].filter((n) => n <= last).reduce((sum, n) => sum + size(n) * Math.sin(n * x * PI / 100), 0);
  const curve = (fn, from = -6, to = 206, step = 1) => { let d = ""; for (let x = from; x <= to + 1e-9; x += step) d += `${d ? "L" : "M"}${f(x)} ${f(fn(x))}`; return d; };
  const up = mid - tall, down = mid + tall, r = 3;
  const line = kind === "square"
    ? `M-6 ${up}H${100 - r}Q100 ${up} 100 ${up + r}V${down - r}Q100 ${down} ${100 + r} ${down}H206`
    : `M-6 ${f(mid + 6 * tall / 50)}L50 ${up}L150 ${down}L206 ${f(mid - 6 * tall / 50)}`;
  const grid = []; for (let x = (100 + shift) % square; x <= 200; x += square) grid.push(`M${f(x)} 20V180`); for (let y = (mid + shift) % square; y <= 180; y += square) grid.push(`M-5 ${f(y)}H205`);
  const first = wave(terms[0]), meet = Math.asin(PI / 4) / PI * 100;
  const points = kind === "square" ? [[meet, up], [100 - meet, up], [100 + meet, down], [200 - meet, down]] : [[50, up], [150, down]];
  const soft = kind === "square"
    ? `<path d="${curve(first, 0, 100)}L100 ${up}L0 ${up}ZM100 ${down}${curve(first, 100, 200).replace("M", "L")}L200 ${down}Z" fill="#ffc02e" fill-opacity=".2"/>`
    : `<path d="${curve(first, 0, 100)}L50 ${up}Z${curve(first, 100, 200)}L150 ${down}Z" fill="#ffc02e" fill-opacity=".24"/>`;
  /* "under the curve, can you use the bar/block idea" (user, 2027-01-01): wide bars under the smooth curve, with the middle of one bar exactly under the top of the
     hill. A bar is as tall as the lowest point of the curve above it, so no bar goes over the curve (the lower sum of an integral). */
  const GAP = 2.4, blocks = !bars ? "" : Array.from({ length: 12 }, (_, k) => {
    const a = 50 - barWide / 2 + (k - 4) * barWide, b = a + barWide; if (b < 0 || a > 200) return "";
    const low = Math.max(first(a), first(b), a <= 150 && 150 <= b ? first(150) : 0), high = Math.min(first(a), first(b), a <= 50 && 50 <= b ? first(50) : 999);
    const [y1, y2] = bars === "axis" ? (low < mid ? [low, mid] : high > mid ? [mid, high] : [mid, mid]) : [low, 180];
    return y2 - y1 < 1 ? "" : `<path d="M${f(a + GAP / 2)} ${f(y2)}V${f(y1 + 3)}q0 -3 3 -3H${f(b - GAP / 2 - 3)}q3 0 3 3V${f(y2)}Z"/>`;
  }).join("");
  const dot = ([x, y], ink, size) => `<circle cx="${f(x)}" cy="${f(y)}" r="${size + 2}" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="${size}" fill="${ink}"/>`;
  const stroke = (d, ink, w, more = "") => `<path d="${d}" fill="none" stroke="url(#fo-${ink})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
  const inks = terms.length > 1 ? ["light", "mid", "dark"].slice(-terms.length) : [smooth];
  return `<path d="${grid.join("")}" fill="none" stroke="#ffc02e" stroke-opacity=".3" stroke-width="1"/>${fill && !bars ? soft : ""}${blocks && `<g fill="url(#fo-block)">${blocks}</g>`}${stroke(line, straight, straightWide, dash ? ` stroke-dasharray="${dash}"` : "")}${terms.map((n, i) => stroke(curve(wave(n)), inks[i], wide)).join("")}`
    + (dots ? points.map((p) => dot(p, "#f3a80f", 5)).join("") + `<circle cx="100" cy="${mid}" r="10.5" fill="#fff"/><circle cx="100" cy="${mid}" r="8.6" fill="none" stroke="#f3a80f" stroke-opacity=".55" stroke-width="2"/><circle cx="100" cy="${mid}" r="5.4" fill="#ea9a00"/>` : "");
}
/* the two tiles of calculus-fourier-bars.html: one grid square = one bar, the square wave lies on grid lines, and the drop is in the middle of a bar */
const BARS = { bars: "lower", grid: 25, shift: 12.5, tall: 37.5, mid: 106 };
export const withBars = (dashed) => fourier({ ...BARS, ...(dashed && { straight: "mid", dash: "7 7", straightWide: 3.6 }) });
