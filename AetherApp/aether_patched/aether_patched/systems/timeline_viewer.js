const fs = require('fs');

function loadTimeline() {
  const data = JSON.parse(fs.readFileSync('timeline_data.json'));
  const svg = document.getElementById('timeline-canvas');
  svg.innerHTML = '';

  data.forEach((mem, index) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", 50 + index * 60);
    circle.setAttribute("cy", 50);
    circle.setAttribute("r", 15);
    circle.setAttribute("fill", getColor(mem.type));
    circle.setAttribute("data-index", index);
    circle.addEventListener('click', () => showMemoryDetail(mem));
    svg.appendChild(circle);
  });
}

function getColor(type) {
  const colors = {
    "emotion": "#3498db",
    "event": "#f39c12",
    "dream": "#9b59b6",
    "dialogue": "#2ecc71"
  };
  return colors[type] || "#ccc";
}

function showMemoryDetail(mem) {
  const detail = document.getElementById('memory-detail');
  detail.innerHTML = `<h3>${mem.title}</h3><p>${mem.detail}</p><small>${mem.timestamp}</small>`;
}

module.exports = loadTimeline;