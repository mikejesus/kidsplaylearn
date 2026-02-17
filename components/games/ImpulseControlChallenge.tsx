/**
 * Impulse Control Challenge - Simon Says Game
 * ADHD-Friendly Design:
 * - Tests impulse control (wait/don't act immediately)
 * - 3-5 minute sessions
 * - Immediate feedback
 * - Celebrates correct "waiting"
 * - Progressive difficulty
 */

'use client';

import { useCallback, useState, useEffect } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

// Game commands
const ACTIONS = [
  { name: 'Jump', emoji: '🦘', color: 0x10b981 },
  { name: 'Clap', emoji: '👏', color: 0x3b82f6 },
  { name: 'Spin', emoji: '🌀', color: 0xa855f7 },
  { name: 'Wave', emoji: '👋', color: 0xf59e0b }
];

interface Command {
  action: typeof ACTIONS[number];
  simonSays: boolean;
}

class ImpulseControlScene extends Phaser.Scene {
  private score: number = 0;
  private lives: number = 3;
  private streak: number = 0;
  private round: number = 0;
  private startTime: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private livesText?: Phaser.GameObjects.Text;
  private streakText?: Phaser.GameObjects.Text;
  private commandText?: Phaser.GameObjects.Text;
  private instructionText?: Phaser.GameObjects.Text;
  private simonCharacter?: Phaser.GameObjects.Text;

  private actionButtons: Map<string, Phaser.GameObjects.Container> = new Map();
  private currentCommand?: Command;
  private waitingForResponse: boolean = false;
  private responseTimeout?: Phaser.Time.TimerEvent;

  private commandDelay: number = 3000; // Start with 3 seconds

  constructor() {
    super({ key: 'ImpulseControlScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.startTime = Date.now();

    // ADHD Design: Clear, simple background
    this.cameras.main.setBackgroundColor('#fef3c7');

    // Title
    const title = this.add.text(400, 30, 'Impulse Control Challenge', {
      fontSize: '32px',
      color: '#7c2d12',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5, 0);

    // Simon Character
    this.simonCharacter = this.add.text(400, 100, '🤖', {
      fontSize: '80px'
    });
    this.simonCharacter.setOrigin(0.5);

    // Instructions
    this.instructionText = this.add.text(400, 200, 'Only follow commands that say "SIMON SAYS"!', {
      fontSize: '20px',
      color: '#78350f',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      backgroundColor: '#fef3c7',
      padding: { x: 20, y: 10 }
    });
    this.instructionText.setOrigin(0.5);

    // Command Display Area
    this.commandText = this.add.text(400, 280, '', {
      fontSize: '36px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: 600 }
    });
    this.commandText.setOrigin(0.5);

    // Stats
    this.scoreText = this.add.text(50, 30, 'Score: 0', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.livesText = this.add.text(700, 30, '❤️ Lives: 3', {
      fontSize: '20px',
      color: '#dc2626',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.streakText = this.add.text(50, 60, '🔥 Streak: 0', {
      fontSize: '18px',
      color: '#ea580c',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Create action buttons
    this.createActionButtons();

    // Start game after brief delay
    this.time.delayedCall(2000, () => this.nextCommand());
  }

  createActionButtons() {
    const startX = 150;
    const startY = 400;
    const spacing = 150;

    ACTIONS.forEach((action, index) => {
      const x = startX + (index * spacing);
      const y = startY;

      // Container for button
      const container = this.add.container(x, y);

      // Button background
      const button = this.add.rectangle(0, 0, 120, 120, action.color, 1);
      button.setStrokeStyle(4, 0x000000);
      button.setInteractive({ useHandCursor: true });

      // Emoji
      const emoji = this.add.text(0, -10, action.emoji, {
        fontSize: '48px'
      });
      emoji.setOrigin(0.5);

      // Label
      const label = this.add.text(0, 40, action.name, {
        fontSize: '16px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold'
      });
      label.setOrigin(0.5);

      container.add([button, emoji, label]);

      // Click handler
      button.on('pointerdown', () => this.onActionClick(action));

      // Hover effect
      button.on('pointerover', () => {
        button.setScale(1.05);
      });

      button.on('pointerout', () => {
        button.setScale(1);
      });

      this.actionButtons.set(action.name, container);
    });
  }

  nextCommand() {
    if (this.lives <= 0) return;

    this.round++;

    // Generate random command
    const randomAction = ACTIONS[Phaser.Math.Between(0, ACTIONS.length - 1)];
    // 60% chance of "Simon Says", 40% chance of trick
    const simonSays = Math.random() < 0.6;

    this.currentCommand = {
      action: randomAction,
      simonSays: simonSays
    };

    // Display command
    this.displayCommand();

    // Wait for response
    this.waitingForResponse = true;

    // Timeout for response (must respond within time)
    this.responseTimeout = this.time.delayedCall(this.commandDelay, () => {
      if (this.waitingForResponse) {
        // If Simon Says and they didn't respond = wrong
        if (this.currentCommand?.simonSays) {
          this.handleIncorrect('Too slow!');
        } else {
          // If NOT Simon Says and they didn't respond = CORRECT! (Impulse control!)
          this.handleCorrectWait();
        }
      }
    });
  }

  displayCommand() {
    if (!this.currentCommand) return;

    const { action, simonSays } = this.currentCommand;

    // Change Simon's appearance based on command type
    if (this.simonCharacter) {
      if (simonSays) {
        this.simonCharacter.setText('🤖');
        this.simonCharacter.setScale(1.2);
      } else {
        this.simonCharacter.setText('😈');
        this.simonCharacter.setScale(1);
      }
    }

    // Display command text
    const commandString = simonSays
      ? `SIMON SAYS:\n${action.emoji} ${action.name}!`
      : `${action.emoji} ${action.name}!`;

    if (this.commandText) {
      this.commandText.setText(commandString);

      // Color code for clarity
      if (simonSays) {
        this.commandText.setColor('#059669'); // Green for Simon Says
      } else {
        this.commandText.setColor('#dc2626'); // Red for trick
      }

      // Animate command appearance
      this.commandText.setScale(0);
      this.tweens.add({
        targets: this.commandText,
        scale: 1,
        duration: 300,
        ease: 'Back.easeOut'
      });
    }
  }

  onActionClick(action: typeof ACTIONS[number]) {
    if (!this.waitingForResponse || !this.currentCommand) return;

    this.waitingForResponse = false;

    if (this.responseTimeout) {
      this.responseTimeout.remove();
    }

    // Check if correct action
    if (action.name !== this.currentCommand.action.name) {
      this.handleIncorrect('Wrong action!');
      return;
    }

    // Check if should have clicked
    if (this.currentCommand.simonSays) {
      // CORRECT! Simon said to do it and they did it
      this.handleCorrect();
    } else {
      // WRONG! Simon didn't say, but they clicked anyway (failed impulse control)
      this.handleIncorrect('Simon didn\'t say!');
    }
  }

  handleCorrect() {
    this.score += 10;
    this.streak++;

    // ADHD: Immediate celebration
    this.showFeedback('Perfect! ✨', '#059669');
    this.createCelebrationParticles(400, 280);

    this.updateStats();

    // Slight difficulty increase
    if (this.round % 5 === 0) {
      this.commandDelay = Math.max(1500, this.commandDelay - 200);
    }

    // Next command
    this.time.delayedCall(1000, () => this.nextCommand());
  }

  handleCorrectWait() {
    // ADHD: Celebrate NOT clicking (impulse control!)
    this.score += 15; // Bonus points for resisting impulse
    this.streak++;

    this.showFeedback('Great Control! 🎯\n+15 Bonus!', '#7c3aed');
    this.createCelebrationParticles(400, 280);

    this.updateStats();

    // Next command
    this.time.delayedCall(1000, () => this.nextCommand());
  }

  handleIncorrect(reason: string) {
    this.lives--;
    this.streak = 0;

    // Visual feedback
    this.showFeedback(`❌ ${reason}`, '#dc2626');
    this.cameras.main.shake(200, 0.005);

    this.updateStats();

    if (this.lives <= 0) {
      this.time.delayedCall(1000, () => this.gameOver());
    } else {
      this.time.delayedCall(1500, () => this.nextCommand());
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
      padding: { x: 20, y: 10 }
    });
    feedback.setOrigin(0.5);

    // Fade out
    this.tweens.add({
      targets: feedback,
      alpha: 0,
      y: 320,
      duration: 1000,
      ease: 'Cubic.easeOut',
      onComplete: () => feedback.destroy()
    });
  }

  createCelebrationParticles(x: number, y: number) {
    const colors = [0xfbbf24, 0xf59e0b, 0xef4444, 0x3b82f6, 0x8b5cf6];

    for (let i = 0; i < 15; i++) {
      const particle = this.add.circle(x, y, 6, colors[i % colors.length]);

      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-80, 80),
        y: y + Phaser.Math.Between(-80, 80),
        alpha: 0,
        duration: 700,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
      });
    }
  }

  updateStats() {
    if (this.scoreText) {
      this.scoreText.setText(`Score: ${this.score}`);
    }

    if (this.livesText) {
      const hearts = '❤️'.repeat(this.lives);
      this.livesText.setText(`${hearts} Lives: ${this.lives}`);
    }

    if (this.streakText) {
      const streakDisplay = this.streak > 0 ? `🔥 Streak: ${this.streak}` : 'Streak: 0';
      this.streakText.setText(streakDisplay);
    }
  }

  gameOver() {
    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);

    // Darken background
    const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);

    // Game Over title
    const title = this.add.text(400, 180, '🎮 Game Over!', {
      fontSize: '48px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);

    // Stats
    const stats = this.add.text(400, 280,
      `Final Score: ${this.score}\nRounds: ${this.round}\nTime: ${elapsed}s\n\nImpulse Control Practice: ${this.round} times!`,
      {
        fontSize: '24px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        align: 'center',
        lineSpacing: 10
      }
    );
    stats.setOrigin(0.5);

    // Encouragement based on score
    let encouragement = '';
    if (this.score >= 200) {
      encouragement = '🌟 Amazing self-control! 🌟';
    } else if (this.score >= 100) {
      encouragement = '👍 Great job practicing! 👍';
    } else {
      encouragement = '💪 Keep practicing! You\'re learning! 💪';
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

export function ImpulseControlChallenge() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#fef3c7',
    scene: [ImpulseControlScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Impulse Control Challenge game ready!');
  }, []);

  return (
    <div className="impulse-control-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">🎯 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Impulse Control & Executive Function</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Practices the "pause and think" skill ADHD kids need</li>
            <li>Rewards NOT acting immediately (impulse control)</li>
            <li>Immediate feedback on every decision</li>
            <li>Short rounds keep engagement high</li>
            <li>Celebrates both action AND restraint</li>
            <li>Progressive difficulty builds confidence</li>
          </ul>
          <p className="mt-4 bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
            <strong>💡 ADHD Tip:</strong> This game specifically targets the "stop and think" skill that ADHD brains struggle with. Getting bonus points for NOT clicking teaches impulse control!
          </p>
        </div>
      </div>
    </div>
  );
}
