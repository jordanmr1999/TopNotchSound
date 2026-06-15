"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const useCases = [
  "Home / small space",
  "Party or event",
  "Wedding",
  "Carnival sound truck",
  "Club / venue",
  "Festival / touring",
  "Not sure yet",
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative border-t border-border bg-panel/30">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1fr] lg:gap-16">
        {/* copy */}
        <div className="flex flex-col gap-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
              <span className="h-px w-6 bg-accent" /> Get a quote
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Tell us about your <span className="text-gradient">space.</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="max-w-md text-base leading-relaxed text-muted">
              Every build starts with a conversation. Send us the details and we&apos;ll come back
              with a recommendation and a price — usually within a couple of days.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-2 flex flex-col gap-4">
              <ContactLine icon={<MailIcon />} label="Email" value="hello@topnotchsound.tt" />
              <ContactLine icon={<PhoneIcon />} label="WhatsApp" value="+1 (868) 555-0147" />
              <ContactLine icon={<PinIcon />} label="Workshop" value="Port of Spain, Trinidad & Tobago" />
            </div>
          </Reveal>
        </div>

        {/* form */}
        <Reveal delay={2}>
          <div className="rounded-3xl border border-border bg-panel p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[24rem] flex-col items-center justify-center gap-4 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <CheckIcon />
                  </span>
                  <h3 className="text-xl font-semibold text-foreground">Thanks — message sent!</h3>
                  <p className="max-w-xs text-sm text-muted">
                    We&apos;ll be in touch shortly. (This is a mockup — no message was actually sent.)
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-foreground"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="flex flex-col gap-4"
                >
                  <Field label="Name">
                    <input required className={inputCls} placeholder="Your name" />
                  </Field>
                  <Field label="Email">
                    <input required type="email" className={inputCls} placeholder="you@email.com" />
                  </Field>
                  <Field label="What's it for?">
                    <select className={inputCls} defaultValue="">
                      <option value="" disabled>
                        Select a use case
                      </option>
                      {useCases.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Details">
                    <textarea
                      rows={4}
                      className={`${inputCls} resize-none`}
                      placeholder="Space size, crowd, indoor/outdoor, budget…"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                  >
                    Send enquiry <span aria-hidden>→</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-faint focus:border-[color-mix(in_srgb,var(--accent)_55%,var(--border))]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{label}</span>
      {children}
    </label>
  );
}

function ContactLine({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-accent">
        {icon}
      </span>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{label}</p>
        <p className="text-sm text-foreground">{value}</p>
      </div>
    </div>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
