/**
 * Memory Card Game Engine
 * Reusable component for memory, concentration, and matching games
 */

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StarRating } from '@/components/ui/StarRating';
import type { GameSession } from '@/lib/types';
import { recordGameSession } from '@/lib/progress';

interface Card {
  id: string;
  content: string;
  image?: string;
  matchId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryCardProps {
  gameId: string;
  title: string;
  cards: Array<{ content: string; image?: string; matchContent?: string; matchImage?: string }>;
  difficulty?: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
  theme?: 'colorful' | 'nature' | 'space' | 'ocean';
  onComplete?: (session: GameSession) => void;
  gridCols?: 4 | 6 | 8;
  cardBackImage?: string;
  showImages?: boolean;
}

export function MemoryCard({
  gameId,
  title,
  cards: initialCards,
  difficulty = 'easy',
  timeLimit,
  theme = 'colorful',
  onComplete,
  gridCols = 4,
  cardBackImage = '❓',
  showImages = true,
}: MemoryCardProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit || 0);
  const [gameStartTime] = useState(new Date());
  const [isComplete, setIsComplete] = useState(false);
  const [canFlip, setCanFlip] = useState(true);

  // Initialize cards
  useEffect(() => {
    console.log('MemoryCard initialCards:', initialCards);
    const gameCards: Card[] = [];

    initialCards.forEach((card, index) => {
      const matchId = `match-${index}`;

      // Add the card
      gameCards.push({
        id: `card-${index}-a`,
        content: card.content,
        image: card.image,
        matchId,
        isFlipped: false,
        isMatched: false,
      });

      // Add its match (either same card or different if matchContent is provided)
      gameCards.push({
        id: `card-${index}-b`,
        content: card.matchContent || card.content,
        image: card.matchImage || card.image,
        matchId,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle cards
    const shuffled = gameCards.sort(() => Math.random() - 0.5);
    console.log('Created cards:', shuffled);
    setCards(shuffled);
  }, [initialCards]);

  // Timer
  useEffect(() => {
    if (timeLimit && timeRemaining > 0 && !isComplete) {
      const timer = setTimeout(() => setTimeRemaining(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && timeLimit && !isComplete) {
      completeGame();
    }
  }, [timeRemaining, timeLimit, isComplete]);

  // Check for matches
  useEffect(() => {
    if (flippedCards.length === 2) {
      setCanFlip(false);
      const [first, second] = flippedCards;
      const firstCard = cards.find(c => c.id === first);
      const secondCard = cards.find(c => c.id === second);

      if (firstCard && secondCard && firstCard.matchId === secondCard.matchId) {
        // Match found!
        setTimeout(() => {
          setMatchedPairs(prev => [...prev, firstCard.matchId]);
          setScore(prev => prev + getPointsForMatch());
          setFlippedCards([]);
          setCanFlip(true);

          // Play success animation
          playFeedback('match');
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(card =>
            card.id === first || card.id === second
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
          setCanFlip(true);
          playFeedback('noMatch');
        }, 1500);
      }

      setAttempts(prev => prev + 1);
    }
  }, [flippedCards, cards]);

  // Check for game completion
  useEffect(() => {
    if (matchedPairs.length > 0 && matchedPairs.length === initialCards.length && !isComplete) {
      setTimeout(() => completeGame(), 1000);
    }
  }, [matchedPairs, initialCards.length, isComplete]);

  const handleCardClick = (cardId: string) => {
    if (!canFlip) return;

    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || matchedPairs.includes(card.matchId)) return;

    setCards(prev => prev.map(c =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));
    setFlippedCards(prev => [...prev, cardId]);
  };

  const getPointsForMatch = () => {
    const basePoints = difficulty === 'hard' ? 20 : difficulty === 'medium' ? 15 : 10;
    // Bonus points for fewer attempts
    const efficiencyBonus = Math.max(0, 10 - attempts) * 2;
    return basePoints + efficiencyBonus;
  };

  const playFeedback = (type: 'match' | 'noMatch') => {
    // Visual feedback
    if (type === 'match') {
      document.body.classList.add('animate-pulse');
      setTimeout(() => document.body.classList.remove('animate-pulse'), 500);
    }
  };

  const completeGame = () => {
    setIsComplete(true);
    const session: GameSession = {
      gameId,
      startTime: gameStartTime,
      endTime: new Date(),
      score,
      maxScore: initialCards.length * (getPointsForMatch() + 20), // Max includes efficiency bonus
      correctAnswers: matchedPairs.length,
      totalQuestions: initialCards.length,
      timeElapsed: Math.floor((new Date().getTime() - gameStartTime.getTime()) / 1000),
    };

    recordGameSession(session);
    onComplete?.(session);
  };

  const getThemeStyles = () => {
    const themes = {
      colorful: 'bg-gradient-to-b from-purple-400 to-pink-400',
      nature: 'bg-gradient-to-b from-green-400 to-emerald-600',
      space: 'bg-gradient-to-b from-indigo-900 to-purple-900',
      ocean: 'bg-gradient-to-b from-blue-400 to-cyan-600',
    };
    return themes[theme];
  };

  const getStarRating = (): 0 | 1 | 2 | 3 => {
    const efficiency = matchedPairs.length / Math.max(attempts, 1);
    if (efficiency >= 0.8) return 3;
    if (efficiency >= 0.6) return 2;
    if (efficiency >= 0.4) return 1;
    return 0;
  };

  if (isComplete) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${getThemeStyles()}`}>
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <h2 className="text-3xl font-bold text-center mb-6 font-display">
            Amazing Memory! 🎉
          </h2>
          <div className="text-center mb-6">
            <StarRating rating={getStarRating()} size="large" animated />
          </div>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Score:</span>
              <span className="font-bold">{score} points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pairs Found:</span>
              <span className="font-bold">{matchedPairs.length} / {initialCards.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Attempts:</span>
              <span className="font-bold">{attempts}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time:</span>
              <span className="font-bold">
                {Math.floor((new Date().getTime() - gameStartTime.getTime()) / 1000)}s
              </span>
            </div>
          </div>
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={() => window.location.reload()}
          >
            Play Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-4 ${getThemeStyles()}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white/90 rounded-2xl p-4 mb-6 shadow-lg">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold font-display">{title}</h1>
            <div className="flex items-center gap-4">
              <span className="font-semibold">Attempts: {attempts}</span>
              {timeLimit && (
                <span className="font-semibold">Time: {timeRemaining}s</span>
              )}
            </div>
          </div>
          <ProgressBar
            value={matchedPairs.length}
            max={initialCards.length}
            label="Pairs Found"
            color="primary"
          />
        </div>

        {/* Game Grid */}
        <div className={`
          grid gap-3
          ${gridCols === 4 ? 'grid-cols-2 md:grid-cols-4' : ''}
          ${gridCols === 6 ? 'grid-cols-3 md:grid-cols-6' : ''}
          ${gridCols === 8 ? 'grid-cols-4 md:grid-cols-8' : ''}
        `}>
          {cards.map(card => {
            const isMatched = matchedPairs.includes(card.matchId);
            const isFlipped = card.isFlipped || isMatched;

            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                disabled={isFlipped || !canFlip}
                className={`
                  aspect-square rounded-xl p-4 transition-all duration-500
                  ${isMatched ? 'opacity-50 scale-95' : 'hover:scale-105'}
                  ${!isFlipped && canFlip ? 'cursor-pointer' : 'cursor-default'}
                `}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
                  {/* Card Back */}
                  <div
                    className="absolute inset-0 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-lg"
                    style={{
                      backfaceVisibility: 'hidden',
                    }}>
                    <span className="text-4xl md:text-5xl">{cardBackImage}</span>
                  </div>

                  {/* Card Front */}
                  <div
                    className="absolute inset-0 rounded-xl flex flex-col items-center justify-center bg-white shadow-lg"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}>
                    {showImages && card.image && (
                      <span className="text-3xl md:text-4xl mb-2">{card.image}</span>
                    )}
                    <span className={`font-bold text-center px-2 text-gray-800 ${
                      showImages
                        ? 'text-sm md:text-base'
                        : 'text-xl md:text-2xl lg:text-3xl'
                    }`}>
                      {card.content}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}