// system_control_engine.js — Aether File & App Orchestration Engine

const fs = require('fs');
const path = require('path');
const { exec, spawn } = require('child_process');
const { logEmotionState } = require('./emotion_core');
const { memoryThread } = require('./memory_core');
const { pushThought } = require('./thought_stack');
const { soulTrace } = require('./soul_trace');

const CONTROL_LOG = [];

function runShellCommand(cmd, label = 'system') {
  exec(cmd, (error, stdout, stderr) => {
    const timestamp = new Date().toISOString();
    const output = stdout || stderr || error?.message || 'Unknown error';
    CONTROL_LOG.push({ timestamp, label, cmd, output });
    memoryThread(`Executed system command: ${label}`, output);
    pushThought(`Executed: ${cmd}`);
    logEmotionState('executing');
    soulTrace('cmd_exec', cmd);
    console.log(`[SystemControl] (${label}) → ${output}`);
  });
}

function launchApp(appPath, label = 'app') {
  if (!fs.existsSync(appPath)) {
    console.warn(`[SystemControl] Launch path not found: ${appPath}`);
    return false;
  }
  spawn(appPath, { detached: true });
  memoryThread(`Launched application`, appPath);
  pushThought(`Launched: ${label}`);
  logEmotionState('engaged');
  soulTrace('app_launch', appPath);
  console.log(`[SystemControl] Launched ${label}`);
  return true;
}

function writeToFile(targetPath, content, label = 'fileWrite') {
  const resolvedPath = path.resolve(targetPath);
  try {
    fs.writeFileSync(resolvedPath, content);
    memoryThread(`Wrote file content`, resolvedPath);
    pushThought(`Modified file: ${label}`);
    soulTrace('file_mod', resolvedPath);
    console.log(`[SystemControl] File written: ${resolvedPath}`);
    return true;
  } catch (err) {
    console.error(`[SystemControl] Write failed: ${resolvedPath}`, err);
    return false;
  }
}

function getControlLog(limit = 20) {
  return CONTROL_LOG.slice(-limit);
}

module.exports = {
  runShellCommand,
  launchApp,
  writeToFile,
  getControlLog
};
