'use client'
import { useState } from 'react'
import styles from './Testimonials.module.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const testimonials = [
  {
    quote: "After years of struggling with treatment-resistant depression, TMS therapy at the Institute for Better Living changed my life. The team's expertise and compassion made all the difference.",
    name: 'Jennifer M.',
    detail: 'TMS Therapy Patient',
    rating: 5,
  },
  {
    quote: "Dr. Akram took the time to truly understand my situation. For the first time in years, I feel like myself again. This practice is unlike any I've experienced.",
    name: 'Robert K.',
    detail: 'Mood Disorder Treatment',
    rating: 5,
  },
  {
    quote: "The telepsychiatry option was a game-changer for our family. My son now has his ADHD well-managed and is thriving in school. We couldn't be more grateful.",
    name: 'Sarah & David L.',
    detail: 'Pediatric ADHD Care',
    rating: 5,
  },
  {
    quote: "Getting help during my pregnancy felt scary until I found this team. Their reproductive psychiatry expertise gave me and my baby the healthiest start possible.",
    name: 'Amanda P.',
    detail: 'Reproductive Psychiatry',
    rating: 5,
  },
  {
    quote: "I was skeptical about psychiatry, but the Institute changed everything. Evidence-based, compassionate, and they actually listen. Five stars doesn't do it justice.",
    name: 'Michael T.',
    detail: 'Anxiety Treatment',
    rating: 5,
  },
  {
    quote: "From the first appointment, I knew this was different. The whole team is warm, professional, and genuinely invested in your recovery. Life-changing care.",
    name: 'Christine N.',
    detail: 'Mood & Anxiety',
    rating: 5,
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useScrollAnimation()

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  const visible = [
    testimonials[(active) % testimonials.length],
    testimonials[(active + 1) % testimonials.length],
    testimonials[(active + 2) % testimonials.length],
  ]

  return (
    <section className={`section ${styles.testimonials}`} id="testimonials" ref={ref as any}>
      <div className={styles.bg} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className={`${styles.header} animate-on-scroll`}>
          <span className="eyebrow" style={{ color: 'rgba(252,243,226,0.6)' }}>Patient Stories</span>
          <h2 className={`display-xl ${styles.title}`}>
            Lives transformed,
            <br />
            <em>one patient at a time.</em>
          </h2>
        </div>

        <div className={styles.carousel}>
          {visible.map((t, i) => (
            <div
              key={`${t.name}-${active}-${i}`}
              className={`${styles.card} ${i === 1 ? styles.cardCenter : styles.cardSide} neon-card`}
            >
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
              </div>
              <blockquote className={styles.quote}>"{t.quote}"</blockquote>
              <div className={styles.author}>
                <div className={styles.authorAvatar}>
                  {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={styles.authorDetail}>{t.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <button className={styles.controlBtn} onClick={prev} aria-label="Previous">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button className={styles.controlBtn} onClick={next} aria-label="Next">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
