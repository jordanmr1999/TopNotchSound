"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LazySpeaker from "@/components/three/LazySpeaker";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { products, categoryLabels } from "@/lib/products";

export function Showcase() {
  const [active, setActive] = useState(products[3].id); // Fete 215 default
  const product = products.find((p) => p.id === active)!;

  const specRows: [string, string][] = [
    ["Power", product.power],
    ["Max SPL", product.maxSpl],
    ["Drivers", product.drivers],
    ["Coverage", product.coverage],
    ["Weight", product.weight],
  ];

  return (
    <section id="showcase" className="relative border-y border-border bg-panel/30">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        <SectionHeader
          eyebrow="3D Showcase"
          title={
            <>
              Spin it. Inspect it. <span className="text-gradient">Then make it yours.</span>
            </>
          }
          subtitle="Every model is rendered in real time. Drag to rotate, scroll to zoom, and pick any system to explore it up close."
        />

        <div className="mt-12 grid min-w-0 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* 3D viewer */}
          <div className="relative h-[360px] min-w-0 overflow-hidden rounded-2xl border border-border bg-[radial-gradient(ellipse_at_center,var(--panel-2),var(--background))] sm:h-[460px] lg:h-[560px]">
            <div className="glow absolute inset-0 opacity-30" />
            <LazySpeaker key={product.id} product={product} autoRotate interactive className="absolute inset-0" />
            <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur">
              <DragIcon /> Drag to rotate · scroll to zoom
            </div>
          </div>

          {/* selector + specs */}
          <div className="flex flex-col gap-5">
            {/* model selector */}
            <div className="flex flex-wrap gap-2">
              {products.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`rounded-full border px-3.5 py-2 text-sm transition-all ${
                    p.id === active
                      ? "border-transparent bg-accent text-black"
                      : "border-border bg-panel text-muted hover:text-foreground"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            {/* spec card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-1 flex-col gap-4 rounded-2xl border border-border bg-panel p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    {categoryLabels[product.category]} · {product.line}
                  </span>
                  <span className="text-sm font-medium" style={{ color: product.accent }}>
                    {product.priceLabel}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground">{product.name}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{product.description}</p>

                <dl className="mt-1 divide-y divide-border rounded-xl border border-border">
                  {specRows.map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{k}</dt>
                      <dd className="text-right text-sm text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                >
                  {product.price === null ? "Request a custom quote" : "Enquire about this model"}
                  <span aria-hidden>→</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function DragIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4M17 8l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
