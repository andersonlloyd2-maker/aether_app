// agents/researcher_agent.js — LLM wrapper
let bus, llm;
module.exports = {
  init({ bus: b, llm: l }){ bus=b; llm=l; },
  async research(prompt){
    let out = '';
    await llm.generate(prompt, { stream: t => out += t });
    bus.emit('agent:research', { prompt, n: out.length });
    return out;
  }
};
