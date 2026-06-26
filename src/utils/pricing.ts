import { ANNUAL_DISCOUNT, CURRENCIES, type Billing, type Currency } from "@/data/pricing";

export function computePrice(
  basePriceUSD: number,
  billing: Billing,
  currency: Currency,
): { amount: number; perMonth: number; symbol: string; formatted: string; formattedPerMonth: string } {
  const { rate, symbol, locale } = CURRENCIES[currency];
  const monthlyUSD = billing === "annual" ? basePriceUSD * (1 - ANNUAL_DISCOUNT) : basePriceUSD;
  const monthlyLocal = monthlyUSD * rate;
  const billed = billing === "annual" ? monthlyLocal * 12 : monthlyLocal;

  const fmt = (n: number) =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(Math.round(n));

  return {
    amount: billed,
    perMonth: monthlyLocal,
    symbol,
    formatted: `${symbol}${fmt(billed)}`,
    formattedPerMonth: `${symbol}${fmt(monthlyLocal)}`,
  };
}
