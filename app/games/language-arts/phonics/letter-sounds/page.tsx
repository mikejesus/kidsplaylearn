/**
 * Letter Sounds Game
 * Uses the MultipleChoice engine to learn phonics
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import letterSoundsData from '@/content/game-data/language-letter-sounds.json';
import { useRouter } from 'next/navigation';

export default function LetterSoundsGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = letterSoundsData.letterSounds[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-100 via-pink-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🔤</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-accent">
              Letter Sounds
            </h1>
            <p className="text-gray-600 mt-2">
              Learn the sounds that letters make!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-accent/10 border-2 border-accent/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-accent mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Letter sounds (phonics)</li>
              <li>• Beginning letter recognition</li>
              <li>• Sound-letter relationships</li>
              <li>• Letter combinations</li>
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
                🌟 Easy (Letters A-E)
                <div className="text-xs mt-1 font-normal">
                  Learn your first letter sounds!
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
                ⭐⭐ Medium (More Letters)
                <div className="text-xs mt-1 font-normal">
                  Practice with more letter sounds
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
                ⭐⭐⭐ Hard (Letter Combos)
                <div className="text-xs mt-1 font-normal">
                  Challenge with CH, SH, TH sounds!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Learning! 🔤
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
    <MultipleChoice
      gameId="letter-sounds"
      title="Letter Sounds"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 40 : difficulty === 'medium' ? 30 : 25}
      theme="reading"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
