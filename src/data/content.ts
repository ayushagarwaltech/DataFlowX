export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We replaced four tools and a brittle Airflow setup with Nexus. Our team ships data products in days, not quarters.",
    name: "Priya Raman",
    role: "Head of Data, Lumen",
    initials: "PR",
  },
  {
    quote:
      "The AI pipelines feel like magic. We described a complex transform in a sentence and it just… worked.",
    name: "Marcus Lee",
    role: "Staff Engineer, Northwind",
    initials: "ML",
  },
  {
    quote:
      "Observability and lineage out of the box meant we caught a vendor schema change before a single customer noticed.",
    name: "Sofia Álvarez",
    role: "VP Engineering, Halo",
    initials: "SA",
  },
  {
    quote:
      "The fastest data platform we've used. Our analysts stopped waiting on engineers and started shipping.",
    name: "Daniel Okafor",
    role: "Founder, Bracket",
    initials: "DO",
  },
];

export const FAQS = [
  {
    q: "How is Nexus different from a traditional ETL tool?",
    a: "Nexus uses AI to generate, test and maintain your pipelines. You describe outcomes — we handle the wiring, scheduling, retries and schema drift.",
  },
  {
    q: "Do you support our data warehouse?",
    a: "Yes. Nexus has native connectors for Snowflake, BigQuery, Redshift, Databricks, Postgres, ClickHouse and 300+ more sources and sinks.",
  },
  {
    q: "Is my data secure?",
    a: "Nexus is SOC2 Type II, HIPAA and GDPR compliant. All data is encrypted in transit and at rest, with optional customer-managed keys.",
  },
  {
    q: "Can I self-host?",
    a: "Enterprise customers can deploy Nexus in their own VPC on AWS, GCP or Azure with a single Terraform module.",
  },
  {
    q: "How does pricing work?",
    a: "You pay for AI operations and connectors. Annual billing saves 20%. Need a custom plan? Talk to sales.",
  },
];

export const COMPANIES = ["Lumen", "Northwind", "Halo", "Bracket", "Helix", "Vector", "Atlas", "Nimbus"];
