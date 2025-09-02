
function loadAllPlugins(pluginUrls) {
  for (let url of pluginUrls) {
    const script = document.createElement('script');
    script.src = url;
    script.type = 'module';
    document.body.appendChild(script);
  }
}

module.exports = { loadAllPlugins };
