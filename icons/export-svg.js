// Writes every icon to icons/svg/<name>.svg and icons/svg/on/<name>.svg (chosen), in currentColor.
// Run: node icons/export-svg.js
const fs = require('fs');
const path = require('path');
require('./icons.js');
const { NovaIcons } = globalThis;
const out = path.join(__dirname, 'svg');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'on'), { recursive: true });
for (const name of NovaIcons.NAMES) {
  fs.writeFileSync(path.join(out, name + '.svg'), NovaIcons.svg(name) + '\n');
  fs.writeFileSync(path.join(out, 'on', name + '.svg'), NovaIcons.svg(name, { on: true }) + '\n');
}
console.log(NovaIcons.NAMES.length + ' icons, at rest and chosen');
