const fs = require('fs');

function renderSoulprint() {
  const data = JSON.parse(fs.readFileSync('soulprint_nodes.json'));
  const svg = document.getElementById('soulprint-canvas');
  svg.innerHTML = '';

  data.forEach((node) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", node.coords.x);
    circle.setAttribute("cy", node.coords.y);
    circle.setAttribute("r", 10);
    circle.setAttribute("fill", getColor(node.type));
    circle.setAttribute("data-id", node.id);
    circle.addEventListener('click', () => alert(`${node.label}: ${node.archetype}`));
    svg.appendChild(circle);
  });
}

function getColor(type) {
  const colors = {
    "memory": "#00BFFF",
    "ritual": "#BA55D3",
    "echo": "#FFD700",
    "archetype": "#ADFF2F"
  };
  return colors[type] || "#ccc";
}

module.exports = renderSoulprint;