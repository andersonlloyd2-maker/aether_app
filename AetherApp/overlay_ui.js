
const ctx = document.getElementById('statsChart').getContext('2d');
const moodRing = document.getElementById('moodRing');
const statusBar = document.getElementById('statusBar');

let cpuData = [];
let ramData = [];
let labels = [];

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels,
    datasets: [
      {
        label: 'CPU (%)',
        borderColor: 'cyan',
        backgroundColor: 'rgba(0,255,255,0.1)',
        data: cpuData,
        tension: 0.3
      },
      {
        label: 'RAM (%)',
        borderColor: 'magenta',
        backgroundColor: 'rgba(255,0,255,0.1)',
        data: ramData,
        tension: 0.3
      }
    ]
  },
  options: {
    responsive: false,
    animation: false,
    plugins: { legend: { labels: { color: 'white' } } },
    scales: {
      x: { ticks: { color: 'gray' } },
      y: { ticks: { color: 'gray' }, min: 0, max: 100 }
    }
  }
});

function updateStats() {
  window.electron?.invoke('system-stats').then(stats => {
    const now = new Date().toLocaleTimeString();
    if (labels.length > 20) {
      labels.shift(); cpuData.shift(); ramData.shift();
    }
    labels.push(now);
    cpuData.push(stats.cpu || 0);
    ramData.push(stats.ram || 0);
    chart.update();

    // Mood ring updates
    moodRing.style.borderColor = stats.emotionColor;
    moodRing.style.boxShadow = `0 0 12px ${stats.emotionColor}`;

    // Log emotion state to console (mirror internal memory log)
    console.log(`[Emotion] ${stats.emotion} at ${now}`);

    // Status text
    statusBar.textContent = `Uptime: ${stats.uptime} | Thread: ${stats.activeThread} | Emotion: ${stats.emotion}`;
  });
}

setInterval(updateStats, 3000);
