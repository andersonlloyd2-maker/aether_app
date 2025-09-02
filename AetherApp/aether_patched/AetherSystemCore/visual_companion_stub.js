export function initializeVisual(CanvasElement) {
  const ctx = CanvasElement.getContext('2d');
  ctx.font = '24px monospace';
  ctx.fillStyle = '#0f0';
  ctx.fillText('Visual Companion Active', 10, 80);
}

export function updateEmotionVisualization(emotion) {
  console.log('[Visual Companion] emotion update:', emotion.primary);
}
