'use client'

export default function CrownIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      className={className}
    >
      <path
        d="M2 15L5.5 4L10.5 10.5L14 1L17.5 10.5L22.5 4L26 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M2 15H26" stroke="currentColor" strokeWidth="1" />
      <path d="M3.5 17.5H24.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
