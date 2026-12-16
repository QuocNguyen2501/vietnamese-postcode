import ranges from './postcodes.json';

export interface PostcodeRange {
  min: number;
  max: number;
  old: string;
  new: string;
}

export interface ProvincePair {
  old: string;
  new: string;
}

export interface FindProvinceOptions {
  /**
   * When true, return the old (pre-June 12, 2025 merger) province.
   * By default (false/omitted), returns the new (post-merger) province.
   */
  old?: boolean;
  /**
   * Explicitly choose the output mode:
   * - 'new' (default): post-June 12, 2025 province name
   * - 'old': pre-merger province name
   * - 'both': { old, new } object
   */
  mode?: 'new' | 'old' | 'both';
}

const data: readonly PostcodeRange[] = ranges;

/** Normalize input to a non-negative integer postcode, or null if invalid. */
function normalize(postcode: unknown): number | null {
  if (typeof postcode === 'number') {
    return Number.isInteger(postcode) && postcode >= 0 ? postcode : null;
  }
  if (typeof postcode === 'string') {
    const trimmed = postcode.trim();
    return /^\d+$/.test(trimmed) ? Number(trimmed) : null;
  }
  return null;
}

/** Binary search over sorted, non-overlapping postcode ranges. */
function search(arr: readonly PostcodeRange[], needle: number): PostcodeRange | null {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    const range = arr[mid];
    if (needle < range.min) hi = mid - 1;
    else if (needle > range.max) lo = mid + 1;
    else return range;
  }
  return null;
}

/**
 * Find the Vietnamese province matching a postcode.
 * By default returns the post-June 12, 2025 merged province.
 *
 * @returns Province name (or `{ old, new }` when `mode === 'both'`), or `-1` if invalid or not found.
 */
export function findProvince(postcode: unknown): string | -1;
export function findProvince(
  postcode: unknown,
  options: { mode: 'both' }
): ProvincePair | -1;
export function findProvince(
  postcode: unknown,
  options?: { old?: boolean; mode?: 'new' | 'old' }
): string | -1;
export function findProvince(
  postcode: unknown,
  options?: FindProvinceOptions
): string | ProvincePair | -1 {
  const code = normalize(postcode);
  if (code === null) return -1;

  const match = search(data, code);
  if (!match) return -1;

  if (options?.mode === 'both') {
    return { old: match.old, new: match.new };
  }
  if (options?.mode === 'old' || options?.old === true) {
    return match.old;
  }
  return match.new;
}

export { data as postcodes };
export default findProvince;
