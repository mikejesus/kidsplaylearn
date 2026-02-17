/**
 * Custom MDX Components for Rich Content
 */

import Image from 'next/image';
import { ReactNode } from 'react';

// Callout Box Component
export function Callout({ children, type = 'info' }: { children: ReactNode; type?: 'info' | 'warning' | 'tip' | 'success' }) {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    tip: 'bg-green-50 border-green-200 text-green-900',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  };

  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    tip: '💡',
    success: '✅',
  };

  return (
    <div className={`${styles[type]} border-l-4 p-6 my-6 rounded-r-2xl shadow-sm`}>
      <div className="flex gap-3">
        <span className="text-2xl flex-shrink-0">{icons[type]}</span>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

// Tip Box Component
export function TipBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-3xl p-8 my-8 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">💡</span>
        <h3 className="text-2xl font-bold text-purple-900">{title}</h3>
      </div>
      <div className="text-purple-800">{children}</div>
    </div>
  );
}

// Example Box Component
export function ExampleBox({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-3xl p-8 my-8 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">📝</span>
        <h4 className="text-xl font-bold text-blue-900">Example</h4>
      </div>
      <div className="text-blue-800">{children}</div>
    </div>
  );
}

// Activity Card Component
export function ActivityCard({ title, age, materials, children }: {
  title: string;
  age: string;
  materials?: string[];
  children: ReactNode;
}) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 my-8 shadow-xl hover:shadow-2xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="text-2xl font-bold text-gray-900 mb-2">{title}</h4>
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold">
            👶 Ages {age}
          </span>
        </div>
        <span className="text-4xl">🎯</span>
      </div>

      {materials && materials.length > 0 && (
        <div className="bg-gray-50 rounded-2xl p-4 mb-4">
          <p className="font-bold text-sm text-gray-700 mb-2">Materials Needed:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            {materials.map((item, index) => (
              <li key={index}>• {item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="text-gray-700">{children}</div>
    </div>
  );
}

// Highlight Box Component
export function HighlightBox({ children, color = 'yellow' }: { children: ReactNode; color?: 'yellow' | 'green' | 'blue' | 'pink' }) {
  const styles = {
    yellow: 'bg-yellow-100 border-yellow-300',
    green: 'bg-green-100 border-green-300',
    blue: 'bg-blue-100 border-blue-300',
    pink: 'bg-pink-100 border-pink-300',
  };

  return (
    <div className={`${styles[color]} border-2 rounded-2xl p-6 my-6 shadow-md`}>
      {children}
    </div>
  );
}

// Quote Component
export function Quote({ children, author }: { children: ReactNode; author?: string }) {
  return (
    <blockquote className="border-l-4 border-primary bg-gray-50 pl-8 pr-6 py-6 my-8 italic text-lg text-gray-700 rounded-r-2xl shadow-sm">
      <p className="mb-2">{children}</p>
      {author && <footer className="text-sm font-semibold text-primary not-italic">— {author}</footer>}
    </blockquote>
  );
}

// Step Component (for step-by-step instructions)
export function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-6 mb-8">
      <div className="flex-shrink-0">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center text-2xl font-bold shadow-lg">
          {number}
        </div>
      </div>
      <div className="flex-1 pt-2">
        <h4 className="text-xl font-bold text-gray-900 mb-3">{title}</h4>
        <div className="text-gray-700">{children}</div>
      </div>
    </div>
  );
}

// Feature Grid Component
export function FeatureGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
      {children}
    </div>
  );
}

// Feature Item Component
export function FeatureItem({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-shadow">
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{children}</p>
    </div>
  );
}

// Image with Caption Component
export function ImageWithCaption({
  src,
  alt,
  caption,
  width = 800,
  height = 600,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-8">
      <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-auto"
        />
      </div>
      {caption && (
        <figcaption className="text-center text-sm text-gray-600 mt-4 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Checklist Component
export function Checklist({ children }: { children: ReactNode }) {
  return (
    <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 my-8">
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}

// Table of Contents Component
export function TableOfContents({ items }: { items: { title: string; id: string }[] }) {
  return (
    <nav className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-3xl p-8 my-8 sticky top-4">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
        <span>📑</span>
        Table of Contents
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-gray-700 hover:text-primary transition-colors font-medium hover:underline"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Custom components for standard HTML elements
export const MDXComponents = {
  // Custom components
  Callout,
  TipBox,
  ExampleBox,
  ActivityCard,
  HighlightBox,
  Quote,
  Step,
  FeatureGrid,
  FeatureItem,
  ImageWithCaption,
  Checklist,
  TableOfContents,

  // Override default HTML elements for better styling
  h1: ({ children }: { children: ReactNode }) => (
    <h1 className="text-5xl font-bold font-display text-gray-900 mb-8 mt-12 pb-4 border-b-4 border-primary/20">
      {children}
    </h1>
  ),
  h2: ({ children }: { children: ReactNode }) => (
    <h2 className="text-4xl font-bold font-display text-gray-900 mb-6 mt-12 flex items-center gap-3">
      <span className="w-2 h-12 bg-gradient-to-b from-primary to-accent rounded-full"></span>
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="text-3xl font-bold text-gray-800 mb-4 mt-8">
      {children}
    </h3>
  ),
  h4: ({ children }: { children: ReactNode }) => (
    <h4 className="text-2xl font-bold text-gray-800 mb-3 mt-6">
      {children}
    </h4>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="text-lg leading-relaxed text-gray-700 mb-6">
      {children}
    </p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="space-y-3 mb-6 ml-6">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="space-y-3 mb-6 ml-6 list-decimal">
      {children}
    </ol>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="text-lg text-gray-700 leading-relaxed">
      {children}
    </li>
  ),
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-bold text-gray-900">
      {children}
    </strong>
  ),
  code: ({ children }: { children: ReactNode }) => (
    <code className="bg-gray-100 text-pink-600 px-2 py-1 rounded text-sm font-mono">
      {children}
    </code>
  ),
  pre: ({ children }: { children: ReactNode }) => (
    <pre className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto mb-6 shadow-lg">
      {children}
    </pre>
  ),
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-4 border-primary bg-primary/5 pl-8 pr-6 py-6 my-8 italic text-lg text-gray-700 rounded-r-2xl">
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr className="my-12 border-0 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
  ),
  table: ({ children }: { children: ReactNode }) => (
    <div className="overflow-x-auto my-8">
      <table className="w-full border-collapse bg-white rounded-2xl overflow-hidden shadow-lg">
        {children}
      </table>
    </div>
  ),
  th: ({ children }: { children: ReactNode }) => (
    <th className="bg-primary text-white px-6 py-4 text-left font-bold">
      {children}
    </th>
  ),
  td: ({ children }: { children: ReactNode }) => (
    <td className="border-t border-gray-200 px-6 py-4 text-gray-700">
      {children}
    </td>
  ),
};
