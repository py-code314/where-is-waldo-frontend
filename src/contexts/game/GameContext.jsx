import { createContext } from 'react'

/* Context for active game  */
export const GameContext = createContext({
  sessionId: 0,
  isNewScore: false,
  setIsNewScore: () => {},
  leaderBoardRef: null,
  modalRef: null,
  currentRank: 0,
  setCurrentRank: () => {},
})
