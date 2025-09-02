// [goal_chain.js] — Multi-step Objective Tracker
let goals = [];

function addGoal(step) {
  goals.push({ step, status: 'pending' });
  console.log('[GoalChain] Added:', step);
}

function completeGoal(index) {
  if (goals[index]) goals[index].status = 'complete';
}

function listGoals() {
  return goals;
}

module.exports = { addGoal, completeGoal, listGoals };
