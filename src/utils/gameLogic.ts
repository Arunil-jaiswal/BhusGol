/**
 * Core Game Logic
 * Handles game rules: round selection, validation, scoring
 */

import { State } from '../types/state'
import { Round, GameScore, Difficulty } from '../types/game'
import { selectRandomStates, getStateById, filterByDifficulty } from './stateLoader'

/**
 * Create a new game round (10 states for this round)
 * Note: Easy mode only has 8 easy states, so we mix 8 easy + 2 hard
 */
export function createGameRound(
  allStates: State[],
  difficulty: Difficulty
): Round[] {
  let selectedStates: State[]

  if (difficulty === 'easy') {
    // Easy mode: 8 easy states + 2 hard states = 10 total
    const easyStates = filterByDifficulty(allStates, 'easy')
    const hardStates = filterByDifficulty(allStates, 'hard')
    
    const selected8Easy = selectRandomStates(easyStates, 8)
    const selected2Hard = selectRandomStates(hardStates, 2)
    
    selectedStates = [...selected8Easy, ...selected2Hard]
      .sort(() => Math.random() - 0.5) // Shuffle mixed list
  } else {
    // Hard mode: 10 hard states
    const filteredStates = filterByDifficulty(allStates, difficulty)
    selectedStates = selectRandomStates(filteredStates, 10)
  }

  return selectedStates.map(state => ({
    stateId: state.id,
    state,
    answered: false,
    correct: false,
    usedHint: false,
    selectedAnswerId: undefined,
  }))
}

/**
 * Validate if an answer is correct
 * Returns true if selectedStateId matches the expectedStateId
 */
export function validateAnswer(
  expectedStateId: string,
  selectedStateId: string
): boolean {
  return expectedStateId === selectedStateId
}

/**
 * Calculate score for a single answer
 * - Correct answer without hint: 1 point
 * - Correct answer with hint used: 0.5 point
 * - Incorrect answer: 0 points
 */
export function calculateAnswerScore(
  isCorrect: boolean,
  usedHint: boolean
): number {
  if (!isCorrect) return 0
  return usedHint ? 0.5 : 1
}

/**
 * Calculate total game score from all rounds
 */
export function calculateGameScore(rounds: Round[]): GameScore {
  let correct = 0
  let points = 0
  let hintsUsed = 0

  rounds.forEach(round => {
    if (round.answered) {
      if (round.correct) correct++
      points += calculateAnswerScore(round.correct, round.usedHint)
      if (round.usedHint) hintsUsed++
    }
  })

  return {
    correct,
    total: rounds.length,
    hintsUsed,
    points,
  }
}

/**
 * Create options for a question (correct state + 3 random others)
 */
export function createMultipleChoiceOptions(
  correctState: State,
  allStates: State[],
  optionCount: number = 4
): State[] {
  // Filter out the correct state
  const otherStates = allStates.filter(s => s.id !== correctState.id)
  
  // Randomly select other options
  const selectedOthers = otherStates
    .sort(() => Math.random() - 0.5)
    .slice(0, optionCount - 1)

  // Combine with correct state and shuffle
  const options = [correctState, ...selectedOthers]
    .sort(() => Math.random() - 0.5)

  return options
}

/**
 * Get a random fact about a state for hints
 */
export function getRandomFact(state: State): string {
  if (!state.facts || state.facts.length === 0) {
    return `${state.name} is a state/territory in India.`
  }
  const randomIndex = Math.floor(Math.random() * state.facts.length)
  return state.facts[randomIndex]
}
