import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <span className={styles.logo}>{'<NS />'}</span>
          <div className={styles.links}>
            {[
              { label: 'GitHub', href: 'https://github.com/Niveka1998' },
              { label: 'LinkedIn', href: 'www.linkedin.com/in/niveka-perera-a76901373' },
              { label: 'Email', href: 'mailto:pereraniveka@gmail.com' },
            ].map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className={styles.link}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>
            Designed & built by{' '}
            <span className={styles.highlight}>Niveka Perera</span>
          </p>
          <p className={styles.copy}>© {year} · All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
