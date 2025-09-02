// File: AetherSystemCore/aether_pulse.js
const si = require('systeminformation');

async function init() {
  console.log('[Aether Pulse] Subsystem ready; polling for telemetry every 5s.');
}

async function getCurrent() {
  try {
    const cpu = await si.currentLoad();
    const mem = await si.mem();
    const disk = await si.diskIO();
    const network = await si.networkStats();
    return {
      timestamp: new Date().toISOString(),
      cpuLoad: cpu.currentload.toFixed(2) + '%',
      memoryUsed: ((mem.used / (1024**3)).toFixed(2)) + ' GB',
      memoryTotal: ((mem.total / (1024**3)).toFixed(2)) + ' GB',
      diskRead: (disk.rIO_sec || 'N/A'),
      diskWrite: (disk.wIO_sec || 'N/A'),
      networkRx: (network[0].rx_sec || 'N/A'),
      networkTx: (network[0].tx_sec || 'N/A')
    };
  } catch (err) {
    console.error('[Aether Pulse] getCurrent error:', err);
    return {};
  }
}

module.exports = { init, getCurrent };
