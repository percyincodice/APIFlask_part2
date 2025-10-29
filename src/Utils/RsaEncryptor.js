import forge from 'node-forge';

class RsaEncryptor {
  constructor(publicKeyPem) {
    this.publicKeyPem = publicKeyPem;
    this.publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
  }

  encrypt(text) {
    const encryptedBytes = this.publicKey.encrypt(text, 'RSA-OAEP', {
      md: forge.md.sha256.create(),
      mgf1: forge.mgf.mgf1.create(forge.md.sha256.create())
    });
    return forge.util.encode64(encryptedBytes);
  }
}

export default RsaEncryptor;
