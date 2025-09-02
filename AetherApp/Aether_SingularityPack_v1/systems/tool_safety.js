// systems/tool_safety.js
const fs = require('fs'); const path = require('path');
let policy={ allow:['write_file','append_file','read_file','fetch_url','summarize_memory'], ask:['run_cmd'], deny:['delete_file'] };
module.exports = {
  init(){ try{ const p=path.join(__dirname,'..','config','permissions.json'); policy=JSON.parse(fs.readFileSync(p,'utf8')); }catch{} },
  check(name){ if(policy.deny.includes(name)) return 'deny'; if(policy.ask.includes(name)) return 'ask'; return 'allow'; }
};
