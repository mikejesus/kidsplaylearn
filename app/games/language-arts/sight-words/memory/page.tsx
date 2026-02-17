/**
 * Sight Word Memory Game
 * Uses the MemoryCard engine to teach common sight words
 */

'use client';

import { useState, useEffect } from 'react';
import { MemoryCard } from '@/components/games/MemoryCard';
import type { GameSession } from '@/lib/types';
import sightWordData from '@/content/game-data/language-sight-words.json';
import { useRouter } from 'next/navigation';

export default function SightWordMemoryGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    // Load cards based on difficulty
    const wordData = sightWordData.sightWordMemory[difficulty];
    console.log('Loading sight words for difficulty:', difficulty);
    console.log('Word data:', wordData);
    setCards(wordData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-400 to-pink-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">📖</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-accent">
              Sight Word Memory
            </h1>
            <p className="text-gray-600 mt-2">
              Match sight words to build reading fluency!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-accent/10 border-2 border-accent/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-accent mb-2">📚 What are Sight Words?</h2>
            <p className="text-sm text-gray-700">
              Sight words are common words that children should recognize instantly without sounding them out.
              They make up 50-75% of what we read!
            </p>
          </div>

          {/* Difficulty Selection */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Your Level:</h2>
            <div className="space-y-2">
              <button
                onClick={() => setDifficulty('easy')}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  difficulty === 'easy'
                    ? 'border-success bg-success/10 text-success font-bold'
                    : 'border-gray-200 hover:border-success/50'
                }`}
              >
                🌟 Easy - Basic Sight Words
                <div className="text-xs mt-1 font-normal">
                  the, and, is, it, in, to, he, she
                </div>
              </button>
              <button
                onClick={() => setDifficulty('medium')}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  difficulty === 'medium'
                    ? 'border-warning bg-warning/10 text-warning font-bold'
                    : 'border-gray-200 hover:border-warning/50'
                }`}
              >
                ⭐⭐ Medium - Common Words
                <div className="text-xs mt-1 font-normal">
                  was, they, have, what, where, when
                </div>
              </button>
              <button
                onClick={() => setDifficulty('hard')}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  difficulty === 'hard'
                    ? 'border-error bg-error/10 text-error font-bold'
                    : 'border-gray-200 hover:border-error/50'
                }`}
              >
                ⭐⭐⭐ Hard - Advanced Words
                <div className="text-xs mt-1 font-normal">
                  because, through, between, around
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Matching! 🚀
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/language-arts')}
            className="w-full mt-3 text-gray-600 hover:text-accent transition-colors"
          >
            ← Back to Language Arts Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MemoryCard
      gameId="sight-word-memory"
      title="Sight Word Memory"
      cards={cards}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 90 : difficulty === 'medium' ? 120 : 180}
      theme="colorful"
      onComplete={handleComplete}
      gridCols={difficulty === 'hard' ? 6 : difficulty === 'medium' ? 4 : 4}
      cardBackImage="📚"
      showImages={false}
    />
  );
}