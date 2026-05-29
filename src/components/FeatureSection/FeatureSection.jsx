import PhoneUI from '../PhoneUI/PhoneUI'
import styles from './FeatureSection.module.css'

export default function FeatureSection({
  variant = 'two-col',
  reverse = false,
  light = true,
  watermark = false,
  curve = false,
  title,
  text,
  checklist = [],
  phoneVariant = 'dashboard',
  children,
}) {
  return (
    <section
      className={`${styles.section} ${light ? styles.light : ''} ${curve ? styles.bgCurve : ''} ${reverse ? styles.reverse : ''}`}
    >
      {watermark && <span className={styles.watermark} aria-hidden="true">N7</span>}
      <div className="container">
        {variant === 'three-col' ? (
          <div className={styles.threeCol}>{children}</div>
        ) : (
          <div className={styles.grid}>
            {!reverse && (
              <div className={styles.visual}>
                <PhoneUI variant={phoneVariant} />
              </div>
            )}
            <div className={styles.content}>
              <h2>{title}</h2>
              {text && <p>{text}</p>}
              {checklist.length > 0 && (
                <ul className="check-list">
                  {checklist.map((item) => (
                    <li key={item}>
                      <span className="icon">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {children}
            </div>
            {reverse && (
              <div className={styles.visual}>
                <PhoneUI variant={phoneVariant} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
