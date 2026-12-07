/* -------------------- Styles -------------------- */
import styles from './LeaderBoard.module.css'
/* -------------------- Loaders -------------------- */
import bouncingCircles from '../../../../assets/loaders/bouncing-circles.svg'
/* ------------------------- Hooks -------------------------------- */
import { useContext } from 'react'
import { useParams } from 'react-router'
import { useFetchData } from '../../../../hooks/useFetchData'
/* -------------------- Context -------------------- */
import { GameContext } from '../../../../contexts/game/GameContext'
/* -------------------- Components -------------------- */
import ErrorMessage from '../../error/ErrorMessage'
import Loader from '../../loader/Loader'
/* ------------------------- Functions -------------------------------- */
import { format } from 'date-fns'
import { formatDuration } from '../../../../utils'

const LeaderBoard = () => {
  let { sceneId } = useParams()
  sceneId = Number(sceneId)

  // Context
  const { isNewScore, leaderBoardRef } = useContext(GameContext)

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const leaderBoardEndpoint = `${baseURL}/scenes/${sceneId}/leaderboard`

  // Get scenes data
  let { data, isLoading, error } = useFetchData(leaderBoardEndpoint, {
    isNewScore,
  })
  // console.log("🚀 ~ LeaderBoard ~ error:", error)
  // console.log('🚀 ~ LeaderBoard ~ data:', data)

  return (
    <>
      <div className={styles.leaderboard} ref={leaderBoardRef}>
        <h2 className={styles.sectionTitle}>Leaderboard</h2>

        {/* Show loading spinner while fetching the data */}
        {isLoading && (
          <Loader
            className="loader"
            imgClassName="bouncingCircles"
            src={bouncingCircles}
            width={70}
            height={70}
          />
        )}

        {/* Show error message if data fetch fails */}
        {error && <ErrorMessage error={error} />}

        {data?.rankedTopScores.length > 0 ? (
          <table className={styles.table}>
            <caption>Top 10 Scores of the Game</caption>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Time</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.rankedTopScores.map((topScore) => (
                <tr key={topScore.id} className={styles.row}>
                  <td className={styles.rank}>{topScore.rank}</td>
                  <td>{topScore.player?.name}</td>
                  <td>
                    {formatDuration(Math.floor(topScore.duration / 1000))}
                  </td>
                  <td>{format(new Date(topScore.createdAt), 'MM/dd/yyyy')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className={styles.leaderboardText}>
            No scores to show yet. Start playing to add to the Leaderboard.
          </p>
        )}
      </div>
    </>
  )
}

export default LeaderBoard
