import Button from '../Button/Button'
import PhoneUI from '../PhoneUI/PhoneUI'
import styles from './DigitalBanking.module.css'

const CHECKS = [
  'Pre-integrated Security System',
  'Fully Compliant With Regulatory Requirement',
  'Digitally Connected Core',
]

export default function DigitalBanking() {
  return (
    <section className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">N7</span>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <h2>Digital banking out-of-the-box</h2>
          <p>
            N7 helps your financial institution improve the client experience,
            automate and optimize procedures.
          </p>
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
          <br />
          <a href="#" className={`learn-link ${styles.learn}`}>Learn more →</a>
        </div>
        <div className={styles.colCenter}>
          <PhoneUI variant="hero" />
        </div>
        <div className={styles.col}>
          <h3>Fully compliant with regulatory requirement</h3>
          <p>
            We help you to build a risk management framework and ensure
            regulatory compliance across your digital banking operations.
          </p>
          <ul className="check-list">
            {CHECKS.map((item) => (
              <li key={item}>
                <span className="icon">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
