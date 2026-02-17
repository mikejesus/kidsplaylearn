/**
 * Ad Placeholder Component
 * Used for displaying ads in various sizes across the platform
 */

'use client';

interface AdPlaceholderProps {
  size: 'banner' | 'square' | 'sidebar' | 'leaderboard';
  className?: string;
}

const adSizes = {
  banner: { width: '728px', height: '90px', label: '728x90' },
  square: { width: '300px', height: '250px', label: '300x250' },
  sidebar: { width: '300px', height: '600px', label: '300x600' },
  leaderboard: { width: '970px', height: '90px', label: '970x90' },
};

export function AdPlaceholder({ size, className = '' }: AdPlaceholderProps) {
  const adSize = adSizes[size];

  return (
    <div
      className={`flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg ${className}`}
      style={{
        width: adSize.width,
        height: adSize.height,
        maxWidth: '100%',
      }}
    >
      <div className="text-center p-4">
        <div className="text-xs text-gray-400 font-semibold mb-1">
          ADVERTISEMENT
        </div>
        <div className="text-xs text-gray-400">{adSize.label}</div>
      </div>
    </div>
  );
}
