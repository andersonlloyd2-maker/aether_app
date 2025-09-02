// systems/tool_safety.js — central gate for permissions
const fs = require('fs'); const path = require('path');
let policy = { allow: ['write_file','append_file','read_file','fetch_url'], ask:['run_cmd'], deny:['delete_file'] };
let bus, store;
module.exports = {
  init({ bus: b, configStore }){
    bus=b; store=configStore;
    try { const p = JSON.parse(fs.readFileSync(path.join(__dirname,'..','config','permissions.json'),'utf8')); policy = p; } catch {}
  },
  check(action){
    if (policy.deny.includes(action)) return 'deny';
    if (policy.ask.includes(action)) return 'ask';
    return 'allow';
  }
};
