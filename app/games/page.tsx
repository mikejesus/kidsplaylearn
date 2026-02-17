/**
 * ADHD Executive Function Games Page
 * Showcasing all 7 interactive games
 */

import Link from 'next/link';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';
import { EmailSubscribe } from '@/components/forms/EmailSubscribe';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ADHD Executive Function Games | KidsFocusLearn',
  description: '7 research-backed games designed for ADHD kids. Build working memory, impulse control, focus, time awareness, planning, emotional intelligence, and flexible thinking.',
  keywords: ['ADHD games', 'executive function games', 'ADHD kids activities', 'working memory games', 'impulse control games'],
};

export default function AllGamesPage() {
  // All 7 ADHD Executive Function Games
  const games = [
    {
      id: 'working-memory',
      title: '🧠 Working Memory Match',
      description: 'Classic memory game with 6 pairs. Match cards to build short-term memory skills.',
      href: '/games/working-memory',
      skill: 'Working Memory',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
    },
    {
      id: 'impulse-control',
      title: '🛑 Impulse Control Challenge',
      description: 'Simon Says variant. Only click when Simon Says - practice stop-and-think skills!',
      href: '/games/impulse-control',
      skill: 'Impulse Control',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-green-50 hover:bg-green-100 border-green-200',
    },
    {
      id: 'time-management',
      title: '⏱️ Time Management Timer',
      description: 'Beat the clock challenges. Makes time visible - critical for time-blind ADHD brains.',
      href: '/games/time-management',
      skill: 'Time Awareness',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-orange-50 hover:bg-orange-100 border-orange-200',
    },
    {
      id: 'planning-sequencing',
      title: '📋 Planning & Sequencing',
      description: 'Put steps in order for real tasks like making breakfast or getting ready for school.',
      href: '/games/planning-sequencing',
      skill: 'Planning & Organization',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
    },
    {
      id: 'focus-training',
      title: '🎯 Focus Training',
      description: 'Find targets among distractors. Practice selective attention and filtering.',
      href: '/games/focus-training',
      skill: 'Selective Attention',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200',
    },
    {
      id: 'emotional-recognition',
      title: '😊 Emotional Recognition',
      description: 'Match emoji faces to feelings. Build emotional intelligence and social awareness.',
      href: '/games/emotional-recognition',
      skill: 'Emotional Intelligence',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-amber-50 hover:bg-amber-100 border-amber-200',
    },
    {
      id: 'flexible-thinking',
      title: '🧩 Flexible Thinking Puzzles',
      description: 'Find multiple solutions to problems. Reduces rigid thinking and meltdowns.',
      href: '/games/flexible-thinking',
      skill: 'Cognitive Flexibility',
      duration: '3-5 minutes',
      age: 'Ages 6-12',
      color: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-primary/10">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <span className="text-7xl">🎮</span>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-primary mt-4">
            ADHD Executive Function Games
          </h1>
          <p className="text-lg text-gray-600 mt-3 max-w-2xl mx-auto">
            7 research-backed games designed specifically for ADHD brains. Short sessions, instant rewards, real skills.
          </p>
        </div>

        {/* ADHD Design Principles */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-center mb-4">
            Why These Games Work for ADHD
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <span className="text-4xl">⏱️</span>
              <h3 className="font-bold mt-2">3-5 Minute Sessions</h3>
              <p className="text-sm text-gray-600 mt-1">Perfect for ADHD attention spans</p>
            </div>
            <div>
              <span className="text-4xl">🏆</span>
              <h3 className="font-bold mt-2">Instant Feedback</h3>
              <p className="text-sm text-gray-600 mt-1">Dopamine hits every 30-60 seconds</p>
            </div>
            <div>
              <span className="text-4xl">🧠</span>
              <h3 className="font-bold mt-2">Executive Function Focus</h3>
              <p className="text-sm text-gray-600 mt-1">Build skills ADHD kids need most</p>
            </div>
          </div>
        </div>

        {/* Ad Placement */}
        <div className="flex justify-center mb-8">
          <AdPlaceholder size="leaderboard" />
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {games.map((game) => (
            <Link
              key={game.id}
              href={game.href}
              className="group"
            >
              <div className={`${game.color} border-2 rounded-3xl p-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl h-full flex flex-col`}>
                <h3 className="text-2xl font-bold mb-3">{game.title}</h3>
                <p className="text-gray-700 mb-4 flex-grow">{game.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">🎯 Skill:</span>
                    <span className="text-gray-700">{game.skill}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">⏱️ Duration:</span>
                    <span className="text-gray-700">{game.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">👦 Age:</span>
                    <span className="text-gray-700">{game.age}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t-2 border-gray-300">
                  <span className="text-primary font-bold group-hover:underline">
                    Play Now →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Educational Info Box */}
        <div className="mt-12 bg-white rounded-2xl p-6 shadow-lg max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 font-display">
            How to Use These Games
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h3 className="font-bold">Start with one game per day</h3>
                <p className="text-sm">Don't overwhelm - one 3-5 minute session builds habits</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">⏰</span>
              <div>
                <h3 className="font-bold">Best timing: when medication is active</h3>
                <p className="text-sm">If your child takes ADHD medication, play 30-60 minutes after they take it</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎉</span>
              <div>
                <h3 className="font-bold">Celebrate effort, not just success</h3>
                <p className="text-sm">Praise trying, focusing, and persistence - not just winning</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🔄</span>
              <div>
                <h3 className="font-bold">Repeat games for mastery</h3>
                <p className="text-sm">ADHD kids need more repetition - same game daily for a week builds skills</p>
              </div>
            </div>
          </div>
        </div>

        {/* Link to Guides */}
        <div className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">
            Want More ADHD Strategies?
          </h2>
          <p className="text-gray-700 mb-6">
            Check out our parent guides on ADHD learning strategies, homework help, IEPs, and more
          </p>
          <Link
            href="/guides"
            className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary/90 transition-all transform hover:scale-105"
          >
            📚 Browse ADHD Guides
          </Link>
        </div>

        {/* Newsletter Subscribe */}
        <div className="mt-8">
          <EmailSubscribe
            variant="compact"
            title="Get Weekly ADHD Tips!"
            description="Subscribe for ADHD strategies, new games, and parenting resources."
          />
        </div>
      </div>
    </div>
  );
}
