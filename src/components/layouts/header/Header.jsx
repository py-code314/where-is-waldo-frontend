/* -------------------------- Styles ------------------------------ */
import styles from './Header.module.css'
/* -------------------------- Images ------------------------------ */
import wallyImg from '../../../assets/images/wally-waving.webp'
/* ------------------------- Components --------------------------- */
import Navbar from '../navbar/Navbar'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        {/* Logo  */}
        <img
          className={styles.wallyImg}
          src={wallyImg}
          alt=""
          width={70}
          height={50}
        />

        {/* Title */}
        <h1 className={styles.title}>
          <span className={styles.titlePrefix}>where is</span>{' '}
          <span className={styles.titleMain}>Wally</span>
        </h1>
      </div>

      <Navbar />
    </header>
  )
}

export default Header
