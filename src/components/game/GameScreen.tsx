'use client';

import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SymbolMap } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Zap, Square } from 'lucide-react';

interface GameScreenProps {
  onNewScore: (score: number) => void;
}

export function GameScreen({ onNewScore }: GameScreenProps) {
  const { status, symbol, reactionTime, message, startGame, stopGame, clickTarget, showExplosion } = useGame({ onNewScore });

  const SymbolComponent = symbol ? SymbolMap[symbol.type] : null;

  return (
    <Card className="h-[60vh] md:h-[70vh] flex flex-col shadow-lg border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="text-center text-lg text-muted-foreground font-semibold">{message}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center relative overflow-hidden bg-card rounded-b-lg">
        {status === 'idle' && (
          <Button size="lg" onClick={startGame} className="animate-pulse">
            <Zap className="mr-2 h-5 w-5" />
            Start Reflex Test
          </Button>
        )}

        {(status === 'waiting' || status === 'result') && (
            <div className="text-center">
                 {status === 'result' && reactionTime !== null && (
                    <div className="text-5xl font-bold text-primary">{reactionTime}<span className="text-3xl">ms</span></div>
                 )}
                 <div className="text-muted-foreground mt-2">{status === 'result' ? "Next round coming up..." : ""}</div>
            </div>
        )}

        {status === 'playing' && SymbolComponent && symbol && (
          <>
            <button
              key={symbol.key}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              style={{ top: symbol.position.top, left: symbol.position.left }}
              onClick={clickTarget}
              aria-label={`Click ${symbol.type}`}
            >
              <SymbolComponent className="h-20 w-20 md:h-28 md:w-28 text-accent hover:scale-110 active:scale-95 transition-transform duration-200" />
            </button>
            {showExplosion && (
              <div
                className="absolute w-24 h-24 rounded-full bg-accent/50 animate-explode pointer-events-none"
                style={{ top: symbol.position.top, left: symbol.position.left }}
              />
            )}
          </>
        )}

         {status !== 'idle' && showExplosion && symbol && (
            <div
                className="absolute w-24 h-24 rounded-full bg-accent/50 animate-explode pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                style={{ top: symbol.position.top, left: symbol.position.left }}
              />
         )}

      </CardContent>
       {status !== 'idle' && (
        <CardFooter className="justify-center p-4 border-t">
          <Button variant="destructive" onClick={stopGame}>
            <Square className="mr-2 h-4 w-4" />
            Stop Game
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
