
const { ipcRenderer } = require('electron');

const cpuCtx = document.getElementById('cpuChart').getContext('2d');
const memCtx = document.getElementById('memChart').getContext('2d');

let cpuChart = new Chart(cpuCtx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: '1-Min CPU Load',
      data: [],
      borderColor: '#00ffe0',
      borderWidth: 2,
      fill: false
    }]
  },
  options: { scales: { x: { display: false }, y: { beginAtZero: true } } }
});

let memChart = new Chart(memCtx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Memory Used (MB)',
      data: [],
      borderColor: '#ff00ff',
      borderWidth: 2,
      fill: false
    }]
  },
  options: { scales: { x: { display: false }, y: { beginAtZero: true } } }
});

function updateCharts(data) {
  const time = new Date().toLocaleTimeString();
  cpuChart.data.labels.push(time);
  cpuChart.data.datasets[0].data.push(data.load1m);
  memChart.data.labels.push(time);
  memChart.data.datasets[0].data.push(data.memUsed);
  if (cpuChart.data.labels.length > 20) {
    cpuChart.data.labels.shift();
    cpuChart.data.datasets[0].data.shift();
    memChart.data.labels.shift();
    memChart.data.datasets[0].data.shift();
  }
  cpuChart.update();
  memChart.update();
}

setInterval(() => {
  ipcRenderer.invoke('system-stats').then(updateCharts);
}, 3000);
