const { exec } = require('child_process');

const whitelist = ['echo', 'whoami', 'date'];

function executeCommand(cmd, callback) {
  const baseCmd = cmd.split(' ')[0];
  if (!whitelist.includes(baseCmd)) {
    return callback('Blocked command');
  }
  exec(cmd, (error, stdout, stderr) => {
    if (error) return callback(stderr || error.message);
    callback(stdout.trim());
  });
}

module.exports = {
  executeCommand
};
