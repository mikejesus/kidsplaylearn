/**
 * Learning Guides Listing Page
 */

'use client';

import { useRouter } from 'next/navigation';
import { EmailSubscribe } from '@/components/forms/EmailSubscribe';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';

// Guide metadata - ADHD Guides featured first
const guides = [
  // ADHD Learning Guides (Priority)
  {
    id: 'adhd-learning-strategies-evidence-based',
    title: 'ADHD Learning Strategies: Evidence-Based Approaches That Actually Work',
    description: 'Research-backed strategies for helping ADHD children learn effectively. Covering executive function, homework routines, and evidence from leading ADHD experts.',
    category: 'ADHD Learning',
    readTime: '12 min read',
    age: '5-12',
    icon: '🧠',
    tags: ['adhd', 'executive-function', 'learning-strategies', 'homework', 'research-backed'],
    featured: true,
  },
  {
    id: 'adhd-homework-strategies',
    title: 'ADHD Homework Strategies: End the Nightly Battles',
    description: 'Proven strategies to make homework less stressful for ADHD children and parents. Includes setup, routines, and what to do during meltdowns.',
    category: 'ADHD Learning',
    readTime: '10 min read',
    age: '6-12',
    icon: '📝',
    tags: ['adhd', 'homework', 'parenting', 'executive-function', 'study-skills'],
    featured: true,
  },
  {
    id: 'adhd-iep-504-guide',
    title: 'IEP and 504 Plans for ADHD: Parent\'s Complete Guide',
    description: 'Everything parents need to know about getting school accommodations for ADHD children. IEP vs. 504, eligibility, accommodations that work, and how to advocate.',
    category: 'ADHD Support',
    readTime: '12 min read',
    age: '5-18',
    icon: '📋',
    tags: ['adhd', 'iep', '504-plan', 'school-accommodations', 'special-education', 'advocacy'],
    featured: true,
  },
  {
    id: 'adhd-executive-function-skills',
    title: 'Building Executive Function Skills in ADHD Children: A Parent\'s Guide',
    description: 'Practical strategies to develop working memory, impulse control, planning, organization, and emotional regulation in ADHD kids. Research-backed exercises.',
    category: 'ADHD Skills',
    readTime: '10 min read',
    age: '5-12',
    icon: '🎯',
    tags: ['adhd', 'executive-function', 'skills-building', 'parenting', 'activities'],
    featured: true,
  },
  {
    id: 'adhd-emotional-regulation',
    title: 'ADHD Emotional Regulation: Managing Meltdowns and Big Feelings',
    description: 'Practical strategies for helping ADHD children manage intense emotions, prevent meltdowns, and develop self-regulation skills. Tools that actually work.',
    category: 'ADHD Emotional Support',
    readTime: '8 min read',
    age: '5-12',
    icon: '😊',
    tags: ['adhd', 'emotional-regulation', 'meltdowns', 'anxiety', 'behavior'],
    featured: true,
  },
  // General Learning Guides
  {
    id: 'teaching-math-through-games',
    title: 'Teaching Math to Young Children Through Educational Games',
    description: 'Discover effective strategies for teaching math concepts to children ages 3-12 using fun, interactive games that make learning enjoyable.',
    category: 'Math Education',
    readTime: '8 min read',
    age: '3-12',
    icon: '🔢',
    tags: ['math', 'parenting', 'education', 'games', 'learning-tips'],
  },
  {
    id: 'science-experiments-at-home',
    title: 'Simple Science Experiments for Young Children at Home',
    description: 'Easy, safe science experiments you can do with everyday household items to spark curiosity and teach scientific concepts.',
    category: 'Science Education',
    readTime: '10 min read',
    age: '3-12',
    icon: '🔬',
    tags: ['science', 'experiments', 'hands-on-learning', 'parenting', 'STEM'],
  },
  {
    id: 'teaching-reading-early-literacy',
    title: 'Teaching Reading & Early Literacy Skills to Young Children',
    description: 'Proven strategies and fun activities for teaching reading, phonics, and literacy skills to children ages 3-8.',
    category: 'Language Arts',
    readTime: '12 min read',
    age: '3-8',
    icon: '📚',
    tags: ['reading', 'literacy', 'phonics', 'language-arts', 'parenting'],
  },
  {
    id: 'developing-critical-thinking-logic',
    title: 'Developing Critical Thinking & Logic Skills in Children',
    description: 'Practical strategies for teaching problem-solving, logical reasoning, and critical thinking to children ages 5-12.',
    category: 'Logic & Problem Solving',
    readTime: '11 min read',
    age: '5-12',
    icon: '🧩',
    tags: ['critical-thinking', 'logic', 'problem-solving', 'parenting', 'cognitive-development'],
  },
];

export default function GuidesPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">🧠</span>
          <h1 className="text-5xl font-bold font-display text-primary mb-4">
            ADHD Parent Resources & Learning Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Research-backed strategies, practical tools, and expert guidance for raising brilliant ADHD kids
          </p>
        </div>

        {/* Ad Placement */}
        <div className="flex justify-center mb-12">
          <AdPlaceholder size="leaderboard" />
        </div>

        {/* Featured ADHD Guides Banner */}
        <div className="max-w-6xl mx-auto mb-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-6">
          <h2 className="text-2xl font-bold font-display text-primary mb-2">
            🎯 ADHD Learning Guides
          </h2>
          <p className="text-gray-700">
            Comprehensive, research-backed guides for ADHD parents. Strategies that actually work, from leading ADHD experts.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
          {guides.map((guide) => (
            <article
              key={guide.id}
              className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group ${guide.featured ? 'border-2 border-primary/20' : ''}`}
              onClick={() => router.push(`/guides/${guide.id}`)}
            >
              {/* Icon & Category */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl">{guide.icon}</span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                  {guide.category}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold font-display text-gray-800 mb-3 group-hover:text-primary transition-colors">
                {guide.title}
              </h2>

              {/* Description */}
              <p className="text-gray-600 mb-4 leading-relaxed">
                {guide.description}
              </p>

              {/* Meta Info */}
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  ⏱️ {guide.readTime}
                </span>
                <span className="flex items-center gap-1">
                  👶 Ages {guide.age}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {guide.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Read Button */}
              <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors group-hover:scale-105 transform duration-200">
                Read Guide →
              </button>
            </article>
          ))}
        </div>

        {/* Ad Placement */}
        <div className="flex justify-center mb-12">
          <AdPlaceholder size="banner" />
        </div>

        {/* Why Read Our Guides Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-lg mb-12">
          <h2 className="text-3xl font-bold font-display text-primary mb-6 text-center">
            Why Read Our Learning Guides?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Expert-Written</h3>
                <p className="text-gray-600 text-sm">
                  Created by certified teachers, child development specialists, and educational experts
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Research-Based</h3>
                <p className="text-gray-600 text-sm">
                  Backed by educational research and proven teaching methods
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Practical & Actionable</h3>
                <p className="text-gray-600 text-sm">
                  Real activities and strategies you can implement immediately
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Age-Appropriate</h3>
                <p className="text-gray-600 text-sm">
                  Tailored guidance for different developmental stages
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">Free & Accessible</h3>
                <p className="text-gray-600 text-sm">
                  All guides available at no cost to support every family
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h3 className="font-bold text-lg mb-2">ADHD-Specific</h3>
                <p className="text-gray-600 text-sm">
                  Designed specifically for ADHD families, not generic advice
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ADHD Topics We Cover */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 mb-12">
          <h2 className="text-3xl font-bold font-display text-primary mb-6 text-center">
            ADHD Topics We Cover
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">🧠</span>
              <h3 className="font-bold mb-1">Executive Function</h3>
              <p className="text-sm text-gray-600">
                Working memory, organization, planning
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">📝</span>
              <h3 className="font-bold mb-1">Homework & School</h3>
              <p className="text-sm text-gray-600">
                Homework strategies, IEP/504, accommodations
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">😊</span>
              <h3 className="font-bold mb-1">Emotional Regulation</h3>
              <p className="text-sm text-gray-600">
                Meltdowns, frustration, self-regulation
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">⏱️</span>
              <h3 className="font-bold mb-1">Time Management</h3>
              <p className="text-sm text-gray-600">
                Routines, schedules, transitions
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">🎯</span>
              <h3 className="font-bold mb-1">Focus & Attention</h3>
              <p className="text-sm text-gray-600">
                Impulse control, distractibility, hyperfocus
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 text-center">
              <span className="text-4xl mb-2 block">🤝</span>
              <h3 className="font-bold mb-1">Social & Behavioral</h3>
              <p className="text-sm text-gray-600">
                Social skills, behavior management, rewards
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Subscribe */}
        <div className="max-w-2xl mx-auto mb-12">
          <EmailSubscribe
            title="Get New Guides Delivered!"
            description="Subscribe to receive our latest learning guides, educational tips, and parenting resources."
          />
        </div>

        {/* Coming Soon */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-lg text-center">
          <h2 className="text-2xl font-bold font-display text-primary mb-4">
            More Guides Coming Soon!
          </h2>
          <p className="text-gray-600 mb-4">
            We're constantly creating new learning guides on topics parents request.
            Have a topic you'd like us to cover?
          </p>
          <button
            onClick={() => router.push('/contact')}
            className="bg-secondary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary/90 transition-all"
          >
            Suggest a Topic
          </button>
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
