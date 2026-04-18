'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/lib/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

const gradients = [
  'linear-gradient(135deg, #1a1714 0%, #2a2420 50%, #1a1714 100%)',
  'linear-gradient(135deg, #141618 0%, #1e2226 50%, #141618 100%)',
  'linear-gradient(135deg, #18171a 0%, #242228 50%, #18171a 100%)',
  'linear-gradient(135deg, #171a18 0%, #202624 50%, #171a18 100%)',
  'linear-gradient(135deg, #1a1818 0%, #262222 50%, #1a1818 100%)',
]

export default function Portfolio() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!scrollRef.current || !triggerRef.current) return

    const ctx = gsap.context(() => {
      const scrollElement = scrollRef.current!
      const scrollWidth = scrollElement.scrollWidth - window.innerWidth

      gsap.to(scrollElement, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="portfolio" ref={sectionRef} className="relative">
      {/*
        BUG FIX: The trigger now has explicit h-screen height and includes
        the section header inside the pinned area. This prevents the jump
        that occurred when the previous headerless trigger pinned at 'top top'
        without a defined height.
      */}
      <div ref={triggerRef} className="relative h-screen">
        {/* Section Header - inside pinned area, stays visible during scroll */}
        <div className="absolute top-0 left-0 right-0 z-10 pt-16 md:pt-20">
          <div className="mx-auto max-w-[1400px] px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-4"
            >
              <span className="h-px w-12 bg-gold" />
              <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
                {t.portfolio.label}
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
            >
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-[0.01em]">
                {t.portfolio.title}
              </h2>
              <p className="font-body text-sm text-text-secondary uppercase tracking-[0.1em]">
                {t.portfolio.items.length} {t.portfolio.label === 'Портфолио' ? 'проектов' : 'projects'}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Scroll Cards - fill area below header */}
        <div
          ref={scrollRef}
          className="absolute bottom-0 left-0 right-0 flex items-end"
          style={{ top: '140px' }}
        >
          {t.portfolio.items.map((project, i) => (
            <div
              key={i}
              className="portfolio-card relative flex-shrink-0 w-[80vw] md:w-[55vw] lg:w-[42vw] mx-3 md:mx-4 first:ml-6 md:first:ml-12 last:mr-[30vw] overflow-hidden group"
              style={{ height: 'calc(100vh - 200px)' }}
              data-cursor-view
            >
              {/* Background */}
              <div
                className="card-image absolute inset-0"
                style={{ background: gradients[i % gradients.length] }}
              >
                {/* Large number watermark */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-[20vw] md:text-[12vw] text-white/[0.02] select-none leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                {/* Gradient glow */}
                <div className="absolute inset-0" style={{
                  background: `radial-gradient(ellipse at ${30 + i * 10}% ${40 + i * 5}%, rgba(201, 169, 110, 0.06) 0%, transparent 50%)`
                }} />
              </div>

              {/* Overlay on hover */}
              <div className="card-overlay absolute inset-0 bg-black/40 z-10" />

              {/* Content - bottom */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-10">
                {/* Top line */}
                <div className="h-px bg-gradient-to-r from-gold/50 to-transparent mb-6 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

                <div className="flex items-end justify-between">
                  <div>
                    <span className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-3 block">
                      {project.category}
                    </span>
                    <h3 className="font-heading text-xl md:text-2xl lg:text-3xl text-text-primary">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="font-body text-xs text-text-secondary tracking-wider">
                      {project.area}
                    </span>
                    <div className="h-10 w-10 border border-gold/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:border-gold">
                      <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 z-20" />

              {/* Side accent on hover */}
              <div className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-transparent to-gold/30 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-900 z-20" />
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-6 right-6 md:right-12 flex items-center gap-2 z-10"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.2em] text-text-secondary">
            {t.portfolio.label === 'Портфолио' ? 'Листайте' : 'Scroll'}
          </span>
          <motion.svg
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-4 h-4 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  )
}
