import Button from '../Button/Button'
import paperlessBg from '../../assets/paperless-bg.png'
import styles from './PaperlessBanner.module.css'

export default function PaperlessBanner({ brand = 'N7', embedded = false }) {
  return (
    <section className={embedded ? styles.sectionEmbedded : styles.section}>
      <div className="container">
        <div className={styles.card}>
          <img
            src={paperlessBg}
            alt=""
            className={styles.bgImage}
            aria-hidden="true"
          />
          <div className={styles.overlay} aria-hidden="true" />
          <div className={styles.content}>
            <div className={styles.text}>
              <h2>Take the full advantage of going paper-less now.</h2>
              <p>
                {brand} helps your financial institution improve the client
                experience, automate and optimize procedures, simplify banking
                operations
              </p>
            </div>
            <div className={styles.actions}>
              <Button variant="outline">Contact Us</Button>
              <Button variant="gradient" className={styles.demoBtn}>
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
