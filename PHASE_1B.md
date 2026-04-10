# Phase 1b: Game Logic - Complete ✅

## Architecture Overview

All game logic is now implemented with clean separation of concerns:

```
Game Logic Flow:
───────────────────────────────────────────
UI Components (React)
    ↓ calls useGame() hook
    ↓
useGame Hook (src/hooks/useGame.ts)
    ↓ wraps store + utilities
    ↓
Zustand Store (src/stores/gameStore.ts)
    ↓ manages state
    ↓
Game Utilities (src/utils/)
    ├→ gameLogic.ts (rules, scoring)
    └→ stateLoader.ts (data fetching)
    ↓
Data (public/data/states.json)
```

## File Structure

### **1. Types (src/types/game.ts)**
```typescript
- Round          // Single question
- GameScore      // Points tracking
- GameStatus     // 'idle' | 'playing' | 'completed'
- Game           // Full game state
- GameStateType  // Store interface
```

### **2. Store (src/stores/gameStore.ts)**
```typescript
useGameStore()
├── State:
│   ├── game: Game              // Full game state
│   └── allStates: State[]      // All 35 states cached
├── Actions:
│   ├── initializeGame(difficulty)
│   ├── submitAnswer(stateId)
│   ├── useHint()
│   ├── skipState()
│   ├── nextRound()
│   └── resetGame()
└── Getters:
    ├── getCurrentRound()
    ├── getGameProgress()
    └── isGameComplete()
```

### **3. Utilities**

**gameLogic.ts:**
```typescript
- createGameRound()           // Select 10 random states
- validateAnswer()            // Check if answer correct
- calculateAnswerScore()      // 1 pt (no hint) | 0.5 pt (with hint)
- calculateGameScore()        // Total score from all rounds
- createMultipleChoiceOptions() // 4 options (1 correct + 3 random)
```

**stateLoader.ts:**
```typescript
- loadAllStates()             // Fetch + cache states.json
- getStateById()              // Find state by ID
- filterByDifficulty()        // Easy | Hard filter
- selectRandomStates()        // Shuffle & pick N
- getRandomFact()             // Random fact for hints
```

### **4. Hook (src/hooks/useGame.ts)**

Simple React hook that exposes everything UI needs:
```typescript
const { 
  // State
  game,              // Full game object
  currentState,      // Current question state
  currentRound,      // Current round details
  progress,          // { current: 1, total: 10 }
  isComplete,        // Boolean
  score,             // { correct, total, points, hintsUsed }
  
  // Actions
  startGame,         // (difficulty) → begin
  answerQuestion,    // (stateId) → submit + auto-advance
  useHint,           // () → consume hint
  skipState,         // () → skip question
  resetGame,         // () → start over
  
  // Helpers
  hint,              // Current random fact
  options,           // 4 states for multiple choice
} = useGame()
```

## Game Flow

```
Initial State:
  status: 'idle'
  ↓
User clicks "Easy" or "Hard"
  ↓ startGame('easy')
  ↓
  ✅ Loads all 35 states
  ✅ Filters by difficulty
  ✅ Selects random 10
  ✅ status = 'playing', round 1 active
  ↓
Loop: For each of 10 questions
  ├─ Display current state silhouette
  ├─ Show 4 options (1 correct + 3 random)
  ├─ User can:
  │  ├─ Click answer → answerQuestion(stateId)
  │  ├─ Click hint → useHint() → shows random fact
  │  └─ Click skip → skipState() → no points
  ├─ Calculate score immediately
  ├─ Auto-advance after 1s
  └─ currentRoundIndex++
  ↓
After 10 questions:
  status = 'completed'
  Show results: X/10 correct, Y points, Z hints used
  ↓
User can: resetGame() → back to difficulty selection
```

## Key Design Decisions

### ✅ **Load all 35 states at startup**
- Small JSON (~50KB)
- Cached in memory
- Fast filtering by difficulty
- No network calls during game

### ✅ **1 hint per state (stored in Round)**
- `round.usedHint = true` after first hint use
- Prevents accidental double-hints
- Tracks for scoring (0.5 pts instead of 1)

### ✅ **Scoring System**
```
Correct answer, NO hint:  +1 point
Correct answer, used hint: +0.5 point
Incorrect answer:          +0 points
Skipped:                   +0 points (counts as answered, not correct)
```

### ✅ **Timer only in components**
- Game logic doesn't track time
- Components manage timer UI
- Keep logic reusable

### ✅ **Auto-advance after submit**
```typescript
answerQuestion(stateId) {
  submitAnswer(stateId)      // Update round
  setTimeout(() => {
    nextRound()              // Move to next
  }, 1000)                   // 1 second delay for UX
}
```

## Usage Example (in React Component)

```typescript
import { useGame } from '../hooks/useGame'

export function GameComponent() {
  const {
    currentState,
    options,
    score,
    progress,
    isComplete,
    startGame,
    answerQuestion,
    useHint,
  } = useGame()

  if (!currentState) {
    return (
      <div>
        <button onClick={() => startGame('easy')}>Easy</button>
        <button onClick={() => startGame('hard')}>Hard</button>
      </div>
    )
  }

  if (isComplete) {
    return <ResultsScreen score={score} progress={progress} />
  }

  return (
    <div>
      <h2>Question {progress.current}/{progress.total}</h2>
      <SilhouetteDisplay state={currentState} />
      <Options options={options} onSelect={answerQuestion} />
      <button onClick={useHint}>Get Hint</button>
      <p>Score: {score.points}</p>
    </div>
  )
}
```

## What's Ready for Phase 2 (React Components)

Now that Phase 1b is complete, Phase 2 can build:

- ✅ DifficultySelector (Easy/Hard buttons)
- ✅ GameScreen (display silhouette, 4 options)
- ✅ HintDisplay (show fact or "Hint used")
- ✅ ScoreBoard (points, progress, correct count)
- ✅ ResultsScreen (final score, accuracy, breakdown)
- ✅ MainApp (router between screens)

All components simply call `useGame()` and render!

---

## Testing Phase 1b

Before components, you can test game logic in browser console:

```typescript
// In browser console after app loads:
import { useGameStore } from './stores/gameStore'

const store = useGameStore.getState()
await store.initializeGame('easy')

// Game started with 10 states!
store.submitAnswer(store.game.rounds[0].stateId) // Correct answer
store.nextRound()
console.log(store.game.score) // { correct: 1, points: 1, ... }
```

---

**Phase 1b Complete! Ready for Phase 2: React Components 🎨**
