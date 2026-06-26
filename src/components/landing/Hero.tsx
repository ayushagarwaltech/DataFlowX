import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

const STATS = [
  { v: "10x", l: "faster pipelines" },
  { v: "300+", l: "connectors" },
  { v: "99.99%", l: "uptime SLA" },
  { v: "<100ms", l: "cold starts" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  // CSS-var pointer parallax on the hero showcase
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--mx", `${x * 16}px`);
        el.style.setProperty("--my", `${y * 16}px`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Web Animations API: stagger words in the headline on mount
  useEffect(() => {
    const h = headlineRef.current;
    if (!h) return;
    const words = h.querySelectorAll<HTMLSpanElement>("[data-word]");
    words.forEach((w, i) => {
      w.animate(
        [
          { opacity: 0, transform: "translateY(28px)", filter: "blur(6px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
        ],
        {
          duration: 700,
          delay: 80 + i * 70,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          fill: "both",
        },
      );
    });
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-80" />

      <div className="mx-auto max-w-6xl px-4 text-center">
        <a
          href="#features"
          className="surface mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-ink shadow-[var(--shadow-card)] animate-fade-up"
        >
          <span className="relative grid h-1.5 w-1.5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-sun animate-pulse-ring" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-sun" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--brand)]">NEW</span>
          AI Pipelines v2 just shipped
          <Icon name="chevron-right" width={12} height={12} />
        </a>

        <h1
          ref={headlineRef}
          className="font-display mx-auto max-w-4xl text-balance text-5xl font-bold leading-[1.02] text-ink sm:text-6xl md:text-[5.25rem]"
        >
          <span data-word className="inline-block">The</span>{" "}
          <span data-word className="inline-block">AI</span>{" "}
          <span data-word className="inline-block">data</span>{" "}
          <span data-word className="inline-block">platform</span>{" "}
          <br className="hidden sm:block" />
          <span data-word className="inline-block">for</span>{" "}
          <span data-word className="relative inline-block">
            <span className="relative z-10">teams</span>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-1 -z-0 h-3 sm:h-4"
              style={{ background: "var(--sun)" }}
            />
          </span>{" "}
          <span data-word className="inline-block">that</span>{" "}
          <span data-word className="inline-block text-[var(--ember)]">ship.</span>
        </h1>

        <p
          className="mx-auto mt-7 max-w-2xl text-pretty text-base text-[color:var(--muted-foreground)] sm:text-lg animate-fade-up"
          style={{ animationDelay: "560ms" }}
        >
          Ingest, transform and ship trusted data 10x faster. Describe what you want —
          Nexus generates, tests, and runs the pipeline on a global edge runtime.
        </p>

        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-3 animate-fade-up"
          style={{ animationDelay: "640ms" }}
        >
          <a href="#cta" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
            Start free <Icon name="chevron-right" width={16} height={16} />
          </a>
          <a href="#features" className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold">
            <Icon name="chart-pie" width={16} height={16} />
            See it in action
          </a>
        </div>

        {/* Showcase */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          <div
            className="grad-border relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-[var(--shadow-elegant)]"
            style={{
              transform: "translate3d(var(--mx,0), var(--my,0), 0)",
              transition: "transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(160deg,var(--brand),#0b3540)]" />
            <div aria-hidden className="absolute inset-0 opacity-25 bg-grid" />
            <div className="relative flex h-full flex-col p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--ember)" }} />
                <span className="h-2.5 w-2.5 rounded-full bg-sun" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--sage)]" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[color:rgba(241,246,244,0.6)]">nexus.app / pipeline.ts</span>
              </div>
              <div className="mt-5 grid flex-1 grid-cols-1 gap-4 md:grid-cols-3">
                <pre className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 text-left font-mono text-[11px] leading-relaxed text-[color:rgba(241,246,244,0.85)] sm:text-xs md:col-span-2">
{`// Describe it. Nexus builds it.
pipeline("user_signups → enriched")
  .from(postgres("users"))
  .with(ai.classify("intent"))
  .with(ai.embed("bio"))
  .to(snowflake("analytics.signups"))
  .schedule("*/5 * * * *");`}
                  <span
                    className="absolute bottom-3 right-3 inline-block h-3 w-[7px] animate-blink"
                    style={{ background: "var(--sun)" }}
                  />
                </pre>
                <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-left">
                  <DataRow label="Throughput" value="128k/s" pct={82} />
                  <DataRow label="p99 latency" value="82ms" pct={66} />
                  <DataRow label="Cost / 1M rows" value="$0.04" pct={28} accent="sun" />
                  <div className="mt-auto flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-[color:rgba(241,246,244,0.6)]">Status</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sun)]/15 px-2 py-0.5 text-[var(--sun)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-sun animate-pulse-ring" />
                      Healthy
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="surface absolute -left-4 top-10 hidden w-56 rounded-2xl p-4 shadow-[var(--shadow-card)] animate-float md:block"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--brand)]">AI suggestion</div>
            <div className="mt-1 text-sm text-ink">
              Detected schema drift in <span className="font-mono text-[var(--ember)]">users.email</span>
            </div>
          </div>
          <div
            aria-hidden
            className="surface absolute -right-4 bottom-10 hidden w-56 rounded-2xl p-4 shadow-[var(--shadow-card)] animate-float-rev md:block"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--brand)]">Pipeline shipped</div>
            <div className="mt-1 text-sm text-ink">
              2.4M rows synced in <span className="font-mono text-[var(--ember)]">18s</span>
            </div>
          </div>
        </div>

        <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.l}
              className="surface card-lift rounded-2xl p-5 text-left animate-fade-up"
              style={{ animationDelay: `${720 + i * 80}ms` }}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">{s.l}</dt>
              <dd className="font-display mt-1 text-3xl font-bold text-brand sm:text-4xl">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function DataRow({
  label,
  value,
  pct,
  accent = "brand",
}: {
  label: string;
  value: string;
  pct: number;
  accent?: "brand" | "sun";
}) {
  const bar = accent === "sun" ? "var(--sun)" : "linear-gradient(90deg, var(--sun), var(--ember))";
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[color:rgba(241,246,244,0.6)]">
        <span>{label}</span>
        <span className="text-[color:rgba(241,246,244,0.95)]">{value}</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: bar, transition: "width 600ms cubic-bezier(0.2,0.8,0.2,1)" }}
        />
      </div>
    </div>
  );
}
