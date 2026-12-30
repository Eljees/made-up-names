/**
 * Parses a signed decimal CLI argument without rounding or ignoring suffixes.
 *
 * @param value - The entire argument, optionally surrounded by whitespace.
 * @param kind - Counts must be positive; seeds may be zero or negative.
 * @returns The exact integer supplied by the caller.
 * @throws If the input is not a safe decimal integer or the count is not positive.
 */
export function parseCliInteger(value: string, kind: "count" | "seed"): number {
  const text = value.trim();
  const parsed = Number(text);
  if (!/^[+-]?\d+$/.test(text) || !Number.isSafeInteger(parsed)) {
    throw new Error(
      `${kind} must be a safe decimal integer: ${JSON.stringify(value)}`,
    );
  }
  if (kind === "count" && parsed <= 0) {
    throw new Error(
      `count must be a positive integer: ${JSON.stringify(value)}`,
    );
  }
  return parsed;
}
