/**
 * Music Notes Memory Game
 * Uses the MemoryCard engine to learn about music
 */

'use client';

import { useState, useEffect } from 'react';
import { MemoryCard } from '@/components/games/MemoryCard';
import type { MemoryCardData, GameSession } from '@/lib/types';
import musicData from '@/content/game-data/creative-music.json';
import { useRouter } from 'next/navigation';

export default function MusicNotesMemoryGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [cards, setCards] = useState<MemoryCardData[]>([]);

  useEffect(() => {
    // Load cards based on difficulty
    const pairs = musicData.musicNotesMemory[difficulty].pairs;
    setCards(pairs);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-100 via-pink-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🎵</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-accent">
              Music Notes Memory
            </h1>
            <p className="text-gray-600 mt-2">
              Match musical notes and instruments to learn about music!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-accent/10 border-2 border-accent/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-accent mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Musical note names</li>
              <li>• Different instruments</li>
              <li>• Music symbols and notation</li>
              <li>• Memory and matching skills</li>
            </ul>
          </div>

          {/* Difficulty Selection */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Difficulty:</h2>
            <div className="space-y-2">
              <button
                onClick={() => setDifficulty('easy')}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  difficulty === 'easy'
                    ? 'border-success bg-success/10 text-success font-bold'
                    : 'border-gray-200 hover:border-success/50'
                }`}
              >
                🌟 Easy (6 Pairs - Musical Notes)
                <div className="text-xs mt-1 font-normal">
                  Learn basic note names!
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
                ⭐⭐ Medium (8 Pairs - Instruments)
                <div className="text-xs mt-1 font-normal">
                  Match different instruments!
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
                ⭐⭐⭐ Hard (10 Pairs - Music Theory)
                <div className="text-xs mt-1 font-normal">
                  Master music symbols and notation!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Playing! 🎵
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/creative')}
            className="w-full mt-3 text-gray-600 hover:text-accent transition-colors"
          >
            ← Back to Creative Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MemoryCard
      gameId="music-notes-memory"
      title="Music Notes Memory"
      cards={cards}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 120 : difficulty === 'medium' ? 150 : 180}
      theme="music"
      onComplete={handleComplete}
      showImages={true}
    />
  );
}
