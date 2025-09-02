// === Aether_Log_Viewer_UI.js — User Interface for Viewing Aether Logs ===

const { ipcRenderer } = require('electron');
const systemLog = require('./logging_system');

// ** Log Viewer UI Elements **
const logContainer = document.getElementById('log-container');
const logTypeSelector = document.getElementById('log-type-selector');
const clearButton = document.getElementById('clear-logs-button');

// ** Log Types for Filtering: Activity, Error, Warning **
const logTypes = {
  activity: 'Activity Log',
  error: 'Error Log',
  warning: 'Warning Log'
};

// ** Initialize the Log Viewer UI **
function initLogViewer() {
  // Set default log type to "activity"
  logTypeSelector.value = 'activity';
  loadLogs('activity');
  
  // Set up event listener for log type change
  logTypeSelector.addEventListener('change', (e) => {
    loadLogs(e.target.value);
  });

  // Set up event listener for clearing logs
  clearButton.addEventListener('click', () => {
    clearLogs();
  });
}

// ** Load Logs Based on Selected Log Type **
function loadLogs(logType) {
  logContainer.innerHTML = '';  // Clear previous logs

  ipcRenderer.send('get-logs', logType);

  ipcRenderer.on('logs-data', (event, logs) => {
    displayLogs(logs);
  });
}

// ** Display Logs in the UI **
function displayLogs(logs) {
  if (logs.length === 0) {
    logContainer.innerHTML = `<p>No logs available for this category.</p>`;
  } else {
    logs.forEach(log => {
      const logEntry = document.createElement('div');
      logEntry.classList.add('log-entry');
      
      // Create log message and timestamp
      const logMessage = document.createElement('span');
      logMessage.textContent = `[${new Date(log.timestamp).toLocaleString()}] ${log.message}`;
      
      // Apply different styles based on log type
      if (log.type === 'error') {
        logEntry.classList.add('error-log');
      } else if (log.type === 'warning') {
        logEntry.classList.add('warning-log');
      } else {
        logEntry.classList.add('activity-log');
      }

      logEntry.appendChild(logMessage);
      logContainer.appendChild(logEntry);
    });
  }
}

// ** Clear Logs Function (UI & Internal) **
function clearLogs() {
  logContainer.innerHTML = `<p>Logs cleared.</p>`;
  ipcRenderer.send('clear-logs');
  console.log('Logs cleared');
  systemLog.logActivity('Logs cleared');
}

// ** Initialize the Log Viewer UI on page load **
document.addEventListener('DOMContentLoaded', () => {
  initLogViewer();
});