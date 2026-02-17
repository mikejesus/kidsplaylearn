/**
 * Progress tracking system using localStorage
 * Manages user progress, streaks, and achievements without requiring authentication
 */

import type { UserProgress, GameProgress, Achievement, GameSession, AgeGroup } from './types';

const STORAGE_KEY = 'brainsprout_progress';
const STREAK_THRESHOLD_HOURS = 48; // Allow 48 hours between visits to maintain streak

/**
 * Initialize or retrieve user progress from localStorage
 */
export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return getDefaultProgress();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const progress = JSON.parse(stored) as UserProgress;
      return updateStreak(progress);
    }
  } catch (error) {
    console.error('Error loading progress:', error);
  }

  return getDefaultProgress();
}

/**
 * Save user progress to localStorage
 */
export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

/**
 * Update user's age group preference
 */
export function setAgeGroup(ageGroup: AgeGroup): void {
  const progress = getUserProgress();
  progress.ageGroup = ageGroup;
  saveUserProgress(progress);
}

/**
 * Record a completed game session
 */
export function recordGameSession(session: GameSession): void {
  const progress = getUserProgress();
  const { gameId, score, maxScore } = session;

  // Calculate stars (0-3 based on performance)
  const percentage = (score / maxScore) * 100;
  let stars: 0 | 1 | 2 | 3 = 0;
  if (percentage >= 90) stars = 3;
  else if (percentage >= 70) stars = 2;
  else if (percentage >= 50) stars = 1;

  // Update or create game progress
  const existingProgress = progress.gamesPlayed[gameId];
  const gameProgress: GameProgress = {
    gameId,
    bestScore: existingProgress ? Math.max(existingProgress.bestScore, score) : score,
    lastPlayed: new Date().toISOString(),
    attempts: existingProgress ? existingProgress.attempts + 1 : 1,
    stars: existingProgress
      ? (Math.max(existingProgress.stars, stars) as 0 | 1 | 2 | 3)
      : stars,
    timeSpent: existingProgress
      ? existingProgress.timeSpent + (session.timeElapsed || 0)
      : (session.timeElapsed || 0),
  };

  progress.gamesPlayed[gameId] = gameProgress;

  // Update total stars
  progress.totalStars = Object.values(progress.gamesPlayed)
    .reduce((sum, game) => sum + game.stars, 0);

  // Check for achievements
  checkAndUnlockAchievements(progress);

  saveUserProgress(progress);
}

/**
 * Get progress for a specific game
 */
export function getGameProgress(gameId: string): GameProgress | null {
  const progress = getUserProgress();
  return progress.gamesPlayed[gameId] || null;
}

/**
 * Check if a game has been played before
 */
export function hasPlayedGame(gameId: string): boolean {
  const progress = getUserProgress();
  return gameId in progress.gamesPlayed;
}

/**
 * Get total games played count
 */
export function getTotalGamesPlayed(): number {
  const progress = getUserProgress();
  return Object.keys(progress.gamesPlayed).length;
}

/**
 * Get current streak in days
 */
export function getCurrentStreak(): number {
  const progress = getUserProgress();
  return progress.streakDays;
}

/**
 * Update streak based on last visit
 */
function updateStreak(progress: UserProgress): UserProgress {
  const now = new Date();
  const lastVisit = progress.lastVisit ? new Date(progress.lastVisit) : null;

  if (lastVisit) {
    const hoursSinceLastVisit = (now.getTime() - lastVisit.getTime()) / (1000 * 60 * 60);

    if (hoursSinceLastVisit < STREAK_THRESHOLD_HOURS) {
      // Check if it's a new day
      if (now.toDateString() !== lastVisit.toDateString()) {
        progress.streakDays += 1;
      }
    } else {
      // Streak broken
      progress.streakDays = 1;
    }
  } else {
    progress.streakDays = 1;
  }

  progress.lastVisit = now.toISOString();
  return progress;
}

/**
 * Check and unlock achievements based on progress
 */
function checkAndUnlockAchievements(progress: UserProgress): void {
  const achievements: Achievement[] = [
    {
      id: 'first_game',
      title: 'First Steps',
      description: 'Play your first game!',
      icon: '🎮',
    },
    {
      id: 'five_games',
      title: 'Explorer',
      description: 'Play 5 different games',
      icon: '🗺️',
    },
    {
      id: 'ten_games',
      title: 'Adventurer',
      description: 'Play 10 different games',
      icon: '🏆',
    },
    {
      id: 'perfect_score',
      title: 'Perfect!',
      description: 'Get 3 stars on any game',
      icon: '⭐',
    },
    {
      id: 'streak_3',
      title: 'Dedicated Learner',
      description: 'Play 3 days in a row',
      icon: '🔥',
    },
    {
      id: 'streak_7',
      title: 'Week Warrior',
      description: 'Play 7 days in a row',
      icon: '💪',
    },
    {
      id: 'total_stars_10',
      title: 'Star Collector',
      description: 'Earn 10 total stars',
      icon: '✨',
    },
    {
      id: 'total_stars_50',
      title: 'Star Master',
      description: 'Earn 50 total stars',
      icon: '🌟',
    },
  ];

  const gamesPlayed = Object.keys(progress.gamesPlayed).length;
  const hasPerfectScore = Object.values(progress.gamesPlayed).some(g => g.stars === 3);

  achievements.forEach((achievement) => {
    const alreadyUnlocked = progress.achievements.some(a => a.id === achievement.id);
    if (alreadyUnlocked) return;

    let shouldUnlock = false;

    switch (achievement.id) {
      case 'first_game':
        shouldUnlock = gamesPlayed >= 1;
        break;
      case 'five_games':
        shouldUnlock = gamesPlayed >= 5;
        break;
      case 'ten_games':
        shouldUnlock = gamesPlayed >= 10;
        break;
      case 'perfect_score':
        shouldUnlock = hasPerfectScore;
        break;
      case 'streak_3':
        shouldUnlock = progress.streakDays >= 3;
        break;
      case 'streak_7':
        shouldUnlock = progress.streakDays >= 7;
        break;
      case 'total_stars_10':
        shouldUnlock = progress.totalStars >= 10;
        break;
      case 'total_stars_50':
        shouldUnlock = progress.totalStars >= 50;
        break;
    }

    if (shouldUnlock) {
      achievement.unlockedAt = new Date().toISOString();
      progress.achievements.push(achievement);
    }
  });
}

/**
 * Get default progress for new users
 */
function getDefaultProgress(): UserProgress {
  return {
    gamesPlayed: {},
    totalStars: 0,
    streakDays: 0,
    lastVisit: new Date().toISOString(),
    ageGroup: 'explorers',
    achievements: [],
  };
}

/**
 * Reset all progress (for testing or user request)
 */
export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Export progress data (for backup)
 */
export function exportProgress(): string {
  const progress = getUserProgress();
  return JSON.stringify(progress, null, 2);
}

/**
 * Import progress data (for restore)
 */
export function importProgress(data: string): boolean {
  try {
    const progress = JSON.parse(data) as UserProgress;
    saveUserProgress(progress);
    return true;
  } catch (error) {
    console.error('Error importing progress:', error);
    return false;
  }
}