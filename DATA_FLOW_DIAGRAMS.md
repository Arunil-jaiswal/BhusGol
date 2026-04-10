# BhusGol Data Flow Diagrams

## 1. High-Level System Architecture

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃         BHUS-GOL GAME SYSTEM                  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

                    ┌─────────────┐
                    │   USER (👤)  │
                    └──────┬──────┘
                           │
                           │ interacts
                           ▼
            ┌──────────────────────────┐
            │  React Components (UI)   │  
            │  - DifficultySelector    │  
            │  - GameScreen            │  Phase 2
            │  - ScoreBoard            │
            │  - ResultsScreen         │
            └──────────┬───────────────┘
                       │
                       │ calls
                       ▼
            ┌──────────────────────────┐
            │   useGame() Hook         │
            │  (React Integration)     │
            │                          │  Phase 1b
            │  const {                 │
            │    currentState,         │
            │    options,              │
            │    score,                │
            │    startGame()           │
            │  } = useGame()           │
            └──────────┬───────────────┘
                       │
                       │ wraps
                       ▼
        ┌────────────────────────────────┐
        │    Zustand Game Store          │
        │  (Single Source of Truth)      │
        │                                │  Phase 1b
        │  • State Management            │
        │  • initializeGame()            │
        │  • submitAnswer()              │
        │  • useHint() / skipState()     │
        │  • nextRound() / resetGame()   │
        └────────────────────────────────┘
                       │
                       │ uses
                       ▼
        ┌────────────────────────────────┐
        │  Game Logic + Utilities        │
        │                                │  Phase 1b
        │  src/utils/                    │
        │  • gameLogic.ts                │
        │  • stateLoader.ts              │
        │                                │
        │  Pure functions:               │
        │  • validateAnswer()            │
        │  • calculateScore()            │
        │  • filterByDifficulty()        │
        │  • createMCOptions()           │
        └────────────────────────────────┘
                       │
                       │ reads from
                       ▼
        ┌────────────────────────────────┐
        │   Data Layer (Static)          │
        │                                │  Phase 1a
        │  In-Memory Cache:              │
        │  • 35 states (loaded once)     │
        │  • 140 facts                   │
        │  • SVG paths                   │
        │                                │
        │  Source: /public/data/         │
        │  • states.json (50 KB)         │
        │  • /svgs/ (35 files)           │
        └────────────────────────────────┘
```

## 2. Component Hierarchy (Phase 2)

```
┌─────────────────────────────────┐
│        <MainApp />              │
│  (Route controller)             │
└────────────────┬────────────────┘
                 │
        ┌────────┴────────┐
        ▼                  ▼
┌──────────────┐  ┌──────────────────┐
│ Difficulty   │  │   GameScreen     │
│ Selector     │  │                  │
└──────────────┘  └────────┬─────────┘
                           │
         ┌─────────────────┼──────────────┐
         ▼                 ▼              ▼
    ┌──────────┐  ┌──────────────┐  ┌─────────┐
    │Silhouette│  │   MC Buttons │  │ Hint    │
    │Display   │  │  (4 options) │  │  Box    │
    └──────────┘  └──────────────┘  └─────────┘
         │              │                 │
         └──────────────┼─────────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │  Score Board     │
              │  • Points        │
              │  • Progress 1/10 │
              └──────────────────┘

        (After 10 questions)
                        │
                        ▼
              ┌──────────────────┐
              │  Results Screen  │
              │  • Final score   │
              │  • Breakdown     │
              │  • Play Again    │
              └──────────────────┘
```

## 3. Game State Timeline

```
Timeline: User plays one game (Easy, 10 questions)

TIME    EVENT                          STORE STATE                    COMPONENT
────    ─────                          ───────────                    ─────────
 0:00   App loads                      status: 'idle'                 MainApp
        Player sees                                                    (DifficultySelector)
        "Easy" / "Hard" buttons

 0:05   Player clicks "Easy"           status: 'idle'                 MainApp
        → startGame('easy')

 0:10   initializeGame('easy')         │                              MainApp
        ✓ Fetch + cache states.json    │                              (loading...)
        ✓ Filter: 8 easy states        │
        ✓ Select: random 8 + hard mix  │

 0:15   Create 10 Round objects        status: 'playing'              GameScreen
        Set currentRoundIndex = 0      currentRoundIndex: 0           
        Show Question 1                rounds: [...]
                                       score: {correct:0, points:0}

 0:20   Display Question 1             currentRoundIndex: 0           GameScreen
        • Silhouette: Maharashtra      • option 1: Goa
        • 4 options: [Goa, ..., MH]    • option 2: Gujarat            MC Buttons
        • Hint button enabled          • option 3: Maharashtra
                                       • option 4: Karnataka

 1:30   Player clicks "Get Hint"       rounds[0].usedHint = true      HintBox
        → useHint()                                                    ("Fact: Home to...")

 2:00   Player guesses "Maharashtra"   rounds[0].answered = true      ScoreBoard
        → answerQuestion('maharashtra')rounds[0].correct = true       (green highlight)
        ✓ Answer correct!              rounds[0].selectedAnswerId: MH
        ✓ Score: 0.5 (with hint)       score: {correct:1, points:0.5}

 2:30   1-second delay                 (no state change)              (fade effect)
        Auto-advance

 3:00   nextRound()                    currentRoundIndex: 1           GameScreen
        Display Question 2             (new question, new options)    Question 2

 3:05   [Questions 3-9 similar cycle]  currentRoundIndex: 0-9         ...

18:00   Player answers Question 10     rounds[9].answered = true      ScoreBoard
        → nextRound()                  currentRoundIndex: 10          
        ✓ Check: 10 >= 10?             status: 'completed'            ResultsScreen
        ✓ Set status: 'completed'      score: {correct:7, points:7.5}

18:30   ResultsScreen displays         (ready for reset)              ResultsScreen
        "7.5 / 10 Points"              
        "Accuracy: 70%"               

19:00   Player clicks "Play Again"     resetGame()                    MainApp
        → resetGame()                  → status: 'idle'               DifficultySelector
                                       → options/rounds cleared       (back to start)
```

## 4. Data Flow: Answer Submission

```
┌─── User clicks option ───┐
└───────────┬──────────────┘
            ▼
    ┌───────────────────────────────────────┐
    │ Component: MultipleChoiceButtons      │
    │ onClick handler triggered            │
    │ answerQuestion('maharashtra')        │
    └───────────────┬───────────────────────┘
                    │
                    ▼ calls useGame()
    ┌───────────────────────────────────────┐
    │ Hook: useGame()                       │
    │ Delegates to:                         │
    │ useGameStore().submitAnswer()        │
    └───────────────┬───────────────────────┘
                    │
                    ▼ calls store.submitAnswer
    ┌───────────────────────────────────────┐
    │ Store: gameStore.submitAnswer()      │
    │                                       │
    │ 1. Get current round                 │
    │    round = game.rounds[0]            │
    │    expectedId = 'maharashtra'        │
    │    selectedId = 'maharashtra'        │
    └───────────────┬───────────────────────┘
                    │
                    ▼ calls utility function
    ┌───────────────────────────────────────┐
    │ Utility: validateAnswer()            │
    │ expectedId === selectedId?           │
    │ → true                               │
    └───────────────┬───────────────────────┘
                    │
                    ▼ update round object
    ┌───────────────────────────────────────┐
    │ Update round:                         │
    │ {                                     │
    │   stateId: 'maharashtra',            │
    │   answered: true,    ← changed       │
    │   correct: true,     ← changed       │
    │   usedHint: false,   ← (checked)     │
    │ }                                     │
    └───────────────┬───────────────────────┘
                    │
                    ▼ calls utility for scoring
    ┌───────────────────────────────────────┐
    │ Utility: calculateGameScore(rounds)  │
    │                                       │
    │ Loop through all rounds:             │
    │ • Round 0: correct=T, hint=F → +1   │
    │ • Other rounds: process...           │
    │                                       │
    │ Return: {correct:1, points:1.0}    │
    └───────────────┬───────────────────────┘
                    │
                    ▼ store.set() updates state
    ┌───────────────────────────────────────┐
    │ Zustand: set({ game: {...} })       │
    │                                       │
    │ New store state:                     │
    │ {                                     │
    │   rounds: [/* updated */],           │
    │   score: {correct:1, points:1.0}   │
    │ }                                     │
    └───────────────┬───────────────────────┘
                    │
                    ▼ component re-rendered
    ┌───────────────────────────────────────┐
    │ React Re-render:                      │
    │ useGame() hook re-subscribes          │
    │ Gets new state:                       │
    │ {                                     │
    │   score: {correct:1, points:1.0}   │
    │   currentRound: marked answered      │
    │ }                                     │
    └───────────────┬───────────────────────┘
                    │
                    ▼ component displays update
    ┌───────────────────────────────────────┐
    │ UI Updated:                           │
    │ • Green highlight on answer          │
    │ • Score display: "1.0 / 10"          │
    │ • "Next" button appears              │
    │                                       │
    └───────────────┬───────────────────────┘
                    │
                    ▼ after 1 second
    ┌───────────────────────────────────────┐
    │ Auto-advance: nextRound()            │
    │ currentRoundIndex: 0 → 1             │
    │ Component re-renders                 │
    │ Question 2 displayed                 │
    └───────────────────────────────────────┘
```

## 5. Data Dependencies Graph

```
                    ┌─────────────────┐
                    │  states.json    │
                    │  (JSON file)    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   State[] type  │
                    │ (TypeScript)    │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌───────────┐  ┌──────────┐  ┌──────────┐
        │stateLoader│  │  Round   │  │GameScore │
        │           │  │  type    │  │  type    │
        └────┬──────┘  └────┬─────┘  └────┬─────┘
             │              │             │
             │              └──────┬──────┘
             │                     │
             └──────────┬──────────┘
                        ▼
            ┌────────────────────────┐
            │  Game type + GameState │
            │  (TypeScript interface)│
            └────────────┬───────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │  Zustand Store         │
            │  (State management)    │
            └────────────┬───────────┘
                         │
              ┌──────────┼──────────┐
              ▼          ▼          ▼
        ┌─────────┐ ┌──────────┐ ┌──────────┐
        │gameLogic│ │stateLoad-│ │React     │
        │         │ │er        │ │Component │
        │util     │ │util      │ │(UI)      │
        └─────────┘ └──────────┘ └──────────┘
```

## 6. State Shape Evolution During Game

```
INITIAL STATE (before game starts)
{
  status: 'idle',
  difficulty: 'easy',
  currentRoundIndex: 0,
  rounds: [],
  score: { correct: 0, total: 0, hintsUsed: 0, points: 0 },
  allStates: []
}

AFTER initializeGame('easy')
{
  status: 'playing',
  difficulty: 'easy',
  currentRoundIndex: 0,
  rounds: [
    {
      stateId: 'maharashtra',
      state: { /* full State object */ },
      answered: false,
      correct: false,
      usedHint: false,
      selectedAnswerId: undefined
    },
    ... (9 more rounds)
  ],
  score: { correct: 0, total: 10, hintsUsed: 0, points: 0 },
  allStates: [ /* 35 states */ ]
}

AFTER answering Question 1 correctly (no hint)
{
  status: 'playing',
  difficulty: 'easy',
  currentRoundIndex: 0,
  rounds: [
    {
      stateId: 'maharashtra',
      state: { /* ... */ },
      answered: true,       ← changed
      correct: true,        ← changed
      usedHint: false,
      selectedAnswerId: 'maharashtra'  ← set
    },
    ... (9 more)
  ],
  score: { correct: 1, total: 10, hintsUsed: 0, points: 1 },  ← changed
  allStates: [ /* 35 states */ ]
}

AFTER nextRound()
{
  status: 'playing',
  difficulty: 'easy',
  currentRoundIndex: 1,  ← incremented
  rounds: [ /* same */ ],
  score: { /* same */ },
  allStates: [ /* same */ ]
}

AFTER 10 questions completed
{
  status: 'completed',   ← changed
  difficulty: 'easy',
  currentRoundIndex: 10,
  rounds: [ /* all answered */ ],
  score: { 
    correct: 7,
    total: 10,
    hintsUsed: 2,
    points: 7.5  ← 5 @ 1pt + 2 @ 0.5pt
  },
  allStates: [ /* 35 states */ ]
}
```

## 7. Memory Usage Breakdown

```
Component                          Est. Size    Notes
────────────────────────────────────────────────────────
State[] (35 states cached)         ~2.0 MB      Names, capitals, facts, IDs
SVG files (35 silhouettes)         ~0.5-1.0 MB  Loaded on-demand
React DOM tree                     ~1.0 MB      Virtual DOM in memory
Zustand store (game state)         ~200 KB      Rounds, scores, flags
React component state              ~100 KB      Hooks, local state
JS bundle (minified)               ~150 KB      React + Zustand + app code
CSS (Tailwind)                     ~40 KB       Purged unused styles
────────────────────────────────────────────────────────
TOTAL at peak                      ~4-5 MB      On modern devices: negligible
```

## 8. Network Activity Timeline

```
TIME    EVENT                              DATA       SIZE     CACHED
────    ─────                              ────       ────     ──────
0:00    User opens app                     (nothing)

0:10    App boots                          HTML       ~5 KB    ✓
                                           JS bundle  ~150 KB  ✓
                                           CSS        ~40 KB   ✓

0:15    User selects difficulty            (API call) 0 KB     N/A
        → startGame('easy')

0:20    initializeGame() starts            /states.j..
        → fetch states.json                son        ~50 KB   ✓ (1st call only)
        
0:25    First SVG needed                   /svgs/mah  ~30 KB   ✓
        → render current silhouette        rashtra.. (lazy)

0:30    Second SVG needed                  /svgs/guj  ~25 KB   ✓
        → answer options visible           arat...

[Throughout game: no network calls unless SVG not cached]

After 10 questions + refresh browser:
        App cached locally                 ALL FILES  cached   ✓
        → Instant load (< 500 ms)
```

---

**These diagrams map the complete data flow. Study them with the TECHNICAL_ARCHITECTURE.md document for full understanding. Ready for your critique? 🎯**
