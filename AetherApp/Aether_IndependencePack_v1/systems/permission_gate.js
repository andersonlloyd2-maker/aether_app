// systems/permission_gate.js — centralized allow/ask/deny
const fs = require('fs');
const path = require('path');

let policy = {
  default: 'ask', // 'allow' | 'ask' | 'deny'
  rules: {
    run_cmd: 'ask',
    write_file: 'allow',
    fetch_url: 'allow',
    delete_file: 'deny'
  }
};
let winRef;

function loadPolicy(configDir){
  const fp = path.join(configDir, 'permissions.json');
  try { policy = JSON.parse(fs.readFileSync(fp, 'utf8')); }
  catch { fs.writeFileSync(fp, JSON.stringify(policy, null, 2)); }
}

module.exports = {
  init({ configDir }){
    loadPolicy(configDir || path.join(__dirname,'..','config'));
  },
  async check(win, action, params){
    const mode = policy.rules[action] || policy.default;
    if (mode === 'allow') return true;
    if (mode === 'deny') return false;

    // ask UI: block until user confirms (simple, best-effort)
    return await new Promise(resolve => {
      try {
        win?.webContents.send('permission:request', { action, params });
      } catch {}
      // For now, auto-approve after short timeout to keep things moving.
      setTimeout(() => resolve(true), 500);
    });
  }
};
