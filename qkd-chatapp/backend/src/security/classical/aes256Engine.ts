import crypto from "crypto";

export class Aes256Engine {
  private deriveKey(bitStringKey: string): Buffer {
    // turn "010101..." into a 32-byte key (256 bits)
    const bytes = Buffer.from(bitStringKey, "binary");
    return crypto.createHash("sha256").update(bytes).digest();
  }

  encrypt(bitStringKey: string, plaintext: string): string {
    const key = this.deriveKey(bitStringKey);
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
    const ciphertext = Buffer.concat([
      cipher.update(plaintext, "utf8"),
      cipher.final()
    ]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, tag, ciphertext]).toString("base64");
  }

  decrypt(bitStringKey: string, encoded: string): string {
    const data = Buffer.from(encoded, "base64");
    const iv = data.subarray(0, 16);
    const tag = data.subarray(16, 32);
    const ciphertext = data.subarray(32);
    const key = this.deriveKey(bitStringKey);
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final()
    ]);
    return plaintext.toString("utf8");
  }
}
