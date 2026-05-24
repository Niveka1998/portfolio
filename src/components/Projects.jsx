import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

const ALL_TAGS = ['All', 'Spring Boot', 'React', 'MySQL', 'JavaScript', 'Docker']

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = filter === 'All'
    ? projects
    : projects.filter((p) => p.tags.includes(filter))

  const visible = showAll ? filtered : filtered.slice(0, 4)

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p className="section-label" variants={fadeUp}>03. Projects</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Things I&apos;ve Built</motion.h2>
          <motion.div className="line-accent" variants={fadeUp} />
          <motion.p className="section-sub" variants={fadeUp} style={{ marginBottom: '2.5rem' }}>
            A selection of projects across the full stack — from REST APIs to polished UIs.
          </motion.p>

          {/* Filter chips */}
          <motion.div className={styles.filters} variants={fadeUp}>
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                className={`${styles.chip} ${filter === tag ? styles.activeChip : ''}`}
                onClick={() => { setFilter(tag); setShowAll(false) }}
              >
                {tag}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div className={styles.grid} layout>
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length > 4 && (
            <motion.div className={styles.showMore} variants={fadeUp}>
              <button
                className="btn-outline"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? 'Show Less' : `Show ${filtered.length - 4} More`}
              </button>
            </motion.div>
          )}

          <motion.div className={styles.githubLink} variants={fadeUp}>
            <p className={styles.githubText}>
              More projects on{' '}
              <a
                href="https://github.com/Niveka1998"
                target="_blank"
                rel="noreferrer"
                className={styles.ghAnchor}
              >
                GitHub →
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
