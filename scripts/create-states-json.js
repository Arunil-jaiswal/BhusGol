#!/usr/bin/env node

/**
 * Generate states.json from downloaded SVGs
 * 
 * This script creates a complete states.json file with all 28 states
 * using the SVG files you've downloaded and verified.
 * 
 * Usage: node scripts/create-states-json.js
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Define all 28 Indian states with metadata
 * Format this based on your data
 */
const STATES_DATA = [
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    abbreviation: "AP",
    region: "South",
    capital: "Amaravati",
    difficulty: "hard",
    facts: [
      "Founded: 1956 (reorganized 2014 with Telangana separation)",
      "Population: 49 million",
      "Capital: Amaravati (new capital under construction)",
      "Known for Tirupati Temple and IT industry in Visakhapatnam",
      "Ancient Nalanda University was located in this region"
    ]
  },
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    abbreviation: "AR",
    region: "Northeast",
    capital: "Itanagar",
    difficulty: "hard",
    facts: [
      "Founded: 1987",
      "Population: 1.4 million",
      "Capital: Itanagar",
      "Easternmost state of India, known for pristine forests",
      "Home to the Kameng and Subansiri rivers"
    ]
  },
  {
    id: "assam",
    name: "Assam",
    abbreviation: "AS",
    region: "Northeast",
    capital: "Dispur",
    difficulty: "hard",
    facts: [
      "Founded: 1950",
      "Population: 31 million",
      "Capital: Dispur",
      "Home to endangered Indian rhinoceros in Kaziranga National Park",
      "World-famous for Assam tea production"
    ]
  },
  {
    id: "bihar",
    name: "Bihar",
    abbreviation: "BR",
    region: "East",
    capital: "Patna",
    difficulty: "hard",
    facts: [
      "Founded: 1950",
      "Population: 104 million",
      "Capital: Patna",
      "Home to Nalanda University, ancient center of learning",
      "Bodh Gaya is the birthplace of Buddhism"
    ]
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    abbreviation: "CG",
    region: "Central",
    capital: "Raipur",
    difficulty: "hard",
    facts: [
      "Founded: 2000",
      "Population: 26 million",
      "Capital: Raipur",
      "Known as the 'Rice Bowl of India'",
      "Rich in mineral resources and forests"
    ]
  },
  {
    id: "goa",
    name: "Goa",
    abbreviation: "GA",
    region: "West",
    capital: "Panaji",
    difficulty: "easy",
    facts: [
      "Founded: 1987",
      "Population: 1.4 million",
      "Capital: Panaji",
      "Smallest state by area, known for beaches and Portuguese architecture",
      "Popular tourist destination with unique colonial heritage"
    ]
  },
  {
    id: "gujarat",
    name: "Gujarat",
    abbreviation: "GJ",
    region: "West",
    capital: "Gandhinagar",
    difficulty: "easy",
    facts: [
      "Founded: 1960",
      "Population: 61 million",
      "Capital: Gandhinagar, named after Mahatma Gandhi",
      "Birthplace of Mahatma Gandhi in Porbandar",
      "Home to the Statue of Unity, world's tallest statue"
    ]
  },
  {
    id: "haryana",
    name: "Haryana",
    abbreviation: "HR",
    region: "North",
    capital: "Chandigarh",
    difficulty: "hard",
    facts: [
      "Founded: 1966",
      "Population: 25 million",
      "Capital: Chandigarh (shared with Punjab)",
      "Surrounds Delhi on three sides",
      "Leading agricultural state producing wheat and rice"
    ]
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    abbreviation: "HP",
    region: "North",
    capital: "Shimla",
    difficulty: "hard",
    facts: [
      "Founded: 1971",
      "Population: 6.9 million",
      "Capital: Shimla, historic hill station",
      "Known for apple orchards and adventure tourism",
      "Located in the Himalayas with scenic beauty"
    ]
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    abbreviation: "JH",
    region: "East",
    capital: "Ranchi",
    difficulty: "hard",
    facts: [
      "Founded: 2000",
      "Population: 33 million",
      "Capital: Ranchi",
      "Rich in mineral resources: coal, iron, and mica",
      "Known for waterfalls and tribal culture"
    ]
  },
  {
    id: "karnataka",
    name: "Karnataka",
    abbreviation: "KA",
    region: "South",
    capital: "Bengaluru",
    difficulty: "easy",
    facts: [
      "Founded: 1956",
      "Population: 67 million",
      "Capital: Bengaluru, the IT capital of India",
      "Hub of India's information technology and startup ecosystems",
      "The Western Ghats mountain range runs through this state"
    ]
  },
  {
    id: "kerala",
    name: "Kerala",
    abbreviation: "KL",
    region: "South",
    capital: "Thiruvananthapuram",
    difficulty: "hard",
    facts: [
      "Founded: 1956",
      "Population: 34 million",
      "Capital: Thiruvananthapuram",
      "Known as God's Own Country - famous for backwaters and houseboats",
      "Historically important in spice trade for pepper, cardamom, cinnamon"
    ]
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    abbreviation: "MP",
    region: "Central",
    capital: "Bhopal",
    difficulty: "hard",
    facts: [
      "Founded: 1956",
      "Population: 73 million",
      "Capital: Bhopal",
      "Known as the 'Heart of India' due to its central location",
      "Home to Khajuraho temples and Sanchi Stupa"
    ]
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    abbreviation: "MH",
    region: "West",
    capital: "Mumbai",
    difficulty: "easy",
    facts: [
      "Founded: 1960",
      "Population: 125 million",
      "Capital: Mumbai, the financial hub of India",
      "Home to Bollywood, India's Hindi film industry",
      "Located on the western coast with Arabian Sea"
    ]
  },
  {
    id: "manipur",
    name: "Manipur",
    abbreviation: "MN",
    region: "Northeast",
    capital: "Imphal",
    difficulty: "hard",
    facts: [
      "Founded: 1972",
      "Population: 2.9 million",
      "Capital: Imphal",
      "Known as the 'Jewel of India' for its natural beauty",
      "Famous for Loktak Lake and classical Manipuri dance"
    ]
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    abbreviation: "ML",
    region: "Northeast",
    capital: "Shillong",
    difficulty: "hard",
    facts: [
      "Founded: 1972",
      "Population: 3.3 million",
      "Capital: Shillong",
      "Known as the 'Abode of Clouds' - one of wettest places on Earth",
      "Famous for Cherrapunji and living root bridges"
    ]
  },
  {
    id: "mizoram",
    name: "Mizoram",
    abbreviation: "MZ",
    region: "Northeast",
    capital: "Aizawl",
    difficulty: "hard",
    facts: [
      "Founded: 1987",
      "Population: 1.1 million",
      "Capital: Aizawl",
      "Located in the northeastern region with scenic hills",
      "Known for bamboo handicrafts and Mizo culture"
    ]
  },
  {
    id: "nagaland",
    name: "Nagaland",
    abbreviation: "NL",
    region: "Northeast",
    capital: "Kohima",
    difficulty: "hard",
    facts: [
      "Founded: 1963",
      "Population: 2 million",
      "Capital: Kohima",
      "Known for the Hornbill Festival celebrated in December",
      "Rich tribal culture and traditional crafts"
    ]
  },
  {
    id: "odisha",
    name: "Odisha",
    abbreviation: "OD",
    region: "East",
    capital: "Bhubaneswar",
    difficulty: "hard",
    facts: [
      "Founded: 1950",
      "Population: 42 million",
      "Capital: Bhubaneswar",
      "Home to Jagannath Temple in Puri, one of the holiest sites",
      "Known for Odissi classical dance and temple architecture"
    ]
  },
  {
    id: "punjab",
    name: "Punjab",
    abbreviation: "PB",
    region: "North",
    capital: "Chandigarh",
    difficulty: "hard",
    facts: [
      "Founded: 1966",
      "Population: 27 million",
      "Capital: Chandigarh",
      "The 'Granary of India' - produces significant wheat and rice",
      "Home to the Golden Temple in Amritsar, holiest site in Sikhism"
    ]
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    abbreviation: "RJ",
    region: "North",
    capital: "Jaipur",
    difficulty: "hard",
    facts: [
      "Founded: 1950",
      "Population: 79 million",
      "Capital: Jaipur, known as the Pink City",
      "Home to Hawa Mahal (Palace of Winds), iconic 5-story pink structure",
      "Includes the Thar Desert, largest state by area in northern India"
    ]
  },
  {
    id: "sikkim",
    name: "Sikkim",
    abbreviation: "SK",
    region: "Northeast",
    capital: "Gangtok",
    difficulty: "hard",
    facts: [
      "Founded: 1975",
      "Population: 610,000",
      "Capital: Gangtok",
      "Second smallest state by population with high literacy rate",
      "Home to Kanchenjunga, the third highest mountain in the world"
    ]
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    abbreviation: "TN",
    region: "South",
    capital: "Chennai",
    difficulty: "easy",
    facts: [
      "Founded: 1956",
      "Population: 72 million",
      "Capital: Chennai, known as the Detroit of India",
      "Cradle of Dravidian culture and Tamil language",
      "Home to Meenakshi Temple in Madurai, one of the oldest temples"
    ]
  },
  {
    id: "telangana",
    name: "Telangana",
    abbreviation: "TG",
    region: "South",
    capital: "Hyderabad",
    difficulty: "hard",
    facts: [
      "Founded: 2014",
      "Population: 39 million",
      "Capital: Hyderabad, IT capital of southern India, known as Cyberabad",
      "Home to Charminar, iconic monument built in 1591",
      "Major hub for information technology and pharmaceutical industries"
    ]
  },
  {
    id: "tripura",
    name: "Tripura",
    abbreviation: "TR",
    region: "Northeast",
    capital: "Agartala",
    difficulty: "hard",
    facts: [
      "Founded: 1972",
      "Population: 3.7 million",
      "Capital: Agartala",
      "Known for Ujjayanta Palace and handicrafts",
      "Located in the northeastern region with tribal culture"
    ]
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    abbreviation: "UP",
    region: "North",
    capital: "Lucknow",
    difficulty: "hard",
    facts: [
      "Founded: 1950",
      "Population: 241 million",
      "Capital: Lucknow, known as the City of Nawabs",
      "Home to the Taj Mahal in Agra, one of the Seven Wonders of the World",
      "Varanasi, the City of God, one of the oldest inhabited cities"
    ]
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    abbreviation: "UT",
    region: "North",
    capital: "Dehradun",
    difficulty: "hard",
    facts: [
      "Founded: 2000",
      "Population: 10 million",
      "Capital: Dehradun",
      "Known as the 'Land of Gods' with Hindu pilgrimage sites",
      "Located in the Himalayas with scenic beauty and adventure tourism"
    ]
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    abbreviation: "WB",
    region: "East",
    capital: "Kolkata",
    difficulty: "easy",
    facts: [
      "Founded: 1947",
      "Population: 92 million",
      "Capital: Kolkata, formerly Calcutta, was capital of British India",
      "Birthplace of Bengal Renaissance and home to Nobel laureate Rabindranath Tagore",
      "Contains Sundarbans, the world's largest mangrove forest"
    ]
  }
];

/**
 * Create states.json file
 */
async function createStatesJson() {
  try {
    console.log('🗺️  Creating states.json');
    console.log('='.repeat(50));
    
    // Verify SVGs exist
    const svgDir = path.join(__dirname, '..', 'public', 'svgs');
    const svgFiles = await fs.readdir(svgDir);
    
    console.log(`\n📂 Found ${svgFiles.length} SVG files in ${svgDir}`);
    
    // Build states array with SVG references
    const states = STATES_DATA.map(state => {
      const svgFile = `${state.id}.svg`;
      const exists = svgFiles.includes(svgFile);
      
      if (!exists) {
        console.warn(`⚠️  Missing SVG: ${svgFile}`);
      }
      
      return {
        id: state.id,
        name: state.name,
        abbreviation: state.abbreviation,
        region: state.region,
        capital: state.capital,
        svgPath: `/svgs/${state.id}.svg`,
        svgId: `${state.id}-silhouette`,
        difficulty: state.difficulty,
        facts: state.facts
      };
    });
    
    // Create complete JSON
    const statesJson = {
      states: states,
      metadata: {
        totalStates: states.length,
        generatedAt: new Date().toISOString(),
        source: "Wikimedia Commons SVG maps"
      }
    };
    
    // Write to file
    const outputPath = path.join(__dirname, '..', 'public', 'data', 'states.json');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, JSON.stringify(statesJson, null, 2));
    
    console.log(`\n✅ states.json created successfully!`);
    console.log(`📁 Location: ${outputPath}`);
    console.log(`📊 Total states: ${states.length}`);
    console.log(`   - Easy difficulty: ${states.filter(s => s.difficulty === 'easy').length}`);
    console.log(`   - Hard difficulty: ${states.filter(s => s.difficulty === 'hard').length}`);
    
    // Summary by region
    const regions = {};
    states.forEach(state => {
      regions[state.region] = (regions[state.region] || 0) + 1;
    });
    
    console.log('\n📍 States by region:');
    Object.entries(regions).forEach(([region, count]) => {
      console.log(`   ${region}: ${count}`);
    });
    
  } catch (error) {
    console.error('❌ Error creating states.json:', error.message);
    process.exit(1);
  }
}

// Run
createStatesJson();
