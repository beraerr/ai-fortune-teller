import { SPREADS } from './spreads';

export type QuestionCount = 1 | 3 | 5;

export const QUESTION_PACKAGES: Record<QuestionCount, { packageType: string; label: string; pricePLN: number }> = {
  1: { packageType: '1-question', label: '1 pytanie', pricePLN: 14 },
  3: { packageType: '3-questions', label: '3 pytania', pricePLN: 29 },
  5: { packageType: '5-questions', label: '5 pytań', pricePLN: 39 },
};

/** Single source of truth for checkout: package type → name and price (grosze). */
export const CHECKOUT_PACKAGES: Record<string, { name: string; amount: number }> = {
  ...Object.fromEntries(
    Object.values(QUESTION_PACKAGES).map((p) => [p.packageType, { name: p.label, amount: p.pricePLN * 100 }])
  ),
  ...Object.fromEntries(
    Object.values(SPREADS).map((s) => [s.packageType, { name: s.name, amount: s.pricePLN * 100 }])
  ),
};
