/**
 * useGame Hook
 * React hook to interact with game store
 */

import { useGameStore } from '../stores/gameStore'
import { Difficulty } from '../types/game'
import { State } from '../types/state'
import { createMultipleChoiceOptions, getRandomFact } from '../utils/gameLogic'

export function useGame() {
  const game = useGameStore(state => state.game)
  const initializeGame = useGameStore(state => state.initializeGame)
  const submitAnswer = useGameStore(state => state.submitAnswer)
  const useHint = useGameStore(state => state.useHint)
  const skipState = useGameStore(state => state.skipState)
  const nextRound = useGameStore(state => state.nextRound)
  const resetGame = useGameStore(state => state.resetGame)
  const getCurrentRound = useGameStore(state => state.getCurrentRound)
  const getGameProgress = useGameStore(state => state.getGameProgress)
  const isGameComplete = useGameStore(state => state.isGameComplete)

  // Convenience methods
  const startGame = (difficulty: Difficulty) => {
    initializeGame(difficulty)
  }

  const getCurrentState = () => {
    const currentRound = getCurrentRound()
    return currentRound?.state || null
  }

  const getCurrentHint = () => {
    const currentRound = getCurrentRound()
    if (!currentRound) return null
    return getRandomFact(currentRound.state)
  }

  const getMultipleChoiceOptions = () => {
    const currentRound = getCurrentRound()
    if (!currentRound) return []
    return createMultipleChoiceOptions(currentRound.state, game.allStates, 4)
  }

  const answerQuestion = (selectedStateId: string) => {
    submitAnswer(selectedStateId)
    // Auto-advance after a short delay
    setTimeout(() => {
      nextRound()
    }, 1000)
  }

  return {
    // State
    game,
    currentState: getCurrentState(),
    currentRound: getCurrentRound(),
    progress: getGameProgress(),
    isComplete: isGameComplete(),
    score: game.score,

    // Actions
    startGame,
    answerQuestion,
    useHint,
    skipState,
    resetGame,

    // Helpers
    hint: getCurrentHint(),
    options: getMultipleChoiceOptions(),
  }
}
