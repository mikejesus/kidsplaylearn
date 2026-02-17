/**
 * ADHD Printables Resource Page
 */

import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free ADHD Printables | KidsFocusLearn',
  description: 'Download free printable resources for ADHD children. Visual schedules, behavior charts, timers, emotional regulation tools, and executive function trackers.',
  keywords: ['ADHD printables', 'free ADHD resources', 'visual schedule', 'behavior chart', 'ADHD tools'],
};

export default function PrintablesPage() {
  const printables = [
    {
      id: 'visual-daily-schedule',
      title: '📅 Visual Daily Schedule',
      description: 'Morning and evening routine charts with pictures. Perfect for reducing morning chaos and bedtime battles.',
      href: '/printables/visual-daily-schedule',
      icon: '📅',
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
      tags: ['Routines', 'Visual Supports', 'Ages 4-12'],
    },
    {
      id: 'adhd-behavior-chart-system',
      title: '⭐ ADHD Behavior Chart System',
      description: 'Positive reinforcement charts for tracking specific behaviors. Includes reward menu and weekly tracking.',
      href: '/printables/adhd-behavior-chart-system',
      icon: '⭐',
      color: 'bg-green-50 hover:bg-green-100 border-green-200',
      tags: ['Behavior', 'Rewards', 'Ages 5-12'],
    },
    {
      id: 'homework-break-timer-cards',
      title: '⏰ Homework Break Timer Cards',
      description: 'Pomodoro-style timer cards. Work 15 minutes, break 5 minutes. Reduces homework battles.',
      href: '/printables/homework-break-timer-cards',
      icon: '⏰',
      color: 'bg-orange-50 hover:bg-orange-100 border-orange-200',
      tags: ['Homework', 'Time Management', 'Ages 6-12'],
    },
    {
      id: 'emotional-regulation-zones-chart',
      title: '😊 Emotional Regulation Zones Chart',
      description: 'Color-coded zones of regulation with coping strategies. Helps kids identify and manage emotions.',
      href: '/printables/emotional-regulation-zones-chart',
      icon: '😊',
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
      tags: ['Emotions', 'Self-Regulation', 'Ages 5-12'],
    },
    {
      id: 'executive-function-tracker',
      title: '🧠 Executive Function Tracker',
      description: 'Track working memory, organization, planning, and focus skills. Helps identify strengths and challenges.',
      href: '/printables/executive-function-tracker',
      icon: '🧠',
      color: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200',
      tags: ['Executive Function', 'Tracking', 'Ages 6-12'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-primary/10">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <span className="text-7xl">📄</span>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-primary mt-4">
            Free ADHD Printables
          </h1>
          <p className="text-lg text-gray-600 mt-3 max-w-2xl mx-auto">
            Download, print, and use these research-backed tools to support your ADHD child at home and school.
          </p>
        </div>

        {/* Value Proposition */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-center mb-4">
            Why These Printables Work
          </h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <span className="text-4xl">👀</span>
              <h3 className="font-bold mt-2">Visual & Concrete</h3>
              <p className="text-sm text-gray-600 mt-1">ADHD kids need to SEE systems, not just hear them</p>
            </div>
            <div>
              <span className="text-4xl">🎯</span>
              <h3 className="font-bold mt-2">Easy to Use</h3>
              <p className="text-sm text-gray-600 mt-1">Print, laminate, and use immediately - no prep time</p>
            </div>
            <div>
              <span className="text-4xl">🔬</span>
              <h3 className="font-bold mt-2">Research-Backed</h3>
              <p className="text-sm text-gray-600 mt-1">Based on ADHD specialist recommendations</p>
            </div>
          </div>
        </div>

        {/* Printables Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 max-w-6xl mx-auto">
          {printables.map((printable) => (
            <Link
              key={printable.id}
              href={printable.href}
              className="group"
            >
              <div className={`${printable.color} border-2 rounded-3xl p-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl h-full flex flex-col`}>
                <div className="text-6xl mb-3">{printable.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{printable.title}</h3>
                <p className="text-gray-700 mb-4 flex-grow">{printable.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {printable.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-white rounded-full text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t-2 border-gray-300">
                  <span className="text-primary font-bold group-hover:underline">
                    Download Free →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* How to Use Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto mb-8">
          <h2 className="text-2xl font-bold font-display mb-6">
            📖 How to Use These Printables
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex gap-3">
              <span className="text-2xl">1️⃣</span>
              <div>
                <h3 className="font-bold">Download & Print</h3>
                <p className="text-sm">Click any printable above to download the PDF. Print on standard 8.5x11 paper.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <h3 className="font-bold">Laminate for Durability (Optional)</h3>
                <p className="text-sm">Use a home laminator or laminating pouches for reusable charts. Write with dry-erase markers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <h3 className="font-bold">Place in High-Traffic Area</h3>
                <p className="text-sm">Hang where your child will see it: bathroom mirror, bedroom door, kitchen fridge.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">4️⃣</span>
              <div>
                <h3 className="font-bold">Review Together Daily</h3>
                <p className="text-sm">Spend 2-3 minutes each day reviewing the chart with your child. Celebrate progress!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Supplies Recommendation with Amazon Affiliates */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto mb-8">
          <h2 className="text-2xl font-bold font-display mb-4">
            🛍️ Recommended Supplies
          </h2>
          <p className="text-gray-700 mb-6">
            Make your printables last longer with these supplies. (Affiliate links - we earn a small commission at no extra cost to you)
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
              <h3 className="font-bold mb-2">📄 Home Laminator</h3>
              <p className="text-sm text-gray-600 mb-3">Scotch Thermal Laminator - $25-35</p>
              <a
                href="#amazon-laminator"
                className="text-primary font-bold hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Amazon →
              </a>
            </div>
            <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
              <h3 className="font-bold mb-2">✏️ Dry Erase Markers</h3>
              <p className="text-sm text-gray-600 mb-3">EXPO Low-Odor Markers - $8-12</p>
              <a
                href="#amazon-markers"
                className="text-primary font-bold hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Amazon →
              </a>
            </div>
            <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
              <h3 className="font-bold mb-2">⏰ Visual Timer</h3>
              <p className="text-sm text-gray-600 mb-3">Time Timer 60 Minute Visual Timer - $30</p>
              <a
                href="#amazon-timer"
                className="text-primary font-bold hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Amazon →
              </a>
            </div>
            <div className="bg-white rounded-xl p-4 border-2 border-amber-200">
              <h3 className="font-bold mb-2">⭐ Sticker Rewards</h3>
              <p className="text-sm text-gray-600 mb-3">Variety Pack Motivational Stickers - $10</p>
              <a
                href="#amazon-stickers"
                className="text-primary font-bold hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Amazon →
              </a>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center">
            As an Amazon Associate, we earn from qualifying purchases. This helps keep our resources free!
          </p>
        </div>

        {/* CTA to Games and Guides */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200 text-center">
            <span className="text-5xl">🎮</span>
            <h3 className="font-bold text-xl mt-3 mb-2">Try Our ADHD Games</h3>
            <p className="text-sm text-gray-700 mb-4">
              7 interactive games to build executive function skills
            </p>
            <Link
              href="/games"
              className="inline-block bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary/90"
            >
              Play Games
            </Link>
          </div>
          <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-200 text-center">
            <span className="text-5xl">📚</span>
            <h3 className="font-bold text-xl mt-3 mb-2">Read ADHD Guides</h3>
            <p className="text-sm text-gray-700 mb-4">
              15+ research-backed strategies for parents
            </p>
            <Link
              href="/guides"
              className="inline-block bg-success text-white font-bold py-2 px-6 rounded-full hover:bg-success/90"
            >
              Browse Guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
