// node icons/export-svg.js : writes icons/svg/<name>.svg for every icon in icons.js.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'icons.js'), 'utf8');
const NOVA_ICONS = new Function(src.replace(/function novaIcons[\s\S]*$/, '') + '; return NOVA_ICONS;')();
const out = path.join(__dirname, 'svg');
fs.mkdirSync(out, { recursive: true });
for (const [name, body] of Object.entries(NOVA_ICONS)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
  fs.writeFileSync(path.join(out, `${name}.svg`), svg);
}
console.log(Object.keys(NOVA_ICONS).length + ' icons');
