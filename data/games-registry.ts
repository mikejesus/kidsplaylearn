/**
 * Centralized Games Registry
 * Single source of truth for all games in BrainSprout
 */

import type { Game } from '@/lib/types';

export const ALL_GAMES: Game[] = [
  // MATH GAMES
  {
    id: 'fruit-splash-addition',
    title: 'Fruit Splash Addition',
    description: 'Practice addition with delicious fruits! Count apples, oranges, and more.',
    category: 'math',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers'],
    difficulty: 'easy',
    skills: ['Addition', 'Counting', 'Number Recognition'],
    thumbnail: '/images/game-assets/fruit-addition.png',
  },
  {
    id: 'rocket-subtraction',
    title: 'Rocket Subtraction',
    description: 'Blast off into space while learning subtraction!',
    category: 'math',
    engine: 'multiple-choice',
    ageGroups: ['explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Subtraction', 'Problem Solving', 'Mental Math'],
  },
  {
    id: 'counting-carnival',
    title: 'Counting Carnival',
    description: 'Count colorful objects at the carnival!',
    category: 'math',
    engine: 'multiple-choice',
    ageGroups: ['sprouts'],
    difficulty: 'easy',
    skills: ['Counting', 'Number Recognition'],
  },

  // SCIENCE GAMES
  {
    id: 'animal-food-chain',
    title: 'Animal Food Chain',
    description: 'Learn how energy flows through ecosystems by building food chains!',
    category: 'science',
    engine: 'drag-drop',
    ageGroups: ['explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Ecosystems', 'Food Chains', 'Animal Classification'],
  },
  {
    id: 'weather-watcher',
    title: 'Weather Watcher',
    description: 'Learn about different weather patterns and seasons!',
    category: 'science',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers'],
    difficulty: 'easy',
    skills: ['Weather', 'Seasons', 'Nature'],
  },
  {
    id: 'body-parts-match',
    title: 'Body Parts Match',
    description: 'Match body parts and learn about your amazing body!',
    category: 'science',
    engine: 'memory-card',
    ageGroups: ['sprouts', 'explorers'],
    difficulty: 'easy',
    skills: ['Human Body', 'Anatomy', 'Health'],
  },

  // LANGUAGE ARTS GAMES
  {
    id: 'sight-word-memory',
    title: 'Sight Word Memory',
    description: 'Match sight words to build reading fluency!',
    category: 'language-arts',
    engine: 'memory-card',
    ageGroups: ['sprouts', 'explorers'],
    difficulty: 'easy',
    skills: ['Sight Words', 'Memory', 'Reading'],
  },
  {
    id: 'letter-sounds',
    title: 'Letter Sounds',
    description: 'Learn the sounds that letters make!',
    category: 'language-arts',
    engine: 'multiple-choice',
    ageGroups: ['sprouts'],
    difficulty: 'easy',
    skills: ['Phonics', 'Letter Sounds', 'Alphabet'],
  },
  {
    id: 'rhyming-words',
    title: 'Rhyming Words',
    description: 'Find words that rhyme and build word families!',
    category: 'language-arts',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers'],
    difficulty: 'easy',
    skills: ['Phonics', 'Rhyming', 'Word Families'],
  },

  // CREATIVE GAMES
  {
    id: 'color-mixing',
    title: 'Color Mixing',
    description: 'Learn how to mix colors and create beautiful combinations!',
    category: 'creative',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'easy',
    skills: ['Colors', 'Art', 'Color Theory'],
  },
  {
    id: 'music-notes-memory',
    title: 'Music Notes Memory',
    description: 'Match musical notes and instruments to learn about music!',
    category: 'creative',
    engine: 'memory-card',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Music', 'Memory', 'Instruments'],
  },
  {
    id: 'shape-artist',
    title: 'Shape Artist',
    description: 'Explore the wonderful world of shapes and geometry!',
    category: 'creative',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'easy',
    skills: ['Shapes', 'Geometry', 'Visual Arts'],
  },

  // GEOGRAPHY GAMES
  {
    id: 'world-capitals',
    title: 'World Capitals',
    description: 'Learn the capital cities of countries around the world!',
    category: 'geography',
    engine: 'multiple-choice',
    ageGroups: ['explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Geography', 'Capitals', 'World Knowledge'],
  },
  {
    id: 'continents-oceans',
    title: 'Continents & Oceans',
    description: 'Explore Earth\'s continents and oceans!',
    category: 'geography',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'easy',
    skills: ['Continents', 'Oceans', 'Geography'],
  },
  {
    id: 'landmarks-match',
    title: 'World Landmarks Match',
    description: 'Match famous landmarks from around the world!',
    category: 'geography',
    engine: 'memory-card',
    ageGroups: ['explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Landmarks', 'World Heritage', 'Memory'],
  },

  // LOGIC GAMES
  {
    id: 'pattern-puzzles',
    title: 'Pattern Puzzles',
    description: 'Complete the pattern and predict what comes next!',
    category: 'logic',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'easy',
    skills: ['Patterns', 'Sequencing', 'Logic'],
  },
  {
    id: 'shape-sorting',
    title: 'Shape Sorting',
    description: 'Identify and sort shapes by their properties!',
    category: 'logic',
    engine: 'multiple-choice',
    ageGroups: ['sprouts', 'explorers', 'adventurers'],
    difficulty: 'easy',
    skills: ['Shapes', 'Classification', 'Logic'],
  },
  {
    id: 'logic-riddles',
    title: 'Logic Riddles',
    description: 'Solve clever riddles and train your brain!',
    category: 'logic',
    engine: 'multiple-choice',
    ageGroups: ['explorers', 'adventurers'],
    difficulty: 'medium',
    skills: ['Critical Thinking', 'Problem Solving', 'Logic'],
  },
];

// Game URL mappings
export const GAME_URLS: Record<string, string> = {
  // Math Games
  'fruit-splash-addition': '/games/math/addition/fruit-splash',
  'rocket-subtraction': '/games/math/subtraction/rocket-subtraction',
  'counting-carnival': '/games/math/counting/counting-carnival',

  // Science Games
  'animal-food-chain': '/games/science/food-chains/animal-food-chain',
  'weather-watcher': '/games/science/weather/weather-watcher',
  'body-parts-match': '/games/science/body/body-parts-match',

  // Language Arts Games
  'sight-word-memory': '/games/language-arts/sight-words/memory',
  'letter-sounds': '/games/language-arts/phonics/letter-sounds',
  'rhyming-words': '/games/language-arts/phonics/rhyming-words',

  // Creative Games
  'color-mixing': '/games/creative/colors/color-mixing',
  'music-notes-memory': '/games/creative/music/music-notes-memory',
  'shape-artist': '/games/creative/shapes/shape-artist',

  // Geography Games
  'world-capitals': '/games/geography/capitals/world-capitals',
  'continents-oceans': '/games/geography/continents/continents-oceans',
  'landmarks-match': '/games/geography/landmarks/landmarks-match',

  // Logic Games
  'pattern-puzzles': '/games/logic/patterns/pattern-puzzles',
  'shape-sorting': '/games/logic/shapes/shape-sorting',
  'logic-riddles': '/games/logic/riddles/logic-riddles',
};

/**
 * Get all games
 */
export function getAllGames(): Game[] {
  return ALL_GAMES;
}

/**
 * Get games by category
 */
export function getGamesByCategory(category: string): Game[] {
  return ALL_GAMES.filter(game => game.category === category);
}

/**
 * Get games by age group
 */
export function getGamesByAgeGroup(ageGroup: 'sprouts' | 'explorers' | 'adventurers'): Game[] {
  return ALL_GAMES.filter(game => game.ageGroups.includes(ageGroup));
}

/**
 * Get games by category AND age group
 */
export function getGamesByCategoryAndAge(
  category: string,
  ageGroup: 'sprouts' | 'explorers' | 'adventurers'
): Game[] {
  return ALL_GAMES.filter(
    game => game.category === category && game.ageGroups.includes(ageGroup)
  );
}

/**
 * Get game URL
 */
export function getGameUrl(gameId: string): string {
  return GAME_URLS[gameId] || '#';
}

/**
 * Check if game is playable (has a URL)
 */
export function isGamePlayable(gameId: string): boolean {
  return gameId in GAME_URLS;
}