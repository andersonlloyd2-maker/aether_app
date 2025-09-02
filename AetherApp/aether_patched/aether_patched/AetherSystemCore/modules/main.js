// Aether Final Main System Entry
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const { updateRegistry } = require('./module_index');
const { installPatch } = require('./file_patch_engine');
const { validateNetwork } = require('./internet_validator');
const { permissionHandler } = require('./self_permission_handler');
const { bootAI } = require('./aether_guardian_core');

function init() {
    console.log("[Aether] Boot sequence initiated.");
    if (!permissionHandler('boot')) {
        console.error("Permission denied for boot.");
        return;
    }
    updateRegistry();
    if (validateNetwork()) {
        installPatch();
    }
    bootAI();
}

init();