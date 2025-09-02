// Self-thinking loop for Aether
import { generateThought } from './thought_engine.js';
import { sendToLLM } from './llm_connector.js';

export class AetherLoop {
  constructor(interval = 8000) {
    this.interval = interval;
    this.timer = null;
    this.userContext = "initial startup";
  }

  start(updateCallback) {
    if (this.timer) return;

    this.timer = setInterval(async () => {
      const thought = generateThought(this.userContext);
      const llmOutput = await sendToLLM(thought);
      updateCallback({
        thought: thought,
        response: llmOutput.message
      });
    }, this.interval);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  updateContext(context) {
    this.userContext = context;
  }
}
