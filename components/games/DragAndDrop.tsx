/**
 * Drag and Drop Game Engine
 * Reusable component for sorting, matching, and building games
 */

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StarRating } from '@/components/ui/StarRating';
import type { GameSession } from '@/lib/types';
import { recordGameSession } from '@/lib/progress';

interface DragItem {
  id: string;
  content: string;
  image?: string;
  correctZone?: string;
  category?: string;
}

interface DropZone {
  id: string;
  label: string;
  acceptsCategories?: string[];
  maxItems?: number;
  correctItems?: string[];
}

interface DragAndDropProps {
  gameId: string;
  title: string;
  instructions: string;
  items: DragItem[];
  zones: DropZone[];
  difficulty?: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
  theme?: 'nature' | 'space' | 'ocean' | 'classroom';
  onComplete?: (session: GameSession) => void;
  showLabels?: boolean;
  randomizeItems?: boolean;
  feedbackMode?: 'instant' | 'onSubmit';
}

export function DragAndDrop({
  gameId,
  title,
  instructions,
  items: initialItems,
  zones,
  difficulty = 'easy',
  timeLimit,
  theme = 'nature',
  onComplete,
  showLabels = true,
  randomizeItems = true,
  feedbackMode = 'instant',
}: DragAndDropProps) {
  const [items, setItems] = useState<DragItem[]>([]);
  const [droppedItems, setDroppedItems] = useState<Record<string, string[]>>({});
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit || 0);
  const [gameStartTime] = useState(new Date());
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Initialize items
  useEffect(() => {
    const itemsToUse = randomizeItems
      ? [...initialItems].sort(() => Math.random() - 0.5)
      : initialItems;
    setItems(itemsToUse);

    // Initialize empty zones
    const initialDropped: Record<string, string[]> = {};
    zones.forEach(zone => {
      initialDropped[zone.id] = [];
    });
    setDroppedItems(initialDropped);
  }, [initialItems, zones, randomizeItems]);

  // Timer
  useEffect(() => {
    if (timeLimit && timeRemaining > 0 && !isComplete) {
      const timer = setTimeout(() => setTimeRemaining(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && timeLimit && !isComplete) {
      handleSubmit();
    }
  }, [timeRemaining, timeLimit, isComplete]);

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedItem(itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, zoneId: string) => {
    e.preventDefault();

    if (!draggedItem) return;

    const zone = zones.find(z => z.id === zoneId);
    const item = items.find(i => i.id === draggedItem);

    if (!zone || !item) return;

    // Check if zone accepts this item
    if (zone.acceptsCategories && item.category &&
        !zone.acceptsCategories.includes(item.category)) {
      setFeedback({ type: 'error', message: 'This item doesn\'t belong here!' });
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    // Check max items
    if (zone.maxItems && droppedItems[zoneId].length >= zone.maxItems) {
      setFeedback({ type: 'error', message: 'This zone is full!' });
      setTimeout(() => setFeedback(null), 2000);
      return;
    }

    // Remove from other zones
    const newDropped = { ...droppedItems };
    Object.keys(newDropped).forEach(z => {
      newDropped[z] = newDropped[z].filter(id => id !== draggedItem);
    });

    // Add to new zone
    newDropped[zoneId] = [...newDropped[zoneId], draggedItem];
    setDroppedItems(newDropped);

    // Instant feedback mode
    if (feedbackMode === 'instant') {
      const isCorrect = item.correctZone === zoneId ||
                       zone.correctItems?.includes(item.id);

      if (isCorrect) {
        setScore(prev => prev + getPointsForItem());
        setFeedback({ type: 'success', message: 'Correct! 🎉' });
      } else {
        setFeedback({ type: 'error', message: 'Try again! 🤔' });
      }
      setTimeout(() => setFeedback(null), 2000);
    }

    setDraggedItem(null);
  };

  const handleTouchStart = (e: React.TouchEvent, itemId: string) => {
    setDraggedItem(itemId);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
  };

  const handleTouchEnd = (e: React.TouchEvent, zoneId: string) => {
    if (draggedItem) {
      const fakeEvent = { preventDefault: () => {}, dataTransfer: {} } as React.DragEvent;
      handleDrop(fakeEvent, zoneId);
    }
  };

  const getPointsForItem = () => {
    if (difficulty === 'hard') return 20;
    if (difficulty === 'medium') return 15;
    return 10;
  };

  const handleSubmit = () => {
    if (submitted) return;

    let correctCount = 0;
    let totalItems = items.length;

    // Calculate score
    items.forEach(item => {
      const currentZone = Object.keys(droppedItems).find(zoneId =>
        droppedItems[zoneId].includes(item.id)
      );

      if (currentZone) {
        const zone = zones.find(z => z.id === currentZone);
        const isCorrect = item.correctZone === currentZone ||
                         zone?.correctItems?.includes(item.id);
        if (isCorrect) correctCount++;
      }
    });

    const finalScore = correctCount * getPointsForItem();
    setScore(finalScore);
    setSubmitted(true);

    // Show final feedback
    const percentage = (correctCount / totalItems) * 100;
    if (percentage === 100) {
      setFeedback({ type: 'success', message: 'Perfect! All correct! 🎉' });
    } else if (percentage >= 70) {
      setFeedback({ type: 'success', message: `Great job! ${correctCount}/${totalItems} correct!` });
    } else {
      setFeedback({ type: 'error', message: `Keep practicing! ${correctCount}/${totalItems} correct` });
    }

    setTimeout(() => completeGame(finalScore), 2000);
  };

  const completeGame = (finalScore: number) => {
    setIsComplete(true);
    const session: GameSession = {
      gameId,
      startTime: gameStartTime,
      endTime: new Date(),
      score: finalScore,
      maxScore: items.length * getPointsForItem(),
      correctAnswers: Math.floor(finalScore / getPointsForItem()),
      totalQuestions: items.length,
      timeElapsed: Math.floor((new Date().getTime() - gameStartTime.getTime()) / 1000),
    };

    recordGameSession(session);
    onComplete?.(session);
  };

  const getThemeStyles = () => {
    const themes = {
      nature: 'bg-gradient-to-b from-green-400 to-green-600',
      space: 'bg-gradient-to-b from-purple-900 to-indigo-900',
      ocean: 'bg-gradient-to-b from-blue-400 to-blue-600',
      classroom: 'bg-gradient-to-b from-yellow-300 to-orange-400',
    };
    return themes[theme];
  };

  const getStarRating = (): 0 | 1 | 2 | 3 => {
    const percentage = (score / (items.length * getPointsForItem())) * 100;
    if (percentage >= 90) return 3;
    if (percentage >= 70) return 2;
    if (percentage >= 50) return 1;
    return 0;
  };

  const getItemsNotDropped = () => {
    const allDroppedIds = Object.values(droppedItems).flat();
    return items.filter(item => !allDroppedIds.includes(item.id));
  };

  if (isComplete) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${getThemeStyles()}`}>
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <h2 className="text-3xl font-bold text-center mb-6 font-display">
            Great Job! 🎉
          </h2>
          <div className="text-center mb-6">
            <StarRating rating={getStarRating()} size="large" animated />
          </div>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Score:</span>
              <span className="font-bold">{score} points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Items Correct:</span>
              <span className="font-bold">
                {Math.floor(score / getPointsForItem())} / {items.length}
              </span>
            </div>
          </div>
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={() => window.location.reload()}
          >
            Play Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-4 ${getThemeStyles()}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white/90 rounded-2xl p-4 mb-6 shadow-lg">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold font-display">{title}</h1>
            {timeLimit && (
              <div className="text-lg font-semibold">
                Time: {timeRemaining}s
              </div>
            )}
          </div>
          <p className="text-gray-700 mb-2">{instructions}</p>
          <ProgressBar
            value={Object.values(droppedItems).flat().length}
            max={items.length}
            label="Progress"
            color="primary"
          />
        </div>

        {/* Feedback */}
        {feedback && (
          <div className={`mb-4 p-3 rounded-lg animate-bounce-in text-center font-semibold ${
            feedback.type === 'success'
              ? 'bg-success/20 text-success border-2 border-success'
              : 'bg-error/20 text-error border-2 border-error'
          }`}>
            {feedback.message}
          </div>
        )}

        {/* Items to drag */}
        <div className="bg-white/90 rounded-2xl p-4 mb-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-3">Items to Sort:</h2>
          <div className="flex flex-wrap gap-3">
            {getItemsNotDropped().map(item => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item.id)}
                onTouchStart={(e) => handleTouchStart(e, item.id)}
                className={`
                  px-4 py-3 bg-white rounded-xl shadow-md cursor-move
                  hover:shadow-lg hover:scale-105 transition-all
                  border-2 ${draggedItem === item.id ? 'border-primary' : 'border-gray-200'}
                  flex items-center gap-2
                `}
              >
                {item.image && <span className="text-2xl">{item.image}</span>}
                <span className="font-semibold">{item.content}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Drop zones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {zones.map(zone => (
            <div
              key={zone.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, zone.id)}
              onTouchEnd={(e) => handleTouchEnd(e, zone.id)}
              className="bg-white rounded-2xl p-4 shadow-lg min-h-[200px]"
            >
              <h3 className="font-bold text-lg mb-3 text-center">
                {zone.label}
              </h3>
              <div className={`
                border-3 border-dashed border-gray-300 rounded-xl p-4 min-h-[150px]
                ${draggedItem ? 'border-primary bg-primary/5' : ''}
              `}>
                <div className="flex flex-wrap gap-2">
                  {droppedItems[zone.id]?.map(itemId => {
                    const item = items.find(i => i.id === itemId);
                    return item ? (
                      <div
                        key={itemId}
                        draggable
                        onDragStart={(e) => handleDragStart(e, itemId)}
                        className="px-3 py-2 bg-gray-100 rounded-lg cursor-move hover:bg-gray-200 flex items-center gap-2"
                      >
                        {item.image && <span className="text-xl">{item.image}</span>}
                        <span className="text-sm font-medium">{item.content}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit button */}
        {feedbackMode === 'onSubmit' && !submitted && (
          <div className="mt-6 flex justify-center">
            <Button
              variant="primary"
              size="large"
              onClick={handleSubmit}
              disabled={Object.values(droppedItems).flat().length !== items.length}
            >
              Check Answers
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}