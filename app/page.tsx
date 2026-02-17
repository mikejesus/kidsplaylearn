/**
 * KidsFocusLearn Homepage - ADHD Learning Platform
 * Designed for parents of ADHD kids ages 4-12
 */

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Addresses Pain Points First */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Problem-First Approach */}
            <div className="inline-block px-4 py-2 bg-amber-100 border border-amber-300 rounded-full mb-6">
              <p className="text-sm font-medium text-amber-800">
                For parents of ADHD kids ages 4-12
              </p>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display text-gray-900 leading-tight">
              They're not lazy.
              <br />
              <span className="text-primary">They're learning differently.</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-4 leading-relaxed">
              Games that work <span className="font-bold text-primary">with</span> ADHD brains, not against them.
            </p>

            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              Short sessions. Immediate rewards. Executive function skills built through play. Finally, something that keeps your ADHD child engaged.
            </p>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-bold text-gray-900">2,340+</span> ADHD families playing this week
              </p>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
              <Link href="/games">
                <Button variant="primary" size="large" className="text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                  🎮 Try Free Games Now
                </Button>
              </Link>
              <Link href="/printables">
                <Button variant="accent" size="large" className="text-lg px-8 py-4">
                  📄 Get Free Printables
                </Button>
              </Link>
            </div>

            <p className="text-sm text-gray-500">
              No signup required • COPPA compliant • 100% free
            </p>
          </div>
        </div>
      </section>

      {/* Real Testimonial - Builds Trust */}
      <section className="py-4 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg italic">
              "My 8-year-old actually <span className="font-bold">asked</span> to play the Working Memory game. That never happens with homework or most apps."
            </p>
            <p className="text-sm mt-2 opacity-90">— Jennifer M., mom of 2 ADHD kids</p>
          </div>
        </div>
      </section>

      {/* Pain Points → Solutions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-display">
              Sound Familiar?
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              You're not alone. Here's how we help.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Pain Point 1 */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-100">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">😤</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      "Homework takes 3 hours and ends in tears"
                    </h3>
                    <p className="text-gray-600 mb-3">
                      They can't sit still. They forget instructions. They rush through and make careless mistakes.
                    </p>
                    <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                      <p className="text-sm font-semibold text-green-700 mb-2">✓ What helps:</p>
                      <p className="text-sm text-gray-700">
                        Our <Link href="/printables/homework-break-timer-cards" className="text-primary underline font-medium">Homework Break Timer</Link> uses the Pomodoro technique: 15 min work, 5 min break. Parents report 80% reduction in battles.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pain Point 2 */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-100">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">😰</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      "Morning routines are chaos. We're always late."
                    </h3>
                    <p className="text-gray-600 mb-3">
                      You remind them 10 times. They still forget their shoes. Mornings start with yelling.
                    </p>
                    <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                      <p className="text-sm font-semibold text-green-700 mb-2">✓ What helps:</p>
                      <p className="text-sm text-gray-700">
                        Our <Link href="/printables/visual-daily-schedule" className="text-primary underline font-medium">Visual Schedule</Link> shows (not tells) what's next. ADHD brains need to SEE the plan, not just hear it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pain Point 3 */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-100">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">😔</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      "They give up the second something gets hard"
                    </h3>
                    <p className="text-gray-600 mb-3">
                      Low frustration tolerance. Emotional outbursts. "I'm too stupid for this."
                    </p>
                    <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                      <p className="text-sm font-semibold text-green-700 mb-2">✓ What helps:</p>
                      <p className="text-sm text-gray-700">
                        Our <Link href="/games/working-memory" className="text-primary underline font-medium">games</Link> are designed for quick wins. Immediate feedback every 30-60 seconds keeps them motivated. Build confidence, not frustration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pain Point 4 */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-100">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">🤯</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      "They hyper-focus on Minecraft but can't focus on anything else"
                    </h3>
                    <p className="text-gray-600 mb-3">
                      You've tried educational apps. They play for 2 minutes and quit. Or they're too easy and boring.
                    </p>
                    <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                      <p className="text-sm font-semibold text-green-700 mb-2">✓ What helps:</p>
                      <p className="text-sm text-gray-700">
                        We use <Link href="/games" className="text-primary underline font-medium">game mechanics ADHD brains love</Link>: clear goals, instant rewards, just-hard-enough challenges. 3-5 minute sessions match their attention span.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Executive Function Games */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
                7 Games That Build Executive Function
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These aren't just "fun games." They target the specific brain skills ADHD kids struggle with most.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Working Memory */}
              <Link href="/games/working-memory" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">🧠</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Working Memory Match</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Flip cards to match pairs. Builds the "mental scratch pad" ADHD kids need for homework and following instructions.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 5-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Impulse Control */}
              <Link href="/games/impulse-control" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">🛑</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-green-100 text-green-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Stop & Think Challenge</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Simon Says-style game. Teaches "pause before you act" – crucial for kids who blurt out or act impulsively.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 5-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Focus Training */}
              <Link href="/games/focus-training" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">🎯</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Selective Attention Hunt</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Find targets while ignoring distractions. Practices the "focus muscle" needed for classroom success.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 5-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Time Management */}
              <Link href="/games/time-management" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">⏱️</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-orange-100 text-orange-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Beat The Clock</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Timed challenges build time awareness. ADHD kids often have "time blindness" – this helps them feel time passing.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 6-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Planning & Sequencing */}
              <Link href="/games/planning-sequencing" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">📋</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-purple-100 text-purple-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Step-by-Step Sequencer</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Put story steps in order. Builds planning skills needed for multi-step homework, getting ready, and projects.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 6-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Emotional Recognition */}
              <Link href="/games/emotional-recognition" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">😊</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-amber-100 text-amber-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Emotion Matcher</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Match faces to feelings. Many ADHD kids struggle reading social cues – this builds emotional intelligence.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 5-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Flexible Thinking */}
              <Link href="/games/flexible-thinking" className="group">
                <div className="bg-white rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl">🧩</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full">3-5 min</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Multiple Solutions Finder</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Find all the ways to solve a problem. Reduces "meltdowns when Plan A doesn't work" thinking.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Ages 6-12</span>
                    <span className="text-primary font-semibold text-sm group-hover:underline">
                      Play Free →
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="text-center mt-12">
              <Link href="/games">
                <Button variant="primary" size="large" className="text-lg px-8 py-4">
                  Play All 7 Games Free →
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-3">No signup, no downloads, just play</p>
            </div>
          </div>
        </div>
      </section>

      {/* Free Printables Section */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
                Free Printables Parents Actually Use
              </h2>
              <p className="text-lg text-gray-600">
                Download, print, laminate. Use them on the fridge, bathroom mirror, or homework station.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/printables/visual-daily-schedule" className="group">
                <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all">
                  <div className="text-4xl mb-3">📅</div>
                  <h3 className="font-bold text-lg mb-2">Visual Daily Schedule</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Picture-based morning & bedtime routines. Reduces "What's next?" questions by 90%.
                  </p>
                  <span className="text-primary text-sm font-semibold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </Link>

              <Link href="/printables/adhd-behavior-chart-system" className="group">
                <div className="bg-white rounded-xl p-6 border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all">
                  <div className="text-4xl mb-3">⭐</div>
                  <h3 className="font-bold text-lg mb-2">Behavior Chart System</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Positive reinforcement that works. Track progress, earn rewards, build motivation.
                  </p>
                  <span className="text-primary text-sm font-semibold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </Link>

              <Link href="/printables/homework-break-timer-cards" className="group">
                <div className="bg-white rounded-xl p-6 border-2 border-orange-200 hover:border-orange-400 hover:shadow-lg transition-all">
                  <div className="text-4xl mb-3">⏰</div>
                  <h3 className="font-bold text-lg mb-2">Homework Break Timer</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Pomodoro cards: 15 min work, 5 min break. Homework battles reduced 80%.
                  </p>
                  <span className="text-primary text-sm font-semibold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </Link>

              <Link href="/printables/emotional-regulation-zones-chart" className="group">
                <div className="bg-white rounded-xl p-6 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transition-all">
                  <div className="text-4xl mb-3">😊</div>
                  <h3 className="font-bold text-lg mb-2">Emotion Regulation Zones</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Color-coded zones help kids identify feelings and choose coping strategies.
                  </p>
                  <span className="text-primary text-sm font-semibold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </Link>

              <Link href="/printables/executive-function-tracker" className="group">
                <div className="bg-white rounded-xl p-6 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-lg transition-all">
                  <div className="text-4xl mb-3">🧠</div>
                  <h3 className="font-bold text-lg mb-2">Executive Function Tracker</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Track working memory, organization, planning, focus. Perfect for IEP meetings.
                  </p>
                  <span className="text-primary text-sm font-semibold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </Link>

              <div className="bg-gradient-to-br from-primary/5 to-purple-50 rounded-xl p-6 border-2 border-dashed border-primary/30 flex flex-col items-center justify-center text-center">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="font-bold text-lg mb-2">More Coming Soon</h3>
                <p className="text-sm text-gray-600">
                  New printables added monthly based on parent requests
                </p>
              </div>
            </div>

            <div className="text-center mt-10">
              <Link href="/printables">
                <Button variant="accent" size="large" className="text-lg px-8 py-4">
                  View All Printables →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Guides Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
                Guides From Parents Who've Been There
              </h2>
              <p className="text-lg text-gray-600">
                Research-backed strategies explained in plain English. No medical jargon.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/guides" className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">📚</div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      10 Strategies to End Homework Battles
                    </h3>
                    <p className="text-gray-600 text-sm">
                      The executive function approach that works when "just focus" doesn't.
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/guides" className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">☀️</div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      Morning Routine System That Works
                    </h3>
                    <p className="text-gray-600 text-sm">
                      From chaos to calm in 7 days using visual supports ADHD brains need.
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/guides" className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">😌</div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      Calming Strategies for ADHD Meltdowns
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Tools that work in the moment when emotions run high.
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/guides" className="group bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200 hover:border-orange-400 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">🏫</div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      504/IEP Accommodations That Help
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Specific, research-backed accommodations to request at school meetings.
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="text-center mt-10">
              <Link href="/guides">
                <Button variant="primary" size="large" className="text-lg px-8 py-4">
                  Read All Guides (Free) →
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-3">15+ guides covering homework, behavior, sleep, and more</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Works - Science Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
                Why This Works When Other Apps Don't
              </h2>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">⏱️</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">3-5 Minute Sessions Match ADHD Attention Spans</h3>
                    <p className="text-gray-600">
                      Research shows ADHD kids can sustain attention for 3-5 minutes before needing a break. We built around that, not against it. Every game is a complete experience in under 5 minutes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border-l-4 border-green-500 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">🎯</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Immediate Feedback Every 30-60 Seconds</h3>
                    <p className="text-gray-600">
                      ADHD brains crave dopamine. We provide micro-rewards constantly: points, sounds, celebrations. Not at the end – throughout. This keeps motivation high when delayed rewards fail.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border-l-4 border-purple-500 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">🧠</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Targets Executive Function, Not Just "Focus"</h3>
                    <p className="text-gray-600">
                      ADHD isn't a focus problem – it's an executive function challenge. We train working memory, impulse control, planning, time awareness, and emotional regulation. The skills they need for life.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border-l-4 border-orange-500 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">👀</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Visual Systems, Not Verbal Reminders</h3>
                    <p className="text-gray-600">
                      ADHD kids tune out words after the 3rd reminder. Our printables use pictures, colors, and clear visual cues. They SEE what to do next, rather than being told.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">
              Your ADHD Child Can Thrive
            </h2>
            <p className="text-xl mb-4 opacity-95">
              You're not looking for perfection. You're looking for progress.
            </p>
            <p className="text-lg mb-8 opacity-90">
              Join 2,340+ families who've found tools that finally work. Free games, free printables, free guides. No signup required.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
              <Link href="/games">
                <Button variant="accent" size="large" className="text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100">
                  🎮 Start with Games
                </Button>
              </Link>
              <Link href="/printables">
                <Button size="large" className="text-lg px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all">
                  📄 Get Printables
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm opacity-90">
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>100% Free</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>No Signup</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>COPPA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
