# Top Notch Sound

A mockup marketing + e-commerce site for a Trinidad-based custom speaker company —
production-grade systems for large events, carnival sound trucks, and home/small
spaces, now sold direct to customers.

Built to be **visually polished, mobile-first, and not over-engineered.**

## Highlights

- **Real-time 3D speakers** — every model is rendered procedurally with
  [react-three-fiber](https://github.com/pmndrs/react-three-fiber) (no heavy asset
  downloads). Drag-to-rotate showcase + auto-spinning hero.
- **AI Sound Matcher** — describe your space/event in plain English ("outdoor
  wedding for 150 people, budget $6k") and get ranked speaker recommendations with
  reasoning. Conversational: follow-ups like *"add subs"* or *"on a budget"* refine
  the result.
- **Full landing experience** — hero, capabilities, 3D showcase, shop with
  filtering, the matcher, craftsmanship story, and a quote form.
- **Mobile-first** with a responsive nav, and `prefers-reduced-motion` support.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·
Three.js / react-three-fiber / drei.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
app/
  layout.tsx            Fonts, metadata
  page.tsx              Section composition
  globals.css           Design tokens (dark theme + warm accent), utilities
components/
  Nav.tsx, Footer.tsx
  sections/             Hero, Capabilities, Showcase, Products, Matcher, Craft, Contact
  three/
    SpeakerModel.tsx    Procedural speaker geometry, driven by a ModelSpec
    SpeakerScene.tsx    Canvas + lighting + controls
    LazySpeaker.tsx     Client-only, lazy-loaded wrapper (keeps 3D off the critical path)
  ui/                   Reveal, SectionHeader, ProductCard, SpeakerGraphic
lib/
  products.ts           Single source of truth for the catalog (drives 3D + shop + matcher)
  recommend.ts          The Sound Matcher engine (parse → score → explain)
  matcher-llm.example.ts How to upgrade the matcher to a live Claude model
```

## The Sound Matcher

For the mockup, the matcher runs a **local recommendation engine**
(`lib/recommend.ts`) — no API keys, works offline, instant. It parses the message
for space size, crowd, indoor/outdoor, budget and use-case, then scores every
product in the catalog and explains the picks.

It's structured so swapping in a real LLM is a drop-in change: move the call
server-side and have Claude return the same `{ summary, picks, followUp }` shape,
constrained to the real catalog. See `lib/matcher-llm.example.ts` for the exact
wiring (an `app/api/match` route using the Anthropic SDK).

## Adding / editing speakers

Everything flows from `lib/products.ts`. Add an entry and it automatically appears
in the shop, the 3D showcase, and the matcher. The `model` field controls the 3D
geometry (`kind`, number of woofers, horn, cabinet size, tint).

---

*Mockup — the contact form and matcher don't hit a backend yet.*
