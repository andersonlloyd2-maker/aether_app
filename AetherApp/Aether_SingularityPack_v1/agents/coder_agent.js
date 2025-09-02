// agents/coder_agent.js — suggests code files
let bus, llm;
module.exports = {
  init({ bus: b, llm: l }){ bus=b; llm=l; },
  async code(prompt){
    let out=''; await llm.generate(prompt + '\\nReturn just a short description of files to create.', { stream: t=> out+=t });
    bus.emit('agent:code', { prompt, n: out.length });
    return out;
  }
};
