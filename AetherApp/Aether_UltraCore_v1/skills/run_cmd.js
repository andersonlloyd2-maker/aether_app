// skills/run_cmd.js
module.exports = {
  name: 'run_cmd', desc: 'run_cmd: <command> | executes a shell command (guarded)',
  async run(ctx, cmd){
    return `blocked for safety: ${cmd||''}`; // flip to real exec only after explicit approval
  }
};
