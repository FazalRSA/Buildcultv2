export interface DeflectionInput {
  seats: number;
  costPerSeatZAR: number;
  deflectionRate: number;
  contactsPerSeatPerMonth: number;
  minutesPerContact: number;
  aiCostPerMinuteUSD: number;
  zarPerUSD: number;
}

export interface DeflectionResult {
  baselineMonthlyZAR: number;
  residualHumanMonthlyZAR: number;
  aiMonthlyZAR: number;
  netMonthlySavingsZAR: number;
  annualSavingsZAR: number;
  savingsRate: number;
  meetsOneThirdGuarantee: boolean;
}

export const ONE_THIRD = 1 / 3;

function requireFinite(name: string, value: number, min: number) {
  if (!Number.isFinite(value) || value < min) {
    throw new RangeError(`${name} must be a finite number >= ${min}`);
  }
}

export function calculateDeflectionSavings(input: DeflectionInput): DeflectionResult {
  requireFinite('seats', input.seats, 1);
  requireFinite('costPerSeatZAR', input.costPerSeatZAR, Number.MIN_VALUE);
  requireFinite('contactsPerSeatPerMonth', input.contactsPerSeatPerMonth, 0);
  requireFinite('minutesPerContact', input.minutesPerContact, 0);
  requireFinite('aiCostPerMinuteUSD', input.aiCostPerMinuteUSD, 0);
  requireFinite('zarPerUSD', input.zarPerUSD, Number.MIN_VALUE);
  if (!Number.isFinite(input.deflectionRate) || input.deflectionRate < 0 || input.deflectionRate > 1) {
    throw new RangeError('deflectionRate must be between 0 and 1');
  }

  const baselineMonthlyZAR = input.seats * input.costPerSeatZAR;
  const residualHumanMonthlyZAR = baselineMonthlyZAR * (1 - input.deflectionRate);
  const deflectedContacts = input.seats * input.contactsPerSeatPerMonth * input.deflectionRate;
  const aiMonthlyZAR =
    deflectedContacts * input.minutesPerContact * input.aiCostPerMinuteUSD * input.zarPerUSD;
  const netMonthlySavingsZAR = baselineMonthlyZAR - residualHumanMonthlyZAR - aiMonthlyZAR;
  const savingsRate = netMonthlySavingsZAR / baselineMonthlyZAR;

  return {
    baselineMonthlyZAR,
    residualHumanMonthlyZAR,
    aiMonthlyZAR,
    netMonthlySavingsZAR,
    annualSavingsZAR: netMonthlySavingsZAR * 12,
    savingsRate,
    meetsOneThirdGuarantee: savingsRate >= ONE_THIRD,
  };
}
