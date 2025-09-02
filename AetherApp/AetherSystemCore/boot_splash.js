
const splash = new BrowserWindow({
  width: 600,
  height: 300,
  frame: false,
  transparent: true,
  alwaysOnTop: true
});

splash.loadFile('splash_screen.html');

setTimeout(() => {
  splash.close();
  createMainWindow(); // assumes you define createMainWindow separately
}, 3000);
