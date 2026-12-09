// Writes every icon to icons/svg/<name>.svg (outlined) and icons/svg/filled/<name>.svg, in currentColor.
// Run: node icons/export-svg.js
const fs = require('fs');
const path = require('path');
require('./icons.js');
const { NovaIcons } = globalThis;
const out = path.join(__dirname, 'svg');
fs.mkdirSync(path.join(out, 'filled'), { recursive: true });
for (const name of NovaIcons.NAMES) {
  fs.writeFileSync(path.join(out, name + '.svg'), NovaIcons.svg(name) + '\n');
  fs.writeFileSync(path.join(out, 'filled', name + '.svg'), NovaIcons.svg(name, { filled: true, id: 'nova-cut-' + name }) + '\n');
}
console.log(NovaIcons.NAMES.length + ' icons, outlined and filled');
