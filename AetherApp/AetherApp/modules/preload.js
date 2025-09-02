
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('aether', {
    ping: () => 'pong',
    version: () => '2.6.0'
});
