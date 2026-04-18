'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

type CursorState = 'default' | 'hover' | 'view'

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>('default')
  const [isMobile, setIsMobile] = useState(true)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  const setupListeners = useCallback(() => {
    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      dotX.set(e.clientX - 4)
      dotY.set(e.clientY - 4)
    }

    const onEnterView = () => setCursorState('view')
    const onLeaveView = () => setCursorState('default')
    const onEnterHover = () => setCursorState(prev => prev === 'view' ? 'view' : 'hover')
    const onLeaveHover = () => setCursorState(prev => prev === 'view' ? 'view' : 'default')

    window.addEventListener('mousemove', onMouseMove)

    // Use MutationObserver to handle dynamically added elements
    const bindElements = () => {
      document.querySelectorAll('[data-cursor-view]').forEach(el => {
        el.removeEventListener('mouseenter', onEnterView)
        el.removeEventListener('mouseleave', onLeaveView)
        el.addEventListener('mouseenter', onEnterView)
        el.addEventListener('mouseleave', onLeaveView)
      })

      document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
        if (el.hasAttribute('data-cursor-view')) return
        el.removeEventListener('mouseenter', onEnterHover)
        el.removeEventListener('mouseleave', onLeaveHover)
        el.addEventListener('mouseenter', onEnterHover)
        el.addEventListener('mouseleave', onLeaveHover)
      })
    }

    bindElements()

    const observer = new MutationObserver(() => bindElements())
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()
    }
  }, [cursorX, cursorY, dotX, dotY])

  useEffect(() => {
    const mobile = window.innerWidth < 768 || 'ontouchstart' in window
    setIsMobile(mobile)
    if (mobile) return
    return setupListeners()
  }, [setupListeners])

  if (isMobile) return null

  const sizes = {
    default: 40,
    hover: 60,
    view: 90,
  }

  const size = sizes[cursorState]
  const offset = size / 2

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border mix-blend-difference flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          marginLeft: -offset,
          marginTop: -offset,
        }}
        animate={{
          width: size,
          height: size,
          borderColor: cursorState === 'view' ? '#c9a96e' : cursorState === 'hover' ? '#c9a96e' : 'rgba(201, 169, 110, 0.6)',
          backgroundColor: cursorState === 'view' ? 'rgba(201, 169, 110, 0.1)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* View label */}
        <AnimatePresence>
          {cursorState === 'view' && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="cursor-label text-gold pointer-events-none select-none"
            >
              Смотреть
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-2 w-2 rounded-full bg-gold"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          scale: cursorState === 'view' ? 0 : 1,
          opacity: cursorState === 'view' ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  )
}
