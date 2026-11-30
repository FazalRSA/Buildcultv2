import { describe, expect, it } from 'vitest';
import { calculateDeflectionSavings, type DeflectionInput } from './axiomRoi';

const base: DeflectionInput = {
  seats: 100,
  costPerSeatZAR: 33000,
  deflectionRate: 0.6,
  contactsPerSeatPerMonth: 400,
  minutesPerContact: 6,
  aiCostPerMinuteUSD: 0.12,
  zarPerUSD: 18,
};

describe('calculateDeflectionSavings', () => {
  it('computes the worked example from the design doc', () => {
    const r = calculateDeflectionSavings(base);
    expect(r.baselineMonthlyZAR).toBeCloseTo(3_300_000);
    expect(r.residualHumanMonthlyZAR).toBeCloseTo(1_320_000);
    expect(r.aiMonthlyZAR).toBeCloseTo(311_040);
    expect(r.netMonthlySavingsZAR).toBeCloseTo(1_668_960);
    expect(r.annualSavingsZAR).toBeCloseTo(20_027_520);
    expect(r.savingsRate).toBeCloseTo(0.5056, 3);
    expect(r.meetsOneThirdGuarantee).toBe(true);
  });

  it('saves nothing when no contacts are deflected', () => {
    const r = calculateDeflectionSavings({ ...base, deflectionRate: 0 });
    expect(r.aiMonthlyZAR).toBe(0);
    expect(r.netMonthlySavingsZAR).toBeCloseTo(0);
    expect(r.meetsOneThirdGuarantee).toBe(false);
  });

  it('pays AI cost on every contact when everything is deflected', () => {
    const r = calculateDeflectionSavings({ ...base, deflectionRate: 1 });
    expect(r.residualHumanMonthlyZAR).toBeCloseTo(0);
    expect(r.aiMonthlyZAR).toBeCloseTo(518_400);
    expect(r.netMonthlySavingsZAR).toBeCloseTo(2_781_600);
  });

  it('applies the one-third guarantee threshold', () => {
    const noAi = { ...base, aiCostPerMinuteUSD: 0 };
    expect(calculateDeflectionSavings({ ...noAi, deflectionRate: 0.34 }).meetsOneThirdGuarantee).toBe(true);
    expect(calculateDeflectionSavings({ ...noAi, deflectionRate: 0.32 }).meetsOneThirdGuarantee).toBe(false);
  });

  it.each([
    ['deflection above 1', { deflectionRate: 1.5 }],
    ['deflection below 0', { deflectionRate: -0.1 }],
    ['zero seats', { seats: 0 }],
    ['zero cost per seat', { costPerSeatZAR: 0 }],
    ['negative AI cost', { aiCostPerMinuteUSD: -0.01 }],
    ['NaN exchange rate', { zarPerUSD: Number.NaN }],
  ])('rejects %s', (_label, override) => {
    expect(() => calculateDeflectionSavings({ ...base, ...override })).toThrow(RangeError);
  });
});
