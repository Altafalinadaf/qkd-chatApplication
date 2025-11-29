import { Aes256Engine } from "./aes256Engine";
import { HmacAuth } from "./hmacAuth";
import { KeyManagement } from "./keyManagement";

export class CryptoController {
  private aes = new Aes256Engine();
  private hmac = new HmacAuth();
  private km = new KeyManagement();

  encryptMessage(sharedKeyBits: string, plaintext: string): string {
    const encKey = this.km.getSessionEncryptionKey(sharedKeyBits);
    const authKey = this.km.getSessionAuthKey(sharedKeyBits);
    const ciphertext = this.aes.encrypt(encKey, plaintext);
    const signature = this.hmac.sign(authKey, ciphertext);
    return `${ciphertext}.${signature}`;
  }

  decryptMessage(sharedKeyBits: string, packaged: string): string {
    const parts = packaged.split(".");
    if (parts.length !== 2) {
      throw new Error("Invalid encrypted message format");
    }
    const [ciphertext, signature] = parts;

    const encKey = this.km.getSessionEncryptionKey(sharedKeyBits);
    const authKey = this.km.getSessionAuthKey(sharedKeyBits);

    const valid = this.hmac.verify(authKey, ciphertext, signature);
    if (!valid) {
      throw new Error("HMAC verification failed");
    }

    const plaintext = this.aes.decrypt(encKey, ciphertext);
    return plaintext;
  }
}
