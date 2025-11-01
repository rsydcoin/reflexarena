'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { LeaderboardEntry } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Trophy, Clock } from 'lucide-react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentPlayerId?: string;
}

export function Leaderboard({ entries, currentPlayerId }: LeaderboardProps) {
  return (
    <Card className="h-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Trophy className="text-primary" />
            Real-Time Leaderboard
        </CardTitle>
        <CardDescription>Fastest reflexes on the Linera chain.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/6 text-center">Rank</TableHead>
              <TableHead className="w-3/6">Player</TableHead>
              <TableHead className="w-2/6 text-right">Time (ms)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry) => (
              <TableRow
                key={entry.player.id}
                className={cn(
                  'transition-colors',
                  entry.player.id === currentPlayerId && 'bg-primary/10 font-bold'
                )}
              >
                <TableCell className="text-center font-mono text-lg">
                  {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : entry.rank}
                </TableCell>
                <TableCell className="truncate">{entry.player.name}</TableCell>
                <TableCell className="text-right font-mono">{entry.bestTime}</TableCell>
              </TableRow>
            ))}
             {entries.length === 0 && (
                <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground h-24">
                        No scores yet. Be the first!
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
