// Nova squircle corners for the web: an SVG path with continuous ("smooth") corners, the same
// shape as reference/android/Glass.kt's squirclePath (Figma's corner smoothing).
// Use it where CSS `corner-shape: squircle` isn't available:
//   el.style.clipPath = `path('${squirclePath(w, h, 16, 0.6)}')`;
// radius is the corner's arc radius; smoothing 0.6 is Nova's (each corner takes 1.6 × radius of edge).

function squirclePath(w, h, radius, smoothing = 0.6) {
  const rad = Math.max(0, Math.min(radius, Math.min(w, h) / 2 / (1 + smoothing)));
  if (rad === 0) return `M0 0H${w}V${h}H0Z`;
  const p = (1 + smoothing) * rad;
  const arcDeg = 90 * (1 - smoothing);
  const toRad = d => d * Math.PI / 180;
  const arcLen = Math.sin(toRad(arcDeg / 2)) * rad * Math.SQRT2;
  const alpha = (90 - arcDeg) / 2;
  const p34 = rad * Math.tan(toRad(alpha / 2));
  const beta = 45 * smoothing;
  const c = p34 * Math.cos(toRad(beta));
  const d = c * Math.tan(toRad(beta));
  const b = (p - arcLen - c - d) / 3;
  const a = 2 * b;
  const f = n => +n.toFixed(3);
  // Top right corner, then the others by symmetry (relative commands keep it short).
  return [
    `M${f(w - p)} 0`,
    `c${f(a)} 0 ${f(a + b)} 0 ${f(a + b + c)} ${f(d)}`,
    `a${f(rad)} ${f(rad)} 0 0 1 ${f(arcLen)} ${f(arcLen)}`,
    `c${f(d)} ${f(c)} ${f(d)} ${f(b + c)} ${f(d)} ${f(a + b + c)}`,
    `L${w} ${f(h - p)}`,
    `c0 ${f(a)} 0 ${f(a + b)} ${f(-d)} ${f(a + b + c)}`,
    `a${f(rad)} ${f(rad)} 0 0 1 ${f(-arcLen)} ${f(arcLen)}`,
    `c${f(-c)} ${f(d)} ${f(-(b + c))} ${f(d)} ${f(-(a + b + c))} ${f(d)}`,
    `L${f(p)} ${h}`,
    `c${f(-a)} 0 ${f(-(a + b))} 0 ${f(-(a + b + c))} ${f(-d)}`,
    `a${f(rad)} ${f(rad)} 0 0 1 ${f(-arcLen)} ${f(-arcLen)}`,
    `c${f(-d)} ${f(-c)} ${f(-d)} ${f(-(b + c))} ${f(-d)} ${f(-(a + b + c))}`,
    `L0 ${f(p)}`,
    `c0 ${f(-a)} 0 ${f(-(a + b))} ${f(d)} ${f(-(a + b + c))}`,
    `a${f(rad)} ${f(rad)} 0 0 1 ${f(arcLen)} ${f(-arcLen)}`,
    `c${f(c)} ${f(-d)} ${f(b + c)} ${f(-d)} ${f(a + b + c)} ${f(-d)}`,
    'Z',
  ].join(' ');
}

if (typeof module !== 'undefined') module.exports = { squirclePath };
