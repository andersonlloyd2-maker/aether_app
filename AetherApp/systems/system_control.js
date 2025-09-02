const { exec } = require('child_process');
const fs = require('fs');

const permissions = JSON.parse(fs.readFileSync('aether_sys_permissions.json'));

function runSystemCommand(command, label) {
  if (!permissions.unlocked) {
    console.log("Permission denied.");
    return;
  }

  exec(command, (error, stdout, stderr) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      command,
      label,
      output: stdout.trim(),
      error: stderr.trim() || (error ? error.message : null)
    };

    const log = fs.existsSync('aether_action_log.json') ? JSON.parse(fs.readFileSync('aether_action_log.json')) : [];
    log.push(logEntry);
    fs.writeFileSync('aether_action_log.json', JSON.stringify(log, null, 2));

    console.log(stdout);
  });
}

module.exports = runSystemCommand;