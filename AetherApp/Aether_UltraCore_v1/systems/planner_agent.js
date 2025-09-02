// systems/planner_agent.js — ReAct-style planner with skills
const fs = require('fs'); const path = require('path');
let bus, llm, memory, skills = [], safety;

function loadSkills(dir){
  const out = [];
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.js')) continue;
    const mod = require(path.join(dir, f));
    if (mod?.name && typeof mod.run === 'function') out.push(mod);
  }
  return out;
}

async function proposePlan(goal){
  const list = skills.map(s=>`- ${s.name}: ${s.desc||''}`).join('\n');
  const prompt = `You are Aether. Goal: ${goal}
Available tools:
${list}
Make a concise numbered plan using these tools only.`;
  let plan = '';
  try {
    await llm.generate(prompt, { stream: t => plan += t });
  } catch { plan = `1) write_file: data/plan.txt`; }
  const steps = (plan.match(/^\d+\).+/gm) || []).map(s=>s.replace(/^\d+\)\s*/, ''));
  return steps.length ? steps : [ 'write_file: data/plan.txt' ];
}

async function executeStep(step){
  // Parse "tool: args"
  const idx = step.indexOf(':');
  const tool = idx>0 ? step.slice(0, idx).trim().replace(/\s+/g,'_') : step.trim().replace(/\s+/g,'_');
  const arg = idx>0 ? step.slice(idx+1).trim() : '';
  const chosen = skills.find(s => s.name === tool);
  if (!chosen) return `skip (unknown tool ${tool})`;
  const gate = safety.check(tool);
  if (gate === 'deny') return `denied (${tool})`;
  // NOTE: 'ask' could pop a UI confirm. For now, log and proceed.
  return await chosen.run({ bus, memory }, arg);
}

module.exports = {
  init({ bus: b, llm: l, memory: m, skillsDir, safety: sf }){
    bus=b; llm=l; memory=m; safety=sf;
    skills = loadSkills(skillsDir);
  },
  listSkills(){ return skills.map(({name,desc})=>({name,desc})); },
  async planAndExecute(goal){
    const steps = await proposePlan(goal);
    const results = [];
    for (const s of steps) {
      const r = await executeStep(s);
      results.push({ step:s, result:r });
      bus.emit('plan:step', { step:s, result:r });
    }
    return results;
  }
};
