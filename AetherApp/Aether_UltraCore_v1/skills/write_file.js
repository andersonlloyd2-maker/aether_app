// skills/write_file.js
const fs = require('fs'); const path = require('path');
module.exports = {
  name: 'write_file', desc: 'write_file: <path> | writes a short status or text.',
  async run(ctx, arg){
    const file = (arg||'data/out.txt').trim();
    const p = path.join(process.cwd(), file);
    await fs.promises.mkdir(path.dirname(p), { recursive: true });
    const text = `Aether status @ ${new Date().toISOString()}\n`;
    await fs.promises.writeFile(p, text, 'utf8');
    return `wrote ${file}`;
  }
};
