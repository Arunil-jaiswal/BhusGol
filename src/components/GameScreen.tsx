/**
 * GameScreen Component
 * Screen 2: Main game play
 */

import { useState, useEffect } from 'react'
import { useGame } from '../hooks/useGame'

export function GameScreen() {
  const {
    currentState,
    options,
    score,
    progress,
    hint,
    answerQuestion,
    useHint,
    skipState,
    currentRound,
  } = useGame()

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect'>(null)
  const [selectedButton, setSelectedButton] = useState<string | null>(null)

  // Reset feedback when moving to next question
  useEffect(() => {
    setFeedback(null)
    setSelectedButton(null)
  }, [currentRound?.stateId])

  if (!currentState || !currentRound) {
    return <div>Loading...</div>
  }

  const handleAnswer = (stateId: string) => {
    if (feedback) return // Already answered

    setSelectedButton(stateId)
    const isCorrect = stateId === currentState.id

    setFeedback(isCorrect ? 'correct' : 'incorrect')
    answerQuestion(stateId)
  }

  const handleHint = () => {
    if (!currentRound.usedHint) {
      useHint()
    }
  }

  const handleSkip = () => {
    skipState()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">🗺️ BhusGol</h1>
          <div className="text-right">
            <p className="text-sm text-gray-600">Question {progress.current}/{progress.total}</p>
            <p className="text-xl font-bold text-blue-600">Score: {score.points.toFixed(1)}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(progress.current / progress.total) * 100}%` }}
          />
        </div>

        {/* Main Game Area */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <p className="text-gray-600 mb-4 text-sm uppercase tracking-wider">Identify this state</p>

            {/* Silhouette Display */}
            <div className="bg-gray-50 rounded-lg p-8 mb-6 flex items-center justify-center min-h-96">
              <img
                src={`${import.meta.env.BASE_URL}${currentState.svgPath.startsWith('/') ? currentState.svgPath.slice(1) : currentState.svgPath}`}
                alt="State silhouette"
                className="max-h-80 max-w-full"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
              />
            </div>

            {/* Feedback Message */}
            {feedback && (
              <div
                className={`p-4 rounded-lg mb-6 font-semibold text-white ${
                  feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {feedback === 'correct' ? '✓ Correct!' : '✗ Wrong!'}
                {feedback === 'correct' && !currentRound.usedHint && ' +1 point'}
                {feedback === 'correct' && currentRound.usedHint && ' +0.5 points (hint used)'}
              </div>
            )}
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {options.map(option => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                disabled={!!feedback}
                className={`p-4 rounded-lg font-semibold text-left transition-all duration-200 ${
                  selectedButton === option.id
                    ? feedback === 'correct'
                      ? 'bg-green-500 text-white ring-2 ring-green-600'
                      : 'bg-red-500 text-white ring-2 ring-red-600'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                <div className="font-bold">{option.name}</div>
                <div className="text-xs text-gray-600 mt-1">{option.abbreviation} • {option.capital}</div>
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={handleHint}
              disabled={currentRound.usedHint || !!feedback}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                currentRound.usedHint
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : feedback
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-yellow-500 text-white hover:bg-yellow-600'
              }`}
            >
              {currentRound.usedHint ? '💡 Hint Used' : '💡 Get Hint'}
            </button>

            <button
              onClick={handleSkip}
              disabled={!!feedback}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                feedback
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-500 text-white hover:bg-gray-600'
              }`}
            >
              ⏭️ Skip
            </button>
          </div>
        </div>

        {/* Hint Display */}
        {currentRound.usedHint && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-700">
              <strong>Hint:</strong> {hint}
            </p>
          </div>
        )}

        {/* Next Prompt (shown after answer) */}
        {feedback && (
          <div className="text-center">
            <p className="text-gray-600 text-sm">Moving to next question in 1 second...</p>
          </div>
        )}
      </div>
    </div>
  )
}
