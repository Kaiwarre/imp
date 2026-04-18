'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

export default function Philosophy() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-200px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  const words = t.philosophy.quote.split(' ')

  return (
    <section id="philosophy" ref={sectionRef} className="relative py-36 md:py-52 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-gold/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-gold/5" />
      </div>

      <div className="mx-auto max-w-[1100px] px-6 md:px-12 relative z-10">
        {/* Quote mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <span className="font-heading text-8xl md:text-9xl text-gold leading-none">&ldquo;</span>
        </motion.div>

        {/* Quote text - word by word reveal */}
        <motion.div style={{ y }} className="text-center">
          <p className="font-heading text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[0.01em]">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mx-[0.15em]">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.05,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>
        </motion.div>

        {/* Author */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex items-center justify-center gap-4"
        >
          <span className="h-px w-12 bg-gold/50" />
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            {t.philosophy.author}
          </span>
          <span className="h-px w-12 bg-gold/50" />
        </motion.div>
      </div>
    </section>
  )
}
