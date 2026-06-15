import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const pillars = [
  {
    title: "Large Events & Touring",
    blurb:
      "Flyable line arrays, sub walls and stage rigs engineered for festivals, concerts and stadiums, with predictable coverage from the front row to the back fence.",
    points: ["Line arrays", "Stage monitors", "System design"],
    icon: ArrayIcon,
  },
  {
    title: "Carnival Sound Trucks",
    blurb:
      "Our signature: truck-mounted rigs built to push clean, long-throw sound down the avenue for hours. Designed around your chassis, your route, your road march.",
    points: ["Mobile rigs", "Power management", "Weather-sealed"],
    icon: TruckIcon,
  },
  {
    title: "Home & Small Spaces",
    blurb:
      "The same engineering, scaled down: bookshelf monitors, floor-standing towers and all-in-one party boxes for living rooms, yards and small venues.",
    points: ["Bookshelf", "Floor-standing", "Portable PA"],
    icon: HomeIcon,
  },
];

export function Capabilities() {
  return (
    <section id="systems" className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
      <SectionHeader
        eyebrow="What we build"
        title={
          <>
            One workshop. Every scale of <span className="text-gradient">sound.</span>
          </>
        }
        subtitle="From a truck thundering through J'ouvert to a tower in your living room. Every system is custom-built to order in Trinidad."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i} className="h-full">
            <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-panel p-7 transition-colors hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-accent">
                <p.icon />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{p.blurb}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ArrayIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      {[4, 9, 14, 19].map((y) => (
        <g key={y}>
          <rect x="6" y={y - 1.5} width="12" height="3.2" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </g>
      ))}
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M2 7h11v8H2zM13 10h4l3 3v2h-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="6.5" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16.5" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="6" y="3" width="12" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="16" r="1.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
