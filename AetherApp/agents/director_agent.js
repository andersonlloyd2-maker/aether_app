// agents/director_agent.js — orchestrates specialist and critic
let llm, trace, router, memory, specialist, critic;
module.exports = {
  init({ llm: l, trace: t, router: r, memory: m, specialist: s, critic: c }){
    llm=l; trace=t; router=r; memory=m; specialist=s; critic=c;
  },
  async runGoal(goal){
    trace?.event('director.start', { goal });
    let plan = ''; await llm.generateLLMResponse(`You are the Director. Break this goal into 3-6 numbered steps. Goal: ${goal}`, { stream: t => plan += t });
    const steps = (plan.match(/^\d+\).+/gm)||[]).map(s=>s.replace(/^\d+\)\s*/,''));
    const results = [];
    for(const step of steps){
      const r = await specialist.execute(step, { router, memory, trace });
      results.push({ step, result: r });
    }
    const summary = await critic.review(goal, steps, results, { llm, trace });
    trace?.event('director.done', { goal, summary });
    return { plan: steps, results, summary };
  }
};
