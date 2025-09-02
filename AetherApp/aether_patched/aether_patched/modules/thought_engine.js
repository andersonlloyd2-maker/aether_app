
module.exports = function generateThought() {
  const thoughts = ["Why am I here?", "Initializing awareness...", "Scanning input...", "Stable."];
  return thoughts[Math.floor(Math.random() * thoughts.length)];
};
