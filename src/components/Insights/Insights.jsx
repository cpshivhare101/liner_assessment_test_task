import Button from '../Button/Button'
import insightFeatured from '../../assets/insight-card-featured.png'
import insightVertical from '../../assets/insight-card-vertical.png'
import styles from './Insights.module.css'

export default function Insights() {
  return (
    <section className={styles.section} id="insights">
      <div className={`container ${styles.grid}`}>
        <div className={styles.left}>
          <h2>Get yourself up-to-speed on all the things happening in fintech</h2>
          <Button variant="outline" className={styles.outline}>Insights</Button>
        </div>
        <div className={styles.cards}>
          <img
            src={insightFeatured}
            alt="How to transition from a traditional to a digital bank"
            className={styles.featuredImg}
          />
          <div className={styles.row}>
            <img
              src={insightVertical}
              alt="How to transition from a traditional to a digital bank"
              className={styles.verticalImg}
            />
            <img
              src={insightVertical}
              alt="How to transition from a traditional to a digital bank"
              className={styles.verticalImg}
            />
          </div>
          <p className={styles.readAll}>
            <a href="#" className="learn-link">Read all insights →</a>
          </p>
        </div>
      </div>
    </section>
  )
}
