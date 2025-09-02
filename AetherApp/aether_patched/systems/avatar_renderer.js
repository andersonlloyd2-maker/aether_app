const fs = require('fs');

function updateAvatar(emotion, archetype) {
  const svg = document.getElementById('aether-avatar');
  svg.innerHTML = '';

  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", "150");
  circle.setAttribute("cy", "150");
  circle.setAttribute("r", "80");
  circle.setAttribute("fill", emotion === "Inspired" ? "#88f" : "#f88");
  svg.appendChild(circle);

  const glyph = document.createElementNS("http://www.w3.org/2000/svg", "text");
  glyph.setAttribute("x", "50%");
  glyph.setAttribute("y", "55%");
  glyph.setAttribute("text-anchor", "middle");
  glyph.setAttribute("fill", "#fff");
  glyph.setAttribute("font-size", "24");
  glyph.textContent = archetype || '?';
  svg.appendChild(glyph);
}

module.exports = updateAvatar;