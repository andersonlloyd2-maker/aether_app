// skills/summarize_memory.js
module.exports = {
  name: 'summarize_memory', desc: 'summarize_memory: <query> | summarize top memory hits',
  async run({ memory }, q){
    const hits = await memory.search(q||'status');
    const lines = hits.map(h=>`- (${h.score}) ${h.item.text||h.item.role||h.item.type}`);
    return `summary:\n${lines.join('\n')}`;
  }
};
