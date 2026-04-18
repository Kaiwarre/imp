'use client'

interface RotatingTextProps {
  text: string
  size?: number
  className?: string
}

export default function RotatingText({ text, size = 160, className = '' }: RotatingTextProps) {
  return (
    <div className={`animate-spin-slow ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path
            id="textCircle"
            d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>
        <text
          className="uppercase"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            letterSpacing: '0.25em',
            fill: 'rgba(201, 169, 110, 0.25)',
          }}
        >
          <textPath href="#textCircle">{text}</textPath>
        </text>
      </svg>
    </div>
  )
}
