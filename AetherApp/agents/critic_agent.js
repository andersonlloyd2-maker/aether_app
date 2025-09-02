// agents/critic_agent.js — reviews output and produces final summary
module.exports = {
  async review(goal, steps, results, { llm, trace }){
    trace?.event('critic.review', { goal, steps, results });
    let out='';
    const prompt = `You are the Critic. Review these results and produce a concise executive summary with next steps.
Goal: ${goal}
Steps: ${JSON.stringify(steps)}
Results: ${JSON.stringify(results).slice(0,2000)}`;
    await llm.generateLLMResponse(prompt, { stream: t => out += t });
    return out;
  }
};
