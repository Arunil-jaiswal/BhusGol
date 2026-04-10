/**
 * Game Type Definitions
 * Core types for game state and logic
 */

import { State } from './state'

export type Difficulty = 'easy' | 'hard'

export interface Round {
  stateId: string
  state: State
  answered: boolean
  correct: boolean
  usedHint: boolean
  selectedAnswerId?: string
}

export interface GameScore {
  correct: number
  total: number
  hintsUsed: number
  points: number
}

export type GameStatus = 'idle' | 'playing' | 'completed'

export interface Game {
  status: GameStatus
  difficulty: Difficulty
  currentRoundIndex: number
  rounds: Round[]
  score: GameScore
  allStates: State[]
  gameStartTime: number | null
  gameTotalTime: number
}

export interface GameState {
  game: Game
  // Actions
  initializeGame: (difficulty: Difficulty) => void
  submitAnswer: (stateId: string) => void
  useHint: () => void
  skipState: () => void
  resetGame: () => void
  nextRound: () => void
  // Getters
  getCurrentRound: () => Round | null
  getGameProgress: () => { current: number; total: number }
  isGameComplete: () => boolean
}
