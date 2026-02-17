/**
 * World Capitals Game
 * Uses the MultipleChoice engine to learn world capitals
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import capitalsData from '@/content/game-data/geography-capitals.json';
import { useRouter } from 'next/navigation';

export default function WorldCapitalsGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = capitalsData.worldCapitals[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-100 via-blue-50 to-yellow-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🌍</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-info">
              World Capitals
            </h1>
            <p className="text-gray-600 mt-2">
              Learn the capital cities of countries around the world!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-info/10 border-2 border-info/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-info mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Capital cities worldwide</li>
              <li>• Country and city names</li>
              <li>• World geography basics</li>
              <li>• Cultural awareness</li>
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
                🌟 Easy (Major Countries)
                <div className="text-xs mt-1 font-normal">
                  USA, France, Japan, and more!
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
                ⭐⭐ Medium (World Tour)
                <div className="text-xs mt-1 font-normal">
                  Explore capitals across continents!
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
                ⭐⭐⭐ Hard (Global Expert)
                <div className="text-xs mt-1 font-normal">
                  Challenge yourself with tricky capitals!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-info text-white py-4 rounded-xl font-bold text-lg hover:bg-info/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Exploring! 🌍
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/geography')}
            className="w-full mt-3 text-gray-600 hover:text-info transition-colors"
          >
            ← Back to Geography Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="world-capitals"
      title="World Capitals"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 40 : difficulty === 'medium' ? 30 : 25}
      theme="geography"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
