export type Player = {
  id: string;
  name: string;
};

export type LeaderboardEntry = {
  rank: number;
  player: Player;
  bestTime: number;
};

export type SymbolType = 'circle' | 'square' | 'triangle' | 'star';

export type GameStatus = 'idle' | 'waiting' | 'playing' | 'result';

export type GameSymbol = {
  type: SymbolType;
  position: {
    top: string;
    left: string;
  };
  key: number;
};
