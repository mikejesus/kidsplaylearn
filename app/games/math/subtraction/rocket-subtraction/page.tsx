/**
 * Rocket Subtraction Game
 * Uses the MultipleChoice engine for subtraction practice
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import subtractionData from '@/content/game-data/math-subtraction.json';
import { useRouter } from 'next/navigation';

export default function RocketSubtractionGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = subtractionData.rocketSubtraction[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-purple-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🚀</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-primary">
              Rocket Subtraction
            </h1>
            <p className="text-gray-600 mt-2">
              Blast off into space while mastering subtraction!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-primary/10 border-2 border-primary/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-primary mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Taking away numbers (subtraction)</li>
              <li>• Counting backwards</li>
              <li>• Finding the difference</li>
              <li>• Mental math strategies</li>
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
                🌟 Easy (Subtraction to 10)
                <div className="text-xs mt-1 font-normal">
                  Perfect for beginners learning to subtract!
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
                ⭐⭐ Medium (Subtraction to 20)
                <div className="text-xs mt-1 font-normal">
                  Practice two-digit subtraction skills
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
                ⭐⭐⭐ Hard (Subtraction to 100)
                <div className="text-xs mt-1 font-normal">
                  Challenge yourself with larger numbers!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Launch Rocket! 🚀
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/math')}
            className="w-full mt-3 text-gray-600 hover:text-primary transition-colors"
          >
            ← Back to Math Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="rocket-subtraction"
      title="Rocket Subtraction"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 30 : difficulty === 'medium' ? 20 : 15}
      theme="space"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}