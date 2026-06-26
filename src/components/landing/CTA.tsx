import { Icon } from "./Icon";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <div
          className="relative overflow-hidden rounded-3xl p-10 text-center sm:p-16"
          style={{ background: "var(--brand)" }}
        >
          <div aria-hidden className="absolute inset-0 opacity-30 bg-grid" />
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "var(--sun)", opacity: 0.35 }}
          />
          <div
            aria-hidden
            className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "var(--ember)", opacity: 0.3 }}
          />
          <p className="relative font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--sun)]">
            // GET STARTED
          </p>
          <h2 className="font-display relative mt-4 text-balance text-4xl font-bold tracking-tight text-[var(--paper)] sm:text-5xl">
            Ship trusted data <span className="text-[var(--sun)]">10x faster.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-pretty text-[color:rgba(241,246,244,0.8)]">
            Join thousands of teams using Nexus to power their data products.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="btn-sun inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Start free <Icon name="chevron-right" width={16} height={16} />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-[var(--paper)] transition-all duration-200 hover:bg-white/10"
            >
              <Icon name="chart-pie" width={16} height={16} />
              Book a demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
