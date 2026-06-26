import { useState } from "react";
import { FAQS } from "@/data/content";
import { Icon } from "./Icon";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <header className="text-center">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--brand)]">
            // FAQ
          </p>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Questions, <span className="text-[var(--ember)]">answered</span>
          </h2>
        </header>
        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`surface overflow-hidden rounded-2xl transition-all duration-300 ${
                  isOpen ? "shadow-[var(--shadow-card)]" : ""
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left"
                >
                  <span className="font-mono text-xs font-bold text-[var(--ember)] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display flex-1 text-base font-bold text-ink">{f.q}</span>
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full bg-sage text-[var(--brand)] transition-transform duration-300"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
                  >
                    <Icon name="chevron-down" width={14} height={14} />
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  role="region"
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-[color:var(--muted-foreground)]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
