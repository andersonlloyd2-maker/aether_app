// episodic_memory.js
const events = [];

export function tagEvent(event, emotion = "neutral") {
  const entry = {
    event,
    emotion,
    time: new Date().toISOString()
  };
  events.push(entry);
  return entry;
}

export function getEpisodes() {
  return events;
}