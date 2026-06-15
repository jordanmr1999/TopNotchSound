"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/ui/ProductCard";
import { products, categoryLabels, type Category } from "@/lib/products";

const filters: ("all" | Category)[] = ["all", "home", "portable", "pro", "sub", "array"];

export function Products() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const shown = filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section id="shop" className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="The shop"
          title={
            <>
              Pro-grade speakers, <span className="text-gradient">now for everyone.</span>
            </>
          }
          subtitle="Hand-built to order and shipped across the region. Every model carries the same engineering that drives our touring rigs."
        />
      </div>

      {/* filters */}
      <div className="mt-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-sm transition-all ${
              filter === f
                ? "border-transparent bg-foreground text-background"
                : "border-border bg-panel text-muted hover:text-foreground"
            }`}
          >
            {f === "all" ? "All systems" : categoryLabels[f]}
          </button>
        ))}
      </div>

      {/* grid */}
      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <motion.div
            key={p.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </motion.div>

      {/* matcher nudge */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-panel p-6 text-center sm:flex-row sm:text-left">
        <p className="text-[15px] text-muted">
          Not sure which fits your space? <span className="text-foreground">Let our Sound Matcher pick for you.</span>
        </p>
        <a
          href="#matcher"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          Open Sound Matcher →
        </a>
      </div>
    </section>
  );
}
