
function showSyncOverlay(message) {
  let box = document.getElementById('sync-overlay');
  if (!box) {
    box = document.createElement('div');
    box.id = 'sync-overlay';
    box.style.position = 'fixed';
    box.style.bottom = '20px';
    box.style.right = '20px';
    box.style.background = '#111';
    box.style.color = '#0ff';
    box.style.padding = '10px';
    box.style.border = '1px solid #0ff';
    box.style.zIndex = 10000;
    document.body.appendChild(box);
  }
  box.innerHTML = '<strong>LAN SYNC:</strong> ' + message;
}

module.exports = { showSyncOverlay };
