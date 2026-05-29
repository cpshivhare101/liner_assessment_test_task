import styles from './Footer.module.css'

const LOCATIONS = [
  {
    city: 'London',
    address:
      'Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.',
  },
  {
    city: 'Dubai',
    address:
      'Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates.',
  },
  {
    city: 'London',
    address:
      'Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India.',
  },
]

const SOLUTIONS = [
  'Core Banking CB7',
  'Digital Banking N7',
  'Open Banking',
  'Loan Origination System',
  'Loan Management System',
  'Digital Transformation',
]

const BANKING = [
  'About Us',
  'Solutions',
  'Contact',
  'Company',
  'Careers',
  'Insights',
  'Core Team',
  'Brand Center',
]

const SOCIALS = ['LinkedIn', 'X']

function LinkList({ title, items }) {
  return (
    <div className={styles.col}>
      <h3>{title}</h3>
      <ul className={styles.links}>
        {items.map((item) => (
          <li key={item}>
            <a href="#">
              {item}
              <span className={styles.arrow} aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.logoBig} aria-hidden="true">N7</div>
          <div className={styles.grid}>
            {LOCATIONS.map((loc) => (
              <div key={loc.city + loc.address.slice(0, 20)} className={styles.col}>
                <h3>{loc.city}</h3>
                <p>{loc.address}</p>
              </div>
            ))}
            <LinkList title="Solutions" items={SOLUTIONS} />
            <LinkList title="N7 Banking" items={BANKING} />
            <LinkList title="Our Socials" items={SOCIALS} />
          </div>
        </div>
        <p className={styles.copyright}>
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand]
          — [Registered under the Companies Act 2006 in England and Wales | Number of
          Incorporation 13100992]
        </p>
      </div>
    </footer>
  )
}
