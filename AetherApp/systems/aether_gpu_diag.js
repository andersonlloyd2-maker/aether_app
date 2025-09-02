// === aether_gpu_diag.js — GPU Diagnostics and Performance Monitoring for Aether ===

const { exec } = require('child_process');
const systemLog = require('./logging_system');

// ** GPU Status Object to Track GPU Metrics **
let gpuStatus = {
  isGPUAvailable: false,
  gpuModel: '',
  gpuMemoryTotal: 0,  // in MB
  gpuMemoryUsed: 0,  // in MB
  gpuMemoryFree: 0,  // in MB
  gpuTemperature: 0,  // in Celsius
  gpuUsage: 0,  // in percentage
  lastChecked: Date.now()
};

// ** Check GPU Availability and Basic Information (Using nvidia-smi or similar) **
function checkGPUAvailability() {
  console.log('Checking GPU status...');
  systemLog.logActivity('Checking GPU status');

  return new Promise((resolve, reject) => {
    exec('nvidia-smi --query-gpu=gpu_name,memory.total,memory.used,memory.free,temperature.gpu,utilization.gpu --format=csv,noheader,nounits', (error, stdout, stderr) => {
      if (error || stderr) {
        console.error('Error fetching GPU status:', error || stderr);
        systemLog.logError('GPU Diagnostic Error', error || stderr);
        reject('GPU not available');
        return;
      }

      const gpuData = parseGPUData(stdout);
      if (gpuData) {
        gpuStatus.isGPUAvailable = true;
        gpuStatus.gpuModel = gpuData.model;
        gpuStatus.gpuMemoryTotal = gpuData.memoryTotal;
        gpuStatus.gpuMemoryUsed = gpuData.memoryUsed;
        gpuStatus.gpuMemoryFree = gpuData.memoryFree;
        gpuStatus.gpuTemperature = gpuData.temperature;
        gpuStatus.gpuUsage = gpuData.usage;
        gpuStatus.lastChecked = Date.now();

        console.log(`GPU Model: ${gpuStatus.gpuModel}`);
        console.log(`Memory: ${gpuStatus.gpuMemoryUsed} MB / ${gpuStatus.gpuMemoryTotal} MB`);
        console.log(`Temperature: ${gpuStatus.gpuTemperature} °C`);
        console.log(`Usage: ${gpuStatus.gpuUsage}%`);
        systemLog.logActivity(`GPU status fetched: Model ${gpuStatus.gpuModel}, Memory: ${gpuStatus.gpuMemoryUsed} MB / ${gpuStatus.gpuMemoryTotal} MB, Temperature: ${gpuStatus.gpuTemperature} °C, Usage: ${gpuStatus.gpuUsage}%`);
        resolve(gpuStatus);
      } else {
        reject('Unable to parse GPU data');
      }
    });
  });
}

// ** Parse GPU Data From nvidia-smi Output **
function parseGPUData(output) {
  const lines = output.split('\n');
  const data = lines[0].split(',').map(item => item.trim());

  if (data.length < 6) {
    console.error('Invalid GPU data format');
    systemLog.logError('GPU Diagnostic Error', 'Invalid GPU data format');
    return null;
  }

  return {
    model: data[0],
    memoryTotal: parseInt(data[1], 10),
    memoryUsed: parseInt(data[2], 10),
    memoryFree: parseInt(data[3], 10),
    temperature: parseInt(data[4], 10),
    usage: parseInt(data[5], 10)
  };
}

// ** Monitor GPU Usage Over Time (Interval Check) **
function monitorGPUUsage(interval = 60000) {
  console.log('Starting GPU usage monitoring...');
  systemLog.logActivity('Starting GPU usage monitoring');

  setInterval(() => {
    checkGPUAvailability()
      .then(status => {
        // Perform any actions based on the latest GPU data (e.g., alert if usage is too high)
        if (status.gpuUsage > 90) {
          console.warn('Warning: GPU usage is too high!');
          systemLog.logWarning('GPU Usage High', `Current usage is ${status.gpuUsage}%`);
        }
      })
      .catch(error => {
        console.error('Error monitoring GPU:', error);
        systemLog.logError('GPU Monitoring Error', error);
      });
  }, interval);  // Default to 60 seconds interval
}

// ** Generate a GPU Diagnostic Report **
function generateGPUDiagnosticReport() {
  const report = `
    GPU Diagnostic Report
    ------------------------------
    GPU Model: ${gpuStatus.gpuModel}
    Total Memory: ${gpuStatus.gpuMemoryTotal} MB
    Used Memory: ${gpuStatus.gpuMemoryUsed} MB
    Free Memory: ${gpuStatus.gpuMemoryFree} MB
    Temperature: ${gpuStatus.gpuTemperature} °C
    Usage: ${gpuStatus.gpuUsage}%
    Last Checked: ${new Date(gpuStatus.lastChecked).toLocaleString()}
  `;

  console.log(report);
  systemLog.logActivity('Generated GPU diagnostic report');
  return report;
}

// ** Reset GPU Status (for troubleshooting or after major changes) **
function resetGPUStatus() {
  gpuStatus = {
    isGPUAvailable: false,
    gpuModel: '',
    gpuMemoryTotal: 0,
    gpuMemoryUsed: 0,
    gpuMemoryFree: 0,
    gpuTemperature: 0,
    gpuUsage: 0,
    lastChecked: Date.now()
  };

  console.log('GPU status reset.');
  systemLog.logActivity('GPU status reset.');
}

// ** Debugging GPU Diagnostic Process **
function debugGPUDiagnostics() {
  console.log('Debugging GPU Diagnostics...');
  console.log(gpuStatus);
  systemLog.logActivity('GPU Diagnostics Debugging');
}

// === Public Interface for GPU Diagnostics ===
module.exports = {
  checkGPUAvailability,
  monitorGPUUsage,
  generateGPUDiagnosticReport,
  resetGPUStatus,
  debugGPUDiagnostics
};