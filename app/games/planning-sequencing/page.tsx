/**
 * Planning & Sequencing Game Page
 * ADHD-Friendly Executive Function Game
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { PlanningSequencing } from '@/components/games/PlanningSequencing';

export const metadata: Metadata = {
  title: 'Planning & Sequencing Challenge | KidsFocusLearn',
  description: 'ADHD-friendly sequencing game. Practice organizing steps in the correct order with real-life scenarios. Perfect for building planning skills.',
  keywords: ['planning game', 'sequencing game', 'ADHD planning', 'executive function', 'organizing skills'],
};

export default function PlanningSequencingGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Planning & Sequencing</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">📋</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Planning & Sequencing Challenge
                </h1>
                <p className="text-gray-600 mt-2">
                  Put steps in the right order to complete everyday tasks
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-1">📋</div>
                <div className="text-sm font-semibold">Planning Skills</div>
              </div>
              <div className="text-center p-4 bg-lime-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Real-Life Scenarios</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <PlanningSequencing />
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
                  <strong>Read the scenario</strong> - Like &quot;Making a Sandwich&quot; or &quot;Getting Ready for School&quot;
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>Look at all the step cards</strong> - They&apos;re scrambled and need to be put in order
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Click the steps in the correct order</strong> - Start with step 1, then step 2, etc.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Watch your sequence appear below</strong> - The numbered slots fill in as you click
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>Get it right = Big celebration!</strong> - If wrong, try again with helpful hints
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
              <p className="text-sm text-gray-700">
                <strong>🎯 Pro Tip:</strong> Think about what MUST happen first. You can&apos;t eat breakfast before you wake up, right?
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
                <span className="text-3xl">📋</span>
                <div>
                  <h3 className="font-bold mb-1">Makes Planning Visible</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids struggle to mentally organize multi-step tasks. Seeing all the steps as cards externalizes the planning process.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🔢</span>
                <div>
                  <h3 className="font-bold mb-1">Numbered Sequence</h3>
                  <p className="text-gray-700 text-sm">
                    The numbered slots provide a concrete framework for ordering - reducing working memory load
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Immediate Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Each click gets instant sparkle, and wrong sequences get helpful hints instead of harsh penalties
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🏡</span>
                <div>
                  <h3 className="font-bold mb-1">Real-Life Scenarios</h3>
                  <p className="text-gray-700 text-sm">
                    Uses actual daily routines (morning, bedtime, making food) that transfer to real life
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">Visual Emojis</h3>
                  <p className="text-gray-700 text-sm">
                    Each step has an emoji icon for quick visual recognition - reduces reading load
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">💪</span>
                <div>
                  <h3 className="font-bold mb-1">Try Again Option</h3>
                  <p className="text-gray-700 text-sm">
                    Wrong answers let you retry with guidance. Mistakes = learning, not failure!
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
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Planning & Organization</h3>
                <p className="text-gray-700">
                  The PRIMARY skill this game targets. ADHD children struggle to organize multi-step tasks mentally. By making steps visible and practicing sequencing, this game builds the planning skills ADHD kids desperately need for school and daily life.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Logical Reasoning</h3>
                <p className="text-gray-700">
                  Determining which step must come first, second, third builds if-then thinking and logical sequence understanding.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Working Memory</h3>
                <p className="text-gray-700">
                  Holding the goal in mind while selecting steps strengthens working memory capacity.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Task Initiation</h3>
                <p className="text-gray-700">
                  Learning to identify &quot;what comes first&quot; helps with starting tasks - a common ADHD struggle.
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Flexibility</h3>
                <p className="text-gray-700">
                  When wrong, child must reconsider and try different order - building cognitive flexibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for Parents */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              💡 Tips for Parents
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Think out loud together:</strong> &quot;What HAS to happen first? Can we brush teeth before we wake up? No! So waking up is first.&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Transfer to real life:</strong> After playing, make visual checklists for their actual morning/bedtime routine using the same concept.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Celebrate logical thinking:</strong> &quot;Great! You figured out that you need the bread BEFORE you can add the peanut butter!&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Use for homework planning:</strong> Play this before big projects to &quot;wake up&quot; their planning skills.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Create your own scenarios:</strong> Ask: &quot;What&apos;s the order for making your bed? Getting in the car? Doing homework?&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Don&apos;t rush:</strong> It&apos;s okay if they need to think for a minute. Planning takes time - especially for ADHD brains!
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
                  <strong>Dr. Thomas Brown on Planning Deficits:</strong>
                </p>
                <p className="text-sm italic">
                  &quot;ADHD is a developmental impairment of executive functions, particularly in planning and organizing. Children with ADHD often know the individual steps but can&apos;t organize them into a coherent sequence without external support.&quot;
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Research Finding:</strong>
                </p>
                <p className="text-sm">
                  Studies show that ADHD children benefit from &quot;external scaffolding&quot; - making abstract planning concrete and visible. Visual sequencing games significantly improve planning ability when practiced over 4-6 weeks (Dawson & Guare, 2010; &quot;Executive Skills in Children and Adolescents&quot;).
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Why Visual Steps Work:</strong>
                </p>
                <p className="text-sm">
                  ADHD brains have impaired working memory, making it hard to hold multiple steps in mind simultaneously. Externalizing the steps (making them visible) bypasses this limitation and allows the child to focus on sequencing rather than remembering (Barkley, 2012).
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Transfer to Daily Life:</strong>
                </p>
                <p className="text-sm">
                  Research shows that sequencing skills practiced in games DO transfer to real-life routines when parents use similar visual supports at home (checklists, numbered steps, visual schedules) - Cooper-Kahn & Dietzel, 2008.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real-Life Applications */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl p-8">
            <h2 className="text-2xl font-bold font-display text-primary mb-4">
              🏠 Using This in Real Life
            </h2>
            <p className="text-gray-700 mb-4">
              After your child masters sequencing in the game, create visual sequences for real tasks:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">📚 Multi-Step Homework</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Break into numbered steps:
                </p>
                <ol className="text-sm text-gray-600 list-decimal list-inside">
                  <li>Read the problem</li>
                  <li>Underline key words</li>
                  <li>Write the equation</li>
                  <li>Solve</li>
                  <li>Check answer</li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🛁 Morning Routine Chart</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Visual checklist on bathroom mirror:
                </p>
                <ol className="text-sm text-gray-600 list-decimal list-inside">
                  <li>Wake up ⏰</li>
                  <li>Get dressed 👕</li>
                  <li>Eat breakfast 🥞</li>
                  <li>Brush teeth 🪥</li>
                  <li>Pack bag 🎒</li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🎨 Class Project</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Help them plan the order:
                </p>
                <ol className="text-sm text-gray-600 list-decimal list-inside">
                  <li>Research topic</li>
                  <li>Make outline</li>
                  <li>Write draft</li>
                  <li>Add pictures</li>
                  <li>Practice presentation</li>
                </ol>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h3 className="font-bold mb-2">🍪 Following Recipes</h3>
                <p className="text-sm text-gray-700 mb-2">
                  Numbered recipe cards:
                </p>
                <ol className="text-sm text-gray-600 list-decimal list-inside">
                  <li>Gather ingredients</li>
                  <li>Mix wet ingredients</li>
                  <li>Mix dry ingredients</li>
                  <li>Combine all</li>
                  <li>Bake</li>
                </ol>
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
                <p className="text-sm text-gray-600">More strategies for planning, organizing, and executive function</p>
              </Link>

              <Link href="/guides/adhd-homework-strategies" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">📝 ADHD Homework Strategies</h3>
                <p className="text-sm text-gray-600">Breaking multi-step homework into sequences</p>
              </Link>

              <Link href="/games/working-memory" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🧠 Working Memory Match</h3>
                <p className="text-sm text-gray-600">Build working memory to support planning</p>
              </Link>

              <Link href="/games/time-management" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">⏱️ Time Management Challenge</h3>
                <p className="text-sm text-gray-600">Practice completing tasks with time awareness</p>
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
