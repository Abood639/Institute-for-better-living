'use client'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className="container">
        {/* Top CTA Section */}
        <div className={styles.cta}>
          <div className={styles.ctaInner}>
            <h2 className="display-lg" style={{ color: 'var(--cream)', marginBottom: '16px' }}>
              Ready to take the first step?
            </h2>
            <p className="body" style={{ color: 'rgba(252,243,226,0.7)', maxWidth: '400px', marginBottom: '32px' }}>
              New patient appointments are currently available. Contact us today to schedule your initial consultation.
            </p>
            <div className={styles.actions}>
              <a href="tel:6468830734" className="btn-primary">
                Call (646) 883-0734
              </a>
              <a href="mailto:hello@institutebetterliving.com" className="btn-ghost">
                Email Us
              </a>
            </div>
          </div>
          <div className={styles.neonAccent} />
        </div>

        {/* Footer Links */}
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="2" />
                  <path d="M9 14C9 11.2 11.2 9 14 9s5 2.2 5 5-2.2 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="14" cy="14" r="2" fill="currentColor" />
                </svg>
              </span>
              <span className={styles.logoText}>
                <span className={styles.logoTop}>Institute for</span>
                <span className={styles.logoBottom}>Better Living</span>
              </span>
            </a>
            <p className={styles.desc}>
              Compassionate, evidence-based psychiatric care in Colts Neck, NJ.
              Serving patients statewide via telepsychiatry.
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Services</h4>
            <a href="#services" className={styles.link}>ADHD Treatment</a>
            <a href="#services" className={styles.link}>Mood Disorders</a>
            <a href="#services" className={styles.link}>TMS Therapy</a>
            <a href="#services" className={styles.link}>Reproductive Psychiatry</a>
            <a href="#services" className={styles.link}>Telepsychiatry</a>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Practice</h4>
            <a href="#about" className={styles.link}>About Us</a>
            <a href="#team" className={styles.link}>Our Team</a>
            <a href="#testimonials" className={styles.link}>Patient Stories</a>
            <a href="#faq" className={styles.link}>FAQ</a>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <p className={styles.text}>420 Route 34, Suite 308<br/>Colts Neck, NJ 07722</p>
            <a href="tel:6468830734" className={styles.link}>(646) 883-0734</a>
            <a href="mailto:hello@institutebetterliving.com" className={styles.link}>hello@institutebetterliving.com</a>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Institute for Better Living. All rights reserved.
          </p>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Privacy Policy</a>
            <a href="#" className={styles.legalLink}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
