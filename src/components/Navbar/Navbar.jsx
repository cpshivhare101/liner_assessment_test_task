import { useEffect, useState } from 'react'
import Button from '../Button/Button'
import styles from './Navbar.module.css'

const LINKS = [
  { label: 'Solutions', hasChevron: true },
  { label: 'Resources', hasChevron: true },
  { label: 'About Us', hasChevron: false },
]

function Chevron() {
  return (
    <svg className={styles.chevron} viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={styles.wrap}>
        <nav className={styles.bar} aria-label="Main">
          <a href="#" className={styles.logo}>N7</a>
          <ul className={styles.links}>
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href="#" className={styles.link}>
                  {l.label}
                  {l.hasChevron && <Chevron />}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="ghostNav" className={styles.cta}>Request Demo</Button>
          <button
            type="button"
            className={`${styles.menuBtn} ${open ? styles.open : ''}`}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </nav>
      </header>
      <div className={`${styles.mobilePanel} ${open ? styles.mobileOpen : ''}`} aria-hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.label} href="#" className={styles.link} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <Button variant="ghostNav" onClick={() => setOpen(false)}>Request Demo</Button>
      </div>
    </>
  )
}
