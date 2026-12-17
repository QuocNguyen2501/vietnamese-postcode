import { describe, expect, it } from 'vitest';
import findWard, { wards } from '../src/wards.js';
import { postcodes } from '../src/index.js';

describe('findWard', () => {
  it('returns the post-merger ward info and oldProvince for valid 5-digit postcodes', () => {
    expect(findWard(71008)).toEqual({
      code: '71008',
      ward: 'Phường Tân Định',
      province: 'TP. Hồ Chí Minh',
      oldProvince: 'TP. Hồ Chí Minh',
    });
    expect(findWard('11120')).toEqual({
      code: '11120',
      ward: 'Phường Ba Đình',
      province: 'Hà Nội',
      oldProvince: 'Hà Nội',
    });
    expect(findWard(' 71008 ')).toEqual({
      code: '71008',
      ward: 'Phường Tân Định',
      province: 'TP. Hồ Chí Minh',
      oldProvince: 'TP. Hồ Chí Minh',
    });
  });

  it('zero-pads 5-digit codes for leading-zero provinces and resolves merged oldProvince', () => {
    expect(findWard('01106')).toEqual({
      code: '01106',
      ward: 'Phường Hồng Gai',
      province: 'Quảng Ninh',
      oldProvince: 'Quảng Ninh',
    });
    expect(findWard(3112)).toEqual({
      code: '03112',
      ward: 'Phường Lê Thanh Nghị',
      province: 'Hải Phòng',
      oldProvince: 'Hải Dương',
    });
  });

  it('returns -1 for unknown or invalid inputs', () => {
    expect(findWard(99999)).toBe(-1);
    expect(findWard(0)).toBe(-1);
    expect(findWard(undefined)).toBe(-1);
    expect(findWard('')).toBe(-1);
    expect(findWard('-1')).toBe(-1);
    expect(findWard('12abc')).toBe(-1);
    expect(findWard(12.5)).toBe(-1);
    expect(findWard(NaN)).toBe(-1);
    expect(findWard(null)).toBe(-1);
  });
});

describe('wards data integrity', () => {
  it('contains all 3,321 post-merger wards sorted by unique integer code', () => {
    expect(wards.length).toBe(3321);

    const validProvinces = new Set(postcodes.map((p) => p.new));
    const validOldProvinces = new Set(postcodes.map((p) => p.old));
    for (let i = 0; i < wards.length; i++) {
      const curr = wards[i];
      expect(Number.isInteger(curr.code)).toBe(true);
      expect(curr.code).toBeGreaterThan(0);
      expect(curr.ward.trim().length).toBeGreaterThan(0);
      expect(validProvinces.has(curr.province)).toBe(true);

      const res = findWard(curr.code);
      expect(res).not.toBe(-1);
      if (res !== -1) {
        expect(validOldProvinces.has(res.oldProvince)).toBe(true);
      }

      if (i > 0) {
        expect(curr.code).toBeGreaterThan(wards[i - 1].code);
      }
    }
  });
});
