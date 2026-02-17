/**
 * Subject and topic catalog for BrainSprout
 */

import type { GameCategory } from '@/lib/types';

export interface Subject {
  id: GameCategory;
  name: string;
  icon: string;
  color: string;
  description: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  ageGroups: Array<'sprouts' | 'explorers' | 'adventurers'>;
}

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Math',
    icon: '🔢',
    color: 'bg-secondary',
    description: 'Numbers, operations, and problem solving',
    topics: [
      {
        id: 'counting',
        name: 'Counting',
        description: 'Learn to count from 1-100',
        keywords: ['numbers', 'counting', '1-10', '1-100'],
        ageGroups: ['sprouts', 'explorers'],
      },
      {
        id: 'addition',
        name: 'Addition',
        description: 'Adding numbers together',
        keywords: ['addition', 'plus', 'sum', 'add'],
        ageGroups: ['sprouts', 'explorers', 'adventurers'],
      },
      {
        id: 'subtraction',
        name: 'Subtraction',
        description: 'Taking numbers away',
        keywords: ['subtraction', 'minus', 'difference', 'subtract'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'multiplication',
        name: 'Multiplication',
        description: 'Multiplying numbers',
        keywords: ['multiplication', 'times', 'multiply', 'product'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'division',
        name: 'Division',
        description: 'Dividing numbers',
        keywords: ['division', 'divide', 'quotient'],
        ageGroups: ['adventurers'],
      },
      {
        id: 'fractions',
        name: 'Fractions',
        description: 'Parts of a whole',
        keywords: ['fractions', 'parts', 'halves', 'quarters'],
        ageGroups: ['adventurers'],
      },
      {
        id: 'geometry',
        name: 'Geometry',
        description: 'Shapes and spatial reasoning',
        keywords: ['shapes', 'geometry', 'triangles', 'circles', 'squares'],
        ageGroups: ['sprouts', 'explorers', 'adventurers'],
      },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    icon: '🔬',
    color: 'bg-success',
    description: 'Explore the natural world',
    topics: [
      {
        id: 'animals',
        name: 'Animals',
        description: 'Learn about different animals',
        keywords: ['animals', 'mammals', 'birds', 'reptiles', 'fish'],
        ageGroups: ['sprouts', 'explorers', 'adventurers'],
      },
      {
        id: 'human-body',
        name: 'Human Body',
        description: 'How our bodies work',
        keywords: ['body', 'anatomy', 'organs', 'senses'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'space',
        name: 'Space',
        description: 'Planets, stars, and the universe',
        keywords: ['space', 'planets', 'solar system', 'stars', 'moon'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'food-chains',
        name: 'Food Chains',
        description: 'How energy moves through nature',
        keywords: ['food chain', 'ecosystem', 'predator', 'prey'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'weather',
        name: 'Weather',
        description: 'Understanding weather patterns',
        keywords: ['weather', 'rain', 'sun', 'clouds', 'seasons'],
        ageGroups: ['sprouts', 'explorers'],
      },
      {
        id: 'plants',
        name: 'Plants',
        description: 'How plants grow and live',
        keywords: ['plants', 'flowers', 'trees', 'photosynthesis'],
        ageGroups: ['explorers', 'adventurers'],
      },
    ],
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: '🌍',
    color: 'bg-info',
    description: 'Explore the world',
    topics: [
      {
        id: 'us-states',
        name: 'US States',
        description: 'Learn all 50 states',
        keywords: ['states', 'USA', 'America', 'capitals'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'world-countries',
        name: 'World Countries',
        description: 'Countries around the world',
        keywords: ['countries', 'nations', 'world map'],
        ageGroups: ['adventurers'],
      },
      {
        id: 'continents',
        name: 'Continents',
        description: 'The seven continents',
        keywords: ['continents', 'Africa', 'Asia', 'Europe', 'Americas'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'capitals',
        name: 'Capitals',
        description: 'Capital cities of the world',
        keywords: ['capitals', 'cities', 'state capitals'],
        ageGroups: ['adventurers'],
      },
      {
        id: 'oceans',
        name: 'Oceans',
        description: 'The five oceans',
        keywords: ['oceans', 'Pacific', 'Atlantic', 'seas'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'landmarks',
        name: 'Landmarks',
        description: 'Famous places around the world',
        keywords: ['landmarks', 'monuments', 'wonders'],
        ageGroups: ['adventurers'],
      },
    ],
  },
  {
    id: 'language-arts',
    name: 'Language Arts',
    icon: '📚',
    color: 'bg-accent',
    description: 'Reading, writing, and communication',
    topics: [
      {
        id: 'phonics',
        name: 'Phonics',
        description: 'Letter sounds and reading basics',
        keywords: ['phonics', 'letters', 'sounds', 'alphabet'],
        ageGroups: ['sprouts', 'explorers'],
      },
      {
        id: 'spelling',
        name: 'Spelling',
        description: 'How to spell words correctly',
        keywords: ['spelling', 'words', 'vocabulary'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'grammar',
        name: 'Grammar',
        description: 'Rules of language',
        keywords: ['grammar', 'nouns', 'verbs', 'sentences'],
        ageGroups: ['adventurers'],
      },
      {
        id: 'vocabulary',
        name: 'Vocabulary',
        description: 'Building word knowledge',
        keywords: ['vocabulary', 'words', 'definitions', 'synonyms'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'reading-comprehension',
        name: 'Reading Comprehension',
        description: 'Understanding what you read',
        keywords: ['reading', 'comprehension', 'stories'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'sight-words',
        name: 'Sight Words',
        description: 'Common words to recognize',
        keywords: ['sight words', 'high frequency', 'common words'],
        ageGroups: ['sprouts', 'explorers'],
      },
    ],
  },
  {
    id: 'logic',
    name: 'Logic & Brain',
    icon: '🧩',
    color: 'bg-primary',
    description: 'Puzzles and critical thinking',
    topics: [
      {
        id: 'patterns',
        name: 'Patterns',
        description: 'Recognize and complete patterns',
        keywords: ['patterns', 'sequences', 'logic'],
        ageGroups: ['sprouts', 'explorers', 'adventurers'],
      },
      {
        id: 'puzzles',
        name: 'Puzzles',
        description: 'Solve various puzzles',
        keywords: ['puzzles', 'brain teasers', 'riddles'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'memory',
        name: 'Memory',
        description: 'Memory training games',
        keywords: ['memory', 'concentration', 'recall'],
        ageGroups: ['sprouts', 'explorers', 'adventurers'],
      },
      {
        id: 'sequencing',
        name: 'Sequencing',
        description: 'Put things in the right order',
        keywords: ['sequence', 'order', 'sorting'],
        ageGroups: ['sprouts', 'explorers'],
      },
    ],
  },
  {
    id: 'creative',
    name: 'Creative',
    icon: '🎨',
    color: 'bg-warning',
    description: 'Art, music, and creativity',
    topics: [
      {
        id: 'coloring',
        name: 'Coloring',
        description: 'Color within the lines',
        keywords: ['coloring', 'colors', 'art'],
        ageGroups: ['sprouts', 'explorers'],
      },
      {
        id: 'drawing',
        name: 'Drawing',
        description: 'Learn to draw',
        keywords: ['drawing', 'sketching', 'art'],
        ageGroups: ['explorers', 'adventurers'],
      },
      {
        id: 'music',
        name: 'Music Basics',
        description: 'Learn about music and rhythm',
        keywords: ['music', 'notes', 'rhythm', 'instruments'],
        ageGroups: ['explorers', 'adventurers'],
      },
    ],
  },
];

/**
 * Get a subject by ID
 */
export function getSubject(id: GameCategory): Subject | undefined {
  return subjects.find(s => s.id === id);
}

/**
 * Get a topic by subject and topic ID
 */
export function getTopic(subjectId: GameCategory, topicId: string): Topic | undefined {
  const subject = getSubject(subjectId);
  return subject?.topics.find(t => t.id === topicId);
}

/**
 * Get all topics for an age group
 */
export function getTopicsForAgeGroup(ageGroup: 'sprouts' | 'explorers' | 'adventurers'): Topic[] {
  const allTopics: Topic[] = [];
  subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      if (topic.ageGroups.includes(ageGroup)) {
        allTopics.push(topic);
      }
    });
  });
  return allTopics;
}