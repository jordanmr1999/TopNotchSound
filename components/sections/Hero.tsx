"use client";

import { motion } from "framer-motion";
import LazySpeaker from "@/components/three/LazySpeaker";
import { getProduct } from "@/lib/products";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.5, 0.32, 1] as const, delay: 0.1 + i * 0.1 },
  }),
};

export function Hero() {
  const hero = getProduct("fete-215")!;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-start overflow-hidden pt-24 pb-12 lg:items-center lg:pt-16 lg:pb-0"
    >
      {/* background */}
      <div className="absolute inset-0 bg-grid" />
      <div className="glow absolute left-1/2 top-1/3 h-[42rem] w-[42rem] -translate-x-1/2 opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-7xl items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        {/* copy */}
        <div className="flex min-w-0 flex-col gap-6">
          <motion.span
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-panel/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Custom-built in Trinidad &amp; Tobago
          </motion.span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Built for Carnival.
            <br />
            <span className="text-gradient">Engineered for everywhere.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            For years we&apos;ve hand-built the sound trucks, line arrays and stage rigs behind the
            region&apos;s biggest events. Now that same custom-grade audio is made for your home,
            your yard, and your next fete.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#matcher"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
            >
              <SparkIcon />
              Find my perfect speaker
            </a>
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-panel/50 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-panel"
            >
              Browse the shop
              <span aria-hidden>→</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint"
          >
            <Stat value="145 dB+" label="Touring SPL" />
            <Stat value="100%" label="Custom-built" />
            <Stat value="Home → Stadium" label="One workshop" />
          </motion.div>
        </div>

        {/* 3D stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.21, 0.5, 0.32, 1], delay: 0.25 }}
          className="relative h-[340px] w-full min-w-0 sm:h-[440px] lg:h-[560px]"
        >
          <div className="glow absolute inset-0 opacity-50" />
          <LazySpeaker product={hero} autoRotate interactive={false} className="absolute inset-0" />
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur">
            {hero.name} · live 3D
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-sm font-semibold tracking-normal text-foreground">{value}</span>
      <span>{label}</span>
    </div>
  );
}

function SparkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l1.8 5.5L19 9l-5.2 1.5L12 16l-1.8-5.5L5 9l5.2-1.5L12 2z"
        fill="currentColor"
      />
      <path d="M19 14l.8 2.4L22 17l-2.2.6L19 20l-.8-2.4L16 17l2.2-.6L19 14z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
