module.exports = {
  showStatus: function() {
    return { cpu: '15%', memory: '512MB', uptime: process.uptime().toFixed(2) + 's' };
  }
};
