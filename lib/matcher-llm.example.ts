// ---------------------------------------------------------------------------
// EXAMPLE (not wired up): upgrading the Sound Matcher to a real LLM.
//
// The local engine in recommend.ts returns a `MatchResult`. To make the matcher
// truly conversational, move the call server-side and let Claude do the parsing
// + reasoning, while you keep full control of which products it can choose from.
//
// 1.  npm i @anthropic-ai/sdk
// 2.  Add ANTHROPIC_API_KEY to .env.local
// 3.  Create app/api/match/route.ts with the handler below.
// 4.  In components/sections/Matcher.tsx, replace the local `recommend(text)`
//     call with `fetch('/api/match', { method: 'POST', body: ... })`.
//
// The product catalog is passed in as context so Claude can only recommend
// real SKUs — it returns ids that you map back to `products`.
// ---------------------------------------------------------------------------

/*
import Anthropic from "@anthropic-ai/sdk";
import { products } from "@/lib/products";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const catalogForModel = products.map((p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  price: p.price,
  spaceSqft: [p.spaceMin, p.spaceMax],
  crowd: [p.crowdMin, p.crowdMax],
  indoor: p.indoor,
  outdoor: p.outdoor,
  tags: p.tags,
}));

export async function POST(req: Request) {
  const { message, history } = await req.json();

  const msg = await client.messages.create({
    model: "claude-opus-4-8", // latest, most capable; use claude-haiku-4-5 for speed/cost
    max_tokens: 700,
    system: [
      "You are the Sound Matcher for Top Notch Sound, a custom speaker company.",
      "Recommend 1–3 products ONLY from the provided catalog (by id).",
      "Be warm and concise. Explain WHY each pick fits the user's space/crowd/budget.",
      "Return strict JSON: { summary: string, picks: [{ id, reason }], followUp?: string }.",
      `Catalog: ${JSON.stringify(catalogForModel)}`,
    ].join("\n"),
    messages: [...(history ?? []), { role: "user", content: message }],
  });

  const text = msg.content.find((b) => b.type === "text")?.text ?? "{}";
  return Response.json(JSON.parse(text));
}
*/

export {};
