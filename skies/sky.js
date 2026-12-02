/*
 * The world clocks' sky (Worldly's Palette.java): its top, middle and horizon for any height of the sun.
 *
 * Six lights, each measured off a reference picture of the clocks, rise and fade with the sun's height in soft bells,
 * and the sky is their blend in OKLab, so the day glides from one to the next with no step. Since 2.54 the morning is
 * drawn as the evening.
 *
 *   NovaSky.sky(-1.5)        // ['#4A2580', '#9C3074', '#CF6149']-ish: dusk
 *   NovaSky.gradient(30)     // a CSS linear-gradient for the day's sky, top to horizon
 *   NovaSky.weights(5)       // how much of each light there is, summing to 1
 */
(function (root) {
  const LIGHTS = {
    night:    ['#04103A', '#051B50', '#0A245E'],   // Tokyo's and Melbourne's navy
    blueHour: ['#22186A', '#3A2380', '#7A3A7E'],   // between night and dusk
    dusk:     ['#4A2580', '#9C3074', '#CF6149'],   // Mexico City: violet, magenta, coral
    golden:   ['#C5434F', '#D5533F', '#E68A4C'],   // Charlotte's sunrise: red-coral to orange
    between:  ['#6C7DC2', '#AF98AB', '#D5917F'],   // Paris, the sun about 11 degrees up: periwinkle, mauve, peach
    day:      ['#2681D2', '#5AA4DE', '#C2D0E2'],   // Antwerp: a saturated blue to a pale blue haze
  };
  const ORDER = ['night', 'blueHour', 'dusk', 'golden', 'between', 'day'];

  const bell = (e, at, width) => { const x = (e - at) / width; return Math.exp(-x * x); };
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  /** How much of each light there is with the sun `e` degrees up (night, blue hour, dusk, golden, between, day). */
  function weights(e) {
    const w = [1 - smooth(-15, -9, e), bell(e, -8, 2.8), bell(e, -1.5, 2.6), bell(e, 5, 3), bell(e, 11, 3), smooth(12, 22, e)];
    const sum = Math.max(1e-4, w.reduce((a, b) => a + b, 0));
    return w.map((v) => v / sum);
  }

  // sRGB <-> OKLab (Björn Ottosson's)
  const toLin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const toSrgb = (c) => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  function lab(hex) {
    const h = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((i) => toLin(parseInt(h.substr(i, 2), 16)));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function hex([L, a, b]) {
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
    return '#' + rgb.map((c) => Math.max(0, Math.min(255, Math.round(toSrgb(c)))).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  /** The sky's top, middle and horizon with the sun `e` degrees up. */
  function sky(e) {
    const w = weights(e);
    return [0, 1, 2].map((k) => {
      const out = [0, 0, 0];
      ORDER.forEach((name, i) => { const c = lab(LIGHTS[name][k]); for (let j = 0; j < 3; j++) out[j] += w[i] * c[j]; });
      return hex(out);
    });
  }

  /** The clouds' lit edge and body: soft streaks a little lighter than the sky, a cool steel white by day. */
  function cloud(e) {
    const s = sky(e).map(lab), day = smooth(4, 18, e);
    const lerp = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
    let body = lerp(s[1], s[2], 0.4); body[0] += 0.035;
    body = lerp(body, lab('#E2E9F4'), 0.55 * day);
    const lit = lerp(s[2], lab('#FFFFFF'), 0.12 + 0.78 * day);
    const deep = 1 + 0.08 * (1 - smooth(-12, -2, e));
    body[1] *= deep; body[2] *= deep;
    return [hex(lit), hex(body)];
  }

  /** A CSS gradient for the sky with the sun `e` degrees up: top to horizon, the horizon at `horizon` (0 to 1). */
  function gradient(e, horizon = 0.64) {
    const [t, m, h] = sky(e);
    return `linear-gradient(180deg, ${t} 0%, ${m} ${Math.round(horizon * 55)}%, ${h} ${Math.round(horizon * 100)}%, ${h} 100%)`;
  }

  root.NovaSky = { LIGHTS, ORDER, weights, sky, cloud, gradient, lab, hex };
})(typeof window !== 'undefined' ? window : globalThis);
