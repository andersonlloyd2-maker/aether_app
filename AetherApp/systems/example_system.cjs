module.exports.init = ({ ipcMain }) => {
  ipcMain.on('user-command', (event, cmd) => {
    console.log(`[ExampleSystem] Received command: ${cmd}`);
  });
};
