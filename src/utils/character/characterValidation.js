/* -------------------------- Data -------------------------------- */
import { ERROR_MESSAGES } from '../../errors/errorMessages'

export const validateCharacterClick = async (
  characterId,
  sceneId,
  clickCoords,
  setErrorMsg,
  setIsActive,
  sessionId
) => {
  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const verifyEndPoint = `${baseURL}/sessions/verify`

  // Get coordinates from state
  const xCoord = clickCoords.x
  const yCoord = clickCoords.y

  const clickData = {
    sceneId,
    characterId,
    clickX: xCoord,
    clickY: yCoord,
    sessionId,
  }

  try {
    // Send click data to backend for validation
    const response = await fetch(verifyEndPoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clickData),
    })

    const data = await response.json()

    if (!response.ok) {
      const isInvalidClickData =
        Array.isArray(data?.errors) && data.errors.length > 0
      const backendMsg = isInvalidClickData ? 'Bad Input' : data?.errorCode

      // Show user friendly error message
      let errorMsg =
        ERROR_MESSAGES[backendMsg] ||
        'An unexpected error occurred. Please try again.'

      /* Show error message if input backend validation fails. 
      Don't stop game play, allow player to continue playing */
      setErrorMsg(errorMsg)

      /* Stop game play (disable image clicks) if there are any critical backend errors  */
      if (!isInvalidClickData) {
        setIsActive(false)
      }

      return
    }

    return data
  } catch (err) {
    console.error('System or Network Error:', err)

    setErrorMsg('Something went wrong. Please try again.')
  }
}
