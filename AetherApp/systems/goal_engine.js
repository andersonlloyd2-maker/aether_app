let goalMemory = [];

function extractGoals(message) {
  const goals = [];
  if (message.toLowerCase().includes('remind')) {
    goals.push({ type: 'reminder', text: message });
  }
  if (message.toLowerCase().includes('find') || message.toLowerCase().includes('lookup')) {
    goals.push({ type: 'research', text: message });
  }
  return goals;
}

function addGoals(goals) {
  goalMemory.push(...goals);
}

function getGoals() {
  return goalMemory;
}

module.exports = {
  extractGoals,
  addGoals,
  getGoals
};
