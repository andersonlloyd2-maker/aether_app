// skills/summarize_memory.js
module.exports = { name:'summarize_memory', desc:'summarize_memory: <query> — summarize top memory hits.', async run({ bus }, q){ bus?.emit('tool:summary', q||''); return 'summary ready'; } };
