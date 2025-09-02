
export async function fetchAndInjectPlugin(url) {
  try {
    const res = await fetch(url);
    const code = await res.text();
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = code;
    document.body.appendChild(script);
    return "Plugin loaded.";
  } catch (e) {
    return "Plugin failed to load.";
  }
}
