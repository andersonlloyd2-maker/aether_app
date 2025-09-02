
const os = require('os');

function getSystemStats() {
  const cpus = os.cpus();
  const load = os.loadavg()[0];
  const memFree = os.freemem() / 1024 / 1024;
  const memUsed = (os.totalmem() - os.freemem()) / 1024 / 1024;
  return {
    cpuCount: cpus.length,
    cpuModel: cpus[0].model,
    load1m: load.toFixed(2),
    memUsed: memUsed.toFixed(1),
    memFree: memFree.toFixed(1)
  };
}

module.exports = { getSystemStats };
