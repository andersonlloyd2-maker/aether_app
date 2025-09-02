// systems/function_router.js — JSON-schema-lite tool router with approvals
const fs = require('fs'); const path = require('path');
let skills=[], safety, bus, approvals;
function loadSkills(dir){
  const out=[];
  for(const f of fs.readdirSync(dir)){ if(!f.endsWith('.js')) continue;
    const mod=require(path.join(dir,f));
    if(mod?.name && typeof mod.run==='function'){ out.push({ name:mod.name, desc:mod.desc||'', run:mod.run }); }
  } return out;
}
module.exports = {
  init({ bus: b, skillsDir, safety: s }){ bus=b; safety=s; approvals=require('./approvals'); skills = loadSkills(skillsDir); },
  list(){ return skills.map(({name,desc})=>({name,desc})); },
  async execute(name, args){
    const skill = skills.find(s=>s.name===name); if(!skill) throw new Error('Unknown tool '+name);
    const gate = safety.check(name);
    if(gate==='deny') return { error: 'Denied by policy' };
    if(gate==='ask'){
      const ok = await approvals.request({ action:name, args });
      if(!ok) return { error: 'User denied' };
    }
    try { const res = await skill.run({ bus }, args); return { ok:true, result: res }; }
    catch(e){ return { ok:false, error: e.message }; }
  }
};
