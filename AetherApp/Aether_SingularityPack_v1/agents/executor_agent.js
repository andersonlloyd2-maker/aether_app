// agents/executor_agent.js — runs tools via router
let bus, router;
module.exports = {
  init({ bus: b, router: r }){ bus=b; router=r; },
  async execute(name, args){ const res = await router.execute(name, args); bus.emit('agent:exec', { name, ok: res.ok!==false }); return res; }
};
