/* DRAFTS: new Calculus tile designs (user, 2027-01-01: "make a new calc design, open it up in a new page, just one to three designs").
   Each one is a famous Calculus picture that was not tried before, in the Amber gold of the demo's tile (#ffc02e to #ea9a00).
   The rules of the other tiles: white inside, the color is in bold lines, a faint grid, one shape that repeats in steps.
   The tile shows x 0 to 200 and y 30 to 170 of the drawing. The words are in the bottom left corner, the badge is in the top left corner. */
const LIGHT = [255, 226, 150], MID = [250, 184, 40], DARK = [230, 146, 0];
const between = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
/* 0 = the lightest line, 1 = the darkest line */
export const gold = (t) => { const c = t < 0.5 ? between(LIGHT, MID, t * 2) : between(MID, DARK, t * 2 - 1); return `rgb(${c})`; };
const n = (v) => +v.toFixed(2);
const pts = (list) => "M" + list.map(([x, y]) => `${n(x)} ${n(y)}`).join("L");

const grid = (step = 25, x0 = 0, y0 = 46) => {
  let d = "";
  for (let x = x0; x <= 200; x += step) d += `M${x} 0V200`;
  for (let y = y0 - step; y <= 200; y += step) d += `M0 ${y}H200`;
  return `<path d="${d}" fill="none" stroke="#f9b520" stroke-opacity=".22" stroke-width="1"></path>`;
};

/* 1. SLOPE: a line from one point on the hill to another point. The second point moves closer in steps, and the line becomes the slope there */
export function slopeLines({ left = 36, right = 176, foot = 123, top = 44, steps = 4, width = 4.6, fill = true } = {}) {
  const middle = (left + right) / 2, half = (right - left) / 2, tall = foot - top;
  const hill = (x) => foot - tall * (1 - ((x - middle) / half) ** 2);
  const P = [left, foot];
  const far = right - left;
  const Q = Array.from({ length: steps }, (_, i) => { const x = left + far * (1 - i / steps); return [x, hill(x)]; });
  const curve = []; for (let x = left; x <= 214; x += 2) curve.push([x, hill(x)]);
  const slope = 4 * tall / far; // of the hill at P
  const tangent = [[left, foot], [left + 110 / slope, foot - 110]];
  const t = (i) => 0.12 + 0.6 * i / (steps - 1);
  const line = (a, b, c, w = width) => `<path d="${pts([a, b])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"></path>`;
  return grid(25, 11, 123)
    + (fill ? `<path d="${pts(curve.filter(([x]) => x >= left && x <= right))}Z" fill="#fff4d9"></path>` : "")
    + Q.map((q, i) => line(P, q, gold(t(i)))).join("")
    + `<path d="${pts(curve)}" fill="none" stroke="${gold(0.72)}" stroke-width="${width + 1}" stroke-linecap="round" stroke-linejoin="round"></path>`
    + line(...tangent, gold(1), width + 1)
    + Q.map(([x, y], i) => `<circle cx="${n(x)}" cy="${n(y)}" r="5.4" fill="${gold(0.3 + 0.6 * i / (steps - 1))}"></circle>`).join("")
    + `<circle cx="${P[0]}" cy="${P[1]}" r="5.4" fill="#fff" stroke="${gold(1)}" stroke-width="3.4"></circle>`;
}

/* 2. VOLUME: a hill of square blocks. Each layer is a little smaller than the one below it; all layers together are the volume */
export function blockHill({ x = 116, top = 51, layers = 5, thick = 16, wide = 130, shape = 1, width = 4, side = true } = {}) {
  let out = "";
  for (let i = layers; i >= 1; i--) { // from the bottom layer to the top one
    const w = wide * (i / layers) ** shape, y = top + (i - 1) * thick, h = w / 2, t = 1 - (i - 1) / (layers - 1);
    const L = [x - w, y], R = [x + w, y], B = [x, y + h], T = [x, y - h];
    const down = ([a, b]) => [a, b + thick];
    const line = gold(0.28 + 0.72 * t);
    out += `<g stroke="${line}" stroke-width="${width}" stroke-linejoin="round">`
      + `<path d="${pts([L, B, down(B), down(L)])}Z" fill="#fff"></path>`
      + `<path d="${pts([B, R, down(R), down(B)])}Z" fill="${side ? "#ffeab8" : "#fff"}"></path>`
      + `<path d="${pts([T, R, B, L])}Z" fill="#fff"></path></g>`;
  }
  return grid() + out;
}

/* 3. SLICES: a round hill cut into slices. Each slice stands in front of the one behind it */
export function slices({ count = 8, back = 49, gap = 16, tall = 61, blocks = 0, slide = -4, middle = 122, spread = 33, width = 4.2, patch = 4 } = {}) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const depth = (i - (count - 1) / 2) / ((count - 1) / 2), base = back + i * gap, m = middle + slide * (i - (count - 1) / 2);
    const high = tall * Math.exp(-2.1 * depth * depth);
    const f = (x) => base - high * Math.exp(-(((x - m) / spread) ** 2));
    const list = [];
    if (blocks) {
      for (let x = -blocks; x < 200 + blocks; x += blocks) { const y = f(x + blocks / 2); list.push([x, y], [x + blocks, y]); }
    } else for (let x = -6; x <= 206; x += 2) list.push([x, f(x)]);
    const t = 0.1 + 0.9 * (i / (count - 1));
    out += `<path d="${pts(list)}V210H-6Z" fill="${i === patch ? "#fff0cc" : "#fff"}" stroke="none"></path><path d="${pts(list)}" fill="none" stroke="${gold(t)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"></path>`;
  }
  return out;
}

/* 4. COLUMNS: square columns under a wavy roof (the volume under a surface) */
export function columns({ side = 5, size = 21, x = 112, y = 74, tall = 46, width = 2.8 } = {}) {
  let out = "";
  const c = (side - 1) / 2;
  for (let s = 0; s <= 2 * (side - 1); s++) for (let a = 0; a < side; a++) {
    const b = s - a; if (b < 0 || b >= side) continue;
    const r2 = ((a - c) ** 2 + (b - c) ** 2) / (c * c * 1.1);
    const high = 8 + tall * Math.exp(-1.7 * r2);
    const cx = x + (a - b) * size, cy = y + (a + b) * size / 2 - high + 12, h = size / 2;
    const t = 0.15 + 0.85 * (high - 8) / tall;
    const base = cy + high + 8;
    out += `<g stroke="${gold(t)}" stroke-width="${width}" stroke-linejoin="round">`
      + `<path d="${pts([[cx - size, cy], [cx, cy + h], [cx, base + h], [cx - size, base]])}Z" fill="#fff"></path>`
      + `<path d="${pts([[cx, cy + h], [cx + size, cy], [cx + size, base], [cx, base + h]])}Z" fill="#ffeab8"></path>`
      + `<path d="${pts([[cx, cy - h], [cx + size, cy], [cx, cy + h], [cx - size, cy]])}Z" fill="#fff"></path></g>`;
  }
  return grid() + out;
}
