# JSON Structure Design Guide - BhusGol Answer Key

## Overview
This document explains the structure and rationale behind the state data JSON format used in BhusGol.

## Design Principles

### 1. **Simplicity First**
- Minimal data structure focused on what the game needs
- Facts are simple strings (no complex objects)
- Only two difficulty levels: easy and hard
- Easy to understand and maintain

### 2. **Data Isolation**
- All state information in one place
- Easy for game logic to access facts, validation, and metadata
- Scales to 28 states without performance issues

### 3. **Hint System Support**
- Each state has multiple `facts` (2-3 minimum)
- Facts are randomly selected when hint is used
- Simple string format is easy to display

### 4. **Difficulty Management**
- `difficulty` field places states into appropriate games
- Easy: States with recognizable silhouettes (6-10 states)
- Hard: States with challenging silhouettes (7-10 states)
- When selecting a game, we pull only states matching the chosen difficulty

## JSON Structure Breakdown

```json
{
  "states": [
    {
      "id": "maharashtra",                    // Unique identifier - kebab-case for URLs/styling
      "name": "Maharashtra",                  // Display name for UI
      "abbreviation": "MH",                   // 2-letter code
      "region": "West",                       // Geographic grouping (North, South, East, West, Northeast, Central)
      "capital": "Mumbai",                    // State capital - useful for facts
      "svgPath": "/svgs/maharashtra.svg",    // Reference to SVG file
      "svgId": "maharashtra-silhouette",     // CSS/JS selector for the SVG element
      "difficulty": "easy",                   // "easy" or "hard"
      "facts": [
        "Founded: 1960",
        "Population: 125 million",
        "Capital: Mumbai, the financial hub of India",
        "Home to Bollywood, India's Hindi film industry",
        "Located on the western coast with Arabian Sea"
      ]
    }
    // 27 more states...
  ]
}
```

## Key Design Decisions

### Why `id` instead of just `name`?
- **Good**: `id` is URL-safe, never contains spaces, consistent
- **Bad**: Names might have spaces (e.g., "West Bengal")
- **Future-proof**: If we rename display names, `id` stays constant

### Why facts as simple strings?
- **Simplicity**: Easier to curate and update
- **Flexibility**: Can be any information type (fact, capital, statistic, etc.)
- **Display**: Direct string interpolation, no category mapping needed
- **Learning**: Players see varied information without complex categorization

### Why both `svgPath` and `svgId`?
- **svgPath**: File system reference (for loading the SVG)
- **svgId**: DOM element selector (for JavaScript manipulation - rotation, effects)

### Why only Easy/Hard difficulty?
- **Simplicity**: Two clear modes instead of three
- **Game Design**: Easy (normal) vs Hard (rotated only) distinction is clear
- **Scalability**: Reduces need to categorize all 28 states into 3 buckets

## Naming Conventions

### IDs (kebab-case)
```
✅ "west-bengal"
❌ "West Bengal"
❌ "westBengal"
```
**Why**: URL-safe, consistent, lowercase

### Difficulty (lowercase)
```
✅ "easy"
✅ "hard"
❌ "Easy"
❌ "HARD"
```
**Why**: Consistent with programming conventions

## Sample Structure Template

For each of the 28 states, provide:

```json
{
  "id": "state-name-kebab",
  "name": "State Name",
  "abbreviation": "SN",
  "region": "North|South|East|West|Northeast|Central",
  "capital": "Capital City",
  "svgPath": "/svgs/state-name.svg",
  "svgId": "state-name-silhouette",
  "difficulty": "easy|hard",
  "facts": [
    "Founded: Year or fact",
    "Population: Number or statistic",
    "Capital: Capital city or fact",
    "Geography/Culture/Industry fact",
    "Another unique fact"
  ]
}
```

## Loading & Validation in Code

Once this JSON is ready, we'll:

1. **Load it** in `src/data/states.ts`:
   ```typescript
   import statesData from '@public/data/states.json';
   export const STATES: State[] = statesData.states;
   ```

2. **Validate** that every state matches the TypeScript interface
3. **Create helpers** like:
   - `getStateById(id: string): State`
   - `getStatesByDifficulty(difficulty: 'easy' | 'hard'): State[]`
   - `getRandomFact(state: State): string`

## Future Considerations

- **Localization**: Could add multilingual fact text
- **Images**: Could add state flag or capital city image URLs
- **Metadata**: Could add state area, literacy rate, etc. as optional fields

---

## Next Steps

1. Review this structure
2. Provide the 28 states data in this format
3. We'll create the complete JSON file
4. Then move to Phase 1b: Creating TypeScript utility functions to work with this data
