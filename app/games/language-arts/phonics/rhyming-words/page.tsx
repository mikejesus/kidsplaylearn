/**
 * Rhyming Words Game
 * Uses the MultipleChoice engine to learn about rhyming
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import rhymingData from '@/content/game-data/language-rhyming.json';
import { useRouter } from 'next/navigation';

export default function RhymingWordsGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = rhymingData.rhymingWords[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-orange-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🎵</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-warning">
              Rhyming Words
            </h1>
            <p className="text-gray-600 mt-2">
              Find words that rhyme and build word families!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-warning/10 border-2 border-warning/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-warning mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Identifying rhyming words</li>
              <li>• Word families and patterns</li>
              <li>• Sound awareness (phonics)</li>
              <li>• Building vocabulary</li>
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
                🌟 Easy (Simple Rhymes)
                <div className="text-xs mt-1 font-normal">
                  Cat and Hat, Dog and Frog!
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
                ⭐⭐ Medium (More Rhymes)
                <div className="text-xs mt-1 font-normal">
                  Practice with longer words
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
                ⭐⭐⭐ Hard (Tricky Rhymes)
                <div className="text-xs mt-1 font-normal">
                  Challenge with complex words!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-warning text-white py-4 rounded-xl font-bold text-lg hover:bg-warning/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Rhyming! 🎵
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/language-arts')}
            className="w-full mt-3 text-gray-600 hover:text-warning transition-colors"
          >
            ← Back to Language Arts Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="rhyming-words"
      title="Rhyming Words"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 35 : difficulty === 'medium' ? 30 : 25}
      theme="reading"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
