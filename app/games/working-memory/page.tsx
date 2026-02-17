/**
 * Working Memory Match Game Page
 * ADHD-Friendly Executive Function Game
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { WorkingMemoryMatch } from '@/components/games/WorkingMemoryMatch';

export const metadata: Metadata = {
  title: 'Working Memory Match Game | KidsFocusLearn',
  description: 'ADHD-friendly memory matching game. Build working memory skills with immediate rewards and short 3-5 minute sessions.',
  keywords: ['working memory game', 'ADHD memory game', 'executive function', 'kids memory match'],
};

export default function WorkingMemoryGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Working Memory Match</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">🧠</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Working Memory Match
                </h1>
                <p className="text-gray-600 mt-2">
                  Build executive function skills through fun matching challenges
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Immediate Rewards</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-1">🧠</div>
                <div className="text-sm font-semibold">Memory Building</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <WorkingMemoryMatch />
          </div>
        </div>

        {/* ADHD Design Principles */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              Why This Works for ADHD Brains
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Instant Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Every match triggers immediate celebration with particles and encouragement
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⏱️</span>
                <div>
                  <h3 className="font-bold mb-1">Short Sessions</h3>
                  <p className="text-gray-700 text-sm">
                    3-5 minute games match ADHD attention spans perfectly
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎯</span>
                <div>
                  <h3 className="font-bold mb-1">Clear Goals</h3>
                  <p className="text-gray-700 text-sm">
                    No ambiguity - match all pairs to win. Simple and concrete.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🔥</span>
                <div>
                  <h3 className="font-bold mb-1">Streak Tracking</h3>
                  <p className="text-gray-700 text-sm">
                    Visual streak counter provides dopamine hits for consecutive matches
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">High Contrast Visuals</h3>
                  <p className="text-gray-700 text-sm">
                    Clear, simple design reduces cognitive load and distractions
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🧠</span>
                <div>
                  <h3 className="font-bold mb-1">Working Memory Practice</h3>
                  <p className="text-gray-700 text-sm">
                    Strengthens one of the core executive functions ADHD kids struggle with
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Benefits */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              Executive Function Skills This Game Builds
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Working Memory</h3>
                <p className="text-gray-700">
                  Holding card positions in mind while searching for matches strengthens working memory capacity—one of the most impaired executive functions in ADHD.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Visual Recognition</h3>
                <p className="text-gray-700">
                  Quickly identifying and remembering visual patterns improves processing speed and pattern recognition skills.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Impulse Control</h3>
                <p className="text-gray-700">
                  Waiting to see if cards match (rather than clicking rapidly) practices the "pause and think" skill ADHD kids need.
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Strategic Planning</h3>
                <p className="text-gray-700">
                  Remembering card locations and planning which cards to flip next develops strategic thinking and planning skills.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for Parents */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              💡 Tips for Parents
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Start with one game:</strong> Don't push for multiple rounds. One successful completion builds confidence.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Celebrate effort, not just wins:</strong> "You're remembering more cards!" is better than "Good job winning."
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Use as a brain break:</strong> Perfect before homework or after school to reset and refocus.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Don't hover:</strong> Let them play independently. Struggles = learning!
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Best time to play:</strong> When medication is active (if applicable) and child is not overly tired.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Related Resources */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-6">
              📚 Related ADHD Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/guides/adhd-executive-function-skills" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🎯 Building Executive Function Skills</h3>
                <p className="text-sm text-gray-600">Learn more ways to strengthen working memory and other executive functions</p>
              </Link>

              <Link href="/guides/adhd-learning-strategies-evidence-based" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🧠 ADHD Learning Strategies</h3>
                <p className="text-sm text-gray-600">Research-backed approaches for helping ADHD children learn effectively</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/games" className="inline-block text-primary hover:underline font-semibold">
            ← Back to All Games
          </Link>
        </div>
      </div>
    </div>
  );
}
