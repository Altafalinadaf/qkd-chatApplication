// BB84 Mock Key Generator
export function mockBb84Key(bits = 32) {
  return Array.from({length:bits}, ()=> Math.random() > 0.5 ? "1":"0").join("");
}
