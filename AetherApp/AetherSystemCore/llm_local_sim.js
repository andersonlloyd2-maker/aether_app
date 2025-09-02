// Simulated local LLM hook — replace with actual model API
const userPrompt = process.argv.slice(2).join(" ");
if (!userPrompt) {
  console.log("❌ No input provided.");
  process.exit(1);
}
console.log("🧠 [LLM Sim] Prompt:", userPrompt);
console.log("💬 [LLM Sim] Response: 'Dreams are just thoughts that learned to float.'");