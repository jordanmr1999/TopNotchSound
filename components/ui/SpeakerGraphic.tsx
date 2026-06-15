import type { Product } from "@/lib/products";

/** A crisp, themeable SVG rendering of a speaker for product cards.
 *  Cheap to render at scale (the 3D models are reserved for the showcase). */
export function SpeakerGraphic({ product, className }: { product: Product; className?: string }) {
  const { accent, model } = product;
  const uid = product.id;

  const Driver = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#cone-${uid})`} stroke="#000" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={r * 0.74} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="#1c1c1f" stroke="#000" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={r * 0.22} fill={accent} />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.12} fill="#fff" fillOpacity={0.18} />
    </g>
  );

  const Horn = ({ cx, cy, w, h }: { cx: number; cy: number; w: number; h: number }) => (
    <g>
      <polygon
        points={`${cx - w / 2},${cy - h / 2} ${cx + w / 2},${cy - h / 2} ${cx + w * 0.18},${cy + h / 2} ${cx - w * 0.18},${cy + h / 2}`}
        fill="#101012"
        stroke="#000"
        strokeWidth={1.5}
      />
      <circle cx={cx} cy={cy + h * 0.18} r={Math.min(w, h) * 0.16} fill={accent} />
    </g>
  );

  const defs = (
    <defs>
      <radialGradient id={`cone-${uid}`} cx="42%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#3a3a3e" />
        <stop offset="65%" stopColor="#202023" />
        <stop offset="100%" stopColor="#0c0c0d" />
      </radialGradient>
      <linearGradient id={`cab-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#202024" />
        <stop offset="55%" stopColor="#141417" />
        <stop offset="100%" stopColor="#0c0c0e" />
      </linearGradient>
      <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={accent} stopOpacity={0.5} />
        <stop offset="100%" stopColor={accent} stopOpacity={0} />
      </radialGradient>
    </defs>
  );

  // --- subwoofer: landscape, two big drivers ---
  if (model.kind === "sub") {
    return (
      <svg viewBox="0 0 220 150" className={className} role="img" aria-label={product.name}>
        {defs}
        <ellipse cx="110" cy="135" rx="92" ry="10" fill="#000" opacity={0.35} />
        <ellipse cx="110" cy="75" rx="120" ry="80" fill={`url(#glow-${uid})`} />
        <rect x="20" y="22" width="180" height="104" rx="12" fill={`url(#cab-${uid})`} stroke="#000" strokeWidth={2} />
        <Driver cx={72} cy={74} r={36} />
        <Driver cx={148} cy={74} r={36} />
        <rect x="20" y="116" width="180" height="6" rx="3" fill={accent} opacity={0.85} />
      </svg>
    );
  }

  // --- array: stacked modules with slight curve ---
  if (model.kind === "array") {
    const mods = Math.min(model.woofers, 5);
    return (
      <svg viewBox="0 0 200 260" className={className} role="img" aria-label={product.name}>
        {defs}
        <ellipse cx="100" cy="246" rx="64" ry="9" fill="#000" opacity={0.35} />
        <ellipse cx="100" cy="130" rx="120" ry="130" fill={`url(#glow-${uid})`} />
        {Array.from({ length: mods }).map((_, i) => {
          const y = 26 + i * 42;
          const skew = (i - mods / 2) * 2.4;
          return (
            <g key={i} transform={`translate(${skew}, 0)`}>
              <rect x="52" y={y} width="96" height="36" rx="6" fill={`url(#cab-${uid})`} stroke="#000" strokeWidth={1.5} />
              <circle cx={76} cy={y + 18} r={11} fill={`url(#cone-${uid})`} stroke="#000" strokeWidth={1} />
              <circle cx={76} cy={y + 18} r={3.5} fill={accent} />
              <circle cx={124} cy={y + 18} r={11} fill={`url(#cone-${uid})`} stroke="#000" strokeWidth={1} />
              <circle cx={124} cy={y + 18} r={3.5} fill={accent} />
              <rect x={96} y={y + 6} width={8} height={24} rx={2} fill="#0b0b0d" />
            </g>
          );
        })}
      </svg>
    );
  }

  // --- bookshelf / tower / box (portrait cabinet) ---
  const tall = model.kind === "tower";
  const cabH = tall ? 218 : model.kind === "bookshelf" ? 150 : 196;
  const top = 250 - cabH - 6;
  const woofers = model.woofers;
  const driverR = model.kind === "bookshelf" ? 30 : 28;
  const startY = top + (model.horn ? 64 : 40);
  const spacing = woofers > 1 ? (cabH - 90) / (woofers - 1) : 0;

  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label={product.name}>
      {defs}
      <ellipse cx="100" cy="248" rx="58" ry="9" fill="#000" opacity={0.35} />
      <ellipse cx="100" cy="130" rx="110" ry="130" fill={`url(#glow-${uid})`} />
      <rect x="54" y={top} width="92" height={cabH} rx="12" fill={`url(#cab-${uid})`} stroke="#000" strokeWidth={2} />
      {/* baffle inset */}
      <rect x="62" y={top + 8} width="76" height={cabH - 16} rx="8" fill="#0a0a0b" />
      {model.horn && <Horn cx={100} cy={top + 34} w={56} h={30} />}
      {Array.from({ length: woofers }).map((_, i) => (
        <Driver key={i} cx={100} cy={woofers === 1 ? top + cabH * 0.6 : startY + i * spacing} r={driverR} />
      ))}
      {/* accent seam */}
      <rect x="138" y={top + 6} width="4" height={cabH - 12} rx="2" fill={accent} opacity={0.85} />
    </svg>
  );
}
