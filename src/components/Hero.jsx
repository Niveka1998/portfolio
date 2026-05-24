import { motion } from 'framer-motion'
import { useTypewriter } from '../hooks/useTypewriter'
import styles from './Hero.module.css'

const ROLES = [
  'Full-Stack Developer.',
  'Spring Boot Dev.',
  'React Developer.',
  'Machine Learning.',
  'Problem Solver.',
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] },
  }),
}

export default function Hero() {
  const typed = useTypewriter(ROLES, 75, 40, 1800)

  return (
    <section id="hero" className={styles.hero}>
      {/* Background grid */}
      <div className={styles.grid} aria-hidden />

      {/* Glow orb */}
      <div className={styles.orb} aria-hidden />

      <div className={`container ${styles.content}`}>
        <motion.p
          className={styles.greeting}
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="show"
        >
          Hi there, I&apos;m
        </motion.p>

        <motion.h1
          className={styles.name}
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="show"
        >
          Niveka Perera
        </motion.h1>

        <motion.div
          className={styles.roleRow}
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="show"
        >
          <span className={styles.rolePrefix}>{'> '}</span>
          <span className={styles.role}>{typed}</span>
          <span className={styles.cursor}>|</span>
        </motion.div>

        <motion.p
          className={styles.description}
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="show"
        >
          I build clean, scalable web applications | from robust Spring Boot
          REST APIs to responsive React interfaces. Based in Sri Lanka,
          open to remote opportunities.
        </motion.p>

        <motion.div
          className={styles.cta}
          variants={fadeUp}
          custom={4}
          initial="hidden"
          animate="show"
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <a
            href="https://github.com/Niveka1998"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        </motion.div>

        <motion.div
          className={styles.stats}
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate="show"
        >
          {[
            { num: '10+', label: 'Projects Built' },
            { num: '2+', label: 'Years Coding' },
            { num: '3+', label: 'Tech Stack' },
          ].map(({ num, label }) => (
            <div key={label} className={styles.stat}>
              <span className={styles.statNum}>{num}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>scroll</span>
      </motion.div>
    </section>
  )
}
