/**
 * Continents & Oceans Game
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import geoData from '@/content/game-data/geography-continents.json';
import { useRouter } from 'next/navigation';

export default function ContinentsOceansGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    const questionData = geoData.continentsOceans[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-100 via-green-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🗺️</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-info">
              Continents & Oceans
            </h1>
            <p className="text-gray-600 mt-2">
              Explore Earth's continents and oceans!
            </p>
          </div>

          <div className="bg-info/10 border-2 border-info/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-info mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 7 continents of the world</li>
              <li>• Major oceans</li>
              <li>• Geographic facts</li>
              <li>• World map knowledge</li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Difficulty:</h2>
            <div className="space-y-2">
              {[
                { key: 'easy', label: 'Easy (Basics)', desc: 'Learn the continents and oceans!' },
                { key: 'medium', label: 'Medium (Geography)', desc: 'Explore world features!' },
                { key: 'hard', label: 'Hard (Expert)', desc: 'Challenge your knowledge!' }
              ].map((level, idx) => (
                <button
                  key={level.key}
                  onClick={() => setDifficulty(level.key as any)}
                  className={`w-full p-3 rounded-xl border-2 transition-all ${
                    difficulty === level.key
                      ? 'border-info bg-info/10 text-info font-bold'
                      : 'border-gray-200 hover:border-info/50'
                  }`}
                >
                  {'⭐'.repeat(idx + 1)} {level.label}
                  <div className="text-xs mt-1 font-normal">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-info text-white py-4 rounded-xl font-bold text-lg hover:bg-info/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Exploring! 🗺️
          </button>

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
      gameId="continents-oceans"
      title="Continents & Oceans"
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
