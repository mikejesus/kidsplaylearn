/**
 * Core type definitions for BrainSprout
 */

// Age group definitions
export type AgeGroup = 'sprouts' | 'explorers' | 'adventurers';

export interface AgeGroupInfo {
  id: AgeGroup;
  name: string;
  ageRange: string;
  grades: string[];
  color: string;
}

// Game types
export type GameCategory = 'math' | 'science' | 'geography' | 'language-arts' | 'logic' | 'creative';
export type GameEngine = 'multiple-choice' | 'drag-drop' | 'matching' | 'memory-card' | 'word-puzzle' | 'interactive-map';

export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  engine: GameEngine;
  ageGroups: AgeGroup[];
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
  thumbnail?: string;
  educationalAlignment?: string[];
  skills: string[];
}

// Question/Problem types for games
export interface GameQuestion {
  id: string;
  question: string;
  correctAnswer: string | string[];
  options?: string[];
  hint?: string;
  explanation?: string;
  media?: {
    type: 'image' | 'audio';
    url: string;
  };
}

// User progress tracking
export interface UserProgress {
  gamesPlayed: Record<string, GameProgress>;
  totalStars: number;
  streakDays: number;
  lastVisit: string;
  ageGroup: AgeGroup;
  achievements: Achievement[];
}

export interface GameProgress {
  gameId: string;
  bestScore: number;
  lastPlayed: string;
  attempts: number;
  stars: 0 | 1 | 2 | 3;
  timeSpent: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

// Game session data
export interface GameSession {
  gameId: string;
  startTime: Date;
  endTime?: Date;
  score: number;
  maxScore: number;
  correctAnswers: number;
  totalQuestions: number;
  timeElapsed?: number;
}

// PSEO types
export interface PSEOPage {
  pattern: string;
  subject?: string;
  topic?: string;
  ageGroup?: string;
  grade?: string;
  title: string;
  metaDescription: string;
  h1: string;
  introContent: string;
  games: string[];
  tips: string[];
  faqs: FAQ[];
}

export interface FAQ {
  question: string;
  answer: string;
}