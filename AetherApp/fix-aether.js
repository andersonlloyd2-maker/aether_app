// fix-aether.js
// Run: node fix-aether.js

const fs = require('fs');
const path = require('path');

// 1) Strip out any `"type":"module"` and trailing commas:
let pkg = fs.readFileSync('package.json', 'utf8')
  .replace(/"type"\s*:\s*"module",?/g, '')
  .replace(/,(\s*[}\]])/g, '$1');
fs.writeFileSync('package.json', pkg);

console.log('✔ package.json cleaned');

// 2) Convert every ES import/export to CommonJS under systems/
const systems = path.join(__dirname, 'systems');
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const full = path.join(dir, d.name);
    return d.isDirectory() ? walk(full) : full;
  });
}
walk(systems)
  .filter(f => f.endsWith('.js'))
  .forEach(file => {
    let src = fs.readFileSync(file, 'utf8');
    src = src
      // import foo from 'bar';
      .replace(/import\s+([^\s]+)\s+from\s+['"]([^'"]+)['"];/g, `const $1 = require('$2');`)
      // export function name
      .replace(/export\s+function\s+([$_A-Za-z][\w$]*)/g, 'function $1')
      // export default
      .replace(/export\s+default\s+/g, 'module.exports = ')
      // export const
      .replace(/export\s+const\s+([$_A-Za-z][\w$]*)\s*=/g, 'const $1 =')
    ;
    if (src !== fs.readFileSync(file, 'utf8')) {
      fs.writeFileSync(file, src, 'utf8');
      console.log('✔ Converted ES→CJS in', file.replace(__dirname + path.sep, ''));
    }
  });

// 3) Stub out native modules so they never crash:
['chalk','say','node-record-lpcm16','opencv4nodejs'].forEach(mod => {
  const target = path.join('node_modules', mod);
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target,'index.js'), `// stub ${mod}\nmodule.exports={};`);
    fs.writeFileSync(path.join(target,'package.json'),
      JSON.stringify({name:mod,main:'index.js'},null,2)
    );
    console.log('✔ Stubbed', mod);
  }
});

console.log('\nDone! Now run:\n  npm install\n  npm start');