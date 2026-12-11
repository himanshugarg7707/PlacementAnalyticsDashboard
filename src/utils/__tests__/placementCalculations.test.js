import { describe, expect, it } from 'vitest';
import { getBranchPlacementRate, getPercentChange, getPlacementRate } from '../placementCalculations';

describe('placementCalculations', () => {
  it('computes placement rate accurately and handles zero total', () => {
    expect(getPlacementRate(90, 100)).toBe('90.0');
    expect(getPlacementRate(45, 0)).toBe('0.0');
  });

  it('computes branch placement rate from placed or studentsPlaced', () => {
    expect(getBranchPlacementRate({ placed: 80, totalStudents: 100 })).toBe('80.0');
    expect(getBranchPlacementRate({ studentsPlaced: 40, totalStudents: 50 })).toBe('80.0');
    expect(getBranchPlacementRate({ totalStudents: 0 })).toBe('0.0');
  });

  it('computes percent change and handles zero previous value', () => {
    expect(getPercentChange(120, 100)).toBe('20.0');
    expect(getPercentChange(90, 100)).toBe('-10.0');
    expect(getPercentChange(50, 0)).toBeNull();
  });
});
