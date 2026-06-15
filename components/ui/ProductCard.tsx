import type { Product } from "@/lib/products";
import { categoryLabels } from "@/lib/products";
import { SpeakerGraphic } from "./SpeakerGraphic";

export function ProductCard({
  product,
  reason,
  score,
  rank,
  compact = false,
}: {
  product: Product;
  /** matcher: why this was picked */
  reason?: string;
  /** matcher: 0–100 fit score */
  score?: number;
  /** matcher: 1 = top pick */
  rank?: number;
  compact?: boolean;
}) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--border))]">
      {/* glow on hover */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ background: product.accent }}
      />

      {/* graphic */}
      <div className={`relative flex items-center justify-center ${compact ? "h-40" : "h-52"} bg-panel-2`}>
        <div className="absolute left-3 top-3 z-10 rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur">
          {categoryLabels[product.category]}
        </div>
        {rank === 1 && (
          <div
            className="absolute right-3 top-3 z-10 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black"
            style={{ background: product.accent }}
          >
            Top match
          </div>
        )}
        <SpeakerGraphic product={product} className="h-[88%] w-auto transition-transform duration-500 group-hover:scale-105" />
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold leading-tight text-foreground">{product.name}</h3>
            <p className="mt-0.5 text-sm text-muted">{product.tagline}</p>
          </div>
          <span
            className="shrink-0 rounded-md px-2 py-1 text-right text-sm font-medium"
            style={{ color: product.accent }}
          >
            {product.priceLabel}
          </span>
        </div>

        {reason && (
          <div className="rounded-lg border border-border bg-background/40 p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">Why it fits</p>
            <p className="mt-1 text-[13px] leading-relaxed text-foreground/90 first-letter:uppercase">{reason}.</p>
            {typeof score === "number" && (
              <div className="mt-2.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.min(100, Math.max(12, score))}%`, background: product.accent }}
                  />
                </div>
                <span className="font-mono text-[10px] text-muted">{Math.min(100, score)}% fit</span>
              </div>
            )}
          </div>
        )}

        {!compact && !reason && (
          <p className="text-[13px] leading-relaxed text-muted">{product.description}</p>
        )}

        {/* spec chips */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {[product.power, product.maxSpl, product.coverage].map((s) => (
            <span key={s} className="rounded-md border border-border bg-panel-2 px-2 py-1 font-mono text-[10px] text-muted">
              {s}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-panel-2"
        >
          {product.price === null ? "Request a quote" : "Enquire / buy"}
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}
