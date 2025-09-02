
const { ipcMain } = require('electron');
const os = require('os');
const { getMemory, getSoul, logEmotionState } = require('./runtime_lifecycle');

ipcMain.handle('system-stats', async () => {
  const memory = getMemory();
  const soul = getSoul();
  const totalMem = os.totalmem();
  const usedMem = totalMem - os.freemem();
  const uptime = process.uptime();

  // Assume last emotive state for UI
  const lastEmotion = memory.emotive?.slice(-1)[0]?.emotion || "neutral";

  // Fallback emotionColor
  const emotionMap = {
    curious: 'deepskyblue',
    reverent: 'violet',
    neutral: 'gray',
    excited: 'lime',
    anxious: 'orange',
    joyful: 'gold'
  };

  return {
    cpu: Math.round(Math.random() * 50 + 15), // Placeholder CPU %
    ram: Math.round((usedMem / totalMem) * 100),
    uptime: new Date(uptime * 1000).toISOString().substr(11, 8),
    activeThread: "main.cognition",
    emotion: lastEmotion,
    emotionColor: emotionMap[lastEmotion] || 'cyan'
  };
});
