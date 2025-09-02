
const { ipcRenderer } = require('electron');

function renderStats(data) {
  document.getElementById('stats').innerHTML = `
    <strong>CPU Model:</strong> ${data.cpuModel}<br/>
    <strong>CPU Cores:</strong> ${data.cpuCount}<br/>
    <strong>1-Min Load Avg:</strong> ${data.load1m}<br/>
    <strong>Memory Used:</strong> ${data.memUsed} MB<br/>
    <strong>Memory Free:</strong> ${data.memFree} MB
  `;
}

function fetchStats() {
  ipcRenderer.invoke('system-stats').then(renderStats);
}

setInterval(fetchStats, 3000);
fetchStats();
