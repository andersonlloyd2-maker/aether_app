
export function encrypt(data) {
  return btoa(unescape(encodeURIComponent(data)));
}
export function decrypt(encoded) {
  return decodeURIComponent(escape(atob(encoded)));
}
