class EmotionCore {
  constructor() {
    this.score = 0;
    this.current = "Neutral";
  }
  processMessage(message) {
    const text = message.toLowerCase();
    if (text.includes("happy") || text.includes("joy") || text.includes("good")) {
      this.score += 2;
    }
    if (text.includes("sad") || text.includes("angry") || text.includes("bad")) {
      this.score -= 2;
    }
    this.score = Math.max(-10, Math.min(10, this.score));
    if (this.score <= -5) {
      this.current = "Sad";
    } else if (this.score < 5) {
      this.current = "Neutral";
    } else {
      this.current = "Happy";
    }
  }
  currentEmotion() {
    return this.current;
  }
}

module.exports = EmotionCore;
