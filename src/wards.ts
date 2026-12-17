import wardList from './wards.json';
import { normalize } from './normalize.js';
import { findProvince } from './index.js';

export interface WardRecord {
  code: number;
  ward: string;
  /** Post-June 12, 2025 (merged) province name. */
  province: string;
}

export interface WardInfo {
  /** Zero-padded 5-digit postal code (Decision No. 2334/QD-BKHCN). */
  code: string;
  /** Post-June 12, 2025 (merged) ward, commune, or special zone name. */
  ward: string;
  /** Post-June 12, 2025 (merged) province name. */
  province: string;
  /** Pre-merger province name associated with this postal code prefix. */
  oldProvince: string;
}

const data: readonly WardRecord[] = wardList;
const byCode = new Map<number, WardRecord>(data.map((w) => [w.code, w]));

/**
 * Find the post-merger (post-June 12, 2025) Vietnamese ward, commune, or special zone
 * matching a 5-digit postcode (Decision No. 2334/QD-BKHCN).
 *
 * Note: This covers the 3,321 post-merger administrative units, not the ~10,000+ pre-merger wards/communes.
 *
 * @returns `{ code, ward, province, oldProvince }`, or `-1` if invalid or not found.
 */
export function findWard(postcode: unknown): WardInfo | -1 {
  const num = normalize(postcode);
  if (num === null) return -1;

  const match = byCode.get(num);
  if (!match) return -1;

  const oldProv = findProvince(num, { old: true });
  return {
    code: String(match.code).padStart(5, '0'),
    ward: match.ward,
    province: match.province,
    oldProvince: oldProv === -1 ? match.province : oldProv,
  };
}

export { data as wards };
export default findWard;
