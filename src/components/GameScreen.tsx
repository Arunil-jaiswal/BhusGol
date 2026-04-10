/**
 * GameScreen Component
 * Screen 2: Main game play with text input only and hard mode rotation
 */

import { useState, useEffect } from 'react'
import { useGame } from '../hooks/useGame'

const ROTATION_ANGLES = [0, 15, 30, 45, 60, 75, 90, 135, 180, 270] // degrees

function getRandomRotation(): number {
  return ROTATION_ANGLES[Math.floor(Math.random() * ROTATION_ANGLES.length)]
}

export function GameScreen() {
  const {
    currentState,
    score,
    progress,
    hint,
    answerQuestion,
    useHint,
    skipState,
    currentRound,
    game,
  } = useGame()

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect'>(null)
  const [svgRotation, setSvgRotation] = useState(0)
  const [textInput, setTextInput] = useState('')

  // Reset feedback and set rotation when moving to next question
  useEffect(() => {
    setFeedback(null)
    setTextInput('')
    // In hard mode, randomly rotate the SVG
    setSvgRotation(game.difficulty === 'hard' ? getRandomRotation() : 0)
  }, [currentRound?.stateId, game.difficulty])

  if (!currentState || !currentRound) {
    return <div>Loading...</div>
  }

  const handleHint = () => {
    if (!currentRound.usedHint) {
      useHint()
    }
  }

  const handleSkip = () => {
    skipState()
  }

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (feedback || !textInput.trim()) return

    // Check if input matches any state (name or abbreviation, case-insensitive)
    const matchedState = game.allStates.find(state =>
      state.name.toLowerCase() === textInput.toLowerCase() ||
      state.abbreviation.toLowerCase() === textInput.toLowerCase()
    )

    if (matchedState) {
      const isCorrect = matchedState.id === currentState.id
      setFeedback(isCorrect ? 'correct' : 'incorrect')
      answerQuestion(matchedState.id)
    }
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

            {/* Silhouette Display - Fixed overflow */}
            <div className="bg-gray-50 rounded-lg p-8 mb-6 flex items-center justify-center h-80 overflow-hidden">
              <div style={{ 
                transform: `rotate(${svgRotation}deg)`,
                transition: 'transform 0.3s ease-in-out',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <img
                  src={`${import.meta.env.BASE_URL}${currentState.svgPath.startsWith('/') ? currentState.svgPath.slice(1) : currentState.svgPath}`}
                  alt="State silhouette"
                  className="max-h-72 max-w-full object-contain"
                  style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                />
              </div>
            </div>

            {/* Feedback Message */}
            {feedback && (
              <div
                className={`p-4 rounded-lg mb-6 font-semibold text-white ${
                  feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {feedback === 'correct' ? (
                  <>
                    ✓ Correct!
                    {!currentRound.usedHint && ' +1 point'}
                    {currentRound.usedHint && ' +0.5 points (hint used)'}
                  </>
                ) : (
                  <>✗ Wrong! Correct answer: {currentState.name}</>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 flex-wrap mb-6">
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

          {/* Text Input Form */}
          <form onSubmit={handleTextSubmit}>
            <div className="space-y-3">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit(e as any)}
                placeholder="Type the state name or abbreviation..."
                disabled={!!feedback}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:opacity-50 text-base"
                autoFocus
              />
              <button
                type="submit"
                disabled={!!feedback || !textInput.trim()}
                className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Submit Answer
              </button>
            </div>
          </form>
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

