'use client'
import { motion } from 'framer-motion'

interface PageHeroProps {
  eyebrow: string
  titleLine1: string
  titleLine2: string
  description: string
}

export default function PageHero({ eyebrow, titleLine1, titleLine2, description }: PageHeroProps) {
  return (
    <section className="section pageHero" style={{ 
      background: 'var(--burgundy-deep)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Subtle overlay gradient */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(180deg, rgba(26,10,10,0.4) 0%, rgba(26,10,10,0) 100%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.span 
          className="eyebrow" 
          style={{ color: 'var(--cream)', opacity: 0.8 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.span>
        
        <motion.h1 
          className="display-xl" 
          style={{ marginTop: '16px', color: 'var(--white)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {titleLine1} <br/>
          <span className="gradient-text">{titleLine2}</span>
        </motion.h1>
        
        <motion.p 
          className="body-lg" 
          style={{ marginTop: '24px', maxWidth: '600px', color: 'rgba(252, 243, 226, 0.8)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}
