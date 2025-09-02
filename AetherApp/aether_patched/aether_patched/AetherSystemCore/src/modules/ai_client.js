const { OpenAI } = require('openai');
const OPENAI_API_KEY = ''; // Insert your key here

const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

async function getAIResponse(history) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: history,
      max_tokens: 150,
      temperature: 0.7
    });
    return completion.choices[0].message.content;
  } catch (err) {
    console.error('OpenAI error:', err);
    return 'Sorry, I encountered an error.';
  }
}

module.exports = { getAIResponse };
