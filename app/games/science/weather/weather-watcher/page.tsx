/**
 * Weather Watcher Game
 * Uses the MultipleChoice engine to learn about weather and seasons
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import weatherData from '@/content/game-data/science-weather.json';
import { useRouter } from 'next/navigation';

export default function WeatherWatcherGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = weatherData.weatherWatcher[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-200 via-blue-100 to-cyan-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🌤️</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-info">
              Weather Watcher
            </h1>
            <p className="text-gray-600 mt-2">
              Discover the amazing world of weather and seasons!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-info/10 border-2 border-info/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-info mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Different types of weather</li>
              <li>• Four seasons and their features</li>
              <li>• Weather patterns and tools</li>
              <li>• The water cycle</li>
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
                🌟 Easy (Basic Weather)
                <div className="text-xs mt-1 font-normal">
                  Learn about sun, rain, snow, and more!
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
                ⭐⭐ Medium (Seasons & Tools)
                <div className="text-xs mt-1 font-normal">
                  Explore seasons and weather tools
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
                ⭐⭐⭐ Hard (Weather Science)
                <div className="text-xs mt-1 font-normal">
                  Learn about clouds, humidity, and more!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-info text-white py-4 rounded-xl font-bold text-lg hover:bg-info/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Watching! 🌤️
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/science')}
            className="w-full mt-3 text-gray-600 hover:text-info transition-colors"
          >
            ← Back to Science Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="weather-watcher"
      title="Weather Watcher"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 40 : difficulty === 'medium' ? 30 : 20}
      theme="nature"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
