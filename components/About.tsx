'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'
import RotatingText from './RotatingText'
import MagneticButton from './MagneticButton'

export default function About() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={sectionRef} className="relative py-32 md:py-44 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.02]">
        <div className="h-full w-full bg-gradient-to-l from-gold to-transparent" />
      </div>

      {/* Rotating text decorator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute -right-10 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <RotatingText
          text="IMPERIAL · DESIGN · LUXURY · ESTATE · PREMIUM · "
          size={200}
        />
      </motion.div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-16 md:mb-24"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            {t.about.label}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-8">
          {/* Title */}
          <div className="md:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-3xl md:text-4xl lg:text-5xl leading-[1.2] tracking-[0.01em]"
            >
              {t.about.title}
            </motion.h2>

            {/* Decorative number */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.05 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-8 font-heading text-[8rem] md:text-[10rem] leading-none text-gold select-none"
            >
              15+
            </motion.div>
          </div>

          {/* Description */}
          <div className="md:col-span-6 md:col-start-7">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-base md:text-lg leading-relaxed text-text-secondary mb-6"
            >
              {t.about.description}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-body text-base md:text-lg leading-relaxed text-text-secondary mb-10"
            >
              {t.about.description2}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <MagneticButton strength={0.25}>
                <button
                  className="magnetic-btn border border-border px-8 py-3 font-body text-sm uppercase tracking-[0.15em] text-text-primary"
                >
                  <span>{t.about.cta}</span>
                </button>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Decorative image area with parallax layers */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-24 md:mt-32"
        >
          <div className="relative aspect-[21/9] w-full overflow-hidden">
            {/* Background layer */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse at 40% 50%, rgba(201, 169, 110, 0.1) 0%, transparent 60%),
                  linear-gradient(135deg, #111 0%, #1a1a1a 30%, #151515 60%, #111 100%)
                `,
              }}
            />

            {/* Geometric decoration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={isInView ? { rotate: 45 } : {}}
                  transition={{ duration: 1.5, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
                  className="h-32 w-32 md:h-48 md:w-48 border border-gold/20"
                />
                <div className="absolute inset-4 border border-gold/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-lg md:text-2xl tracking-[0.3em] text-gold/30">
                    IMPERIAL
                  </span>
                </div>
              </div>
            </div>

            {/* Side gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />

            {/* Animated border */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.65, 0, 0.35, 1] }}
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent origin-left"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
