'use client'
import styles from './Team.module.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const team = [
  {
    name: 'Dr. Faiza Akram, MD',
    role: 'Founder & Medical Director',
    specialty: 'Psychiatrist',
    credentials: ['Board Certified Psychiatrist', 'Reproductive Psychiatry', 'TMS Specialist'],
    bio: 'Dr. Akram founded the Institute for Better Living with a vision to provide compassionate, evidence-based psychiatric care in a warm, non-judgmental environment.',
    initials: 'FA',
  },
  {
    name: 'Dr. Sarah Chen, MD',
    role: 'Attending Psychiatrist',
    specialty: 'Child & Adolescent',
    credentials: ['Child & Adolescent Psychiatry', 'ADHD Specialist', 'Mood Disorders'],
    bio: 'Dr. Chen specializes in childhood psychiatric conditions, bringing expertise in developmental psychology and family-centered treatment approaches.',
    initials: 'SC',
  },
  {
    name: 'Dr. Marcus Webb, MD',
    role: 'TMS Director',
    specialty: 'Neuropsychiatry',
    credentials: ['Neuropsychiatry', 'TMS Certification', 'Treatment-Resistant Depression'],
    bio: 'Dr. Webb leads our TMS program with over a decade of experience in neuromodulation therapies and treatment-resistant psychiatric conditions.',
    initials: 'MW',
  },
]

export default function Team() {
  const ref = useScrollAnimation()

  return (
    <section className={`section ${styles.team}`} id="team" ref={ref as any}>
      <div className="container">
        <div className={`${styles.header} animate-on-scroll`}>
          <span className="eyebrow">Our Specialists</span>
          <h2 className="display-xl">
            Meet the team behind
            <span className="gradient-text"> your care</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '520px', margin: '0 auto', color: 'var(--ink-muted)' }}>
            Board-certified psychiatrists and specialists committed to your well-being.
          </p>
        </div>

        <div className={styles.grid}>
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`neon-card ${styles.card} animate-on-scroll animate-delay-${i + 1}`}
            >
              <div className={styles.avatar}>
                <span className={styles.initials}>{member.initials}</span>
                <div className={styles.avatarRing} />
              </div>
              <div className={styles.meta}>
                <span className={styles.specialty}>{member.specialty}</span>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </div>
              <p className={styles.bio}>{member.bio}</p>
              <div className={styles.credentials}>
                {member.credentials.map((c) => (
                  <span key={c} className={styles.credential}>{c}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
