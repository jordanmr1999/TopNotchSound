"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/ui/ProductCard";
import { recommend, type MatchResult } from "@/lib/recommend";

type Message =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "bot"; text: string; chips?: string[] }
  | { id: number; role: "bot"; result: MatchResult };

const GREETING =
  "Hey 👋 I'm the Sound Matcher. Tell me about your space or event — the size, the crowd, indoor or outdoor, and what it's for — and I'll match you to the right system. Try a prompt below or just type.";

const STARTER_CHIPS = [
  "A small bedroom setup",
  "Backyard party, around 50 people",
  "Wedding for 200 guests, outdoors",
  "Carnival sound truck for the road",
  "A club that needs heavy bass",
  "Big outdoor festival, 5,000 people",
];

const REFINE_CHIPS = ["Add heavy bass / subs", "Keep it on a budget", "Make it portable", "↺ Start over"];

let counter = 1;
const nextId = () => counter++;

export function Matcher() {
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId(), role: "bot", text: GREETING, chips: STARTER_CHIPS },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const contextRef = useRef<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function send(raw: string) {
    const text = raw.trim();
    if (!text || thinking) return;

    if (text === "↺ Start over") {
      contextRef.current = [];
      setMessages([{ id: nextId(), role: "bot", text: GREETING, chips: STARTER_CHIPS }]);
      setInput("");
      return;
    }

    setInput("");
    setMessages((m) => [...m, { id: nextId(), role: "user", text }]);

    // accumulate context so follow-ups ("add subs", "on a budget") refine the result
    contextRef.current = [...contextRef.current, text];
    const combined = contextRef.current.join(". ");

    setThinking(true);
    // small delay to feel conversational
    window.setTimeout(() => {
      const result = recommend(combined);
      setThinking(false);
      setMessages((m) => [
        ...m,
        result.picks.length === 0
          ? { id: nextId(), role: "bot", text: result.summary, chips: STARTER_CHIPS }
          : { id: nextId(), role: "bot", result },
      ]);
    }, 650 + Math.random() * 450);
  }

  return (
    <section id="matcher" className="relative border-y border-border bg-panel/30">
      <div className="glow absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 opacity-20" />
      <div className="relative mx-auto w-full max-w-5xl px-6 py-24 sm:px-10 sm:py-32">
        <SectionHeader
          align="center"
          eyebrow="AI Sound Matcher"
          title={
            <>
              Describe your space.
              <br className="hidden sm:block" /> <span className="text-gradient">Get the right system.</span>
            </>
          }
          subtitle="No spec sheets, no jargon. Tell it what you're planning in plain English and it recommends from our catalog — instantly."
        />

        {/* chat window */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-panel shadow-2xl shadow-black/40">
          {/* header bar */}
          <div className="flex items-center justify-between border-b border-border bg-panel-2 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <BotAvatar />
              <div>
                <p className="text-sm font-semibold text-foreground">Sound Matcher</p>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> online
                </p>
              </div>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-faint sm:block">
              Runs in your browser
            </span>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex max-h-[60vh] min-h-[26rem] flex-col gap-4 overflow-y-auto px-4 py-6 sm:px-6">
            {messages.map((msg) => (
              <MessageRow key={msg.id} msg={msg} onChip={send} />
            ))}
            {thinking && <Typing />}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-panel-2 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. an outdoor wedding for about 150 people…"
              className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-faint focus:border-[color-mix(in_srgb,var(--accent)_55%,var(--border))]"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-black transition-opacity disabled:opacity-40"
              aria-label="Send"
            >
              <SendIcon />
            </button>
          </form>
        </div>

        {/* how it works */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["1", "Describe it", "Space size, crowd, indoor/outdoor, budget — however you'd say it."],
            ["2", "We match", "It reads your needs and scores every model in the catalog."],
            ["3", "You decide", "Get ranked picks with the reasoning, then request a quote."],
          ].map(([n, t, d]) => (
            <div key={n} className="flex gap-3 rounded-2xl border border-border bg-panel p-5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent">
                {n}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{t}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-[11px] text-faint">
          Mockup uses a local recommendation engine · ready to upgrade to a live Claude model
        </p>
      </div>
    </section>
  );
}

function MessageRow({ msg, onChip }: { msg: Message; onChip: (s: string) => void }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
    >
      {!isUser && <BotAvatar small />}
      <div
        className={`flex flex-col gap-3 ${isUser ? "items-end" : "items-start"} ${
          "result" in msg ? "w-full" : "max-w-[88%]"
        }`}
      >
        {/* text bubble */}
        {"text" in msg && (
          <div
            className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              isUser
                ? "rounded-tr-sm bg-accent text-black"
                : "rounded-tl-sm border border-border bg-background text-foreground"
            }`}
          >
            {msg.text}
          </div>
        )}

        {/* result bubble */}
        {"result" in msg && (
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl rounded-tl-sm border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground">
              {msg.result.summary}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {msg.result.picks.map((pick, i) => (
                <ProductCard
                  key={pick.product.id}
                  product={pick.product}
                  reason={pick.reason}
                  score={pick.score}
                  rank={i + 1}
                  compact
                />
              ))}
            </div>
            {msg.result.followUp && (
              <p className="px-1 text-sm italic text-muted">{msg.result.followUp}</p>
            )}
          </div>
        )}

        {/* chips */}
        {"chips" in msg && msg.chips && (
          <div className="flex flex-wrap gap-2">
            {msg.chips.map((c) => (
              <button
                key={c}
                onClick={() => onChip(c)}
                className="rounded-full border border-border bg-panel px-3 py-1.5 text-[13px] text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* refine chips after a result */}
        {"result" in msg && (
          <div className="flex flex-wrap gap-2">
            {REFINE_CHIPS.map((c) => (
              <button
                key={c}
                onClick={() => onChip(c)}
                className="rounded-full border border-border bg-panel px-3 py-1.5 text-[13px] text-muted transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Typing() {
  return (
    <div className="flex items-center gap-3">
      <BotAvatar small />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border bg-background px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-muted"
            style={{ animation: `float-y 1s ${i * 0.15}s ease-in-out infinite` }}
          />
        ))}
      </div>
    </div>
  );
}

function BotAvatar({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-accent/15 ${
        small ? "h-8 w-8" : "h-9 w-9"
      }`}
    >
      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
        {[0.5, 1, 0.6].map((d, i) => (
          <span
            key={i}
            className="w-[2px] origin-bottom rounded-full bg-accent"
            style={{ height: "100%", animation: `pulse-eq 1.1s ${i * 0.15}s ease-in-out infinite` }}
          />
        ))}
      </span>
    </span>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 12l16-8-6 16-3-7-7-1z" fill="currentColor" />
    </svg>
  );
}
