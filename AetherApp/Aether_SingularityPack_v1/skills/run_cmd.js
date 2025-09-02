// skills/run_cmd.js
module.exports = { name:'run_cmd', desc:'run_cmd: <command> — guarded shell execution (ask).', async run(ctx, cmd){ return `blocked for safety: ${cmd||''}`; } };
