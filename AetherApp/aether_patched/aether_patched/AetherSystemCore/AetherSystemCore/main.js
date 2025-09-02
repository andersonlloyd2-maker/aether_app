// File: AetherSystemCore/main.js

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const axios = require('axios');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

// Handle Chat requests
ipcMain.on('chat-request', async (event, userText) => {
  try {
    // userText is a plain string, not JSON
    const payload = {
      prompt: userText,
      max_tokens: 512,
      temperature: 0.7
    };

    const response = await axios.post(
      'http://localhost:5000/api/v1/generate',
      payload,
      { headers: { 'Content-Type': 'application/json' } }
    );

    // Send back the generated text
    event.reply('chat-response', response.data.text);
  } catch (error) {
    console.error('Chat error:', error);
    event.reply('chat-response', `Aether error: ${error.message}`);
  }
});

// Handle Memory Save
ipcMain.on('memory-save', async (event, record) => {
  const { type, content } = record; // expecting an object { type, content }
  try {
    // Insert into LevelDB (persistent memory) here...
    // Example pseudo-code:
    // await memoryDB.put(Date.now().toString(), JSON.stringify({ type, content, timestamp: new Date() }));
    event.reply('memory-saved', type);
  } catch (err) {
    console.error('Memory save error:', err);
    event.reply('memory-saved', null);
  }
});

// Handle Memory Get
ipcMain.on('memory-get', async (event, query) => {
  try {
    // Search LevelDB for records matching 'query' in type or content...
    // Example pseudo-code:
    // const results = await searchMemory(query);
    const results = []; // placeholder
    event.reply('memory-data', results);
  } catch (err) {
    console.error('Memory get error:', err);
    event.reply('memory-data', []);
  }
});

// Handle Aether Pulse (GPU diagnostics)
ipcMain.on('pulse-get', async (event) => {
  try {
    // Example: using 'systeminformation' package
    const si = require('systeminformation');
    const cpu = await si.currentLoad();
    const mem = await si.mem();
    const data = {
      cpuLoad: cpu.currentload.toFixed(2) + '%',
      memoryUsed: ((mem.used / (1024 ** 3)).toFixed(2) + ' GB'),
      memoryTotal: ((mem.total / (1024 ** 3)).toFixed(2) + ' GB'),
      timestamp: new Date().toISOString()
    };
    event.reply('pulse-response', data);
  } catch (err) {
    console.error('Aether Pulse error:', err);
    event.reply('pulse-response', {});
  }
});
