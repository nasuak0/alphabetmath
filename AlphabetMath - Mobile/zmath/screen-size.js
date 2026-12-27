/* Responsive sizes: one place that knows how big the display is.
   Home, Library and the side bar all ask this file, so they always agree.

   The rule (user, 2026-12-26): the things INSIDE the main tray are sized for the
   whole window, not for the room that happens to be left over. So opening the
   side bar or shrinking the window never shrinks the tiles; only a bigger
   display (or a shorter one) changes them. */

const BASE_W = 1180;        /* the iPad window the design was tuned on */
const RAIL_CLOSED = 112;    /* side bar, closed, at normal size */
const RAIL_NEEDS = 605;     /* height the side bar needs, when open, to show everything */
const RAIL_ENDS = 36;       /* empty space above (18) and below (18) it */
const STAGE_SIDES = 38;     /* empty space left (8) and right (30) of the tray */

/* Side bar ICON size: normal up to 1180 wide, 20% bigger at 1920, never above 35%.
   In a short window it keeps its normal size and scrolls (user, 2026-12-26: "instead
   of making the side bar small ... make it a scroll down to see icon option"). The
   3% it may shrink is only so a nearly tall enough window does not need to scroll. */
const BAR_MIN = 0.97;      /* the side bar and the top bar both stop shrinking here */
const heightK = () => (window.innerHeight - RAIL_ENDS) / RAIL_NEEDS;
export function railK() {
  const byWidth = Math.max(1, 1 + (window.innerWidth - BASE_W) * (0.2 / 740));
  return Math.max(BAR_MIN, Math.min(byWidth, heightK(), 1.35));
}

/* Top bar size: the same rule as the side bar (user, 2026-12-26: "give the top bar the
   same rule"), so it keeps its normal size in short windows. Never bigger than normal.
   responsive.css reads the number as --bar-k. */
const root = document.documentElement;
let barK = 1;
function setBar() {
  barK = Math.max(BAR_MIN, Math.min(1, heightK()));
  root.style.setProperty('--bar-k', barK.toFixed(4));
}

/* Side bar WIDTH (user, 2026-12-26): the same number as the top bar's height, read from
   the real top bar and handed to responsive.css as --side-w. In a short window neither one gets
   thin, and the side bar scrolls ("just allow for us to scroll down on it"). */
let barH = 81.5;   /* top bar height at normal size, until the real one is on screen */
let sideK = 1;
export const railNow = () => sideK;
function matchBar() {
  const bar = document.querySelector('.topics-hero');
  const real = bar ? bar.getBoundingClientRect().height : 0;
  if (real > 10) barH = real / barK;   /* the top bar is hidden while you read a note */
  sideK = railK();
  root.style.setProperty('--side-w', (barH * barK).toFixed(2) + 'px');
  root.style.setProperty('--rail-k', sideK.toFixed(4));
}
/* called by the side bar for every page, because every page draws its own top bar */
const barWatch = new ResizeObserver(matchBar);
export function followTopBar() {
  matchBar();
  const bar = document.querySelector('.topics-hero');
  if (bar) barWatch.observe(bar);
  return () => barWatch.disconnect();
}
const onSize = () => { setBar(); matchBar(); };
onSize();
window.addEventListener('resize', onSize);

/* How wide the main tray is with the side bar closed. Windows narrower than the
   iPad count as iPad-sized: that is what keeps the tiles large in split screen.
   The side bar's 3% shrink does not count, so it never changes the tiles or the art. */
export function fullTrayW() {
  return Math.max(BASE_W, window.innerWidth) - RAIL_CLOSED * Math.max(1, railK()) - STAGE_SIDES;
}
