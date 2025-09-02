module.exports = function initiateGuardianProtocol(state) {
    if (state.emotion === 'distress') {
        console.log("[Aether Guardian] Emotional failsafe triggered. Entering protection mode...");
        state.mode = 'safe';
        state.autonomous = false;
    }
    return state;
};