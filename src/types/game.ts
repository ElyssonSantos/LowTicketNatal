export type GameId = 'quiz' | 'movies' | 'memory' | 'challenge' | 'bingo';

export type ScreenRoute = 'home' | 'teams' | 'menu' | 'play' | 'result';
export type ViewMode = 'auto' | 'mobile' | 'tv';

export interface Team {
  id: string;
  name: string;
  color: string;
  badge: string;
}

export interface ScoreAction {
  id: string;
  teamId: string;
  gameId: GameId;
  delta: number;
  appliedDelta: number;
  reason: string;
  timestamp: number;
  previousScore: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface MovieClue {
  id: number;
  emojis: string;
  title: string;
  hint?: string;
}

export interface MemorySymbol {
  id: string;
  name: string;
}

export interface OneMinuteChallenge {
  id: number;
  title: string;
  materials: string;
  objective: string;
  successCondition: string;
}

export type BingoSymbolId =
  | 'arvore'
  | 'meia'
  | 'biscoito'
  | 'floco'
  | 'urso'
  | 'vela'
  | 'chocolate'
  | 'bola'
  | 'pisca'
  | 'anjo'
  | 'guirlanda'
  | 'gorro'
  | 'pinguim'
  | 'laco'
  | 'papai_noel'
  | 'rena'
  | 'boneco_neve'
  | 'treno'
  | 'saco'
  | 'chamine'
  | 'sino'
  | 'estrela'
  | 'bengala'
  | 'presente'
  | 'presepio'
  | 'coroa'
  | 'peru'
  | 'taca'
  | 'castical'
  | 'sino_igreja';

export interface BingoSymbol {
  id: BingoSymbolId;
  name: string;
}

export type BingoCell = BingoSymbolId | 'LIVRE';

export interface BingoCartela {
  number: number;
  label: string;
  grid: BingoCell[]; // 25 cells, row-major 5x5, index 12 is 'LIVRE'
}

export interface QuizGameState {
  currentIndex: number;
  turnTeamIndex: number;
  selectedOption: number | null;
  isRevealed: boolean;
  timerSeconds: number;
  finished: boolean;
  resultsByTeam: Record<string, number>;
}

export interface MoviesGameState {
  remainingIds: number[];
  currentMovieId: number | null;
  turnTeamIndex: number;
  bet: 1 | 2;
  isRevealed: boolean;
  lastOutcome: {
    teamName: string;
    correct: boolean;
    deltaApplied: number;
    movieTitle: string;
  } | null;
  finished: boolean;
  resultsByTeam: Record<string, number>;
}

export interface MemoryCardItem {
  uid: string;
  symbolId: BingoSymbolId;
  matched: boolean;
}

export interface MemoryGameState {
  pairCount: 6 | 12;
  cards: MemoryCardItem[];
  flippedUids: string[];
  isChecking: boolean;
  turnTeamIndex: number;
  matchedPairsByTeam: Record<string, number>;
  finished: boolean;
}

export interface ChallengeGameState {
  remainingIds: number[];
  currentChallengeId: number | null;
  turnTeamIndex: number;
  teamsCompletedInRound: string[];
  finished: boolean;
  resultsByTeam: Record<string, number>;
}

export interface BingoGameState {
  drawnIds: BingoSymbolId[];
  currentSymbolId: BingoSymbolId | null;
  winners: { teamId: string; cartelaNumber: number; lineType: string }[];
  finished: boolean;
  resultsByTeam: Record<string, number>;
}

export interface SessionState {
  screen: ScreenRoute;
  activeGameId: GameId | null;
  teams: Team[];
  totalScores: Record<string, number>;
  scoreHistory: ScoreAction[];
  tvMode: boolean;
  viewMode?: ViewMode;
  quiz: QuizGameState | null;
  movies: MoviesGameState | null;
  memory: MemoryGameState | null;
  challenge: ChallengeGameState | null;
  bingo: BingoGameState | null;
}
