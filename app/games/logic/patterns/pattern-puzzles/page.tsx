/**
 * Pattern Puzzles Game
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import patternData from '@/content/game-data/logic-patterns.json';
import { useRouter } from 'next/navigation';

export default function PatternPuzzlesGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    const questionData = patternData.patternPuzzles[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-100 via-blue-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🧩</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-primary">
              Pattern Puzzles
            </h1>
            <p className="text-gray-600 mt-2">
              Complete patterns and predict what comes next!
            </p>
          </div>

          <div className="bg-primary/10 border-2 border-primary/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-primary mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Recognizing patterns</li>
              <li>• Sequencing and logic</li>
              <li>• Critical thinking</li>
              <li>• Predicting outcomes</li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Difficulty:</h2>
            <div className="space-y-2">
              {[
                { key: 'easy', label: 'Simple Patterns', desc: 'Colors, shapes, and numbers!' },
                { key: 'medium', label: 'Number Sequences', desc: 'Counting patterns and more!' },
                { key: 'hard', label: 'Advanced Logic', desc: 'Fibonacci, squares, and more!' }
              ].map((level, idx) => (
                <button
                  key={level.key}
                  onClick={() => setDifficulty(level.key as any)}
                  className={`w-full p-3 rounded-xl border-2 transition-all ${
                    difficulty === level.key
                      ? 'border-primary bg-primary/10 text-primary font-bold'
                      : 'border-gray-200 hover:border-primary/50'
                  }`}
                >
                  {'⭐'.repeat(idx + 1)} {level.key.charAt(0).toUpperCase() + level.key.slice(1)} ({level.label})
                  <div className="text-xs mt-1 font-normal">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Solving! 🧩
          </button>

          <button
            onClick={() => router.push('/games/logic')}
            className="w-full mt-3 text-gray-600 hover:text-primary transition-colors"
          >
            ← Back to Logic Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="pattern-puzzles"
      title="Pattern Puzzles"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 40 : difficulty === 'medium' ? 30 : 25}
      theme="logic"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
