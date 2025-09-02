
export function adaptiveLearning(data) {
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const variance = data.map(x => (x - mean) ** 2).reduce((a, b) => a + b, 0) / data.length;
  return { mean, adaptationRate: variance / (1 + mean) };
}
