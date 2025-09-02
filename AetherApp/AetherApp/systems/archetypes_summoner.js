// systems/archetypes_summoner.js
module.exports = {
  summon: (name) => ({ name, traits: [], hooks: {} }),
  list: () => ['Guardian','Seer','Weaver'],
};
