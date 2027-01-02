/* DRAFT: Euclid's gnomon on the dots (user, 2027-01-01), from three pictures: a peg board with rubber bands, a text about Euclid's Elements, Book I, Proposition 43,
   and square numbers as dots in two colors. Page: calculus-euclid-gnomon.html. It follows squareDots() in calculus-gnomon-dots.js, which is saved.
   As on the board: 6 by 6 dots, 5 by 5 boxes, a diagonal, and one line across and one line up that meet on the diagonal at (3, 3).
   - Two squares lie on the diagonal: 3 by 3 and 2 by 2. They have the strong lines.
   - Two rectangles are left, 3 by 2 and 2 by 3. They have the soft yellow. They are always equal: the diagonal cuts the whole square and both small squares in
     half, so each side keeps 25/2 - 9/2 - 4/2 = 6 boxes (checked with SymPy, also for any a and b: a times b).
   - The dots have two shades, as in the dot picture: 15 light ones above the diagonal and 21 dark ones on it and below it. Both are triangle numbers, 15 + 21 = 36.
   The dots fill the whole frame with even gaps, and the grid goes through the dots, so the boxes can be counted. Light near the words, dark at the far corner.
   Also tried: no yellow in the rectangles, all lines strong, strong rectangles with pale squares, a strong diagonal only, and a grid between the dots.
   This is euclidBoard(), saved. The newest drawing, euclidGnomon(), is at the end. Nothing here changes the app or the demo. */
const f2 = (v) => +v.toFixed(2);
const DOTS = 6, CUT = 3, END = DOTS - 1, FRAME = { top: 30.48, bottom: 169.52 };   // inside the tile's frame: x 0 to 200
const X = (i) => f2((i + 0.5) * 200 / DOTS), Y = (j) => f2(FRAME.bottom - (j + 0.5) * (FRAME.bottom - FRAME.top) / DOTS);
const shade = (id, colors) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${X(0)}" y1="${Y(0)}" x2="${X(END)}" y2="${Y(END)}">${colors.map((c, i) => `<stop offset="${[0.1, 0.5, 0.95][i]}" stop-color="${c}"/>`).join("")}</linearGradient>`;
export const INK = `<defs>${shade("eg-dark", ["#ffe7b0", "#f8b62c", "#ea9a00"])}${shade("eg-light", ["#fff1cf", "#ffdb8c", "#ffcb5c"])}</defs>`;
const box = (left, low, right, high) => `M${X(left)} ${Y(low)}H${X(right)}V${Y(high)}H${X(left)}Z`;
export function euclidBoard() {
  const squares = box(0, 0, CUT, CUT) + box(CUT, CUT, END, END), rectangles = box(0, CUT, CUT, END) + box(CUT, 0, END, CUT);
  let grid = "", dots = "";
  for (let i = 0; i < DOTS; i++) {
    grid += `M${X(i)} 20V180M-6 ${Y(i)}H206`;
    for (let j = 0; j < DOTS; j++) dots += `<circle cx="${X(i)}" cy="${Y(j)}" r="5" fill="url(#eg-${j > i ? "light" : "dark"})"/>`;
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${rectangles}" fill="#ffc02e" fill-opacity=".16"/>
    <path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/>
    <g fill="none" stroke-width="4" stroke-linejoin="round"><path d="${rectangles}" stroke="url(#eg-light)"/><path d="${squares}M${X(0)} ${Y(0)}L${X(END)} ${Y(END)}" stroke="url(#eg-dark)"/></g>${dots}`;
}

/* The newest version: "could you redraw it to match our other tile design" (user, the same day). The same board, in the style of the other topic tiles:
   lines 5 thick, a few dots with a white ring, only where lines meet and on the diagonal, and one open ring as the main point, as on Number Theory.
   The point is (3, 3), where the two squares and the two equal rectangles meet. The two shades are now in the lines: the half above the diagonal is light, the half
   below it is dark, as the light and dark lines on Probability. No dots behind the words.
   Also tried: true squares that run past the frame, the same cut again and again along the diagonal, one shade, L shapes at every dot of the diagonal, and
   quarter circles at the corners, as on Geometry. Page with all the tiles: calculus-euclid-gnomon-compare.html. */
const RING = 2.2;
export function euclidGnomon() {
  const at = (i, j) => `${X(i)} ${Y(j)}`, ink = (i, j) => `url(#eg-${j > i ? "pale" : "deep"})`;
  const dot = ([i, j]) => `<circle cx="${X(i)}" cy="${Y(j)}" r="${5 + RING}" fill="#fff"/><circle cx="${X(i)}" cy="${Y(j)}" r="5" fill="${ink(i, j)}"/>`;
  let grid = "";
  for (let i = 0; i < DOTS; i++) grid += `M${X(i)} 20V180M-6 ${Y(i)}H206`;
  const above = `M${at(0, 0)}V${Y(END)}H${X(END)}M${at(0, CUT)}H${X(CUT)}V${Y(END)}`, below = `M${at(0, 0)}H${X(END)}V${Y(END)}M${at(CUT, 0)}V${Y(CUT)}H${X(END)}`;
  return `<defs>${shade("eg-pale", ["#ffe9b5", "#ffd882", "#ffc64a"])}${shade("eg-deep", ["#ffdf95", "#f9b930", "#ea9a00"])}</defs>
    <rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".3" stroke-width="1.1"/>
    <path d="${box(0, CUT, CUT, END)}${box(CUT, 0, END, CUT)}" fill="#ffc02e" fill-opacity=".2"/>
    <g fill="none" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${above}" stroke="url(#eg-pale)"/><path d="${below}M${at(0, 0)}L${at(END, END)}" stroke="url(#eg-deep)"/></g>
    ${[[CUT, END], [0, CUT], [CUT, 0], [END, 0], [END, CUT], [2, 2], [4, 4], [END, END]].map(dot).join("")}
    <circle cx="${X(CUT)}" cy="${Y(CUT)}" r="${7.5 + RING}" fill="#fff"/><circle cx="${X(CUT)}" cy="${Y(CUT)}" r="6" fill="#fff" stroke="#ea9a00" stroke-width="3"/>`;
}
