"use client";

import dynamic from "next/dynamic";
import type { SpeakerSceneProps } from "./SpeakerScene";

const SpeakerScene = dynamic(() => import("./SpeakerScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-border border-t-accent" />
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-faint">
          Rendering 3D
        </span>
      </div>
    </div>
  ),
});

/** Client-only, lazy-loaded 3D speaker. Keeps Three.js out of the server bundle
 *  and off the critical path so the page paints fast on mobile. */
export default function LazySpeaker(props: SpeakerSceneProps) {
  return <SpeakerScene {...props} />;
}
