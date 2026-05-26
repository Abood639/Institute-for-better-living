'use client'
import { motion } from 'framer-motion'
import styles from './Contact.module.css'
import { useState } from 'react'

export default function ContactContent() {
  const [status, setStatus] = useState('idle') // idle, submitting, success

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setTimeout(() => {
      setStatus('success')
    }, 1500)
  }

  return (
        <section className={`section ${styles.contact}`}>
          <div className="container">
            <div className={styles.layout}>
              
              <motion.div 
                className={styles.left}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <div className={styles.infoCards}>
                  <div className={styles.infoCard}>
                    <div className={styles.iconBox}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600 }}>Phone</h4>
                      <p style={{ color: 'var(--ink-muted)' }}>(646) 883-0734</p>
                    </div>
                  </div>

                  <div className={styles.infoCard}>
                    <div className={styles.iconBox}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600 }}>Email</h4>
                      <p style={{ color: 'var(--ink-muted)' }}>hello@institutebetterliving.com</p>
                    </div>
                  </div>

                  <div className={styles.infoCard}>
                    <div className={styles.iconBox}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600 }}>Location</h4>
                      <p style={{ color: 'var(--ink-muted)' }}>420 Route 34, Suite 308<br/>Colts Neck, NJ 07722</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className={styles.right}>
                <motion.div 
                  className={`neon-card rotating-glow-border ${styles.formCard}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {status === 'success' ? (
                    <div className={styles.successState}>
                      <div className={styles.successIcon}>✓</div>
                      <h3 className="display-md">Message Sent</h3>
                      <p className="body" style={{ color: 'var(--ink-muted)', marginTop: '12px' }}>
                        Thank you for reaching out. A member of our care team will contact you within 1 business day to schedule your consultation.
                      </p>
                    </div>
                  ) : (
                    <form className={styles.form} onSubmit={handleSubmit}>
                      <h3 className="display-md" style={{ marginBottom: '24px' }}>Request an Appointment</h3>
                      
                      <div className={styles.formGroup}>
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" required placeholder="Jane Doe" className={styles.input} />
                      </div>
                      
                      <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                          <label htmlFor="email">Email Address</label>
                          <input type="email" id="email" required placeholder="jane@example.com" className={styles.input} />
                        </div>
                        <div className={styles.formGroup}>
                          <label htmlFor="phone">Phone Number</label>
                          <input type="tel" id="phone" required placeholder="(555) 000-0000" className={styles.input} />
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="service">Service of Interest</label>
                        <select id="service" className={styles.input}>
                          <option>Psychiatric Evaluation</option>
                          <option>Medication Management</option>
                          <option>TMS Therapy</option>
                          <option>Telepsychiatry</option>
                          <option>Unsure / General Inquiry</option>
                        </select>
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="message">Message (Optional)</label>
                        <textarea id="message" rows={4} placeholder="How can we help you?" className={styles.input} />
                      </div>

                      <button 
                        type="submit" 
                        className="btn-primary" 
                        style={{ width: '100%', justifyContent: 'center', marginTop: '16px', padding: '16px' }}
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  )}
                </motion.div>
              </div>

            </div>
          </div>
        </section>
  )
}
