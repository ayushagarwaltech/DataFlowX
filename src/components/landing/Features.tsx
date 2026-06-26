import { useEffect, useRef, useState } from "react";
import { FEATURES, type Feature } from "@/data/features";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Icon } from "./Icon";

// Bento spans tuned for a 6-cell, 4-col grid layout
const SPAN: Record<string, string> = {
  "ai-pipelines": "md:col-span-2 md:row-span-2",
  connectors: "md:col-span-2",
  observability: "md:col-span-2",
  security: "md:col-span-2",
  speed: "md:col-span-2 md:row-span-2",
  collab: "md:col-span-2",
};

const ACCENT: Record<NonNullable<Feature["accent"]>, string> = {
  brand: "var(--brand)",
  sun: "var(--sun)",
  ember: "var(--ember)",
};

export function Features() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [activeId, setActiveId] = useState<string>(FEATURES[0].id);
  const accordionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!isMobile) return;
    const el = accordionRefs.current[activeId];
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  }, [isMobile, activeId]);

  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--brand)]">
            // PLATFORM
          </p>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Everything your data team needs.
            <span className="block text-[var(--ember)]">Nothing it doesn't.</span>
          </h2>
          <p className="mt-4 text-pretty text-[color:var(--muted-foreground)]">
            A single, AI-native platform for ingestion, transformation, observability, and delivery.
          </p>
        </header>

        {isMobile ? (
          <FeatureAccordion activeId={activeId} setActiveId={setActiveId} itemRefs={accordionRefs} />
        ) : (
          <FeatureBento activeId={activeId} setActiveId={setActiveId} />
        )}
      </div>
    </section>
  );
}

function FeatureBento({
  activeId,
  setActiveId,
}: {
  activeId: string;
  setActiveId: (id: string) => void;
}) {
  return (
    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[180px]">
      {FEATURES.map((f) => {
        const isActive = f.id === activeId;
        const accent = ACCENT[f.accent ?? "brand"];
        return (
          <button
            key={f.id}
            type="button"
            onMouseEnter={() => setActiveId(f.id)}
            onFocus={() => setActiveId(f.id)}
            onClick={() => setActiveId(f.id)}
            aria-pressed={isActive}
            style={{ ["--accent" as string]: accent }}
            className={`surface card-lift group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 ${
              SPAN[f.id] ?? ""
            } ${isActive ? "ring-2 ring-offset-0" : ""}`}
          >
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{ boxShadow: `inset 0 0 0 2px ${accent}` }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-px left-6 h-[3px] w-12 rounded-full transition-all duration-500"
              style={{
                background: accent,
                width: isActive ? "56px" : "24px",
                opacity: isActive ? 1 : 0.6,
              }}
            />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${accent}15`, color: accent }}
                >
                  <Icon name={f.icon} width={22} height={22} />
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">{f.title}</h3>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                {f.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                Learn more <Icon name="chevron-right" width={12} height={12} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FeatureAccordion({
  activeId,
  setActiveId,
  itemRefs,
}: {
  activeId: string;
  setActiveId: (id: string) => void;
  itemRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
}) {
  return (
    <div className="mt-12 flex flex-col gap-3">
      {FEATURES.map((f) => {
        const isOpen = f.id === activeId;
        const accent = ACCENT[f.accent ?? "brand"];
        return (
          <div
            key={f.id}
            ref={(el) => {
              itemRefs.current[f.id] = el;
            }}
            className="surface overflow-hidden rounded-2xl"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-${f.id}`}
              onClick={() => setActiveId(isOpen ? "" : f.id)}
              className="flex w-full items-center gap-3 px-4 py-4 text-left"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-lg"
                style={{ background: `${accent}15`, color: accent }}
              >
                <Icon name={f.icon} width={18} height={18} />
              </span>
              <span className="font-display flex-1 text-base font-bold text-ink">{f.title}</span>
              <span
                className="text-[color:var(--muted-foreground)] transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
              >
                <Icon name="chevron-down" width={18} height={18} />
              </span>
            </button>
            <div
              id={`acc-${f.id}`}
              role="region"
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                  {f.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
