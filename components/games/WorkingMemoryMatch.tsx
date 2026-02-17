/**
 * Working Memory Match Game
 * ADHD-Friendly Design:
 * - 3-5 minute sessions
 * - Immediate feedback every 30-60 seconds
 * - Clear visual goals
 * - Celebration animations
 * - Progressive difficulty
 */

'use client';

import { useCallback, useState, useEffect } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

// Game state tracking
interface GameStats {
  matches: number;
  attempts: number;
  timeElapsed: number;
  level: number;
  streak: number;
}

class WorkingMemoryScene extends Phaser.Scene {
  private cards: Phaser.GameObjects.Rectangle[] = [];
  private cardValues: number[] = [];
  private flippedCards: number[] = [];
  private matchedPairs: number = 0;
  private totalPairs: number = 0;
  private attempts: number = 0;
  private streak: number = 0;
  private startTime: number = 0;
  private scoreText?: Phaser.GameObjects.Text;
  private timerText?: Phaser.GameObjects.Text;
  private streakText?: Phaser.GameObjects.Text;
  private level: number = 1;

  // ADHD-friendly sounds and particles
  private matchSound?: Phaser.Sound.BaseSound;
  private flipSound?: Phaser.Sound.BaseSound;
  private celebrationSound?: Phaser.Sound.BaseSound;

  constructor() {
    super({ key: 'WorkingMemoryScene' });
  }

  preload() {
    // We'll use simple graphics instead of loading images for now
    // This makes the game load instantly
  }

  create() {
    this.startTime = Date.now();

    // ADHD Design: Clear, simple background
    this.cameras.main.setBackgroundColor('#f0f9ff');

    // Title
    const title = this.add.text(400, 30, 'Working Memory Match', {
      fontSize: '32px',
      color: '#1e40af',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5, 0);

    // Instructions - ADHD friendly: short and clear
    const instructions = this.add.text(400, 75, 'Match the pairs! Click cards to flip them.', {
      fontSize: '18px',
      color: '#64748b',
      fontFamily: 'Arial, sans-serif'
    });
    instructions.setOrigin(0.5, 0);

    // Stats display
    this.scoreText = this.add.text(50, 120, 'Matches: 0', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.timerText = this.add.text(650, 120, 'Time: 0s', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.streakText = this.add.text(350, 120, '🔥 Streak: 0', {
      fontSize: '20px',
      color: '#ea580c',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Create the card grid
    this.createCards();

    // Update timer every second
    this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });
  }

  createCards() {
    // ADHD Design: Start with 6 pairs (12 cards) - not overwhelming
    // Can increase difficulty later
    this.totalPairs = 6;
    const totalCards = this.totalPairs * 2;

    // Create card values (pairs)
    const values: number[] = [];
    for (let i = 0; i < this.totalPairs; i++) {
      values.push(i, i);
    }

    // Shuffle the values
    this.cardValues = Phaser.Utils.Array.Shuffle(values);

    // Grid layout - 4 columns
    const cols = 4;
    const rows = Math.ceil(totalCards / cols);
    const cardWidth = 100;
    const cardHeight = 120;
    const spacing = 20;
    const startX = 400 - ((cols * cardWidth + (cols - 1) * spacing) / 2);
    const startY = 180;

    // Create card objects
    for (let i = 0; i < totalCards; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const x = startX + col * (cardWidth + spacing) + cardWidth / 2;
      const y = startY + row * (cardHeight + spacing) + cardHeight / 2;

      // Card background
      const card = this.add.rectangle(x, y, cardWidth, cardHeight, 0x3b82f6, 1);
      card.setStrokeStyle(4, 0x1e40af);
      card.setInteractive({ useHandCursor: true });
      card.setData('index', i);
      card.setData('value', this.cardValues[i]);
      card.setData('flipped', false);
      card.setData('matched', false);

      // Question mark on card back
      const questionMark = this.add.text(x, y, '?', {
        fontSize: '48px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold'
      });
      questionMark.setOrigin(0.5);
      card.setData('backText', questionMark);

      // Card front (emoji representing value)
      const emojis = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉', '🍒', '🍑'];
      const frontEmoji = this.add.text(x, y, emojis[this.cardValues[i]], {
        fontSize: '56px'
      });
      frontEmoji.setOrigin(0.5);
      frontEmoji.setVisible(false);
      card.setData('frontText', frontEmoji);

      // Click handler
      card.on('pointerdown', () => this.onCardClick(card));

      // Hover effect - ADHD: immediate visual feedback
      card.on('pointerover', () => {
        if (!card.getData('matched') && !card.getData('flipped')) {
          card.setFillStyle(0x60a5fa);
        }
      });

      card.on('pointerout', () => {
        if (!card.getData('matched') && !card.getData('flipped')) {
          card.setFillStyle(0x3b82f6);
        }
      });

      this.cards.push(card);
    }
  }

  onCardClick(card: Phaser.GameObjects.Rectangle) {
    // Can't click if already flipped or matched
    if (card.getData('flipped') || card.getData('matched')) return;

    // Can't flip more than 2 cards at once
    if (this.flippedCards.length >= 2) return;

    // Flip the card
    this.flipCard(card, true);
    this.flippedCards.push(card.getData('index'));

    // ADHD: Immediate audio feedback
    // this.sound.play('flip'); // Would add sound here

    // Check for match when 2 cards are flipped
    if (this.flippedCards.length === 2) {
      this.attempts++;
      this.time.delayedCall(800, () => this.checkMatch());
    }
  }

  flipCard(card: Phaser.GameObjects.Rectangle, faceUp: boolean) {
    card.setData('flipped', faceUp);

    const backText = card.getData('backText') as Phaser.GameObjects.Text;
    const frontText = card.getData('frontText') as Phaser.GameObjects.Text;

    if (faceUp) {
      // Show front (emoji)
      backText.setVisible(false);
      frontText.setVisible(true);
      card.setFillStyle(0xfef3c7);
    } else {
      // Show back (question mark)
      backText.setVisible(true);
      frontText.setVisible(false);
      card.setFillStyle(0x3b82f6);
    }
  }

  checkMatch() {
    const card1Index = this.flippedCards[0];
    const card2Index = this.flippedCards[1];
    const card1 = this.cards[card1Index];
    const card2 = this.cards[card2Index];

    const value1 = card1.getData('value');
    const value2 = card2.getData('value');

    if (value1 === value2) {
      // MATCH!
      this.handleMatch(card1, card2);
    } else {
      // No match - flip back
      this.handleNoMatch(card1, card2);
    }

    this.flippedCards = [];
  }

  handleMatch(card1: Phaser.GameObjects.Rectangle, card2: Phaser.GameObjects.Rectangle) {
    this.matchedPairs++;
    this.streak++;

    card1.setData('matched', true);
    card2.setData('matched', true);

    // ADHD: Immediate celebration!
    card1.setFillStyle(0x22c55e);
    card2.setFillStyle(0x22c55e);

    // Particle effect celebration
    this.createCelebrationParticles(card1.x, card1.y);
    this.createCelebrationParticles(card2.x, card2.y);

    // Show encouragement text
    this.showEncouragement();

    // Update score
    this.updateScore();

    // Check if game is complete
    if (this.matchedPairs === this.totalPairs) {
      this.time.delayedCall(1000, () => this.gameComplete());
    }
  }

  handleNoMatch(card1: Phaser.GameObjects.Rectangle, card2: Phaser.GameObjects.Rectangle) {
    // Reset streak on miss
    this.streak = 0;

    // Flip cards back
    this.flipCard(card1, false);
    this.flipCard(card2, false);

    this.updateScore();
  }

  createCelebrationParticles(x: number, y: number) {
    // Create simple particle effect for celebration
    const colors = [0xfbbf24, 0xf59e0b, 0xef4444, 0x3b82f6, 0x8b5cf6];

    for (let i = 0; i < 10; i++) {
      const particle = this.add.circle(x, y, 5, colors[i % colors.length]);

      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-60, 60),
        y: y + Phaser.Math.Between(-60, 60),
        alpha: 0,
        duration: 600,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
      });
    }
  }

  showEncouragement() {
    const encouragements = [
      'Great Match! 🎉',
      'Awesome! 🌟',
      'Perfect! ⭐',
      'You Got It! 🎯',
      'Excellent! 💫',
      'Amazing! 🚀'
    ];

    const text = encouragements[Phaser.Math.Between(0, encouragements.length - 1)];

    const encouragement = this.add.text(400, 350, text, {
      fontSize: '36px',
      color: '#059669',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    encouragement.setOrigin(0.5);

    // Fade out after showing
    this.tweens.add({
      targets: encouragement,
      alpha: 0,
      y: 300,
      duration: 1000,
      ease: 'Cubic.easeOut',
      onComplete: () => encouragement.destroy()
    });
  }

  updateScore() {
    if (this.scoreText) {
      this.scoreText.setText(`Matches: ${this.matchedPairs}/${this.totalPairs}`);
    }

    if (this.streakText) {
      const streakDisplay = this.streak > 0 ? `🔥 Streak: ${this.streak}` : 'Streak: 0';
      this.streakText.setText(streakDisplay);
    }
  }

  updateTimer() {
    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
    if (this.timerText) {
      this.timerText.setText(`Time: ${elapsed}s`);
    }
  }

  gameComplete() {
    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
    const accuracy = Math.round((this.totalPairs / this.attempts) * 100);

    // Victory screen
    const victory = this.add.rectangle(400, 300, 600, 400, 0x000000, 0.8);

    const title = this.add.text(400, 200, '🎉 You Did It! 🎉', {
      fontSize: '48px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);

    const stats = this.add.text(400, 280,
      `Time: ${elapsed} seconds\nAttempts: ${this.attempts}\nAccuracy: ${accuracy}%`,
      {
        fontSize: '24px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        align: 'center',
        lineSpacing: 10
      }
    );
    stats.setOrigin(0.5);

    const playAgain = this.add.text(400, 380, 'Click to Play Again', {
      fontSize: '28px',
      color: '#3b82f6',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 10 }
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

export function WorkingMemoryMatch() {
  const [gameStats, setGameStats] = useState<GameStats>({
    matches: 0,
    attempts: 0,
    timeElapsed: 0,
    level: 1,
    streak: 0
  });

  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#f0f9ff',
    scene: [WorkingMemoryScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Working Memory Match game ready!');
  }, []);

  return (
    <div className="working-memory-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel - Below game */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">🧠 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Working Memory & Visual Recognition</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Builds working memory capacity</li>
            <li>Immediate feedback keeps engagement high</li>
            <li>Visual rewards every match (particles & encouragement)</li>
            <li>Short session perfect for ADHD attention span</li>
            <li>Streak tracking provides dopamine hits</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
