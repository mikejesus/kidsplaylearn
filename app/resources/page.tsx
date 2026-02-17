/**
 * ADHD Resources Hub Page
 * Central location for all ADHD tools, guides, and support
 */

import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ADHD Resources for Parents | Free Tools & Support',
  description: 'Complete collection of ADHD resources: games, printables, parent guides, product recommendations, and support for families with ADHD kids ages 4-12.',
  keywords: ['ADHD resources', 'ADHD tools', 'ADHD parent support', 'ADHD games', 'ADHD printables'],
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <p className="text-sm font-semibold text-primary">Everything You Need in One Place</p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-display text-gray-900">
            ADHD Resource Hub
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Free games, printables, guides, and tools to help your ADHD child thrive at home and school.
          </p>
        </div>

        {/* Main Resources Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
          {/* Games */}
          <Link href="/games" className="group">
            <div className="bg-white rounded-2xl p-8 border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 h-full">
              <div className="text-6xl mb-4">🎮</div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                ADHD Executive Function Games
              </h2>
              <p className="text-gray-600 mb-4">
                7 interactive games targeting working memory, impulse control, focus, time awareness, planning, emotional recognition, and flexible thinking.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>3-5 minute sessions match ADHD attention spans</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>Immediate feedback every 30-60 seconds</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>Ages 5-12 • 100% free • No signup</span>
                </li>
              </ul>
              <div className="text-primary font-bold group-hover:underline">
                Play 7 Free Games →
              </div>
            </div>
          </Link>

          {/* Printables */}
          <Link href="/printables" className="group">
            <div className="bg-white rounded-2xl p-8 border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 h-full">
              <div className="text-6xl mb-4">📄</div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                Free ADHD Printables
              </h2>
              <p className="text-gray-600 mb-4">
                Visual schedules, behavior charts, homework timers, emotion regulation tools, and executive function trackers parents actually use.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>Download, print, laminate for reuse</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>Research-backed visual supports</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>5 printables (more added monthly)</span>
                </li>
              </ul>
              <div className="text-primary font-bold group-hover:underline">
                Download 5 Free Printables →
              </div>
            </div>
          </Link>

          {/* Parent Guides */}
          <Link href="/guides" className="group">
            <div className="bg-white rounded-2xl p-8 border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300 h-full">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                ADHD Parent Guides
              </h2>
              <p className="text-gray-600 mb-4">
                Research-backed strategies for homework battles, morning chaos, emotional meltdowns, sleep issues, IEP/504 accommodations, and more.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>15+ guides written in plain English</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>From parents who've been there</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500">✓</span>
                  <span>No medical jargon, just what works</span>
                </li>
              </ul>
              <div className="text-primary font-bold group-hover:underline">
                Read 15+ Free Guides →
              </div>
            </div>
          </Link>

          {/* Coming Soon: Product Recommendations */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-dashed border-purple-300 h-full flex flex-col">
            <div className="text-6xl mb-4">🛍️</div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">
              ADHD Product Reviews (Coming Soon)
            </h2>
            <p className="text-gray-600 mb-4">
              Honest reviews of visual timers, planners, fidget tools, weighted lap pads, and other products ADHD specialists actually recommend.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-purple-500">→</span>
                <span>Best visual timers for ADHD kids</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-purple-500">→</span>
                <span>ADHD planners that actually work</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-purple-500">→</span>
                <span>Fidget tools that help (not distract)</span>
              </li>
            </ul>
            <p className="text-sm text-purple-600 font-medium mt-auto">
              Available February 2026
            </p>
          </div>
        </div>

        {/* Quick Access Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center font-display">
            Popular ADHD Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/printables/visual-daily-schedule" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">📅</div>
              <h3 className="font-bold mb-2">Visual Daily Schedule</h3>
              <p className="text-sm text-gray-600">Reduces morning chaos by 90%</p>
            </Link>

            <Link href="/games/working-memory" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">🧠</div>
              <h3 className="font-bold mb-2">Working Memory Game</h3>
              <p className="text-sm text-gray-600">Most played ADHD game</p>
            </Link>

            <Link href="/guides" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-bold mb-2">Homework Battle Strategies</h3>
              <p className="text-sm text-gray-600">Executive function approach</p>
            </Link>

            <Link href="/printables/homework-break-timer-cards" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">⏰</div>
              <h3 className="font-bold mb-2">Homework Break Timer</h3>
              <p className="text-sm text-gray-600">Pomodoro technique for ADHD</p>
            </Link>

            <Link href="/games/impulse-control" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">🛑</div>
              <h3 className="font-bold mb-2">Impulse Control Game</h3>
              <p className="text-sm text-gray-600">Stop & think practice</p>
            </Link>

            <Link href="/printables/emotional-regulation-zones-chart" className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary hover:shadow-lg transition-all">
              <div className="text-4xl mb-3">😊</div>
              <h3 className="font-bold mb-2">Emotion Regulation Zones</h3>
              <p className="text-sm text-gray-600">Color-coded feelings chart</p>
            </Link>
          </div>
        </div>

        {/* By Age Group */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center font-display">
            Resources by Age
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="font-bold text-xl mb-3">Ages 4-6 (Early Elementary)</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Visual schedules with pictures</li>
                <li>• Simple behavior charts with stickers</li>
                <li>• Working Memory game (easier mode)</li>
                <li>• Emotion recognition practice</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-xl mb-3">Ages 7-9 (Elementary)</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Homework break timers</li>
                <li>• All 7 executive function games</li>
                <li>• Planning & sequencing tools</li>
                <li>• Time awareness activities</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="font-bold text-xl mb-3">Ages 10-12 (Preteen)</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Executive function tracker</li>
                <li>• Advanced planning games</li>
                <li>• IEP/504 accommodation guides</li>
                <li>• Flexible thinking challenges</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Why These Resources Work */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-blue-50 rounded-2xl p-8 mb-16 border-2 border-primary/20">
          <h2 className="text-2xl font-bold mb-6 text-center font-display">
            Why Our ADHD Resources Work
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <div className="text-2xl flex-shrink-0">🎯</div>
              <div>
                <h3 className="font-bold mb-1">ADHD-Specific Design</h3>
                <p className="text-sm text-gray-700">
                  Built around executive function challenges, not just "focus" problems.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-2xl flex-shrink-0">🧠</div>
              <div>
                <h3 className="font-bold mb-1">Research-Backed</h3>
                <p className="text-sm text-gray-700">
                  Based on evidence from ADHD specialists and executive function research.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-2xl flex-shrink-0">👀</div>
              <div>
                <h3 className="font-bold mb-1">Visual Systems</h3>
                <p className="text-sm text-gray-700">
                  ADHD brains need to SEE systems, not just hear verbal reminders.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-2xl flex-shrink-0">⏱️</div>
              <div>
                <h3 className="font-bold mb-1">Short & Immediate</h3>
                <p className="text-sm text-gray-700">
                  3-5 minute activities with instant feedback match ADHD attention spans.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 font-display">
            Start Using These Resources Today
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Everything is 100% free. No signup, no credit card, no tricks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/games"
              className="inline-block bg-primary text-white font-bold py-4 px-8 rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
            >
              🎮 Try Games First
            </Link>
            <Link
              href="/printables"
              className="inline-block bg-accent text-white font-bold py-4 px-8 rounded-full hover:bg-accent/90 transition-all"
            >
              📄 Download Printables
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
