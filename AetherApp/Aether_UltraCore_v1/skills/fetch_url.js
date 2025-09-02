// skills/fetch_url.js
module.exports = {
  name: 'fetch_url', desc: 'fetch_url: <url> | fetch first 400 chars',
  async run(ctx, url){
    try {
      const res = await fetch((url||'https://example.com').trim());
      const txt = await res.text();
      return `fetched (${txt.slice(0,400).replace(/\s+/g,' ')})...`;
    } catch (e) { return `fetch failed: ${e.message}`; }
  }
};
