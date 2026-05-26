'use client'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Atmospheric background orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {/* Neon grid lines */}
      <div className={styles.grid} />

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span className="eyebrow" style={{ color: 'rgba(252,243,226,0.7)' }}>Colts Neck, NJ &nbsp;·&nbsp; Telepsychiatry Available</span>
        </div>

        <h1 className={`display-xxl ${styles.headline}`}>
          Your mind
          <br />
          <em className={styles.italic}>deserves</em>
          <br />
          better care.
        </h1>

        <p className={`body-lg ${styles.sub}`}>
          Compassionate, evidence-based psychiatric care — from ADHD to
          mood disorders, TMS therapy, and reproductive psychiatry.
        </p>

        <div className={styles.actions}>
          <a href="#contact" className="btn-primary" style={{ fontSize: '15px', padding: '16px 32px' }}>
            Book a Consultation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="tel:6468830734" className="btn-ghost">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 2h2.2l1 2.5-1.3 1.3A8 8 0 0 0 9.2 10.6l1.3-1.3L13 10.3v2.2C13 12.8 10.5 14 9 14A11 11 0 0 1 0 5C0 3.5 1.2 1 2.5 1v1z" fill="currentColor"/>
            </svg>
            (646) 883-0734
          </a>
        </div>

        {/* Stats row */}
        <div className={styles.stats}>
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '5,000+', label: 'Patients Helped' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: 'Same Day', label: 'Telepsychiatry' },
          ].map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating card */}
      <div className={styles.floatingCard}>
        <div className={styles.cardAvatar}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="rgba(108,45,46,0.6)"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="rgba(108,45,46,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <p className={styles.cardText}>New patient appointments available</p>
          <p className={styles.cardSub}>In-person & telehealth options</p>
        </div>
        <div className={styles.cardDot} />
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot} />
      </div>
    </section>
  )
}
