'use client'

export default function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9990] opacity-[0.04]"
      aria-hidden="true"
    >
      <svg className="h-full w-full">
        <filter id="grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>
    </div>
  )
}
