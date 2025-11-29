import crypto from "crypto";

export class HmacAuth {
  /**
   * Generate HMAC-SHA256 signature
   * @param key secret authentication key
   * @param data message ciphertext or payload
   */
  sign(key: string, data: string): string {
    return crypto.createHmac("sha256", key)
      .update(data)
      .digest("hex");
  }

  /**
   * Verify HMAC-SHA256 signature safely
   * @param key secret authentication key
   * @param data original signed data
   * @param signature received signature to validate
   */
  verify(key: string, data: string, signature: string): boolean {
    const expected = this.sign(key, data);
    try {
      return crypto.timingSafeEqual(
        Buffer.from(expected, "hex"),
        Buffer.from(signature, "hex")
      );
    } catch {
      return false;
    }
  }
}

// Optional standalone test
if (require.main === module) {
  const h = new HmacAuth();
  const s = h.sign("testkey", "hello");
  console.log("HMAC Test:", s, "Valid?", h.verify("testkey", "hello", s));
}
