/* -------------------------- Styles ------------------------------ */
import styles from './PopupMessage.module.css'
/* --------------------------- Hooks ------------------------------ */
import { useContext } from 'react'
/* -------------------------- Context ----------------------------- */
import { GameContext } from '../../../../contexts/game/GameContext'

const PopupMessage = ({ isOption, popupPosition, popupRef }) => {
  // Context
  const { result } = useContext(GameContext)

  return (
    <>
      {/* Popup with success or failure message  */}
      <div
        role={result.isMatch ? 'status' : 'alert'}
        aria-live={result.isMatch ? 'polite' : 'assertive'}
        className={`${styles.popup} ${isOption ? styles.popupOpen : ''} ${result.isMatch === true ? styles.yay : styles.nope}`}
        style={{
          position: 'absolute',
          left: `${popupPosition.x}px`,
          top: `${popupPosition.y}px`,
        }}
        ref={popupRef}>
        {result.isMatch === true ? (
          <p className={styles.message}>You found {result.characterName}! </p>
        ) : result.isMatch === false ? (
          <p className={styles.message}> {result.characterName} is not there</p>
        ) : null}
      </div>
    </>
  )
}

export default PopupMessage
