import { memo, useCallback, useMemo, useState } from "react";
import { CURRENCIES, PLANS, type Billing, type Currency, type Plan } from "@/data/pricing";
import { computePrice } from "@/utils/pricing";
import { Icon } from "./Icon";

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [currency, setCurrency] = useState<Currency>("USD");

  const onSetBilling = useCallback((b: Billing) => setBilling(b), []);
  const onSetCurrency = useCallback((c: Currency) => setCurrency(c), []);

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-sage/40">
      <div className="mx-auto max-w-6xl px-4">
        <PricingHeader />
        <PricingControls
          billing={billing}
          currency={currency}
          onSetBilling={onSetBilling}
          onSetCurrency={onSetCurrency}
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} billing={billing} currency={currency} />
          ))}
        </div>
        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
          Prices in {currency} · Taxes may apply · Annual saves{" "}
          <span className="text-[var(--ember)] font-bold">20%</span>
        </p>
      </div>
    </section>
  );
}

const PricingHeader = memo(function PricingHeader() {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--brand)]">
        // PRICING
      </p>
      <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Simple, usage-based <span className="text-[var(--ember)]">pricing.</span>
      </h2>
      <p className="mt-4 text-pretty text-[color:var(--muted-foreground)]">
        Start free. Scale when you're ready. No surprises.
      </p>
    </header>
  );
});

const PricingControls = memo(function PricingControls({
  billing,
  currency,
  onSetBilling,
  onSetCurrency,
}: {
  billing: Billing;
  currency: Currency;
  onSetBilling: (b: Billing) => void;
  onSetCurrency: (c: Currency) => void;
}) {
  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <div role="tablist" aria-label="Billing period" className="surface inline-flex rounded-full p-1">
        {(["monthly", "annual"] as const).map((b) => (
          <button
            key={b}
            role="tab"
            aria-selected={billing === b}
            onClick={() => onSetBilling(b)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition-colors duration-200 ${
              billing === b ? "text-[var(--paper)]" : "text-[color:var(--muted-foreground)] hover:text-ink"
            }`}
          >
            {billing === b && (
              <span
                aria-hidden
                className="absolute inset-0 -z-0 rounded-full bg-brand transition-all duration-300"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {b}
              {b === "annual" && (
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                    billing === "annual" ? "bg-sun text-ink" : "bg-sage text-[var(--brand)]"
                  }`}
                >
                  -20%
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <div role="tablist" aria-label="Currency" className="surface inline-flex rounded-full p-1">
        {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={currency === c}
            onClick={() => onSetCurrency(c)}
            className={`rounded-full px-3 py-1.5 font-mono text-xs font-bold tracking-wider transition-colors duration-200 ${
              currency === c ? "bg-sage text-ink" : "text-[color:var(--muted-foreground)] hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
});

const PlanCard = memo(function PlanCard({
  plan,
  billing,
  currency,
}: {
  plan: Plan;
  billing: Billing;
  currency: Currency;
}) {
  return (
    <article
      className={`card-lift relative flex flex-col rounded-2xl p-6 transition-all duration-300 ${
        plan.featured
          ? "bg-[color:var(--brand)] text-[var(--paper)] shadow-[var(--shadow-elegant)]"
          : "surface text-ink"
      }`}
    >
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-sun px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
          ★ Most popular
        </span>
      )}
      <header>
        <h3 className="font-display text-lg font-bold">{plan.name}</h3>
        <p
          className={`mt-1 text-sm ${
            plan.featured ? "text-[color:rgba(241,246,244,0.75)]" : "text-[color:var(--muted-foreground)]"
          }`}
        >
          {plan.tagline}
        </p>
      </header>
      <PriceTag plan={plan} billing={billing} currency={currency} featured={!!plan.featured} />
      <a
        href="#cta"
        className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
          plan.featured
            ? "bg-sun text-ink hover:bg-[var(--ember)]"
            : "btn-ghost"
        }`}
      >
        {plan.cta}
        <Icon name="chevron-right" width={14} height={14} />
      </a>
      <ul
        className={`mt-6 space-y-3 border-t pt-6 ${
          plan.featured ? "border-white/15" : "border-[color:var(--border)]"
        }`}
      >
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span
              className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full"
              style={{
                background: plan.featured ? "var(--sun)" : "var(--sage)",
                color: plan.featured ? "var(--ink)" : "var(--brand)",
              }}
            >
              <Icon name="chevron-right" width={10} height={10} strokeWidth={2.5} />
            </span>
            <span
              className={plan.featured ? "text-[color:rgba(241,246,244,0.9)]" : "text-[color:var(--muted-foreground)]"}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
});

const PriceTag = memo(function PriceTag({
  plan,
  billing,
  currency,
  featured,
}: {
  plan: Plan;
  billing: Billing;
  currency: Currency;
  featured: boolean;
}) {
  const price = useMemo(
    () => computePrice(plan.basePriceUSD, billing, currency),
    [plan.basePriceUSD, billing, currency],
  );
  return (
    <div className="mt-6 flex items-baseline gap-2">
      <span className="font-display text-5xl font-bold tracking-tight tabular-nums">
        {price.formattedPerMonth}
      </span>
      <span className={`font-mono text-xs ${featured ? "text-[color:rgba(241,246,244,0.75)]" : "text-[color:var(--muted-foreground)]"}`}>
        / mo
      </span>
      {billing === "annual" && (
        <span className={`ml-1 font-mono text-[10px] uppercase tracking-wider ${featured ? "text-[color:rgba(241,246,244,0.65)]" : "text-[color:var(--muted-foreground)]"}`}>
          {price.formatted}/yr
        </span>
      )}
    </div>
  );
});
