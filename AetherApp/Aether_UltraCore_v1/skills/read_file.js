// skills/read_file.js
const fs = require('fs'); const path = require('path');
module.exports = {
  name: 'read_file', desc: 'read_file: <path> | reads a file.',
  async run(ctx, arg){
    const p = path.join(process.cwd(), (arg||'data/out.txt').trim());
    try { const t = await fs.promises.readFile(p, 'utf8'); return `read ${p} (${t.length} chars)`; }
    catch (e) { return `read failed: ${e.message}`; }
  }
};
