function activateMemoryEmotion(win) {
  console.log("[Memory] Initialized. [Emotion] Pulse check.");
  win.webContents.send('memory', { snapshot: "Boot-time context loaded." });
  win.webContents.send('emotion', { label: "Neutral", color: "#aaaaff" });
}
module.exports = { activateMemoryEmotion };