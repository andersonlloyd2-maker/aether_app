function streamThought(thought) {
  const box = document.getElementById('live-response');
  if (box) box.innerText = `[Processing Thought] → ${thought}`;
}
module.exports = { streamThought };