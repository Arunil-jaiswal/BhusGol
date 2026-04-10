/**
 * MainApp Component
 * Routes between DifficultySelector, GameScreen, and ResultsScreen
 */

import { useGame } from '../hooks/useGame'
import { DifficultySelector } from './DifficultySelector'
import { GameScreen } from './GameScreen'
import { ResultsScreen } from './ResultsScreen'

export function MainApp() {
  const { game } = useGame()

  // Route based on game status
  if (game.status === 'idle') {
    return <DifficultySelector />
  }

  if (game.status === 'playing') {
    return <GameScreen />
  }

  if (game.status === 'completed') {
    return <ResultsScreen />
  }

  // Fallback (shouldn't reach here)
  return <DifficultySelector />
}
