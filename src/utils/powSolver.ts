/**
 * Browser-side Web Crypto SHA-256 Proof-of-Work solver for the built-in
 * anti-bot human verification gate. Runs cleanly in ~60-150ms without blocking UI.
 */
function hasLeadingZeroBits(bytes: Uint8Array, difficultyBits: number): boolean {
  let remaining = difficultyBits;
  for (let i = 0; i < bytes.length && remaining > 0; i++) {
    const byte = bytes[i];
    if (remaining >= 8) {
      if (byte !== 0) return false;
      remaining -= 8;
    } else {
      const mask = 0xff << (8 - remaining);
      return (byte & mask) === 0;
    }
  }
  return true;
}

export async function solveBrowserChallenge(
  nonce: string,
  difficultyBits: number
): Promise<string> {
  const encoder = new TextEncoder();
  let counter = 0;

  while (counter < 5_000_000) {
    const candidate = counter.toString(36);
    const data = encoder.encode(`${nonce}:${candidate}`);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    if (hasLeadingZeroBits(new Uint8Array(hashBuffer), difficultyBits)) {
      return candidate;
    }
    counter += 1;
    // Yield periodically to keep animations/rendering responsive
    if (counter % 2000 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  throw new Error('Human verification timed out. Please try again.');
}
