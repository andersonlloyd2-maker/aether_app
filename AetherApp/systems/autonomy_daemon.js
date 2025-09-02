// systems/autonomy_daemon.js — Phase 6: self-generating goals
let trace, llm, memory, cfg, router;
const queue = [];
let busy=false;

function enqueue(goal){ queue.push(goal); }

async function thinkNewGoals(){
  const prompt = "Based on recent events, propose 2 short actionable goals that progress ongoing work. Format as bullets.";
  let out = ""; try { await llm.generateLLMResponse(prompt,{ stream:t=> out+=t }); } catch {}
  const bullets = (out.match(/^- .+/gm) || []).map(s=>s.replace(/^- /,''));
  for(const b of bullets) enqueue(b);
}

module.exports = {
  init({ trace: t, llm: l, memory: m, cfg: c, router: r }){
    trace=t; llm=l; memory=m; cfg=c; router=r;
    // seed
    enqueue("Create a short status report and save to data/status_report.txt");
    setInterval(async ()=>{
      if(busy) return;
      busy = true;
      try {
        if (queue.length === 0) await thinkNewGoals();
        const goal = queue.shift();
        if (!goal) return;
        trace.event('autonomy.goal', { goal });
        // naive execution: ask LLM to suggest tool usages then call router for simple ones
        let plan = ""; await llm.generateLLMResponse(`Make a numbered plan to accomplish: ${goal}. Prefer exact tool calls like: write_file: path=..., text=...`, { stream:t=> plan+=t });
        const lines = (plan.match(/^\d+\).+/gm)||[]).map(s=>s.replace(/^\d+\)\s*/,''));
        for(const step of lines){
          let m;
          if((m = step.match(/write_file:\s*path=(.+?),\s*text=(.+)$/i))){
            await router.exec('write_file', { path: m[1].trim(), text: m[2].trim() });
          }
        }
        memory.put({ type:'autonomy', goal, plan, ts: Date.now() });
      } catch (e) {
        trace.event('autonomy.error', { error: e.message });
      } finally { busy=false; }
    }, 4000);
  },
  add: enqueue,
  list(){ return queue.slice(); }
};
