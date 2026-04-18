'use client'

import { useLanguage } from '@/lib/LanguageContext'

export default function Marquee() {
  const { t } = useLanguage()

  const items = t.marquee.items
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <section className="border-y border-border py-6 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-heading text-lg md:text-xl tracking-[0.05em] text-text-primary/70 px-4 md:px-8">
              {item}
            </span>
            <span className="text-gold text-xs">&#9670;</span>
          </span>
        ))}
      </div>
    </section>
  )
}
