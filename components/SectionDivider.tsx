'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="mx-auto max-w-[1400px] px-6 md:px-12">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
        className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent origin-center"
      />
    </div>
  )
}
