
export function analyzeContext(data) {
  return {
    audioLevel: data.audio || 0,
    light: data.lux || 0,
    presence: data.movement ? 'Detected' : 'None'
  };
}
