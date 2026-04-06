export type WordSet = {
  id: string;
  name: string;
  words: string[];
  createdAt: string;
  updatedAt: string;
};

export type Player = {
  id: string;
  name: string;
};

export type GameConfig = {
  players: Player[];
  imposterCount: number;
  wordSetId: string;
};

export type PlayerAssignment = {
  playerId: string;
  playerName: string;
  isImposter: boolean;
};

export type RoundState = {
  id: string;
  config: GameConfig;
  secretWord: string;
  assignments: PlayerAssignment[];
  currentRevealIndex: number;
  isComplete: boolean;
  createdAt: string;
};

export type LastSetup = {
  players: string[];
  imposterCount: number;
  wordSetId: string;
};

export type PersistedAppState = {
  wordSets: WordSet[];
  lastSetup: LastSetup | null;
  activeRound: RoundState | null;
};



