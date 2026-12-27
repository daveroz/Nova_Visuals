/*
 * Nova's motion, in two languages that work side by side. The lights, after a car's lights and its start-up (made for
 * the trip planner): lines drawn out from the middle, the display's frames traced by a small bright point, the figure
 * counting up, pages rising from the bottom, a light opening along the top and gliding along the tab bar, a
 * light running once round a round button, bars lighting up and columns growing. And a screen assembling itself (made
 * for Budgetwise): a title wiping in, small type lighting up, a figure coming into focus, rows arriving one after
 * another, a button growing out from its centre, a figure rolling from what it showed to what it shows. All with the
 * Web Animations API, so redraws never cut an animation short, and every animation ends where the page already is:
 * nothing is left applied afterwards. Everything a tap starts ends within 1.2 s of the finger touching (Motion.at).
 * With "reduce motion" on, nothing moves and numbers show at once.
 */
(function (root) {
  const EASE = 'cubic-bezier(.2,.8,.2,1)';
  // an ease-out (quadratic) whose end isn't drawn out: what moves with it looks still only in its last few frames, so
  // a chart and a figure that end together are seen to end together, when they should
  const LAND = 'cubic-bezier(.5,1,.89,1)';
  const land = (t) => 1 - (1 - t) * (1 - t);
  const still = () => root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /*
   * The clock. Motion that answers a tap counts its delays from the tap itself (`at`; the app gives the moment the
   * finger touched), so the time the page takes to redraw, longer on a slow phone, comes out of the motion instead of
   * being added to it: a start-up still ends when it should. Without a tap, motion starts with the first frame it is
   * drawn in, the count-ups too.
   */
  let zero = null;
  /** Runs `fn`, timing all the motion it starts from the moment `t` (performance.now()'s clock, as an event's timeStamp). */
  function at(t, fn) {
    const before = zero;
    zero = isFinite(t) && t > 0 && t <= performance.now() ? t : null;
    try { fn(); } finally { zero = before; }
  }
  function run(el, frames, o) {
    const a = el.animate(frames, o);
    if (zero != null && root.document && document.timeline) a.startTime = zero; // the same clock as performance.now()
    return a;
  }

  /** Plays keyframes on an element after cancelling what it was playing; holds the first frame through any delay. */
  function play(el, frames, o) {
    if (!el || !el.animate || still()) return null;
    for (const a of el.getAnimations ? el.getAnimations() : []) if (!o || !o.pseudoElement || a.effect && a.effect.pseudoElement === o.pseudoElement) a.cancel();
    return run(el, frames, Object.assign({ easing: EASE, fill: 'backwards' }, o));
  }
  const fadeIn = [{ opacity: 0 }, { opacity: 1 }];
  const lightUp = [{ opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0)' }];

  // ---------------------------------------------------------------- numbers that count up
  const counts = new Set();
  const FRAME = 17; // ms, one frame at 60 Hz
  /** Counts an element's figure up from nothing (or from `was`, the figure it showed before: a figure that changed
   *  where it stands rolls from one to the other); it reads its target from data-n each frame, so a redraw midway is
   *  fine. */
  function countUp(el, format, delay, duration, was) {
    if (!el) return;
    for (const c of counts) if (c.el === el) counts.delete(c);
    if (still()) return;
    const base = isFinite(was) ? +was : 0;
    // from the tap, or else from the first frame, as the animations beside it start
    const c = { el, format, base, from: zero, delay: delay || 0, t0: null, dur: duration || 1000 };
    counts.add(c);
    el.textContent = format(base);
    tick();
  }
  let ticking = false;
  function tick() {
    if (ticking) return;
    ticking = true;
    let prev = 0;
    requestAnimationFrame(function frame(now) {
      const gap = prev ? Math.max(FRAME, now - prev) : FRAME; // how far off the next frame is likely to be
      prev = now;
      for (const c of counts) {
        const live = c.el.isConnected ? +c.el.dataset.n : NaN;
        if (!isFinite(live)) { counts.delete(c); continue; }
        if (c.t0 == null) c.t0 = (c.from != null ? c.from : now) + c.delay;
        // the last figure is shown on the frame before the end, never on one after it
        const t = now + gap >= c.t0 + c.dur ? 1 : Math.max(0, (now - c.t0) / c.dur), k = land(t);
        c.el.textContent = c.format(c.base + (live - c.base) * k);
        if (t >= 1) counts.delete(c);
      }
      if (counts.size) requestAnimationFrame(frame); else ticking = false;
    });
  }

  // ---------------------------------------------------------------- the summary's chart
  /*
   * Its figure counts up, its bar lights up left to right and its category rows fill, one after another. The
   * bars start at SPEED's time, and all of them land together at SETTLED after the tap: the figure's last count,
   * every part of the bar and every row, whatever their number, so the whole chart is seen to settle at once. The
   * plan's driver display settles at the same moment, so the two pages' start-ups last as long as each other.
   */
  const SETTLED = 1200;
  function chart(root, format) {
    if (!root) return;
    countUp(root.querySelector('.chart-total'), format, 300, SETTLED - 300);
    lightBar(root.querySelectorAll('.bar span'), 'page');
    lightRows(root.querySelectorAll('.band-track span'), 'page');
  }

  // ---------------------------------------------------------------- the start-up of the driver display
  /*
   * The light appears on the inner sides of the four readouts at once, runs out along their top and bottom edges as
   * the accent lines under the figure draw out with it, closes on their outer sides and fades as their ground comes up; then the words, the
   * readings and the total, which counts up.
   */
  const CLIP = { L: ['inset(0 0 0 100%)', 'inset(0 0 0 0)'], R: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'],
    U: ['inset(100% 0 0 0)', 'inset(0 0 0 0)'], D: ['inset(0 0 100% 0)', 'inset(0 0 0 0)'] };
  const HEAD = { L: 'left', R: 'right', U: 'top', D: 'bottom' };
  const PHASE = [[120, 'ease-in', 0], [350, 'linear', 120], [170, 'ease-out', 470]];

  function boot(hero, format) {
    if (!hero) return;
    const D = 200;
    for (const fe of hero.querySelectorAll('.fe')) {
      const way = fe.dataset.way, [dur, easing, at] = PHASE[+fe.dataset.phase || 0], delay = D + at;
      play(fe, CLIP[way].map((c) => ({ clipPath: c })), { duration: dur, easing, delay });
      if (!still()) run(fe, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 920, delay: D, fill: 'backwards' }); // its trace fades: nothing is framed at rest
      const head = fe.querySelector('.fh'), side = HEAD[way];
      if (head && !still()) {
        // the head runs with its edge's easing; its fade keeps its own linear clock: out at once at a corner, where
        // the next edge's head takes over, slowly where the light closes
        // a side's head stops short of its corner, and sets off past it
        const round = fe.classList.contains('v') ? 'var(--c)' : '0px';
        play(head, [{ [side]: fe.dataset.phase === '2' ? `calc(100% - ${round})` : '100%' }, { [side]: fe.dataset.phase === '0' ? round : '0%' }], { duration: dur, easing, delay });
        run(head, [{ opacity: 1 }, { opacity: 1, offset: fe.dataset.phase === '2' ? 0.7 : 0.999 }, { opacity: 0 }], { duration: dur, delay, fill: 'backwards' });
      }
    }
    for (const r of hero.querySelectorAll('.readout')) play(r, [{ backgroundColor: 'transparent' }, {}], { duration: 420, easing: 'ease', delay: D + 340 });
    for (const line of hero.querySelectorAll('.display-unit .line')) play(line, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 350, easing: 'linear', delay: 315 });
    for (const n of hero.querySelectorAll('.ro-name')) play(n, fadeIn, { duration: 320, easing: 'ease', delay: D + 360 });
    for (const v of hero.querySelectorAll('.ro-val')) play(v, lightUp, { duration: 360, easing: 'ease', delay: D + 390 });
    for (const w of hero.querySelectorAll('.display-lbl, .display-unit .unit')) play(w, fadeIn, { duration: 300, easing: 'ease', delay: 420 });
    const total = hero.querySelector('.display-total');
    play(total, lightUp, { duration: 390, easing: 'ease', delay: 495 });
    countUp(total, format, 495, SETTLED - 495); // done as the summary's chart settles
  }

  // ---------------------------------------------------------------- pages
  /** Blocks rise into place one after another. */
  function rise(els, delay) {
    Array.from(els || []).forEach((el, i) => play(el, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: (delay || 0) + i * 45 }));
  }
  /** A page rises from the bottom as it fades in, its blocks following one after another. */
  function pageIn(page) {
    if (!page) return;
    play(page, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 520 });
    rise(Array.from(page.children).slice(0, 12), 0);
  }
  /** The light opening along the top from the chosen tab (`origin`, a fraction of the width), and gliding along the
   *  tab bar from the last one. */
  function navigate(sweep, glide, from, to, count, origin) {
    if (sweep) {
      sweep.style.transformOrigin = `${(origin == null ? (to + 0.5) / count : origin) * 100}% 50%`;
      play(sweep, [{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1, offset: 0.6 }, { transform: 'scaleX(1)', opacity: 0 }], { duration: 720 });
    }
    if (glide) {
      play(glide, [{ transform: `translateX(${from * 100}%)`, opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translateX(${to * 100}%)`, opacity: 1, offset: 0.7 },
        { transform: `translateX(${to * 100}%)`, opacity: 0 }], { duration: 900, easing: 'ease' });
    }
  }

  // ---------------------------------------------------------------- controls
  /** A round button dips, and a light runs once round its ring. */
  function ring(btn) {
    if (!btn) return;
    play(btn, [{ transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 300 });
    play(btn, [{ opacity: 1, transform: 'rotate(-90deg)' }, { opacity: 1, offset: 0.75 }, { opacity: 0, transform: 'rotate(270deg)' }],
      { duration: 760, easing: 'ease-out', pseudoElement: '::after' });
  }
  /** A number rolls up into place. */
  function roll(el) { play(el, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420 }); }

  // ---------------------------------------------------------------- charts
  // a duration in ms, or for each bar its own: (i) => ms
  const lasting = (duration, i, ms) => typeof duration === 'function' ? duration(i) : duration || ms;
  /** The flash every chart starts with: it comes in bright, is whole a little past halfway, and settles to its own colours. */
  const flash = (from, whole) => [{ ...from, filter: 'brightness(2.05)' }, { ...whole, filter: 'brightness(1.75)', offset: 0.55 }, { ...whole, filter: 'brightness(1)' }];
  /** Bars light up one after another, left to right, with that flash. */
  function ignite(spans, delay, step, duration) {
    Array.from(spans).forEach((s, i) => play(s, flash({ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }),
      { duration: lasting(duration, i, 760), easing: LAND, delay: (delay || 0) + i * (step == null ? 110 : step) }));
  }
  /*
   * Every chart starts at the same speed (Nova visual rules, chapter 11): with its page from 380 ms, landing at SETTLED;
   * with a section just picked from 160, landing at 900; scrolled into view, at once, in 700. A bar's parts light at most
   * 80 ms apart, all within the first half; thin bars down a page at most 40 apart, all within 360.
   */
  const SPEED = { page: [380, SETTLED], panel: [160, 900], seen: [0, 700] };
  /** The parts of one bar light up from the left, part after part, all landing together. `when` is one of SPEED's. */
  function lightBar(parts, when) {
    const n = parts.length, [from, end] = SPEED[when], step = Math.min(80, (end - from) / 2 / Math.max(1, n));
    ignite(parts, from, step, (i) => end - from - i * step);
  }
  /** Thin bars down a page light up one after another, all landing together. */
  function lightRows(bars, when) {
    const [from, end] = SPEED[when], step = Math.min(40, 360 / Math.max(1, bars.length));
    ignite(bars, from, step, (i) => end - from - i * step);
  }
  /** Bars fill from the left. */
  function fill(spans, delay, step, duration) {
    Array.from(spans).forEach((s, i) => play(s, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: lasting(duration, i, 820), easing: LAND, delay: (delay || 0) + i * (step == null ? 90 : step) }));
  }

  /** Columns grow from the bottom, with the same flash. */
  function grow(els, delay, step, duration) {
    Array.from(els).forEach((s, i) => play(s, flash({ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }), { duration: lasting(duration, i, 820), easing: LAND, delay: (delay || 0) + i * (step == null ? 30 : step) }));
  }

  // ---------------------------------------------------------------- a screen assembling itself
  /*
   * The second language, beside the lights: a screen puts itself together top to bottom, one piece at a time. A title
   * wipes in behind a soft edge, brightening as it goes; small type lights up before its figure; a big figure comes into
   * focus as it counts; the rows, tiles and cells of a list arrive one after another; a filled button grows out from its
   * centre. These move other elements than the lights do, so neither cuts the other short, and like them they end where the page already is.
   */
  const many = (x) => (!x ? [] : x.nodeType ? [x] : Array.from(x));
  const SOFT = 'linear-gradient(90deg, #000 40%, rgb(0 0 0 / 0) 60%)';
  const MASK = root.CSS && CSS.supports && CSS.supports('mask-image', SOFT) ? 'mask' : 'webkitMask';
  /** A title wipes in from the left behind a soft edge, from dim to its own colour. */
  function wipe(el, delay, duration) {
    const at = (pos, o) => ({ [MASK + 'Image']: SOFT, [MASK + 'Size']: '250% 100%', [MASK + 'Position']: pos, [MASK + 'Repeat']: 'no-repeat', opacity: o });
    many(el).forEach((t) => play(t, [at('100% 0', 0.3), at('0% 0', 1)], { duration: duration || 620, easing: LAND, delay: delay || 0 }));
  }
  /** Small type lights up one after another: from nothing, through dim, to its own colour. */
  function light(els, delay, step) {
    many(els).forEach((el, i) => play(el, [{ opacity: 0 }, { opacity: 0.4, offset: 0.4 }, { opacity: 1 }],
      { duration: 380, easing: 'linear', delay: (delay || 0) + i * (step == null ? 60 : step) }));
  }
  /** A figure comes into focus: blurred and dim, then sharp. */
  function focus(els, delay, duration) {
    many(els).forEach((el) => play(el, [{ filter: 'blur(6px)', opacity: 0.25 }, { filter: 'blur(0px)', opacity: 1 }], { duration: duration || 520, easing: LAND, delay: delay || 0 }));
  }
  /** The pieces of a list arrive one after another, each rising a little as it fades in (`duration` as fill's). */
  function cascade(els, delay, step, duration) {
    many(els).forEach((el, i) => play(el, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
      { duration: lasting(duration, i, 420), easing: LAND, delay: (delay || 0) + i * (step == null ? 50 : step) }));
  }
  /** A button grows out from its centre: a dot first (a round button) or a hairline (`radius` given, a square one). */
  function spread(el, delay, duration, radius) {
    if (!el) return;
    const round = radius == null, h = el.offsetHeight, r = round ? h / 2 : radius, side = round ? `calc(50% - ${h / 2}px)` : '50%';
    play(el, [{ clipPath: `inset(0 ${side} 0 ${side} round ${r}px)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { clipPath: `inset(0 0 0 0 round ${r}px)`, opacity: 1 }],
      { duration: duration || 480, easing: LAND, delay: delay || 0 });
  }


  /*
   * A page putting itself together, as Budgetwise's and the trip planner's do (each picks its own pieces; this is the
   * kit's): its title wipes in, its kicker and sub light up, then its section titles and labels; the figures in view
   * come into focus; the rows and tiles in view arrive one after another. Done by SETTLED. Strips and switches have no
   * motion of their own: they rise with the page, as the cards do. `inView` says what is in view (the tab bar's top is
   * the floor); without it, everything is.
   */
  function assemble(page, inView) {
    if (!page) return;
    const all = (sel) => Array.from(page.querySelectorAll(sel)).filter(inView || (() => true));
    wipe(page.querySelector('.head .title'), 60, 640);
    light(all('.head .kicker, .head .sub'), 140, 90);
    light(all('.sec-head .section, .card .lbl, .ychart .lbl'), 200, 50);
    cascade(all('.ykey span'), 240, 50, 360);
    cascade(all('.ymonths span'), 300, 30, 380);
    focus(all('.fig:not(.big), .tile .fig'), 300, 560);
    const items = all('.card .row, .tiles .tile'), step = Math.min(55, 320 / Math.max(1, items.length - 1));
    cascade(items, 380, step, 420);
  }
  /** A velocity chart's columns grow from the bottom one after another, all landing at SETTLED; the share over each rises
   *  into place as they land. */
  function columns(chart) {
    if (!chart) return;
    grow(chart.querySelectorAll('.ystack'), 300, 30, (i) => SETTLED - 300 - i * 30);
    rise(chart.querySelectorAll('.ypct'), SETTLED - 560);
  }

  root.Motion = { at, boot, chart, countUp, pageIn, rise, navigate, ring, roll, ignite, lightBar, lightRows, fill, grow, still, SETTLED,
    wipe, light, focus, cascade, spread, assemble, columns };
})(typeof window !== 'undefined' ? window : globalThis);
