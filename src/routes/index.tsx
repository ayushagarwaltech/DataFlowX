import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Trusted } from "@/components/landing/Trusted";
import { Features } from "@/components/landing/Features";

// Lazy load below-the-fold sections to keep initial bundle small (TTI).
const Pricing = lazy(() => import("@/components/landing/Pricing").then((m) => ({ default: m.Pricing })));
const Testimonials = lazy(() =>
  import("@/components/landing/Testimonials").then((m) => ({ default: m.Testimonials })),
);
const FAQ = lazy(() => import("@/components/landing/FAQ").then((m) => ({ default: m.FAQ })));
const CTA = lazy(() => import("@/components/landing/CTA").then((m) => ({ default: m.CTA })));
const Footer = lazy(() => import("@/components/landing/Footer").then((m) => ({ default: m.Footer })));

const Fallback = () => <div className="min-h-[40vh]" aria-hidden />;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus — AI Data Automation Platform" },
      {
        name: "description",
        content:
          "Ingest, transform and ship trusted data 10x faster with Nexus — the AI-powered data automation platform for modern engineering teams.",
      },
      { property: "og:title", content: "Nexus — AI Data Automation Platform" },
      {
        property: "og:description",
        content:
          "Ingest, transform and ship trusted data 10x faster with Nexus.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nexus",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "AI-powered data automation platform for ingesting, transforming and shipping trusted data.",
          offers: { "@type": "Offer", price: "19", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Trusted />
        <Features />
        <Suspense fallback={<Fallback />}>
          <Pricing />
        </Suspense>
        <Suspense fallback={<Fallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<Fallback />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<Fallback />}>
          <CTA />
        </Suspense>
      </main>
      <Suspense fallback={<Fallback />}>
        <Footer />
      </Suspense>
    </div>
  );
}
