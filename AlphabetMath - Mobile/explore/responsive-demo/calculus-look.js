/* SINCE THE EVENING OF 2027-01-01 THE WEBSITE HAS the amber gold frame and "Two lovers" itself ("website too", user): zmath/tile-covers.js,
   #cal-lovers and #cal-lovers-cart. This file now only adds the older drawings for the Tweak panel and the draft pages (#cal-gold, #cal-waves).
   What follows is how it came to be.
   DEMO: the Calculus TILE and CARTRIDGE in a more golden yellow with a little amber (user, 2027-01-01: "make the calc tile more
   golden yellow, a little bit amber", then "yes, match it" for the cartridge), and since the same evening with the two smooth waves
   in a golden gradient ("go with our original, make the wave more golden, give it a gradient, a little orange yellow, the cartridge
   too, but keep the block background design"). So the big background and the pop-up keep the website's blocks (#cal-cover).
   The Lab's cartridge gets its frame and drawing, and the Lab's background its blocks, through PATCH in index.html.
   The real app is not changed. To go back to the blocks on tile and cartridge, use #cal-gold in the last loop and in PATCH. To take
   everything out, delete this file's line in components.jsx, its name in index.html and the Calculus lines in PATCH. */
import { injectComposedDefs, ZMATH_COMPOSED } from "./tile-covers.js";
import { twoWaves, goldenInk, GOLDEN } from "./calculus-real-waves.js";

/* "3 amber gold" (user, same day): the pick from the four new yellows on calculus-new-yellows.html. The waves and the light inside
   are mixed from the frame's two colors. Before it, the same day: frame #ffc81a, #efa200, waves #fbbd1c #ec9e00, #fdd045 #f6b41a,
   #fee796 #fcd772, and the website's light inside */
/* website's color -> amber gold */
const FRAME = ["#ffc02e", "#ea9a00"];   // was #f9c33c, #f39c12
const WAVES = {
  "#f7b53c": "#f9b520", "#f0930e": "#ea9a00",   // the big wave
  "#facf64": "#ffc847", "#f6af3c": "#f2a912",   // the top wave
  "#fde7ac": "#ffe3a1", "#fbd391": "#f5cd80",   // the faint wave
  "#fff6d7": "#fff4d9", "#fff0c4": "#ffefc9",   // the light yellow inside
};

injectComposedDefs();
const drawing = (id, art) => {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.id = id;
  g.innerHTML = art;
  document.getElementById("cal-cover").after(g);
};
/* Number 1 in gold, for "Current" in the Tweak panel (calculus-picks.js). It has its own gradients, because the background and the
   pop-up use #cal-cover too */
drawing("cal-gold", document.getElementById("cal-cover").innerHTML
  .replace(/(id="|url\(#)cal-/g, "$1cal-gold-")
  .replace(/#[0-9a-f]{6}/g, (c) => WAVES[c] || c));
/* the two smooth waves: a wave and its slope, from the real formulas (calculus-real-waves.js) */
drawing("cal-waves", GOLDEN + twoWaves(goldenInk));
/* the tile shows the two smooth waves until the Tweak panel puts its own pick there. The cartridge is the website's ("Two lovers") */
document.querySelector("#cal-tile-composed > use").setAttribute("href", "#cal-waves");
ZMATH_COMPOSED.calculus.frame = FRAME; // the same as on the website
