// patch_systems.js
const fs = require('fs');
const path = require('path');

const SYS = path.join(__dirname, 'systems');
if (!fs.existsSync(SYS)) {
  console.error('systems/ folder not found!');
  process.exit(1);
}

for (const fn of fs.readdirSync(SYS).filter(f=>f.endsWith('.js'))) {
  const file = path.join(SYS, fn);
  let src = fs.readFileSync(file, 'utf8');
  // 1) import { .. } from 'x';   →   const { .. } = require('x');
  src = src.replace(
    /^\s*import\s+(\{[\s\S]*?\}|\w+)\s+from\s+['"](.+?)['"];\s*$/gm,
    `const $1 = require('$2');`
  );
  // 2) export function foo(…) { … }  →  exports.foo = function(…)
  src = src.replace(
    /^\s*export\s+function\s+([$\w]+)\s*\(/gm,
    `exports.$1 = function(`
  );
  // 3) export const X =  →  exports.X =
  src = src.replace(
    /^\s*export\s+const\s+([$\w]+)\s*=/gm,
    `exports.$1 =`
  );
  // 4) export default …  →  module.exports = …
  src = src.replace(
    /^\s*export\s+default\s+/gm,
    `module.exports = `
  );
  fs.writeFileSync(file, src, 'utf8');
  console.log(`Patched ${fn}`);
}
console.log('\n✅ All systems converted to CommonJS.');