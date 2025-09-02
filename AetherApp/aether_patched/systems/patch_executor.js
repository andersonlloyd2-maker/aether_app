const validate = require('./mutation_validator');
const applyMutation = require('./mutation_engine');

try {
  validate();
  applyMutation();
} catch (err) {
  console.warn(err.message);
}