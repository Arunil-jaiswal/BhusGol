/**
 * ResultsScreen Component
 * Screen 3: Game results and breakdown
 */

import { useGame } from '../hooks/useGame'

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}m ${secs}s`
}

export function ResultsScreen() {
  const { game, resetGame } = useGame()

  const score = game.score
  const accuracy = ((score.correct / score.total) * 100).toFixed(0)

  // Separate correct and incorrect rounds
  const correctRounds = game.rounds.filter(r => r.correct)
  const incorrectRounds = game.rounds.filter(r => r.answered && !r.correct)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🎉 Game Complete!</h1>
          <p className="text-gray-600">Here's how you did...</p>
        </div>

        {/* Score Summary */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            {/* Final Score */}
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">{score.points.toFixed(1)}</div>
              <p className="text-gray-600 text-sm">Points</p>
            </div>

            {/* Accuracy */}
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">{accuracy}%</div>
              <p className="text-gray-600 text-sm">Accuracy</p>
            </div>

            {/* Correct */}
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">{score.correct}</div>
              <p className="text-gray-600 text-sm">Correct</p>
            </div>

            {/* Hints Used */}
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-600">{score.hintsUsed}</div>
              <p className="text-gray-600 text-sm">Hints Used</p>
            </div>

            {/* Total Time */}
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{formatTime(game.gameTotalTime)}</div>
              <p className="text-gray-600 text-sm">Total Time</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Overall Performance</span>
              <span className="font-semibold text-gray-900">{score.correct}/{score.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all"
                style={{ width: `${(score.correct / score.total) * 100}%` }}
              />
            </div>
          </div>

          {/* Performance Text */}
          <p className="text-center text-gray-700">
            {accuracy === '100'
              ? '🏆 Perfect score! You are a geography master!'
              : accuracy >= '80'
                ? '⭐ Excellent performance! Well done!'
                : accuracy >= '60'
                  ? '👍 Good job! Keep practicing!'
                  : '📚 Keep learning! More practice needed!'}
          </p>
        </div>

        {/* Correct Answers */}
        {correctRounds.length > 0 && (
          <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-green-800 mb-4">✓ States You Got Right ({correctRounds.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {correctRounds.map(round => (
                <div key={round.stateId} className="bg-white p-3 rounded border border-green-200">
                  <div className="font-semibold text-gray-900">{round.state.name}</div>
                  <div className="text-xs text-gray-600">
                    {round.state.capital} • {round.state.abbreviation}
                    {round.usedHint && ' (used hint)'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Incorrect Answers */}
        {incorrectRounds.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-4">✗ States You Missed ({incorrectRounds.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {incorrectRounds.map(round => (
                <div key={round.stateId} className="bg-white p-3 rounded border border-red-200">
                  <div className="font-semibold text-gray-900">{round.state.name}</div>
                  <div className="text-xs text-gray-600">
                    You guessed: <span className="font-semibold">{round.selectedAnswerId}</span>
                  </div>
                  <div className="text-xs text-gray-600">
                    Correct: <span className="font-semibold">{round.state.capital}</span> • {round.state.abbreviation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Play Again Button */}
        <div className="text-center">
          <button
            onClick={resetGame}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            🔄 Play Again
          </button>
        </div>
      </div>
    </div>
  )
}
