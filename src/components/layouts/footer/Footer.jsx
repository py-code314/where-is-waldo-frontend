/* ------------------------- Styles ------------------------------- */
import styles from '../footer/Footer.module.css'

const Footer = () => {
  return (
    <>
      <footer className={styles.footer}>
        {/* Footer list */}
        {/* Use multiple <ul>s for easy styling. Plus a <div> can't be
         placed inside <ul> or <li> */}
        <ul className={styles.footerList}>
          <li>
            <ul>
              <li className={styles.footerItem}>Help</li>
              <li className={styles.footerItem}>FAQ</li>
            </ul>
          </li>
          <li>
            <ul>
              <li className={styles.footerItem}>About</li>
              <li className={styles.footerItem}>Contact</li>
            </ul>
          </li>
          <li>
            <ul>
              <li className={styles.footerItem}>Privacy</li>
              <li className={styles.footerItem}>Disclaimer</li>
            </ul>
          </li>
        </ul>

        {/* Divider  */}
        <hr />

        <p className={styles.copyright}>
          <span>&copy; 2026 whereiswally.com. </span>
          <span>All rights reserved.</span>
        </p>
      </footer>
    </>
  )
}

export default Footer
