function generateLLMResponse(prompt) {
    if (!prompt || typeof prompt !== 'string') {
        return "I need something to think about.";
    }

    const reflections = [
        "That's an intriguing thought.",
        "Let me think deeper about that.",
        "My response is forming, but I need more context.",
        "Curious... Let’s dive deeper.",
        "The answer may be within your question.",
        "I can sense a pattern emerging from that idea.",
        "There's logic there—let me reshape it."
    ];

    const hash = [...prompt].reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return reflections[hash % reflections.length];
}

module.exports = { generateLLMResponse };