/**
 * Focus Training Game
 * ADHD-Friendly Design:
 * - Builds selective attention and focus
 * - Filter out distractors
 * - Find specific targets among clutter
 * - 3-5 minute sessions
 * - Immediate feedback on accuracy
 */

'use client';

import { useCallback } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

interface FocusLevel {
  name: string;
  targetEmoji: string;
  targetName: string;
  targetCount: number;
  distractorCount: number;
  timeLimit: number;
}

const FOCUS_LEVELS: FocusLevel[] = [
  { name: 'Warm Up', targetEmoji: '⭐', targetName: 'Stars', targetCount: 5, distractorCount: 10, timeLimit: 15 },
  { name: 'Getting Harder', targetEmoji: '🍎', targetName: 'Apples', targetCount: 6, distractorCount: 15, timeLimit: 20 },
  { name: 'Need Focus!', targetEmoji: '🎯', targetName: 'Targets', targetCount: 7, distractorCount: 20, timeLimit: 25 },
  { name: 'Expert Level', targetEmoji: '💎', targetName: 'Diamonds', targetCount: 8, distractorCount: 25, timeLimit: 30 },
  { name: 'Master Focus', targetEmoji: '🏆', targetName: 'Trophies', targetCount: 10, distractorCount: 30, timeLimit: 35 },
];

const DISTRACTOR_EMOJIS = ['🌟', '🍊', '🍌', '🍇', '🍓', '🥝', '🍒', '🍑', '🥥', '🥭', '🔵', '🟢', '🟡', '🟣', '🟠'];

class FocusTrainingScene extends Phaser.Scene {
  private score: number = 0;
  private round: number = 0;
  private totalRounds: number = 5;
  private currentLevel?: FocusLevel;
  private targetsFound: number = 0;
  private timeRemaining: number = 0;
  private timerEvent?: Phaser.Time.TimerEvent;
  private gameStartTime: number = 0;
  private accuracy: number = 100;
  private wrongClicks: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private roundText?: Phaser.GameObjects.Text;
  private levelText?: Phaser.GameObjects.Text;
  private targetDisplay?: Phaser.GameObjects.Text;
  private progressText?: Phaser.GameObjects.Text;
  private timerText?: Phaser.GameObjects.Text;
  private timerBar?: Phaser.GameObjects.Rectangle;
  private timerBarBg?: Phaser.GameObjects.Rectangle;
  private accuracyText?: Phaser.GameObjects.Text;

  private items: Phaser.GameObjects.GameObject[] = [];

  constructor() {
    super({ key: 'FocusTrainingScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.gameStartTime = Date.now();

    // ADHD Design: Calm, focused background
    this.cameras.main.setBackgroundColor('#e0f2fe');

    // Title
    const title = this.add.text(400, 30, 'Focus Training', {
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

    this.accuracyText = this.add.text(700, 55, 'Accuracy: 100%', {
      fontSize: '16px',
      color: '#059669',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Level name
    this.levelText = this.add.text(400, 75, '', {
      fontSize: '22px',
      color: '#0c4a6e',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.levelText.setOrigin(0.5);

    // Target display - Large and clear (ADHD: clear visual goal)
    this.targetDisplay = this.add.text(400, 120, '', {
      fontSize: '48px'
    });
    this.targetDisplay.setOrigin(0.5);

    const findText = this.add.text(400, 165, 'Click all the targets!', {
      fontSize: '18px',
      color: '#64748b',
      fontFamily: 'Arial, sans-serif'
    });
    findText.setOrigin(0.5);

    // Progress tracker
    this.progressText = this.add.text(400, 195, '', {
      fontSize: '24px',
      color: '#0ea5e9',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.progressText.setOrigin(0.5);

    // Timer bar
    this.timerBarBg = this.add.rectangle(400, 225, 600, 25, 0xbfdbfe, 1);
    this.timerBarBg.setStrokeStyle(3, 0x0284c7);

    this.timerBar = this.add.rectangle(400, 225, 600, 25, 0x0ea5e9, 1);

    this.timerText = this.add.text(400, 225, '', {
      fontSize: '16px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.timerText.setOrigin(0.5);

    // Start first round
    this.time.delayedCall(1000, () => this.startRound());
  }

  startRound() {
    this.round++;

    if (this.round > this.totalRounds) {
      this.gameComplete();
      return;
    }

    // Select level
    const levelIndex = Math.min(this.round - 1, FOCUS_LEVELS.length - 1);
    this.currentLevel = FOCUS_LEVELS[levelIndex];
    this.targetsFound = 0;
    this.timeRemaining = this.currentLevel.timeLimit;
    this.wrongClicks = 0;
    this.accuracy = 100;

    // Update UI
    if (this.roundText) {
      this.roundText.setText(`Round: ${this.round}/${this.totalRounds}`);
    }

    if (this.levelText) {
      this.levelText.setText(this.currentLevel.name);
    }

    if (this.targetDisplay) {
      this.targetDisplay.setText(`${this.currentLevel.targetEmoji} Find: ${this.currentLevel.targetName}`);
    }

    this.updateProgress();
    this.updateAccuracy();

    // Clear previous items
    this.items.forEach(item => item.destroy());
    this.items = [];

    // Create items field
    this.createItemsField();

    // Start timer
    this.startTimer();
  }

  createItemsField() {
    if (!this.currentLevel) return;

    const { targetEmoji, targetCount, distractorCount } = this.currentLevel;

    // Create array of all items (targets + distractors)
    const allItems: Array<{ emoji: string; isTarget: boolean }> = [];

    // Add targets
    for (let i = 0; i < targetCount; i++) {
      allItems.push({ emoji: targetEmoji, isTarget: true });
    }

    // Add distractors
    for (let i = 0; i < distractorCount; i++) {
      const randomDistractor = DISTRACTOR_EMOJIS[Phaser.Math.Between(0, DISTRACTOR_EMOJIS.length - 1)];
      allItems.push({ emoji: randomDistractor, isTarget: false });
    }

    // Shuffle
    Phaser.Utils.Array.Shuffle(allItems);

    // Place items in grid with some randomness
    const cols = 10;
    const rows = Math.ceil(allItems.length / cols);
    const cellWidth = 70;
    const cellHeight = 60;
    const startX = (800 - cols * cellWidth) / 2;
    const startY = 260;

    allItems.forEach((item, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;

      // Add some random offset for less rigid grid
      const randomOffsetX = Phaser.Math.Between(-10, 10);
      const randomOffsetY = Phaser.Math.Between(-5, 5);

      const x = startX + col * cellWidth + cellWidth / 2 + randomOffsetX;
      const y = startY + row * cellHeight + cellHeight / 2 + randomOffsetY;

      // Item emoji
      const itemText = this.add.text(x, y, item.emoji, {
        fontSize: '36px'
      });
      itemText.setOrigin(0.5);
      itemText.setInteractive({ useHandCursor: true });
      itemText.setData('isTarget', item.isTarget);
      itemText.setData('clicked', false);

      // Click handler
      itemText.on('pointerdown', () => this.onItemClick(itemText, item.isTarget));

      // Hover effect (ADHD: immediate visual feedback)
      itemText.on('pointerover', () => {
        if (!itemText.getData('clicked')) {
          itemText.setScale(1.2);
        }
      });

      itemText.on('pointerout', () => {
        if (!itemText.getData('clicked')) {
          itemText.setScale(1);
        }
      });

      this.items.push(itemText);
    });
  }

  onItemClick(item: Phaser.GameObjects.Text, isTarget: boolean) {
    if (item.getData('clicked')) return;

    item.setData('clicked', true);

    if (isTarget) {
      // CORRECT! Found a target
      this.targetsFound++;

      // Visual feedback - checkmark
      item.setText('✅');

      // Celebration
      this.createSparkle(item.x, item.y, 0x10b981);

      // Update progress
      this.updateProgress();

      // Check if all targets found
      if (this.targetsFound >= this.currentLevel!.targetCount) {
        this.levelComplete();
      }
    } else {
      // WRONG! Clicked a distractor
      this.wrongClicks++;

      // Visual feedback - X
      item.setText('❌');
      item.setTint(0xff0000);

      // Shake camera slightly
      this.cameras.main.shake(100, 0.002);

      // Update accuracy
      this.updateAccuracy();
    }
  }

  startTimer() {
    if (!this.currentLevel) return;

    this.timerEvent = this.time.addEvent({
      delay: 100,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });
  }

  updateTimer() {
    if (!this.currentLevel) return;

    this.timeRemaining -= 0.1;

    // Update timer bar
    if (this.timerBar && this.timerText) {
      const percentage = this.timeRemaining / this.currentLevel.timeLimit;
      this.timerBar.width = 600 * percentage;

      // Color code
      if (percentage <= 0.25) {
        this.timerBar.setFillStyle(0xdc2626);
      } else if (percentage <= 0.5) {
        this.timerBar.setFillStyle(0xf59e0b);
      } else {
        this.timerBar.setFillStyle(0x0ea5e9);
      }

      const seconds = Math.max(0, Math.ceil(this.timeRemaining));
      this.timerText.setText(`${seconds}s`);
    }

    // Time's up
    if (this.timeRemaining <= 0) {
      this.timeUp();
    }
  }

  updateProgress() {
    if (!this.currentLevel || !this.progressText) return;

    this.progressText.setText(`Found: ${this.targetsFound}/${this.currentLevel.targetCount}`);
  }

  updateAccuracy() {
    const totalClicks = this.targetsFound + this.wrongClicks;
    if (totalClicks > 0) {
      this.accuracy = Math.round((this.targetsFound / totalClicks) * 100);
    }

    if (this.accuracyText) {
      this.accuracyText.setText(`Accuracy: ${this.accuracy}%`);

      // Color code accuracy
      if (this.accuracy >= 90) {
        this.accuracyText.setColor('#059669'); // Green
      } else if (this.accuracy >= 70) {
        this.accuracyText.setColor('#f59e0b'); // Yellow
      } else {
        this.accuracyText.setColor('#dc2626'); // Red
      }
    }
  }

  levelComplete() {
    if (this.timerEvent) {
      this.timerEvent.remove();
    }

    // Calculate score
    const basePoints = 100;
    const timeBonus = Math.floor(this.timeRemaining * 5);
    const accuracyBonus = this.accuracy >= 90 ? 50 : this.accuracy >= 70 ? 25 : 0;
    const totalPoints = basePoints + timeBonus + accuracyBonus;

    this.score += totalPoints;

    // ADHD: Celebration!
    this.showFeedback(
      `🎯 Found All Targets!\n+${totalPoints} points\n(${this.accuracy}% accuracy)`,
      '#059669'
    );
    this.createCelebrationParticles(400, 350);

    this.updateScore();

    // Next round
    this.time.delayedCall(2500, () => this.startRound());
  }

  timeUp() {
    if (this.timerEvent) {
      this.timerEvent.remove();
    }

    // Partial credit for what they found
    const partialPoints = this.targetsFound * 10;
    this.score += partialPoints;

    this.showFeedback(
      `⏰ Time's Up!\nFound ${this.targetsFound}/${this.currentLevel!.targetCount}\n+${partialPoints} points`,
      '#f59e0b'
    );

    this.updateScore();

    // Next round
    this.time.delayedCall(2000, () => this.startRound());
  }

  createSparkle(x: number, y: number, color: number) {
    const sparkle = this.add.circle(x, y, 10, color);

    this.tweens.add({
      targets: sparkle,
      alpha: 0,
      scale: 2.5,
      duration: 500,
      ease: 'Cubic.easeOut',
      onComplete: () => sparkle.destroy()
    });
  }

  createCelebrationParticles(x: number, y: number) {
    const colors = [0xfbbf24, 0xf59e0b, 0x10b981, 0x3b82f6, 0x8b5cf6];

    for (let i = 0; i < 30; i++) {
      const particle = this.add.circle(x, y, 7, colors[i % colors.length]);

      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-150, 150),
        y: y + Phaser.Math.Between(-150, 150),
        alpha: 0,
        duration: 1000,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
      });
    }
  }

  showFeedback(text: string, color: string) {
    const feedback = this.add.text(400, 350, text, {
      fontSize: '28px',
      color: color,
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 15 }
    });
    feedback.setOrigin(0.5);
    feedback.setDepth(100);

    // Fade out
    this.tweens.add({
      targets: feedback,
      alpha: 0,
      y: 320,
      duration: 2000,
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
    overlay.setDepth(99);

    // Victory title
    const title = this.add.text(400, 140, '🎯 Focus Master! 🎯', {
      fontSize: '42px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);
    title.setDepth(100);

    // Stats
    const stats = this.add.text(400, 250,
      `Final Score: ${this.score}\nRounds Completed: ${this.totalRounds}\nTotal Time: ${totalTime}s\n\nFocus & Attention Practice: Complete!`,
      {
        fontSize: '22px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        align: 'center',
        lineSpacing: 10
      }
    );
    stats.setOrigin(0.5);
    stats.setDepth(100);

    // Encouragement
    let encouragement = '';
    if (this.score >= 800) {
      encouragement = '⭐ Incredible focus skills! ⭐';
    } else if (this.score >= 500) {
      encouragement = '👍 Great selective attention! 👍';
    } else {
      encouragement = '💪 You are building focus! 💪';
    }

    const encouragementText = this.add.text(400, 390, encouragement, {
      fontSize: '20px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    encouragementText.setOrigin(0.5);
    encouragementText.setDepth(100);

    // Play Again button
    const playAgain = this.add.text(400, 460, 'Play Again', {
      fontSize: '28px',
      color: '#3b82f6',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      backgroundColor: '#ffffff',
      padding: { x: 30, y: 12 }
    });
    playAgain.setOrigin(0.5);
    playAgain.setInteractive({ useHandCursor: true });
    playAgain.setDepth(100);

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

export function FocusTraining() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#e0f2fe',
    scene: [FocusTrainingScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Focus Training game ready!');
  }, []);

  return (
    <div className="focus-training-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">🎯 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Selective Attention & Focus</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Builds selective attention (filtering distractors)</li>
            <li>Practices sustained focus over time</li>
            <li>Immediate feedback on accuracy</li>
            <li>Progressive difficulty increases challenge</li>
            <li>Rewards accurate clicking (not random tapping)</li>
            <li>Visual search strengthens attention control</li>
          </ul>
          <p className="mt-4 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
            <strong>💡 ADHD Tip:</strong> This game teaches the critical skill of &quot;ignoring distractors&quot; - ADHD kids struggle to filter out irrelevant information. Practice helps!
          </p>
        </div>
      </div>
    </div>
  );
}
