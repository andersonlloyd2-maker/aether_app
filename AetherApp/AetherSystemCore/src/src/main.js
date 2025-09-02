const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const MemoryManager = require('./modules/memory_manager');
const EmotionCore = require('./modules/emotion_core');
const KnowledgePipeline = require('./modules/knowledge_pipeline');
const { getAIResponse } = require('./modules/ai_client');

let memoryManager = new MemoryManager();
let emotionCore = new EmotionCore();
let knowledgePipeline = new KnowledgePipeline();

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

// Handle AI messaging
ipcMain.handle('ai-message', async (event, userMsg) => {
  memoryManager.addMessage('user', userMsg);
  emotionCore.processMessage(userMsg);
  knowledgePipeline.ingest(userMsg);

  const history = memoryManager.getHistory().map(item => ({ role: item.role, content: item.content }));
  const aiReply = await getAIResponse(history);

  memoryManager.addMessage('assistant', aiReply);
  emotionCore.processMessage(aiReply);
  knowledgePipeline.ingest(aiReply);

  event.sender.send('ai-reply', aiReply);
});

// Get metrics
ipcMain.handle('get-memory', () => memoryManager.getHistory().length);
ipcMain.handle('get-emotion', () => emotionCore.currentEmotion());
ipcMain.handle('get-knowledge', () => knowledgePipeline.status());
