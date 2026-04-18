'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import CrownIcon from './CrownIcon'

const LETTERS = 'IMPERIAL'.split('')

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [counter, setCounter] = useState(0)
  const [phase, setPhase] = useState<'crown' | 'letters' | 'loading' | 'exit'>('crown')
  const [isVisible, setIsVisible] = useState(true)
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    // Phase 1: Crown appears (0.5s)
    // Phase 2: Letters appear (after 0.5s)
    setTimeout(() => setPhase('letters'), 500)
    // Phase 3: Counter starts (after 1.3s)
    setTimeout(() => setPhase('loading'), 1300)

    const obj = { val: 0 }
    gsap.to(obj, {
      val: 100,
      duration: 1.8,
      delay: 1.3,
      ease: 'power3.inOut',
      onUpdate: () => setCounter(Math.round(obj.val)),
      onComplete: () => {
        setPhase('exit')
        setTimeout(() => {
          setIsVisible(false)
          setTimeout(onComplete, 800)
        }, 400)
      },
    })
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader"
          exit={{
            y: '-100%',
            transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] as [number, number, number, number] },
          }}
        >
          <div className="flex flex-col items-center gap-8">
            {/* Crown */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.65, 0, 0.35, 1] as [number, number, number, number] }}
            >
              <CrownIcon className="w-10 h-7 text-gold" />
            </motion.div>

            {/* Letters */}
            <div className="flex items-center gap-0.5">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 40, opacity: 0, rotateX: -90 }}
                  animate={
                    phase !== 'crown'
                      ? { y: 0, opacity: 1, rotateX: 0 }
                      : { y: 40, opacity: 0, rotateX: -90 }
                  }
                  transition={{
                    delay: phase !== 'crown' ? 0.02 + i * 0.06 : 0,
                    duration: 0.5,
                    ease: [0.65, 0, 0.35, 1] as [number, number, number, number],
                  }}
                  className="preloader-letter"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Divider line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: phase !== 'crown' ? 1 : 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.65, 0, 0.35, 1] as [number, number, number, number] }}
              className="h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
            />

            {/* Loading bar + counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'loading' || phase === 'exit' ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-6"
            >
              <div className="h-px w-36 bg-border overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-gold rounded-full"
                  animate={{ width: `${counter}%` }}
                  transition={{ duration: 0.05 }}
                />
              </div>
              <span className="font-body text-sm text-text-secondary tabular-nums tracking-[0.2em] w-14 text-right">
                {String(counter).padStart(3, '0')}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'loading' || phase === 'exit' ? 0.4 : 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-body text-[10px] uppercase tracking-[0.4em] text-text-secondary"
            >
              Искусство роскошной жизни
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
