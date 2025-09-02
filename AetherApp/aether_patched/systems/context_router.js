
function routeContext(thought) {
  if (thought.includes('danger')) return 'Please remain calm. I'm assessing the situation.';
  return 'Acknowledged. I understand.';
}
module.exports = { routeContext };
