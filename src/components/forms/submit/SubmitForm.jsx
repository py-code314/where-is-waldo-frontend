/* -------------------- Styles -------------------- */
import styles from './SubmitForm.module.css'
/* ---------------------- Icons ---------------------------------- */
import errorIcon from '../../../assets/icons/icon-error.svg'
/* ---------------------- Hooks ------------------------------ */
import { useCallback, useContext, useEffect, useRef, useState } from 'react'
/* ---------------------- Context ------------------------------ */
import { GameContext } from '../../../contexts/game/GameContext'
/* ---------------------- Components ------------------------------ */
import Button from '../../core/button/Button.jsx'
/* ---------------------- Functions ------------------------------ */
import { validateForm } from '../../../utils/index.js'
/* -------------------- Data -------------------- */
import { ERROR_MESSAGES } from '../../../errors/errorMessages.js'

/* Submit form component */
const SubmitForm = ({ setSubmitErrorMsg }) => {
  // Ref
  const nameInputRef = useRef(null)
  // Context
  const { sessionId, setIsNewScore, leaderBoardRef, modalRef, setCurrentRank } =
    useContext(GameContext)

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const scoreEndpoint = `${baseURL}/sessions/${sessionId}/score`

  // State
  const [formData, setFormData] = useState({ name: '' })
  const [validFormData, setValidFormData] = useState({ name: null })
  const [errorMsgs, setErrorMsgs] = useState({ name: '' })

  useEffect(() => {
    console.log('use effect running')
    // Focus name input
    if (nameInputRef.current) {
      console.log('if condition is true')
      nameInputRef.current.focus()
    }
    
  }, [])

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

            // setCurrentRank(4)
            setCurrentRank(data.currentRank)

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
      leaderBoardRef,
      setSubmitErrorMsg,
      setCurrentRank
    ]
  )
  return (
    <>
      <form className={styles.form} noValidate onSubmit={handleFormSubmit}>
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
    </>
  )
}

export default SubmitForm
