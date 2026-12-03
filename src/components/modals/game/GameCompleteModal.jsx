/* ---------------------- Styles ---------------------------------- */
import styles from './GameCompleteModal.module.css'
/* ---------------------- Icons ---------------------------------- */
import closeIcon from '../../../assets/icons/icon-close.svg'
import successIcon from '../../../assets/icons/icon-success.svg'
import errorIcon from '../../../assets/icons/icon-error.svg'
import trophyIcon from '../../../assets/icons/icon-trophy.svg'
import backIcon from '../../../assets/icons/icon-back.svg'
/* ---------------------- Hooks ------------------------------ */
import { useCallback, useContext, useRef, useState } from 'react'
/* ---------------------- Context ------------------------------ */
import { ResultContext } from '../../../contexts/game-scene/ResultContext'
import { GameContext } from '../../../contexts/game/GameContext.jsx'
/* ---------------------- Components ------------------------------ */
import { Link } from 'react-router'
import Button from '../../core/button/Button'
/* ---------------------- Functions ------------------------------ */
import {
  formatDatetime,
  formatDuration,
  validateForm,
} from '../../../utils/index.js'
/* -------------------- Data -------------------- */
import { ERROR_MESSAGES } from '../../../data/errorMessages.js'

const GameCompleteModal = ({ modalRef }) => {
  // Context
  const { sessionId, setIsNewScore, leaderBoardRef } = useContext(GameContext)
  // console.log("🚀 ~ GameCompleteModal ~ sessionId:", sessionId)
  const { result } = useContext(ResultContext)
  const completionTime = Math.floor(result.duration / 1000)
  const nameInputRef = useRef(null)
  // const { setIsNewScore } = useContext(ScoreContext)

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  // const scoreEndpoint = `${baseURL}/sessions/abc/score`
  const scoreEndpoint = `${baseURL}/sessions/${sessionId}/score`

  // Format completionTime and dateTime
  const formattedDuration = formatDuration(completionTime)
  const formattedDatetime = formatDatetime(completionTime)

  // State
  const [formData, setFormData] = useState({ name: '' })
  const [validFormData, setValidFormData] = useState({ name: null })
  const [errorMsgs, setErrorMsgs] = useState({ name: '' })
  const [submitErrorMsg, setSubmitErrorMsg] = useState('')

  /* Handler functions */
  // Close modal when 'Close' button inside the modal is clicked
  const handleCloseModal = useCallback(() => {
    const modal = modalRef.current
    modal.close()
  }, [modalRef])

  const handleNameChange = useCallback(
    (e) => {
      const name = e.target.value
      setFormData((prevFormData) => ({
        ...prevFormData,
        name,
      }))
    },
    [setFormData]
  )

  const handleFormSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      setErrorMsgs('')

      const isValid = validateForm(formData, setValidFormData, setErrorMsgs)
      // const isValid = true

      if (isValid) {
        console.log('name is valid')
        try {
          const response = await fetch(scoreEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
          })
          // console.log('🚀 ~ GameCompleteModal ~ response:', response)

          const data = await response.json()
          console.log('🚀 ~ GameCompleteModal ~ data:', data)

          if (!response.ok) {
            const backendMsg =
              Array.isArray(data?.errors) && data.errors.length > 0
                ? data.errors[0].msg
                : data?.errorCode

            // User friendly error message
            const errorMsg =
              ERROR_MESSAGES[backendMsg] ||
              'An unexpected error occurred. Please try again.'

            setSubmitErrorMsg(errorMsg)

            return
          }

          
          // Close modal if score is successfully submitted
          if (data.success) {
            const modal = modalRef.current
            modal.close()

            /* Changing state so that LeaderBoard component re-renders and the latest game score shows up in the list */
            setIsNewScore(true)

            // Scroll to Leaderboard after successful submission
            leaderBoardRef.current?.scrollIntoView({
              behavior: 'smooth',
            })
          }
        } catch (err) {
          console.error('System or Network Error:', err)

          setSubmitErrorMsg('Something went wrong. Please try again.')
        }
      }
    },
    [
      setErrorMsgs,
      formData,
      setValidFormData,
      scoreEndpoint,
      modalRef,
      setIsNewScore,
      leaderBoardRef
    ]
  )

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
              <form
                className={styles.form}
                noValidate
                onSubmit={handleFormSubmit}>
                {/* Name input */}
                <div className={styles.formControl}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Enter your name
                  </label>
                  <input
                    type="name"
                    name="name"
                    id="name"
                    placeholder="Wally"
                    className={styles.formInput}
                    required
                    value={formData.name}
                    onChange={handleNameChange}
                    ref={nameInputRef}
                  />
                  {validFormData.name === false && (
                    <div className={styles.formError}>
                      <img
                        className={styles.errorIcon}
                        aria-hidden="true"
                        src={errorIcon}
                        alt=""
                        width={14}
                        height={14}
                      />
                      <p
                        className={styles.formErrorMsg}
                        aria-live="polite"
                        id="invalid-name">
                        {errorMsgs.name}
                      </p>
                    </div>
                  )}
                </div>
                {/* Submit button */}
                <Button className="saveBtn" title="Save" type="submit">
                  Save to Leaderboard
                </Button>
              </form>
              <div className={styles.linksContainer}>
                {/* Link to home  */}
                <Link className={styles.homeLink} to={'/home'}>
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
                <Link className={styles.scoresLink}>
                  <img
                    className={styles.trophyIcon}
                    src={trophyIcon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                  Top Scores
                </Link>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default GameCompleteModal
