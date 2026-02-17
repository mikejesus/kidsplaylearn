/**
 * Footer component with links and info
 */

import React from 'react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'ADHD Games',
      links: [
        { href: '/games/working-memory', label: 'Working Memory' },
        { href: '/games/impulse-control', label: 'Impulse Control' },
        { href: '/games/focus-training', label: 'Focus Training' },
        { href: '/games/time-management', label: 'Time Management' },
        { href: '/games/planning-sequencing', label: 'Planning & Sequencing' },
        { href: '/games/emotional-recognition', label: 'Emotional Recognition' },
        { href: '/games/flexible-thinking', label: 'Flexible Thinking' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { href: '/guides', label: 'ADHD Parent Guides' },
        { href: '/printables', label: 'Free Printables' },
        { href: '/resources', label: 'ADHD Resources' },
      ],
    },
    {
      title: 'About',
      links: [
        { href: '/about', label: 'About Us' },
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Use' },
        { href: '/contact', label: 'Contact' },
      ],
    },
  ];

  return (
    <footer className="bg-gray-100 mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🎯</span>
              <span className="text-2xl font-bold font-display text-primary">
                KidsFocusLearn
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Learning games designed for ADHD brains. Research-backed strategies for parents.
            </p>
            <p className="text-sm text-gray-600">
              Short sessions, immediate rewards, executive function building.
            </p>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-gray-800 mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Executive Function Quick Links */}
        <div className="border-t border-gray-300 mt-8 pt-8">
          <h3 className="text-center font-bold text-gray-800 mb-4">Executive Function Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/games/working-memory"
              className="px-4 py-2 bg-blue-100 text-gray-700 rounded-full hover:bg-blue-200 transition-colors text-sm"
            >
              🧠 Working Memory
            </Link>
            <Link
              href="/games/impulse-control"
              className="px-4 py-2 bg-green-100 text-gray-700 rounded-full hover:bg-green-200 transition-colors text-sm"
            >
              🛑 Impulse Control
            </Link>
            <Link
              href="/games/focus-training"
              className="px-4 py-2 bg-cyan-100 text-gray-700 rounded-full hover:bg-cyan-200 transition-colors text-sm"
            >
              🎯 Focus
            </Link>
            <Link
              href="/games/time-management"
              className="px-4 py-2 bg-orange-100 text-gray-700 rounded-full hover:bg-orange-200 transition-colors text-sm"
            >
              ⏱️ Time Awareness
            </Link>
            <Link
              href="/games/planning-sequencing"
              className="px-4 py-2 bg-purple-100 text-gray-700 rounded-full hover:bg-purple-200 transition-colors text-sm"
            >
              📋 Planning
            </Link>
            <Link
              href="/games/emotional-recognition"
              className="px-4 py-2 bg-amber-100 text-gray-700 rounded-full hover:bg-amber-200 transition-colors text-sm"
            >
              😊 Emotions
            </Link>
            <Link
              href="/games/flexible-thinking"
              className="px-4 py-2 bg-emerald-100 text-gray-700 rounded-full hover:bg-emerald-200 transition-colors text-sm"
            >
              🧩 Flexibility
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © {currentYear} KidsFocusLearn. All rights reserved. Made with ❤️ for ADHD families.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            COPPA Compliant • No Personal Data Collection • Safe for Children
          </p>
        </div>
      </div>
    </footer>
  );
}