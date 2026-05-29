import PaperlessBanner from '../PaperlessBanner/PaperlessBanner'
import Marquee from '../Marquee/Marquee'
import styles from './Cb7Hero.module.css'

export default function Cb7Hero() {
  return (
    <div className={styles.wrap}>
      <PaperlessBanner brand="CB7" />
    </div>
  )
}
