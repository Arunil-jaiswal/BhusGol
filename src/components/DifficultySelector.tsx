/**
 * DifficultySelector Component
 * Screen 1: User selects Easy or Hard mode
 */

import { useGame } from '../hooks/useGame'

export function DifficultySelector() {
  const { startGame } = useGame()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">🗺️ BhusGol</h1>
          <p className="text-2xl text-gray-600">Indian State Silhouette Challenge</p>
          <p className="text-gray-500 mt-2">Test your knowledge of Indian states and territories</p>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
          <p className="text-gray-700">
            Identify the state silhouettes! You'll be shown 10 silhouettes and must pick the correct state from 4 options.
          </p>
        </div>

        {/* Difficulty Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Easy Mode */}
          <button
            onClick={() => startGame('easy')}
            className="group relative overflow-hidden rounded-lg p-6 bg-gradient-to-br from-green-400 to-green-600 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative z-10">
              <div className="text-4xl mb-2">🟢</div>
              <h2 className="text-2xl font-bold text-white mb-2">Easy Mode</h2>
              <p className="text-green-50 text-sm mb-4">
                Mix of common states (8 easy + 2 challenging)
              </p>
              <ul className="text-green-50 text-xs space-y-1">
                <li>• 10 questions</li>
                <li>• Well-known states included</li>
                <li>• Perfect for beginners</li>
                <li>• Max Score: 10 points</li>
              </ul>
            </div>
          </button>

          {/* Hard Mode */}
          <button
            onClick={() => startGame('hard')}
            className="group relative overflow-hidden rounded-lg p-6 bg-gradient-to-br from-red-400 to-red-600 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative z-10">
              <div className="text-4xl mb-2">🔴</div>
              <h2 className="text-2xl font-bold text-white mb-2">Hard Mode</h2>
              <p className="text-red-50 text-sm mb-4">
                All territories (challenging for experts)
              </p>
              <ul className="text-red-50 text-xs space-y-1">
                <li>• 10 questions</li>
                <li>• Union territories included</li>
                <li>• Test your expertise</li>
                <li>• Max Score: 10 points</li>
              </ul>
            </div>
          </button>
        </div>

        {/* Info Footer */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-600">
            💡 <strong>Hints:</strong> Get 1 hint per question (rewards: 0.5 points instead of 1) | 
            <strong> Skip:</strong> Skip a question (0 points)
          </p>
        </div>
      </div>
    </div>
  )
}
