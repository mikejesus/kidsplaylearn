/**
 * Flexible Thinking Game Page
 * ADHD-Friendly Executive Function Game
 * Improved UX with collapsible sections
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { FlexibleThinking } from '@/components/games/FlexibleThinking';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';

export const metadata: Metadata = {
  title: 'Flexible Thinking Game | KidsFocusLearn',
  description: 'ADHD-friendly cognitive flexibility game. Learn that multiple solutions exist for problems. Perfect for building flexible thinking and reducing rigid thought patterns.',
  keywords: ['flexible thinking', 'ADHD cognitive flexibility', 'problem solving game', 'multiple solutions', 'rigid thinking'],
};

export default function FlexibleThinkingGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Flexible Thinking</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">🧩</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Flexible Thinking Puzzles
                </h1>
                <p className="text-gray-600 mt-2">
                  Discover that problems can have multiple correct solutions
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-emerald-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <div className="text-2xl mb-1">🧩</div>
                <div className="text-sm font-semibold">Multiple Solutions</div>
              </div>
              <div className="text-center p-4 bg-lime-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Real Problems</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <FlexibleThinking />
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
                  This game builds <strong>cognitive flexibility</strong> - the ability to see that multiple solutions work.
                  ADHD kids often get stuck on one way and have meltdowns when it does not work. This teaches flexible problem-solving!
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
                  <strong>Read the problem</strong> - A real-life scenario is shown (like getting a book from a high shelf)
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>See 4 possible solutions</strong> - Different ways someone might solve the problem
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Click ALL the solutions that work</strong> - Here is the key: 2-3 solutions are CORRECT! Find them all!
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Click Submit Answers</strong> - See which solutions work and which do not
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>Learn from explanations</strong> - Each solution shows WHY it works or does not work
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
              <p className="text-sm text-gray-700">
                <strong>🧩 Pro Tip:</strong> The goal is to find ALL the ways that work, not just one! Multiple approaches can be correct!
              </p>
            </div>
          </CollapsibleSection>

          {/* Why This Works for ADHD */}
          <CollapsibleSection title="Why This Works for ADHD Brains" icon="🧠">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="text-3xl">🧩</span>
                <div>
                  <h3 className="font-bold mb-1">Reduces Rigid Thinking</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids often think in black-and-white: one right way, one wrong way. This game shows multiple paths work.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">💥</span>
                <div>
                  <h3 className="font-bold mb-1">Prevents Meltdowns</h3>
                  <p className="text-gray-700 text-sm">
                    When plan A fails, ADHD kids melt down. Learning plan B, C, and D exist reduces frustration.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">Builds Creative Problem-Solving</h3>
                  <p className="text-gray-700 text-sm">
                    Seeing multiple solutions encourages creative thinking and exploration of options.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">📖</span>
                <div>
                  <h3 className="font-bold mb-1">Real-Life Scenarios</h3>
                  <p className="text-gray-700 text-sm">
                    Uses problems kids actually face (friend is sad, homework confusion, time management).
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">✅</span>
                <div>
                  <h3 className="font-bold mb-1">Explicit Teaching</h3>
                  <p className="text-gray-700 text-sm">
                    Explains WHY each solution works or does not work - ADHD kids need explicit explanations.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🔄</span>
                <div>
                  <h3 className="font-bold mb-1">Repetition</h3>
                  <p className="text-gray-700 text-sm">
                    6 rounds of practice reinforces the flexibility mindset.
                  </p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Skills This Game Builds */}
          <CollapsibleSection title="Skills This Game Builds" icon="💪">
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Cognitive Flexibility</h3>
                <p className="text-gray-700">
                  The PRIMARY skill. ADHD children tend toward rigid thinking and struggle when plans change. Learning that multiple approaches work builds mental flexibility - critical for adapting to change, problem-solving, and reducing frustration.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Problem-Solving</h3>
                <p className="text-gray-700">
                  Considering multiple solutions to real problems builds practical problem-solving skills.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Perspective-Taking</h3>
                <p className="text-gray-700">
                  Seeing that different approaches work helps kids understand others may do things differently - and that is okay.
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Frustration Tolerance</h3>
                <p className="text-gray-700">
                  Knowing backup plans exist reduces frustration when the first approach fails.
                </p>
              </div>

              <div className="border-l-4 border-pink-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Creative Thinking</h3>
                <p className="text-gray-700">
                  Encourages thinking beyond the obvious first solution.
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
                  <strong>Celebrate finding multiple solutions:</strong> "You found 3 different ways! That is flexible thinking!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Use in real life:</strong> When a problem occurs, ask "What are 3 different ways we could solve this?"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Model flexibility yourself:</strong> "Plan A did not work. Let me try Plan B!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Validate all valid approaches:</strong> "Your way works AND my way works. Both are good!"
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Reduce rigidity at home:</strong> Let kids do tasks their own way if it works (putting on shoes, organizing desk).
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Prepare for changes:</strong> "Tomorrow we might go to the park OR the library. Both sound fun!"
                </p>
              </li>
            </ul>
          </CollapsibleSection>

          {/* Research & Science */}
          <CollapsibleSection title="Research & Science Behind This" icon="🔬">
            <div className="space-y-4 text-gray-700">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Cognitive Flexibility in ADHD:</strong>
                </p>
                <p className="text-sm italic">
                  Research shows ADHD children demonstrate deficits in cognitive flexibility - the ability to shift strategies and consider alternative approaches. This contributes to rigid thinking patterns and emotional dysregulation when plans change (Barkley, 2012).
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Executive Function Training:</strong>
                </p>
                <p className="text-sm">
                  Studies show that explicit training in flexible thinking improves ADHD children ability to adapt to change and reduces frustration. Games that present multiple solutions build this skill (Diamond & Lee, 2011).
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Real-World Impact:</strong>
                </p>
                <p className="text-sm">
                  Children with better cognitive flexibility show improved social skills, better academic problem-solving, and reduced emotional outbursts when facing obstacles (Zelazo et al., 2003).
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Rigid Thinking & Meltdowns:</strong>
                </p>
                <p className="text-sm">
                  ADHD children who struggle with cognitive flexibility are more prone to meltdowns when expectations are not met. Teaching multiple solutions reduces this rigidity (Greene, 2008).
                </p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Real-Life Applications */}
          <CollapsibleSection title="Using This in Real Life" icon="🏠">
            <p className="text-gray-700 mb-4">
              Flexible thinking skills transfer to many everyday situations:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">😤 When Plans Change</h3>
                <p className="text-sm text-gray-700">
                  Instead of meltdown: "We cannot go to the park because of rain. What else could we do that is fun?"
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">📚 Homework Problems</h3>
                <p className="text-sm text-gray-700">
                  "I do not understand this way. Is there another way to solve it? Can I use a different strategy?"
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">👥 Social Conflicts</h3>
                <p className="text-sm text-gray-700">
                  "My friend does not want to play tag. What are other games we could play together?"
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🎯 Task Completion</h3>
                <p className="text-gray-700 text-sm">
                  "This method is not working. Let me try a different approach instead of giving up."
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🏠 Daily Routines</h3>
                <p className="text-sm text-gray-700">
                  "I usually brush teeth first, but today I can do it after getting dressed. Either order works!"
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🎨 Creative Projects</h3>
                <p className="text-sm text-gray-700">
                  "I do not have blue paint. I can use markers, crayons, or colored pencils instead!"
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
                <p className="text-sm text-gray-600">Cognitive flexibility is a core executive function</p>
              </Link>

              <Link href="/games/planning-sequencing" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">📋 Planning & Sequencing</h3>
                <p className="text-sm text-gray-600">Practice organizing steps in order</p>
              </Link>

              <Link href="/games/impulse-control" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🛑 Impulse Control Challenge</h3>
                <p className="text-sm text-gray-600">Practice stop-and-think skills</p>
              </Link>

              <Link href="/games/emotional-recognition" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">😊 Emotional Recognition</h3>
                <p className="text-sm text-gray-600">Build emotional intelligence</p>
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
