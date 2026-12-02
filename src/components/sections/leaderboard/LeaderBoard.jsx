/* -------------------- Styles -------------------- */
import styles from './Leaderboard.module.css'
/* ------------------------- Hooks -------------------------------- */
// import { useEffect, useState, useRef, useCallback, useContext } from 'react'
import { useParams } from 'react-router'
import { useFetchData } from '../../../hooks/useFetchData'
/* -------------------- Components -------------------- */
import ErrorMessage from '../../core/error/ErrorMessage'
/* ------------------------- Functions -------------------------------- */
import { format } from 'date-fns'
import { formatDuration } from '../../../utils'

// TODO: Rerender this component when form is submitted
const LeaderBoard = () => {
  let { sceneId } = useParams()
  sceneId = Number(sceneId)

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const leaderBoardEndpoint = `${baseURL}/scenes/${sceneId}/leaderboard`

  // Get scenes data
  let { data, isLoading, error } = useFetchData(leaderBoardEndpoint)
  // console.log("🚀 ~ LeaderBoard ~ error:", error)
  // console.log('🚀 ~ LeaderBoard ~ data:', data)

  // Show loading spinner while fetching the data
  if (isLoading)
    return (
      <div className={styles.gamePage}>
        {/* <Loader
          className="loader"
          imgClassName="bouncingCircles"
          src={bouncingCircles}
          width={70}
          height={70}
        /> */}
        Loading...
      </div>
    )

  // Show error message upon failure to fetch the data
  if (error)
    return (
      <div className={styles.gamePage}>
        <ErrorMessage error={error} />
      </div>
    )

  const { rankedTopScores } = data
  // console.log("🚀 ~ LeaderBoard ~ rankedTopScores:", rankedTopScores)

  return (
    <>
      <div>
        <h2>Leaderboard</h2>
        {rankedTopScores.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Time</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {rankedTopScores.map((topScore) => (
                <tr key={topScore.id}>
                  <td>{topScore.rank}</td>
                  <td>{topScore.player?.name}</td>
                  {/* <td>{topScore.duration}</td> */}
                  <td>
                    {formatDuration(Math.floor(topScore.duration / 1000))}
                  </td>
                  <td>{format(new Date(topScore.createdAt), 'MM/dd/yyyy')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default LeaderBoard
