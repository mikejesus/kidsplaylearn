/**
 * Star rating component for showing game scores
 */

import React from 'react';

interface StarRatingProps {
  rating: 0 | 1 | 2 | 3;
  maxRating?: 3;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
  showEmpty?: boolean;
}

export function StarRating({
  rating,
  maxRating = 3,
  size = 'medium',
  animated = true,
  showEmpty = true,
}: StarRatingProps) {
  const sizeClasses = {
    small: 'text-2xl',
    medium: 'text-3xl',
    large: 'text-4xl',
  };

  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => {
        const filled = star <= rating;
        return (
          <span
            key={star}
            className={`
              ${sizeClasses[size]}
              ${filled ? 'text-warning' : showEmpty ? 'text-gray-300' : 'text-transparent'}
              ${animated && filled ? 'animate-bounce-in' : ''}
              transition-all duration-300
            `}
            style={{
              animationDelay: animated && filled ? `${star * 100}ms` : '0ms',
            }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

interface InteractiveStarRatingProps {
  value: number;
  onChange: (rating: number) => void;
  maxRating?: number;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export function InteractiveStarRating({
  value,
  onChange,
  maxRating = 5,
  size = 'medium',
  disabled = false,
}: InteractiveStarRatingProps) {
  const [hoverRating, setHoverRating] = React.useState(0);

  const sizeClasses = {
    small: 'text-2xl',
    medium: 'text-3xl',
    large: 'text-4xl',
  };

  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => {
        const filled = star <= (hoverRating || value);
        return (
          <button
            key={star}
            type="button"
            disabled={disabled}
            className={`
              ${sizeClasses[size]}
              ${filled ? 'text-warning' : 'text-gray-300'}
              ${!disabled ? 'hover:scale-110 cursor-pointer' : 'cursor-not-allowed'}
              transition-all duration-200
              focus:outline-none focus:scale-125
            `}
            onClick={() => !disabled && onChange(star)}
            onMouseEnter={() => !disabled && setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}