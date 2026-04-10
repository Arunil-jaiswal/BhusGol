/**
 * Zustand Game Store
 * Single source of truth for game state
 */

import { create } from 'zustand'
import { Game, GameState as GameStateType, Difficulty } from '../types/game'
import { State } from '../types/state'
import {
  createGameRound,
  validateAnswer,
  calculateGameScore,
  getRandomFact,
} from '../utils/gameLogic'
import { loadAllStates, getStateById } from '../utils/stateLoader'

const initialGameState: Game = {
  status: 'idle',
  difficulty: 'easy',
  currentRoundIndex: 0,
  rounds: [],
  score: {
    correct: 0,
    total: 0,
    hintsUsed: 0,
    points: 0,
  },
  allStates: [],
  gameStartTime: null,
  gameTotalTime: 0,
}

export const useGameStore = create<GameStateType>((set, get) => ({
  game: initialGameState,

  /**
   * Initialize a new game
   */
  initializeGame: async (difficulty: Difficulty) => {
    const states = await loadAllStates()
    const rounds = createGameRound(states, difficulty)

    set({
      game: {
        status: 'playing',
        difficulty,
        currentRoundIndex: 0,
        rounds,
        score: {
          correct: 0,
          total: rounds.length,
          hintsUsed: 0,
          points: 0,
        },
        allStates: states,
        gameStartTime: Date.now(),
        gameTotalTime: 0,
      },
    })
  },

  /**
   * Submit an answer for the current round
   */
  submitAnswer: (selectedStateId: string) => {
    const { game } = get()

    if (game.status !== 'playing' || game.currentRoundIndex >= game.rounds.length) {
      return
    }

    const currentRound = game.rounds[game.currentRoundIndex]
    const isCorrect = validateAnswer(currentRound.stateId, selectedStateId)

    // Update the current round
    const updatedRounds = [...game.rounds]
    updatedRounds[game.currentRoundIndex] = {
      ...currentRound,
      answered: true,
      correct: isCorrect,
      selectedAnswerId: selectedStateId,
    }

    // Calculate new score
    const newScore = calculateGameScore(updatedRounds)

    set({
      game: {
        ...game,
        rounds: updatedRounds,
        score: newScore,
      },
    })
  },

  /**
   * Use hint for current round (1 per state)
   */
  useHint: () => {
    const { game } = get()

    if (game.status !== 'playing' || game.currentRoundIndex >= game.rounds.length) {
      return
    }

    const currentRound = game.rounds[game.currentRoundIndex]

    if (currentRound.usedHint) {
      console.warn('Hint already used for this state')
      return
    }

    const updatedRounds = [...game.rounds]
    updatedRounds[game.currentRoundIndex] = {
      ...currentRound,
      usedHint: true,
    }

    set({
      game: {
        ...game,
        rounds: updatedRounds,
      },
    })
  },

  /**
   * Skip current state without answering
   */
  skipState: () => {
    const { game } = get()

    if (game.status !== 'playing' || game.currentRoundIndex >= game.rounds.length) {
      return
    }

    // Mark as skipped (not answered, not correct)
    const updatedRounds = [...game.rounds]
    updatedRounds[game.currentRoundIndex] = {
      ...updatedRounds[game.currentRoundIndex],
      answered: true,
      correct: false,
    }

    const newScore = calculateGameScore(updatedRounds)

    set({
      game: {
        ...game,
        rounds: updatedRounds,
        score: newScore,
      },
    })

    // Auto-advance to next round
    get().nextRound()
  },

  /**
   * Move to next round
   */
  nextRound: () => {
    const { game } = get()

    const nextIndex = game.currentRoundIndex + 1

    if (nextIndex >= game.rounds.length) {
      // Game is complete - calculate total time
      const totalSeconds = game.gameStartTime
        ? Math.floor((Date.now() - game.gameStartTime) / 1000)
        : 0

      set({
        game: {
          ...game,
          status: 'completed',
          gameTotalTime: totalSeconds,
        },
      })
    } else {
      set({
        game: {
          ...game,
          currentRoundIndex: nextIndex,
        },
      })
    }
  },

  /**
   * Reset game to initial state
   */
  resetGame: () => {
    set({ game: initialGameState })
  },

  /**
   * Get current round
   */
  getCurrentRound: () => {
    const { game } = get()
    if (game.currentRoundIndex < game.rounds.length) {
      return game.rounds[game.currentRoundIndex]
    }
    return null
  },

  /**
   * Get game progress
   */
  getGameProgress: () => {
    const { game } = get()
    return {
      current: game.currentRoundIndex + 1,
      total: game.rounds.length,
    }
  },

  /**
   * Check if game is complete
   */
  isGameComplete: () => {
    const { game } = get()
    return game.status === 'completed'
  },
}))
