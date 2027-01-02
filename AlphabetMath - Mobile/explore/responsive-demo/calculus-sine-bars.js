/* DRAFT: "just do a sine wave in blocks/bars" (user, 2027-01-01). One full wave, drawn only with bars: no line, no square wave, no dots.
   All bars are 20 wide and start from a middle line. Each bar ends on the real wave, at the middle of the bar. The color goes from light to dark along
   the wave, like the lines on the other tiles. The three waves, newest last (sineBars() draws the newest):
   upFirst     the first version: up, then down.
   downFirst   "flip the sine wave around, switch its orientation": down, then up. The middle is higher, so the low bars stay above the words.
   slope       "could you do the derivative instead here": the derivative of downFirst. downFirst is -sin, so this is -cos: bars go down where that wave
               falls, and up where it rises. Here the bars stand on the other half of the step (`start`): the highest bar is alone in the middle of the
               tile, and no bar has the height 0. The frame cuts the first and the last bar in half.
   Also tried: 8 bars (two bars of the same height on top), 6 bars (looks like steps), bars with an outline, and bars down to the bottom of the tile (yellow behind the words).
   Page: calculus-sine-bars.html. Nothing here changes the app or the demo. */
const f2 = (v) => +v.toFixed(2);
const W = 20, GAP = 3, turn = (x) => x * 2 * Math.PI / 200;   // one full wave = the width of the tile
const WAVES = {
  upFirst: { middle: 106, tall: 48, start: 0, height: (x) => Math.sin(turn(x)) },
  downFirst: { middle: 84, tall: 44, start: 0, height: (x) => -Math.sin(turn(x)) },
  slope: { middle: 84, tall: 44, start: -W / 2, height: (x) => -Math.cos(turn(x)) },
};
export const INK = `<defs><linearGradient id="sb-side" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="0"><stop offset="0" stop-color="#ffdc8c"/><stop offset=".5" stop-color="#ffbe2b"/><stop offset="1" stop-color="#ea9a00"/></linearGradient></defs>`;
export function sineBars(wave = "slope") {
  const { middle, tall, start, height } = WAVES[wave];
  let grid = "", bars = "";   // one grid square = one bar, and the bars start on a grid line
  for (let y = middle % W; y < 180; y += W) grid += `M-6 ${f2(y)}H206`;
  for (let x = start; x <= 200; x += W) {
    grid += `M${x} 20V180`; if (x === 200) break;
    const end = middle - tall * height(x + W / 2);
    bars += `<rect x="${f2(x + GAP / 2)}" y="${f2(Math.min(end, middle))}" width="${W - GAP}" height="${f2(Math.abs(end - middle))}" rx="4"/>`;
  }
  return `<rect x="-6" y="-6" width="212" height="212" fill="#fff"/><path d="${grid}" fill="none" stroke="#ffc02e" stroke-opacity=".32" stroke-width="1.1"/><g fill="url(#sb-side)">${bars}</g>`;
}
