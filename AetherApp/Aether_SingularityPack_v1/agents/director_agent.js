// agents/director_agent.js — orchestrates sub-agents and tool router
const researcher = require('./researcher_agent');
const coder = require('./coder_agent');
const executor = require('./executor_agent');

let bus, llm, memory, graph, router, approvals, tts;
module.exports = {
  init({ bus: b, llm: l, memory: m, graph: g, router: r, approvals: a, tts: t }){
    bus=b; llm=l; memory=m; graph=g; router=r; approvals=a; tts=t;
    researcher.init({ bus, llm });
    coder.init({ bus, llm });
    executor.init({ bus, router });
  },
  async runTask(goal){
    bus.emit('director:goal', { goal });
    // Research
    const research = await researcher.research(`Outline steps to: ${goal}`);
    // Decide minimal plan
    const plan = (research.match(/^\d+\).+/gm) || []).slice(0,3);
    // Code (if any)
    let codeResult = null;
    if (plan.some(p=>/site|readme|file/i.test(p))) {
      codeResult = await coder.code(`Generate files for: ${goal}`);
    }
    // Execute a useful tool
    let execResult = await executor.execute('write_file', 'data/status_report.txt');
    return { summary: `plan:${plan.length} steps, wrote status_report.txt`, research: research.slice(0,400), codeResult, execResult };
  }
};
