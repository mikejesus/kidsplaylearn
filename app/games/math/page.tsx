/**
 * Math Games Category Page
 */

'use client';

import { useState, useMemo } from 'react';
import { GameCard } from '@/components/ui/GameCard';
import { getGamesByCategory, getGameUrl, isGamePlayable } from '@/data/games-registry';
import { getGameProgress } from '@/lib/progress';
import { useRouter } from 'next/navigation';

export default function MathGamesPage() {
  const router = useRouter();
  const mathGames = getGamesByCategory('math');
  const [activeTopic, setActiveTopic] = useState('All');

  const filteredGames = useMemo(() => {
    if (activeTopic === 'All') return mathGames;
    return mathGames.filter(game =>
      game.tags?.some(tag => tag.toLowerCase() === activeTopic.toLowerCase())
    );
  }, [mathGames, activeTopic]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-orange-100">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="text-6xl">🔢</span>
          <h1 className="text-4xl font-bold mt-4 font-display text-secondary">
            Math Games
          </h1>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            Master numbers, operations, and problem-solving through fun interactive games!
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['All', 'Addition', 'Subtraction', 'Multiplication', 'Division', 'Fractions', 'Geometry'].map(
            (topic) => (
              <button
                key={topic}
                onClick={() => setActiveTopic(topic)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  topic === activeTopic
                    ? 'bg-secondary text-white'
                    : 'bg-white text-gray-700 hover:bg-secondary/10'
                }`}
              >
                {topic}
              </button>
            )
          )}
        </div>

        {/* Games Count */}
        <div className="mb-6 text-center">
          <p className="text-lg font-semibold">
            {filteredGames.filter(g => isGamePlayable(g.id)).length} playable games
            {filteredGames.length > filteredGames.filter(g => isGamePlayable(g.id)).length &&
              ` (${filteredGames.length - filteredGames.filter(g => isGamePlayable(g.id)).length} coming soon)`}
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => {
            const progress = getGameProgress(game.id);
            return (
              <GameCard
                key={game.id}
                game={game}
                href={getGameUrl(game.id)}
                showProgress={true}
                stars={progress?.stars || 0}
              />
            );
          })}
        </div>

        {/* Learning Tips */}
        <div className="mt-12 bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-4 font-display">
            Math Learning Tips for Parents
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <h3 className="font-semibold">Make it Visual</h3>
                <p className="text-sm text-gray-600">
                  Use objects like fruits, toys, or blocks to make math concepts tangible.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h3 className="font-semibold">Practice Daily</h3>
                <p className="text-sm text-gray-600">
                  Just 10 minutes of daily practice can significantly improve math skills.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <h3 className="font-semibold">Celebrate Progress</h3>
                <p className="text-sm text-gray-600">
                  Reward effort and improvement, not just perfect scores.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎮</span>
              <div>
                <h3 className="font-semibold">Make it Fun</h3>
                <p className="text-sm text-gray-600">
                  Games turn learning into play, reducing math anxiety.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/games')}
            className="text-secondary hover:underline"
          >
            ← Back to All Games
          </button>
        </div>
      </div>
    </div>
  );
}