import styles from './PhoneUI.module.css'

export default function PhoneUI({ variant = 'dashboard' }) {
  return (
    <div className={styles.phone} aria-hidden="true">
      <div className={styles.frame}>
        <div className={styles.notch} />
        <div className={`${styles.screen} ${variant === 'dashboard' ? '' : ''}`}>
          {variant === 'dashboard' && <DashboardScreen />}
          {variant === 'profile' && <ProfileScreen />}
          {variant === 'hero' && <HeroScreen />}
        </div>
      </div>
    </div>
  )
}

function DashboardScreen() {
  return (
    <>
      <div className={styles.header}>
        <span>Money</span>
        <span>🔔</span>
      </div>
      <div className={styles.balance}>$8,295.00 USD</div>
      <div className={styles.chart}>
        {[30, 50, 40, 90, 55, 70, 45, 60, 50, 75, 65, 80].map((h, i) => (
          <div
            key={i}
            className={`${styles.chartBar} ${i === 3 ? styles.chartBarActive : ''}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>Income<strong>$453.00</strong></div>
        <div className={styles.stat}>Spend<strong>$453.00</strong></div>
      </div>
      <div className={styles.activity}>
        <h5>Recent activity</h5>
        <div className={styles.tabs}>
          <span className={styles.tab}>This Day</span>
          <span className={`${styles.tab} ${styles.tabOn}`}>This Week</span>
          <span className={styles.tab}>This Month</span>
        </div>
        <div className={styles.tx}>
          <span className={styles.txIcon}>↗</span>
          <div>
            <div>To Jin - Work</div>
            <div className={styles.label}>12 Jun 2022</div>
          </div>
          <strong>- $59</strong>
        </div>
        <div className={styles.tx}>
          <span className={styles.txIcon}>💰</span>
          <div>
            <div>From Google - Salary</div>
            <div className={styles.label}>12 Jun 2022</div>
          </div>
          <strong style={{ color: '#22c55e' }}>+ $889</strong>
        </div>
      </div>
      <div className={styles.nav}>
        <span className={styles.navActive}>Money</span>
        <span>Card</span>
        <span>Transaction</span>
        <span>Profile</span>
      </div>
    </>
  )
}

function ProfileScreen() {
  return (
    <>
      <p style={{ textAlign: 'center', fontSize: 9, padding: '8px 0 0', color: '#64748b' }}>
        Ambient User Experience
      </p>
      <div className={styles.profile}>
        <div className={styles.profileImg} />
        <h4>Toni Kross</h4>
        <p>tonikross@gmail.com</p>
      </div>
      {['Profile setting', 'Setting', 'Support', 'Sign out'].map((item) => (
        <div key={item} className={styles.menuItem}>
          {item}
          <span>›</span>
        </div>
      ))}
      <div className={styles.nav}>
        <span>Home</span>
        <span>Card</span>
        <span>Transaction</span>
        <span className={styles.navActive}>Profile</span>
      </div>
    </>
  )
}

function HeroScreen() {
  return (
    <div className={styles.heroApp}>
      <div className={styles.userRow}>
        <div className={styles.profileImg} style={{ width: 32, height: 32, margin: 0 }} />
        <span style={{ fontWeight: 600 }}>Toni Kroos</span>
        <span style={{ marginLeft: 'auto' }}>🔔</span>
      </div>
      <div className={styles.heroBalance}>$42,295.00 USD</div>
      <div className={styles.actions}>
        <span className={styles.action}>Fund Transfer</span>
        <span className={styles.action}>Add Money</span>
        <span className={styles.action}>More</span>
      </div>
      <div className={styles.activity}>
        <h5>Recent activity</h5>
        <div className={styles.tabs}>
          <span className={styles.tab}>Today</span>
          <span className={`${styles.tab} ${styles.tabOn}`}>This Week</span>
          <span className={styles.tab}>This Month</span>
        </div>
        <div className={styles.tx}>
          <span className={styles.txIcon}>↗</span>
          <div>To Jin - Work</div>
          <strong>- $59</strong>
        </div>
        <div className={styles.tx}>
          <span className={styles.txIcon}>↓</span>
          <div>From Google - Salary</div>
          <strong style={{ color: '#22c55e' }}>+ $659</strong>
        </div>
      </div>
      <div className={styles.nav}>
        <span className={styles.navActive}>Home</span>
        <span>Card</span>
        <span>Transaction</span>
        <span>Profile</span>
      </div>
    </div>
  )
}
