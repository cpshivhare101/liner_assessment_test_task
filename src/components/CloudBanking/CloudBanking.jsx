import Button from '../Button/Button'
import amlDashboard from '../../assets/aml-dashboard.png'
import styles from './CloudBanking.module.css'

export default function CloudBanking() {
  return (
    <section className={styles.section}>
      {/* <div className={styles.banner}>Learn more → · Learn more → · Learn more →</div> */}
      <div className="container">
        <span className={styles.watermark} aria-hidden="true">N7</span>
        <div className={styles.grid}>
          <div className={styles.left}>
            <h2>A complete cloud-based core banking.</h2>
            <p>Faster time to market with our cloud-based core banking services</p>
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
            <a href="#" className="learn-link" style={{ display: "inline-block", marginTop: "1.25rem" }}>
              <span style={{ textDecoration: "underline", textUnderlineOffset: "5px" }}>
                Learn
              </span>{" "}
              more →
            </a>
          </div>
          <div className={styles.right}>
            <img
              src={amlDashboard}
              alt="AML Dashboard with charts and transaction reports"
              className={styles.dashboardImg}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
