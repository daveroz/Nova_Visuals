/*
 * Nova's behaviours for the web kit: switches and strips move their choice (tap, or swipe across a switch), a
 * switch's lighter piece sliding to it, and close up when their words would wrap; tab bars switch pages
 * with the light gliding between, and the page puts itself together; velocity bars
 * are drawn; and a light tick answers the finger. Load after icons/icons.js and tokens/motion.js; call Nova.init()
 * once the page is built.
 *
 *   <div class="seg"><button aria-pressed="true">One</button><button>Two</button></div>
 *   <div class="strip"><button class="chip on">Paris</button><button class="chip">Bogotá</button></div>
 *   <nav class="tabbar"><div class="tabbar-inner"><button data-page="plan"><i data-i="plan"></i>Plan</button>...</div></nav>
 *   Nova.ychart({ title, key: [{ name, c }], cols: [{ name, parts: [0.4, 0.2] }], chosen: 3 })   velocity bars
 *   Nova.fit(scope)               switches and strips whose words don't fit close up; a set of boxes (.mgrid)
 *                                 shares the one size at which its longest amount shows whole
 *   Nova.busy(el, blanks)         el is loading: what it shows stays; only an empty one takes the plain blocks given (.blank)
 *   Nova.ready(el)                it's there: put it in after this
 *   Nova.failed(el, words, again, label)   it didn't load: says so in its place, with a button that tries again
 *   Nova.progress(label, part, said)       how far, from 0 to 1, as a thin line; Nova.fill(el, part, said) moves it on
 *   Nova.melt()                   what goes up under the clock melts; Nova.melt(box) for a box that scrolls by itself
 *   Nova.feel('tap' | 'switch' | 'step')
 */
(function (root) {
  const M = () => root.Motion;

  /*
   * A light tick under the finger as a button or a switch answers: in an Android app, the phone's own touch
   * feedback through a bridge the app provides (window.NovaAndroid.feel or window.TripAndroid.feel); in a browser that
   * can vibrate, the shortest buzz.
   */
  function feel(kind) {
    try {
      const bridge = root.NovaAndroid || root.TripAndroid;
      if (bridge && bridge.feel) bridge.feel(kind);
      else if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(kind === 'tap' ? 8 : 5);
    } catch (e) { /* nothing to vibrate with */ }
  }

  /** Whether a switch cell's words (and icon) are wider than the room inside it, or have wrapped onto a second line. */
  function tight(btn) {
    const cs = getComputedStyle(btn), range = document.createRange();
    range.selectNodeContents(btn);
    const words = range.getBoundingClientRect();
    return words.width > btn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 0.5 || words.height > parseFloat(cs.fontSize) * 1.8;
  }
  /** Switches in `scope` whose words would wrap or not fit close up their letters (`.seg.tight`); strips and sets of boxes fit too. */
  function fit(scope) {
    for (const sw of (scope || document).querySelectorAll('.seg')) {
      if (!sw.offsetParent) continue; // hidden: fitted when it shows
      sw.classList.remove('tight');
      sw.classList.add('fitting'); // measured as if each were chosen (Demibold), so the size is the same whichever is
      const over = [...sw.querySelectorAll('button')].some(tight);
      sw.classList.remove('fitting');
      sw.classList.toggle('tight', over);
    }
    for (const s of (scope || document).querySelectorAll('.strip')) if (s.novaThumb) fitStrip(s);
    for (const g of (scope || document).querySelectorAll('.mgrid')) boxes(g);
  }
  /**
   * The boxes of a set (the twelve months) at one size: the largest, up to the stylesheet's, at which every amount shows
   * whole, so none is cut and none stands out. Measured once shown (a hidden box measures nothing) and again as you type.
   */
  function boxes(grid) {
    const els = [...grid.querySelectorAll('input')];
    if (!els.length || !grid.offsetParent) return;
    for (const e of els) e.style.fontSize = '';
    let size = parseFloat(getComputedStyle(els[0]).fontSize);
    while (size > 11 && els.some((e) => e.scrollWidth > e.clientWidth)) { size -= 0.5; for (const e of els) e.style.fontSize = size + 'px'; }
  }
    /**
   * A group's outer corners, given to whichever part stands at each, so the line round a box being typed in follows the
   * curve; worked out again when the group changes size, as its parts may then stand elsewhere.
   */
  const AT = [['--tl', 'left', 'top'], ['--tr', 'right', 'top'], ['--br', 'right', 'bottom'], ['--bl', 'left', 'bottom']];
  function corners(g) {
    const parts = [...g.children], box = g.getBoundingClientRect(), z = g.offsetWidth ? box.width / g.offsetWidth : 1;
    if (!box.width) return; // hidden: worked out when it shows
    for (const p of parts) {
      const r = p.getBoundingClientRect();
      for (const [name, x, y] of AT) p.style.setProperty(name, Math.abs(r[x] - box[x]) < 1.5 * z && Math.abs(r[y] - box[y]) < 1.5 * z ? 'var(--out)' : 'var(--inner)');
    }
  }
  const resized = root.ResizeObserver && new ResizeObserver((all) => all.forEach((e) => corners(e.target)));
  function group(g) { if (g.novaGroup) return corners(g); g.novaGroup = true; corners(g); if (resized) resized.observe(g); }

  if (root.document) {
    root.document.addEventListener('input', (e) => { const g = e.target.closest && e.target.closest('.mgrid'); if (g) boxes(g); });
    if (root.document.fonts) root.document.fonts.addEventListener('loadingdone', () => fit(root.document));
  }

  /*
   * A switch: one lighter piece behind the chosen word, which slides to the next (css), whoever changes aria-pressed.
   * A page drawn afresh by the choice has a new switch: its piece starts where the old one stood.
   */
  let left = null; // { name, k, at }: the switch that just moved, where it stood, when
  function seg(el) {
    if (el.novaSeg) return;
    el.novaSeg = true;
    const buttons = [...el.querySelectorAll('button')];
    const at = () => Math.max(0, buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const pick = (i) => {
      if (i === at() && buttons[i].getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      feel('switch');
      left = { name, k: stood, at: Date.now() }; // before the page hears of it, as it may draw itself afresh
      el.dispatchEvent(new CustomEvent('pick', { detail: i }));
    };
    const first = at();
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === first)));
    buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    const thumb = document.createElement('i'), name = buttons.map((b) => b.textContent).join('|');
    const stand = (k) => thumb.style.setProperty('--k', k);
    thumb.className = 'thumb';
    thumb.style.setProperty('--n', buttons.length);
    el.prepend(thumb);
    el.classList.add('slides');
    let stood = first;
    if (left && left.name === name && Date.now() - left.at < 400) { stand(left.k); void thumb.offsetWidth; }
    stand(first);
    new MutationObserver(() => {
      const k = at();
      if (k === stood) return;
      left = { name, k: stood, at: Date.now() };
      stand(stood = k);
    }).observe(el, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    // swipe across: the choice moves one place towards the swipe
    let down = null;
    el.addEventListener('pointerdown', (e) => { down = e.isPrimary ? { x: e.clientX, y: e.clientY } : null; });
    el.addEventListener('pointerup', (e) => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      down = null;
      if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy)) return;
      const next = Math.max(0, Math.min(buttons.length - 1, at() + (dx > 0 ? 1 : -1)));
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      el.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 350);
      pick(next);
    });
  }

  /*
   * A strip: as a switch, one piece behind the chosen chip, which slides to the next and takes its width on the way,
   * whoever changes `on`; drawn afresh by the choice, it starts where the old one stood. The chosen chip is brought into
   * view when the strip scrolls.
   */
  const chipsOf = (el) => [...el.querySelectorAll('.chip')];
  const named = (el) => chipsOf(el).map((b) => b.textContent).join('|');
  let gone = null; // { name, x, w, at }: the strip whose choice just moved, where its piece stood, when
  /** Puts the piece behind the chosen chip: sliding there, or at once. */
  function stand(el, slides) {
    const on = el.querySelector('.chip.on'), thumb = el.novaThumb;
    if (!thumb) return;
    if (thumb.parentNode !== el) el.prepend(thumb); // its chips were drawn afresh inside it
    thumb.hidden = !on;
    if (!on || !el.offsetParent) return; // hidden: it takes its place when it shows
    const x = on.offsetLeft, w = on.offsetWidth;
    if (x === el.novaX && w === el.novaW) return;
    if (!slides || !el.novaW) thumb.style.transition = 'none';
    thumb.style.setProperty('--x', `${x}px`); thumb.style.setProperty('--w', `${w}px`);
    void thumb.offsetWidth; thumb.style.transition = '';
    el.novaX = x; el.novaW = w;
  }
  const centre = (el, smooth) => {
    const on = el.querySelector('.chip.on');
    if (on && el.scrollWidth > el.clientWidth) el.scrollTo({ left: on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2, behavior: smooth && !(M() && M().still()) ? 'smooth' : 'auto' });
  };
  function strip(el) {
    if (el.novaThumb) { fitStrip(el); centre(el, false); return; }
    const thumb = el.novaThumb = document.createElement('i');
    thumb.className = 'thumb';
    el.prepend(thumb);
    el.classList.add('slides');
    el.addEventListener('click', (e) => {
      const c = e.target.closest('.chip');
      if (!c || c.classList.contains('on')) return;
      chipsOf(el).forEach((x) => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
      feel('tap');
      gone = { name: named(el), x: el.novaX, w: el.novaW, at: Date.now() }; // before the page hears of it, as it may draw itself afresh
      stand(el, true);
      centre(el, true);
      el.dispatchEvent(new CustomEvent('pick', { detail: c }));
    });
    fitStrip(el);
    if (gone && gone.w && gone.name === named(el) && Date.now() - gone.at < 400 && el.offsetParent) {
      thumb.style.transition = 'none'; thumb.style.setProperty('--x', `${gone.x}px`); thumb.style.setProperty('--w', `${gone.w}px`);
      void thumb.offsetWidth; thumb.style.transition = ''; el.novaX = gone.x; el.novaW = gone.w;
      stand(el, true);
    }
    let was = el.querySelector('.chip.on'), names = named(el);
    new MutationObserver(() => {
      const on = el.querySelector('.chip.on'), now = named(el);
      if (now !== names) { names = now; was = on; fitStrip(el); centre(el, false); return; } // other chips
      if (on === was) return;
      was = on;
      if (on && el.novaW) gone = gone && Date.now() - gone.at < 50 ? gone : { name: now, x: el.novaX, w: el.novaW, at: Date.now() };
      stand(el, true);
    }).observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    if (root.ResizeObserver) { let wide = el.clientWidth; new ResizeObserver(() => { if (el.clientWidth === wide) return; wide = el.clientWidth; fitStrip(el); centre(el, false); }).observe(el); }
    centre(el, false);
  }
  /**
   * Each chip has the room its word needs when it is chosen, in Demibold, so none moves as the choice does. Those that don't
   * fit the strip so stand closer, then in 12 px; if they still don't, they are as they were and scroll.
   */
  function fitStrip(el) {
    if (!el.offsetParent) return; // hidden: fitted when it shows
    const chips = chipsOf(el), room = el.clientWidth - 8, ways = ['', 'close', 'tight'];
    const wear = (way) => { for (const w of ways) if (w) el.classList.toggle(w, w === way); };
    const wide = () => chips.map((c) => Math.ceil(parseFloat(getComputedStyle(c).width) * 10) / 10);
    for (const c of chips) { c.style.minWidth = ''; c.style.flex = 'none'; }
    el.classList.add('fitting');
    let widths = null;
    for (const way of ways) { wear(way); const w = wide(); if (w.reduce((a, b) => a + b, 0) <= room) { widths = w; break; } }
    if (!widths) { wear(''); widths = wide(); }
    el.classList.remove('fitting');
    chips.forEach((c, i) => { c.style.flex = ''; c.style.minWidth = `${widths[i]}px`; });
    stand(el, false);
  }

  /*
   * Velocity bars: a column a period, its parts (fractions of 100%) stacked, each kind lit from its foot in its own
   * colour (key: [{ name, family }]) by a light fixed to the axis, with a line at its value; the
   * chosen column has its share over it. 100% is at 80% of the height, told by the ground turning sienna and never by a
   * line, which would run into the columns' own; a period past it shows how far, in that zone.
   */
  const LINE = 80;
  function ychart(o) {
    const pct = (f) => `${Math.round(f * 100)}%`;
    // how far up the plot each kind goes, from the lowest it starts to the highest it ends: its light spans that
    const span = o.key.map(() => [100, 0]);
    o.cols.forEach((c) => c.parts.reduce((at, f, k) => {
      if (f > 0) span[k] = [Math.min(span[k][0], at), Math.max(span[k][1], Math.min(100, at + f * LINE))];
      return at + f * LINE;
    }, 0));
    const reach = span.map(([lo, hi]) => `--foot:${Math.min(lo, 99).toFixed(2)};--head:${Math.max(hi, Math.min(lo, 99) + 1).toFixed(2)}`);
    const cols = o.cols.map((c, i) => {
      const on = i === o.chosen, used = c.parts.reduce((a, b) => a + b, 0);
      const over = used > 1.0005 ? `<i class="over" style="bottom:${LINE}%;height:${(Math.min(used - 1, (100 - LINE) / LINE) * LINE).toFixed(2)}%"></i>` : '';
      let at = 0;
      const parts = c.parts.map((f, k) => { const from = at; at += f * LINE; return `<i class="lit-${o.key[k].family}" style="${reach[k]};--at:${from.toFixed(2)};height:${k ? `calc(${(f * LINE).toFixed(2)}% - 2px)` : `${(f * LINE).toFixed(2)}%`}"></i>`; }).reverse().join('') + over;
      const top = Math.min(used, 100 / LINE) * LINE;
      const tag = on ? `<b class="ypct${over ? ' short' : ''}" style="bottom:calc(${top.toFixed(2)}% + 6px)">${pct(used)}</b>` : '';
      return `<button class="ycol${on ? ' on' : ''}" aria-pressed="${on}" aria-label="${c.name}: ${pct(used)}"><span class="ystack">${parts}</span>${tag}</button>`;
    }).join('');
    const ticks = Array.from({ length: 13 }, (_, k) => `<i class="ytick${k % 5 ? '' : ' big'}${k > 10 ? ' red' : ''}" style="bottom:${(k / 10 * LINE).toFixed(1)}%"></i>`).join('');
    return `<section class="ychart" style="--cols:${o.cols.length}"><span class="lbl">${o.title || ''}</span>
      <div class="ykey" aria-hidden="true">${o.key.map((k) => `<span><i class="lit-${k.family}"></i>${k.name}</span>`).join('')}</div>
      <div class="yplot"><div class="yaxis" aria-hidden="true"><i class="yspine" style="height:${LINE}%"></i><i class="yspine red" style="bottom:${LINE}%"></i>${ticks}</div>
        <div class="ycols">${cols}</div></div>
      ${months(o)}
    </section>`;
  }

  /** The names under a chart's columns; a dozen are drawn as first letters where the chart is narrow (css). */
  function months(o) {
    const name = (n) => (String(n).length > 2 ? `<span class="n">${String(n)[0]}<small>${String(n).slice(1)}</small></span>` : n);
    return `<div class="ymonths${o.cols.length > 9 ? ' many' : ''}" aria-hidden="true">${o.cols.map((c, i) => `<span${i === o.chosen ? ' class="on"' : ''}>${name(c.name)}</span>`).join('')}</div>`;
  }

  /*
   * Single bars: a column a period, one amount each (v), in one family's colour (navy unless o.family says), lit at the
   * ground and dark as it climbs by a light fixed to the axis, so the same height is the same colour in every column.
   * The tallest reaches 88% of the plot; the chosen one has its amount over it, as o.format writes it.
   */
  function bars(o) {
    const max = Math.max(...o.cols.map((c) => c.v), 0) || 1, say = o.format || ((v) => v.toLocaleString());
    const cols = o.cols.map((c, i) => {
      const on = i === o.chosen, h = (Math.max(0, c.v) / max * 88).toFixed(2);
      return `<button class="ycol${on ? ' on' : ''}" aria-pressed="${on}" aria-label="${c.name}: ${say(c.v)}"><span class="ystack"><i class="lit-${o.family || 'navy'}" style="height:${h}%"></i></span>${on ? `<b class="ypct" style="bottom:calc(${h}% + 6px)">${say(c.v)}</b>` : ''}</button>`;
    }).join('');
    return `<section class="ychart single" style="--cols:${o.cols.length}"><span class="lbl">${o.title || ''}</span>
      <div class="yplot"><div class="ycols">${cols}</div></div>
      ${months(o)}
    </section>`;
  }

  function tabbar(el) {
    const tabs = [...el.querySelectorAll('button')];
    const inner = el.querySelector('.tabbar-inner') || el;
    let glide = el.querySelector('.glide');
    if (!glide) { inner.insertAdjacentHTML('beforeend', '<span class="glide" aria-hidden="true"></span>'); glide = el.querySelector('.glide'); }
    glide.style.width = 100 / tabs.length + '%';
    let sweep = document.querySelector('.nav-sweep');
    if (!sweep) { document.body.insertAdjacentHTML('afterbegin', '<span class="nav-sweep" aria-hidden="true"></span>'); sweep = document.querySelector('.nav-sweep'); }
    el.setAttribute('role', 'tablist');
    let current = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
    const open = (i, e) => {
      const from = current;
      current = i;
      tabs.forEach((t, k) => {
        const on = k === i, icon = t.querySelector('i[data-i]');
        t.setAttribute('aria-selected', String(on));
        t.setAttribute('role', 'tab');
        if (icon) { on ? icon.setAttribute('data-on', '') : icon.removeAttribute('data-on'); if (root.NovaIcons) NovaIcons.render(t); }
        const page = t.dataset.page && document.getElementById(t.dataset.page);
        if (page) page.hidden = !on;
      });
      if (!e || !M()) return;
      const page = tabs[i].dataset.page && document.getElementById(tabs[i].dataset.page);
      const box = tabs[i].getBoundingClientRect();
      if (page) fit(page);
      M().at(e.timeStamp, () => {
        if (page) { M().pageIn(page); M().assemble(page, inView); }
        M().navigate(sweep, glide, from, i, tabs.length, (box.left + box.width / 2) / root.innerWidth);
      });
    };
    tabs.forEach((t, i) => t.addEventListener('click', (e) => { if (i !== current) { feel('tap'); open(i, e); } }));
    open(current, null);
  }

  /** Whether an element is in view, above the tab bar (where it will rest, as its page may still be rising). */
  function inView(el) {
    let y = 0;
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const tf = getComputedStyle(a).transform;
      if (tf && tf !== 'none') y += new DOMMatrixReadOnly(tf).m42;
    }
    const bar = document.querySelector('.tabbar'), floor = bar && bar.getBoundingClientRect().height ? bar.getBoundingClientRect().top : root.innerHeight;
    const r = el.getBoundingClientRect();
    return r.height > 0 && r.top - y < floor && r.bottom - y > 0;
  }

  /** Round buttons: a light runs once round the edge when pressed. */
  function rounds(scope) {
    scope.querySelectorAll('.btn.round').forEach((b) => {
      if (b.novaRing) return;
      b.novaRing = true;
      b.addEventListener('click', () => { feel('tap'); if (M()) M().ring(b); });
    });
  }

  // ---------------------------------------------------------------- loading and scrolling (docs/18)
  /** Clears what loading put into it: the blocks, the word that it failed. What it showed before stays. */
  function clear(el) { [...el.children].forEach((c) => { if (c.matches('.failed') || c.novaBlank) c.remove(); else c.classList.remove('dims'); }); }
  function busy(el, blanks) {
    clear(el);
    el.setAttribute('aria-busy', 'true');
    if (el.children.length) return [...el.children].forEach((c) => c.classList.add('dims'));
    el.innerHTML = blanks || '';
    [...el.children].forEach((c) => { c.novaBlank = true; c.setAttribute('aria-hidden', 'true'); });
  }
  function ready(el) { clear(el); el.removeAttribute('aria-busy'); }
  function failed(el, words, again, label) {
    ready(el);
    const box = document.createElement('div'), p = document.createElement('p'), b = document.createElement('button');
    box.className = 'failed'; box.setAttribute('role', 'status');
    p.textContent = words; b.className = 'btn'; b.type = 'button'; b.textContent = label || 'Try again';
    b.addEventListener('click', () => { feel('tap'); again(); });
    box.append(p, b); el.append(box);
  }
  const percent = (part) => Math.round(Math.min(1, Math.max(0, part)) * 100);
  function progress(label, part, said) {
    const n = percent(part);
    return `<div class="progress" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}" style="--k:${n / 100}"><div><span>${label}</span><b>${said || n + '%'}</b></div><i></i></div>`;
  }
  function fill(el, part, said) {
    const n = percent(part);
    el.style.setProperty('--k', n / 100); el.setAttribute('aria-valuenow', n); el.querySelector('b').textContent = said || n + '%';
  }
  /** A list that scrolls by itself: its foot fades while there is more under it. */
  function scrolls(el) {
    const look = () => el.classList.toggle('more', el.scrollHeight - el.clientHeight - el.scrollTop > 2);
    if (el.novaScrolls) return el.novaScrolls();
    el.novaScrolls = look;
    el.addEventListener('scroll', look, { passive: true });
    if (root.ResizeObserver) new ResizeObserver(look).observe(el);
    new MutationObserver(look).observe(el, { childList: true, subtree: true });
    look();
  }

  /**
   * The melt: a strip a little taller than the status bar, over what scrolls. Each of its lines is drawn from further down the nearer it
   * is to the edge, hardly at first, so what passes there stretches up; a map tells the filter how far, by its green. The blurs and
   * the ground over it are nova.css's (.melt). All of it grows with the first 56 px scrolled. Where the filter isn't known, the strip only dims.
   * A map or a picture that always runs under the clock has it whole all the time: { always: true }.
   */
  let melts = 0;
  function melt(box, { always = false } = {}) {
    const home = box ? box.parentElement : document.body, strip = document.createElement('div'), id = 'nova-melt-' + (++melts);
    strip.className = box ? 'melt in' : 'melt';
    strip.hidden = true;
    strip.setAttribute('aria-hidden', 'true');
    strip.innerHTML = '<i></i>'.repeat(7);
    home.append(strip);
    const known = root.CSS && CSS.supports && CSS.supports('backdrop-filter', `url(#${id})`);
    let was = -1, size = '', pull = null;
    function draw() { // the map, again whenever the strip's size changes
      const w = strip.offsetWidth, h = strip.offsetHeight;
      if (!known || !w || !h || size === w + ' ' + h) return;
      size = w + ' ' + h;
      const map = Object.assign(document.createElement('canvas'), { width: 1, height: h * 2 }), g = map.getContext('2d');
      for (let y = 0; y < h * 2; y++) {
        g.fillStyle = `rgb(128 ${Math.round((Math.pow(1 - (y + 0.5) / (h * 2), 2) / 2 + 0.5) * 255)} 128)`;
        g.fillRect(0, y, 1, 1);
      }
      const at = `x="0" y="0" width="${w}" height="${h}"`, old = strip.querySelector('svg');
      if (old) old.remove();
      strip.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><filter id="${id}" filterUnits="userSpaceOnUse" ${at} color-interpolation-filters="sRGB">
        <feImage href="${map.toDataURL()}" ${at} preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
      pull = strip.querySelector('feDisplacementMap');
      strip.firstChild.style.backdropFilter = `url(#${id})`;
      strip.classList.add('pulls');
      was = -1;
    }
    function look() {
      const x = always ? 1 : Math.max(0, Math.min(1, (box ? box.scrollTop : root.scrollY) / 56)), much = x * x * (3 - 2 * x);
      strip.hidden = !much;
      if (much) draw();
      if (much === was) return;
      was = much;
      strip.style.setProperty('--melt', much.toFixed(3));
      if (pull) pull.setAttribute('scale', (strip.offsetHeight * much).toFixed(1));
    }
    (box || root).addEventListener('scroll', look, { passive: true });
    if (root.ResizeObserver) new ResizeObserver(look).observe(strip);
    look();
    return strip;
  }

  function init(scope) {
    scope = scope || document;
    if (root.NovaIcons) NovaIcons.render(scope);
    scope.querySelectorAll('.seg').forEach(seg);
    scope.querySelectorAll('.strip').forEach(strip);
    scope.querySelectorAll('.group, .mgrid, .filters').forEach(group);
    scope.querySelectorAll('.scrolls').forEach(scrolls);
    scope.querySelectorAll('.tabbar').forEach(tabbar);
    if (root.Nova.grain) root.Nova.grain(scope); // charts.js
    rounds(scope);
    fit(scope);
  }

  root.Nova = { init, seg, strip, group, tabbar, ychart, bars, fit, inView, feel, busy, ready, failed, progress, fill, scrolls, melt };
})(typeof window !== 'undefined' ? window : globalThis);
