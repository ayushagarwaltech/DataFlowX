export type Currency = "USD" | "EUR" | "INR";
export type Billing = "monthly" | "annual";

export const CURRENCIES: Record<Currency, { symbol: string; rate: number; locale: string }> = {
  USD: { symbol: "$", rate: 1, locale: "en-US" },
  EUR: { symbol: "€", rate: 0.92, locale: "de-DE" },
  INR: { symbol: "₹", rate: 83, locale: "en-IN" },
};

export const ANNUAL_DISCOUNT = 0.2;

export type PlanId = "starter" | "pro" | "enterprise";

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  basePriceUSD: number; // monthly base in USD
  featured?: boolean;
  features: string[];
  cta: string;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For small teams getting started with automation.",
    basePriceUSD: 19,
    features: [
      "Up to 3 data sources",
      "10k AI operations / mo",
      "Community support",
      "Basic transformations",
      "1 workspace",
    ],
    cta: "Start free",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For growing teams that ship data products.",
    basePriceUSD: 79,
    featured: true,
    features: [
      "Unlimited data sources",
      "500k AI operations / mo",
      "Priority support",
      "Advanced AI pipelines",
      "5 workspaces",
      "SAML SSO",
    ],
    cta: "Start 14-day trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Custom scale, security & compliance.",
    basePriceUSD: 299,
    features: [
      "Unlimited everything",
      "Dedicated infra",
      "24/7 support & SLA",
      "Custom AI models",
      "SOC2 + HIPAA",
      "Audit logs & RBAC",
    ],
    cta: "Talk to sales",
  },
];
