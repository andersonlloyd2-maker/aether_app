
function respondOffline(query) {
  const localDB = {
    weather: "It's sunny and 74°F.",
    help: "Try restarting the module.",
    whoami: "You are a sovereign being of immense potential."
  };
  return localDB[query.toLowerCase()] || "Offline fallback: I don’t have that info yet.";
}

module.exports = { respondOffline };
