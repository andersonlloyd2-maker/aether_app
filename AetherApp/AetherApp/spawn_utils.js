const { spawn } = require('child_process');
function safeSpawn(cmd, args) {
  return new Promise(resolve => {
    const p = spawn(cmd, args, { shell: true, stdio: 'ignore' });
    p.on('close', () => resolve());
    p.on('error', () => resolve());
  });
}
module.exports = { safeSpawn };
