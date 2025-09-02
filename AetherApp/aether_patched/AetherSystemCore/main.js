// === main.js — Electron App Core for Aether ===

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const os = require('os');

console.log('[Aether] Booting main system core...');

let mainWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    backgroundColor: '#000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('item.html');
  mainWindow.webContents.once('dom-ready', () => {
    console.log('[Aether] DOM loaded and ready');
    simulateAetherInitialization(); // Begin live system updates
  });
}

// Simulate Aether systems coming online and send data via IPC
function simulateAetherInitialization() {
  const systemDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  (async () => {
    await systemDelay(1000);
    mainWindow.webContents.send('emotion-update', 'Calm');

    await systemDelay(800);
    mainWindow.webContents.send('memory-update', {
      recent: ['Boot complete.', 'User input initialized.'],
      longTerm: ['Learned: Fibonacci harmony.', 'Config saved.']
    });

    await systemDelay(800);
    mainWindow.webContents.send('cognition-update', {
      thought: "What will you create next?",
      logic: "Self-checks passed. Monitoring user intent..."
    });

    await systemDelay(1000);
    const gpuInfo = `System: ${os.type()} ${os.arch()} - ${os.cpus()[0].model}`;
    mainWindow.webContents.send('gpu-diagnostics', gpuInfo);

    // Simulate voice setup
    mainWindow.webContents.send('voice-config', {
      username: os.userInfo().username,
      preferredVoice: 'Aether Prime (Calm)'
    });

    mainWindow.webContents.send('llm-response', "Initialization complete. All subsystems online.");
  })();
}

// User typed input
ipcMain.on('user-command', (event, input) => {
  console.log(`[User Command]: ${input}`);
  mainWindow.webContents.send('cognition-update', {
    thought: `Processing "${input}"...`,
    logic: `Echoing command: ${input}`
  });

  // Simulate a LLM response
  setTimeout(() => {
    mainWindow.webContents.send('llm-response', `Understood: "${input}". Awaiting next input.`);
  }, 1200);
});

// GPU info request handler
ipcMain.on('request-gpu-info', () => {
  const gpuInfo = `CPU: ${os.cpus()[0].model}, Threads: ${os.cpus().length}, Platform: ${os.platform()}`;
  mainWindow.webContents.send('gpu-diagnostics', gpuInfo);
});

app.whenReady().then(() => {
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});