const cols = [
  {
    title: "Systems",
    links: [
      ["Large events & touring", "#systems"],
      ["Carnival sound trucks", "#systems"],
      ["Home & small spaces", "#systems"],
      ["The shop", "#shop"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["3D Showcase", "#showcase"],
      ["AI Sound Matcher", "#matcher"],
      ["Our craft", "#craft"],
      ["Get a quote", "#contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 items-end gap-[3px]" aria-hidden>
                {[0.5, 1, 0.7, 0.9].map((d, i) => (
                  <span key={i} className="w-[3px] rounded-full bg-accent" style={{ height: `${d * 100}%` }} />
                ))}
              </span>
              <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.22em] text-foreground">
                Top Notch<span className="text-accent"> Sound</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Custom-built, production-grade speakers from Trinidad &amp; Tobago. Built for Carnival,
              engineered for everywhere.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">{col.title}</p>
              <ul className="flex flex-col gap-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-sm text-muted transition-colors hover:text-foreground">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-faint">
            © {new Date().getFullYear()} Top Notch Sound · Port of Spain, Trinidad &amp; Tobago
          </p>
          <p className="font-mono text-[11px] text-faint">Mockup · built with Next.js + Three.js</p>
        </div>
      </div>
    </footer>
  );
}
