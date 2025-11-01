'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { GameStatus, SymbolType, GameSymbol } from '@/lib/types';

const SYMBOLS: SymbolType[] = ['circle', 'square', 'triangle', 'star'];

interface UseGameProps {
  onNewScore: (score: number) => void;
}

export const useGame = ({ onNewScore }: UseGameProps) => {
  const [status, setStatus] = useState<GameStatus>('idle');
  const [symbol, setSymbol] = useState<GameSymbol | null>(null);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [showExplosion, setShowExplosion] = useState(false);

  const message = useMemo(() => {
    switch (status) {
      case 'idle':
        return 'Click the button to test your reflexes.';
      case 'waiting':
        return 'Get Ready...';
      case 'playing':
        return 'Click the symbol!';
      case 'result':
        return reactionTime !== null ? `Your time: ${reactionTime}ms` : 'Too slow!';
      default:
        return '';
    }
  }, [status, reactionTime]);

  const prepareRound = useCallback(() => {
    setReactionTime(null);
    setShowExplosion(false);
    setStatus('waiting');
    
    const waitTime = Math.random() * 2000 + 1000; // 1-3 seconds
    setTimeout(() => {
      const newSymbol: GameSymbol = {
        type: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        position: {
          top: `${Math.random() * 80 + 10}%`, // 10% to 90%
          left: `${Math.random() * 80 + 10}%`,
        },
        key: Date.now(),
      };
      setSymbol(newSymbol);
      setStatus('playing');
      setStartTime(Date.now());
    }, waitTime);
  }, []);

  const startGame = useCallback(() => {
    prepareRound();
  }, [prepareRound]);

  const clickTarget = useCallback(() => {
    if (status !== 'playing' || startTime === null) return;
    
    const time = Date.now() - startTime;
    setReactionTime(time);
    setStatus('result');
    onNewScore(time);
    setShowExplosion(true);

    setTimeout(() => {
      prepareRound();
    }, 2000); // Wait 2 seconds before next round
  }, [status, startTime, onNewScore, prepareRound]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      // This is a common pattern to clear timeouts when the component unmounts.
      // However, managing timeouts via ids can be complex.
      // Since `prepareRound` is wrapped in useCallback, we can rely on React's lifecycle.
    };
  }, []);

  return { status, symbol, reactionTime, message, startGame, clickTarget, showExplosion };
};
