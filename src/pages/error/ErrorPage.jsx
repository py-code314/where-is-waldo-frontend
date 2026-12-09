/* ------------------------ Styles -------------------------------- */
import styles from './ErrorPage.module.css'
/* ----------------------- Components ----------------------------- */
import { Link } from 'react-router'

/* Display error page */
const ErrorPage = () => {
  return (
    <>
      <div className={styles.errorPage}>
        <title>Where&apos;s Wally | Error</title>

        <div className={styles.errorContainer}>
          {/* Error message  */}
          <p className={styles.errorMsg}>
            I&apos;m afraid Wally is lost forever on this page.
          </p>

          {/* Link back to home  */}
          <Link className={styles.homeLink} to={'/home'}>
            I give up!
          </Link>
        </div>
      </div>
    </>
  )
}

export default ErrorPage
