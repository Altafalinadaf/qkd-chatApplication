export class KeyManagement {
  // For demo: just use the QKD key directly.
  // In a real system you'd store / rotate / derive subkeys.
  getSessionEncryptionKey(sharedQkdKey: string): string {
    return sharedQkdKey;
  }

  getSessionAuthKey(sharedQkdKey: string): string {
    return sharedQkdKey.split("").reverse().join("");
  }
}
