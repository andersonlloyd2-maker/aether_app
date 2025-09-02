// systems/function_router.js
const fs = require('fs'); const path = require('path');
let trace, approvals, memory;
const TOOLS = {
  write_file: async ({ path: p, text }) => { const full=path.join(process.cwd(), p||'data/out.txt'); await fs.promises.mkdir(path.dirname(full),{recursive:true}); await fs.promises.writeFile(full, text??`Aether ${new Date().toISOString()}\n`,'utf8'); return `wrote ${p}`; },
  fetch_url: async ({ url }) => { const res = await fetch(url||'https://example.com'); return (await res.text()).slice(0,500); },
  run_cmd: async ({ cmd }) => `blocked for safety: ${cmd}`,
};
module.exports = {
  init({ trace: t, approvals: a, memory: m }){ trace=t; approvals=a; memory=m; },
  async exec(name, args){ if(name==='run_cmd'){ const ok=await approvals.request(name,`Execute: ${args?.cmd}`,args); if(!ok) return { error:'Denied' }; } const fn=TOOLS[name]; if(!fn) return { error:'Unknown tool' }; trace.event('tool.exec',{name,args}); try{ const out=await fn(args||{}); trace.event('tool.result',{name,ok:true}); return { ok:true, result: out }; }catch(e){ trace.event('tool.result',{name,ok:false, error:e.message}); return { error:e.message }; } }
};
