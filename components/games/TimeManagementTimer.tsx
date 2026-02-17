/**
 * Time Management Timer Game
 * ADHD-Friendly Design:
 * - Builds time awareness (ADHD kids are "time blind")
 * - Visual countdown timer
 * - Beat the clock challenges
 * - Immediate feedback
 * - 3-5 minute total sessions
 */

'use client';

import { useCallback } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

interface Task {
  name: string;
  description: string;
  timeLimit: number; // seconds
  targetCount: number;
  emoji: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const TASKS: Task[] = [
  { name: 'Quick Clicks', description: 'Click 5 circles', timeLimit: 10, targetCount: 5, emoji: '🎯', difficulty: 'easy' },
  { name: 'Color Hunt', description: 'Click all green items', timeLimit: 15, targetCount: 8, emoji: '🟢', difficulty: 'easy' },
  { name: 'Fast Finder', description: 'Find 10 stars', timeLimit: 20, targetCount: 10, emoji: '⭐', difficulty: 'medium' },
  { name: 'Speed Sort', description: 'Click items in order', timeLimit: 25, targetCount: 6, emoji: '🔢', difficulty: 'medium' },
  { name: 'Quick Match', description: 'Match 4 pairs', timeLimit: 30, targetCount: 4, emoji: '🎴', difficulty: 'hard' },
];

class TimeManagementScene extends Phaser.Scene {
  private score: number = 0;
  private round: number = 0;
  private totalRounds: number = 5;
  private currentTask?: Task;
  private timeRemaining: number = 0;
  private timerEvent?: Phaser.Time.TimerEvent;
  private itemsCollected: number = 0;
  private gameStartTime: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private roundText?: Phaser.GameObjects.Text;
  private taskText?: Phaser.GameObjects.Text;
  private timerText?: Phaser.GameObjects.Text;
  private timerBar?: Phaser.GameObjects.Rectangle;
  private timerBarBg?: Phaser.GameObjects.Rectangle;
  private progressText?: Phaser.GameObjects.Text;

  private clickableItems: Phaser.GameObjects.GameObject[] = [];

  constructor() {
    super({ key: 'TimeManagementScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.gameStartTime = Date.now();

    // ADHD Design: Clean, uncluttered background
    this.cameras.main.setBackgroundColor('#e0f2fe');

    // Title
    const title = this.add.text(400, 30, 'Time Management Challenge', {
      fontSize: '32px',
      color: '#0c4a6e',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5, 0);

    // Stats - Top bar
    this.scoreText = this.add.text(50, 30, 'Score: 0', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.roundText = this.add.text(700, 30, 'Round: 1/5', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Timer display - Large and visible (ADHD: external time visualization)
    this.timerText = this.add.text(400, 100, '⏱️ 0s', {
      fontSize: '48px',
      color: '#0ea5e9',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.timerText.setOrigin(0.5);

    // Timer bar (visual countdown)
    this.timerBarBg = this.add.rectangle(400, 160, 600, 30, 0xbfdbfe, 1);
    this.timerBarBg.setStrokeStyle(3, 0x0284c7);

    this.timerBar = this.add.rectangle(400, 160, 600, 30, 0x0ea5e9, 1);

    // Task description
    this.taskText = this.add.text(400, 210, '', {
      fontSize: '28px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center'
    });
    this.taskText.setOrigin(0.5);

    // Progress tracker
    this.progressText = this.add.text(400, 250, '', {
      fontSize: '24px',
      color: '#64748b',
      fontFamily: 'Arial, sans-serif',
      align: 'center'
    });
    this.progressText.setOrigin(0.5);

    // Start first round
    this.time.delayedCall(1000, () => this.startRound());
  }

  startRound() {
    this.round++;

    if (this.round > this.totalRounds) {
      this.gameComplete();
      return;
    }

    // Select a random task
    this.currentTask = TASKS[Phaser.Math.Between(0, TASKS.length - 1)];
    this.timeRemaining = this.currentTask.timeLimit;
    this.itemsCollected = 0;

    // Update UI
    if (this.roundText) {
      this.roundText.setText(`Round: ${this.round}/${this.totalRounds}`);
    }

    if (this.taskText) {
      this.taskText.setText(`${this.currentTask.emoji} ${this.currentTask.description}`);
    }

    this.updateProgress();

    // Clear previous items
    this.clickableItems.forEach(item => item.destroy());
    this.clickableItems = [];

    // Create new challenge items
    this.createTaskItems();

    // Start countdown timer
    this.startTimer();
  }

  createTaskItems() {
    if (!this.currentTask) return;

    const { targetCount, emoji } = this.currentTask;

    // Create clickable items scattered around the screen
    for (let i = 0; i < targetCount; i++) {
      const x = Phaser.Math.Between(100, 700);
      const y = Phaser.Math.Between(300, 550);

      // Item emoji
      const item = this.add.text(x, y, emoji, {
        fontSize: '48px'
      });
      item.setOrigin(0.5);
      item.setInteractive({ useHandCursor: true });

      // Click handler
      item.on('pointerdown', () => this.onItemClick(item));

      // Hover effect
      item.on('pointerover', () => {
        item.setScale(1.2);
      });

      item.on('pointerout', () => {
        item.setScale(1);
      });

      // Pulse animation to make items noticeable
      this.tweens.add({
        targets: item,
        scale: 1.1,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });

      this.clickableItems.push(item);
    }

    // For "in order" task, number the items
    if (this.currentTask.name === 'Speed Sort') {
      this.clickableItems.forEach((item, index) => {
        const text = item as Phaser.GameObjects.Text;
        text.setText((index + 1).toString());
      });
    }
  }

  onItemClick(item: Phaser.GameObjects.GameObject) {
    if (!this.currentTask) return;

    this.itemsCollected++;

    // Visual feedback
    const itemText = item as Phaser.GameObjects.Text;

    // Check mark animation
    itemText.setText('✅');

    this.tweens.add({
      targets: item,
      alpha: 0,
      scale: 1.5,
      duration: 300,
      onComplete: () => item.destroy()
    });

    // Immediate audio/visual feedback
    this.createSparkle(itemText.x, itemText.y);

    this.updateProgress();

    // Check if task complete
    if (this.itemsCollected >= this.currentTask.targetCount) {
      this.taskComplete();
    }
  }

  startTimer() {
    if (!this.currentTask) return;

    // Update timer every 100ms for smooth visual feedback
    this.timerEvent = this.time.addEvent({
      delay: 100,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });
  }

  updateTimer() {
    if (!this.currentTask) return;

    this.timeRemaining -= 0.1;

    // Update timer text
    const seconds = Math.max(0, Math.ceil(this.timeRemaining));
    if (this.timerText) {
      this.timerText.setText(`⏱️ ${seconds}s`);

      // Color code timer (ADHD: visual urgency cues)
      if (this.timeRemaining <= 5) {
        this.timerText.setColor('#dc2626'); // Red when urgent
      } else if (this.timeRemaining <= 10) {
        this.timerText.setColor('#f59e0b'); // Yellow when getting close
      } else {
        this.timerText.setColor('#0ea5e9'); // Blue when plenty of time
      }
    }

    // Update timer bar
    if (this.timerBar && this.currentTask) {
      const percentage = this.timeRemaining / this.currentTask.timeLimit;
      this.timerBar.width = 600 * percentage;

      // Color code bar
      if (percentage <= 0.25) {
        this.timerBar.setFillStyle(0xdc2626); // Red
      } else if (percentage <= 0.5) {
        this.timerBar.setFillStyle(0xf59e0b); // Yellow
      } else {
        this.timerBar.setFillStyle(0x0ea5e9); // Blue
      }
    }

    // Time's up!
    if (this.timeRemaining <= 0) {
      this.timeUp();
    }
  }

  updateProgress() {
    if (!this.currentTask || !this.progressText) return;

    this.progressText.setText(`Progress: ${this.itemsCollected}/${this.currentTask.targetCount}`);
  }

  taskComplete() {
    if (this.timerEvent) {
      this.timerEvent.remove();
    }

    // Calculate bonus based on time remaining
    const timeBonus = Math.floor(this.timeRemaining * 10);
    const basePoints = 100;
    const totalPoints = basePoints + timeBonus;

    this.score += totalPoints;

    // ADHD: Celebration!
    this.showFeedback(`✅ Complete!\n+${totalPoints} points\n(+${timeBonus} time bonus)`, '#059669');
    this.createCelebrationParticles(400, 300);

    this.updateScore();

    // Next round
    this.time.delayedCall(2000, () => this.startRound());
  }

  timeUp() {
    if (this.timerEvent) {
      this.timerEvent.remove();
    }

    // Task failed - but ADHD design: no harsh penalty
    this.showFeedback('⏰ Time\'s Up!\nKeep trying!', '#f59e0b');
    this.cameras.main.shake(200, 0.003);

    // Small points for effort
    this.score += 25;
    this.updateScore();

    // Next round
    this.time.delayedCall(2000, () => this.startRound());
  }

  createSparkle(x: number, y: number) {
    const sparkle = this.add.circle(x, y, 8, 0xfbbf24);

    this.tweens.add({
      targets: sparkle,
      alpha: 0,
      scale: 2,
      duration: 400,
      ease: 'Cubic.easeOut',
      onComplete: () => sparkle.destroy()
    });
  }

  createCelebrationParticles(x: number, y: number) {
    const colors = [0xfbbf24, 0xf59e0b, 0x10b981, 0x3b82f6, 0x8b5cf6];

    for (let i = 0; i < 20; i++) {
      const particle = this.add.circle(x, y, 6, colors[i % colors.length]);

      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-100, 100),
        y: y + Phaser.Math.Between(-100, 100),
        alpha: 0,
        duration: 800,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
      });
    }
  }

  showFeedback(text: string, color: string) {
    const feedback = this.add.text(400, 350, text, {
      fontSize: '32px',
      color: color,
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 15 }
    });
    feedback.setOrigin(0.5);

    // Fade out
    this.tweens.add({
      targets: feedback,
      alpha: 0,
      y: 320,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => feedback.destroy()
    });
  }

  updateScore() {
    if (this.scoreText) {
      this.scoreText.setText(`Score: ${this.score}`);
    }
  }

  gameComplete() {
    const totalTime = Math.floor((Date.now() - this.gameStartTime) / 1000);

    // Clear timer
    if (this.timerEvent) {
      this.timerEvent.remove();
    }

    // Darken background
    const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);

    // Victory title
    const title = this.add.text(400, 150, '🎉 All Tasks Complete! 🎉', {
      fontSize: '42px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);

    // Stats
    const stats = this.add.text(400, 260,
      `Final Score: ${this.score}\nRounds Completed: ${this.totalRounds}\nTotal Time: ${totalTime}s\n\nTime Awareness Practice: ${this.totalRounds} tasks!`,
      {
        fontSize: '24px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        align: 'center',
        lineSpacing: 10
      }
    );
    stats.setOrigin(0.5);

    // Encouragement
    let encouragement = '';
    if (this.score >= 600) {
      encouragement = '⭐ Excellent time management! ⭐';
    } else if (this.score >= 400) {
      encouragement = '👍 Great job beating the clock! 👍';
    } else {
      encouragement = '💪 You are learning time awareness! 💪';
    }

    const encouragementText = this.add.text(400, 400, encouragement, {
      fontSize: '20px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    encouragementText.setOrigin(0.5);

    // Play Again button
    const playAgain = this.add.text(400, 470, 'Play Again', {
      fontSize: '28px',
      color: '#3b82f6',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      backgroundColor: '#ffffff',
      padding: { x: 30, y: 12 }
    });
    playAgain.setOrigin(0.5);
    playAgain.setInteractive({ useHandCursor: true });

    playAgain.on('pointerdown', () => {
      this.scene.restart();
    });

    playAgain.on('pointerover', () => {
      playAgain.setScale(1.1);
    });

    playAgain.on('pointerout', () => {
      playAgain.setScale(1);
    });
  }
}

export function TimeManagementTimer() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#e0f2fe',
    scene: [TimeManagementScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Time Management Timer game ready!');
  }, []);

  return (
    <div className="time-management-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">⏱️ About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Time Management & Time Awareness</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Builds time awareness (ADHD kids are "time blind")</li>
            <li>Externalizes time with visual countdown</li>
            <li>Immediate feedback on task completion</li>
            <li>Practices working within time limits</li>
            <li>Celebrates speed and efficiency</li>
            <li>Short rounds prevent overwhelming</li>
          </ul>
          <p className="mt-4 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
            <strong>💡 ADHD Tip:</strong> ADHD brains struggle with "time blindness" - they can't feel time passing. This game makes time VISIBLE with the countdown bar and timer!
          </p>
        </div>
      </div>
    </div>
  );
}
