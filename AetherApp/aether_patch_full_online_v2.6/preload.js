const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('aether', {
  ping: () => 'pong',
  status: () => 'online'
});
