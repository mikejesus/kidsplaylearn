/**
 * Flexible Thinking Game
 * ADHD-Friendly Design:
 * - Builds cognitive flexibility
 * - Teaches multiple solutions to problems
 * - Reduces rigid thinking patterns
 * - Real-life problem-solving scenarios
 * - 3-5 minute sessions
 */

'use client';

import { useCallback } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

interface Solution {
  text: string;
  emoji: string;
  isValid: boolean;
  explanation: string;
}

interface Scenario {
  problem: string;
  emoji: string;
  solutions: Solution[];
  encouragement: string;
}

const SCENARIOS: Scenario[] = [
  {
    problem: 'You want to get a book from a high shelf',
    emoji: '📚',
    solutions: [
      { text: 'Use a step stool', emoji: '🪜', isValid: true, explanation: 'Safe and smart!' },
      { text: 'Ask an adult for help', emoji: '🙋', isValid: true, explanation: 'Asking for help works!' },
      { text: 'Use a long grabber tool', emoji: '🦾', isValid: true, explanation: 'Creative solution!' },
      { text: 'Jump and hope you catch it', emoji: '🤸', isValid: false, explanation: 'Too dangerous!' }
    ],
    encouragement: '3 different ways work! Being flexible helps you solve problems!'
  },
  {
    problem: 'Your friend is feeling sad',
    emoji: '😢',
    solutions: [
      { text: 'Give them a hug', emoji: '🤗', isValid: true, explanation: 'Physical comfort helps!' },
      { text: 'Ask if they want to talk', emoji: '💬', isValid: true, explanation: 'Listening is caring!' },
      { text: 'Invite them to play', emoji: '🎮', isValid: true, explanation: 'Distraction can help!' },
      { text: 'Ignore them', emoji: '🙈', isValid: false, explanation: 'Friends need support!' }
    ],
    encouragement: 'Different friends need different support. Multiple ways work!'
  },
  {
    problem: 'You have 10 minutes before dinner',
    emoji: '⏰',
    solutions: [
      { text: 'Read a short book', emoji: '📖', isValid: true, explanation: 'Quick and quiet!' },
      { text: 'Draw a picture', emoji: '🎨', isValid: true, explanation: 'Creative use of time!' },
      { text: 'Play a quick game', emoji: '🎮', isValid: true, explanation: 'Short games fit!' },
      { text: 'Start building a huge LEGO set', emoji: '🏗️', isValid: false, explanation: 'Not enough time!' }
    ],
    encouragement: 'Many activities fit short time slots! Stay flexible!'
  },
  {
    problem: 'You forgot your homework at home',
    emoji: '📝',
    solutions: [
      { text: 'Tell your teacher right away', emoji: '👨‍🏫', isValid: true, explanation: 'Honesty is best!' },
      { text: 'Ask to call home', emoji: '📱', isValid: true, explanation: 'Problem-solving!' },
      { text: 'Do it again during break', emoji: '✍️', isValid: true, explanation: 'Taking responsibility!' },
      { text: 'Copy from a friend', emoji: '👥', isValid: false, explanation: 'That is cheating!' }
    ],
    encouragement: 'Mistakes happen! Multiple honest solutions exist!'
  },
  {
    problem: 'You are feeling angry at your sibling',
    emoji: '😤',
    solutions: [
      { text: 'Take deep breaths', emoji: '🧘', isValid: true, explanation: 'Calming works!' },
      { text: 'Go to your room to cool down', emoji: '🚪', isValid: true, explanation: 'Space helps!' },
      { text: 'Tell a parent how you feel', emoji: '🗣️', isValid: true, explanation: 'Using words helps!' },
      { text: 'Hit or yell at them', emoji: '💥', isValid: false, explanation: 'This hurts others!' }
    ],
    encouragement: 'Many healthy ways to handle anger! Choose what works for you!'
  },
  {
    problem: 'You do not understand the math homework',
    emoji: '🤔',
    solutions: [
      { text: 'Ask your teacher for help', emoji: '👨‍🏫', isValid: true, explanation: 'Teachers want to help!' },
      { text: 'Watch a tutorial video', emoji: '📺', isValid: true, explanation: 'Learning resources help!' },
      { text: 'Ask a parent or tutor', emoji: '👪', isValid: true, explanation: 'Getting help is smart!' },
      { text: 'Give up and not do it', emoji: '🚫', isValid: false, explanation: 'Giving up does not help you learn!' }
    ],
    encouragement: 'Multiple sources of help exist! Being flexible means finding what works!'
  }
];

class FlexibleThinkingScene extends Phaser.Scene {
  private score: number = 0;
  private round: number = 0;
  private totalRounds: number = 6;
  private currentScenario?: Scenario;
  private gameStartTime: number = 0;
  private correctRounds: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private roundText?: Phaser.GameObjects.Text;
  private problemText?: Phaser.GameObjects.Text;
  private emojiDisplay?: Phaser.GameObjects.Text;
  private instructionText?: Phaser.GameObjects.Text;

  private solutionButtons: Phaser.GameObjects.Container[] = [];
  private selectedSolutions: Set<number> = new Set();
  private submitButton?: Phaser.GameObjects.Container;

  constructor() {
    super({ key: 'FlexibleThinkingScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.gameStartTime = Date.now();

    // ADHD Design: Calm, focused background
    this.cameras.main.setBackgroundColor('#f0fdf4');

    // Title
    const title = this.add.text(400, 30, 'Flexible Thinking', {
      fontSize: '32px',
      color: '#166534',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5, 0);

    // Stats
    this.scoreText = this.add.text(50, 30, 'Score: 0', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.roundText = this.add.text(700, 30, 'Round: 1/6', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Instruction
    this.instructionText = this.add.text(400, 70, 'Click ALL the solutions that could work!', {
      fontSize: '18px',
      color: '#059669',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.instructionText.setOrigin(0.5);

    // Emoji display
    this.emojiDisplay = this.add.text(400, 130, '', {
      fontSize: '80px'
    });
    this.emojiDisplay.setOrigin(0.5);

    // Problem text
    this.problemText = this.add.text(400, 210, '', {
      fontSize: '22px',
      color: '#166534',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: 700 },
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 12 }
    });
    this.problemText.setOrigin(0.5);

    // Start first round
    this.time.delayedCall(1000, () => this.startRound());
  }

  startRound() {
    this.round++;

    if (this.round > this.totalRounds) {
      this.gameComplete();
      return;
    }

    // Reset selections
    this.selectedSolutions.clear();

    // Select a random scenario
    this.currentScenario = SCENARIOS[Phaser.Math.Between(0, SCENARIOS.length - 1)];

    // Update UI
    if (this.roundText) {
      this.roundText.setText(`Round: ${this.round}/${this.totalRounds}`);
    }

    if (this.emojiDisplay) {
      this.emojiDisplay.setText(this.currentScenario.emoji);

      // Animate emoji
      this.emojiDisplay.setScale(0);
      this.tweens.add({
        targets: this.emojiDisplay,
        scale: 1,
        duration: 400,
        ease: 'Back.easeOut'
      });
    }

    if (this.problemText) {
      this.problemText.setText(this.currentScenario.problem);
    }

    // Clear previous buttons
    this.solutionButtons.forEach(btn => btn.destroy());
    this.solutionButtons = [];
    if (this.submitButton) {
      this.submitButton.destroy();
    }

    // Create solution buttons
    this.createSolutionButtons();
    this.createSubmitButton();
  }

  createSolutionButtons() {
    if (!this.currentScenario) return;

    const buttonWidth = 360;
    const buttonHeight = 70;
    const spacing = 15;
    const startX = 400 - buttonWidth / 2;
    const startY = 280;

    this.currentScenario.solutions.forEach((solution, index) => {
      const row = Math.floor(index / 1);
      const y = startY + row * (buttonHeight + spacing);

      // Container for button
      const container = this.add.container(startX + buttonWidth / 2, y + buttonHeight / 2);

      // Button background
      const button = this.add.rectangle(0, 0, buttonWidth, buttonHeight, 0xffffff, 1);
      button.setStrokeStyle(4, 0x10b981);
      button.setInteractive({ useHandCursor: true });

      // Emoji
      const emoji = this.add.text(-buttonWidth / 2 + 30, 0, solution.emoji, {
        fontSize: '32px'
      });
      emoji.setOrigin(0, 0.5);

      // Solution text
      const text = this.add.text(-buttonWidth / 2 + 70, 0, solution.text, {
        fontSize: '18px',
        color: '#0f172a',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold',
        wordWrap: { width: 270 }
      });
      text.setOrigin(0, 0.5);

      container.add([button, emoji, text]);
      container.setData('solutionIndex', index);
      container.setData('solution', solution);

      // Click handler
      button.on('pointerdown', () => this.onSolutionClick(container, index, button));

      // Hover effect
      button.on('pointerover', () => {
        if (!this.selectedSolutions.has(index)) {
          button.setFillStyle(0x10b981, 0.2);
        }
      });

      button.on('pointerout', () => {
        if (!this.selectedSolutions.has(index)) {
          button.setFillStyle(0xffffff);
        }
      });

      this.solutionButtons.push(container);
    });
  }

  onSolutionClick(container: Phaser.GameObjects.Container, index: number, button: Phaser.GameObjects.Rectangle) {
    if (this.selectedSolutions.has(index)) {
      // Deselect
      this.selectedSolutions.delete(index);
      button.setFillStyle(0xffffff);
      button.setStrokeStyle(4, 0x10b981);
    } else {
      // Select
      this.selectedSolutions.add(index);
      button.setFillStyle(0x10b981, 0.4);
      button.setStrokeStyle(4, 0x059669);
    }
  }

  createSubmitButton() {
    const container = this.add.container(400, 550);

    const button = this.add.rectangle(0, 0, 200, 60, 0x3b82f6, 1);
    button.setStrokeStyle(4, 0x1e40af);
    button.setInteractive({ useHandCursor: true });

    const text = this.add.text(0, 0, 'Submit Answers', {
      fontSize: '22px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    text.setOrigin(0.5);

    container.add([button, text]);

    button.on('pointerdown', () => this.checkAnswers());

    button.on('pointerover', () => {
      container.setScale(1.05);
      button.setFillStyle(0x2563eb);
    });

    button.on('pointerout', () => {
      container.setScale(1);
      button.setFillStyle(0x3b82f6);
    });

    this.submitButton = container;
  }

  checkAnswers() {
    if (!this.currentScenario) return;

    // Disable submit button
    if (this.submitButton) {
      const button = this.submitButton.getAt(0) as Phaser.GameObjects.Rectangle;
      button.disableInteractive();
    }

    // Disable all solution buttons
    this.solutionButtons.forEach(btn => {
      const btnRect = btn.getAt(0) as Phaser.GameObjects.Rectangle;
      btnRect.disableInteractive();
    });

    // Check if user found all valid solutions
    const validSolutionIndices = this.currentScenario.solutions
      .map((s, i) => s.isValid ? i : -1)
      .filter(i => i !== -1);

    const selectedValidCount = Array.from(this.selectedSolutions)
      .filter(i => this.currentScenario!.solutions[i].isValid).length;

    const selectedInvalidCount = Array.from(this.selectedSolutions)
      .filter(i => !this.currentScenario!.solutions[i].isValid).length;

    const foundAllValid = validSolutionIndices.every(i => this.selectedSolutions.has(i));
    const noInvalidSelected = selectedInvalidCount === 0;

    const isPerfect = foundAllValid && noInvalidSelected;

    // Show visual feedback for each solution
    this.solutionButtons.forEach((btn, index) => {
      const solution = this.currentScenario!.solutions[index];
      const button = btn.getAt(0) as Phaser.GameObjects.Rectangle;

      if (solution.isValid) {
        // Valid solution - show green
        button.setFillStyle(0x10b981);
        button.setStrokeStyle(4, 0x059669);
      } else {
        // Invalid solution - show red
        button.setFillStyle(0xef4444);
        button.setStrokeStyle(4, 0xdc2626);
      }

      // Show explanation
      const explanation = this.add.text(
        btn.x,
        btn.y + 45,
        solution.explanation,
        {
          fontSize: '14px',
          color: solution.isValid ? '#059669' : '#dc2626',
          fontFamily: 'Arial, sans-serif',
          fontStyle: 'bold',
          backgroundColor: '#ffffff',
          padding: { x: 8, y: 4 }
        }
      );
      explanation.setOrigin(0.5, 0);
    });

    // Calculate score
    if (isPerfect) {
      this.correctRounds++;
      this.score += 200;
      this.createCelebrationParticles(400, 300);
      this.showFeedback(
        `Perfect! ${this.currentScenario.encouragement}`,
        '#059669'
      );
    } else if (selectedValidCount > 0 && selectedInvalidCount === 0) {
      this.score += 100;
      this.showFeedback(
        `Good! You found ${selectedValidCount} solution(s). There were ${validSolutionIndices.length} total ways that work!`,
        '#f59e0b'
      );
    } else {
      this.score += 50;
      this.showFeedback(
        `Keep trying! ${validSolutionIndices.length} different solutions work. Flexible thinking means finding multiple ways!`,
        '#3b82f6'
      );
    }

    this.updateStats();

    // Next round
    this.time.delayedCall(4500, () => this.startRound());
  }

  createCelebrationParticles(x: number, y: number) {
    const colors = [0x10b981, 0x059669, 0x34d399, 0x6ee7b7, 0xa7f3d0];

    for (let i = 0; i < 20; i++) {
      const particle = this.add.circle(x, y, 8, colors[i % colors.length]);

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
    const feedback = this.add.text(400, 240, text, {
      fontSize: '20px',
      color: color,
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 12 },
      wordWrap: { width: 700 }
    });
    feedback.setOrigin(0.5);
    feedback.setDepth(100);

    // Fade out
    this.tweens.add({
      targets: feedback,
      alpha: 0,
      y: 220,
      duration: 2000,
      delay: 2000,
      ease: 'Cubic.easeOut',
      onComplete: () => feedback.destroy()
    });
  }

  updateStats() {
    if (this.scoreText) {
      this.scoreText.setText(`Score: ${this.score}`);
    }
  }

  gameComplete() {
    const totalTime = Math.floor((Date.now() - this.gameStartTime) / 1000);
    const accuracy = Math.round((this.correctRounds / this.totalRounds) * 100);

    // Darken background
    const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
    overlay.setDepth(99);

    // Victory title
    const title = this.add.text(400, 140, '🧩 Flexible Thinker! 🧩', {
      fontSize: '42px',
      color: '#10b981',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);
    title.setDepth(100);

    // Stats
    const stats = this.add.text(400, 250,
      `Final Score: ${this.score}\nPerfect Rounds: ${this.correctRounds}/${this.totalRounds}\nAccuracy: ${accuracy}%\nTime: ${totalTime}s\n\nFlexible Thinking Practice: Complete!`,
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
    if (accuracy >= 80) {
      encouragement = '⭐ Amazing flexible thinking! ⭐';
    } else if (accuracy >= 60) {
      encouragement = '👍 Great problem-solving! 👍';
    } else {
      encouragement = '💪 You are learning flexibility! 💪';
    }

    const encouragementText = this.add.text(400, 410, encouragement, {
      fontSize: '20px',
      color: '#10b981',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    encouragementText.setOrigin(0.5);
    encouragementText.setDepth(100);

    // Play Again button
    const playAgain = this.add.text(400, 480, 'Play Again', {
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

export function FlexibleThinking() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#f0fdf4',
    scene: [FlexibleThinkingScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Flexible Thinking game ready!');
  }, []);

  return (
    <div className="flexible-thinking-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">🧩 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Cognitive Flexibility & Problem-Solving</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Teaches that multiple solutions exist</li>
            <li>Reduces rigid, black-and-white thinking</li>
            <li>Builds problem-solving flexibility</li>
            <li>Practices considering multiple perspectives</li>
            <li>Reduces meltdowns when things change</li>
            <li>Encourages creative thinking</li>
          </ul>
          <p className="mt-4 bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
            <strong>💡 ADHD Tip:</strong> ADHD kids often get stuck on one way to do things and melt down when it does not work. This game teaches flexible problem-solving!
          </p>
        </div>
      </div>
    </div>
  );
}
