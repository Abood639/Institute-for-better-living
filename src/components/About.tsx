'use client'
import styles from './About.module.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const pillars = [
  { icon: '🧠', title: 'Evidence-Based', desc: 'Every treatment protocol is grounded in current psychiatric research and clinical best practices.' },
  { icon: '💛', title: 'Compassionate', desc: 'We listen first. Your experience, goals, and comfort guide every decision we make together.' },
  { icon: '🔬', title: 'Innovative', desc: 'From TMS therapy to precision medication, we bring the latest advances to our practice.' },
  { icon: '🤝', title: 'Collaborative', desc: 'We work alongside therapists, PCPs, and specialists to provide integrated, holistic care.' },
]

export default function About() {
  const ref = useScrollAnimation()

  return (
    <section className={`section ${styles.about}`} id="about" ref={ref as any}>
      {/* Dark atmospheric band */}
      <div className={styles.darkBand}>
        <div className={styles.darkOrb1} />
        <div className={styles.darkOrb2} />
        <div className="container">
          <div className={styles.darkContent}>
            <div className={`${styles.darkLeft} animate-on-scroll`}>
              <span className="eyebrow" style={{ color: 'rgba(252,243,226,0.6)' }}>Our Philosophy</span>
              <h2 className={`display-xl ${styles.darkTitle}`}>
                Mental health is not a
                <em className={styles.em}> luxury.</em>
                <br/>It's a necessity.
              </h2>
              <p className="body-lg" style={{ color: 'rgba(252,243,226,0.65)', maxWidth: '480px' }}>
                At the Institute for Better Living, we believe everyone deserves
                access to world-class psychiatric care. Our Colts Neck practice
                combines deep clinical expertise with genuine human connection.
              </p>
              <div className={styles.darkActions}>
                <a href="#contact" className="btn-primary">Start Your Journey</a>
                <a href="tel:6468830734" className={styles.phoneLink}>
                  Call Us Today →
                </a>
              </div>
            </div>

            <div className={`${styles.darkRight} animate-on-scroll animate-delay-2`}>
              <div className={styles.neonBox}>
                <div className={styles.neonBoxInner}>
                  <div className={styles.neonBoxTop}>
                    <span className={styles.neonBoxLabel}>Founded</span>
                    <span className={styles.neonBoxValue}>2009</span>
                  </div>
                  <div className={styles.neonDivider} />
                  <p className={styles.neonBoxText}>
                    "Our mission is to transform lives through compassionate,
                    cutting-edge psychiatric care that restores hope and rebuilds
                    the foundation for a better life."
                  </p>
                  <p className={styles.neonBoxAuthor}>— Dr. Faiza Akram, MD, Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pillars grid */}
      <div className="container">
        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <div key={p.title} className={`animate-on-scroll animate-delay-${i + 1} ${styles.pillar}`}>
              <span className={styles.pillarEmoji}>{p.icon}</span>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
