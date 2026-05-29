import Button from '../Button/Button'
import heroWoman from '../../assets/hero-woman.png'
import cardActivity from '../../assets/card-activity.png'
import cardBalance from '../../assets/card-toni.png'
import styles from './Hero.module.css'

const TRUSTED = ['SHELLS', 'SmartFinder', 'Zoomerr', 'ArtVenue', 'kontrastr', 'WAVESVARIATION']

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div>
          <h1 className={styles.title}>
            The new foundation of modern banking
          </h1>
          <p className={styles.subtitle}>
            We drive innovation and growth, provide seamless customer experience
            and operational excellence.
          </p>
          <div className={styles.actions}>
            <Button
              variant="gradient"
              style={{
                background: "linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)",
                color: "#fff",
                border: "none",
              }}
            >
              Request Demo
            </Button>
            <Button variant="outline">Contact Us</Button>
          </div>
          <div className={styles.trusted}>
            <p className={styles.trustedLabel}>Trusted By:</p>
            <div className={styles.logos}>
              {TRUSTED.map((name) => (
                <span key={name} className={styles.logoItem}>{name}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.photoWrap}>
            <img
              src={heroWoman}
              alt="Woman using smartphone and laptop for banking"
              className={styles.photo}
              width={362.64}
              height={300.71}
            />
          </div>
          <img
            src={cardActivity}
            alt="Recent activity"
            className={`${styles.cardImg} ${styles.cardActivity}`}
          />
          <img
            src={cardBalance}
            alt="Account balance and quick actions"
            className={`${styles.cardImg} ${styles.cardBalance}`}
          />
        </div>
      </div>
    </section>
  )
}
