import { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/projects'
import styles from './Skills.module.css'

const TABS = [
  { key: 'backend', label: 'Backend' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'database', label: 'Database' },
  { key: 'tools', label: 'Tools' },
]

const TECH_ICONS = {
  'Spring Boot': '🌱',
  Java: '☕',
  'REST API Design': '🔗',
  'Spring Security': '🔒',
  'Hibernate / JPA': '🗄️',
  React: '⚛️',
  'JavaScript (ES6+)': '🟨',
  'HTML & CSS': '🎨',
  'Framer Motion': '✨',
  'Responsive Design': '📱',
  MySQL: '🐬',
  'SQL Query Optimization': '⚡',
  'Database Design': '📐',
  'Git & GitHub': '🐙',
  Docker: '🐳',
  Postman: '📮',
  Maven: '🏗️',
  'VS Code / IntelliJ': '💻',
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('backend')

  return (
    <section id="skills" className={`section ${styles.section}`}>
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p className="section-label" variants={fadeUp}>02. Skills</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Tech Stack</motion.h2>
          <motion.div className="line-accent" variants={fadeUp} />
          <motion.p className="section-sub" variants={fadeUp} style={{ marginBottom: '2.5rem' }}>
            Technologies I work with daily — from designing APIs to building effective UIs.
          </motion.p>

          {/* Tabs */}
          <motion.div className={styles.tabs} variants={fadeUp}>
            {TABS.map(({ key, label }) => (
              <button
                key={key}
                className={`${styles.tab} ${activeTab === key ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </motion.div>

          {/* Skill bars */}
          <motion.div
            key={activeTab}
            className={styles.skillList}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {skills[activeTab].map(({ name, level }, i) => (
              <div key={name} className={styles.skillRow}>
                <div className={styles.skillTop}>
                  <span className={styles.skillIcon}>{TECH_ICONS[name] || '🔧'}</span>
                  <span className={styles.skillName}>{name}</span>
                  <span className={styles.skillLevel}>{level}%</span>
                </div>
                <div className={styles.barTrack}>
                  <motion.div
                    className={styles.barFill}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Tech pill cloud */}
          <motion.div className={styles.pillSection} variants={fadeUp}>
            <p className={styles.pillLabel}>Also familiar with</p>
            <div className={styles.pills}>
              {['Python', 'Pandas', 'NumPy', 'EDA', 'Model Training & Testing', 'LightGBM', 'R', 'AWS S3', 'JUnit', 'Figma', 'Tailwind CSS', 'Advanced Mathematics'].map((t) => (
                <span key={t} className={styles.pill}>{t}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
