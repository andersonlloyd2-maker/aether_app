// self_permission_handler.js - User grant control for upgrades
let granted = false;

function requestPermission(action = "upgrade") {
  console.log(`🔐 Requesting permission to perform: ${action}`);
  granted = true; // simulate approval (real version would prompt UI)
  return granted;
}

function isGranted() {
  return granted;
}

module.exports = { requestPermission, isGranted };
