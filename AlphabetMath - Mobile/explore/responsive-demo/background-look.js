/* ON THE WEBSITE SINCE THE EVENING OF 2027-01-01 ("website too", user): zmath/tile-covers.js. The demo does not load this file anymore.
   It stays here for its older versions and its notes. */
/* DEMO: the big faded background of Algebra (Menu, Library, Lab). Geometry's is at the end of geometry-look.js.
   The tile, the cartridge and the pop-up stay as they are (popArt: null = the pop-up's usual drawing).
   The real app is not changed. To go back, delete this file's line in components.jsx and its name in index.html. */
import { injectComposedDefs, ZMATH_COMPOSED } from "./tile-covers.js";

injectComposedDefs();

/* "make it a little bigger" (user, 2027-01-01): 1.15 times the website's size. A smaller box shows the drawing bigger,
   around its own center (100, 99.25). Tried the same day: 1.5 times and 1.3 times, both too big */
const alg = ZMATH_COMPOSED.algebra;
alg.popArt = null;
alg.tileArt = alg.art;
alg.tileArtView = alg.labArtView = "13.04 12.29 173.91 173.91";
