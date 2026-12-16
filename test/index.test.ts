import { describe, expect, it } from 'vitest';
import findProvince, { postcodes } from '../src/index.js';

describe('findProvince', () => {
  it('returns the new (post-June 12, 2025) province by default', () => {
    expect(findProvince(10000)).toBe('Hà Nội');
    expect(findProvince(14999)).toBe('Hà Nội');
    expect(findProvince(26000)).toBe('Bắc Ninh');
    expect(findProvince(26999)).toBe('Bắc Ninh');
    expect(findProvince('03112')).toBe('Hải Phòng');
    expect(findProvince('70000')).toBe('TP. Hồ Chí Minh');
    expect(findProvince('75110')).toBe('TP. Hồ Chí Minh');
    expect(findProvince(' 10000 ')).toBe('Hà Nội');
  });

  it('returns the old (pre-merger) province when old flag or mode is set', () => {
    expect(findProvince(26000, { old: true })).toBe('Bắc Giang');
    expect(findProvince(26000, { mode: 'old' })).toBe('Bắc Giang');
    expect(findProvince('03112', { old: true })).toBe('Hải Dương');
    expect(findProvince(75110, { mode: 'old' })).toBe('Bình Dương');
    expect(findProvince(10000, { old: true })).toBe('Hà Nội');
    expect(findProvince('70000', { mode: 'old' })).toBe('TP. Hồ Chí Minh');
  });

  it('returns both old and new provinces when mode is "both"', () => {
    expect(findProvince(26000, { mode: 'both' })).toEqual({
      old: 'Bắc Giang',
      new: 'Bắc Ninh',
    });
    expect(findProvince('03112', { mode: 'both' })).toEqual({
      old: 'Hải Dương',
      new: 'Hải Phòng',
    });
    expect(findProvince(10000, { mode: 'both' })).toEqual({
      old: 'Hà Nội',
      new: 'Hà Nội',
    });
  });

  it('returns -1 when postcode is out of range or in a gap', () => {
    expect(findProvince(0)).toBe(-1);
    expect(findProvince(19000)).toBe(-1);
    expect(findProvince(99000)).toBe(-1);
    expect(findProvince(1000000000000)).toBe(-1);
    expect(findProvince(19000, { old: true })).toBe(-1);
    expect(findProvince(19000, { mode: 'both' })).toBe(-1);
  });

  it('returns -1 for empty or invalid inputs', () => {
    expect(findProvince(undefined)).toBe(-1);
    expect(findProvince('')).toBe(-1);
    expect(findProvince('   ')).toBe(-1);
    expect(findProvince('-1')).toBe(-1);
    expect(findProvince('12abc')).toBe(-1);
    expect(findProvince(12.5)).toBe(-1);
    expect(findProvince(NaN)).toBe(-1);
    expect(findProvince(null)).toBe(-1);
    expect(findProvince({})).toBe(-1);
  });
});

describe('postcodes data integrity', () => {
  it('contains all 63 pre-merge and 34 post-merge provinces with valid, sorted, non-overlapping ranges', () => {
    expect(postcodes.length).toBe(63);
    expect(new Set(postcodes.map((p) => p.old)).size).toBe(63);
    expect(new Set(postcodes.map((p) => p.new)).size).toBe(34);

    for (let i = 0; i < postcodes.length; i++) {
      const curr = postcodes[i];
      expect(Number.isInteger(curr.min)).toBe(true);
      expect(Number.isInteger(curr.max)).toBe(true);
      expect(curr.min).toBeGreaterThanOrEqual(0);
      expect(curr.min).toBeLessThanOrEqual(curr.max);
      expect(curr.old.trim().length).toBeGreaterThan(0);
      expect(curr.new.trim().length).toBeGreaterThan(0);

      if (i > 0) {
        const prev = postcodes[i - 1];
        expect(curr.min).toBeGreaterThan(prev.max);
      }
    }
  });
});
