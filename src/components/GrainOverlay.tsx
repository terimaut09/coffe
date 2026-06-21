import React from "react";

export const GrainOverlay: React.FC = () => {
  return (
    <div
      id="grain-overlay"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.035]"
    >
      <svg className="h-full w-full">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
};
