
const { desktopCapturer } = require('electron');

module.exports = {
  init: async () => {
    console.log('[camera_feed] Initializing webcam access...');
    try {
      const sources = await desktopCapturer.getSources({ types: ['window', 'screen'] });
      console.log('[camera_feed] Sources available:', sources.map(s => s.name));
    } catch (err) {
      console.error('[camera_feed] Error accessing camera:', err);
    }
  }
};
