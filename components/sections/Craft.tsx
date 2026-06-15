import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const steps = [
  ["Design", "We spec the system around your space, your crowd and your sound."],
  ["Build", "Cabinets cut, braced and finished by hand in our workshop."],
  ["Tune", "Voiced and stress-tested — often on the road, at full tilt."],
  ["Deliver", "Installed, dialled in, and ready for the first note."],
];

const stats = [
  ["15+", "Years building"],
  ["100%", "Custom to order"],
  ["145dB+", "Touring output"],
  ["Any scale", "Home → stadium"],
];

export function Craft() {
  return (
    <section id="craft" className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        {/* narrative */}
        <div>
          <SectionHeader
            eyebrow="Our craft"
            title={
              <>
                Tested where it&apos;s hardest. <span className="text-gradient">Built to last.</span>
              </>
            }
          />
          <Reveal delay={2}>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Top Notch Sound was forged on the road — building the rigs that carry the road march
              through heat, rain and twelve-hour days. If a speaker can survive Carnival, it can
              handle your living room.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every box is still cut, braced, finished and voiced by hand. No two builds are
              identical, because no two spaces are. That&apos;s the whole point.
            </p>
          </Reveal>

          {/* process */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={i} className="h-full">
                <div className="flex h-full gap-3 rounded-2xl border border-border bg-panel p-5">
                  <span className="font-mono text-sm font-semibold text-accent">0{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* stat panel */}
        <Reveal delay={2}>
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl border border-border bg-[radial-gradient(ellipse_at_top_right,var(--panel-2),var(--panel))] p-8 sm:p-10">
            <div className="glow absolute -right-20 -top-20 h-64 w-64 opacity-30" />
            <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {stats.map(([v, l]) => (
                <div key={l} className="flex flex-col gap-1 bg-panel p-6">
                  <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{v}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{l}</span>
                </div>
              ))}
            </div>
            <p className="relative mt-8 text-[15px] italic leading-relaxed text-muted">
              &ldquo;We don&apos;t sell speakers off a shelf. We build the right one for where it&apos;s
              going to live.&rdquo;
            </p>
            <p className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              — The Top Notch Sound workshop
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
