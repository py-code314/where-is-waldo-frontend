/* --------------------------- Styles ----------------------------- */
import styles from './Homepage.module.css'
/* ------------------------- Components --------------------------- */
import { Outlet } from 'react-router'

/* Component to display homepage */
const Homepage = () => {
  return (
    <>
      <div className={styles.home}>
        <title>Where&apos;s Wally | Home</title>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </>
  )
}

export default Homepage
