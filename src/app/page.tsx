'use client';

import { useState, useCallback } from 'react';
import { GameScreen } from '@/components/game/GameScreen';
import { Leaderboard } from '@/components/game/Leaderboard';
import type { LeaderboardEntry } from '@/lib/types';
import { useToast } from "@/hooks/use-toast"
import { Separator } from '@/components/ui/separator';

const initialLeaderboard: LeaderboardEntry[] = [
  { rank: 1, player: { id: '0x...a4b2', name: 'CyberNinja' }, bestTime: 188 },
  { rank: 2, player: { id: '0x...c3d9', name: 'QuantumLeaper' }, bestTime: 201 },
  { rank: 3, player: { id: '0x...f8e7', name: 'ChainMaster' }, bestTime: 215 },
  { rank: 4, player: { id: '0x...b1a0', name: 'PixelPioneer' }, bestTime: 230 },
  { rank: 5, player: { id: '0x...d6a5', name: 'ByteSmasher' }, bestTime: 242 },
];

const CURRENT_PLAYER = { id: 'You', name: 'You (0x...YourId)' };

export default function Home() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboard);
  const { toast } = useToast()

  const handleNewScore = useCallback((newTime: number) => {
    // This function simulates submitting the score to a blockchain (e.g., Linera)
    // and then updating the leaderboard upon confirmation.
    
    toast({
        title: "Submitting to Linera...",
        description: `Reaction time: ${newTime}ms`,
      })

    // Simulate network latency for the blockchain transaction
    setTimeout(() => {
        toast({
            title: "Success! ⚡️",
            description: "Your score is confirmed on-chain.",
          })
      setLeaderboard(prev => {
        const playerIndex = prev.findIndex(p => p.player.id === CURRENT_PLAYER.id);
        let updatedList;

        if (playerIndex > -1) {
          const existingEntry = prev[playerIndex];
          if (newTime < existingEntry.bestTime) {
            updatedList = prev.map(p => p.player.id === CURRENT_PLAYER.id ? { ...p, bestTime: newTime } : p);
          } else {
            return prev; // No update if the score is not better
          }
        } else {
          // Add new player to the list
          updatedList = [...prev, { rank: 0, player: CURRENT_PLAYER, bestTime: newTime }];
        }
        
        // Sort by best time and update ranks
        updatedList.sort((a, b) => a.bestTime - b.bestTime);
        return updatedList.map((entry, index) => ({ ...entry, rank: index + 1 }));
      });
    }, 1200); // Mock delay for transaction confirmation
  }, [toast]);

  return (
    <main className="container mx-auto p-4 min-h-screen flex flex-col font-body">
      <header className="text-center py-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          ReflexArena
        </h1>
        <p className="text-muted-foreground mt-2">The Millisecond Reflex Battle on Linera</p>
      </header>
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
            <GameScreen onNewScore={handleNewScore} />
        </div>
        <div className="lg:col-span-1 h-full">
            <Leaderboard entries={leaderboard} currentPlayerId={CURRENT_PLAYER.id} />
        </div>
      </div>
       <footer className="text-center py-4 text-sm text-muted-foreground mt-8">
        <Separator className="mb-4" />
        <p>Built by <a href="https://x.com/RCoin43123" target = "_blank">Rosyidcoin</a> for submission to <strong><a href="https://app.akindo.io/wave-hacks/X4ZV12Z6GSMEkmOkX"> Linera Blockchain Projects</a></strong></p>
      </footer>
    </main>
  );
}
