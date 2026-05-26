'use client'
import { useState } from 'react'
import styles from './FAQ.module.css'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const faqs = [
  {
    q: 'What should I expect during my first visit?',
    a: 'Your initial psychiatric evaluation is a comprehensive 60-minute session. We will discuss your current symptoms, medical history, past treatments, and goals. We prioritize creating a safe, non-judgmental space to understand your unique needs before recommending a customized treatment plan.'
  },
  {
    q: 'Do you offer telepsychiatry appointments?',
    a: 'Yes, we offer secure, HIPAA-compliant telepsychiatry appointments for patients residing anywhere in New Jersey. Many of our patients prefer the convenience of virtual visits for their follow-up medication management sessions.'
  },
  {
    q: 'What is TMS Therapy and am I a candidate?',
    a: 'Transcranial Magnetic Stimulation (TMS) is an FDA-cleared, non-invasive therapy for depression that uses magnetic fields to stimulate nerve cells in the brain. You may be a candidate if you suffer from depression and have not achieved satisfactory improvement from prior antidepressant medications. We offer thorough consultations to determine if TMS is right for you.'
  },
  {
    q: 'How quickly can I get an appointment?',
    a: 'We understand that seeking mental health care often comes during times of urgency. We strive to accommodate new patients within 1-2 weeks, and occasionally have same-week availability for urgent telepsychiatry appointments.'
  },
  {
    q: 'Do you treat children and adolescents?',
    a: 'Yes. Dr. Chen specializes in Child & Adolescent Psychiatry. We provide comprehensive evaluations and treatment for pediatric ADHD, anxiety, depression, and other developmental or mood disorders, working closely with families and schools.'
  },
  {
    q: 'What is your approach to medication?',
    a: 'We view medication as one tool in a comprehensive wellness plan. Our approach is conservative, evidence-based, and highly personalized. We ensure you understand the risks and benefits of any medication, start with the lowest effective doses, and emphasize the importance of complementary therapies like counseling and lifestyle modifications.'
  }
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const ref = useScrollAnimation()

  const toggle = (i: number) => {
    setOpen(open === i ? null : i)
  }

  return (
    <section className={`section ${styles.faq}`} id="faq" ref={ref as any}>
      <div className="container">
        <div className={styles.layout}>
          <div className={`${styles.left} animate-on-scroll`}>
            <span className="eyebrow">FAQ</span>
            <h2 className="display-xl">
              Common
              <br />
              <span className="gradient-text">Questions</span>
            </h2>
            <p className="body-lg" style={{ marginTop: '20px', color: 'var(--ink-muted)' }}>
              We believe in complete transparency. Here are answers to the questions we hear most often from new patients.
            </p>
            <div className={styles.contactCard}>
              <p className={styles.contactText}>Still have questions?</p>
              <a href="tel:6468830734" className={styles.contactPhone}>(646) 883-0734</a>
              <a href="#contact" className={styles.contactLink}>Send us a message &rarr;</a>
            </div>
          </div>

          <div className={styles.right}>
            {faqs.map((faq, i) => {
              const isOpen = open === i
              return (
                <div
                  key={i}
                  className={`${styles.item} animate-on-scroll animate-delay-${(i % 3) + 1} ${isOpen ? styles.itemOpen : ''}`}
                >
                  <button
                    className={styles.question}
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.qText}>{faq.q}</span>
                    <span className={styles.icon}>
                      <span className={styles.iconH} />
                      <span className={`${styles.iconV} ${isOpen ? styles.iconVOpen : ''}`} />
                    </span>
                  </button>
                  <div
                    className={styles.answerWrapper}
                    style={{ maxHeight: isOpen ? '300px' : '0' }}
                  >
                    <p className={styles.answer}>{faq.a}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
