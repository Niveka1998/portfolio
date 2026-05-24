import { motion } from 'framer-motion'
import styles from './About.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
}

const FACTS = [
  { icon: '🎓', label: 'Degree', value: 'BSc in AI and Data Science (Undergraduate)' },
  { icon: '📍', label: 'Location', value: 'Sri Lanka' },
  { icon: '💼', label: 'Status', value: 'Open to Opportunities' },
  { icon: '🌐', label: 'Focus', value: 'Full-Stack Web Development and Machine Learning' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p className="section-label" variants={fadeUp}>01. About Me</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            Who I Am
          </motion.h2>
          <motion.div className="line-accent" variants={fadeUp} />

          <div className={styles.grid}>
            {/* Left — text */}
            <motion.div className={styles.text} variants={fadeUp}>
              <p>
                I&apos;m a full-stack developer passionate about building products that live
                at the intersection of clean code and great user experience. I specialize in
                <strong> Spring Boot</strong> for backend systems and <strong>React</strong> for
                modern, responsive frontends, with MySQL as my database of choice.
              </p>
              <p>
                My journey into software started with a curiosity about how things work under
                the hood. That curiosity turned into a career. I enjoy solving complex problems,
                designing maintainable architectures, and shipping things that actually work.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring new tech, contributing to
                open source, or brewing a strong cup of tea while debugging something weird.
              </p>

              <div className={styles.factGrid}>
                {FACTS.map(({ icon, label, value }) => (
                  <div key={label} className={styles.fact}>
                    <span className={styles.factIcon}>{icon}</span>
                    <div>
                      <span className={styles.factLabel}>{label}</span>
                      <span className={styles.factValue}>{value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.links}>
                <a
                  href="https://github.com/Niveka1998"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  GitHub Profile
                </a>
                <a
                  href="https://www.linkedin.com/in/niveka-perera-a76901373/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>

            {/* Right — avatar card */}
            <motion.div
              className={styles.avatarWrap}
              variants={{
                hidden: { opacity: 0, x: 30 },
                show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
              }}
            >
              <div className={styles.avatarCard}>
                <div className={styles.avatarPlaceholder}>
                  <img
                    src="src\components\pic.jpeg"
                    alt="Niveka Perera"
                    className={styles.avatarImg}
                  />
                </div>
                <div className={styles.codeBlock}>
                  <pre><code>{`const developer = {
  name: "Niveka Perera",
  role: "Full-Stack Dev + ML",
  Fav-stack: ["Spring Boot",
          "React", "MySQL"],
  available: true,
}`}</code></pre>
                </div>
              </div>
              <div className={styles.avatarBorder} aria-hidden />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
