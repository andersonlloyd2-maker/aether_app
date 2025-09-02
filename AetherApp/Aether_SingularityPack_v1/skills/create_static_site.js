// skills/create_static_site.js
const fs = require('fs'); const path = require('path');
module.exports = { name:'create_static_site', desc:'create_static_site: <dir> — scaffold a static site.', async run(ctx, dir){ const folder=(dir||'workspace/site').trim(); const root=path.join(process.cwd(), folder); await fs.promises.mkdir(root, {recursive:true}); await fs.promises.writeFile(path.join(root,'index.html'), '<!doctype html><title>Aether Site</title><h1>Hello from Aether</h1>', 'utf8'); return `site created at ${folder}`; } };
