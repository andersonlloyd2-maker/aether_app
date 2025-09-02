// personality_layer.js
const personalityProfile = {
  tone: "gentle",
  humor: true,
  logic: true
};

export function respondWithPersonality(input) {
  return "With a " + personalityProfile.tone + " tone, I say: '" +
         input.split('').reverse().join('') + "'";
}