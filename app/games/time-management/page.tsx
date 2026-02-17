/**
 * Time Management Timer Game Page
 * ADHD-Friendly Executive Function Game
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { TimeManagementTimer } from '@/components/games/TimeManagementTimer';

export const metadata: Metadata = {
  title: 'Time Management Challenge | KidsFocusLearn',
  description: 'ADHD-friendly beat-the-clock game. Build time awareness with visual countdowns and immediate rewards. Perfect for ADHD kids who struggle with time blindness.',
  keywords: ['time management game', 'ADHD time awareness', 'beat the clock', 'executive function', 'time blindness ADHD'],
};

export default function TimeManagementGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Time Management Challenge</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">⏱️</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Time Management Challenge
                </h1>
                <p className="text-gray-600 mt-2">
                  Beat the clock challenges to build time awareness
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl mb-1">⏰</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-cyan-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-sky-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">Time Awareness</div>
              </div>
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Visual Countdowns</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <TimeManagementTimer />
          </div>
        </div>

        {/* How to Play */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              📖 How to Play
            </h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex gap-3">
                <span className="text-2xl">1️⃣</span>
                <p>
                  <strong>Each round gives you a timed task</strong> - Like "Click 5 circles" or "Find 10 stars"
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>Watch the countdown timer</strong> - The big timer at the top shows how much time you have left
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Complete the task before time runs out</strong> - Click the items as fast as you can!
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Faster = More Points!</strong> - Finish with time left over to get a time bonus
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>5 rounds total</strong> - Each round has a different challenge
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
              <p className="text-sm text-gray-700">
                <strong>⏱️ Pro Tip:</strong> Watch the timer bar change colors! Blue = plenty of time, Yellow = hurry up, Red = almost out of time!
              </p>
            </div>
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
                <span className="text-3xl">⏰</span>
                <div>
                  <h3 className="font-bold mb-1">Makes Time Visible</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids can't "feel" time passing. The visual countdown bar externalizes time, making it concrete and visible.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">Color-Coded Urgency</h3>
                  <p className="text-gray-700 text-sm">
                    Blue, yellow, red color changes provide visual cues for time pressure without relying on time sense
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Immediate Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Every click gets instant sparkle animation and progress updates
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🏁</span>
                <div>
                  <h3 className="font-bold mb-1">Short, Defined Tasks</h3>
                  <p className="text-gray-700 text-sm">
                    10-30 second rounds with clear goals prevent ADHD overwhelm
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">💎</span>
                <div>
                  <h3 className="font-bold mb-1">Rewards Speed</h3>
                  <p className="text-gray-700 text-sm">
                    Time bonus points teach that working efficiently pays off
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎯</span>
                <div>
                  <h3 className="font-bold mb-1">No Harsh Penalties</h3>
                  <p className="text-gray-700 text-sm">
                    Even if time runs out, child still gets 25 points for trying. Focus on learning, not failure.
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
                <h3 className="font-bold text-lg mb-1">Time Awareness (Time Perception)</h3>
                <p className="text-gray-700">
                  The PRIMARY skill this game targets. ADHD children have impaired time perception ("time blindness"). By making time VISIBLE with countdown timers and color-coded urgency, this game helps build the internal sense of time passing that ADHD kids lack.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Task Initiation & Completion</h3>
                <p className="text-gray-700">
                  Time pressure motivates immediate action. ADHD kids often struggle to start and finish tasks - the ticking clock creates external urgency that helps overcome this.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Processing Speed</h3>
                <p className="text-gray-700">
                  Making quick decisions under time pressure improves processing speed and reduces dawdling.
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Working Memory Under Pressure</h3>
                <p className="text-gray-700">
                  Holding the task goal in mind while monitoring the timer and completing actions strengthens working memory capacity.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Sustained Attention</h3>
                <p className="text-gray-700">
                  Short bursts of focused attention over 5 rounds builds stamina for sustained focus.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for Parents */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              💡 Tips for Parents
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Point out the timer bar:</strong> Help them notice the color changes. "See how it turned yellow? That means hurry!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Celebrate beating the clock:</strong> When they finish with time left, celebrate the efficiency. "You had 5 seconds left! Great speed!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Use timer language:</strong> After playing, use "timer" language in real life: "You have 10 minutes until bath, like the blue timer!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Best for homework prep:</strong> Play this BEFORE timed homework to activate their time awareness.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Don't pressure perfection:</strong> Running out of time is part of learning. They still get points for trying!
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Track improvement:</strong> Over weeks, they'll naturally get faster and better at gauging time.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Research Backing */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              🧠 Research Behind This Game
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Dr. Russell Barkley on Time Blindness:</strong>
                </p>
                <p className="text-sm italic">
                  "ADHD is fundamentally a blindness to time. Children with ADHD don't sense time passing the way others do. They need external tools - timers, clocks, countdowns - to make time visible and concrete."
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Research Finding:</strong>
                </p>
                <p className="text-sm">
                  Studies show ADHD children have impaired time perception and time estimation. Using visual timers and countdowns significantly improves task completion and reduces procrastination (Barkley et al., 2001; "Time Perception and Reproduction in Young Adults with ADHD").
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Why External Time Works:</strong>
                </p>
                <p className="text-sm">
                  ADHD brains lack the internal "clock" for time awareness. Externalizing time with visual countdowns provides the external regulation ADHD children need until they can develop better internal time sense (Brown, 2013; "A New Understanding of ADHD in Children and Adults").
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Color-Coded Time Cues:</strong>
                </p>
                <p className="text-sm">
                  Visual color cues (green/yellow/red systems) are recommended accommodations for ADHD children because they provide immediate, non-verbal information about status - reducing cognitive load (CHADD Guidelines).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real-Life Applications */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              🏠 Using This in Real Life
            </h2>
            <p className="text-gray-700 mb-4">
              After your child plays this game, apply the same strategies at home:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">📚 For Homework</h3>
                <p className="text-sm text-gray-700">
                  Use a visual timer for homework chunks. "You have 15 minutes for math, watch the timer!"
                </p>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🛁 For Morning Routine</h3>
                <p className="text-sm text-gray-700">
                  "You have 10 minutes to get dressed, just like the game timer!"
                </p>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🎮 For Screen Time</h3>
                <p className="text-sm text-gray-700">
                  Show them the timer countdown: "5 more minutes of iPad, look at the timer going down."
                </p>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🏃 For Transitions</h3>
                <p className="text-sm text-gray-700">
                  "We leave in 10 minutes. Watch the timer - when it hits red, time to go!"
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600 italic">
              Recommended timer apps: Time Timer, Visual Timer, Chomper Timer
            </p>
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
                <p className="text-sm text-gray-600">More strategies for time management and executive function development</p>
              </Link>

              <Link href="/guides/adhd-homework-strategies" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">📝 ADHD Homework Strategies</h3>
                <p className="text-sm text-gray-600">Using timers and time awareness for homework success</p>
              </Link>

              <Link href="/games/working-memory" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🧠 Working Memory Match</h3>
                <p className="text-sm text-gray-600">Another executive function game targeting working memory</p>
              </Link>

              <Link href="/games/impulse-control" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🎯 Impulse Control Challenge</h3>
                <p className="text-sm text-gray-600">Practice "stop and think" skills with Simon Says</p>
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
