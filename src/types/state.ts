/**
 * TypeScript interfaces for BhusGol game data structure
 * This defines the shape of our state data and is what we'll validate against
 */

/**
 * Represents a single Indian state with all game-relevant data
 */
export interface State {
  // Identification
  id: string; // Unique identifier (e.g., "maharashtra")
  name: string; // Official state name (e.g., "Maharashtra")
  abbreviation: string; // 2-letter code (e.g., "MH")
  
  // Geographic & Regional
  region: "North" | "South" | "East" | "West" | "Northeast" | "Central";
  capital: string; // State capital (e.g., "Mumbai")
  
  // SVG Data
  svgPath: string; // Path to SVG file
  svgId: string; // ID for the SVG element (e.g., "maharashtra-silhouette")
  
  // Game Data
  difficulty: "easy" | "hard"; // Determines which difficulty rounds include this state
  facts: string[]; // Array of facts for hint system (minimum 2-3 facts)
}

/**
 * The complete states data structure
 * Array of all 28 Indian states with complete information
 */
export type StatesData = State[];
