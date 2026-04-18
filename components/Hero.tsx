'use client'

import { useEffect, useRef, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'
import MagneticButton from './MagneticButton'
import RotatingText from './RotatingText'
import CrownIcon from './CrownIcon'

function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      bottom: `${Math.random() * 20}%`,
      duration: `${12 + Math.random() * 18}s`,
      delay: `${Math.random() * 12}s`,
      size: 1 + Math.random() * 2,
    })),
  [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            '--duration': p.duration,
            '--delay': p.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!bgRef.current) return

    const onScroll = () => {
      const scrollY = window.scrollY
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrollY * 0.4}px) scale(${1 + scrollY * 0.0003})`
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 3.2,
      },
    },
  }

  const lineVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.65, 0, 0.35, 1] as [number, number, number, number],
      },
    },
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Animated gradient background */}
      <div ref={bgRef} className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0a0a0a]" />

        <div
          className="absolute -inset-[100px] opacity-60"
          style={{ animation: 'drift-1 20s ease-in-out infinite' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 600px 400px at 25% 30%, rgba(201, 169, 110, 0.12) 0%, transparent 70%)',
            }}
          />
        </div>

        <div
          className="absolute -inset-[100px] opacity-40"
          style={{ animation: 'drift-2 25s ease-in-out infinite' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 500px 500px at 70% 70%, rgba(201, 169, 110, 0.08) 0%, transparent 70%)',
            }}
          />
        </div>

        <div
          className="absolute -inset-[50px] opacity-30"
          style={{ animation: 'drift-3 30s ease-in-out infinite' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 400px 300px at 50% 50%, rgba(201, 169, 110, 0.06) 0%, transparent 70%)',
            }}
          />
        </div>
      </div>

      {/* Large watermark text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 2 }}
          className="watermark text-[25vw] md:text-[20vw] tracking-[0.1em]"
        >
          IMPERIAL
        </motion.span>
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-1/4 h-full w-px bg-white" />
        <div className="absolute top-0 left-2/4 h-full w-px bg-white" />
        <div className="absolute top-0 left-3/4 h-full w-px bg-white" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-white" />
        <div className="absolute top-2/3 left-0 w-full h-px bg-white" />
      </div>

      {/* Vignette */}
      <div className="vignette" />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />

      {/* Rotating circular text - left */}
      <motion.div
        initial={{ opacity: 0, rotate: -30 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ delay: 4.5, duration: 1.5 }}
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <RotatingText
          text="IMPERIAL ESTATE · LUXURY LIVING · SINCE 2009 · "
          size={140}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Crown + Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          className="mb-8 flex flex-col items-center gap-3"
        >
          <CrownIcon className="w-8 h-6 text-gold crown-icon" />
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 3.0, duration: 0.6 }}
              className="h-px w-8 bg-gold origin-right"
            />
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
              Est. 2009
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 3.0, duration: 0.6 }}
              className="h-px w-8 bg-gold origin-left"
            />
          </div>
        </motion.div>

        {/* Main Title with shimmer */}
        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="font-heading text-5xl font-medium leading-[1.1] tracking-[0.02em] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
        >
          {t.hero.title.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                variants={lineVariants}
                className={`block ${i === 1 ? 'italic text-gold gold-glow' : 'text-shimmer'}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 0.8 }}
          className="mt-8 max-w-xl font-body text-base leading-relaxed text-text-secondary md:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.0, duration: 0.8 }}
          className="mt-12"
        >
          <MagneticButton strength={0.2}>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="magnetic-btn border border-gold px-10 py-4 font-body text-sm uppercase tracking-[0.2em] text-gold"
            >
              <span>{t.hero.cta}</span>
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-text-secondary">
          {t.hero.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="h-10 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>

      {/* Side Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2, duration: 1 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:block"
      >
        <span
          className="font-body text-[10px] uppercase tracking-[0.4em] text-text-secondary"
          style={{ writingMode: 'vertical-rl' }}
        >
          Luxury Real Estate & Interior Design
        </span>
      </motion.div>

      {/* Corner decorations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 4.0, duration: 1 }}
        className="absolute top-24 left-8 hidden md:block"
      >
        <div className="w-16 h-16 border-l border-t border-gold/30" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 4.0, duration: 1 }}
        className="absolute bottom-24 right-8 hidden md:block"
      >
        <div className="w-16 h-16 border-r border-b border-gold/30" />
      </motion.div>
    </section>
  )
}
