
export function getAvatarState(emotion) {
  const states = { happy: '😊', sad: '😢', angry: '😠', neutral: '😐' };
  return states[emotion] || '❔';
}
