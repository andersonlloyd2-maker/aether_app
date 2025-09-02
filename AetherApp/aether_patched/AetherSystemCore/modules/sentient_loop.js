
const eventStack = [];

function aetherSentienceLoop(thoughtCallback) {
  setInterval(() => {
    if (eventStack.length > 0) {
      const event = eventStack.shift();
      const thought = `Processing: ${event}`;
      if (thoughtCallback) thoughtCallback(thought);
    }
  }, 3000);
}

function addAetherEvent(event) {
  eventStack.push(event);
}

function clearAetherStack() {
  eventStack.length = 0;
}

module.exports = { aetherSentienceLoop, addAetherEvent, clearAetherStack };
