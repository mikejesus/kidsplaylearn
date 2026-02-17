/**
 * Phaser Game Wrapper Component
 * Handles Phaser initialization in Next.js
 */

'use client';

import { useEffect, useRef } from 'react';
import * as Phaser from 'phaser';

interface PhaserGameProps {
  config: Phaser.Types.Core.GameConfig;
  onGameReady?: (game: Phaser.Game) => void;
}

export function PhaserGame({ config, onGameReady }: PhaserGameProps) {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    // Create Phaser game instance
    const game = new Phaser.Game({
      ...config,
      parent: containerRef.current,
    });

    gameRef.current = game;

    if (onGameReady) {
      onGameReady(game);
    }

    // Cleanup on unmount
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [config, onGameReady]);

  return <div ref={containerRef} className="phaser-game-container" />;
}
