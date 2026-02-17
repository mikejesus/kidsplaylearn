/**
 * Focus Training Game Page
 * ADHD-Friendly Executive Function Game
 * Improved UX with collapsible sections
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { FocusTraining } from '@/components/games/FocusTraining';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';

export const metadata: Metadata = {
  title: 'Focus Training Challenge | KidsFocusLearn',
  description: 'ADHD-friendly focus game. Practice selective attention by finding targets among distractors. Perfect for building attention control and focus skills.',
  keywords: ['focus game', 'ADHD attention', 'selective attention', 'concentration game', 'visual search'],
};

export default function FocusTrainingGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Focus Training</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">🎯</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Focus Training Challenge
                </h1>
                <p className="text-gray-600 mt-2">
                  Find the targets and ignore the distractors to build focus
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-sky-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-indigo-50 rounded-xl">
                <div className="text-2xl mb-1">👁️</div>
                <div className="text-sm font-semibold">Selective Attention</div>
              </div>
              <div className="text-center p-4 bg-cyan-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Progressive Difficulty</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <FocusTraining />
          </div>
        </div>

        {/* Quick Info - Always Visible */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-6">
            <div className="flex items-start gap-3">
              <span className="text-3xl">💡</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Quick Info for Parents</h3>
                <p className="text-gray-700">
                  This game builds <strong>selective attention</strong> - the ability to focus on what matters and ignore distractions.
                  ADHD kids struggle to filter out irrelevant information. Practice helps!
                  Best played before homework or focused work.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Sections */}
        <div className="max-w-4xl mx-auto space-y-4 mb-8">

          {/* How to Play */}
          <CollapsibleSection title="How to Play" icon="📖" defaultOpen={true}>
            <div className="space-y-3 text-gray-700">
              <div className="flex gap-3">
                <span className="text-2xl">1️⃣</span>
                <p>
                  <strong>Look at what to find</strong> - The top shows the target emoji (like ⭐ Stars)
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>Scan the field of items</strong> - Targets are mixed with distractors
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Click ONLY the targets</strong> - Clicking distractors reduces accuracy
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Find all targets before time runs out</strong> - Watch the countdown timer
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>Get faster and more accurate!</strong> - Each round has more items and less time
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
              <p className="text-sm text-gray-700">
                <strong>🎯 Pro Tip:</strong> Take a breath before clicking! Accuracy is better than speed. A wrong click = lower accuracy score!
              </p>
            </div>
          </CollapsibleSection>

          {/* Why This Works for ADHD */}
          <CollapsibleSection title="Why This Works for ADHD Brains" icon="🧠">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="text-3xl">🎯</span>
                <div>
                  <h3 className="font-bold mb-1">Selective Attention Practice</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids struggle to filter out distractions. This game makes them practice &quot;find the important thing, ignore the rest.&quot;
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">📊</span>
                <div>
                  <h3 className="font-bold mb-1">Accuracy Tracking</h3>
                  <p className="text-gray-700 text-sm">
                    Shows accuracy percentage in real-time - teaches careful attention vs. impulsive clicking
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Immediate Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Green sparkle for correct, red X for wrong - instant visual feedback every click
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">📈</span>
                <div>
                  <h3 className="font-bold mb-1">Progressive Difficulty</h3>
                  <p className="text-gray-700 text-sm">
                    Starts easy (few distractors) and builds up - prevents ADHD overwhelm
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⏰</span>
                <div>
                  <h3 className="font-bold mb-1">Timed Urgency</h3>
                  <p className="text-gray-700 text-sm">
                    Timer creates external pressure to maintain focus - ADHD brains need urgency
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">Visual, Not Text</h3>
                  <p className="text-gray-700 text-sm">
                    Uses emojis instead of words - reduces reading load, pure visual attention
                  </p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Skills This Game Builds */}
          <CollapsibleSection title="Skills This Game Builds" icon="💪">
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Selective Attention</h3>
                <p className="text-gray-700">
                  The PRIMARY skill. ADHD children struggle to filter out irrelevant information. This game forces practice ignoring distractors and focusing only on the target - critical for school, homework, and listening.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Sustained Attention</h3>
                <p className="text-gray-700">
                  Maintaining focus over 15-35 seconds per round builds attention stamina.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Visual Processing</h3>
                <p className="text-gray-700">
                  Quickly scanning and identifying visual patterns improves processing speed.
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Impulse Control</h3>
                <p className="text-gray-700">
                  Resisting the urge to click distractors practices impulse control. Wrong clicks hurt accuracy.
                </p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Tips for Parents */}
          <CollapsibleSection title="Tips for Parents" icon="👨‍👩‍👧">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Praise accuracy over speed:</strong> &quot;You got 95% accuracy! Great careful clicking!&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Connect to real life:</strong> &quot;That focus you used to find stars? Use it when looking for your shoes!&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Use before focused work:</strong> Play before homework to activate selective attention.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Track improvement:</strong> &quot;Last week 70% accuracy, now 85%! Your focus is stronger!&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Best timing:</strong> When medication is active (if applicable) and child is not tired/hungry.
                </p>
              </li>
            </ul>
          </CollapsibleSection>

          {/* Research & Science */}
          <CollapsibleSection title="Research & Science Behind This" icon="🔬">
            <div className="space-y-4 text-gray-700">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Attention Research:</strong>
                </p>
                <p className="text-sm italic">
                  &quot;ADHD children show significant deficits in selective attention - the ability to focus on relevant stimuli while ignoring irrelevant distractors. Visual search tasks that practice filtering distractions have been shown to improve attention control&quot; (Huang-Pollock et al., 2012).
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Training Studies:</strong>
                </p>
                <p className="text-sm">
                  Multiple studies show computerized attention training games (visual search tasks) can improve ADHD symptoms when practiced 15-20 minutes per day for 4-6 weeks (Steiner et al., 2011).
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Transfer to Real Life:</strong>
                </p>
                <p className="text-sm">
                  Research shows attention training DOES transfer to real-world tasks - children who improved on visual search games also showed better classroom focus and reduced distractibility (Shalev et al., 2007).
                </p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Real-Life Applications */}
          <CollapsibleSection title="Using This in Real Life" icon="🏠">
            <p className="text-gray-700 mb-4">
              The selective attention skills from this game transfer to many real-world situations:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">📚 Reading Comprehension</h3>
                <p className="text-sm text-gray-700">
                  Finding key information in text while ignoring extra details uses the same &quot;find the target&quot; skill.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🎒 Finding Things</h3>
                <p className="text-sm text-gray-700">
                  Locating socks in a messy drawer, finding homework in backpack - visual search with distractors.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🏫 Classroom Focus</h3>
                <p className="text-sm text-gray-700">
                  Listening to teacher while ignoring hallway noise, friend whispering - filtering distractors.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">📝 Homework Accuracy</h3>
                <p className="text-sm text-gray-700">
                  Finding important info in word problems, ignoring extra details. Same selective attention.
                </p>
              </div>
            </div>
          </CollapsibleSection>

        </div>

        {/* Related Resources - Always Visible */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-6">
              📚 Related ADHD Resources
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/guides/adhd-executive-function-skills" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🎯 Building Executive Function Skills</h3>
                <p className="text-sm text-gray-600">More strategies for attention and executive function development</p>
              </Link>

              <Link href="/games/impulse-control" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🛑 Impulse Control Challenge</h3>
                <p className="text-sm text-gray-600">Practice stop-and-think skills with Simon Says</p>
              </Link>

              <Link href="/games/working-memory" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🧠 Working Memory Match</h3>
                <p className="text-sm text-gray-600">Build working memory to support attention</p>
              </Link>

              <Link href="/games/time-management" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">⏱️ Time Management Challenge</h3>
                <p className="text-sm text-gray-600">Practice working with time limits</p>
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
