/**
 * Emotional Recognition Game Page
 * ADHD-Friendly Executive Function Game
 * Improved UX with collapsible sections
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { EmotionalRecognition } from '@/components/games/EmotionalRecognition';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';

export const metadata: Metadata = {
  title: 'Emotional Recognition Game | KidsFocusLearn',
  description: 'ADHD-friendly emotion matching game. Learn to identify and label feelings with immediate feedback. Perfect for building emotional intelligence.',
  keywords: ['emotional recognition', 'ADHD emotions', 'social skills game', 'feelings game', 'emotional intelligence'],
};

export default function EmotionalRecognitionGamePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          {/* Breadcrumb */}
          <nav className="mb-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Home</Link>
            {' > '}
            <Link href="/games" className="hover:text-primary">Games</Link>
            {' > '}
            <span className="text-primary">Emotional Recognition</span>
          </nav>

          {/* Title */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl">😊</span>
              <div>
                <h1 className="text-4xl font-bold font-display text-primary">
                  Emotional Recognition
                </h1>
                <p className="text-gray-600 mt-2">
                  Match faces to feelings to build emotional intelligence
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="text-center p-4 bg-amber-50 rounded-xl">
                <div className="text-2xl mb-1">⏱️</div>
                <div className="text-sm font-semibold">3-5 Minutes</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-xl">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-sm font-semibold">Ages 6-12</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="text-2xl mb-1">😊</div>
                <div className="text-sm font-semibold">Emotions & Feelings</div>
              </div>
              <div className="text-center p-4 bg-lime-50 rounded-xl">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-sm font-semibold">Real Scenarios</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <EmotionalRecognition />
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
                  This game builds <strong>emotional intelligence</strong> - the ability to recognize and label feelings.
                  ADHD kids often miss social cues and struggle to read emotions. This practice helps them identify feelings in faces and situations!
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
                  <strong>Look at the face emoji</strong> - A big emoji shows a feeling
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <p>
                  <strong>Read the situation</strong> - A real-life scenario is shown (like &quot;Lost favorite toy&quot;)
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <p>
                  <strong>Pick the correct feeling</strong> - Click one of 4 emotion words (Happy, Sad, Angry, etc.)
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">4️⃣</span>
                <p>
                  <strong>Get instant feedback</strong> - Green for correct, see the right answer if wrong
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">5️⃣</span>
                <p>
                  <strong>8 rounds total</strong> - Practice identifying different emotions
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
              <p className="text-sm text-gray-700">
                <strong>😊 Pro Tip:</strong> Use the situation to help! If someone &quot;got a good grade,&quot; they are probably happy!
              </p>
            </div>
          </CollapsibleSection>

          {/* Why This Works for ADHD */}
          <CollapsibleSection title="Why This Works for ADHD Brains" icon="🧠">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="text-3xl">😊</span>
                <div>
                  <h3 className="font-bold mb-1">Social Cue Practice</h3>
                  <p className="text-gray-700 text-sm">
                    ADHD kids often miss facial expressions and emotional cues. This game slows it down and makes recognition explicit.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">📖</span>
                <div>
                  <h3 className="font-bold mb-1">Context Clues</h3>
                  <p className="text-gray-700 text-sm">
                    Pairing emotions with real situations helps connect feelings to experiences - &quot;Oh, THAT is what sad looks like!&quot;
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">⚡</span>
                <div>
                  <h3 className="font-bold mb-1">Immediate Feedback</h3>
                  <p className="text-gray-700 text-sm">
                    Instant correction helps ADHD learners connect the face to the label quickly
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🎨</span>
                <div>
                  <h3 className="font-bold mb-1">Visual Learning</h3>
                  <p className="text-gray-700 text-sm">
                    Large, clear emoji faces are easier to read than subtle real-life expressions - builds foundation first
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">🔄</span>
                <div>
                  <h3 className="font-bold mb-1">Repetition</h3>
                  <p className="text-gray-700 text-sm">
                    8 rounds of practice reinforces emotion-label connections
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-3xl">💬</span>
                <div>
                  <h3 className="font-bold mb-1">Emotion Vocabulary</h3>
                  <p className="text-gray-700 text-sm">
                    Teaches precise feeling words beyond just &quot;good&quot; and &quot;bad&quot;
                  </p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Skills This Game Builds */}
          <CollapsibleSection title="Skills This Game Builds" icon="💪">
            <div className="space-y-4">
              <div className="border-l-4 border-amber-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Emotional Recognition</h3>
                <p className="text-gray-700">
                  The PRIMARY skill. ADHD children often struggle to read facial expressions and identify emotions in others. This makes social situations confusing. Learning to recognize and label emotions is the first step to emotional intelligence.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Social Awareness</h3>
                <p className="text-gray-700">
                  Understanding how others feel in different situations builds empathy and social skills.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Self-Awareness</h3>
                <p className="text-gray-700">
                  Learning emotion words helps kids label their OWN feelings - &quot;I am frustrated&quot; instead of just &quot;bad.&quot;
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="font-bold text-lg mb-1">Context Understanding</h3>
                <p className="text-gray-700">
                  Connecting situations to emotions builds cause-effect thinking about feelings.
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
                  <strong>Use emotion words in real life:</strong> &quot;I see a frustrated face. Are you frustrated because homework is hard?&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Point out emotions on TV:</strong> &quot;Look at that character&apos;s face. How do they feel? What happened to make them feel that way?&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Label your own emotions:</strong> &quot;Mommy is feeling worried about the traffic. See my worried face?&quot;
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Make faces together:</strong> After playing, practice making different emotion faces in the mirror.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-gray-700">
                  <strong>Validate all emotions:</strong> &quot;All feelings are okay. It is okay to feel angry. What matters is what we DO with anger.&quot;
                </p>
              </li>
            </ul>
          </CollapsibleSection>

          {/* Research & Science */}
          <CollapsibleSection title="Research & Science Behind This" icon="🔬">
            <div className="space-y-4 text-gray-700">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Social Cognition in ADHD:</strong>
                </p>
                <p className="text-sm italic">
                  Research shows ADHD children have deficits in recognizing emotional expressions, particularly subtle or complex emotions. This contributes to social difficulties and peer rejection (Cadesky et al., 2000).
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Training Works:</strong>
                </p>
                <p className="text-sm">
                  Studies show that explicit training in emotion recognition significantly improves ADHD children&apos;s ability to identify feelings and improves social relationships (Mikami et al., 2010).
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm mb-2">
                  <strong>Emotional Vocabulary:</strong>
                </p>
                <p className="text-sm">
                  ADHD children who can accurately label emotions show better emotional regulation and fewer behavioral problems (Southam-Gerow & Kendall, 2002).
                </p>
              </div>
            </div>
          </CollapsibleSection>

          {/* Real-Life Applications */}
          <CollapsibleSection title="Using This in Real Life" icon="🏠">
            <p className="text-gray-700 mb-4">
              Emotional recognition skills transfer to everyday situations:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🏫 At School</h3>
                <p className="text-sm text-gray-700">
                  Noticing when a classmate is sad and offering help. Reading teacher&apos;s frustrated face and adjusting behavior.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">👨‍👩‍👧 At Home</h3>
                <p className="text-sm text-gray-700">
                  Recognizing when a sibling is angry and giving space. Seeing parent&apos;s tired face and being quieter.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">😊 Self-Regulation</h3>
                <p className="text-sm text-gray-700">
                  Identifying own emotions: &quot;I feel frustrated, I need a break&quot; instead of just melting down.
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold mb-2">🤝 Making Friends</h3>
                <p className="text-sm text-gray-700">
                  Reading social cues during play. Noticing when a friend is upset and adjusting play accordingly.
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
              <Link href="/guides/adhd-emotional-regulation" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">😊 ADHD Emotional Regulation</h3>
                <p className="text-sm text-gray-600">Strategies for managing big feelings and meltdowns</p>
              </Link>

              <Link href="/guides/adhd-executive-function-skills" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🎯 Building Executive Function Skills</h3>
                <p className="text-sm text-gray-600">Emotional control is part of executive function</p>
              </Link>

              <Link href="/games/impulse-control" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🛑 Impulse Control Challenge</h3>
                <p className="text-sm text-gray-600">Practice pause-and-think skills</p>
              </Link>

              <Link href="/games/focus-training" className="p-4 border-2 border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all">
                <h3 className="font-bold mb-2">🎯 Focus Training</h3>
                <p className="text-sm text-gray-600">Build selective attention skills</p>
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
