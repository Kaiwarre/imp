'use client'

import { useLanguage } from '@/lib/LanguageContext'
import CrownIcon from './CrownIcon'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-16 md:py-24 border-t border-border overflow-hidden">
      {/* Large background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="footer-watermark">
          IMPERIAL
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16 md:mb-24">
          {/* Logo & Tagline */}
          <div className="md:col-span-4">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <CrownIcon className="w-5 h-4 text-gold" />
              <span className="font-heading text-2xl tracking-[0.25em] text-gold">
                IMPERIAL
              </span>
            </a>
            <p className="font-body text-sm text-text-secondary leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            {/* Decorative line */}
            <div className="mt-6 h-px w-16 bg-gradient-to-r from-gold/50 to-transparent" />
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-6">
            <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-6">
              {t.nav.about === 'О нас' ? 'Навигация' : 'Navigation'}
            </h4>
            <nav className="flex flex-col gap-3">
              {Object.values(t.nav).map((item, i) => (
                <a
                  key={i}
                  href={`#${Object.keys(t.nav)[i]}`}
                  className="font-body text-sm text-text-primary hover:text-gold transition-colors nav-link inline-block w-fit"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 md:col-start-10">
            <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-6">
              {t.contact.label}
            </h4>
            <div className="flex flex-col gap-3">
              <p className="font-body text-sm text-text-primary">{t.contact.info.address}</p>
              <a
                href={`tel:${t.contact.info.phone.replace(/\D/g, '')}`}
                className="font-body text-sm text-text-primary hover:text-gold transition-colors"
              >
                {t.contact.info.phone}
              </a>
              <a
                href={`mailto:${t.contact.info.email}`}
                className="font-body text-sm text-text-primary hover:text-gold transition-colors"
              >
                {t.contact.info.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="font-body text-xs text-text-secondary tracking-wider">
            {t.footer.rights.replace('2024', String(currentYear))}
          </p>

          <div className="flex items-center gap-6">
            {t.footer.social.map((social, i) => (
              <a
                key={i}
                href="#"
                className="font-body text-xs text-text-secondary hover:text-gold transition-colors uppercase tracking-wider"
                data-cursor-hover
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute right-6 md:right-12 bottom-16 md:bottom-24 h-12 w-12 border border-border rounded-full flex items-center justify-center hover:border-gold group transition-colors z-10"
        data-cursor-hover
        aria-label="Back to top"
      >
        <svg
          className="w-4 h-4 text-text-secondary group-hover:text-gold transition-colors"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
        </svg>
      </button>
    </footer>
  )
}
