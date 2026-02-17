/**
 * Logic Riddles Game
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import riddleData from '@/content/game-data/logic-riddles.json';
import { useRouter } from 'next/navigation';

export default function LogicRiddlesGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    const questionData = riddleData.logicRiddles[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🤔</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-accent">
              Logic Riddles
            </h1>
            <p className="text-gray-600 mt-2">
              Solve clever riddles and train your brain!
            </p>
          </div>

          <div className="bg-accent/10 border-2 border-accent/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-accent mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Critical thinking</li>
              <li>• Problem-solving skills</li>
              <li>• Lateral thinking</li>
              <li>• Creative reasoning</li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Difficulty:</h2>
            <div className="space-y-2">
              {[
                { key: 'easy', label: 'Fun Riddles', desc: 'Simple brain teasers!' },
                { key: 'medium', label: 'Tricky Riddles', desc: 'Think outside the box!' },
                { key: 'hard', label: 'Mind Benders', desc: 'Expert-level challenges!' }
              ].map((level, idx) => (
                <button
                  key={level.key}
                  onClick={() => setDifficulty(level.key as any)}
                  className={`w-full p-3 rounded-xl border-2 transition-all ${
                    difficulty === level.key
                      ? 'border-accent bg-accent/10 text-accent font-bold'
                      : 'border-gray-200 hover:border-accent/50'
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
            className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg hover:bg-accent/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Solving! 🤔
          </button>

          <button
            onClick={() => router.push('/games/logic')}
            className="w-full mt-3 text-gray-600 hover:text-accent transition-colors"
          >
            ← Back to Logic Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="logic-riddles"
      title="Logic Riddles"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 45 : difficulty === 'medium' ? 35 : 30}
      theme="logic"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
