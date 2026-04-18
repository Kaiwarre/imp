'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic
  }

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 md:py-44 bg-surface">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            {t.contact.label}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-3xl md:text-4xl lg:text-6xl tracking-[0.01em] mb-4"
        >
          {t.contact.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-base text-text-secondary mb-16 md:mb-24 max-w-lg"
        >
          {t.contact.subtitle}
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="md:col-span-7 space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <input
                  type="text"
                  className="form-input font-body"
                  placeholder={t.contact.form.name}
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <input
                  type="tel"
                  className="form-input font-body"
                  placeholder={t.contact.form.phone}
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <input
                type="email"
                className="form-input font-body"
                placeholder={t.contact.form.email}
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <textarea
                className="form-input font-body resize-none h-32"
                placeholder={t.contact.form.message}
                value={formData.message}
                onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
              />
            </div>
            <button
              type="submit"
              className="magnetic-btn border border-gold px-10 py-4 font-body text-sm uppercase tracking-[0.2em] text-gold w-full sm:w-auto"
              data-cursor-hover
            >
              <span>{t.contact.form.submit}</span>
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4 md:col-start-9 space-y-10"
          >
            <div>
              <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
                {t.contact.label === 'Контакт' ? 'Адрес' : 'Address'}
              </h4>
              <p className="font-body text-base text-text-primary leading-relaxed">
                {t.contact.info.address}
              </p>
            </div>
            <div>
              <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
                {t.contact.label === 'Контакт' ? 'Телефон' : 'Phone'}
              </h4>
              <a
                href={`tel:${t.contact.info.phone.replace(/\D/g, '')}`}
                className="font-body text-base text-text-primary hover:text-gold transition-colors"
              >
                {t.contact.info.phone}
              </a>
            </div>
            <div>
              <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
                Email
              </h4>
              <a
                href={`mailto:${t.contact.info.email}`}
                className="font-body text-base text-text-primary hover:text-gold transition-colors"
              >
                {t.contact.info.email}
              </a>
            </div>
            <div className="pt-4">
              <h4 className="font-body text-xs uppercase tracking-[0.2em] text-text-secondary mb-4">
                {t.contact.label === 'Контакт' ? 'Социальные сети' : 'Social'}
              </h4>
              <div className="flex gap-6">
                {t.footer.social.map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    className="font-body text-sm text-text-secondary hover:text-gold transition-colors nav-link"
                    data-cursor-hover
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
