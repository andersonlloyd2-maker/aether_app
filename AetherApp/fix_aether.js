// fix_aether.js
// =====================
// 1) Overwrite package.json to real versions + commonjs
// 2) Patch main.cjs console.error backtick
// 3) Create two stub JSON files

const fs = require('fs');
const path = require('path');

// --- 1) Fix package.json ---
const pkgPath = path.join(__dirname, 'package.json');
let pkg;
try {
  pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
} catch (e) {
  console.error('ERROR: Could not parse package.json —', e.message);
  process.exit(1);
}

pkg.name        = 'aether-app';
pkg.version     = '1.0.0';
pkg.description = 'Aether – unified CommonJS build';
pkg.type        = 'commonjs';
pkg.main        = 'main.cjs';
pkg.scripts     = {
  start: 'electron .',
  'test:systems': 'node test_all_systems.js'
};
pkg.dependencies = {
  chalk:            '^5.3.0',
  'node-record-lpcm16': '^0.7.0',
  opencv4nodejs:    '^6.0.0-pre.3',
  say:              '^0.17.0',
  electron:         '^36.4.0'
};
pkg.engines = { node: '>=18.0.0' };

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('✔ package.json updated');

// --- 2) Patch main.cjs console.error ---
const mainCjs = path.join(__dirname, 'main.cjs');
if (fs.existsSync(mainCjs)) {
  let mc = fs.readFileSync(mainCjs, 'utf8');
  mc = mc.replace(
    /console\.error\([`'"]\\\[System\\\] Failed to load \\\$\{file\}:[^)]*\)/,
    'console.error(`[System] Failed to load ${file}:`, err)'
  );
  fs.writeFileSync(mainCjs, mc);
  console.log('✔ main.cjs patched');
} else {
  console.warn('⚠ main.cjs not found—skipping patch');
}

// --- 3) Create missing JSON stubs ---
['aether_sys_permissions.json','codex_entry_002.json'].forEach(fname => {
  const p = path.join(__dirname, fname);
  if (!fs.existsSync(p)) {
    fs.writeFileSync(p, '{}\n');
    console.log(`✔ stub created: ${fname}`);
  }
});

console.log('\nAll fixes applied. Now run:');
console.log('  rm -rf node_modules package-lock.json');
console.log('  npm install');
console.log('  npx electron-rebuild --force');
console.log('  npm start  (or: npm run test:systems)');
