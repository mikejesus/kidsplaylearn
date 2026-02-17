/**
 * Planning & Sequencing Game
 * ADHD-Friendly Design:
 * - Builds planning and sequencing skills
 * - Immediate feedback on correct order
 * - Real-life scenarios (making sandwich, morning routine)
 * - 3-5 minute sessions
 * - Celebrates correct sequences
 */

'use client';

import { useCallback, useState } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

interface Step {
  text: string;
  emoji: string;
  order: number;
}

interface Scenario {
  name: string;
  description: string;
  steps: Step[];
}

const SCENARIOS: Scenario[] = [
  {
    name: 'Making a Sandwich',
    description: 'Put the steps in order!',
    steps: [
      { text: 'Get bread', emoji: '🍞', order: 1 },
      { text: 'Add peanut butter', emoji: '🥜', order: 2 },
      { text: 'Add jelly', emoji: '🍓', order: 3 },
      { text: 'Put bread on top', emoji: '🥪', order: 4 },
    ]
  },
  {
    name: 'Getting Ready for School',
    description: 'What order do you get ready?',
    steps: [
      { text: 'Wake up', emoji: '⏰', order: 1 },
      { text: 'Get dressed', emoji: '👕', order: 2 },
      { text: 'Eat breakfast', emoji: '🥞', order: 3 },
      { text: 'Brush teeth', emoji: '🪥', order: 4 },
      { text: 'Pack backpack', emoji: '🎒', order: 5 },
    ]
  },
  {
    name: 'Planting a Flower',
    description: 'How do you plant a flower?',
    steps: [
      { text: 'Dig a hole', emoji: '⛏️', order: 1 },
      { text: 'Put seed in', emoji: '🌱', order: 2 },
      { text: 'Cover with dirt', emoji: '🟤', order: 3 },
      { text: 'Water it', emoji: '💧', order: 4 },
      { text: 'Watch it grow!', emoji: '🌻', order: 5 },
    ]
  },
  {
    name: 'Making Hot Cocoa',
    description: 'How do you make hot cocoa?',
    steps: [
      { text: 'Get a mug', emoji: '☕', order: 1 },
      { text: 'Add cocoa powder', emoji: '🍫', order: 2 },
      { text: 'Heat water', emoji: '💧', order: 3 },
      { text: 'Pour hot water', emoji: '♨️', order: 4 },
      { text: 'Stir and enjoy!', emoji: '😋', order: 5 },
    ]
  },
  {
    name: 'Bedtime Routine',
    description: 'What\'s your bedtime routine?',
    steps: [
      { text: 'Put on pajamas', emoji: '👘', order: 1 },
      { text: 'Brush teeth', emoji: '🪥', order: 2 },
      { text: 'Read a story', emoji: '📖', order: 3 },
      { text: 'Turn off light', emoji: '💡', order: 4 },
      { text: 'Go to sleep', emoji: '😴', order: 5 },
    ]
  },
];

class PlanningSequencingScene extends Phaser.Scene {
  private score: number = 0;
  private round: number = 0;
  private totalRounds: number = 5;
  private currentScenario?: Scenario;
  private scrambledSteps: Step[] = [];
  private selectedOrder: Step[] = [];
  private gameStartTime: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private roundText?: Phaser.GameObjects.Text;
  private scenarioText?: Phaser.GameObjects.Text;
  private descriptionText?: Phaser.GameObjects.Text;
  private instructionText?: Phaser.GameObjects.Text;

  private stepCards: Map<Step, Phaser.GameObjects.Container> = new Map();
  private selectedSlots: Phaser.GameObjects.Container[] = [];

  constructor() {
    super({ key: 'PlanningSequencingScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.gameStartTime = Date.now();

    // ADHD Design: Clean, simple background
    this.cameras.main.setBackgroundColor('#fef3c7');

    // Title
    const title = this.add.text(400, 30, 'Planning & Sequencing', {
      fontSize: '32px',
      color: '#78350f',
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

    this.roundText = this.add.text(700, 30, 'Round: 1/5', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Instructions
    this.instructionText = this.add.text(400, 80, 'Click the steps in the correct order!', {
      fontSize: '20px',
      color: '#78350f',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      backgroundColor: '#fef3c7',
      padding: { x: 15, y: 8 }
    });
    this.instructionText.setOrigin(0.5);

    // Scenario info
    this.scenarioText = this.add.text(400, 130, '', {
      fontSize: '28px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.scenarioText.setOrigin(0.5);

    this.descriptionText = this.add.text(400, 165, '', {
      fontSize: '18px',
      color: '#78350f',
      fontFamily: 'Arial, sans-serif'
    });
    this.descriptionText.setOrigin(0.5);

    // Start first round
    this.time.delayedCall(1000, () => this.startRound());
  }

  startRound() {
    this.round++;

    if (this.round > this.totalRounds) {
      this.gameComplete();
      return;
    }

    // Select a random scenario
    const scenarioIndex = (this.round - 1) % SCENARIOS.length;
    this.currentScenario = SCENARIOS[scenarioIndex];
    this.selectedOrder = [];

    // Update UI
    if (this.roundText) {
      this.roundText.setText(`Round: ${this.round}/${this.totalRounds}`);
    }

    if (this.scenarioText) {
      this.scenarioText.setText(this.currentScenario.name);
    }

    if (this.descriptionText) {
      this.descriptionText.setText(this.currentScenario.description);
    }

    // Scramble steps
    this.scrambledSteps = Phaser.Utils.Array.Shuffle([...this.currentScenario.steps]);

    // Clear previous round
    this.stepCards.forEach((container) => container.destroy());
    this.stepCards.clear();
    this.selectedSlots.forEach((slot) => slot.destroy());
    this.selectedSlots = [];

    // Create step cards (scrambled)
    this.createStepCards();

    // Create selection slots (for visual ordering)
    this.createSelectionSlots();
  }

  createStepCards() {
    if (!this.currentScenario) return;

    const cardWidth = 140;
    const cardHeight = 100;
    const spacing = 10;
    const startX = 50;
    const startY = 220;
    const cardsPerRow = 5;

    this.scrambledSteps.forEach((step, index) => {
      const row = Math.floor(index / cardsPerRow);
      const col = index % cardsPerRow;
      const x = startX + col * (cardWidth + spacing) + cardWidth / 2;
      const y = startY + row * (cardHeight + spacing) + cardHeight / 2;

      // Container for card
      const container = this.add.container(x, y);

      // Card background
      const card = this.add.rectangle(0, 0, cardWidth, cardHeight, 0xfef3c7, 1);
      card.setStrokeStyle(3, 0xd97706);
      card.setInteractive({ useHandCursor: true });

      // Emoji
      const emoji = this.add.text(0, -20, step.emoji, {
        fontSize: '36px'
      });
      emoji.setOrigin(0.5);

      // Step text
      const text = this.add.text(0, 20, step.text, {
        fontSize: '14px',
        color: '#0f172a',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: cardWidth - 20 }
      });
      text.setOrigin(0.5);

      container.add([card, emoji, text]);
      container.setData('step', step);
      container.setData('selected', false);

      // Click handler
      card.on('pointerdown', () => this.onStepClick(container, step));

      // Hover effect
      card.on('pointerover', () => {
        if (!container.getData('selected')) {
          card.setFillStyle(0xfde68a);
        }
      });

      card.on('pointerout', () => {
        if (!container.getData('selected')) {
          card.setFillStyle(0xfef3c7);
        }
      });

      this.stepCards.set(step, container);
    });
  }

  createSelectionSlots() {
    if (!this.currentScenario) return;

    const slotWidth = 140;
    const slotHeight = 80;
    const spacing = 10;
    const totalWidth = this.currentScenario.steps.length * (slotWidth + spacing) - spacing;
    const startX = (800 - totalWidth) / 2 + slotWidth / 2;
    const y = 450;

    this.currentScenario.steps.forEach((_, index) => {
      const x = startX + index * (slotWidth + spacing);

      // Container for slot
      const container = this.add.container(x, y);

      // Slot background (empty)
      const slot = this.add.rectangle(0, 0, slotWidth, slotHeight, 0xe5e7eb, 0.5);
      slot.setStrokeStyle(2, 0x9ca3af, 0.5);

      // Number label
      const numberLabel = this.add.text(0, 0, `${index + 1}`, {
        fontSize: '28px',
        color: '#9ca3af',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold'
      });
      numberLabel.setOrigin(0.5);
      numberLabel.setData('slotIndex', index);

      container.add([slot, numberLabel]);
      this.selectedSlots.push(container);
    });
  }

  onStepClick(container: Phaser.GameObjects.Container, step: Step) {
    // Can't select same step twice
    if (container.getData('selected')) return;

    // Add to selected order
    this.selectedOrder.push(step);
    container.setData('selected', true);

    // Visual feedback - highlight card
    const card = container.getAt(0) as Phaser.GameObjects.Rectangle;
    card.setFillStyle(0x10b981); // Green when selected

    // Update selection slot
    this.updateSelectionSlot(this.selectedOrder.length - 1, step);

    // Immediate feedback sound/animation
    this.createSparkle(container.x, container.y);

    // Check if all steps selected
    if (this.selectedOrder.length === this.currentScenario!.steps.length) {
      this.time.delayedCall(500, () => this.checkSequence());
    }
  }

  updateSelectionSlot(index: number, step: Step) {
    const slot = this.selectedSlots[index];
    const numberLabel = slot.getAt(1) as Phaser.GameObjects.Text;

    // Replace number with emoji
    numberLabel.setText(step.emoji);
    numberLabel.setColor('#0f172a');
  }

  checkSequence() {
    if (!this.currentScenario) return;

    // Check if order is correct
    const isCorrect = this.selectedOrder.every((step, index) => {
      return step.order === index + 1;
    });

    if (isCorrect) {
      this.sequenceCorrect();
    } else {
      this.sequenceIncorrect();
    }
  }

  sequenceCorrect() {
    // Points based on difficulty
    const points = this.currentScenario!.steps.length * 50;
    this.score += points;

    // ADHD: Celebration!
    this.showFeedback(`✅ Perfect Sequence!\n+${points} points`, '#059669');
    this.createCelebrationParticles(400, 450);

    this.updateScore();

    // Next round
    this.time.delayedCall(2000, () => this.startRound());
  }

  sequenceIncorrect() {
    // Find first mistake
    let firstMistakeIndex = -1;
    for (let i = 0; i < this.selectedOrder.length; i++) {
      if (this.selectedOrder[i].order !== i + 1) {
        firstMistakeIndex = i;
        break;
      }
    }

    // ADHD: Show which step was wrong, not harsh penalty
    this.showFeedback(`Not quite! Try again!\n(Step ${firstMistakeIndex + 1} is wrong)`, '#f59e0b');

    // Small points for trying
    this.score += 10;
    this.updateScore();

    // Reset and try again
    this.time.delayedCall(2000, () => {
      this.selectedOrder = [];
      this.stepCards.forEach((container) => {
        container.setData('selected', false);
        const card = container.getAt(0) as Phaser.GameObjects.Rectangle;
        card.setFillStyle(0xfef3c7);
      });

      // Reset slots
      this.selectedSlots.forEach((slot, index) => {
        const numberLabel = slot.getAt(1) as Phaser.GameObjects.Text;
        numberLabel.setText(`${index + 1}`);
        numberLabel.setColor('#9ca3af');
      });
    });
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

    for (let i = 0; i < 25; i++) {
      const particle = this.add.circle(x, y, 6, colors[i % colors.length]);

      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-120, 120),
        y: y + Phaser.Math.Between(-120, 120),
        alpha: 0,
        duration: 900,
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

    // Darken background
    const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);

    // Victory title
    const title = this.add.text(400, 150, '🎉 All Sequences Complete! 🎉', {
      fontSize: '38px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);

    // Stats
    const stats = this.add.text(400, 260,
      `Final Score: ${this.score}\nScenarios Completed: ${this.totalRounds}\nTotal Time: ${totalTime}s\n\nPlanning Practice: ${this.totalRounds} sequences!`,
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
    if (this.score >= 1000) {
      encouragement = '⭐ Amazing sequencing skills! ⭐';
    } else if (this.score >= 500) {
      encouragement = '👍 Great planning ability! 👍';
    } else {
      encouragement = '💪 You are learning to plan! 💪';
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

export function PlanningSequencing() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#fef3c7',
    scene: [PlanningSequencingScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Planning & Sequencing game ready!');
  }, []);

  return (
    <div className="planning-sequencing-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">📋 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Planning, Sequencing & Organizing</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Builds planning and sequencing skills</li>
            <li>Practices organizing steps in logical order</li>
            <li>Immediate feedback on correct sequences</li>
            <li>Real-life scenarios (morning routine, making food)</li>
            <li>Visual step-by-step thinking</li>
            <li>Celebrates correct planning</li>
          </ul>
          <p className="mt-4 bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500">
            <strong>💡 ADHD Tip:</strong> ADHD kids struggle with planning multi-step tasks. This game makes the steps visible and concrete, teaching sequencing skills!
          </p>
        </div>
      </div>
    </div>
  );
}
