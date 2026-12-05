/* ---------------------- Styles ---------------------------------- */
import styles from './GameCompleteModal.module.css'
/* ---------------------- Icons ---------------------------------- */
import closeIcon from '../../../assets/icons/icon-close.svg'
import successIcon from '../../../assets/icons/icon-success.svg'
// import errorIcon from '../../../assets/icons/icon-error.svg'
import trophyIcon from '../../../assets/icons/icon-trophy.svg'
import backIcon from '../../../assets/icons/icon-back.svg'
/* ---------------------- Hooks ------------------------------ */
import { useCallback, useContext, useState } from 'react'
/* ---------------------- Context ------------------------------ */
import { ResultContext } from '../../../contexts/game-scene/ResultContext'
import { GameContext } from '../../../contexts/game/GameContext.jsx'
/* ---------------------- Components ------------------------------ */
import { Link } from 'react-router'
import Button from '../../core/button/Button'
import SubmitForm from '../../forms/submit/SubmitForm.jsx'
/* ---------------------- Functions ------------------------------ */
import {
  formatDatetime,
  formatDuration,
} from '../../../utils/index.js'

const GameCompleteModal = () => {
  // Context
  const { modalRef, leaderBoardRef } = useContext(GameContext)
  const { result } = useContext(ResultContext)
  const completionTime = Math.floor(result.duration / 1000)

  // Format completionTime and dateTime
  const formattedDuration = formatDuration(completionTime)
  const formattedDatetime = formatDatetime(completionTime)

  // State
  const [submitErrorMsg, setSubmitErrorMsg] = useState('')

  /* Handler functions */
  // Close modal when 'Close' button inside the modal is clicked
  const handleCloseModal = useCallback(() => {
    const modal = modalRef.current
    modal.close()
  }, [modalRef])

  // Scroll to element
  const scrollToElement = useCallback((elementRef) => {
    elementRef.current?.scrollIntoView({
      behavior: 'smooth'
    })
  }, [])

  const handleTopScoresClick = useCallback(() => {
    handleCloseModal()
    scrollToElement(leaderBoardRef)
  }, [handleCloseModal, scrollToElement, leaderBoardRef])

  return (
    <>
      <dialog className={styles.modal} ref={modalRef}>
        <div className={styles.contentContainer}>
          {/* Close button */}
          <Button
            className="closeBtn"
            title="Close modal"
            onClick={handleCloseModal}>
            <img
              className={styles.closeIcon}
              src={closeIcon}
              alt=""
              width={22}
              height={22}
            />
          </Button>
          <div className={styles.content}>
            <div className={styles.subContent}>
              <img
                className={styles.successIcon}
                src={successIcon}
                alt=""
                width={70}
                height={70}
              />
              <p className={styles.successMsg}>All Characters Found!</p>
            </div>
            <div className={styles.time}>
              <p className={styles.timeText}>Completion Time:</p>
              <time
                className={styles.completionTime}
                dateTime={formattedDatetime}>
                {formattedDuration}
              </time>
            </div>

            {submitErrorMsg && (
              <div className={styles.errorBanner}>
                <p className={styles.errorMsg}>{submitErrorMsg}</p>
              </div>
            )}

            <div className={styles.subContent}>
              <SubmitForm setSubmitErrorMsg={setSubmitErrorMsg} handleCloseModal={handleCloseModal} scrollToElement={scrollToElement} />

              <div className={styles.linksContainer}>
                {/* Link to home  */}
                <Link
                  className={styles.homeLink}
                  to={'/home'}
                  onClick={handleCloseModal}>
                  <img
                    className={styles.backIcon}
                    src={backIcon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                  Home
                </Link>
                {/* Link to top scores  */}
                <Button className="scoresBtn" onClick={handleTopScoresClick}>
                  <img
                    className={styles.trophyIcon}
                    src={trophyIcon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                  Top Scores
                </Button>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default GameCompleteModal
