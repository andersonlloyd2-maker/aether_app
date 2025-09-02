const os = require('os');

function scan() {
  const cpus = os.cpus().length;
  console.log(`[GPU] CPU cores detected: ${cpus}`);
  return `CPUs online: ${cpus}`;
}

function init() {
  console.log('[GPU] Diagnostics ready.');
}

module.exports = { init, scan };