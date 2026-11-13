// Nova line icons: a 24-unit grid, 1.6 stroke, round caps and joins, no fills, one idea per icon.
// novaIcons() swaps every <i data-i="name"></i> for its SVG; novaStage() builds each .stage
// (key light, fill light, fog banks, the ceiling rig of lamps).
const NOVA_ICONS = {
  camera: '<path d="M4 8.5h3.2l1.6-2.5h6.4l1.6 2.5H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.4"/>',
  film: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 3v18M15 3v18M6 7h3M6 11h3M6 15h3M6 19h3M15 7h3M15 11h3M15 15h3M15 19h3"/>',
  gauge: '<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l4-4"/><circle cx="12" cy="13" r="1.2"/>',
  archive: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1"/><path d="M5 9v9.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M6 18l1.6-1.6M16.4 7.6L18 6"/><circle cx="12" cy="12" r="6.3"/>',
  aperture: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5l3 8.2M20.1 9.4l-8.6 1.5M17.4 18.4l-5.6-6.7M8.6 19.8l2.9-8.2M3.6 13.9l6-6.4M6.9 5.2l5.5 6.8"/>',
  shots: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M17 8.6h.01"/>',
  battery: '<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6 10.5v3M9 10.5v3"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/><path d="M12 19h.01"/>',
  chip: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  flash: '<path d="M13 3L6 13.5h5.2L10 21l7.5-11h-5.2z"/>',
  timer: '<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V9.5M9.5 3.5h5M18 7l1.2-1.2"/>',
  iso: '<rect x="3.5" y="6.5" width="17" height="11" rx="2"/><path d="M7.5 10v4M10.5 10h2.2a1 1 0 0 1 0 2h-1.4a1 1 0 0 0 0 2h2.2M16.6 10a1.6 2 0 1 1 0 4a1.6 2 0 1 1 0-4z"/>',
  focus: '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/><circle cx="12" cy="12" r="1.4"/>',
  left: '<path d="M14.5 6l-6 6 6 6"/>',
  right: '<path d="M9.5 6l6 6-6 6"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
  share: '<path d="M12 15V4M8 7.5L12 3.5l4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5a1 1 0 0 0 1 .9h7a1 1 0 0 0 1-.9l1-12.5"/>',
  download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
  upload: '<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14"/>',
  bluetooth: '<path d="M7 7.5l10 9-5 4.5V3l5 4.5-10 9"/>',
  log: '<path d="M5 6h14M5 10h14M5 14h9M5 18h6"/>',
  pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  lab: '<path d="M9.5 3.5h5M10.5 3.5v6L5 19a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 19l-5.5-9.5v-6M7.5 15h9"/>',
  library: '<path d="M5 4.5v15M9 4.5v15M13.5 5l4.5 14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  power: '<path d="M12 3.5v8M7 6.5a7.5 7.5 0 1 0 10 0"/>',
  macro: '<path d="M12 20c-4 0-6.5-3-6.5-7 2.5 0 5 1.2 6.5 4 1.5-2.8 4-4 6.5-4 0 4-2.5 7-6.5 7z"/><path d="M12 15c-1.5-2-1.5-5 0-8.5 1.5 3.5 1.5 6.5 0 8.5z"/>',
  photos: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 15.5l4.5-4 4 3.5 3-2.5 5.5 4.5"/><circle cx="15.5" cy="9.5" r="1.4"/>',
  remote: '<rect x="4" y="7" width="16" height="11" rx="2.5"/><circle cx="12" cy="12.5" r="2.8"/><path d="M8.5 4h7"/>',
  signal: '<path d="M5 19v-3M9.5 19v-6M14 19v-9M18.5 19V6"/>',
  sliders: '<path d="M5 6h9M18 6h1M5 12h3M12 12h7M5 18h11"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="17.5" cy="18" r="1.5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  home: '<path d="M4 11l8-6.5 8 6.5M6 9.5V19a1 1 0 0 0 1 1h3.5v-5h3v5H17a1 1 0 0 0 1-1V9.5"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1.6"/><rect x="14" y="4" width="6" height="6" rx="1.6"/><rect x="4" y="14" width="6" height="6" rx="1.6"/><rect x="14" y="14" width="6" height="6" rx="1.6"/>',
  more: '<path d="M6 12h.01M12 12h.01M18 12h.01"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  next: '<path d="M6 6l8 6-8 6zM18 6v12"/>',
  prev: '<path d="M18 6l-8 6 8 6zM6 6v12"/>',
  music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.8" cy="17.5" r="2.2"/><circle cx="16.8" cy="15.5" r="2.2"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cloud: '<path d="M7.5 18.5h9.5a3.5 3.5 0 0 0 .4-7 5.5 5.5 0 0 0-10.6 1.2A3 3 0 0 0 7.5 18.5z"/>',
  bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2H5zM10 20.5h4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  star: '<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',
  edit: '<path d="M5 19l1-4 9.5-9.5 3 3L9 18zM13.5 7.5l3 3"/>',
  link: '<path d="M10 14l4-4M8.5 11.5L6.8 13.2a3 3 0 0 0 4.2 4.2l1.7-1.7M15.5 12.5l1.7-1.7A3 3 0 0 0 13 6.6l-1.7 1.7"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.5 5.3 3.5 8.5s-1 6.1-3.5 8.5c-2.5-2.4-3.5-5.3-3.5-8.5s1-6.1 3.5-8.5z"/>',
  tv: '<rect x="3.5" y="5.5" width="17" height="11.5" rx="2"/><path d="M9 20.5h6"/>',
  volume: '<path d="M5 9.5h3l4-3.5v12l-4-3.5H5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  message: '<path d="M5 6.5h14a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1z"/>',
  phone: '<rect x="7" y="3.5" width="10" height="17" rx="2.2"/><path d="M11 17.5h2"/>',
};
function novaIcons(root = document) {
  root.querySelectorAll('i[data-i]').forEach(el => {
    const svg = `<svg viewBox="0 0 24 24" aria-hidden="true">${NOVA_ICONS[el.dataset.i] || ''}</svg>`;
    el.outerHTML = svg;
  });
}
function novaStage(root = document) {
  root.querySelectorAll('.stage').forEach(st => {
    const n = 7, lamps = [];
    for (let k = 0; k < n; k++) {
      const chase = Math.pow(Math.max(0, Math.cos(Math.PI * 2 * (k / n - 0.28))), 4);
      const b = 0.25 + 0.6 * chase;
      const c = k % 2 ? 'rgba(253,242,231,.9)' : 'rgba(240,190,130,.9)';
      lamps.push(`<span class="lamp" style="left:${(k + .5) / n * 100}%;background:${c};opacity:${Math.min(1, b + .25)};--c:${c};--o:${(b * .55).toFixed(2)}"></span>`);
    }
    st.innerHTML = `<div class="key"></div><div class="fill"></div><div class="fog a"></div><div class="fog b"></div><div class="rig">${lamps.join('')}</div>`;
  });
}
document.addEventListener('DOMContentLoaded', () => { novaStage(); novaIcons(); });
