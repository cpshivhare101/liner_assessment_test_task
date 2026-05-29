import styles from './Marquee.module.css'

const LIGHT_ITEMS = [
  { text: 'N7', blue: true },
  { type: 'star' },
  { text: 'Say', bold: false },
  { type: 'wave' },
  { text: 'to the new way of banking', bold: false },
  { type: 'star' },
  { text: 'CB7', blue: true },
  { type: 'star' },
  { text: 'Say', bold: false },
]

const DARK_ITEMS = [
  { type: 'star' },
  { text: 'Say', bold: false },
  { type: 'wave' },
  { text: 'to the new way of banking', bold: false },
  { type: 'star' },
  { text: 'CB7', blue: true, bold: true },
  { type: 'star' },
  { text: 'Say', bold: false },
]

function Segment({ items, repeat = false }) {
  return (
    <>
      {items.map((item, i) => {
        if (item.type === 'star') {
          return (
            <span key={`${repeat}-s${i}`} className={styles.star} aria-hidden="true">
              ✦
            </span>
          )
        }
        if (item.type === 'wave') {
          return (
            <span key={`${repeat}-w${i}`} className={styles.wave} aria-hidden="true">
              👋
            </span>
          )
        }
        return (
          <span
            key={`${repeat}-t${i}`}
            className={`${styles.word} ${item.bold ? styles.bold : ''} ${item.blue ? styles.blue : ''}`}
          >
            {item.text}
          </span>
        )
      })}
    </>
  )
}

export default function Marquee({ variant = 'light', branded = false }) {
  const items = branded && variant === 'light' ? LIGHT_ITEMS : DARK_ITEMS

  return (
    <div className={`${styles.track} ${styles[variant]}`} aria-hidden="true">
      <div className={styles.inner}>
        <Segment items={items} />
        <Segment items={items} repeat="1" />
        <Segment items={items} repeat="2" />
        <Segment items={items} repeat="3" />
      </div>
    </div>
  )
}
