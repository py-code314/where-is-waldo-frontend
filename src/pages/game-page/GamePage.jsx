/* -------------------- Styles -------------------- */
import styles from './GamePage.module.css'
/* -------------------- Loaders -------------------- */
import bouncingCircles from '../../assets/loaders/bouncing-circles.svg'
/* ------------------------- Hooks -------------------------------- */
import { useEffect, useState, useRef, useCallback } from 'react'
import { useParams } from 'react-router'
import { useFetchData } from '../../hooks/useFetchData'
/* -------------------- Context -------------------- */
import { SceneDataContext } from '../../contexts/game-scene/SceneDataContext'
import { GameContext } from '../../contexts/game/GameContext'
/* -------------------- Components -------------------- */
import Button from '../../components/core/button/Button'
import GameHeader from '../../components/core/game-page/game-header/GameHeader'
import GameScene from '../../components/core/game-page/game-scene/GameScene'
import CharactersList from '../../components/core/game-page/characters/CharactersList'
import Loader from '../../components/core/loader/Loader'
import ErrorMessage from '../../components/core/error/ErrorMessage'
import HowToPlay from '../../components/core/game-page/how-to/HowToPlay'
import LeaderBoard from '../../components/core/game-page/leaderboard/LeaderBoard'
import GameCompleteModal from '../../components/modals/game/GameCompleteModal'
/* -------------------- Data -------------------- */
import { ERROR_MESSAGES } from '../../errors/errorMessages'

const GamePage = () => {
  let { sceneId } = useParams()
  sceneId = Number(sceneId)
  const howToRef = useRef(null)
  const modalRef = useRef(null)
  const leaderBoardRef = useRef(null)

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const apiEndpoint = `${baseURL}/scenes/${sceneId}`
  const sessionEndpoint = `${baseURL}/sessions`

  // Get scene data
  const { data, isLoading, error } = useFetchData(apiEndpoint)

  // State
  const [isActive, setIsActive] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [hasImgError, setHasImgError] = useState(false)

  const [result, setResult] = useState({
    isMatch: false,
    characterId: 0,
    characterName: '',
    foundCharacters: [],
    isGameOver: false,
    duration: 0,
  })
  const [sessionId, setSessionId] = useState(0)
  const [isNewScore, setIsNewScore] = useState(false)
  const [currentRank, setCurrentRank] = useState(0)

  // Show and close modal based on result from backend
  useEffect(() => {
    const modal = modalRef.current
    if (!modal) return

    if (result.isGameOver) {
      modal.showModal()
    } else {
      modal.close()
    }
  }, [result.isGameOver])

  // Send scene id to backend
  useEffect(() => {
    const fetchSessionData = async () => {
      try {
        const response = await fetch(sessionEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sceneId }),
        })
        // console.log('🚀 ~ fetchSessionData ~ response:', response)

        const data = await response.json()
        // console.log('🚀 ~ fetchSessionData ~ data:', data)
        if (!response.ok) {
          const backendMsg =
            Array.isArray(data?.errors) && data.errors.length > 0
              ? data.errors[0].msg
              : data?.errorCode
          // console.log('🚀 ~ fetchSessionData ~ backendMsg:', backendMsg)
          // User friendly error message
          let errorMsg =
            ERROR_MESSAGES[backendMsg] ||
            'An unexpected error occurred. Please try again.'

          setErrorMsg(errorMsg)

          return
        }

        setSessionId(data.sessionData.id)
        if (data.sessionData.status === 'ACTIVE') {
          setIsActive(true)
        }
      } catch (err) {
        console.error(err)

        setErrorMsg('Something went wrong. Please try again.')
      }
      // finally {
      // }
    }
    fetchSessionData()
  }, [sceneId, sessionEndpoint, setSessionId])

  // Function to handle jump link (button?)
  const handleClick = useCallback(() => {
    howToRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }, [howToRef])

  // Show loading spinner while fetching the data
  if (isLoading)
    return (
      <div className={styles.gamePage}>
        <Loader
          className="loader"
          imgClassName="bouncingCircles"
          src={bouncingCircles}
          width={70}
          height={70}
        />
      </div>
    )

  // Show error message upon failure to fetch the data
  if (error)
    return (
      <div className={styles.gamePage}>
        <ErrorMessage error={error} />
      </div>
    )

  // Data
  const { scene } = data
  // console.log('🚀 ~ GamePage ~ scene:', scene)
  const { title, difficulty, imageUrl, imageAlt, characters } = scene
  // console.log('🚀 ~ GamePage ~ characters:', characters)
  const sceneCharacters = characters.map((character) => character.character)
  const characterNames = sceneCharacters.map(
    (sceneCharacter) => sceneCharacter.name
  )

  return (
    <>
      <div className={styles.gamePage}>
        <title>Where&apos;s Wally | Scene</title>
        <GameContext value={{ isActive, hasImgError, result }}>
          <GameHeader
            title={title}
            characterNames={characterNames}
            difficulty={difficulty}
          />
          <CharactersList characters={characters} />
        </GameContext>

        {errorMsg && (
          <div className={styles.errorBanner}>
            <p className={styles.errorMsg}>{errorMsg}</p>
          </div>
        )}

        <div className={styles.gameSceneContainer}>
          <Button className="howToBtn" onClick={handleClick}>
            <span className={styles.thinkingEmoji}>🤔</span>How to Play?
          </Button>
          <SceneDataContext
            value={{ sceneId, imageUrl, imageAlt, sceneCharacters }}>
            <GameContext
              value={{
                isActive,
                setIsActive,
                hasImgError,
                setHasImgError,
                result,
                setResult,
                sessionId,
                setErrorMsg,
              }}>
              {/* Game image  */}

              <GameScene />
            </GameContext>
          </SceneDataContext>
        </div>

        <HowToPlay howToRef={howToRef} />

        {currentRank > 0 && (
          <div className={styles.currentRank}>
            {currentRank <= 10 ? (
              <p>
                Your rank is <span>{currentRank}</span>. Congrats on making the
                Leaderboard.
              </p>
            ) : (
              <p>
                Your rank is <span>{currentRank}</span> and you did not make the
                Leaderboard. Better luck next time.
              </p>
            )}
          </div>
        )}

        <GameContext value={{ isNewScore, leaderBoardRef }}>
          <LeaderBoard />
        </GameContext>
      </div>

      {result.isGameOver && (
        <GameContext
          value={{
            sessionId,
            setIsNewScore,
            leaderBoardRef,
            modalRef,
            setCurrentRank,
            result,
            isNewScore,
          }}>
          {/* Game over modal  */}
          <GameCompleteModal />
        </GameContext>
      )}
    </>
  )
}

export default GamePage
