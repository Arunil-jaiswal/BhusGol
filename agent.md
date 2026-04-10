# BhusGol: Indian State Silhouette Game - Development Guide

## Project Overview
**BhusGol** is an interactive web game where players identify Indian state silhouettes. Players have 10 states per round to identify by typing answers, with a timer tracking completion time and difficulty modes affecting gameplay mechanics.

### Game Mechanics
- **Base Gameplay**: Show state silhouette → Player types answer → 1 point if correct
- **Hint System**: Players can get a unique state fact, earning 0.5 points instead of 1
- **Difficulty Modes**: 
  - Easy: States shown normally
  - Hard: States rotated 180° (random rotation angles)
- **Scoring**: Track time taken, correct/incorrect answers, accuracy percentage
- **Round Structure**: 10 states per game, sequential presentation

### Target Platform
- Hosted on GitHub Pages (static deployment)
- Mobile-friendly responsive design
- Modern minimal UI with clean lines
- Cross-browser compatibility

---

## Tech Stack & Justification

### Frontend Framework: **React + TypeScript**
**Why React:**
- Component-based architecture perfect for game UI (state display, scoreboard, timer, input)
- Virtual DOM handles frequent re-renders as game state changes
- Rich ecosystem for utilities and animations
- GitHub Pages compatible with build tools (Vite)

**Why TypeScript:**
- Type safety prevents runtime errors in game logic
- Better IDE support for code exploration and learning
- Self-documenting code - you'll understand relationships between data structures
- Great for complex state management (which this game needs)

### Build Tool: **Vite**
- Fast HMR (Hot Module Replacement) for rapid iteration
- Extremely fast build times
- Native ES modules support
- Simple deployment to GitHub Pages

### Testing: **Vitest + React Testing Library + Playwright**
- **Vitest**: Unit testing (fast, Jest-compatible, works with TypeScript)
- **React Testing Library**: Component testing (user-centric, not implementation-focused)
- **Playwright**: E2E testing (interactions, full game flow)

### Data Management: **Zustand**
- Lightweight state management for game state, scores, difficulty selection
- Much simpler than Redux, perfect for learning
- Will make scoreboard integration easier

### SVG & Canvas: **Native SVG**
- SVG silhouettes can be rotated/transformed with CSS/JavaScript
- Small file sizes, scalable
- Easy to animate state changes

### Local Storage: **Browser localStorage + JSON**
- Phase 3 will prototype scoreboard with localStorage
- Foundation for later backend migration (Firebase/Supabase)

---

## Learning Objectives by Phase

### Understanding You'll Gain
1. **React Core Concepts**: Components, hooks (useState, useEffect, useContext), controlled components
2. **TypeScript Fundamentals**: Types, interfaces, generics, type inference
3. **Game State Management**: Managing complex game logic and user interactions
4. **Web APIs**: localStorage, timers, event handling, input validation
5. **CSS for responsive design**: Mobile-first approach, flexbox, media queries
6. **Testing practices**: Unit testing game logic, component testing UI, E2E user flows
7. **Build and deployment**: How React apps get optimized and deployed

---

## Project Phases Breakdown

### Phase 1: Foundation & Data Structure
**Goal**: Establish the answer data format and core game logic utilities
**Estimated**: 3-4 days of learning (file-by-file)

#### Phase 1a: Answer Data JSON Schema
- Create TypeScript interfaces for State
- Build `data/states.ts` with 28 Indian states
- Each state includes:
  ```
  - id: string (kebab-case identifier)
  - name: string
  - abbreviation: string (2-letter code)
  - region: "North" | "South" | "East" | "West" | "Northeast" | "Central"
  - capital: string
  - svgPath: string
  - svgId: string
  - difficulty: "easy" | "hard"
  - facts: string[] (2-3 facts per state)
  ```
- **Learning**: TypeScript types/interfaces, array handling, data structure design

#### Phase 1b: Game Logic Utilities (Unit Tested)
- Create `utils/gameLogic.ts`:
  - `selectRandomStates(count: number, difficulty: string): State[]`
  - `validateAnswer(userAnswer: string, correctAnswer: string): boolean` (case-insensitive)
  - `calculateScore(isCorrect: boolean, usedHint: boolean): number`
  - `selectRandomFact(state: State): string`
- **Test each function independently with Vitest**
- **Learning**: Functions, TypeScript validation, testing concepts

#### Phase 1c: Game State Management Setup
- Create Zustand store (`store/gameStore.ts`) with:
  - Current game state
  - Player score
  - Difficulty level
  - Game progress (questions answered)
- **Learning**: State management patterns, Zustand basics, why we need centralized state

**Deliverable**: Type-safe data structures, tested game logic, state foundation

---

### Phase 2: Game UI & User Interaction
**Goal**: Build the playable game with all UI components
**Estimated**: 4-5 days

#### Phase 2a: Project Setup & Component Structure
- Initialize Vite + React + TypeScript project
- Set up file structure:
  ```
  src/
    components/
      GameScreen/
      DifficultySelector/
      StateSilhouette/
      AnswerInput/
      Timer/
      Scoreboard/
    store/
    utils/
    styles/
    data/
  ```
- Set up Tailwind CSS for styling
- **Learning**: Project scaffolding, component composition, build tool basics

#### Phase 2b: Core Game Components
Build incrementally, test visually:

**DifficultySelector.tsx**:
- Radio buttons for Easy/Hard
- Dispatches to game store
- Mobile-responsive layout
- **Learning**: React forms, conditional rendering, component props

**StateSilhouette.tsx**:
- Display SVG with appropriate transforms (rotation for Hard mode)
- Responsive sizing for mobile
- Smooth transitions
- **Learning**: SVG handling, CSS transforms, responsive design

**AnswerInput.tsx**:
- Controlled input component
- Validation feedback
- Submit handler
- Clear/reset functionality
- **Learning**: Controlled components, hooks (useState), event handling

**Timer.tsx**:
- useEffect for countdown
- Format time display (MM:SS)
- **Learning**: useEffect, cleanup, timing in React

**GameScreen.tsx**:
- Orchestrates all components
- Handles game flow: show state → get answer → validate → next state or end
- Manages hint usage
- **Learning**: Component composition, lifting state, props drilling (before introducing Context)

#### Phase 2c: Landing Page & Game Flow
- Create landing page with difficulty selection
- Results screen showing:
  - Final score
  - Accuracy percentage
  - Time taken
  - Your answers (correct/incorrect)
  - Play again button
- Navigation between screens
- **Learning**: React Router basics, multi-screen apps, conditional rendering

**Deliverable**: Fully playable game with UI, all features working

---

### Phase 3: Scoreboard & Persistence  
**Goal**: Save and display local game history
**Estimated**: 2-3 days

#### Phase 3a: localStorage Integration
- Create `utils/storage.ts` for localStorage operations
- Store game results:
  ```
  {
    timestamp: number,
    difficulty: string,
    score: number,
    accuracy: number,
    timeTaken: number,
    answers: Answer[]
  }
  ```
- Retrieve and sort results
- **Learning**: localStorage API, JSON serialization, data persistence

#### Phase 3b: Scoreboard Component
- Display top 10 scores
- Filter by difficulty level
- Sort by score/time/date
- **Learning**: React hooks (useEffect), array methods, data transformation

#### Phase 3c: SQLite Learning Exploration (Optional)
- Research SQLite in browser (sql.js)
- Prototype simple schema
- Plan future backend integration
- **Learning**: Database concepts, SQLite basics, API planning

**Deliverable**: Local scoreboard functioning, architecture planned for backend

---

### Phase 4: Polish & Deployment
**Goal**: Production-ready game
**Estimated**: 2-3 days

#### Phase 4a: Testing & Bug Fixes
- Write E2E tests:
  - Select difficulty → play full game → verify score
  - Hint flow → verify 0.5 points
  - Answer validation (multiple spellings, case-insensitive)
- Fix edge cases
- **Learning**: E2E testing, user flow testing, debugging

#### Phase 4b: Performance & Optimization
- Code splitting
- Lazy load SVGs
- Analyze bundle size
- Test on real mobile devices
- **Learning**: Performance optimization, deployment considerations

#### Phase 4c: GitHub Pages Deployment
- Set up GitHub Actions for CI/CD
- Deploy on push to main
- Configure custom domain (if desired)
- **Learning**: CI/CD basics, deployment workflows

#### Phase 4d: Feature Polish
- Animations and transitions
- Accessibility (keyboard navigation, screen readers)
- Error handling & user feedback
- **Learning**: UX/UI refinement, accessibility standards

**Deliverable**: Live game at `https://username.github.io/BhusGol`

---

## Development Workflow

### For Each Phase:
1. **Plan**: Understand what we're building and why
2. **Learn**: Explore concepts with simple examples
3. **Build**: Implement feature file-by-file
4. **Test**: Write tests (unit first, then E2E)
5. **Review**: Understand what we built and why we chose that approach
6. **Document**: Commit with clear messages explaining decisions

### Code Quality Standards
- TypeScript strict mode enabled
- ESLint + Prettier for formatting
- 80%+ test coverage target
- JSDoc comments for complex functions
- Meaningful variable/function names

---

## Data Requirements & Unknowns

### SVG Silhouettes
- [ ] Where are we sourcing these?
  - Option A: Simplify existing India map SVG
  - Option B: Find state outline SVGs
  - Option C: Create custom minimal silhouettes
  - **Decision needed**: Your preference?

### State Facts
- We'll curate these together as we build
- Target: 3-5 unique facts per state
- Types of facts: Capital, Famous landmarks, Industries, Historical, Geographical
- **Action item**: Start collecting reliable sources

### Starting States
---

## Project Decisions Finalized ✅

1. **Scope**: All 28 states (not MVP)
2. **Difficulty Modes**: 2 modes only - Easy (normal) and Hard (rotated)
3. **Color Palette**: Blue/red from mockup works well
4. **Data Structure**: Simplified - facts are strings, no complex categorization
5. **SVG Handling**: To be sourced/created as we build
6. **State Facts**: User will provide curated facts
7. **Tech Stack**: React 18 + TypeScript + Vite (confirmed)

---

## Next Steps - Ready to Begin Phase 1

Now that the structure is defined, you have everything needed to start:

1. **Phase 1a**: TypeScript interfaces finalized ([src/types/state.ts](src/types/state.ts))
2. **Example JSON**: Sample structure created ([public/data/states-example.json](public/data/states-example.json))
3. **Documentation**: [STRUCTURE.md](STRUCTURE.md) has the complete format guide

**Your action items:**
- Gather and format the 28 states data following the structure in [STRUCTURE.md](STRUCTURE.md)
- Source/plan for state silhouette SVGs
- Once ready, we'll:
  - Create the complete states.json with all 28 states
  - Build Phase 1b: Game logic utilities with unit tests
  - Move into Phase 2: UI components

---

## Tech Stack Summary

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 18 + TypeScript | Modern, component-based, type-safe |
| **Build** | Vite | Fast builds, great DX |
| **Styling** | Tailwind CSS | Rapid UI development, responsive design |
| **State** | Zustand | Lightweight, easy to learn |
| **Testing** | Vitest + RTL + Playwright | Comprehensive, modern stack |
| **Data** | TypeScript types + localStorage | Type-safe structure, simple persistence |
| **Hosting** | GitHub Pages | Free, built-in CI/CD |

---

## Getting Started Checklist

- [ ] Answer the questions above
- [ ] Decide on SVG sourcing
- [ ] Gather/curate state facts (at least 5-10 states)
- [ ] Define color palette
- [ ] Create initial repo structure
- [ ] Set up Vite + React + TypeScript
- [ ] By next session: Phase 1a complete (TypeScript interfaces + data structure)

---

## Success Metrics

By the end of this project, you will have:
- ✅ A deployed, playable web game
- ✅ Deep understanding of React & TypeScript
- ✅ Experience with state management
- ✅ Knowledge of testing practices
- ✅ Deployed application on GitHub Pages
- ✅ A learning journey documented in code comments
