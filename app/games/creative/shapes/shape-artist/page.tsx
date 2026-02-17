/**
 * Shape Artist Game
 * Uses the MultipleChoice engine to learn about shapes
 */

'use client';

import { useState, useEffect } from 'react';
import { MultipleChoice } from '@/components/games/MultipleChoice';
import type { GameQuestion, GameSession } from '@/lib/types';
import shapeData from '@/content/game-data/creative-shapes.json';
import { useRouter } from 'next/navigation';

export default function ShapeArtistGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [questions, setQuestions] = useState<GameQuestion[]>([]);

  useEffect(() => {
    // Load questions based on difficulty
    const questionData = shapeData.shapeArtist[difficulty];
    setQuestions(questionData);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-100 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🔷</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-primary">
              Shape Artist
            </h1>
            <p className="text-gray-600 mt-2">
              Explore the wonderful world of shapes and geometry!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-primary/10 border-2 border-primary/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-primary mb-2">🎯 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Basic and advanced shapes</li>
              <li>• Counting sides and corners</li>
              <li>• 2D and 3D shapes</li>
              <li>• Geometry fundamentals</li>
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
                🌟 Easy (Basic Shapes)
                <div className="text-xs mt-1 font-normal">
                  Learn circles, squares, and triangles!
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
                ⭐⭐ Medium (Polygons & 3D)
                <div className="text-xs mt-1 font-normal">
                  Explore pentagons, hexagons, and cubes!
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
                ⭐⭐⭐ Hard (Geometry Concepts)
                <div className="text-xs mt-1 font-normal">
                  Master angles, radius, and more!
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Creating! 🔷
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/creative')}
            className="w-full mt-3 text-gray-600 hover:text-primary transition-colors"
          >
            ← Back to Creative Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <MultipleChoice
      gameId="shape-artist"
      title="Shape Artist"
      questions={questions}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 40 : difficulty === 'medium' ? 30 : 25}
      theme="shapes"
      onComplete={handleComplete}
      showHints={difficulty !== 'hard'}
      shuffleOptions={true}
    />
  );
}
