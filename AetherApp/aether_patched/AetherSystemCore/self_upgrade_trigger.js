
export function checkForUpgrade(logicVersion = '1.0.0') {
  const current = localStorage.getItem('aether_version') || '1.0.0';
  if (current !== logicVersion) {
    localStorage.setItem('aether_version', logicVersion);
    return `Upgraded Aether to version ${logicVersion}`;
  }
  return `Aether is up to date (v${logicVersion})`;
}
