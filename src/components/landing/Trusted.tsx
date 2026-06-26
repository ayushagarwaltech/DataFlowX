import { COMPANIES } from "@/data/content";

export function Trusted() {
  const row = [...COMPANIES, ...COMPANIES];
  return (
    <section
      aria-label="Trusted by"
      className="border-y py-10"
      style={{ background: "var(--sage)", borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--brand)]">
          // TRUSTED BY DATA TEAMS AT
        </p>
        <div
          className="relative mt-6 overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="flex w-max items-center gap-14 animate-marquee">
            {row.map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="font-display text-2xl font-bold tracking-tight text-[color:var(--brand)] opacity-50 transition-opacity hover:opacity-100"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
