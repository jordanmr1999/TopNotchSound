"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#systems", label: "Systems" },
  { href: "#shop", label: "Shop" },
  { href: "#showcase", label: "3D Showcase" },
  { href: "#matcher", label: "Sound Matcher" },
  { href: "#craft", label: "Our Craft" },
];

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      {/* animated EQ bars */}
      <span className="flex h-5 items-end gap-[3px]" aria-hidden>
        {[0.5, 1, 0.7, 0.9].map((d, i) => (
          <span
            key={i}
            className="w-[3px] origin-bottom rounded-full bg-accent"
            style={{ height: "100%", animation: `pulse-eq 1.1s ${i * 0.13}s ease-in-out infinite` }}
          />
        ))}
      </span>
      <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.22em] text-foreground">
        Top Notch<span className="text-accent"> Sound</span>
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 sm:px-10">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            Get a quote
          </a>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="relative h-4 w-5">
            <span className={`absolute left-0 h-[2px] w-5 bg-current transition-all ${open ? "top-2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-2 h-[2px] w-5 bg-current transition-all ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-[2px] w-5 bg-current transition-all ${open ? "top-2 -rotate-45" : "top-4"}`} />
          </div>
        </button>
      </nav>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base text-foreground transition-colors hover:bg-panel"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg bg-accent px-4 py-3 text-center text-base font-medium text-black"
              >
                Get a quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
