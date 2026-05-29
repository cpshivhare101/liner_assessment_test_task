import { useState } from 'react'
import Button from '../Button/Button'
import caseStudyArt from '../../assets/case-study-art.png'
import styles from './CaseStudies.module.css'

const SLIDES = [
  {
    title: 'How we help brand reach out to more people',
    brand: 'Zoomerr',
  },
  {
    title: 'Scaling digital onboarding for enterprise banks',
    brand: 'SmartFinder',
  },
  {
    title: 'Modernizing core systems with cloud-native CB7',
    brand: 'ArtVenue',
  },
]

export default function CaseStudies() {
  const [active, setActive] = useState(0)
  const slide = SLIDES[active]

  return (
    <section className={styles.section} id="case-studies">
      <div className="container">
        <h2 className={styles.title}>Our Case Studies</h2>

        <div className={styles.carouselWrap}>
          <div className={`${styles.ghostCard} ${styles.ghostLeft}`} aria-hidden="true" />
          <div className={`${styles.ghostCard} ${styles.ghostRight}`} aria-hidden="true" />

          <article className={styles.card}>
            <div className={styles.art}>
              <img
                src={caseStudyArt}
                alt=""
                className={styles.artImg}
              />
            </div>
            <div className={styles.body}>
              <span className={styles.tag}>Getting started</span>
              <h3>{slide.title}</h3>
              <div className={styles.brand}>
                <span className={styles.brandIcon} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                {slide.brand}
              </div>
              <Button variant="outline" className={styles.readBtn}>
                Read more
              </Button>
            </div>
          </article>
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.carouselControls}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous slide"
              onClick={() =>
                setActive((a) => (a - 1 + SLIDES.length) % SLIDES.length)
              }
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3L5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className={styles.dots}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next slide"
              onClick={() => setActive((a) => (a + 1) % SLIDES.length)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <a href="#" className={styles.viewAll}>
            View all
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
