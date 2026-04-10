/**
 * State Data Loader
 * Handles loading and filtering state data from JSON
 */

import { State } from '../types/state'
import { Difficulty } from '../types/game'

let cachedStates: State[] | null = null

/**
 * Load all states from JSON file
 */
export async function loadAllStates(): Promise<State[]> {
  if (cachedStates) {
    return cachedStates as State[]
  }

  try {
    const response = await fetch('/BhusGol/data/states.json')
    if (!response.ok) {
      throw new Error(`Failed to load states: ${response.statusText}`)
    }

    const data = await response.json()
    cachedStates = (data.states || []) as State[]
    return cachedStates
  } catch (error) {
    console.error('Error loading states:', error)
    return []
  }
}

/**
 * Get state by ID
 */
export function getStateById(states: State[], id: string): State | undefined {
  return states.find(state => state.id === id)
}

/**
 * Filter states by difficulty
 */
export function filterByDifficulty(
  states: State[],
  difficulty: Difficulty
): State[] {
  return states.filter(state => state.difficulty === difficulty)
}

/**
 * Select N random states from array
 */
export function selectRandomStates(states: State[], count: number): State[] {
  const shuffled = [...states].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, states.length))
}
