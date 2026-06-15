// ---------------------------------------------------------------------------
// Top Notch Sound — Sound Matcher engine
//
// A self-contained recommender that reads a plain-English description of a
// space/event and returns ranked speaker picks with reasoning. It is written
// so the *interface* (parse -> score -> explain) mirrors what you'd get from a
// real LLM call, which means swapping in the Claude API later is a drop-in:
// replace `recommend()` with an API round-trip that returns the same shape.
// See lib/matcher-llm.example.ts for that wiring.
// ---------------------------------------------------------------------------

import { products, type Product } from "./products";

export type Setting = "indoor" | "outdoor" | "both";

export interface Understanding {
  spaceSqft?: number;
  crowd?: number;
  setting?: Setting;
  budget?: number;
  /** human-readable use-case labels detected in the message */
  useCases: string[];
  /** internal tags used for scoring */
  tags: string[];
}

export interface Pick {
  product: Product;
  reason: string;
  score: number;
}

export interface MatchResult {
  understanding: Understanding;
  /** natural-language reply for the chat bubble */
  summary: string;
  picks: Pick[];
  /** optional clarifying question to refine the result */
  followUp?: string;
  /** true when we couldn't extract anything useful */
  needsMoreInfo: boolean;
}

// --- intent dictionary -----------------------------------------------------
// Each entry maps spoken phrases to scoring tags + a friendly label.
const INTENTS: { match: RegExp; tags: string[]; label: string; setting?: Setting }[] = [
  { match: /\b(bedroom|desk|office|study|dorm|apartment|small room)\b/, tags: ["home", "indoor", "small"], label: "small indoor room", setting: "indoor" },
  { match: /\b(living\s?room|lounge|home theat|tv room|hi-?fi|listening)\b/, tags: ["home", "indoor", "hifi", "music"], label: "home listening", setting: "indoor" },
  { match: /\b(home|house|indoor|inside|indoors)\b/, tags: ["home", "indoor"], label: "home / indoor use", setting: "indoor" },
  { match: /\b(back\s?yard|yard|garden|patio|pool|driveway)\b/, tags: ["outdoor", "backyard", "party"], label: "backyard / outdoor", setting: "outdoor" },
  { match: /\b(tailgate|camping|beach|picnic)\b/, tags: ["outdoor", "portable", "party"], label: "outdoor portable", setting: "outdoor" },
  { match: /\b(party|lime|birthday|bbq|barbecue|gathering|get ?together|cookout)\b/, tags: ["party"], label: "party" },
  { match: /\b(wedding|reception|engagement)\b/, tags: ["wedding", "venue"], label: "wedding" },
  { match: /\b(fete|all ?inclusive|cooler fete)\b/, tags: ["fete", "party", "outdoor"], label: "fete" },
  { match: /\b(club|nightclub|bar|disco)\b/, tags: ["club", "dj", "indoor"], label: "club / bar", setting: "indoor" },
  { match: /\b(d\.?j\.?|deejay|selector|sound system)\b/, tags: ["dj"], label: "DJ / sound system" },
  { match: /\b(carnival|j'?ouvert|jouvay|mas\b|road ?march|parade|soca|truck|sound ?truck)\b/, tags: ["carnival", "outdoor", "soundtruck", "huge"], label: "carnival / sound truck", setting: "outdoor" },
  { match: /\b(concert|festival|live ?band|stage show|show)\b/, tags: ["festival", "concert", "venue"], label: "concert / festival" },
  { match: /\b(stadium|arena|big venue|large venue)\b/, tags: ["stadium", "venue", "huge"], label: "stadium / large venue" },
  { match: /\b(conference|corporate|seminar|speech|presentation|church|worship)\b/, tags: ["venue", "indoor"], label: "speech / venue", setting: "indoor" },
  { match: /\b(bass|low ?end|sub|subwoofer|boom|bass ?heavy)\b/, tags: ["bass"], label: "heavy bass" },
];

function uniq<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

// --- parsing ----------------------------------------------------------------
export function parse(input: string): Understanding {
  const text = input.toLowerCase();
  const tags: string[] = [];
  const useCases: string[] = [];
  let setting: Setting | undefined;

  for (const intent of INTENTS) {
    if (intent.match.test(text)) {
      tags.push(...intent.tags);
      useCases.push(intent.label);
      if (intent.setting) {
        setting = setting && setting !== intent.setting ? "both" : intent.setting;
      }
    }
  }

  // explicit indoor + outdoor mentioned -> both
  if (/\b(indoor|inside)\b/.test(text) && /\b(outdoor|outside|open ?air)\b/.test(text)) {
    setting = "both";
  } else if (!setting && /\b(outdoor|outside|open ?air|street|field|park)\b/.test(text)) {
    setting = "outdoor";
  }

  // --- space size ---
  let spaceSqft: number | undefined;
  // dimensions like 20x30, 20 by 30, 20ft x 30 ft
  const dim = text.match(/(\d{1,4})\s*(?:ft|feet|')?\s*(?:x|by|\*)\s*(\d{1,4})\s*(?:ft|feet|')?/);
  if (dim) {
    spaceSqft = parseInt(dim[1], 10) * parseInt(dim[2], 10);
  }
  // explicit sq ft
  if (spaceSqft === undefined) {
    const sq = text.match(/(\d[\d,]{1,6})\s*(?:sq\.?\s*(?:ft|feet)|square\s*(?:ft|feet|foot)|sqft|sf)\b/);
    if (sq) spaceSqft = parseInt(sq[1].replace(/,/g, ""), 10);
  }
  // descriptive size fallback
  if (spaceSqft === undefined) {
    if (/\b(tiny|small)\b/.test(text)) spaceSqft = 180;
    else if (/\b(medium|mid|average)\b/.test(text)) spaceSqft = 800;
    else if (/\b(big|large|huge|massive)\b/.test(text)) spaceSqft = 6000;
  }

  // --- crowd / people ---
  let crowd: number | undefined;
  const ppl = text.match(/(\d[\d,]{0,6})\s*(?:people|persons|guests|ppl|heads|pax|crowd|attendees|of us)/);
  if (ppl) crowd = parseInt(ppl[1].replace(/,/g, ""), 10);
  if (crowd === undefined) {
    const upTo = text.match(/(?:up to|about|around|~|roughly)\s*(\d[\d,]{0,6})/);
    if (upTo) crowd = parseInt(upTo[1].replace(/,/g, ""), 10);
  }

  // --- budget ---
  let budget: number | undefined;
  const money = text.match(/(?:\$|usd\s*)(\d[\d,]{1,7})|(\d[\d,]{2,7})\s*(?:dollars|usd|bucks|budget)/);
  if (money) {
    const raw = money[1] || money[2];
    budget = parseInt(raw.replace(/,/g, ""), 10);
  }
  const underMatch = text.match(/(?:under|below|less than|max(?:imum)?(?: of)?)\s*\$?(\d[\d,]{1,7})/);
  if (underMatch) budget = parseInt(underMatch[1].replace(/,/g, ""), 10);
  if (budget === undefined && /\b(cheap|affordable|budget|tight budget|low cost|inexpensive)\b/.test(text)) {
    budget = 900;
  }

  return { spaceSqft, crowd, setting, budget, useCases: uniq(useCases), tags: uniq(tags) };
}

// --- scoring ----------------------------------------------------------------
function rangeFit(value: number, min: number, max: number): number {
  if (value >= min && value <= max) return 1;
  // graceful falloff outside the range
  if (value < min) return Math.max(0, 1 - (min - value) / min);
  return Math.max(0, 1 - (value - max) / (max * 1.5));
}

function scoreProduct(p: Product, u: Understanding): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  if (u.spaceSqft !== undefined) {
    const fit = rangeFit(u.spaceSqft, p.spaceMin, p.spaceMax);
    score += fit * 34;
    if (fit > 0.8) reasons.push(`sized right for ~${u.spaceSqft.toLocaleString()} sq ft`);
  }

  if (u.crowd !== undefined) {
    const fit = rangeFit(u.crowd, p.crowdMin, p.crowdMax);
    score += fit * 34;
    if (fit > 0.8) reasons.push(`comfortably covers ${u.crowd.toLocaleString()} people`);
  }

  // use-case tag overlap
  let tagHits = 0;
  for (const t of u.tags) {
    if (p.tags.includes(t)) {
      tagHits++;
    }
  }
  if (tagHits > 0) {
    score += Math.min(tagHits * 9, 30);
    const matched = u.tags.filter((t) => p.tags.includes(t));
    if (matched.length) reasons.push(`built for ${matched.slice(0, 2).join(" & ")}`);
  }

  // setting
  if (u.setting === "outdoor") {
    if (p.outdoor) { score += 10; } else { score -= 22; }
  } else if (u.setting === "indoor") {
    if (p.indoor) { score += 8; } else { score -= 14; }
  } else if (u.setting === "both") {
    if (p.indoor && p.outdoor) { score += 12; reasons.push("works indoor & outdoor"); }
  }

  // budget
  if (u.budget !== undefined) {
    if (p.price === null) {
      // custom-quote (touring) gear only makes sense at high budgets
      score += u.budget >= 8000 ? 6 : -16;
    } else if (p.price <= u.budget) {
      score += 12;
      reasons.push(`within your $${u.budget.toLocaleString()} budget`);
    } else if (p.price <= u.budget * 1.3) {
      score += 2; // just over — still worth showing
    } else {
      score -= 14;
    }
  }

  // category nudges from strong intents
  if (u.tags.includes("bass") && p.category === "sub") { score += 14; reasons.push("delivers the low-end you asked for"); }
  if (u.tags.includes("carnival") && p.category === "array") score += 16;
  if (u.tags.includes("stadium") && p.id === "big-yard-array") score += 10;
  if (u.tags.includes("portable") && p.category === "portable") score += 10;
  if (u.tags.includes("home") && p.category === "home") score += 8;

  return { score, reasons };
}

// --- main entry -------------------------------------------------------------
export function recommend(input: string): MatchResult {
  const understanding = parse(input);
  const hasSignal =
    understanding.spaceSqft !== undefined ||
    understanding.crowd !== undefined ||
    understanding.tags.length > 0 ||
    understanding.setting !== undefined ||
    understanding.budget !== undefined;

  if (!hasSignal) {
    return {
      understanding,
      summary:
        "Tell me a little about where you'll use it — the size of the space or crowd, indoor or outdoor, and what it's for (home listening, a party, a wedding, carnival…). I'll match you to the right system.",
      picks: [],
      needsMoreInfo: true,
    };
  }

  const ranked = products
    .map((p) => {
      const { score, reasons } = scoreProduct(p, understanding);
      return { product: p, score, reason: reasons.join(" · ") };
    })
    .sort((a, b) => b.score - a.score)
    .filter((r) => r.score > 4);

  // Display scores relative to the best match so the top pick reads as a
  // confident recommendation rather than a raw point total.
  const topRaw = ranked[0]?.score ?? 1;
  const picks = ranked.slice(0, 3).map((r) => ({
    product: r.product,
    score: Math.max(38, Math.min(99, Math.round((r.score / topRaw) * 97))),
    reason: r.reason || `a strong fit for ${r.product.line.toLowerCase()} use`,
  }));

  // Build a natural-language summary that reflects what we understood.
  const bits: string[] = [];
  if (understanding.useCases.length) bits.push(understanding.useCases.slice(0, 2).join(" + "));
  if (understanding.crowd) bits.push(`~${understanding.crowd.toLocaleString()} people`);
  if (understanding.spaceSqft) bits.push(`~${understanding.spaceSqft.toLocaleString()} sq ft`);
  if (understanding.setting && understanding.setting !== "both") bits.push(understanding.setting);
  if (understanding.budget) bits.push(`budget ~$${understanding.budget.toLocaleString()}`);

  let summary: string;
  if (picks.length === 0) {
    summary =
      "I couldn't pin down a clean match from that — could you add the rough space size or crowd, and whether it's indoor or outdoor?";
  } else {
    const lead = bits.length ? `For ${bits.join(", ")}, ` : "Based on that, ";
    summary = `${lead}here's what I'd reach for. ${
      picks.length > 1 ? "My top pick first, then a couple of alternatives." : ""
    }`.trim();
  }

  // A light cross-sell / follow-up to feel conversational.
  let followUp: string | undefined;
  if (picks.length) {
    if (understanding.tags.includes("bass") === false && (understanding.crowd ?? 0) > 150) {
      followUp = "Want me to add subwoofers for more low-end?";
    } else if (understanding.budget === undefined && picks[0].product.price !== null) {
      followUp = "Have a budget in mind? I can tune the picks to it.";
    } else if (understanding.setting === undefined) {
      followUp = "Will this be indoor, outdoor, or both?";
    }
  }

  return {
    understanding,
    summary,
    picks,
    followUp,
    needsMoreInfo: picks.length === 0,
  };
}
