/**
 * Emotional Recognition Game
 * ADHD-Friendly Design:
 * - Builds emotional intelligence and awareness
 * - Match faces to feelings
 * - Immediate feedback
 * - Real-life emotion scenarios
 * - 3-5 minute sessions
 */

'use client';

import { useCallback } from 'react';
import * as Phaser from 'phaser';
import { PhaserGame } from './PhaserGame';

interface EmotionCard {
  face: string;
  emotion: string;
  color: number;
  scenario: string;
}

const EMOTIONS: EmotionCard[] = [
  { face: '😊', emotion: 'Happy', color: 0xfbbf24, scenario: 'Got a good grade on test' },
  { face: '😢', emotion: 'Sad', color: 0x3b82f6, scenario: 'Lost favorite toy' },
  { face: '😠', emotion: 'Angry', color: 0xef4444, scenario: 'Someone took your turn' },
  { face: '😰', emotion: 'Worried', color: 0xa855f7, scenario: 'Big test tomorrow' },
  { face: '😴', emotion: 'Tired', color: 0x64748b, scenario: 'Stayed up too late' },
  { face: '😊', emotion: 'Excited', color: 0xf97316, scenario: 'Birthday party today!' },
  { face: '😨', emotion: 'Scared', color: 0x8b5cf6, scenario: 'Heard strange noise' },
  { face: '😌', emotion: 'Calm', color: 0x10b981, scenario: 'Relaxing after school' },
  { face: '😤', emotion: 'Frustrated', color: 0xdc2626, scenario: 'Homework is too hard' },
  { face: '🤔', emotion: 'Confused', color: 0x6366f1, scenario: 'Do not understand directions' },
];

class EmotionalRecognitionScene extends Phaser.Scene {
  private score: number = 0;
  private round: number = 0;
  private totalRounds: number = 8;
  private currentEmotion?: EmotionCard;
  private gameStartTime: number = 0;
  private correctAnswers: number = 0;

  private scoreText?: Phaser.GameObjects.Text;
  private roundText?: Phaser.GameObjects.Text;
  private accuracyText?: Phaser.GameObjects.Text;
  private questionText?: Phaser.GameObjects.Text;
  private scenarioText?: Phaser.GameObjects.Text;
  private faceDisplay?: Phaser.GameObjects.Text;

  private answerButtons: Phaser.GameObjects.Container[] = [];

  constructor() {
    super({ key: 'EmotionalRecognitionScene' });
  }

  preload() {
    // Using simple graphics
  }

  create() {
    this.gameStartTime = Date.now();

    // ADHD Design: Warm, friendly background
    this.cameras.main.setBackgroundColor('#fef3c7');

    // Title
    const title = this.add.text(400, 30, 'Emotional Recognition', {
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

    this.roundText = this.add.text(700, 30, 'Round: 1/8', {
      fontSize: '20px',
      color: '#0f172a',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    this.accuracyText = this.add.text(700, 55, 'Correct: 0/0', {
      fontSize: '16px',
      color: '#059669',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });

    // Question area
    this.questionText = this.add.text(400, 90, 'How is this person feeling?', {
      fontSize: '24px',
      color: '#78350f',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    this.questionText.setOrigin(0.5);

    // Face display - Large and central
    this.faceDisplay = this.add.text(400, 180, '', {
      fontSize: '120px'
    });
    this.faceDisplay.setOrigin(0.5);

    // Scenario text
    this.scenarioText = this.add.text(400, 280, '', {
      fontSize: '18px',
      color: '#64748b',
      fontFamily: 'Arial, sans-serif',
      align: 'center',
      wordWrap: { width: 600 },
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 10 }
    });
    this.scenarioText.setOrigin(0.5);

    // Start first round
    this.time.delayedCall(1000, () => this.startRound());
  }

  startRound() {
    this.round++;

    if (this.round > this.totalRounds) {
      this.gameComplete();
      return;
    }

    // Select a random emotion
    this.currentEmotion = EMOTIONS[Phaser.Math.Between(0, EMOTIONS.length - 1)];

    // Update UI
    if (this.roundText) {
      this.roundText.setText(`Round: ${this.round}/${this.totalRounds}`);
    }

    if (this.faceDisplay) {
      this.faceDisplay.setText(this.currentEmotion.face);

      // Animate face
      this.faceDisplay.setScale(0);
      this.tweens.add({
        targets: this.faceDisplay,
        scale: 1,
        duration: 400,
        ease: 'Back.easeOut'
      });
    }

    if (this.scenarioText) {
      this.scenarioText.setText(`Situation: "${this.currentEmotion.scenario}"`);
    }

    // Clear previous buttons
    this.answerButtons.forEach(btn => btn.destroy());
    this.answerButtons = [];

    // Create answer options
    this.createAnswerOptions();
  }

  createAnswerOptions() {
    if (!this.currentEmotion) return;

    // Get 3 wrong answers plus the correct one
    const wrongEmotions = EMOTIONS.filter(e => e.emotion !== this.currentEmotion!.emotion);
    const shuffledWrong = Phaser.Utils.Array.Shuffle([...wrongEmotions]);
    const wrongAnswers = shuffledWrong.slice(0, 3);

    // Create options array with correct and wrong answers
    const options = [...wrongAnswers, this.currentEmotion];
    const shuffledOptions = Phaser.Utils.Array.Shuffle(options);

    // Button layout - 2x2 grid
    const buttonWidth = 180;
    const buttonHeight = 70;
    const spacing = 20;
    const startX = 400 - buttonWidth - spacing / 2;
    const startY = 360;

    shuffledOptions.forEach((emotion, index) => {
      const row = Math.floor(index / 2);
      const col = index % 2;
      const x = startX + col * (buttonWidth + spacing);
      const y = startY + row * (buttonHeight + spacing);

      // Container for button
      const container = this.add.container(x + buttonWidth / 2, y + buttonHeight / 2);

      // Button background
      const button = this.add.rectangle(0, 0, buttonWidth, buttonHeight, 0xffffff, 1);
      button.setStrokeStyle(4, 0xd97706);
      button.setInteractive({ useHandCursor: true });

      // Emotion text
      const text = this.add.text(0, 0, emotion.emotion, {
        fontSize: '22px',
        color: '#0f172a',
        fontFamily: 'Arial, sans-serif',
        fontStyle: 'bold'
      });
      text.setOrigin(0.5);

      container.add([button, text]);
      container.setData('emotion', emotion);
      container.setData('isCorrect', emotion.emotion === this.currentEmotion.emotion);

      // Click handler
      button.on('pointerdown', () => this.onAnswerClick(container));

      // Hover effect
      button.on('pointerover', () => {
        button.setFillStyle(emotion.color, 0.3);
        container.setScale(1.05);
      });

      button.on('pointerout', () => {
        button.setFillStyle(0xffffff);
        container.setScale(1);
      });

      this.answerButtons.push(container);
    });
  }

  onAnswerClick(container: Phaser.GameObjects.Container) {
    const isCorrect = container.getData('isCorrect');
    const button = container.getAt(0) as Phaser.GameObjects.Rectangle;

    // Disable all buttons
    this.answerButtons.forEach(btn => {
      const btnRect = btn.getAt(0) as Phaser.GameObjects.Rectangle;
      btnRect.disableInteractive();
    });

    if (isCorrect) {
      this.handleCorrectAnswer(container);
    } else {
      this.handleWrongAnswer(container);
    }
  }

  handleCorrectAnswer(container: Phaser.GameObjects.Container) {
    this.correctAnswers++;
    this.score += 100;

    // Visual feedback
    const button = container.getAt(0) as Phaser.GameObjects.Rectangle;
    const emotion = container.getData('emotion') as EmotionCard;
    button.setFillStyle(0x10b981);

    // Celebration
    this.createCelebrationParticles(container.x, container.y);
    this.showFeedback(`✅ Correct! That is ${emotion.emotion}!`, '#059669');

    this.updateStats();

    // Next round
    this.time.delayedCall(2000, () => this.startRound());
  }

  handleWrongAnswer(container: Phaser.GameObjects.Container) {
    this.score += 25; // Small points for trying

    // Visual feedback
    const button = container.getAt(0) as Phaser.GameObjects.Rectangle;
    const emotion = container.getData('emotion') as EmotionCard;
    button.setFillStyle(0xef4444);

    // Show correct answer
    this.answerButtons.forEach(btn => {
      if (btn.getData('isCorrect')) {
        const correctButton = btn.getAt(0) as Phaser.GameObjects.Rectangle;
        correctButton.setFillStyle(0x10b981);
      }
    });

    this.showFeedback(
      `Not quite. The feeling was ${this.currentEmotion!.emotion}.\nYou chose ${emotion.emotion}.`,
      '#f59e0b'
    );

    this.updateStats();

    // Next round
    this.time.delayedCall(3000, () => this.startRound());
  }

  createCelebrationParticles(x: number, y: number) {
    const colors = [0xfbbf24, 0xf59e0b, 0x10b981, 0x3b82f6, 0x8b5cf6];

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

  showFeedback(text: string, color: string) {
    const feedback = this.add.text(400, 500, text, {
      fontSize: '24px',
      color: color,
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold',
      align: 'center',
      backgroundColor: '#ffffff',
      padding: { x: 20, y: 12 }
    });
    feedback.setOrigin(0.5);
    feedback.setDepth(100);

    // Fade out
    this.tweens.add({
      targets: feedback,
      alpha: 0,
      y: 480,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => feedback.destroy()
    });
  }

  updateStats() {
    if (this.scoreText) {
      this.scoreText.setText(`Score: ${this.score}`);
    }

    if (this.accuracyText) {
      this.accuracyText.setText(`Correct: ${this.correctAnswers}/${this.round}`);
    }
  }

  gameComplete() {
    const totalTime = Math.floor((Date.now() - this.gameStartTime) / 1000);
    const accuracy = Math.round((this.correctAnswers / this.totalRounds) * 100);

    // Darken background
    const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
    overlay.setDepth(99);

    // Victory title
    const title = this.add.text(400, 140, '😊 Emotional Awareness! 😊', {
      fontSize: '42px',
      color: '#fbbf24',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    });
    title.setOrigin(0.5);
    title.setDepth(100);

    // Stats
    const stats = this.add.text(400, 250,
      `Final Score: ${this.score}\nCorrect: ${this.correctAnswers}/${this.totalRounds}\nAccuracy: ${accuracy}%\nTime: ${totalTime}s\n\nEmotional Intelligence Practice: Complete!`,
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
    if (accuracy >= 90) {
      encouragement = '⭐ Excellent emotion recognition! ⭐';
    } else if (accuracy >= 70) {
      encouragement = '👍 Great emotional awareness! 👍';
    } else {
      encouragement = '💪 You are learning emotions! 💪';
    }

    const encouragementText = this.add.text(400, 410, encouragement, {
      fontSize: '20px',
      color: '#fbbf24',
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

export function EmotionalRecognition() {
  const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#fef3c7',
    scene: [EmotionalRecognitionScene],
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false
      }
    }
  };

  const handleGameReady = useCallback((game: Phaser.Game) => {
    console.log('Emotional Recognition game ready!');
  }, []);

  return (
    <div className="emotional-recognition-game">
      <PhaserGame config={gameConfig} onGameReady={handleGameReady} />

      {/* Game Info Panel */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-bold mb-4 text-primary">😊 About This Game</h3>
        <div className="space-y-3 text-gray-700">
          <p><strong>Skill:</strong> Emotional Recognition & Social Awareness</p>
          <p><strong>Time:</strong> 3-5 minutes per game</p>
          <p><strong>How it helps ADHD:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Builds emotional intelligence and awareness</li>
            <li>Practices identifying feelings in faces</li>
            <li>Connects emotions to real-life situations</li>
            <li>Improves social understanding</li>
            <li>Helps label their own emotions</li>
            <li>Immediate feedback on recognition accuracy</li>
          </ul>
          <p className="mt-4 bg-amber-50 p-3 rounded-lg border-l-4 border-amber-500">
            <strong>💡 ADHD Tip:</strong> ADHD kids often miss social cues and struggle to read emotions in others. This game builds that awareness!
          </p>
        </div>
      </div>
    </div>
  );
}
