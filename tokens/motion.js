/*
 * Nova's motion, in two languages that work side by side. The lights (made for
 * the trip planner): pages rising from the bottom, a light opening along the top and gliding along the tab bar, a
 * light running once round a round button, bars lighting up and columns growing. And a screen assembling itself (made
 * for Budgetwise): a title wiping in, small type lighting up, figures rolling in digit by digit, rows arriving one after
 * another, a button growing out from its centre. A figure that changes rolls from what it showed to what it shows. All with the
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
   * being added to it: a page still settles when it should. Without a tap, motion starts with the first frame it is
   * drawn in, the rolling figures too.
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

  // ---------------------------------------------------------------- numbers that roll
  /*
   * A figure changes as a car's speed does: in each place the old digit leaves upwards and the ones before the new one
   * switch by, all soft at the edges, quick at first and slow to settle, the last place a moment ahead of the first. A
   * digit that stays the same stays still; an amount that falls rolls the other way. Those that only pass are dim, so
   * that no amount is ever read that isn't one. The figure itself is on the page all along (unseen until its digits have
   * settled): nothing around it moves, it is read aloud whole, and each digit is drawn on the very spot it will have.
   */
  const AHEAD = 26; // ms each place starts after the one to its right
  const turn = (t) => 1 - Math.pow(1 - t, 3.5);
  const digit = (c) => c >= '0' && c <= '9';
  /** The digits a place passes on its way from `a` to `b`, up or down: at most `most`, the last ones before `b`. */
  function passed(a, b, down, most) {
    if (!digit(b)) return [];
    const back = down ? 1 : 9, between = digit(a) ? ((down ? a - b : b - a) + 10) % 10 - 1 : most; // from an empty place, as many as it may
    return Array.from({ length: Math.min(most, between) }, (_, i) => String((+b + back * (i + 1)) % 10)).reverse();
  }
  const rolls = new Set();
  /** Where each character of a text stands, in px across the window. */
  function places(text) {
    const r = document.createRange(), out = [];
    for (let i = 0; i < text.length; i++) { r.setStart(text, i); r.setEnd(text, i + 1); const q = r.getBoundingClientRect(); out.push({ x: q.left, w: q.width }); }
    return out;
  }
  /** Puts each place where the figure has it; again if its width changes, as when its typeface comes after the roll began. */
  function place(c) {
    const text = c.said.firstChild, wide = c.said.getBoundingClientRect().width;
    if (c.wide === wide) return;
    c.wide = wide;
    let old = [];
    if (c.was) { text.data = c.was; old = places(text); text.data = c.to; }
    const now = places(text), { left, right } = c.box.getBoundingClientRect(), last = old[old.length - 1];
    // a wider amount that leaves reaches past the new one: room for it, so none of its digits is cut
    c.reels.style.setProperty('--before', `${old.length ? Math.max(0, left - old[0].x) : 0}px`);
    c.reels.style.setProperty('--after', `${last ? Math.max(0, last.x + last.w - right) : 0}px`);
    c.gap = last ? last.x + last.w - right : 0;
    for (const s of c.strips) {
      const at = now[s.i] || old[s.j];
      s.reel.style.left = `${at.x - left}px`; s.reel.style.width = `${at.w}px`;
      s.dx = now[s.i] && old[s.j] ? old[s.j].x - at.x : 0; // the amount grew or lost a place, so the others stand elsewhere now
    }
  }
  /** Rolls an element's text to `to` from `was`, what it showed (nothing: it comes in from empty), done `duration` after `delay`. */
  function digits(el, to, was, delay, duration, up) {
    if (!el) return;
    let coming = null;
    for (const c of rolls) if (c.el === el) { rolls.delete(c); if (c.beside) Object.assign(c.beside.style, { position: '', left: '' }); if (!c.was && was && !c.settled) coming = c; }
    if (coming) { was = ''; up = true; } // changed as it rolls in: it lands on what it is now, when it was going to
    el.textContent = to;
    if (still() || was === to || !el.offsetParent) return;
    const make = (cls) => { const e = document.createElement('span'); if (cls) e.className = cls; return e; };
    const box = make('rolls'), said = make('said'), reels = make('reels'), n = to.length, m = was ? was.length : 0;
    said.textContent = to; reels.setAttribute('aria-hidden', 'true');
    box.append(said, reels); el.replaceChildren(box);
    const c = { el, to, was, box, said, reels, beside: el.nextElementSibling && el.nextElementSibling.matches('.unit') ? el.nextElementSibling : null, strips: [], down: up === false, from: zero, delay: delay || 0, t0: null, dur: duration || 600, late: Math.min(AHEAD, 160 / Math.max(n, m)) };
    // both texts from their last place back, so ones stand over ones; what the old one had more of leaves
    for (let k = 0; k < Math.max(n, m); k++) {
      const s = { k, i: n - 1 - k, j: m - 1 - k, reel: make(), strip: make(), dx: 0 }, a = s.j >= 0 ? was[s.j] : '', b = s.i >= 0 ? to[s.i] : '';
      s.moves = a !== b;
      const by = s.moves ? passed(a, b, c.down, Math.max(2, 4 - k)) : [], cells = s.moves ? [a, ...by, b] : [b];
      s.steps = cells.length - 1;
      cells.forEach((ch, x) => { const d = document.createElement('i'); d.textContent = ch; if (x && x < s.steps) d.className = 'by'; s.strip[c.down ? 'prepend' : 'append'](d); });
      s.reel.append(s.strip); reels.append(s.reel); c.strips.push(s);
    }
    if (coming) Object.assign(c, { from: coming.from, delay: coming.delay, t0: coming.t0, dur: coming.dur });
    place(c); show(c, c.t0 == null ? 0 : performance.now() - c.t0);
    rolls.add(c); tick();
  }
  /** The digits `ms` into the roll; whether they have all settled. */
  function show(c, ms) {
    let done = true;
    for (const s of c.strips) {
      const t = Math.max(0, Math.min(1, (ms - s.k * c.late) / Math.max(200, c.dur - s.k * c.late))), k = turn(t);
      if (t < 1) done = false;
      if (s.moves) s.strip.style.transform = `translateY(${-100 * s.steps * (c.down ? 1 - k : k)}%)`;
      if (s.dx) s.reel.style.transform = `translateX(${s.dx * (1 - k)}px)`;
    }
    // the currency right after it goes along as the amount grows or loses a place
    if (c.beside) Object.assign(c.beside.style, done || !c.gap ? { position: '', left: '' } : { position: 'relative', left: `${c.gap * (1 - turn(Math.max(0, Math.min(1, ms / c.dur))))}px` });
    return done;
  }
  let ticking = false;
  function tick() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function frame(now) {
      for (const c of rolls) {
        if (c.box.parentNode !== c.el || !c.el.isConnected) { rolls.delete(c); continue; }
        if (c.settled) { rolls.delete(c); c.el.textContent = c.to; continue; } // its last frame has been seen
        if (c.t0 == null) c.t0 = (c.from != null ? c.from : now) + c.delay;
        place(c);
        c.settled = show(c, now - c.t0);
      }
      if (rolls.size) requestAnimationFrame(frame); else ticking = false;
    });
  }
  /** Rolls an element to its amount (data-n) from `was`, the amount it showed, or in from empty. */
  function countUp(el, format, delay, duration, was) {
    if (!el) return;
    const to = +el.dataset.n, had = was != null && isFinite(was);
    digits(el, format(to), had ? format(+was) : '', delay, duration, !had || Math.abs(to) >= Math.abs(was));
  }

  // ---------------------------------------------------------------- the summary's chart
  /*
   * Its figure rolls in, its bar lights up left to right and its category rows fill, one after another. The
   * bars start at SPEED's time, and all of them land together at SETTLED after the tap: the figure's last digit,
   * every part of the bar and every row, whatever their number, so the whole chart is seen to settle at once.
   */
  const SETTLED = 1200;
  function chart(root, format) {
    if (!root) return;
    countUp(root.querySelector('.chart-total'), format, 300, SETTLED - 300);
    lightBar(root.querySelectorAll('.split i'), 'page');
    lightRows(root.querySelectorAll('.band-track span'), 'page');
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
  /**
   * What a switch or a strip chooses, under it: its blocks rise together from the bottom as they fade in while the piece slides over,
   * and what is in them follows, done by 900 ms. `part` is what was drawn for the choice, one element or several, never
   * the switch itself, which stays put. Its charts start with lightBar's and lightRows' 'panel'.
   */
  function panelIn(part, inView) {
    const blocks = many(part), within = (sel) => blocks.flatMap((b) => [...(b.matches(sel) ? [b] : []), ...b.querySelectorAll(sel)]).filter(inView || (() => true));
    const rows = within('.card .row, .tiles .tile'), step = Math.min(50, 300 / Math.max(1, rows.length - 1));
    const figs = within('.fig:not(.chart-total)').filter((f) => !f.childElementCount);
    blocks.forEach((b) => play(b, [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 560 }));
    light(within('.sec-head .section, .card .lbl, .ychart .lbl'), 40, 60);
    for (const f of figs) if (/\d/.test(f.textContent)) digits(f, f.textContent, '', 100, 760); else focus(f, 100, 560);
    cascade(rows.filter((r) => !blocks.includes(r)), 140, step, 380);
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

  // ---------------------------------------------------------------- charts
  // a duration in ms, or for each bar its own: (i) => ms
  const lasting = (duration, i, ms) => typeof duration === 'function' ? duration(i) : duration || ms;
  /** How every chart starts, in its own colours all along: it is whole a little past halfway, and rests. */
  const open = (from, whole) => [from, { ...whole, offset: 0.55 }, whole];
  /** Bars open one after another, left to right. */
  function ignite(spans, delay, step, duration) {
    Array.from(spans).forEach((s, i) => play(s, open({ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }),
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

  /** Columns grow from the bottom, in the same way. */
  function grow(els, delay, step, duration) {
    Array.from(els).forEach((s, i) => play(s, open({ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }), { duration: lasting(duration, i, 820), easing: LAND, delay: (delay || 0) + i * (step == null ? 30 : step) }));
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
  /** A figure's words that aren't a number ("No rain") come into focus: blurred and dim, then sharp. */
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
   * roll in (words in a figure's place come into focus); the rows and tiles in view arrive one after another. Done by SETTLED. Strips and switches have no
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
    for (const f of all('.fig:not(.chart-total)')) { // a chart's own rolls with it (chart)
      if (f.childElementCount) continue; // rolling already, or more than a text
      if (/\d/.test(f.textContent)) digits(f, f.textContent, '', 300, 860); else focus(f, 300, 560);
    }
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

  root.Motion = { at, chart, digits, countUp, pageIn, panelIn, rise, navigate, ring, ignite, lightBar, lightRows, fill, grow, still, SETTLED,
    wipe, light, focus, cascade, spread, assemble, columns };
})(typeof window !== 'undefined' ? window : globalThis);
