// Example usage of exposed API from preload.js
window.aetherAPI.send('channelName', { test: 'Hello from renderer' });
window.aetherAPI.receive('channelName', (data) => {
  console.log('Received:', data);
});
