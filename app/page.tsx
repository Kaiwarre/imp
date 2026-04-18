'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import SmoothScroll from '@/components/SmoothScroll'
import Preloader from '@/components/Preloader'
import CustomCursor from '@/components/CustomCursor'
import NoiseOverlay from '@/components/NoiseOverlay'
import ScrollProgress from '@/components/ScrollProgress'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Stats from '@/components/Stats'
import Philosophy from '@/components/Philosophy'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import SectionDivider from '@/components/SectionDivider'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  const handlePreloaderComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      <CustomCursor />
      <NoiseOverlay />
      <Preloader onComplete={handlePreloaderComplete} />

      {isLoaded && (
        <SmoothScroll>
          <ScrollProgress />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Header />
            <main>
              <Hero />
              <Marquee />
              <About />
              <SectionDivider />
              <Services />
              <Portfolio />
              <Stats />
              <Philosophy />
              <SectionDivider />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        </SmoothScroll>
      )}
    </>
  )
}
