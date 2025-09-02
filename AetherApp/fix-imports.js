/**
 * Recursively convert ES import/export syntax to CommonJS in /systems.
 */
const fs = require('fs');
const path = require('path');

function transform(content) {
  return content
    .replace(/^\s*import\s+['"](.*)['"];?/gm, "require('$1');")
    .replace(/^\s*import\s+(\w+)\s+from\s+['"](.*)['"];?/gm, "const $1 = require('$2');")
    .replace(/^\s*export\s+function\s+(\w+)\s*\(/gm, "module.exports.$1 = function(")
    .replace(/^\s*export\s+const\s+(\w+)\s*=/gm, "module.exports.$1 =")
    .replace(/^\s*export\s+default\s+/gm, "module.exports = ");
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const updated = transform(content);
  fs.writeFileSync(filePath, updated);
}

function traverse(dir) {
  fs.readdirSync(dir).forEach(entry => {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) traverse(full);
    else if (entry.endsWith('.js')) processFile(full);
  });
}

const dir = path.join(__dirname, 'systems');
if (fs.existsSync(dir)) {
  traverse(dir);
  console.log('Conversion complete.');
} else {
  console.error('Systems folder not found');
}
