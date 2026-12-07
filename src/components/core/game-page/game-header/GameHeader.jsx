/* -------------------- Styles -------------------- */
import styles from './GameHeader.module.css'
/* -------------------- Components -------------------- */
import StopWatch from '../stopwatch/StopWatch'

const GameHeader = ({ title, description, difficulty }) => {

  return (
    <>
      <div className={styles.gameHeader}>
        {/* Top bar with all Header info  */}

        {/* Title and instructions  */}
        {/* Add ids for 'aria-labelledby' */}
        <div className={styles.gameInfo}>
          <h2 id="title" className={styles.title}>
            {title}
          </h2>
          <p id="description" className={styles.description}>
            {description}
          </p>
          {/* <p id="instructions" className={styles.instructions}>
            {instructions}
          </p> */}
        </div>
        <div className={styles.gameStats}>
          <div className={styles.difficulty}>
            <p className={styles.label}>Difficulty</p>
            <p className={styles.level}>
              <strong>{difficulty.toLowerCase()}</strong>
            </p>
          </div>

          <StopWatch />
        </div>
      </div>
    </>
  )
}

export default GameHeader
