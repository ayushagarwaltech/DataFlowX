export interface Feature {
  id: string;
  title: string;
  description: string;
  icon:
    | "cube"
    | "link"
    | "chart-pie"
    | "cog"
    | "arrow-trending-up"
    | "arrow-path";
  accent?: "brand" | "sun" | "ember";
}

export const FEATURES: Feature[] = [
  {
    id: "ai-pipelines",
    title: "AI-native pipelines",
    description:
      "Describe a transform in plain English. Nexus generates, tests, and ships the pipeline — versioned and observable.",
    icon: "cube",
    accent: "brand",
  },
  {
    id: "connectors",
    title: "300+ connectors",
    description: "Postgres, Snowflake, Kafka, S3, Stripe — connect anything in under a minute.",
    icon: "link",
    accent: "sun",
  },
  {
    id: "observability",
    title: "Live observability",
    description: "Lineage, freshness, anomalies. Catch broken data before your customers do.",
    icon: "chart-pie",
    accent: "ember",
  },
  {
    id: "security",
    title: "Enterprise security",
    description: "SOC2 Type II, HIPAA, GDPR. End-to-end encryption with customer-managed keys.",
    icon: "cog",
    accent: "brand",
  },
  {
    id: "speed",
    title: "Edge-fast runtime",
    description: "Sub-100ms cold starts on a globally distributed runtime built for streaming.",
    icon: "arrow-trending-up",
    accent: "ember",
  },
  {
    id: "collab",
    title: "Built for teams",
    description: "Branches, reviews, RBAC and audit trails — Git-style workflows for data.",
    icon: "arrow-path",
    accent: "sun",
  },
];
