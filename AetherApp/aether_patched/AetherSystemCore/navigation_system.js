
function navigateTo(location) {
  return `Mapping route to ${location}... Estimated time: ${Math.floor(Math.random() * 30 + 1)} min.`;
}

function nearbyScan() {
  return ['Library', 'Charging Station', 'Medical Bay', 'Workshop'];
}

module.exports = { navigateTo, nearbyScan };
