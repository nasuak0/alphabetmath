/* RESPONSIVE DEMO copy of zmath/picker-screens.jsx. Every change is marked "DEMO:". */
/* Home + Topics trays — React port of the Design Lab study's "Home — shelves"
   and "Topics — grid" screens, 1:1 with the study's cemented look (flat molded
   cartridges, nested corner badges, capsule heads, ghost art). Spec + effective
   cascade values: scraps/port-plan-home-topics.md. Same shell pattern as
   lab-screen.jsx: a 980×612 canvas scaled to cover the tray. Styles: picker.css
   (+ base tile material from lab.css, both scoped under .lab-spot). */
import React from "react";
import { ZMATH_TOPICS, ZMATH_PROJECTS, ZMATH_TByID, ZMATH_PByID } from "./data.js";
import { ZMATH_COMPOSED } from "./tile-covers.js";
import { fullTrayW } from "./screen-size.js"; /* DEMO: */
const { useState: uS, useEffect: uE, useLayoutEffect: uLE, useRef: uR } = React;

/* study ink/deep per topic (Design Lab data, verbatim) */
const PICKER_ART = {
  algebra:  { ink: '#b51f57', deep: '110,20,55' },
  geometry: { ink: '#bd5410', deep: '150,60,12' },
  calculus: { ink: '#e38d0a', deep: '180,110,5' },
  linalg:   { ink: '#2a3db0', deep: '25,38,120' },
  numberth: { ink: '#0e7d64', deep: '8,95,75' },
  prob:     { ink: '#5e2ba6', deep: '74,30,120' },
  analysis: { ink: '#c4441f', deep: '150,45,18' },
  logic:    { ink: '#ad2429', deep: '140,30,36' },
};
const GEO_BOLD = '--gs:rgba(224,112,42,0.9);--gst:rgba(232,130,62,0.82);--gw:2.6;';
function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
/* composed art svg — kind: 'tile' (TOPIC 0X + name baked), 'cart' (INTERACTIVE
   DEMO + title baked), 'tileArt' (wordless, for ghosts: the TILE's drawing where it
   differs from the cartridge's, otherwise falls back to 'art').
   tileArtView = optional viewBox for that ghost; a bigger 2nd number moves it up.
   libArt = optional different drawing for the Library ghost only.
   homeArtView = optional viewBox for the Home ghost only; a bigger box draws it smaller
   labGhost = Home and Library show the Lab's big background (as wide as the whole tray), pushed to the right; its Library size is in picker.css
   ghostTurn = optional turn in degrees for the Home and Library ghosts (minus = counter-clockwise) */
function artSvg(topicId, kind, onHome) {
  const extra = topicId === 'geometry' ? GEO_BOLD : '';
  const ownTile = (kind === 'tileArt' || kind === 'libArt') && ZMATH_COMPOSED[topicId][kind];
  const view = (ownTile && ((onHome && ZMATH_COMPOSED[topicId].homeArtView) || ZMATH_COMPOSED[topicId].tileArtView)) ||
    '0 0 200 200';
  /* let the big outer squares run on to the tray's edge instead of stopping at the svg box */
  const spill = ownTile ? 'overflow:visible;' : '';
  return '<svg viewBox="' + view + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"' +
    ' style="' + extra + spill + 'color:rgb(' + hex2rgb(PICKER_ART[topicId].ink) + ')">' +
    '<use href="' + (ZMATH_COMPOSED[topicId][kind] || ZMATH_COMPOSED[topicId].art) + '"' +
    (ownTile && ZMATH_COMPOSED[topicId].ghostTurn ? ' transform="rotate(' + ZMATH_COMPOSED[topicId].ghostTurn + ' 100 100)"' : '') + '></use></svg>';
}
function clampN(v, min, max) { return Math.max(min, Math.min(max, v)); }

/* open pulse — Lab behavior: pop the selected tile, then open */
function pulseSel(scrRef) {
  const el = scrRef.current && scrRef.current.querySelector('.ptile.sel');
  if (!el) return;
  el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
  el.addEventListener('animationend', () => el.classList.remove('pulse'), { once: true });
}

/* POSTER paper width, in study units. The study drew 980; 1080 is the framing
   that keeps the 5th tile and 4th cartridge cut by the right edge (tile 5 spans
   944–1154, cart 4 spans 940–1224, so a 1080 edge slices both) — the iPad view
   the design was tuned on. Pinning WIDTH (not the whole 980×612 shape) is what
   makes poster scale up on a wide display: the paper always spans the full tray
   like the Lab screen, so scale = trayW / 1080 and every study number rides it. */
const POSTER_W = 1080;
/* vertical floor: two shelves = head (34 + 12 gap) + 184 rail, ×2, + 24 between.
   Below this the shelves would clip, so the fit falls back to height-binding. */
const POSTER_MIN_H = 500;

/* fill the tray: scale the 980×612 design so it covers, stretch the logical
   canvas to the tray footprint (same recipe as lab-screen.jsx) */
/* DEMO: paper sizes for the big tiles.
   HOME: 4 tiles and a sliver of the 5th span 980 units when the side bar is closed.
   LIBRARY: 4 tiles and their gaps span 1020 units when the side bar is closed. */
const HOME_W = 980;
const LIB = { tile: 218, gapX: 20, side: 24, fullW: 1020, minH: 414, minTile: 180, maxCols: 4, minCols: 2 };

/* DEMO: Home. One zoom from the full window, so the tray's own width never matters:
   a narrower tray just shows less of the row and its right edge cuts the last card.
   Short windows (user, 2026-12-26: "make it more like our library menu"): the tiles
   stop shrinking at 200 px, the live site's size, and the tray scrolls instead. Only a
   very thin tray goes a bit lower. BAR_TAKES is the height the tray lost when the top bar
   stopped shrinking; counting it back in keeps the tiles the size they were before that.
   The last number keeps wide, short windows from showing all 8 tiles at once. */
const HOME_ROW_H = 222, BAR_TAKES = 28;
function fitHome(w, h) {
  const full = fullTrayW();
  /* up to iPad size the two rows may use nearly all the height; past that, bigger
     displays keep a little more air above and below them (520 instead of 500) */
  const base = (1180 - 150) / HOME_W;
  const smallest = Math.max(clampN((h + BAR_TAKES) / HOME_ROW_H, 0.8, 200 / 218), full / 1600);
  const s = Math.min(full / HOME_W, Math.max(Math.min(base, h / POSTER_MIN_H), h / 520, smallest));
  return { scale: s, cw: w / s, ch: h / s, artW: (full * 0.64) / s };
}
/* DEMO: Library. Use the most tiles per row (4, 3, 2) that can still be at least
   minTile px wide, then zoom so that row fills the tray. Never one per row (user,
   2026-12-26: "never break it down to one, keep it two that you can scroll on x axis
   and y axis"): when two do not fit, they stay large and the tray scrolls sideways too.
   There the first tile always fits whole with 24 of the second one showing, even when
   that makes it a little smaller, so it never looks like one column.
   Bigger displays grow the tiles until both rows of 4 just fit the height. */
function fitLibrary(w, h) {
  const base = (1180 - 150) / LIB.fullW;
  const top = Math.max(base, Math.min(fullTrayW() / LIB.fullW, h / LIB.minH));
  let cols = LIB.maxCols, s = 1;
  for (; cols >= LIB.minCols; cols--) {
    s = Math.min(top, w / (cols * LIB.tile + (cols - 1) * LIB.gapX + 2 * LIB.side));
    if (LIB.tile * s >= LIB.minTile) return { scale: s, cw: w / s, ch: h / s, cols };
  }
  s = Math.min(top, w / (LIB.side + LIB.tile + LIB.gapX + 24));
  return { scale: s, cw: w / s, ch: h / s, cols: LIB.minCols, sideways: true };
}

function useFit(stageRef, poster, fitPoster) {
  const [fit, setFit] = uS({ scale: 1, cw: 980, ch: 612 });
  uLE(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      const w = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (w <= 0 || h <= 0) return;
      if (poster) {
        setFit(fitPoster(w, h)); /* DEMO: each page has its own rule, above */
        return;
      }
      /* scale up to fill, uncapped — identical to lab-screen.jsx */
      const scale = Math.min(w / 980, h / 612);
      /* STRETCH: the app's own fit — canvas stretched to the tray and --grow
         re-sizing the furniture inside it. Toggled by the "Screen fit" tweak. */
      setFit({ scale, cw: w / scale, ch: h / scale });
    };
    measure();
    const ro = new ResizeObserver(() => requestAnimationFrame(measure));
    ro.observe(el);
    return () => ro.disconnect();
  }, [poster]);
  return fit;
}

/* the study's flat molded tile: gradient rim (::before via .fc), white card,
   composed cover, nested corner badge */
function FlatTile({ t, w, h, sel, art, onClick }) {
  return (
    <div className={'ptile fc' + (sel ? ' sel' : '')} onClick={onClick}
         style={{ '--c1': t.grad[0], '--c2': t.grad[1], '--deep': PICKER_ART[t.id].deep, ...(w ? { width: w + 'px', height: h + 'px' } : {}) }}>
      <span className="pring"></span>
      <div className="pcard"><div className="coverwrap" dangerouslySetInnerHTML={{ __html: art }}></div></div>
      <span className="psym"><span>{t.sym}</span></span>
    </div>
  );
}

/* ---- HOME: two capsule-headed glide shelves on the paper ground ---------- */
const HG_STRETCH = { pad: 24, gap: 16, tW: 207, tH: 154, cW: 279, cH: 154 };
/* POSTER — the Design Lab study's own shelf numbers, verbatim (explore/Design
   Lab.html HG). Used at --grow 1 on the Lab screen's own canvas, so the tiles,
   cartridges, selection ring and badges are all exactly the study's size while
   the paper matches the Lab's width. */
const HG_POSTER = { pad: 24, gap: 16, tW: 218, tH: 162, cW: 294, cH: 162 }; /* DEMO: July size */
/* CONSOLE PROMOTION — Lab's mechanism: the selected card is handed a REAL bigger
   size (Lab: 96 -> 196), so it inherits lab.css's width/height/padding/radius/badge
   bounce transitions and genuinely shoves its neighbours along the row.
   Ceiling 1.18: the card grows about its lane's centre, so half of
   (162*g*PROMO - 184*g) travels up into the 12px gap between a shelf's capsule
   head and its rail. At 1.18 that overhang is ~4 units, leaving ~8 of air under
   the head; past ~1.18 the growing card starts covering its own header. This is
   a property of the two-shelf layout, not a preference. */
const PROMO = 1.12;
/* GROW: the tray fills the pane, so on a wide screen the logical canvas is
   stretched past the 980 design width. grow spends that surplus on the fixed
   composition instead of leaving it as empty ground. 1 = design size, never less.
   HOME: iPad composition, just bigger — the shelves stay sliding rails (a cut
   right edge is the design, same as on iPad). cw/980 is how far THIS tray is
   stretched past the design width, so it is exactly 1 on the iPad (nothing grows
   there) and ~2 on a wide desktop. Capped by the vertical room: two capsule heads
   (44 + 12 each) + two rails + the 24 gap, plus 24 of slack so the shelves never
   sit flush against the tray edges.
   Ceiling 1.05: match the iPad's tile/cartridge size and only SLIGHTLY grow it to
   suit the wider screen. The tray's own scale (~1.32 on the Dell) already enlarges
   everything; grow is a small extra nudge on top, not a second zoom. At 1.2 the
   tiles rendered ~346px on the Dell, near the Lab hero cartridge; 1.05 puts them
   ~303px, the same family as the Lab rail cartridge.
   CEILING 1.095 — REASON CHANGED. It used to enforce "the Menu demo cartridge must
   never out-size the Lab hero cartridge"; the user retired that rule when Menu got
   its own console promotion, and the promoted cartridge now does exceed Lab's hero
   (294 * 1.095 * PROMO ~= 380 logical units vs Lab's 322) by design. The cap stays
   at 1.095 purely for VERTICAL FIT: two capsule heads (44 + 12) + two rails (184g)
   + the 24 shelf gap must fit 612 and still leave room for the promoted card's
   overhang plus edge slack. Raising it squeezes that overhang, not the look. */
function growHome(cw, ch) {
  return clampN(Math.min(cw / 980, (ch - 160) / 368), 1, 1.095);
}
/* Lab's colOffset, ported to a row: walk the cards summing their REAL widths (the
   promoted one is genuinely wider), find the focused card's centre, then slide the
   row so that centre lands mid-tray. Clamped to the row ends exactly as before.
   promoIdx = -1 when this shelf holds no selection (only one card is ever
   promoted, app-wide — one hero, like Lab). */
function rowShift(count, focusIdx, promoIdx, w, wBig, cw, gap, pad) {
  let x = 0, c = 0;
  for (let i = 0; i < count; i++) {
    const ww = i === promoIdx ? wBig : w;
    /* DEMO: a card too wide for the tray starts at the left, so only its right side is cut */
    if (i === focusIdx) c = ww + 2 * pad > cw ? x + cw / 2 - pad : x + ww / 2;
    x += ww + gap;
  }
  /* DEMO: a row shorter than the tray starts at the left (it used to jump to the right) */
  if (x - gap + 2 * pad <= cw) return pad;
  return clampN(cw / 2 - c, cw - pad - (x - gap), pad);
}
export function HomeTray({ onOpen, fit }) {
  const poster = fit === 'poster';
  const [sel, setSel] = uS({ shelf: 1, key: 'p1' }); /* boot ringed on the Geometric Areas cartridge (Lab arrival rhythm) */
  const [shelf, setShelf] = uS(1);
  const [last, setLast] = uS({ topic: ZMATH_TOPICS[0].id, proj: ZMATH_PROJECTS[0].id });
  const stageRef = uR(null);
  const scrRef = uR(null);
  const { scale, cw, ch, artW } = useFit(stageRef, poster, fitHome);
  /* DEMO: in a short window the tray scrolls, so bring the picked card's row into view */
  const wrapRef = uR(null);
  const booted = uR(false);
  const scrolls = poster && ch < POSTER_MIN_H - 1;
  uE(() => {
    if (!booted.current) { booted.current = true; return; }
    const box = wrapRef.current, card = box && box.querySelector('.ptile.sel');
    if (!card || !scrolls) return;
    const row = card.closest('.hshelf'), rail = card.closest('.hrail');
    const bottom = row.offsetTop + row.offsetHeight;
    const top = row.offsetHeight + 12 > box.clientHeight ? bottom - rail.offsetHeight : row.offsetTop - 12;
    if (top < box.scrollTop) box.scrollTo({ top, behavior: 'smooth' });
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTo({ top: bottom - box.clientHeight, behavior: 'smooth' });
  }, [sel]);
  const HG = poster ? HG_POSTER : HG_STRETCH;
  const openItem = (s) => {
    if (!s) return;
    pulseSel(scrRef);
    if (s.shelf === 0) onOpen({ type: 'topic', data: ZMATH_TByID[s.key] });
    else onOpen({ type: 'project', data: ZMATH_PByID[s.key] });
  };
  /* Lab tap rhythm: first tap rings, second tap opens */
  const pick = (sh, key) => () => {
    if (sel && sel.shelf === sh && sel.key === key) { openItem(sel); return; }
    setShelf(sh); setSel({ shelf: sh, key });
    setLast((l) => (sh === 0 ? { ...l, topic: key } : { ...l, proj: key }));
  };
  /* ←/→ move within the shelf, ↑/↓ hop shelves (to the remembered pick), Enter opens */
  uE(() => {
    const onKey = (e) => {
      if (e.key === 'Enter') { openItem(sel); return; }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return;
      e.preventDefault();
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        const sh = e.key === 'ArrowUp' ? 0 : 1;
        setShelf(sh); setSel({ shelf: sh, key: sh === 0 ? last.topic : last.proj });
        return;
      }
      const back = e.key === 'ArrowLeft';
      if (shelf === 0) {
        const j = Math.max(0, ZMATH_TOPICS.findIndex((t) => t.id === last.topic));
        const id = ZMATH_TOPICS[(j + (back ? -1 : 1) + ZMATH_TOPICS.length) % ZMATH_TOPICS.length].id;
        setSel({ shelf: 0, key: id }); setLast((l) => ({ ...l, topic: id }));
      } else {
        const j = Math.max(0, ZMATH_PROJECTS.findIndex((p) => p.id === last.proj));
        const id = ZMATH_PROJECTS[(j + (back ? -1 : 1) + ZMATH_PROJECTS.length) % ZMATH_PROJECTS.length].id;
        setSel({ shelf: 1, key: id }); setLast((l) => ({ ...l, proj: id }));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sel, shelf, last]);
  const ghostTopic = sel ? (sel.shelf === 0 ? sel.key : ZMATH_PByID[sel.key].topic) : null;
  const g = poster ? 1 : growHome(cw, ch);
  /* DELL-ONLY vertical ease. The two shelves need 498 study units of height
     (41 capsule + 12 gap + 184 rail, twice, + the 24 between). The iPad's paper
     is 568 units tall — 35 units of margin top and bottom. A proportionally
     WIDER tray (the Dell: 2.03 vs the iPad's 1.90) yields a shorter paper — 533
     units — halving that margin to 17, which reads as the Field capsule jammed
     against the top edge. So take the difference out of the card height, but ONLY
     on the trays that are actually short: 1 at the iPad's 568 and above (nothing
     changes there), easing to 0.94 on the widest trays. */
  const vsh = poster ? clampN(ch / 568, 0.94, 1) : 1;
  const tW = Math.round(HG.tW * g), tH = Math.round(HG.tH * g * vsh);
  const cW = Math.round(HG.cW * g), cH = Math.round(HG.cH * g * vsh), gap = Math.round(HG.gap * g), pad = Math.round(HG.pad * g);
  /* POSTER keeps the study's own behaviour: no real-size promotion at all — the
     selected card just gets the 3% transform nudge (picker.css). STRETCH keeps
     the app's console promotion, where the card genuinely grows and shoves its
     neighbours along the row. */
  const promo = poster ? 1 : PROMO;
  const tWs = Math.round(tW * promo), tHs = Math.round(tH * promo);
  const cWs = Math.round(cW * promo), cHs = Math.round(cH * promo);
  const tSel = sel && sel.shelf === 0 ? ZMATH_TOPICS.findIndex((t) => t.id === sel.key) : -1;
  const pSel = sel && sel.shelf === 1 ? ZMATH_PROJECTS.findIndex((p) => p.id === sel.key) : -1;
  const tShift = rowShift(ZMATH_TOPICS.length, Math.max(0, ZMATH_TOPICS.findIndex((t) => t.id === last.topic)), tSel, tW, tWs, cw, gap, pad);
  const cShift = rowShift(ZMATH_PROJECTS.length, Math.max(0, ZMATH_PROJECTS.findIndex((p) => p.id === last.proj)), pSel, cW, cWs, cw, gap, pad);
  /* DEMO: background art. Same size at every window width. It stands where it does
     today (5% past the right edge) until the tray gets narrow; then it stops at the
     second tile instead of sliding left under the first one. */
  const artL = Math.max(pad + tW + gap, cw * 1.05 - (artW || 0));
  /* artW is 64% of the full tray; the Lab's background is as wide as all of it, and starts at the second tile */
  const labGhost = ghostTopic && ZMATH_COMPOSED[ghostTopic].labGhost;
  const artStyle = poster && artW ? { width: (labGhost ? artW / 0.64 : artW) + 'px', left: (labGhost ? pad + tW + gap : artL) + 'px', right: 'auto' } : null;
  return (
    /* TRAY-CONTAINMENT RULE (permanent): tiles are children of .scr, one scaling
       unit with the tray (Lab pattern). Never wrap them in a separate island. */
    <div className="lab-stage" ref={stageRef}>
      <div className="heroScale" style={{ width: cw * scale, height: ch * scale }}>
        <div className="scr" ref={scrRef} data-screen-label="Home — shelves tray" data-layout="home" data-ghost="bold"
             data-screenfit={poster ? 'poster' : 'stretch'}
             style={{ '--grow': g, '--vsh': vsh, transform: 'scale(' + scale + ')', width: cw + 'px', height: ch + 'px' }}>
          {/* DEMO: the art sits next to the scrolling part, not inside it, so it stays still */}
          {ghostTopic && <div className="ghost gtop" key={ghostTopic} data-topic={ghostTopic} style={artStyle} dangerouslySetInnerHTML={{ __html: artSvg(ghostTopic, 'tileArt', true) }}></div>}
          <div className={'hwrap' + (scrolls ? ' scrolls' : '')} ref={wrapRef}>
            <div className="hshelf topics on">
              <div className="hhead"><span className="spill">Field <b>{ZMATH_TByID[last.topic].name}</b></span></div>
              <div className="hrail"><div className="hrow" style={{ gap: gap + 'px', transform: 'translateX(' + tShift.toFixed(1) + 'px)' }}>
                {ZMATH_TOPICS.map((t, i) => (
                  <FlatTile key={t.id} t={t} w={i === tSel ? tWs : tW} h={i === tSel ? tHs : tH} art={artSvg(t.id, 'tile')}
                            sel={i === tSel} onClick={pick(0, t.id)} />
                ))}
              </div></div>
            </div>
            <div className="hshelf carts on">
              <div className="hhead"><span className="spill">Demo <b>{ZMATH_PByID[last.proj].title}</b></span></div>
              <div className="hrail"><div className="hrow" style={{ gap: gap + 'px', transform: 'translateX(' + cShift.toFixed(1) + 'px)' }}>
                {ZMATH_PROJECTS.map((p, i) => (
                  <FlatTile key={p.id} t={ZMATH_TByID[p.topic]} w={i === pSel ? cWs : cW} h={i === pSel ? cHs : cH} art={artSvg(p.topic, 'cart')}
                            sel={i === pSel} onClick={pick(1, p.id)} />
                ))}
              </div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- TOPICS: 4×2 grid of Lab-DNA topic tiles + center-right ghost -------- */
/* 4 cols (218) + 3 gaps (20) inside .tgrid's 40px side padding; 2 rows (158) +
   1 gap (22) inside its 44/32 top/bottom padding. Whichever binds first caps grow.
   Ceiling 1.2, same band as HOME (between the Lab mini and selected cartridge).
   Unbounded, the height limit alone took these to 1.56 (~406px tiles), past the
   Lab hero cartridge. */
function growTopics(cw, ch) {
  return clampN(Math.min((cw - 80) / 932, (ch - 76) / 338), 1, 1.095);
}
/* DEMO (user, 2026-12-26: "add a scroll wheel inside the main tray for library, imagine 4
   more invisible tiles at the bottom of our list"): the Library always scrolls. LIB_ROOM
   empty tiles follow the real ones. On a display tall enough to show that row too, a bit
   more empty space is added so it still moves by LIB_MOVE, about half a row. */
const LIB_ROOM = 4, LIB_MOVE = 90;
const LIB_TOP = 44, LIB_END = 32, LIB_TILE_H = 158, LIB_GAP_Y = 22;   /* same as demo.css */
function libraryEnd(ch, cols) {
  const rows = Math.ceil((ZMATH_TOPICS.length + LIB_ROOM) / cols);
  const list = LIB_TOP + rows * LIB_TILE_H + (rows - 1) * LIB_GAP_Y + LIB_END;
  return LIB_END + Math.max(0, ch + LIB_MOVE - list);
}
/* the small bar on the right: shows where you are, and you can drag it */
function TrayScrollBar({ box, scale, watch }) {
  const barRef = uR(null), drag = uR(null);
  uLE(() => {
    const el = box.current, bar = barRef.current, thumb = bar.firstChild;
    const place = () => {
      const hidden = el.scrollHeight - el.clientHeight, room = bar.clientHeight;
      const long = Math.max(36, room * el.clientHeight / el.scrollHeight);
      bar.style.visibility = hidden > 1 ? '' : 'hidden';
      thumb.style.height = long + 'px';
      thumb.style.transform = 'translateY(' + (hidden > 1 ? (room - long) * el.scrollTop / hidden : 0) + 'px)';
    };
    place();
    el.addEventListener('scroll', place, { passive: true });
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', place); ro.disconnect(); };
  }, [watch]);
  const down = (e) => {
    e.preventDefault();
    drag.current = { y: e.clientY, from: box.current.scrollTop };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current, el = box.current;
    if (!d) return;
    const room = barRef.current.clientHeight - barRef.current.firstChild.offsetHeight;
    if (room > 0) el.scrollTop = d.from + (e.clientY - d.y) / scale * (el.scrollHeight - el.clientHeight) / room;
  };
  const up = () => { drag.current = null; };
  return (
    <div className="tray-bar" ref={barRef} aria-hidden="true" onWheel={(e) => { box.current.scrollTop += e.deltaY; }}>
      <span onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}></span>
    </div>
  );
}

export function TopicsTray({ onOpen, fit }) {
  const poster = fit === 'poster';
  const [sel, setSel] = uS('numberth'); /* boot ringed on the Number Theory tile */
  const stageRef = uR(null);
  const scrRef = uR(null);
  const { scale, cw, ch, cols = 4, sideways } = useFit(stageRef, poster, fitLibrary);
  /* DEMO: the grid scrolls now, so bring a half-hidden pick fully into view */
  const gridRef = uR(null);
  const booted = uR(false);
  uE(() => {
    if (!booted.current) { booted.current = true; return; }
    const g = gridRef.current, el = g && g.querySelector('.ptile.sel');
    if (!el) return;
    const top = el.offsetTop - 30, bottom = el.offsetTop + el.offsetHeight + 24;
    const left = el.offsetLeft - LIB.side, right = el.offsetLeft + el.offsetWidth + LIB.side;
    let x = g.scrollLeft, y = g.scrollTop;
    if (top < y) y = top; else if (bottom > y + g.clientHeight) y = bottom - g.clientHeight;
    if (left < x) x = left; else if (right > x + g.clientWidth) x = right - g.clientWidth;
    if (x !== g.scrollLeft || y !== g.scrollTop) g.scrollTo({ left: x, top: y, behavior: 'smooth' });
  }, [sel]);
  const open = (id) => { pulseSel(scrRef); onOpen({ type: 'topic', data: ZMATH_TByID[id] }); };
  uE(() => {
    const onKey = (e) => {
      const N = ZMATH_TOPICS.length;
      if (e.key === 'Enter') { if (sel) open(sel); return; }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return;
      e.preventDefault();
      /* DEMO: up and down follow however many tiles are in a row right now */
      setSel((id) => {
        const j = ZMATH_TOPICS.findIndex((t) => t.id === id);
        if (j < 0) return ZMATH_TOPICS[0].id;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') return ZMATH_TOPICS[(j + (e.key === 'ArrowLeft' ? -1 : 1) + N) % N].id;
        const rows = Math.ceil(N / cols);
        const row = (Math.floor(j / cols) + (e.key === 'ArrowUp' ? -1 : 1) + rows) % rows;
        return ZMATH_TOPICS[Math.min(N - 1, row * cols + (j % cols))].id;
      });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sel, cols]);
  return (
    /* TRAY-CONTAINMENT RULE (permanent): tiles are children of .scr, one scaling
       unit with the tray (Lab pattern). Never wrap them in a separate island. */
    <div className="lab-stage" ref={stageRef}>
      <div className="heroScale" style={{ width: cw * scale, height: ch * scale }}>
        <div className="scr" ref={scrRef} data-screen-label="Topics — grid tray" data-layout="topics" data-ghost="bold"
             data-screenfit={poster ? 'poster' : 'stretch'}
             style={{ '--cols': cols, '--grow': poster ? 1 : growTopics(cw, ch), transform: 'scale(' + scale + ')', width: cw + 'px', height: ch + 'px' }}>
          {sel && <div className="ghost" key={sel} data-topic={sel} dangerouslySetInnerHTML={{ __html: artSvg(sel, ZMATH_COMPOSED[sel].libArt ? 'libArt' : 'tileArt') }}></div>}
          <div className={'tgrid' + (sideways ? ' sideways' : '')} ref={gridRef}
               style={poster ? { paddingBottom: libraryEnd(ch, cols) + 'px' } : null}>
            {ZMATH_TOPICS.map((t) => (
              <FlatTile key={t.id} t={t} art={artSvg(t.id, 'tile')} sel={sel === t.id}
                        onClick={() => { if (sel === t.id) open(t.id); else setSel(t.id); }} />
            ))}
            {poster && Array.from({ length: LIB_ROOM }, (_, i) => <span key={'room' + i} className="tile-room" aria-hidden="true"></span>)}
          </div>
          {poster && <TrayScrollBar box={gridRef} scale={scale} watch={cw + '|' + ch + '|' + cols} />}
        </div>
      </div>
    </div>
  );
}
