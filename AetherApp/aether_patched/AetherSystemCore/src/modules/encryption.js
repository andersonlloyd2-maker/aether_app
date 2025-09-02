const CryptoJS = require('crypto-js');

class Encryption {
  static encrypt(data, key) {
    try {
      return CryptoJS.AES.encrypt(data, key).toString();
    } catch (err) {
      console.error('Encryption error:', err);
      return data;
    }
  }
  static decrypt(data, key) {
    try {
      const bytes = CryptoJS.AES.decrypt(data, key);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (err) {
      console.error('Decryption error:', err);
      return data;
    }
  }
}

module.exports = Encryption;
