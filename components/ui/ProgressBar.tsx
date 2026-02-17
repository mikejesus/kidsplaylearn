/**
 * Progress bar component for showing game/learning progress
 */

import React from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'accent';
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export function ProgressBar({
  value,
  max,
  label,
  showPercentage = true,
  color = 'primary',
  size = 'medium',
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colorClasses = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    success: 'bg-success',
    warning: 'bg-warning',
    accent: 'bg-accent',
  };

  const sizeClasses = {
    small: 'h-2',
    medium: 'h-3',
    large: 'h-4',
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-sm font-medium text-text-secondary">{label}</span>
          )}
          {showPercentage && (
            <span className="text-sm font-semibold text-text-primary">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`
            ${sizeClasses[size]} ${colorClasses[color]} rounded-full
            transition-all duration-500 ease-out
            ${animated ? 'animate-pulse' : ''}
          `}
          style={{ width: `${percentage}%` }}
        >
          {/* Gradient overlay for depth */}
          <div className="h-full bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}