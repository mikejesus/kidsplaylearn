/**
 * About Us Page
 */

'use client';

import { useRouter } from 'next/navigation';
import { EmailSubscribe } from '@/components/forms/EmailSubscribe';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold font-display text-primary mb-4">
            About KidsFocusLearn
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learning games and resources designed specifically for ADHD brains
          </p>
        </div>

        {/* Ad Placement */}
        <div className="flex justify-center mb-12">
          <AdPlaceholder size="leaderboard" />
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Our Story */}
          <section className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🎯</span>
              <h2 className="text-3xl font-bold font-display text-primary">
                Our Story
              </h2>
            </div>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                KidsFocusLearn was born from a frustrated parent's search for learning tools that actually worked for their ADHD child. After trying countless apps and programs that were "too long," "too boring," or "too frustrating," we realized: <strong>the problem wasn't ADHD—the problem was that nothing was designed FOR ADHD brains.</strong>
              </p>
              <p>
                We partnered with ADHD specialists, occupational therapists, and parents of ADHD children to create something different—games with 3-5 minute sessions, immediate rewards every 30-60 seconds, and designs that work WITH the ADHD brain's unique wiring, not against it.
              </p>
              <p>
                Today, KidsFocusLearn helps 1,000+ ADHD families discover strategies that work, games that engage, and support that makes a real difference. We're not just another educational platform—we're a community of parents who understand the daily challenges and celebrate the small wins.
              </p>
            </div>
          </section>

          {/* Our Mission */}
          <section className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🎯</span>
              <h2 className="text-3xl font-bold font-display text-primary">
                Our Mission
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              To empower ADHD children to thrive academically and emotionally by providing research-backed learning games, evidence-based strategies, and a supportive community for parents navigating the unique challenges of raising brilliant ADHD kids.
            </p>
          </section>

          {/* Our Values */}
          <section className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-5xl">💎</span>
              <h2 className="text-3xl font-bold font-display text-primary">
                Our Values
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  🧠 ADHD-First Design
                </h3>
                <p className="text-gray-700">
                  Every game is designed specifically for ADHD brains—short sessions, immediate rewards, customizable sensory input, and executive function focus.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  🎓 Research-Backed Strategies
                </h3>
                <p className="text-gray-700">
                  We cite peer-reviewed research from experts like Russell Barkley and Thomas Brown. Our strategies are evidence-based, not just anecdotal.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  🔒 Privacy & Safety
                </h3>
                <p className="text-gray-700">
                  Fully COPPA compliant. No data collection from children. No ads during gameplay. Safe, secure, and parent-approved.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  🎯 Executive Function Focus
                </h3>
                <p className="text-gray-700">
                  We target the core challenges ADHD kids face: working memory, impulse control, planning, organization, time management, and emotional regulation.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  🤝 Parent Support
                </h3>
                <p className="text-gray-700">
                  ADHD parenting is hard. We provide practical strategies, emotional support, and a community of parents who truly understand the journey.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold text-secondary">
                  ✨ Celebrating Neurodiversity
                </h3>
                <p className="text-gray-700">
                  ADHD isn't a deficit—it's a different way of thinking. We celebrate ADHD strengths: creativity, enthusiasm, hyperfocus, and innovative problem-solving.
                </p>
              </div>
            </div>
          </section>

          {/* Ad Placement */}
          <div className="flex justify-center">
            <AdPlaceholder size="banner" />
          </div>

          {/* Our Team */}
          <section className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">👥</span>
              <h2 className="text-3xl font-bold font-display text-primary">
                Our Team
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              KidsFocusLearn is brought to you by parents, ADHD specialists, and educators who live and breathe ADHD every day.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  🧠
                </div>
                <h3 className="font-bold mb-1">ADHD Specialists</h3>
                <p className="text-sm text-gray-600">
                  Licensed professionals with expertise in ADHD and executive function
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-warning rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  👩‍⚕️
                </div>
                <h3 className="font-bold mb-1">Occupational Therapists</h3>
                <p className="text-sm text-gray-600">
                  OTs who understand sensory needs and executive function development
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-success to-info rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                  👪
                </div>
                <h3 className="font-bold mb-1">ADHD Parents</h3>
                <p className="text-sm text-gray-600">
                  Real parents raising ADHD kids who test everything firsthand
                </p>
              </div>
            </div>
          </section>

          {/* What Makes Us Different */}
          <section className="bg-gradient-to-br from-purple/10 to-pink/10 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">✨</span>
              <h2 className="text-3xl font-bold font-display text-primary">
                What Makes Us Different
              </h2>
            </div>
            <ul className="space-y-4 text-gray-700">
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">ADHD-Specific Design:</strong> 3-5 minute sessions, immediate rewards every 30-60 seconds, customizable sensory input
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">Executive Function Focus:</strong> Target the core ADHD challenges: working memory, impulse control, organization, time management
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">Research-Backed Strategies:</strong> Citing peer-reviewed research from ADHD experts, not just anecdotal advice
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">Parent Education:</strong> 50+ guides on IEPs, medication, homework strategies, emotional regulation, and more
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">No Frustration Design:</strong> Clear goals, instant feedback, no waiting times, multiple paths to success
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="text-primary">Community Support:</strong> Connect with other ADHD parents who understand the daily struggles and victories
                </div>
              </li>
            </ul>
          </section>

          {/* Newsletter Subscribe */}
          <EmailSubscribe
            title="Join Our Community!"
            description="Get educational tips, new game announcements, and parenting resources delivered to your inbox weekly."
          />

          {/* Join Us */}
          <section className="bg-white rounded-3xl p-8 shadow-lg text-center">
            <span className="text-6xl mb-4 block">🚀</span>
            <h2 className="text-3xl font-bold font-display text-primary mb-4">
              Join Our ADHD Community
            </h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Join 1,000+ ADHD families discovering strategies that work, games that engage, and support that matters. You're not alone in this journey.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={() => router.push('/games')}
                className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary/90 transition-all hover:scale-105"
              >
                Try Free Games →
              </button>
              <button
                onClick={() => router.push('/guides')}
                className="bg-accent text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-accent/90 transition-all hover:scale-105"
              >
                Read ADHD Guides →
              </button>
            </div>
          </section>
        </div>

        {/* Back Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-primary hover:underline"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
