/* DEMO: the Geometry TILE, "number 2" (user, 2026-12-27): two tilted squares from the user's
   Bhaskara picture, turned 10 degrees clockwise, with Bhaskara's spiral inside the smaller one.
   No shading, no dots, slightly rounded corners.
   Only the tile changes: the cartridge and the faded backgrounds keep the real drawing.
   One step back: geometry-tile-tilted-backup.js holds the tile from before this one. */
const DRAWING = `<path d="M140.9 122.4 L91.3 104" fill="none" stroke="url(#geo-tz-grad)" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M77.6 140.9 L96 91.3" fill="none" stroke="url(#geo-tz-grad)" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M59.1 77.6 L108.7 96" fill="none" stroke="url(#geo-tz-grad)" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M122.4 59.1 L104 108.7" fill="none" stroke="url(#geo-tz-grad)" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.3 104 L96 91.3 L108.7 96 L104 108.7 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M160.5 91.2 Q166 96.2 161.1 101.8 L108.8 160.5 Q103.8 166 98.2 161.1 L39.5 108.8 Q34 103.8 38.9 98.2 L91.2 39.5 Q96.2 34 101.8 38.9 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M141.1 119 Q142.3 122.9 138.4 124.1 L81 141.1 Q77.1 142.3 75.9 138.4 L58.9 81 Q57.7 77.1 61.6 75.9 L119 58.9 Q122.9 57.7 124.1 61.6 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;

const tile = document.getElementById("geo-tile-composed");
const old = tile && tile.querySelector('use[href="#geo-cover-tz"]');
if (old) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.id = "geo-demo-tilt";
  g.innerHTML = DRAWING;
  old.replaceWith(g);
}
