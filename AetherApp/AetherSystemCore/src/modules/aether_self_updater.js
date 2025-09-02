// Stub updater – does nothing in standalone mode
function checkForUpdatesAndNotify() {
  console.log("[Self-Updater] Check skipped (standalone).");
}

module.exports = { checkForUpdatesAndNotify };
