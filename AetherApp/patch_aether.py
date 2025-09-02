// patch_aether_full.js
// Node-based patcher for Aether Electron app

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// helpers
async function exists(p) {
  try { await fs.access(p); return true; }
  catch { return false; }
}

function stripJsonComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '')
             .replace(/(^|\s)\/\/.*$/gm, '');
}

async function patch() {
  const project = __dirname;

  // 1. Patch runtime_lifecycle.js
  const loader = path.join(project, 'systems', 'runtime_lifecycle.js');
  if (await exists(loader)) {
    let code = await fs.readFile(loader, 'utf8');
    const patched = code.replace(
      /fs\.readdirSync\(([^)]+)\)/g,
      "fs.readdirSync($1).filter(f=>f.endsWith('.js'))"
    );
    if (patched !== code) await fs.writeFile(loader, patched, 'utf8');
    console.log('Patched loader');
  }

  // 2. Update package.json
  const pkgPath = path.join(project, 'package.json');
  const pkg = JSON.parse(await fs.readFile(pkgPath, 'utf8'));
  pkg.type = 'module';
  pkg.scripts = pkg.scripts || {};
  pkg.scripts.start = 'electron .';
  pkg.dependencies = pkg.dependencies || {};
  pkg.dependencies.chalk = pkg.dependencies.chalk || '^5.3.0';
  pkg.dependencies['node-record-lpcm16'] = pkg.dependencies['node-record-lpcm16'] || '^1.0.0';
  await fs.writeFile(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');
  console.log('Updated package.json');

  // 3. Strip comments from JSON (skip node_modules)
  async function walk(dir) {
    for (const name of await fs.readdir(dir)) {
      const full = path.join(dir, name);
      const stat = await fs.stat(full);
      if (stat.isDirectory()) {
        if (name === 'node_modules') continue;
        await walk(full);
      } else if (name.endsWith('.json')) {
        let text = await fs.readFile(full, 'utf8');
        let cleaned = stripJsonComments(text);
        await fs.writeFile(full, cleaned, 'utf8');
      }
    }
  }
  await walk(project);
  console.log('Cleaned JSON comments');

  // 4. Generate preload.js
  const mainJs = path.join(project, 'main.js');
  let mtext = await fs.readFile(mainJs, 'utf8');
  const m = mtext.match(/preload:\s*path\.join\(__dirname,\s*'([^']+)'\)/);
  if (m) {
    const preloadFile = path.join(project, m[1]);
    const stub = `// Auto-generated preload.js
import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('electronAPI', {
  onLLM: cb => ipcRenderer.on('llm', (e,d)=>cb(d)),
  sendInput: cmd => ipcRenderer.send('user-command', cmd)
});`;
    await fs.writeFile(preloadFile, stub, 'utf8');
    console.log('Created preload.js');
  }

  // 5. Copy static assets to root
  async function copyAssets(dir) {
    for (const name of await fs.readdir(dir)) {
      const full = path.join(dir, name);
      const stat = await fs.stat(full);
      if (stat.isDirectory()) await copyAssets(full);
      else if (/\.(css|html|svg)$/i.test(name)) {
        const dest = path.join(project, name);
        if (full !== dest) {
          await fs.copyFile(full, dest);
          console.log(`Copied ${name}`);
        }
      }
    }
  }
  await copyAssets(project);

  // 6. Zip
  const zipName = path.resolve(project, '..', 'aether_full_patch.zip');
  const zipProc = spawnSync('powershell', [
    '-Command',
    `Compress-Archive -Path '${project}\*' -DestinationPath '${zipName}' -Force`
  ]);
  if (zipProc.status !== 0) {
    console.error('ZIP failed:', zipProc.stderr.toString());
  } else console.log('Created zip:', zipName);
}

patch().catch(e=>{ console.error(e); process.exit(1); });
