'use client'
import styles from './Services.module.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C8.5 4 4 8.5 4 14s4.5 10 10 10 10-4.5 10-10S19.5 4 14 4z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 9v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="2" fill="currentColor" opacity="0.3"/>
      </svg>
    ),
    title: 'ADHD & Attention Disorders',
    desc: 'Comprehensive evaluation and personalized treatment plans combining medication management, behavioral strategies, and ongoing support.',
    tag: 'Adult & Pediatric',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 6C9.6 6 6 9.6 6 14c0 2.4 1 4.6 2.6 6.2L14 25l5.4-4.8C21 18.6 22 16.4 22 14c0-4.4-3.6-8-8-8z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11 14h6M14 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Mood & Anxiety Disorders',
    desc: 'Evidence-based treatment for depression, bipolar disorder, generalized anxiety, and panic disorders with cutting-edge therapeutic approaches.',
    tag: 'Evidence-Based',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="8" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 8V6a4 4 0 0 1 8 0v2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="14" cy="15" r="2" fill="currentColor" opacity="0.5"/>
        <path d="M14 17v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'TMS Therapy',
    desc: 'FDA-cleared Transcranial Magnetic Stimulation — a non-invasive, medication-free option for treatment-resistant depression with high success rates.',
    tag: 'FDA Cleared',
    highlight: true,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="10" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 24c0-5 4-9 9-9s9 4 9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 7c2-1 4 0 4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Reproductive Psychiatry',
    desc: 'Specialized care for perinatal mental health, postpartum depression, premenstrual disorders, and menopause-related mood changes.',
    tag: 'Specialized Care',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="6" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="14" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 11h6M16 14h4M16 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Telepsychiatry',
    desc: 'Secure, convenient video appointments available same-day across New Jersey. Full psychiatric care from the comfort of your home.',
    tag: 'Same-Day Available',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M20 8H8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12h12M8 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="8" r="4" fill="var(--burgundy)" opacity="0.7"/>
        <path d="M20 6v4M18 8h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Medication Management',
    desc: 'Personalized psychopharmacology consultations with careful monitoring, adjustment, and education about your treatment regimen.',
    tag: 'Ongoing Support',
  },
]

import { motion } from 'framer-motion'

export default function Services() {
  const ref = useScrollAnimation()

  return (
    <section className={`section ${styles.services}`} id="services" ref={ref as any}>
      <div className="container">
        <div className={`${styles.header} animate-on-scroll`}>
          <span className="eyebrow">What We Treat</span>
          <h2 className={`display-xl ${styles.title}`}>
            Comprehensive care for
            <span className="gradient-text"> every chapter</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '560px', margin: '0 auto' }}>
            From diagnosis to long-term management, we offer a full spectrum of
            psychiatric services tailored to your unique needs.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`neon-card ${styles.card} ${s.highlight ? `${styles.cardHighlight} rotating-glow-border` : ''} animate-on-scroll animate-delay-${(i % 4) + 1}`}
            >
              <div className={styles.cardIcon}>{s.icon}</div>
              <span className={styles.cardTag}>{s.tag}</span>
              <h3 className={`display-md ${styles.cardTitle}`}>{s.title}</h3>
              <p className="body" style={{ color: 'var(--ink-muted)' }}>{s.desc}</p>
              <a href="#contact" className={styles.cardLink}>
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
