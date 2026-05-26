'use client'
import { motion } from 'framer-motion'
import styles from './Insurance.module.css'

const providers = [
  'Aetna',
  'BlueCross BlueShield',
  'Cigna',
  'UnitedHealthcare',
  'Medicare',
  'Oxford Health Plans'
]

export default function InsuranceContent() {
  return (
        <section className={`section ${styles.insurance}`}>
          <div className="container">
            <div className={styles.layout}>
              
              <motion.div 
                className={styles.left}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <div className={styles.acceptedBox}>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Accepted In-Network Providers:</h3>
                  <div className={styles.grid}>
                    {providers.map((p, i) => {
                      // Generate random scatter positions
                      const xOffset = (Math.random() - 0.5) * 100
                      const yOffset = (Math.random() - 0.5) * 100
                      const rotate = (Math.random() - 0.5) * 45
                      
                      return (
                        <motion.div 
                          key={p} 
                          className={styles.providerCard}
                          initial={{ opacity: 0, x: xOffset, y: yOffset, rotate }}
                          whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                          transition={{ duration: 0.8, delay: i * 0.1, type: "spring", bounce: 0.4 }}
                          viewport={{ once: true, margin: "-50px" }}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M22 4L12 14.01l-3-3" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>{p}</span>
                        </motion.div>
                      )
                    })}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '24px' }}>
                    * Insurance plans vary. We will verify your specific benefits prior to your first appointment.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                className={styles.right}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <div className={`neon-card rotating-glow-border ${styles.oonCard}`}>
                  <h3 className="display-md">Out-of-Network Benefits</h3>
                  <p className="body" style={{ color: 'var(--ink-muted)', marginTop: '16px' }}>
                    If we are not in-network with your insurance, you may still have out-of-network benefits. 
                    We provide detailed "superbills" that you can submit to your insurance company for potential reimbursement.
                  </p>
                  
                  <div className={styles.rates}>
                    <h4 style={{ fontSize: '14px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--burgundy)' }}>
                      Self-Pay Rates
                    </h4>
                    <div className={styles.rateRow}>
                      <span>Initial Psychiatric Evaluation (60 min)</span>
                      <strong>$350</strong>
                    </div>
                    <div className={styles.rateRow}>
                      <span>Follow-up Medication Management (30 min)</span>
                      <strong>$175</strong>
                    </div>
                  </div>

                  <a href="#contact" className="btn-primary" style={{ marginTop: '32px', width: '100%', justifyContent: 'center' }}>
                    Verify My Benefits
                  </a>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
  )
}
