/* --------------------------- Hooks ------------------------------ */
import { createContext } from 'react'

/* Context for active game  */
export const GameContext = createContext({
  // Send this to backend for every character click validation
  sessionId: 0,
  setSessionId: () => {},
  // Update result with data from backend after character validation
  result: {},
  setResult: () => {},
  /* Update this after player submits their score to re-render
   Leaderboard in case they're in Top 10 */
  isNewScore: false,
  setIsNewScore: () => {},
  // To display current rank after player submits their current score
  currentRank: 0,
  setCurrentRank: () => {},
  // Disable image clicks if the game is over
  isActive: false,
  setIsActive: () => {},
  // Show error if game image fails to load
  hasImgError: false,
  setHasImgError: () => {},
  // Display error message on the game page
  errorMsg: '',
  setErrorMsg: () => {},
  leaderBoardRef: null,
  modalRef: null,
})
