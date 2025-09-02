// systems/planner.js — turns goal into numbered steps using llm_bridge (fallback template)
const { generateLLMResponse } = require('./llm_bridge');

module.exports = {
  init(){},

  async makePlan(goal){
    try {
      const prompt = `Make a concise, numbered list of 3-6 steps to accomplish this goal:\n"${goal}"\n` +
                     `Each step should be an imperative verb phrase.\n` +
                     `Prefer skills: write_file, append_file, read_file, run_cmd, fetch_url.\n`;
      const txt = await generateLLMResponse(prompt);
      const lines = (txt.match(/^\d+[\).\s]+.+$/gm) || [])
        .map(s => s.replace(/^\d+[\).\s]+/, '').trim());
      return lines.length ? lines : [
        `write_file -> data/plan.txt with summary of goal "${goal}"`,
        `append_file -> data/plan.txt with next steps`
      ];
    } catch (e) {
      return [
        `write_file -> data/plan.txt with summary of goal "${goal}"`,
        `append_file -> data/plan.txt with next steps`
      ];
    }
  }
};
