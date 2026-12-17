/** Normalize input to a non-negative integer postcode, or null if invalid. */
export function normalize(postcode: unknown): number | null {
  if (typeof postcode === 'number') {
    return Number.isInteger(postcode) && postcode >= 0 ? postcode : null;
  }
  if (typeof postcode === 'string') {
    const trimmed = postcode.trim();
    return /^\d+$/.test(trimmed) ? Number(trimmed) : null;
  }
  return null;
}
