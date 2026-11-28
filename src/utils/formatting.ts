import type { Plan } from '../data/plans';

const money = new Intl.NumberFormat('en-AU', {
  style: 'currency',
  currency: 'AUD',
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** "A$17" / "A$12.86" */
export function formatAud(amount: number): string {
  const s = money.format(amount);
  return s.startsWith('A$') ? s : s.replace('$', 'A$');
}

export function totalMonths(plan: Plan): number {
  return plan.paidMonths + plan.bonusMonths;
}

/** Display-rounded effective monthly cost, always shown with two decimals ("A$12.86"). */
export function effectiveMonthly(plan: Plan): string {
  return formatAud(Math.round((plan.price / totalMonths(plan)) * 100) / 100).replace(
    /^(A\$\d+)$/,
    '$1.00',
  );
}

export function formatMonths(n: number): string {
  return `${n} ${n === 1 ? 'month' : 'months'}`;
}

/** e.g. "6 months + 1 additional month = 7 months" */
export function durationLabel(plan: Plan): string {
  if (!plan.bonusMonths) return formatMonths(plan.paidMonths);
  const extra = `${plan.bonusMonths} additional ${plan.bonusMonths === 1 ? 'month' : 'months'}`;
  return `${formatMonths(plan.paidMonths)} + ${extra} = ${formatMonths(totalMonths(plan))}`;
}
