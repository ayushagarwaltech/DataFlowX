import { useEffect, useState } from "react";
import { Icon, MenuGlyph, LogoMark } from "./Icon";

const NAV = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Customers" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-[var(--shadow-card)]" : "border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 text-ink">
            <LogoMark size={18} />
            <span className="font-display text-base font-bold tracking-tight">NEXUS<span className="text-[var(--ember)]">.</span></span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[color:var(--muted-foreground)] transition-colors duration-200 hover:text-ink"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-2 md:flex">
            <button
              aria-label="Search"
              className="grid h-9 w-9 place-items-center rounded-lg text-[color:var(--muted-foreground)] transition-colors hover:bg-sage hover:text-ink"
            >
              <Icon name="search" width={16} height={16} />
            </button>
            <a href="#" className="rounded-lg px-3 py-2 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-ink transition-colors">
              Sign in
            </a>
            <a href="#cta" className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold">
              Get started <Icon name="chevron-right" width={14} height={14} />
            </a>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost grid h-10 w-10 place-items-center rounded-lg md:hidden"
          >
            <MenuGlyph open={open} />
          </button>
        </nav>
        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-3 md:hidden animate-fade-up">
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:bg-sage hover:text-ink"
                  >
                    {n.label}
                    <Icon name="chevron-right" width={14} height={14} />
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a href="#cta" className="btn-primary block rounded-lg px-4 py-2.5 text-center text-sm font-semibold">
                  Get started
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
