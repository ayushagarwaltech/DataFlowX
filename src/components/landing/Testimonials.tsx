import { TESTIMONIALS } from "@/data/content";
import { Icon } from "./Icon";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--brand)]">
            // CUSTOMERS
          </p>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Loved by <span className="text-[var(--ember)]">data teams</span>
          </h2>
        </header>
        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <li
              key={t.name}
              className="surface card-lift relative rounded-2xl p-6"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Icon
                name="link-solid"
                width={28}
                height={28}
                className="absolute right-5 top-5 text-[var(--sun)] opacity-50"
              />
              <p className="text-base leading-relaxed text-ink">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <span
                  aria-hidden
                  className="font-display grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-[var(--paper)]"
                  style={{ background: "var(--brand)" }}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-ink">{t.name}</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--muted-foreground)]">
                    {t.role}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
