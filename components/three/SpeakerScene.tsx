"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SpeakerModel } from "./SpeakerModel";
import type { Product } from "@/lib/products";

function AutoRotate({
  children,
  enabled,
  speed = 0.4,
}: {
  children: React.ReactNode;
  enabled: boolean;
  speed?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (enabled && ref.current) ref.current.rotation.y += delta * speed;
  });
  return <group ref={ref}>{children}</group>;
}

/** A studio environment built from light cards — gives metals real reflections
 *  with zero network requests (no HDR download). */
function StudioEnv({ accent }: { accent: string }) {
  return (
    <Environment resolution={256}>
      <group>
        <Lightformer intensity={2} position={[0, 4, -3]} scale={[10, 4, 1]} color="#ffffff" />
        <Lightformer intensity={1.2} position={[-4, 1, 2]} scale={[3, 6, 1]} color="#c9d6ff" />
        <Lightformer intensity={2.4} position={[4, 2, 1]} scale={[3, 6, 1]} color={accent} />
        <Lightformer intensity={0.8} position={[0, -3, 2]} scale={[10, 3, 1]} color="#332016" />
      </group>
    </Environment>
  );
}

export interface SpeakerSceneProps {
  product: Product;
  /** auto-spin the model (hero / cards) */
  autoRotate?: boolean;
  /** allow the user to drag-orbit (showcase) */
  interactive?: boolean;
  className?: string;
  /** camera distance multiplier */
  zoom?: number;
}

export default function SpeakerScene({
  product,
  autoRotate = true,
  interactive = false,
  className,
  zoom = 1,
}: SpeakerSceneProps) {
  const spec = { ...product.model, accent: product.accent };
  const accent = product.accent;

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 1.8]}
        camera={{ position: [3.2 * zoom, 1.4 * zoom, 5 * zoom], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        {/* lighting */}
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-5, 3, 2]} intensity={1.1} color="#a9c0ff" />
        <directionalLight position={[0, 2, 6]} intensity={1.2} />
        <pointLight position={[-3, 1, 3]} intensity={30} color={accent} distance={14} />
        <pointLight position={[3, -1, -2]} intensity={10} color={accent} distance={10} />

        <Suspense fallback={null}>
          <group position={[0, -0.3, 0]}>
            <AutoRotate enabled={autoRotate && !interactive}>
              <SpeakerModel spec={spec} />
            </AutoRotate>
            <ContactShadows
              position={[0, -2.05, 0]}
              opacity={0.5}
              scale={12}
              blur={2.6}
              far={6}
              color="#000000"
            />
          </group>
          <StudioEnv accent={accent} />
        </Suspense>

        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom
            minDistance={3.5}
            maxDistance={9}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 1.9}
            autoRotate={autoRotate}
            autoRotateSpeed={0.6}
          />
        )}
      </Canvas>
    </div>
  );
}
