/**
 * Animal Food Chain Game
 * Uses the DragAndDrop engine to teach ecosystems
 */

'use client';

import { useState, useEffect } from 'react';
import { DragAndDrop } from '@/components/games/DragAndDrop';
import type { GameSession } from '@/lib/types';
import foodChainData from '@/content/game-data/science-food-chain.json';
import { useRouter } from 'next/navigation';

export default function AnimalFoodChainGame() {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameData, setGameData] = useState<any>(null);

  useEffect(() => {
    // Load game data based on difficulty
    const data = foodChainData.foodChainGame[difficulty];
    setGameData(data);
  }, [difficulty]);

  const handleComplete = (session: GameSession) => {
    console.log('Game completed:', session);
  };

  if (!gameStarted || !gameData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 to-green-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <div className="text-center mb-6">
            <span className="text-6xl">🦁</span>
            <h1 className="text-3xl font-bold mt-4 font-display text-success">
              Animal Food Chain
            </h1>
            <p className="text-gray-600 mt-2">
              Learn how energy flows through ecosystems!
            </p>
          </div>

          {/* Educational Info */}
          <div className="bg-success/10 border-2 border-success/30 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-success mb-2">🌱 What You'll Learn:</h2>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Producers make their own food (plants)</li>
              <li>• Herbivores eat plants</li>
              <li>• Carnivores eat other animals</li>
              <li>• Energy flows from producers to consumers</li>
            </ul>
          </div>

          {/* Difficulty Selection */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Choose Your Challenge:</h2>
            <div className="space-y-2">
              <button
                onClick={() => setDifficulty('easy')}
                className={`w-full p-3 rounded-xl border-2 transition-all ${
                  difficulty === 'easy'
                    ? 'border-success bg-success/10 text-success font-bold'
                    : 'border-gray-200 hover:border-success/50'
                }`}
              >
                🌿 Easy - Basic Land Animals
                <div className="text-xs mt-1 font-normal">
                  Learn about producers, herbivores, and carnivores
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
                🐠 Medium - Ocean Food Chain
                <div className="text-xs mt-1 font-normal">
                  Build a complete ocean ecosystem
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
                🌴 Hard - Rainforest Ecosystem
                <div className="text-xs mt-1 font-normal">
                  Include omnivores and decomposers
                </div>
              </button>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-success text-white py-4 rounded-xl font-bold text-lg hover:bg-success/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Building Food Chains 🚀
          </button>

          {/* Back Button */}
          <button
            onClick={() => router.push('/games/science')}
            className="w-full mt-3 text-gray-600 hover:text-success transition-colors"
          >
            ← Back to Science Games
          </button>
        </div>
      </div>
    );
  }

  return (
    <DragAndDrop
      gameId="animal-food-chain"
      title="Animal Food Chain"
      instructions={gameData.instructions}
      items={gameData.items}
      zones={gameData.zones}
      difficulty={difficulty}
      timeLimit={difficulty === 'easy' ? 60 : difficulty === 'medium' ? 90 : 120}
      theme="nature"
      onComplete={handleComplete}
      showLabels={true}
      randomizeItems={true}
      feedbackMode={difficulty === 'hard' ? 'onSubmit' : 'instant'}
    />
  );
}