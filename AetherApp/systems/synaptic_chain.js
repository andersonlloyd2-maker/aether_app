const fs = require('fs');

function routeArchetypeInput(inputText) {
  const nodes = JSON.parse(fs.readFileSync('archetype_nodes.json'));
  const matrix = JSON.parse(fs.readFileSync('synaptic_matrix.json'));

  let strongestMatch = null;
  let strength = 0;

  nodes.forEach(node => {
    node.input_keywords.forEach(kw => {
      if (inputText.toLowerCase().includes(kw)) {
        matrix[node.id].strength += 1;
        if (matrix[node.id].strength > strength) {
          strongestMatch = node;
          strength = matrix[node.id].strength;
        }
      }
    });
  });

  fs.writeFileSync('synaptic_matrix.json', JSON.stringify(matrix, null, 2));
  return strongestMatch;
}

module.exports = routeArchetypeInput;