#!/usr/bin/env node

const readline = require('readline');
const say = require('say');
const axios = require('axios');
const mic = require('mic');
const fs = require('fs');
const { exec } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("🎙️ Aether CLI Voice Mode (Type or Speak)
");

function speak(text) {
  console.log("Aether:", text);
  say.speak(text);
}

// Simulate LLM reply (replace with real LLM logic or call)
async function generateReply(prompt) {
  const reply = `I heard: "${prompt}"`;
  return reply;
}

// Text input handler
function promptUser() {
  rl.question('You: ', async (input) => {
    if (input.trim() === 'exit') {
      rl.close();
      process.exit(0);
    } else if (input.startsWith('!')) {
      // Run command
      const cmd = input.slice(1).trim();
      exec(cmd, (err, stdout, stderr) => {
        if (err) speak(`Error: ${stderr || err.message}`);
        else speak(stdout.trim());
        promptUser();
      });
    } else {
      const reply = await generateReply(input);
      speak(reply);
      promptUser();
    }
  });
}

promptUser();
