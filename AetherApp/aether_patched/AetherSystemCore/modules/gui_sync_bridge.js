module.exports = function bridgeGUItoKernel(kernel, gui) {
    gui.on('userInput', (data) => {
        kernel.processInput(data);
    });
    kernel.on('stateChange', (newState) => {
        gui.updateDisplay(newState);
    });
    console.log("[GUI Bridge] Kernel linked to GUI.");
};