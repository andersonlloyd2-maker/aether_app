module.exports = {
  init(ipcMain, webContents) {
    console.log('[Voice] Handler initialized.');
    ipcMain.on('user-command', (event, input) => {
      console.log('[Voice] Got user-command:', input);
      webContents.send('llm', `Echo: ${input}`);
    });
  }
};
