"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import type { ModelSpec } from "@/lib/products";

/** A model spec with its product accent colour threaded through. */
type Spec = ModelSpec & { accent?: string };

// --- shared materials are cheap to recreate; we just inline standard mats ---

/** A single driver (woofer / mid) rendered facing +Z. */
function Driver({ radius, accent }: { radius: number; accent: string }) {
  const h = radius * 0.55;
  return (
    <group>
      {/* mounting flange */}
      <mesh position={[0, 0, 0.02]}>
        <cylinderGeometry args={[radius * 1.18, radius * 1.18, 0.06, 48]} />
        <meshStandardMaterial color="#0b0b0c" metalness={0.55} roughness={0.45} />
      </mesh>
      {/* rubber surround */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
        <torusGeometry args={[radius * 0.9, radius * 0.13, 18, 40]} />
        <meshStandardMaterial color="#161617" metalness={0.1} roughness={0.85} />
      </mesh>
      {/* dished cone */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -radius * 0.12]}>
        <coneGeometry args={[radius * 0.82, h, 44, 1, true]} />
        <meshStandardMaterial color="#2b2b2e" metalness={0.35} roughness={0.6} side={2} />
      </mesh>
      {/* dust cap */}
      <mesh position={[0, 0, radius * 0.06]}>
        <sphereGeometry args={[radius * 0.26, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.3} emissive={accent} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}

/** A compression-driver horn / waveguide facing +Z. */
function Horn({ width, accent }: { width: number; accent: string }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[width, width * 0.34, width * 0.7, 8, 1, true]} />
        <meshStandardMaterial color="#0d0d0e" metalness={0.6} roughness={0.4} side={2} />
      </mesh>
      {/* throat / phase plug */}
      <mesh position={[0, 0, -width * 0.18]}>
        <sphereGeometry args={[width * 0.22, 20, 20]} />
        <meshStandardMaterial color={accent} metalness={0.8} roughness={0.25} emissive={accent} emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

/** One cabinet with a baffle of drivers — the building block for most models. */
function Cabinet({
  spec,
  size,
  woofers,
  wooferSize,
  horn,
}: {
  spec: Spec;
  size: [number, number, number];
  woofers: number;
  wooferSize: number;
  horn: boolean;
}) {
  const [w, h, d] = size;
  const baffleZ = d / 2 + 0.001;

  // vertical layout of drivers on the baffle
  const positions = useMemo(() => {
    const out: number[] = [];
    const top = horn ? h * 0.32 : h * 0.4; // leave room up top for the horn
    const bottom = -h * 0.4;
    if (woofers === 1) out.push((top + bottom) / 2 - h * 0.05);
    else {
      for (let i = 0; i < woofers; i++) {
        const t = woofers === 1 ? 0.5 : i / (woofers - 1);
        out.push(bottom + t * (top - bottom));
      }
    }
    return out;
  }, [woofers, h, horn]);

  return (
    <group>
      {/* cabinet body */}
      <RoundedBox args={[w, h, d]} radius={Math.min(w, d) * 0.06} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={spec.tint} metalness={0.25} roughness={0.62} />
      </RoundedBox>

      {/* recessed baffle plate */}
      <mesh position={[0, 0, baffleZ - 0.02]}>
        <boxGeometry args={[w * 0.86, h * 0.92, 0.04]} />
        <meshStandardMaterial color="#0a0a0b" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* accent seam down the side */}
      <mesh position={[w / 2 - 0.012, 0, 0]}>
        <boxGeometry args={[0.03, h * 0.96, d * 0.5]} />
        <meshStandardMaterial color={spec.accent ?? "#ff5a1f"} emissive={spec.accent ?? "#ff5a1f"} emissiveIntensity={0.25} metalness={0.4} roughness={0.5} />
      </mesh>

      {/* drivers */}
      {positions.map((y, i) => (
        <group key={i} position={[0, y, baffleZ]}>
          <Driver radius={wooferSize} accent={spec.accent ?? "#ff5a1f"} />
        </group>
      ))}

      {/* horn at the top */}
      {horn && (
        <group position={[0, h * 0.36, baffleZ]}>
          <Horn width={Math.max(wooferSize * 0.7, 0.26)} accent={spec.accent ?? "#ff5a1f"} />
        </group>
      )}

      {/* corner handles hint (two small bars on the sides) */}
      {(spec.kind === "box" || spec.kind === "sub") && (
        <>
          <mesh position={[-w / 2 - 0.02, h * 0.2, 0]}>
            <boxGeometry args={[0.06, 0.06, d * 0.4]} />
            <meshStandardMaterial color="#070708" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[w / 2 + 0.02, h * 0.2, 0]}>
            <boxGeometry args={[0.06, 0.06, d * 0.4]} />
            <meshStandardMaterial color="#070708" metalness={0.6} roughness={0.4} />
          </mesh>
        </>
      )}
    </group>
  );
}

/** A subwoofer lies on its side: wide, shallow, two big front drivers. */
function SubCabinet({ spec }: { spec: Spec }) {
  const [w, h, d] = spec.size;
  const baffleZ = d / 2 + 0.001;
  return (
    <group>
      <RoundedBox args={[w, h, d]} radius={0.06} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={spec.tint} metalness={0.25} roughness={0.62} />
      </RoundedBox>
      <mesh position={[0, 0, baffleZ - 0.02]}>
        <boxGeometry args={[w * 0.9, h * 0.8, 0.04]} />
        <meshStandardMaterial color="#0a0a0b" metalness={0.3} roughness={0.7} />
      </mesh>
      {[-w * 0.24, w * 0.24].map((x, i) => (
        <group key={i} position={[x, 0, baffleZ]}>
          <Driver radius={spec.wooferSize} accent={spec.accent ?? "#ff5a1f"} />
        </group>
      ))}
      {/* accent strip along the bottom */}
      <mesh position={[0, -h / 2 + 0.04, baffleZ - 0.01]}>
        <boxGeometry args={[w * 0.9, 0.05, 0.02]} />
        <meshStandardMaterial color={spec.accent ?? "#ff5a1f"} emissive={spec.accent ?? "#ff5a1f"} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

/** A line array: stacked slim modules with a gentle forward curve. */
function ArrayStack({ spec }: { spec: Spec }) {
  const [w, , d] = spec.size;
  const modules = spec.woofers; // reuse woofers as module count
  const moduleH = 0.62;
  const gap = 0.06;
  const totalH = modules * (moduleH + gap);

  return (
    <group position={[0, totalH / 2, 0]}>
      {Array.from({ length: modules }).map((_, i) => {
        const y = -i * (moduleH + gap);
        // progressive splay: lower boxes tilt down/forward
        const splay = (i / modules) * 0.26;
        return (
          <group key={i} position={[0, y, i * 0.05]} rotation={[splay, 0, 0]}>
            <RoundedBox args={[w, moduleH, d]} radius={0.04} smoothness={3} castShadow>
              <meshStandardMaterial color={spec.tint} metalness={0.3} roughness={0.55} />
            </RoundedBox>
            {/* two mid drivers + center waveguide slot */}
            {[-w * 0.26, w * 0.26].map((x, j) => (
              <group key={j} position={[x, 0, d / 2 + 0.001]}>
                <Driver radius={spec.wooferSize} accent={spec.accent ?? "#ff5a1f"} />
              </group>
            ))}
            <mesh position={[0, 0, d / 2 + 0.001]}>
              <boxGeometry args={[w * 0.16, moduleH * 0.5, 0.04]} />
              <meshStandardMaterial color="#0c0c0d" metalness={0.6} roughness={0.4} />
            </mesh>
            {/* rigging accent */}
            <mesh position={[0, moduleH / 2 - 0.02, d / 2 - 0.02]}>
              <boxGeometry args={[w * 0.9, 0.02, 0.02]} />
              <meshStandardMaterial color={spec.accent ?? "#ff5a1f"} emissive={spec.accent ?? "#ff5a1f"} emissiveIntensity={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Procedural speaker model driven entirely by a ModelSpec. No external assets —
 * everything is primitives, so it ships tiny and renders fast on mobile.
 */
export function SpeakerModel({ spec }: { spec: ModelSpec & { accent?: string } }) {
  if (spec.kind === "sub") return <SubCabinet spec={spec} />;
  if (spec.kind === "array") return <ArrayStack spec={spec} />;
  return (
    <Cabinet
      spec={spec}
      size={spec.size}
      woofers={spec.woofers}
      wooferSize={spec.wooferSize}
      horn={spec.horn}
    />
  );
}
