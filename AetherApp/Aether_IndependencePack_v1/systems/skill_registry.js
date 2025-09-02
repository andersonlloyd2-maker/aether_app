// systems/skill_registry.js — declarative skills
const fs = require('fs');
const path = require('path');
const fetch = global.fetch || require('node:node-fetch'); // Node 18+ has global fetch; fallback if needed

let winRef;

function log(line){
  try { winRef?.webContents.send('thought', { text: line, source: 'skill' }); } catch {}
}

const skills = {
  write_file: async ({ file, text }) => {
    const out = path.isAbsolute(file) ? file : path.join(process.cwd(), file);
    await fs.promises.mkdir(path.dirname(out), { recursive: true });
    await fs.promises.writeFile(out, text, 'utf8');
    return `wrote ${out}`;
  },
  append_file: async ({ file, text }) => {
    const out = path.isAbsolute(file) ? file : path.join(process.cwd(), file);
    await fs.promises.mkdir(path.dirname(out), { recursive: true });
    await fs.promises.appendFile(out, text, 'utf8');
    return `appended ${out}`;
  },
  read_file: async ({ file }) => {
    const out = path.isAbsolute(file) ? file : path.join(process.cwd(), file);
    const txt = await fs.promises.readFile(out, 'utf8');
    return txt;
  },
  run_cmd: async ({ cmd }) => {
    const { exec } = require('child_process');
    return new Promise((resolve, reject) => {
      exec(cmd, { windowsHide: true }, (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout || 'ok');
      });
    });
  },
  fetch_url: async ({ url }) => {
    const res = await fetch(url);
    return await res.text();
  }
};

module.exports = {
  init({ win }){ winRef = win; },
  list(){ return Object.keys(skills); },
  async run(name, params){
    if (!skills[name]) throw new Error(`unknown skill: ${name}`);
    log(`[skill] ${name}(${Object.keys(params||{}).join(', ')})`);
    return await skills[name](params || {});
  }
};
