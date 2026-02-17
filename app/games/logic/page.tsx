/**
 * Logic Games Category Page
 */

'use client';

import { useState, useMemo } from 'react';
import { GameCard } from '@/components/ui/GameCard';
import { getGamesByCategory, getGameUrl, isGamePlayable } from '@/data/games-registry';
import { getGameProgress } from '@/lib/progress';
import { useRouter } from 'next/navigation';

export default function LogicGamesPage() {
  const router = useRouter();
  const logicGames = getGamesByCategory('logic');
  const [activeTopic, setActiveTopic] = useState('All');

  const filteredGames = useMemo(() => {
    if (activeTopic === 'All') return logicGames;
    return logicGames.filter(game =>
      game.tags?.some(tag => tag.toLowerCase() === activeTopic.toLowerCase())
    );
  }, [logicGames, activeTopic]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="text-6xl">🧩</span>
          <h1 className="text-4xl font-bold mt-4 font-display text-primary">
            Logic Games
          </h1>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            Sharpen your thinking skills with puzzles, patterns, and brain teasers!
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['All', 'Patterns', 'Puzzles', 'Riddles', 'Sorting', 'Problem Solving', 'Brain Teasers'].map(
            (topic) => (
              <button
                key={topic}
                onClick={() => setActiveTopic(topic)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  topic === activeTopic
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 hover:bg-primary/10'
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
            Logic Learning Tips for Parents
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <span className="text-2xl">🧠</span>
              <div>
                <h3 className="font-semibold">Start Simple</h3>
                <p className="text-sm text-gray-600">
                  Begin with easy patterns and gradually increase difficulty.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">💭</span>
              <div>
                <h3 className="font-semibold">Think Aloud</h3>
                <p className="text-sm text-gray-600">
                  Verbalize your reasoning process to model problem-solving.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">⏰</span>
              <div>
                <h3 className="font-semibold">Allow Time to Think</h3>
                <p className="text-sm text-gray-600">
                  Don't rush - let children work through problems at their pace.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h3 className="font-semibold">Embrace Mistakes</h3>
                <p className="text-sm text-gray-600">
                  Errors are learning opportunities - discuss what went wrong.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/games')}
            className="text-primary hover:underline"
          >
            ← Back to All Games
          </button>
        </div>
      </div>
    </div>
  );
}
