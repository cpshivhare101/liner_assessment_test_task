import Button from '../Button/Button'
import Marquee from '../Marquee/Marquee'
import PaperlessBanner from '../PaperlessBanner/PaperlessBanner'
import iphone1 from '../../assets/iPhone1.png'
import iphone2 from '../../assets/iPhone2.png'
import iphone3 from '../../assets/iPhone3.png'
import graphCurve from '../../assets/graphh.png'
import styles from './DigitalShowcase.module.css'

const COMPLIANCE = [
  'Pre-integrated Security System',
  'Fully Compliant With Regulatory Requirement',
  'Digitally Connected Core',
]

const LEGACY = [
  'Adaptive & Intelligent API monetization',
  'Ambient User Experience',
  'Cloud-native With lower TCO',
]

const BRANCHLESS = [
  'Branchless & Paperless Banking',
  'Digital Transformation Capability',
  'Optimized, Adoptable and Scalable',
]

function CheckList({ items }) {
  return (
    <ul className={`check-list ${styles.checkList}`}>
      {items.map((item) => (
        <li key={item}>
          <span className="icon">✓</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function DigitalShowcase() {
  return (
    <section className={styles.showcase} id="digital-banking">
      <Marquee variant="light" branded />

      <div className={styles.whiteBlock}>
        <span className={styles.watermark} aria-hidden="true">N7</span>

        <div className="container">
          {/* Row 1 — Digital banking out-of-the-box */}

          <div className={`${styles.row} ${styles.rowThree}`}>
            <div className={styles.colText}>
              <h2>Digital banking out-of-the-box</h2>
              <p>
                N7 helps your financial institution improve the client experience,
                automate and optimize procedures.
              </p>
              <div className={styles.ctaRow}>
                <Button variant="gradient" className={styles.demoBtn}>
                  Request Demo
                </Button>
                <br />
                <a href="#" className="learn-link">Learn more →</a>
              </div>
            </div>
            <div className={styles.colPhone}>
              <img src={iphone1} alt="N7 banking app dashboard" className={styles.phone} />
            </div>
            <div className={styles.colText}>
              <h3>Fully compliant with regulatory requirement</h3>
              <p>
                We help you to build a risk management framework and ensure
                regulatory compliance across your digital banking operations.
              </p>
              <CheckList items={COMPLIANCE} />
            </div>
          </div>

          {/* Row 2 — No legacy IT systems */}
          <div className={`${styles.row} ${styles.rowLegacy}`}>
            <div className={styles.colText}></div>
            <div className={`${styles.colPhone} ${styles.phoneRight}`} style={{ minWidth: '300px' }}>
              <div className={styles.colText}>
                <h2>No legacy IT systems</h2>
                <p>
                  Our Digital Banking solution and multilayered approach help
                  financial institutions take advantage of digital transformation
                  by ensuring customer trust and regulatory compliance.
                </p>
                <CheckList items={LEGACY} />
              </div>
              <img src={iphone2} alt="N7 app analytics" className={styles.phone} />
            </div>
          </div>

          {/* Row 3 — No traditional branches */}
          <div className={`${styles.row} ${styles.rowBranches}`}>
            <div className={styles.colPhone}>
              <img src={iphone3} alt="N7 app profile" className={styles.phone} />
            </div>
            <div className={styles.colText}>
              <h2>No traditional branches</h2>
              <p>
                Our Digital Banking out-of-the-box helps you to accelerate
                innovation while reducing risks and optimising operational costs
                for a seamless branchless experience.
              </p>
              <CheckList items={BRANCHLESS} />
            </div>
          </div>

          <PaperlessBanner brand="N7" embedded />
        </div>
      </div>
    </section>
  )
}
