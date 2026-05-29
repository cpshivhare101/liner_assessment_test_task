import styles from './KycDashboard.module.css'

const FEATURES = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
]

export default function KycDashboard() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.laptop}>
          <div className={styles.screen}>
            <img
              src="/src/assets/graphh.png"
              alt="KYC Dashboard"
              className={styles.dashboardImage}
            />
          </div>
          <div className={styles.base} />
        </div>
        <div className={styles.content}>
          <h2>Run a more efficient, flexible, and digitally connected corebanking system</h2>
          <h3>What you will get:</h3>
          <ul className={styles.features}>
            {FEATURES.map((f) => (
              <li key={f} className={styles.feature}>
                <span className={styles.check}>✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
