
function verifyUser(passcode) {
  const master = localStorage.getItem('aether_pass') || '0000';
  return passcode === master ? 'Access granted.' : 'Access denied.';
}

function setUserPass(newPass) {
  localStorage.setItem('aether_pass', newPass);
  return 'New passcode saved.';
}

module.exports = { verifyUser, setUserPass };
