// agents/specialist_agent.js — executes steps via tool router when possible
module.exports = {
  async execute(step, { router, memory, trace }){
    trace?.event('specialist.step', { step });
    // naive mapping of "tool: k=v, ..." pattern
    let m;
    if ((m = step.match(/^write_file:\s*path=(.+?),\s*text=(.+)$/i))) {
      return router.exec('write_file', { path: m[1].trim(), text: m[2].trim() });
    }
    if ((m = step.match(/^fetch_url:\s*url=(.+)$/i))) {
      return router.exec('fetch_url', { url: m[1].trim() });
    }
    // fallback: no-op result
    return { note: 'no tool matched', step };
  }
};
