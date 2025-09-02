// skills/append_file.js
const fs = require('fs'); const path = require('path');
module.exports = {
  name: 'append_file', desc: 'append_file: <path> | appends a line.',
  async run(ctx, arg){
    const file = (arg||'data/out.txt').trim();
    const p = path.join(process.cwd(), file);
    const text = `append @ ${new Date().toISOString()}\n`;
    await fs.promises.appendFile(p, text, 'utf8');
    return `appended ${file}`;
  }
};
