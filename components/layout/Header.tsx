/**
 * Header navigation component
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getCurrentStreak } from '@/lib/progress';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const streak = getCurrentStreak();

  const navLinks = [
    { href: '/games', label: 'Games', emoji: '🎮' },
    { href: '/guides', label: 'Parent Guides', emoji: '📚' },
    { href: '/printables', label: 'Printables', emoji: '📄' },
    { href: '/resources', label: 'Resources', emoji: '🎯' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl">🎯</span>
            <span className="text-2xl font-bold font-display text-primary">
              KidsFocusLearn
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 text-gray-700 hover:text-primary transition-colors duration-200"
              >
                <span>{link.emoji}</span>
                <span className="font-semibold">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Streak Counter */}
          {streak > 0 && (
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-warning/10 rounded-full">
              <span className="text-2xl">🔥</span>
              <span className="font-bold text-warning">{streak} day streak!</span>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t animate-bounce-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <span className="text-2xl">{link.emoji}</span>
                  <span className="font-semibold text-lg">{link.label}</span>
                </Link>
              ))}
            </nav>
            {streak > 0 && (
              <div className="flex items-center justify-center gap-2 mt-4 px-4 py-2 bg-warning/10 rounded-full">
                <span className="text-2xl">🔥</span>
                <span className="font-bold text-warning">{streak} day streak!</span>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}