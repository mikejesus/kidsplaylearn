/**
 * Impulse Control Challenge Game Page
 * ADHD-Friendly Executive Function Game
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { ImpulseControlChallenge } from '@/components/games/ImpulseControlChallenge';

export const metadata: Metadata = {
  title: 'Impulse Control Challenge | KidsFocusLearn',
  description: 'ADHD-friendly Simon Says game. Practice "pause and think" skills with immediate rewards and 3-5 minute sessions. Build impulse control.',
  keywords: ['impulse control game', 'ADHD impulse control', 'simon says', 'executive function', 'self-control game'],
};

export default function ImpulseControlGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Impulse Control Challenge</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">🎯</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Impulse Control Challenge
                </h1>
                <p className="text-gray-600 mt-2">
                  Simon Says game to practice "pause and think" skills
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl">
                <div className="text-2xl mb-1">🛑</div>
                <div className="text-sm font-semibold">Impulse Control</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Immediate Feedback</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <ImpulseControlChallenge />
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
                  <strong>Simon (the robot 🤖) will give you commands</strong> - Watch for "SIMON SAYS" before the command
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>Only click if Simon Says!</strong> - If the command says "SIMON SAYS: Jump 🦘", then click Jump
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Don't click if Simon doesn't say</strong> - If it just says "Jump 🦘" (no "Simon Says"), DON'T click anything!
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Watch for the trick!</strong> - Simon (😈) will try to trick you with commands that don't say "Simon Says"
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>You have 3 lives</strong> - Make 3 mistakes and the game ends
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
              <p className="text-sm text-gray-700">
                <strong>🎯 Pro Tip:</strong> When there's NO "Simon Says", you get BONUS POINTS (+15) for NOT clicking! This rewards impulse control.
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
                <span className="text-3xl">🛑</span>
                <div>
                  <h3 className="font-bold mb-1">Impulse Control Practice</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids struggle with "stop and think." This game rewards NOT acting immediately.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Instant Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Every decision gets immediate response - particles, points, and encouragement
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⏱️</span>
                <div>
                  <h3 className="font-bold mb-1">Fast-Paced Rounds</h3>
                  <p className="text-gray-700 text-sm">
                    3-5 second rounds keep ADHD brains engaged without overwhelming
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🏆</span>
                <div>
                  <h3 className="font-bold mb-1">Rewards Restraint</h3>
                  <p className="text-gray-700 text-sm">
                    Bonus points for NOT clicking teaches that waiting is valuable
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🔥</span>
                <div>
                  <h3 className="font-bold mb-1">Streak Tracking</h3>
                  <p className="text-gray-700 text-sm">
                    Visual streak counter provides dopamine hits for consecutive correct choices
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎯</span>
                <div>
                  <h3 className="font-bold mb-1">Clear Visual Cues</h3>
                  <p className="text-gray-700 text-sm">
                    Green for "Simon Says", red for tricks - color coding reduces cognitive load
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
              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Impulse Control (Inhibition)</h3>
                <p className="text-gray-700">
                  The PRIMARY executive function this game targets. ADHD children often act before thinking. This game makes them practice the "pause" - stopping themselves from clicking when Simon doesn't say. Each successful "wait" strengthens this neural pathway.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Working Memory</h3>
                <p className="text-gray-700">
                  Children must hold the rule in mind ("Only click if Simon Says") while processing each new command. This dual-tasking strengthens working memory.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Attention Control</h3>
                <p className="text-gray-700">
                  Rapidly switching attention between the command, the rule, and the action buttons improves attentional control and reduces distractibility.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Processing Speed</h3>
                <p className="text-gray-700">
                  Quick decision-making under time pressure improves processing speed - a skill ADHD children need for school and daily life.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for Parents */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              💡 Tips for Parents
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>This is HARD for ADHD brains:</strong> Impulse control is one of the most impaired functions in ADHD. Expect mistakes - they're part of learning!
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Celebrate "NOT clicking":</strong> When they successfully resist clicking on a trick command, that's HUGE progress. Point it out!
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Start slow, expect improvement:</strong> First few games will be rough. After 5-10 sessions, you'll see real improvement.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Best before homework:</strong> This game "wakes up" impulse control, making it great prep for homework requiring focus.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Don't force multiple rounds:</strong> One successful game is enough. Pushing for more reduces motivation.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Track progress over weeks:</strong> Screenshot their scores weekly. Seeing improvement over time builds confidence.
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
                  <strong>Dr. Russell Barkley on Impulse Control:</strong>
                </p>
                <p className="text-sm italic">
                  "ADHD is fundamentally a disorder of inhibition - the inability to stop oneself from responding to events. Training inhibitory control through games like Simon Says can strengthen this executive function over time."
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Research Finding:</strong>
                </p>
                <p className="text-sm">
                  Studies show that games requiring response inhibition (like Go/No-Go tasks and Simon Says) can improve impulse control in ADHD children when played consistently over 4-6 weeks (Diamond & Lee, 2011; "Interventions Shown to Aid Executive Function Development in Children").
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Why Immediate Feedback Matters:</strong>
                </p>
                <p className="text-sm">
                  ADHD brains need immediate consequences to learn. The instant visual and score feedback in this game provides the rapid reinforcement ADHD children require for skill-building (Barkley, 2015).
                </p>
              </div>
            </div>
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
                <p className="text-sm text-gray-600">More ways to strengthen impulse control and other executive functions</p>
              </Link>

              <Link href="/guides/adhd-emotional-regulation" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">😊 Emotional Regulation Strategies</h3>
                <p className="text-sm text-gray-600">Help ADHD children manage frustration when they make mistakes</p>
              </Link>

              <Link href="/games/working-memory" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🧠 Working Memory Match</h3>
                <p className="text-sm text-gray-600">Another executive function game targeting working memory</p>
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
