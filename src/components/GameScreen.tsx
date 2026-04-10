/**
 * GameScreen Component
 * Screen 2: Main game play with timer and hard mode rotation
 */

import { useState, useEffect } from 'react'
import { useGame } from '../hooks/useGame'

const QUESTION_TIME_LIMIT = 60 // seconds
const ROTATION_ANGLES = [0, 15, 30, 45, 60, 75, 90, 135, 180, 270] // degrees

function getRandomRotation(): number {
  return ROTATION_ANGLES[Math.floor(Math.random() * ROTATION_ANGLES.length)]
}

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
    game,
  } = useGame()

  const [feedback, setFeedback] = useState<null | 'correct' | 'incorrect'>(null)
  const [selectedButton, setSelectedButton] = useState<string | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_TIME_LIMIT)
  const [isTimeUp, setIsTimeUp] = useState(false)
  const [svgRotation, setSvgRotation] = useState(0)
  const [textInput, setTextInput] = useState('')
  const [suggestions, setSuggestions] = useState<typeof options>([])

  // Reset feedback, timer, and set rotation when moving to next question
  useEffect(() => {
    setFeedback(null)
    setSelectedButton(null)
    setTimeRemaining(QUESTION_TIME_LIMIT)
    setIsTimeUp(false)
    setTextInput('')
    setSuggestions([])
    // In hard mode, randomly rotate the SVG
    setSvgRotation(game.difficulty === 'hard' ? getRandomRotation() : 0)
  }, [currentRound?.stateId, game.difficulty])

  // Timer countdown effect
  useEffect(() => {
    if (feedback || isTimeUp || !currentRound) return // Stop timer if already answered or time is up
    
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsTimeUp(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [feedback, isTimeUp, currentRound])

  // Auto-submit when time runs out
  useEffect(() => {
    if (isTimeUp && !feedback && currentState) {
      // Mark as incorrect (time expired)
      setFeedback('incorrect')
      setSelectedButton('timeout')
      answerQuestion('timeout-no-answer')
    }
  }, [isTimeUp, feedback, currentState, answerQuestion])

  if (!currentState || !currentRound) {
    return <div>Loading...</div>
  }

  const handleAnswer = (stateId: string) => {
    if (feedback || isTimeUp) return // Already answered or time up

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

  const handleTextInputChange = (value: string) => {
    setTextInput(value)
    
    // Generate suggestions based on input
    if (value.trim().length > 0) {
      const filtered = game.allStates.filter(state =>
        state.name.toLowerCase().includes(value.toLowerCase()) ||
        state.abbreviation.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (feedback || isTimeUp || !textInput.trim()) return

    // Check if input matches any state (name or abbreviation, case-insensitive)
    const matchedState = game.allStates.find(state =>
      state.name.toLowerCase() === textInput.toLowerCase() ||
      state.abbreviation.toLowerCase() === textInput.toLowerCase()
    )

    if (matchedState) {
      const isCorrect = matchedState.id === currentState.id
      setFeedback(isCorrect ? 'correct' : 'incorrect')
      setSelectedButton(matchedState.id)
      answerQuestion(matchedState.id)
    } else {
      // Invalid input - show error but don't submit
      setTextInput('')
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (stateId: string) => {
    const selectedState = game.allStates.find(s => s.id === stateId)
    if (selectedState) {
      const isCorrect = stateId === currentState.id
      setFeedback(isCorrect ? 'correct' : 'incorrect')
      setSelectedButton(stateId)
      answerQuestion(stateId)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">🗺️ BhusGol</h1>
          <div className="text-right space-y-1">
            <p className="text-sm text-gray-600">Question {progress.current}/{progress.total}</p>
            <p className="text-xl font-bold text-blue-600">Score: {score.points.toFixed(1)}</p>
            
            {/* Timer */}
            <div className={`text-lg font-bold py-1 px-3 rounded-lg transition-all ${
              timeRemaining > 10
                ? 'bg-blue-100 text-blue-700'
                : timeRemaining > 5
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700 animate-pulse'
            }`}>
              ⏱️ {timeRemaining}s
            </div>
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
              <div style={{ 
                transform: `rotate(${svgRotation}deg)`,
                transition: 'transform 0.3s ease-in-out'
              }}>
                <img
                  src={`${import.meta.env.BASE_URL}${currentState.svgPath.startsWith('/') ? currentState.svgPath.slice(1) : currentState.svgPath}`}
                  alt="State silhouette"
                  className="max-h-80 max-w-full"
                  style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                />
              </div>
              {game.difficulty === 'hard' && svgRotation !== 0 && (
                <div className="absolute text-xs bg-red-100 text-red-700 px-2 py-1 rounded mt-64">
                  Rotated {svgRotation}°
                </div>
              )}
            </div>

            {/* Feedback Message */}
            {feedback && (
              <div
                className={`p-4 rounded-lg mb-6 font-semibold text-white ${
                  feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {selectedButton === 'timeout' ? (
                  <>⏱️ Time's up! No answer given</>
                ) : feedback === 'correct' ? (
                  <>
                    ✓ Correct!
                    {!currentRound.usedHint && ' +1 point'}
                    {currentRound.usedHint && ' +0.5 points (hint used)'}
                  </>
                ) : (
                  <>✗ Wrong!</>
                )}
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

          {/* Text Input Alternative */}
          {!feedback && (
            <form onSubmit={handleTextSubmit} className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => handleTextInputChange(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit(e as any)}
                  placeholder="Or type the state name/abbreviation..."
                  disabled={!!feedback || isTimeUp}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:opacity-50"
                />
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-lg mt-1 z-10">
                    {suggestions.map(state => (
                      <button
                        key={state.id}
                        type="button"
                        onClick={() => handleSuggestionClick(state.id)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 border-b last:border-b-0"
                      >
                        <div className="font-semibold">{state.name}</div>
                        <div className="text-xs text-gray-600">{state.abbreviation} • {state.capital}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={!!feedback || isTimeUp || !textInput.trim()}
                className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            </form>
          )}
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
