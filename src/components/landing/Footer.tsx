import { LogoMark } from "./Icon";

const LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Careers", "Customers", "Contact"],
  Resources: ["Docs", "Guides", "API", "Status"],
  Legal: ["Privacy", "Terms", "Security", "DPA"],
};

export function Footer() {
  return (
    <footer
      className="relative"
      style={{ background: "var(--ink)", color: "var(--paper)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5 text-[var(--paper)]">
              <LogoMark size={18} />
              <span className="font-display text-base font-bold tracking-tight">
                NEXUS<span className="text-[var(--ember)]">.</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-[color:rgba(241,246,244,0.65)]">
              The AI-powered data automation platform for modern engineering teams.
            </p>
          </div>
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--sun)]">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="ink-underline text-sm text-[color:rgba(241,246,244,0.75)] transition-colors hover:text-[var(--paper)]"
                    >
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[color:rgba(241,246,244,0.55)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Nexus Labs, Inc.</p>
          <p>Crafted for the frontend competition</p>
        </div>
      </div>
    </footer>
  );
}
