const si = require('systeminformation');

function initialize() {
  console.log("[Aether Pulse] Subsystem ready – polling telemetry every 5s.");
}

async function getCurrent() {
  const cpu = await si.currentLoad();
  const mem = await si.mem();
  return {
    timestamp: new Date().toISOString(),
    cpuLoad: cpu.currentload.toFixed(2) + "%",
    memoryUsed: ((mem.used / (1024 ** 3)).toFixed(2) + " GB"),
    memoryTotal: ((mem.total / (1024 ** 3)).toFixed(2) + " GB")
  };
}

module.exports = { initialize, getCurrent };
