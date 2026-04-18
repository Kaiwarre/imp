'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

const icons = [
  // Interior Design
  <svg key="design" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-10 text-gold">
    <rect x="8" y="28" width="32" height="12" rx="1" />
    <path d="M12 28V20a4 4 0 014-4h16a4 4 0 014 4v8" />
    <path d="M20 16V12a4 4 0 018 0v4" />
    <line x1="8" y1="34" x2="40" y2="34" />
  </svg>,
  // Property Sales
  <svg key="sales" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-10 text-gold">
    <path d="M6 24L24 8l18 16" />
    <path d="M10 22v18h28V22" />
    <rect x="19" y="30" width="10" height="10" />
    <line x1="24" y1="30" x2="24" y2="40" />
  </svg>,
  // Rental
  <svg key="rental" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-10 text-gold">
    <rect x="8" y="12" width="32" height="28" rx="2" />
    <path d="M8 20h32" />
    <rect x="14" y="26" width="8" height="8" rx="1" />
    <rect x="26" y="26" width="8" height="8" rx="1" />
    <path d="M16 12V8M32 12V8" />
  </svg>,
  // Renovation
  <svg key="renovation" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" className="w-10 h-10 text-gold">
    <path d="M6 42L20 28" />
    <rect x="17" y="14" width="16" height="16" rx="2" transform="rotate(45 25 22)" />
    <circle cx="34" cy="14" r="6" />
    <path d="M30 14h8M34 10v8" />
  </svg>,
]

export default function Services() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="services" ref={sectionRef} className="relative py-32 md:py-44 bg-surface">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="h-px w-12 bg-gold" />
              <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
                {t.services.label}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-[0.01em]"
            >
              {t.services.title}
            </motion.h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {t.services.items.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
              className="service-card group p-8 md:p-12"
              data-cursor-hover
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                    {icons[i]}
                  </div>
                  <span className="font-heading text-4xl md:text-5xl text-border group-hover:text-gold/20 transition-colors">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-heading text-xl md:text-2xl mb-4 group-hover:text-gold transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="font-body text-sm md:text-base leading-relaxed text-text-secondary">
                  {service.description}
                </p>

                <div className="mt-8 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-body text-xs uppercase tracking-[0.2em] text-gold">
                    Подробнее
                  </span>
                  <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
