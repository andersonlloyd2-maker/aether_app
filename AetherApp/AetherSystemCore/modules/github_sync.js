
async function fetchFromRepo(rawUrl) {
  try {
    const res = await fetch(rawUrl);
    const content = await res.text();
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = content;
    document.body.appendChild(script);
    return "Module synced from GitHub.";
  } catch (e) {
    return "Sync failed: " + e.message;
  }
}

module.exports = { fetchFromRepo };
