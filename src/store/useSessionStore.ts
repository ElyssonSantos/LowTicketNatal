import { useCallback, useEffect, useRef, useState } from 'react';
import { BINGO_SYMBOLS } from '../data/bingoData';
import { ONE_MINUTE_CHALLENGES } from '../data/challengesData';
import { MEMORY_PAIR_SYMBOLS } from '../data/memoryData';
import { MOVIE_CLUES } from '../data/moviesData';
import {
  BingoGameState,
  BingoSymbolId,
  ChallengeGameState,
  GameId,
  MemoryCardItem,
  MemoryGameState,
  MoviesGameState,
  QuizGameState,
  ScoreAction,
  ScreenRoute,
  SessionState,
  Team,
  ViewMode,
} from '../types/game';

const STORAGE_KEY = 'natal_da_familia_session_v1';

export const TEAM_COLORS = [
  '#C42529', // Vermelho Natal
  '#1E5631', // Verde Pinheiro
  '#B6841E', // Dourado
  '#2E6F95', // Azul Inverno
  '#8C3B66', // Ameixa
  '#B85D19', // Canela
];

export const TEAM_BADGES = ['🎅', '🦌', '🎄', '⭐', '🎁', '⛄'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createInitialResultsMap(teams: Team[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const t of teams) map[t.id] = 0;
  return map;
}

function createInitialQuizState(teams: Team[]): QuizGameState {
  return {
    currentIndex: 0,
    turnTeamIndex: 0,
    selectedOption: null,
    isRevealed: false,
    timerSeconds: 30,
    finished: false,
    resultsByTeam: createInitialResultsMap(teams),
  };
}

function createInitialMoviesState(teams: Team[]): MoviesGameState {
  const shuffledIds = shuffleArray(MOVIE_CLUES.map((m) => m.id));
  return {
    remainingIds: shuffledIds.slice(1),
    currentMovieId: shuffledIds[0] ?? null,
    turnTeamIndex: 0,
    bet: 1,
    isRevealed: false,
    lastOutcome: null,
    finished: false,
    resultsByTeam: createInitialResultsMap(teams),
  };
}

export function createMemoryCards(pairCount: 6 | 12): MemoryCardItem[] {
  const chosen = MEMORY_PAIR_SYMBOLS.slice(0, pairCount);
  const doubled = [...chosen, ...chosen].map((sym, idx) => ({
    uid: `${sym.id}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    symbolId: sym.id,
    matched: false,
  }));
  return shuffleArray(doubled);
}

function createInitialMemoryState(teams: Team[], pairCount: 6 | 12 = 6): MemoryGameState {
  return {
    pairCount,
    cards: createMemoryCards(pairCount),
    flippedUids: [],
    isChecking: false,
    turnTeamIndex: 0,
    matchedPairsByTeam: createInitialResultsMap(teams),
    finished: false,
  };
}

function createInitialChallengeState(teams: Team[]): ChallengeGameState {
  const shuffledIds = shuffleArray(ONE_MINUTE_CHALLENGES.map((c) => c.id));
  return {
    remainingIds: shuffledIds.slice(1),
    currentChallengeId: shuffledIds[0] ?? null,
    turnTeamIndex: 0,
    teamsCompletedInRound: [],
    finished: false,
    resultsByTeam: createInitialResultsMap(teams),
  };
}

function createInitialBingoState(teams: Team[]): BingoGameState {
  return {
    drawnIds: [],
    currentSymbolId: null,
    winners: [],
    finished: false,
    resultsByTeam: createInitialResultsMap(teams),
  };
}

const DEFAULT_TEAMS: Team[] = [
  { id: 'team-1', name: 'Equipe Rena', color: TEAM_COLORS[0], badge: TEAM_BADGES[0] },
  { id: 'team-2', name: 'Equipe Pinheiro', color: TEAM_COLORS[1], badge: TEAM_BADGES[1] },
];

const INITIAL_SESSION: SessionState = {
  screen: 'home',
  activeGameId: null,
  teams: DEFAULT_TEAMS,
  totalScores: { 'team-1': 0, 'team-2': 0 },
  scoreHistory: [],
  tvMode: false,
  viewMode: 'auto',
  quiz: null,
  movies: null,
  memory: null,
  challenge: null,
  bingo: null,
};

function loadSession(): SessionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SESSION;
    const parsed = JSON.parse(raw) as SessionState;
    if (!parsed || !Array.isArray(parsed.teams) || parsed.teams.length < 2) {
      return INITIAL_SESSION;
    }
    return {
      ...INITIAL_SESSION,
      ...parsed,
      viewMode: parsed.viewMode ?? (parsed.tvMode ? 'tv' : 'auto'),
    };
  } catch {
    return INITIAL_SESSION;
  }
}

export function useSessionStore() {
  const [session, setSession] = useState<SessionState>(loadSession);
  const lastActionRef = useRef<{ key: string; at: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [session]);

  // Multi-tab sync: keep two tabs on the same browser/device consistent without clobbering
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (!event.newValue) {
        setSession(INITIAL_SESSION);
        return;
      }
      try {
        const parsed = JSON.parse(event.newValue) as SessionState;
        if (parsed && Array.isArray(parsed.teams) && parsed.teams.length >= 2) {
          setSession({
            ...INITIAL_SESSION,
            ...parsed,
            viewMode: parsed.viewMode ?? (parsed.tvMode ? 'tv' : 'auto'),
          });
        }
      } catch {
        // Ignore malformed external tab payload
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Duplicate-tap guard (blocks double-tap within 450ms for identical action keys)
  const guardTap = useCallback((actionKey: string): boolean => {
    const now = Date.now();
    if (
      lastActionRef.current &&
      lastActionRef.current.key === actionKey &&
      now - lastActionRef.current.at < 450
    ) {
      return false;
    }
    lastActionRef.current = { key: actionKey, at: now };
    return true;
  }, []);

  const setScreen = useCallback((screen: ScreenRoute) => {
    setSession((prev) => ({ ...prev, screen }));
  }, []);

  const toggleTvMode = useCallback(() => {
    setSession((prev) => {
      const nextTv = !prev.tvMode;
      return {
        ...prev,
        tvMode: nextTv,
        viewMode: nextTv ? 'tv' : 'auto',
      };
    });
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setSession((prev) => ({
      ...prev,
      viewMode: mode,
      tvMode: mode === 'tv',
    }));
  }, []);

  const saveTeams = useCallback((teams: Team[]) => {
    setSession((prev) => {
      const nextScores: Record<string, number> = {};
      for (const t of teams) {
        nextScores[t.id] = prev.totalScores[t.id] ?? 0;
      }
      return {
        ...prev,
        teams,
        totalScores: nextScores,
        screen: 'menu',
      };
    });
  }, []);

  const openGame = useCallback((gameId: GameId) => {
    setSession((prev) => {
      const updates: Partial<SessionState> = {
        activeGameId: gameId,
        screen: 'play',
      };
      if (gameId === 'quiz' && !prev.quiz) {
        updates.quiz = createInitialQuizState(prev.teams);
      } else if (gameId === 'movies' && !prev.movies) {
        updates.movies = createInitialMoviesState(prev.teams);
      } else if (gameId === 'memory' && !prev.memory) {
        updates.memory = createInitialMemoryState(prev.teams, 6);
      } else if (gameId === 'challenge' && !prev.challenge) {
        updates.challenge = createInitialChallengeState(prev.teams);
      } else if (gameId === 'bingo' && !prev.bingo) {
        updates.bingo = createInitialBingoState(prev.teams);
      }
      return { ...prev, ...updates };
    });
  }, []);

  const restartGame = useCallback((gameId: GameId, memoryPairs?: 6 | 12) => {
    setSession((prev) => {
      const next: SessionState = { ...prev, activeGameId: gameId, screen: 'play' };
      if (gameId === 'quiz') next.quiz = createInitialQuizState(prev.teams);
      if (gameId === 'movies') next.movies = createInitialMoviesState(prev.teams);
      if (gameId === 'memory') {
        next.memory = createInitialMemoryState(
          prev.teams,
          memoryPairs ?? prev.memory?.pairCount ?? 6
        );
      }
      if (gameId === 'challenge') next.challenge = createInitialChallengeState(prev.teams);
      if (gameId === 'bingo') next.bingo = createInitialBingoState(prev.teams);
      return next;
    });
  }, []);

  const finishGame = useCallback((gameId: GameId) => {
    setSession((prev) => {
      const next = { ...prev, activeGameId: gameId, screen: 'result' as ScreenRoute };
      if (gameId === 'quiz' && prev.quiz) next.quiz = { ...prev.quiz, finished: true };
      if (gameId === 'movies' && prev.movies) next.movies = { ...prev.movies, finished: true };
      if (gameId === 'memory' && prev.memory) next.memory = { ...prev.memory, finished: true };
      if (gameId === 'challenge' && prev.challenge) {
        next.challenge = { ...prev.challenge, finished: true };
      }
      if (gameId === 'bingo' && prev.bingo) next.bingo = { ...prev.bingo, finished: true };
      return next;
    });
  }, []);

  const applyScore = useCallback(
    (teamId: string, gameId: GameId, delta: number, reason: string) => {
      setSession((prev) => {
        const currentTotal = prev.totalScores[teamId] ?? 0;
        const nextTotal = Math.max(0, currentTotal + delta);
        const appliedDelta = nextTotal - currentTotal;

        const action: ScoreAction = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          teamId,
          gameId,
          delta,
          appliedDelta,
          reason,
          timestamp: Date.now(),
          previousScore: currentTotal,
        };

        const nextSession: SessionState = {
          ...prev,
          totalScores: {
            ...prev.totalScores,
            [teamId]: nextTotal,
          },
          scoreHistory: [...prev.scoreHistory.slice(-29), action],
        };

        if (gameId === 'quiz' && prev.quiz) {
          nextSession.quiz = {
            ...prev.quiz,
            resultsByTeam: {
              ...prev.quiz.resultsByTeam,
              [teamId]: Math.max(0, (prev.quiz.resultsByTeam[teamId] ?? 0) + appliedDelta),
            },
          };
        } else if (gameId === 'movies' && prev.movies) {
          nextSession.movies = {
            ...prev.movies,
            resultsByTeam: {
              ...prev.movies.resultsByTeam,
              [teamId]: Math.max(0, (prev.movies.resultsByTeam[teamId] ?? 0) + appliedDelta),
            },
          };
        } else if (gameId === 'memory' && prev.memory) {
          nextSession.memory = {
            ...prev.memory,
            matchedPairsByTeam: {
              ...prev.memory.matchedPairsByTeam,
              [teamId]: Math.max(
                0,
                (prev.memory.matchedPairsByTeam[teamId] ?? 0) + appliedDelta
              ),
            },
          };
        } else if (gameId === 'challenge' && prev.challenge) {
          nextSession.challenge = {
            ...prev.challenge,
            resultsByTeam: {
              ...prev.challenge.resultsByTeam,
              [teamId]: Math.max(
                0,
                (prev.challenge.resultsByTeam[teamId] ?? 0) + appliedDelta
              ),
            },
          };
        } else if (gameId === 'bingo' && prev.bingo) {
          nextSession.bingo = {
            ...prev.bingo,
            resultsByTeam: {
              ...prev.bingo.resultsByTeam,
              [teamId]: Math.max(0, (prev.bingo.resultsByTeam[teamId] ?? 0) + appliedDelta),
            },
          };
        }

        return nextSession;
      });
    },
    []
  );

  const undoLastScore = useCallback((): ScoreAction | null => {
    if (session.scoreHistory.length === 0) return null;
    if (!guardTap('undo-last-score')) return null;
    const last = session.scoreHistory[session.scoreHistory.length - 1];

    setSession((prev) => {
      if (prev.scoreHistory.length === 0) return prev;
      const latest = prev.scoreHistory[prev.scoreHistory.length - 1];

      const nextSession: SessionState = {
        ...prev,
        totalScores: {
          ...prev.totalScores,
          [latest.teamId]: latest.previousScore,
        },
        scoreHistory: prev.scoreHistory.slice(0, -1),
      };

      if (latest.gameId === 'quiz' && prev.quiz) {
        nextSession.quiz = {
          ...prev.quiz,
          resultsByTeam: {
            ...prev.quiz.resultsByTeam,
            [latest.teamId]: Math.max(
              0,
              (prev.quiz.resultsByTeam[latest.teamId] ?? 0) - latest.appliedDelta
            ),
          },
        };
      } else if (latest.gameId === 'movies' && prev.movies) {
        nextSession.movies = {
          ...prev.movies,
          resultsByTeam: {
            ...prev.movies.resultsByTeam,
            [latest.teamId]: Math.max(
              0,
              (prev.movies.resultsByTeam[latest.teamId] ?? 0) - latest.appliedDelta
            ),
          },
        };
      } else if (latest.gameId === 'memory' && prev.memory) {
        nextSession.memory = {
          ...prev.memory,
          matchedPairsByTeam: {
            ...prev.memory.matchedPairsByTeam,
            [latest.teamId]: Math.max(
              0,
              (prev.memory.matchedPairsByTeam[latest.teamId] ?? 0) - latest.appliedDelta
            ),
          },
        };
      } else if (latest.gameId === 'challenge' && prev.challenge) {
        nextSession.challenge = {
          ...prev.challenge,
          resultsByTeam: {
            ...prev.challenge.resultsByTeam,
            [latest.teamId]: Math.max(
              0,
              (prev.challenge.resultsByTeam[latest.teamId] ?? 0) - latest.appliedDelta
            ),
          },
        };
      } else if (latest.gameId === 'bingo' && prev.bingo) {
        nextSession.bingo = {
          ...prev.bingo,
          resultsByTeam: {
            ...prev.bingo.resultsByTeam,
            [latest.teamId]: Math.max(
              0,
              (prev.bingo.resultsByTeam[latest.teamId] ?? 0) - latest.appliedDelta
            ),
          },
        };
      }

      return nextSession;
    });
    return last;
  }, [session.scoreHistory]);

  const updateQuiz = useCallback((updater: (q: QuizGameState) => QuizGameState) => {
    setSession((prev) => ({
      ...prev,
      quiz: prev.quiz ? updater(prev.quiz) : createInitialQuizState(prev.teams),
    }));
  }, []);

  const updateMovies = useCallback((updater: (m: MoviesGameState) => MoviesGameState) => {
    setSession((prev) => ({
      ...prev,
      movies: prev.movies ? updater(prev.movies) : createInitialMoviesState(prev.teams),
    }));
  }, []);

  const updateMemory = useCallback((updater: (m: MemoryGameState) => MemoryGameState) => {
    setSession((prev) => ({
      ...prev,
      memory: prev.memory ? updater(prev.memory) : createInitialMemoryState(prev.teams, 6),
    }));
  }, []);

  const updateChallenge = useCallback(
    (updater: (c: ChallengeGameState) => ChallengeGameState) => {
      setSession((prev) => ({
        ...prev,
        challenge: prev.challenge
          ? updater(prev.challenge)
          : createInitialChallengeState(prev.teams),
      }));
    },
    []
  );

  const updateBingo = useCallback((updater: (b: BingoGameState) => BingoGameState) => {
    setSession((prev) => ({
      ...prev,
      bingo: prev.bingo ? updater(prev.bingo) : createInitialBingoState(prev.teams),
    }));
  }, []);

  const drawBingoSymbol = useCallback((): BingoSymbolId | null => {
    let drawn: BingoSymbolId | null = null;
    setSession((prev) => {
      const current = prev.bingo ?? createInitialBingoState(prev.teams);
      const remaining = BINGO_SYMBOLS.map((s) => s.id).filter(
        (id) => !current.drawnIds.includes(id)
      );
      if (remaining.length === 0) return prev;
      drawn = remaining[Math.floor(Math.random() * remaining.length)];
      return {
        ...prev,
        bingo: {
          ...current,
          currentSymbolId: drawn,
          drawnIds: [drawn, ...current.drawnIds],
        },
      };
    });
    return drawn;
  }, []);

  const clearEntireSession = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSession(INITIAL_SESSION);
  }, []);

  return {
    session,
    guardTap,
    setScreen,
    toggleTvMode,
    setViewMode,
    saveTeams,
    openGame,
    restartGame,
    finishGame,
    applyScore,
    undoLastScore,
    updateQuiz,
    updateMovies,
    updateMemory,
    updateChallenge,
    updateBingo,
    drawBingoSymbol,
    clearEntireSession,
  };
}
