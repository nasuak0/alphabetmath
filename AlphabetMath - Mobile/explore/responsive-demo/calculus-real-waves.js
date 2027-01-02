/* DRAFT and DEMO: two Calculus tiles drawn from real formulas (user, 2027-01-01: "redraw this using math to be an actual wave in
   calculus, so it is not randomly generated", "two waves, not one, for tile 1", "redraw this, remove the square and shade it in").
   SymPy gave every number.

   Tile 1, a wave and its slope. The wave is A cos(2t/3), its slope is -(2/3) A sin(2t/3), so the slope wave is 2/3 as tall. One full
   wave is 400/3 wide, as before. Where the wave is at its top or its bottom, the slope is 0: there the second wave crosses its own
   middle line. The places, colors and line widths are those of the old smooth waves (commit cf99a68), without the faint third wave.

   Tile 2, the area under a curve (an integral). One step is one grid square. The wave is (4 pi / 5) sin(pi s / 5). At this height the
   shaded hill is exactly 8 grid squares, the shaded valley is 8 squares too, and together they make 0. The dots are where the wave
   crosses the grid lines 2 squares up and 2 squares down. The rest is the tile of calculus-fourier.js without its square wave.

   Used by calculus-real-waves.html. calculus-picks.js uses twoWaves() for the demo. The real app is not changed. */
const PI = Math.PI, f = (v) => +v.toFixed(2);

/* an exact curve: every piece has the true height and the true slope of the formula at both ends */
const curve = (y, slope, from = -6, to = 206, pieces = 32) => {
  const w = (to - from) / pieces;
  let d = `M${f(from)} ${f(y(from))}`;
  for (let i = 0; i < pieces; i++) {
    const a = from + i * w, b = a + w;
    d += `C${f(a + w / 3)} ${f(y(a) + slope(a) * w / 3)} ${f(b - w / 3)} ${f(y(b) - slope(b) * w / 3)} ${f(b)} ${f(y(b))}`;
  }
  return d;
};
const line = (d, ink, thick) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${thick}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---- tile 1 ---- */
const K = 3 * PI / 200, PART = 2 / 3;
/* ink(name) gives the color of "soft" (the light yellow), "top" and "big". low and high = the middle lines of the wave and of its slope, tall = the height
   of the wave. The cartridge shows less height than the tile, so it has its own numbers (CART). The second line is the slope of the first one in both */
export const CART = { high: 73, low: 116, tall: 27 };
export const twoWaves = (ink, { high = 70, low = 120, tall = 34 } = {}) => {
  const wave = curve((x) => low - tall * Math.cos(K * (x - 100)), (x) => tall * K * Math.sin(K * (x - 100)));
  const itsSlope = curve((x) => high + PART * tall * Math.sin(K * (x - 100)), (x) => PART * tall * K * Math.cos(K * (x - 100)));
  return `<path d="${wave}V200H-6Z" fill="${ink("soft")}"/>${line(itsSlope, ink("top"), 3)}${line(wave, ink("big"), 3.4)}`;
};
/* the golden gradient of the two lines (user, 2027-01-01: "make the wave more golden, give it a gradient, make it more gold, a little orange yellow"): from
   golden yellow at the top left to an orange yellow at the bottom right, as on the Geometry tile. The slope wave is one step lighter. The yellow under the wave
   has the same gradient in lighter colors ("give the yellow shade underneath the wave the same gradient flow"). Every color is halfway between the strong
   gradient (big #ffdf66 #fdb41a #f08400, top #ffe98f #ffc93e #f79a10, soft #fffae8 #ffe5a3 #ffca62) and the plain color from before it (#f2a810, #f9b92d,
   #fff2d1): "make it a mix of this and our previous design with no gradient". Then "make the right side not so dark, make it blend into the yellow frame": each wave
   ends in the color that the frame has beside it (the big wave lower, so darker), exactly at the right edge (share = the part of the line (0,50) to (200,150)
   that is used up there). The yellow under the wave is a little lighter on the right. Then "make the left side a little more white": all three start closer to white, and "not too white": half of that step. Then "go back to the gradient flow a little": halfway
   back to the strong gradient, but the waves still end in the frame's color */
const upTo = (share) => [0, 50, 200 * share, 50 + 100 * share];
const gradient = (id, colors, [x1, y1, x2, y2] = [0, 50, 200, 150]) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">`
  + colors.map((c, i) => `<stop offset="${f(i / (colors.length - 1))}" stop-color="${c}"/>`).join("") + "</linearGradient>";
export const goldenInk = (name) => `url(#cal-waves-${name})`;
export const GOLDEN = "<defs>" + gradient("cal-waves-big", ["#fcd45b", "#f2a811"], upTo(0.94)) + gradient("cal-waves-top", ["#fee07f", "#fcbb28"], upTo(0.7947))
  + gradient("cal-waves-soft", ["#fffae9", "#ffeab5", "#ffd783"]) + "</defs>";

/* ---- tile 2 ---- */
export const INK = `<defs>
  <linearGradient id="rw-line" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="200" y2="150"><stop offset="0" stop-color="#ffbe2b"/><stop offset=".55" stop-color="#f0a40c"/><stop offset="1" stop-color="#ea9a00"/></linearGradient>
  <linearGradient id="rw-shade" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="158"><stop offset="0" stop-color="#ffecc0"/><stop offset="1" stop-color="#ffe6b0"/></linearGradient>
  <linearGradient id="rw-floor" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="170"><stop offset="0" stop-color="#ffe7ae"/><stop offset="1" stop-color="#fff3d6"/></linearGradient></defs>`;
const MID = 107, SQUARE = 20, TALL = 4 * PI / 5 * SQUARE;
const one = curve((x) => MID - TALL * Math.sin(PI * x / 100), (x) => -TALL * PI / 100 * Math.cos(PI * x / 100));
const MEET = 100 / PI * Math.asin(2 * SQUARE / TALL);
const DOTS = [[MEET, -2], [100 - MEET, -2], [100 + MEET, 2], [200 - MEET, 2]];
const grid = (() => {
  let d = "";
  for (let x = 0; x <= 200; x += SQUARE) d += `M${x} 20V180`;
  for (let y = MID % SQUARE; y <= 180; y += SQUARE) d += `M-5 ${y}H205`;
  return `<path d="${d}" fill="none" stroke="#ffc02e" stroke-opacity=".3" stroke-width="1"/>`;
})();
const dot = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#f3a80f"/>`;
/* to = "middle": the shade is between the wave and its middle line; "bottom": everything under the wave is shaded */
export const shaded = (to = "middle") => `<path d="${one}V${to === "middle" ? MID : 200}H-6Z" fill="url(#${to === "middle" ? "rw-shade" : "rw-floor"})"/>${grid}${line(one, "url(#rw-line)", 5)}`
  + DOTS.map(([x, squares]) => dot(x, MID + squares * SQUARE)).join("")
  + `<circle cx="100" cy="${MID}" r="10.5" fill="#fff"/><circle cx="100" cy="${MID}" r="8.6" fill="none" stroke="#f3a80f" stroke-opacity=".55" stroke-width="2"/><circle cx="100" cy="${MID}" r="5.4" fill="#ea9a00"/>`;
