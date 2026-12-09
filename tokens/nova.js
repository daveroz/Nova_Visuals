/*
 * Nova's behaviours for the web kit: switches slide their lit frame (tap or swipe), strips place theirs, tab bars
 * switch pages with the light gliding between, frames are built for the display, and a light tick answers the
 * finger. Load after icons/icons.js and tokens/motion.js; call Nova.init() once the page is built.
 *
 *   <div class="seg"><button aria-pressed="true">One</button><button>Two</button></div>
 *   <div class="strip"><button class="chip on">Paris</button><button class="chip">Bogotá</button></div>
 *   <nav class="tabbar"><div class="tabbar-inner"><button data-page="plan"><i data-i="plan"></i>Plan</button>...</div></nav>
 *   Nova.frame('r')               the six edges of a readout's frame, its inner side to the right
 *   Nova.readout('A day', '42', 'l')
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

  /** The six edges of a frame drawn by the start-up's light, from its inner side ('l' or 'r') outwards. */
  const HEAD_TO = { L: 'left', R: 'right', U: 'top', D: 'bottom' };
  function frame(inner) {
    const outer = inner === 'r' ? 'l' : 'r', way = inner === 'r' ? 'L' : 'R';
    return [[`v ${inner} up`, 'U', 0], [`v ${inner} dn`, 'D', 0], ['h t', way, 1], ['h b', way, 1], [`v ${outer} up`, 'D', 2], [`v ${outer} dn`, 'U', 2]]
      .map(([cls, w, phase]) => `<span class="fe ${cls}" data-way="${w}" data-phase="${phase}" aria-hidden="true"><span class="fh" style="background:linear-gradient(to ${HEAD_TO[w]}, rgb(255 255 255 / 0), #FFFFFF)"></span></span>`).join('');
  }
  /** A readout: a small framed name and value, on the display's left ('l') or right ('r'). */
  function readout(name, value, side) {
    return `<div class="readout${side === 'r' ? ' r' : ''}">${frame(side === 'l' ? 'r' : 'l')}<span class="ro-name">${name}</span><span class="ro-val">${value}</span></div>`;
  }

  function seg(el) {
    if (el.novaSeg) return;
    el.novaSeg = true;
    const buttons = [...el.querySelectorAll('button')];
    el.style.setProperty('--n', buttons.length);
    if (!el.querySelector('.seg-pill')) el.insertAdjacentHTML('afterbegin', '<span class="seg-pill" aria-hidden="true"><span class="glint"></span></span>');
    const pill = el.querySelector('.seg-pill');
    const at = () => Math.max(0, buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
    const pick = (i) => {
      if (i === at() && buttons[i].getAttribute('aria-pressed') === 'true') return;
      el.style.setProperty('--at', i);
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      feel('switch');
      if (M()) M().glint(pill);
      el.dispatchEvent(new CustomEvent('pick', { detail: i }));
    };
    el.style.setProperty('--at', at());
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === at())));
    buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
    // swipe across: the frame moves one place towards the swipe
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

  function strip(el) {
    let f = el.querySelector('.strip-frame');
    if (!f) { el.insertAdjacentHTML('beforeend', '<span class="strip-frame" aria-hidden="true"><span class="glint"></span></span>'); f = el.querySelector('.strip-frame'); }
    const place = (glint) => {
      const on = el.querySelector('.chip.on');
      if (!on) return;
      f.style.width = on.offsetWidth + 'px';
      f.style.transform = `translateX(${on.offsetLeft}px)`;
      if (glint && M()) M().glint(f);
    };
    el.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
      if (c.classList.contains('on')) return;
      el.querySelectorAll('.chip').forEach((x) => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
      feel('tap');
      place(true);
      el.dispatchEvent(new CustomEvent('pick', { detail: c }));
    }));
    place(false);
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
      M().at(e.timeStamp, () => {
        if (page) M().pageIn(page);
        M().navigate(sweep, glide, from, i, tabs.length, (box.left + box.width / 2) / root.innerWidth);
      });
    };
    tabs.forEach((t, i) => t.addEventListener('click', (e) => { if (i !== current) { feel('tap'); open(i, e); } }));
    open(current, null);
  }

  /** Round buttons: a light runs once round the ring when pressed. */
  function rounds(scope) {
    scope.querySelectorAll('.btn.round').forEach((b) => {
      if (b.novaRing) return;
      b.novaRing = true;
      b.addEventListener('click', () => { feel('tap'); if (M()) M().ring(b); });
    });
  }

  function init(scope) {
    scope = scope || document;
    if (root.NovaIcons) NovaIcons.render(scope);
    scope.querySelectorAll('.seg').forEach(seg);
    scope.querySelectorAll('.strip').forEach(strip);
    scope.querySelectorAll('.tabbar').forEach(tabbar);
    rounds(scope);
  }

  root.Nova = { init, seg, strip, tabbar, frame, readout, feel };
})(typeof window !== 'undefined' ? window : globalThis);
