/**
 * Multiple Choice Game Engine
 * Reusable component for quiz-style games across all subjects
 */

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StarRating } from '@/components/ui/StarRating';
import type { GameQuestion, GameSession } from '@/lib/types';
import { recordGameSession } from '@/lib/progress';

interface MultipleChoiceProps {
  gameId: string;
  title: string;
  questions: GameQuestion[];
  difficulty?: 'easy' | 'medium' | 'hard';
  timeLimit?: number; // in seconds per question
  theme?: 'space' | 'jungle' | 'ocean' | 'farm';
  onComplete?: (session: GameSession) => void;
  showHints?: boolean;
  shuffleOptions?: boolean;
}

export function MultipleChoice({
  gameId,
  title,
  questions,
  difficulty = 'easy',
  timeLimit,
  theme = 'space',
  onComplete,
  showHints = true,
  shuffleOptions = true,
}: MultipleChoiceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit || 0);
  const [showHint, setShowHint] = useState(false);
  const [gameStartTime] = useState(new Date());
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const question = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  // Shuffle options if enabled
  const getShuffledOptions = useCallback(() => {
    if (!question.options || !shuffleOptions) return question.options || [];
    return [...question.options].sort(() => Math.random() - 0.5);
  }, [question.options, shuffleOptions]);

  const [displayOptions, setDisplayOptions] = useState<string[]>([]);

  useEffect(() => {
    setDisplayOptions(getShuffledOptions());
  }, [getShuffledOptions]);

  // Timer logic
  useEffect(() => {
    if (timeLimit && timeRemaining > 0 && !isAnswered) {
      const timer = setTimeout(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);

      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && timeLimit && !isAnswered) {
      handleAnswer(''); // Time's up - mark as wrong
    }
  }, [timeRemaining, timeLimit, isAnswered]);

  // Reset timer for new question
  useEffect(() => {
    if (timeLimit) {
      setTimeRemaining(timeLimit);
    }
  }, [currentQuestion, timeLimit]);

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const playSound = (type: 'success' | 'error' | 'click' | 'complete') => {
    // Create simple sound effects using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'success') {
      // Happy ascending chime
      oscillator.frequency.value = 523.25; // C5
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);

      // Add second note for richer sound
      setTimeout(() => {
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        osc2.connect(gain2);
        gain2.connect(audioContext.destination);
        osc2.frequency.value = 659.25; // E5
        gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        osc2.start(audioContext.currentTime);
        osc2.stop(audioContext.currentTime + 0.5);
      }, 100);
    } else if (type === 'error') {
      // Gentle descending tone
      oscillator.frequency.value = 329.63; // E4
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } else if (type === 'click') {
      // Quick click sound
      oscillator.frequency.value = 800;
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } else if (type === 'complete') {
      // Celebration melody
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, i) => {
        setTimeout(() => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          osc.connect(gain);
          gain.connect(audioContext.destination);
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.3, audioContext.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
          osc.start(audioContext.currentTime);
          osc.stop(audioContext.currentTime + 0.4);
        }, i * 150);
      });
    }
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    playSound('click');
    setSelectedAnswer(answer);
    setIsAnswered(true);

    const correct = answer === question.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore((prev) => prev + getPointsForQuestion());
      playSound('success');
      // Trigger confetti animation
      triggerConfetti();
    } else {
      playSound('error');
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      completeGame();
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
    }
  };

  const getPointsForQuestion = () => {
    let points = 10;
    if (difficulty === 'medium') points = 15;
    if (difficulty === 'hard') points = 20;
    if (timeLimit && timeRemaining > timeLimit * 0.5) points += 5; // Bonus for fast answer
    return points;
  };

  const completeGame = () => {
    setIsGameComplete(true);
    playSound('complete');
    triggerConfetti();

    const session: GameSession = {
      gameId,
      startTime: gameStartTime,
      endTime: new Date(),
      score,
      maxScore: questions.length * getPointsForQuestion(),
      correctAnswers: score / getPointsForQuestion(),
      totalQuestions: questions.length,
      timeElapsed: Math.floor((new Date().getTime() - gameStartTime.getTime()) / 1000),
    };

    recordGameSession(session);
    onComplete?.(session);
  };

  const playFeedback = (type: 'success' | 'error') => {
    // This would play sound effects or trigger animations
    // For now, just a visual indicator
    if (type === 'success') {
      document.body.classList.add('animate-pulse');
      setTimeout(() => document.body.classList.remove('animate-pulse'), 500);
    }
  };

  const getThemeStyles = () => {
    const themes = {
      space: 'bg-gradient-to-b from-indigo-900 to-purple-900',
      jungle: 'bg-gradient-to-b from-green-700 to-green-900',
      ocean: 'bg-gradient-to-b from-blue-600 to-blue-900',
      farm: 'bg-gradient-to-b from-yellow-600 to-orange-700',
    };
    return themes[theme];
  };

  const getStarRating = (): 0 | 1 | 2 | 3 => {
    const percentage = (score / (questions.length * getPointsForQuestion())) * 100;
    if (percentage >= 90) return 3;
    if (percentage >= 70) return 2;
    if (percentage >= 50) return 1;
    return 0;
  };

  if (isGameComplete) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${getThemeStyles()}`}>
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-bounce-in">
          <h2 className="text-3xl font-bold text-center mb-6 font-display animate-wiggle">
            Great Job! 🎉
          </h2>
          <div className="text-center mb-6 animate-star-burst">
            <StarRating rating={getStarRating()} size="large" animated />
          </div>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Score:</span>
              <span className="font-bold">{score} points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Questions:</span>
              <span className="font-bold">
                {Math.floor(score / getPointsForQuestion())} / {questions.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time:</span>
              <span className="font-bold">
                {Math.floor((new Date().getTime() - gameStartTime.getTime()) / 1000)}s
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
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random()}s`,
              }}
            >
              {['🎉', '⭐', '🎊', '✨', '🌟', '💫'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white/90 rounded-2xl p-4 mb-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold font-display">{title}</h1>
            <div className="text-lg font-semibold">
              Score: {score}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ProgressBar
              value={currentQuestion + (isAnswered ? 1 : 0)}
              max={questions.length}
              label="Progress"
              color="primary"
            />
            {timeLimit && (
              <div className="text-sm font-semibold">
                Time: {timeRemaining}s
              </div>
            )}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          {/* Question */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">
              Question {currentQuestion + 1} of {questions.length}
            </h2>
            <p className="text-2xl font-bold">{question.question}</p>

            {/* Image/Emoji Display - Large and centered for visual learning */}
            {question.image && (
              <div className="mt-6 mb-6 flex justify-center items-center">
                <div className="text-7xl md:text-8xl leading-relaxed tracking-wider p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-bounce-gentle cursor-pointer">
                  {question.image}
                </div>
              </div>
            )}

            {/* Media if present */}
            {question.media && question.media.type === 'image' && (
              <img
                src={question.media.url}
                alt="Question"
                className="mt-4 rounded-lg max-w-full h-auto"
              />
            )}

            {/* Hint */}
            {showHints && question.hint && !isAnswered && (
              <div className="mt-4">
                {!showHint ? (
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => setShowHint(true)}
                  >
                    💡 Show Hint
                  </Button>
                ) : (
                  <div className="p-3 bg-info/10 border-2 border-info/30 rounded-lg">
                    <p className="text-sm">{question.hint}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {displayOptions.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === question.correctAnswer;
              const showCorrect = isAnswered && isCorrectOption;
              const showWrong = isAnswered && isSelected && !isCorrectOption;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={isAnswered}
                  className={`
                    p-4 rounded-xl text-lg font-semibold transition-all duration-300
                    ${!isAnswered ? 'hover:scale-105 hover:shadow-lg' : ''}
                    ${
                      showCorrect
                        ? 'bg-success text-white ring-4 ring-success/30'
                        : showWrong
                        ? 'bg-error text-white ring-4 ring-error/30'
                        : isSelected
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }
                    ${!isAnswered ? 'cursor-pointer' : 'cursor-not-allowed'}
                  `}
                >
                  {option}
                  {showCorrect && ' ✓'}
                  {showWrong && ' ✗'}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {isAnswered && (
            <div
              className={`
                p-4 rounded-xl mb-6 animate-bounce-in
                ${isCorrect ? 'bg-success/10 border-2 border-success animate-pulse-glow' : 'bg-error/10 border-2 border-error animate-shake'}
              `}
            >
              <p className={`font-bold text-lg ${isCorrect ? 'text-success' : 'text-error'}`}>
                {isCorrect ? '🎉 Correct!' : '😔 Not quite!'}
              </p>
              {question.explanation && (
                <p className="mt-2 text-sm">{question.explanation}</p>
              )}
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <Button
              variant="primary"
              size="large"
              fullWidth
              onClick={handleNext}
            >
              {isLastQuestion ? 'Finish Game' : 'Next Question'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}