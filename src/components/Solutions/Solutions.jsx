import Button from '../Button/Button'
import styles from './Solutions.module.css'
import bankingImg from '../../assets/vector.png';
import digitalImg from '../../assets/vector1.png';
import openImg from '../../assets/vector2.png';
import loanOriginationImg from '../../assets/vector3.png';
import loanManagementImg from '../../assets/vector4.png';


const SOLUTIONS = [
  {
    image: loanManagementImg,
    title: 'Core Banking CB7',
    text: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    image: bankingImg,
    title: 'Digital Banking N7',
    text: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    image: loanOriginationImg,
    title: 'Open Banking',
    text: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    image: digitalImg,
    title: 'Loan Origination System',
    nbfc: true,
    text: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    image: openImg,
    title: 'Loan Management System',
    nbfc: true,
    text: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
]


export default function Solutions() {
  return (
    <section className={styles.section} id="solutions">
      <div className={`container ${styles.grid}`}>
        <div className={styles.left}>
          <h2>All of our solutions are tailor-made to your needs</h2>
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
        </div>
        <div className={styles.cards}>
          {SOLUTIONS.map((s) => (
            <article key={s.title} className={styles.card}>
              <div className={styles.cardHead}>
                <img
                  src={s.image}
                  alt={s.title}
                  className={styles.cardIcon}
                />
                {s.nbfc && <span className={styles.nbfc}>NBFC</span>}
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href="#" className="learn-link"><span style={{ textDecoration: "underline", textUnderlineOffset: "5px" }}>
                Learn
              </span>{" "} more →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
