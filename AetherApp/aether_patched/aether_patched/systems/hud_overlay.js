
const fs = require('fs');
function updateOverlay(faceBounds, emotionData) {
  const svg = `<svg width="640" height="480">
    <rect x="${faceBounds.x}" y="${faceBounds.y}" width="${faceBounds.width}" height="${faceBounds.height}"
      style="fill:none;stroke:${emotionData.emotion === 'happy' ? 'green' : 'blue'};stroke-width:3" />
    <text x="10" y="20" fill="white">Emotion: ${emotionData.emotion}</text>
  </svg>`;
  fs.writeFileSync('overlay.svg', svg);
}

module.exports = { updateOverlay };
