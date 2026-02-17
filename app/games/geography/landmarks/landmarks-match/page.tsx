/**
 * Landmarks Match Game
 */

'use client';

import { useState, useEffect } from 'react';
import { MemoryCard } from '@/components/games/MemoryCard';
import type { MemoryCardData, GameSession } from '@/lib/types';
import landmarksData from '@/content/game-data/geography-landmarks.json';
import { useRouter } from 'next/navigation';

export default function LandmarksMatchGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [cards, setCards] = useState<MemoryCardData[]>([]);

  useEffect(() => {
    const pairs = landmarksData.landmarksMatch[difficulty].pairs;
    setCards(pairs);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🏛️</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-warning">
              World Landmarks Match
            </h1>
            <p className="text-gray-600 mt-2">
              Match famous landmarks from around the world!
            </p>
          </div>

          <div className="bg-warning/10 border-2 border-warning/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-warning mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Famous world landmarks</li>
              <li>• Historical monuments</li>
              <li>• Cultural heritage sites</li>
              <li>• Memory skills</li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Difficulty:</h2>
            <div className="space-y-2">
              {[
                { key: 'easy', num: 6, label: 'Famous Landmarks', desc: 'Eiffel Tower, Pyramids, and more!' },
                { key: 'medium', num: 8, label: 'World Wonders', desc: 'Great Wall, Taj Mahal, Petra!' },
                { key: 'hard', num: 10, label: 'Historic Sites', desc: 'Challenge with rare landmarks!' }
              ].map((level, idx) => (
                <button
                  key={level.key}
                  onClick={() => setDifficulty(level.key as any)}
                  className={`w-full p-3 rounded-xl border-2 transition-all ${
                    difficulty === level.key
                      ? 'border-warning bg-warning/10 text-warning font-bold'
                      : 'border-gray-200 hover:border-warning/50'
                  }`}
                >
                  {'⭐'.repeat(idx + 1)} {level.key.charAt(0).toUpperCase() + level.key.slice(1)} ({level.num} Pairs - {level.label})
                  <div className="text-xs mt-1 font-normal">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-warning text-white py-4 rounded-xl font-bold text-lg hover:bg-warning/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Matching! 🏛️
          </button>

          <button
            onClick={() => router.push('/games/geography')}
            className="w-full mt-3 text-gray-600 hover:text-warning transition-colors"
          >
            ← Back to Geography Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MemoryCard
      gameId="landmarks-match"
      title="World Landmarks Match"
      cards={cards}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 120 : difficulty === 'medium' ? 150 : 180}
      theme="geography"
      onComplete={handleComplete}
      showImages={true}
    />
  );
}
