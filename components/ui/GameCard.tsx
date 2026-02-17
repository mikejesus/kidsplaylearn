/**
 * Game card component for displaying games
 */

import React from 'react';
import Link from 'next/link';
import type { Game } from '@/lib/types';

interface GameCardProps {
  game: Game;
  href: string;
  showProgress?: boolean;
  stars?: 0 | 1 | 2 | 3;
}

export function GameCard({ game, href, showProgress = false, stars = 0 }: GameCardProps) {
  const difficultyColors = {
    easy: 'bg-success/20 text-success',
    medium: 'bg-warning/20 text-warning',
    hard: 'bg-error/20 text-error',
  };

  const categoryColors: Record<string, string> = {
    math: 'bg-secondary/10 border-secondary/30',
    science: 'bg-success/10 border-success/30',
    geography: 'bg-info/10 border-info/30',
    'language-arts': 'bg-accent/10 border-accent/30',
    logic: 'bg-primary/10 border-primary/30',
    creative: 'bg-warning/10 border-warning/30',
  };

  return (
    <Link href={href}>
      <div
        className={`
          relative overflow-hidden rounded-2xl border-2 transition-all duration-300
          hover:scale-105 hover:shadow-2xl cursor-pointer
          ${categoryColors[game.category]}
        `}
      >
        {/* Thumbnail or placeholder */}
        <div className="aspect-[4/3] bg-gradient-to-br from-white/50 to-white/30 flex items-center justify-center">
          {game.thumbnail ? (
            <img
              src={game.thumbnail}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-6xl">{getCategoryEmoji(game.category)}</div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 bg-white">
          {/* Title */}
          <h3 className="text-lg font-bold mb-1 text-text-primary font-display">
            {game.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-text-secondary mb-3 line-clamp-2">
            {game.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Difficulty badge */}
            <span
              className={`
                px-2 py-1 rounded-full text-xs font-semibold
                ${difficultyColors[game.difficulty]}
              `}
            >
              {game.difficulty}
            </span>

            {/* Progress stars */}
            {showProgress && (
              <div className="flex gap-0.5">
                {[1, 2, 3].map((star) => (
                  <span
                    key={star}
                    className={`text-lg ${star <= stars ? 'text-warning' : 'text-gray-300'}`}
                  >
                    ★
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Age groups */}
          <div className="flex gap-1 mt-2">
            {game.ageGroups.map((group) => (
              <span
                key={group}
                className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600"
              >
                {group}
              </span>
            ))}
          </div>
        </div>

        {/* Play button overlay on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white rounded-full p-4 shadow-xl">
            <svg
              className="w-8 h-8 text-primary"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    math: '🔢',
    science: '🔬',
    geography: '🌍',
    'language-arts': '📚',
    logic: '🧩',
    creative: '🎨',
  };
  return emojis[category] || '🎮';
}