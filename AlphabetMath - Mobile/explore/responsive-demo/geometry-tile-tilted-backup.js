/* DEMO: the Geometry TILE with its middle square tilted more (user, 2026-12-26).
   The middle square leans 31.7 degrees (19.9 in the real tile), the same lean as the big
   A-B-C-D square in the user's Bhaskara picture. The inside spiral is unchanged; the outer
   square is resized so the corners still touch.
   Only the tile changes: the cartridge and the faded backgrounds keep the real drawing.
   One step back: delete this file and its line in index.html. */
const TILTED = `<path d="M72.1 8.4 Q76.7 1.1 84 5.6 L93.7 11.6 A20 20 0 0 1 66.1 18.1 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M191.6 72.1 Q198.9 76.7 194.4 84 L188.4 93.7 A20 20 0 0 1 181.9 66.1 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M127.9 191.6 Q123.3 198.9 116 194.4 L106.3 188.4 A20 20 0 0 1 133.9 181.9 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M8.4 127.9 Q1.1 123.3 5.6 116 L11.6 106.3 A20 20 0 0 1 18.1 133.9 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M-19.7 91.7 Q-32.2 72.5 -13.1 60 L108.3 -19.7 Q127.5 -32.2 140 -13.1 L219.7 108.3 Q232.2 127.5 213.1 140 L91.7 219.7 Q72.5 232.2 60 213.1 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="4.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M72.1 8.4 Q76.7 1.1 84 5.6 L191.6 72.1 Q198.9 76.7 194.4 84 L127.9 191.6 Q123.3 198.9 116 194.4 L8.4 127.9 Q1.1 123.3 5.6 116 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M133.1 38.5 Q134.8 39.6 135.6 42.3 L139.6 55.6 A20 20 0 0 1 127 55.2 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M161.5 133.1 Q160.4 134.8 157.7 135.6 L144.4 139.6 A20 20 0 0 1 144.8 127 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M66.9 161.5 Q65.2 160.4 64.4 157.7 L60.4 144.4 A20 20 0 0 1 73 144.8 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M38.5 66.9 Q39.6 65.2 42.3 64.4 L55.6 60.4 A20 20 0 0 1 55.2 73 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M133.8 36.4 L116.8 25.9 A20 20 0 0 0 114.7 42.3 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M163.6 133.8 L174.1 116.8 A20 20 0 0 0 157.7 114.7 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M66.2 163.6 L83.2 174.1 A20 20 0 0 0 85.3 157.7 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M36.4 66.2 L25.9 83.2 A20 20 0 0 0 42.3 85.3 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M106.1 113 L119.3 117.8 A14 14 0 0 0 110.9 99.9 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M87 106.1 L82.2 119.3 A14 14 0 0 0 100.1 110.9 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M93.9 87 L80.7 82.2 A14 14 0 0 0 89.1 100.1 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M113 93.9 L117.8 80.7 A14 14 0 0 0 99.9 89.1 Z" fill="url(#geo-tz-wgrad)"/>
<path d="M106.1 113 L87 106.1 L93.9 87 L113 93.9 Z" fill="#fff"/>
<path d="M133.1 38.5 L106.1 113" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.35" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M161.5 133.1 L87 106.1" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.35" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M66.9 161.5 L93.9 87" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.35" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M38.5 66.9 L113 93.9" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.35" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M106.1 113 L87 106.1 L93.9 87 L113 93.9 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.35" stroke-linejoin="round"/>
<path d="M128 38.2 Q133.8 36.4 135.6 42.3 L161.8 128 Q163.6 133.8 157.7 135.6 L72 161.8 Q66.2 163.6 64.4 157.7 L38.2 72 Q36.4 66.2 42.3 64.4 Z" fill="none" stroke="url(#geo-tz-grad)" stroke-width="3.75" stroke-linejoin="round" stroke-linecap="round"/>`;

const tile = document.getElementById("geo-tile-composed");
const old = tile && tile.querySelector('use[href="#geo-cover-tz"]');
if (old) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.id = "geo-demo-tilt";
  g.innerHTML = TILTED;
  old.replaceWith(g);
}
