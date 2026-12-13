import React from 'react';
import { ArrowRight, CheckCircle2, Eye, Film, RotateCcw, Shield, Star, Trophy, XCircle } from 'lucide-react';
import { MOVIE_CLUES } from '../data/moviesData';
import { MoviesGameState, Team } from '../types/game';
import { RibbonBanner } from '../components/illustrations/FestiveDecor';

interface MoviesGameProps {
  state: MoviesGameState;
  teams: Team[];
  totalScores: Record<string, number>;
  guardTap: (key: string) => boolean;
  onUpdate: (updater: (m: MoviesGameState) => MoviesGameState) => void;
  onScore: (teamId: string, delta: number, reason: string) => void;
  onRestart: () => void;
  onFinish: () => void;
}

export const MoviesGame: React.FC<MoviesGameProps> = ({
  state,
  teams,
  totalScores,
  guardTap,
  onUpdate,
  onScore,
  onRestart,
  onFinish,
}) => {
  const movie = MOVIE_CLUES.find((m) => m.id === state.currentMovieId);
  const currentTeam = teams[state.turnTeamIndex % teams.length];
  const playedCount = MOVIE_CLUES.length - state.remainingIds.length;

  const handleSetBet = (bet: 1 | 2) => {
    if (state.isRevealed) return;
    onUpdate((m) => ({ ...m, bet }));
  };

  const handleReveal = () => {
    if (!movie || !currentTeam || state.isRevealed) return;
    if (!guardTap(`movie-step-${movie.id}-${currentTeam.id}`)) return;
    onUpdate((m) => ({ ...m, isRevealed: true }));
  };

  const handleRecordOutcome = (correct: boolean) => {
    if (!movie || !currentTeam || !state.isRevealed) return;
    if (!guardTap(`movie-step-${movie.id}-${currentTeam.id}`)) return;

    const rawDelta = correct ? state.bet : -state.bet;
    const prevTotal = totalScores[currentTeam.id] ?? 0;
    const nextTotal = Math.max(0, prevTotal + rawDelta);
    const appliedDelta = nextTotal - prevTotal;

    if (appliedDelta !== 0) {
      onScore(currentTeam.id, rawDelta, `Filme: ${movie.title}`);
    }

    const nextMovieId = state.remainingIds[0] ?? null;
    const nextRemaining = state.remainingIds.slice(1);

    if (nextMovieId === null) {
      onUpdate((m) => ({
        ...m,
        remainingIds: [],
        currentMovieId: null,
        lastOutcome: {
          teamName: currentTeam.name,
          correct,
          deltaApplied: appliedDelta,
          movieTitle: movie.title,
        },
        finished: true,
      }));
      onFinish();
      return;
    }

    onUpdate((m) => ({
      ...m,
      remainingIds: nextRemaining,
      currentMovieId: nextMovieId,
      turnTeamIndex: (m.turnTeamIndex + 1) % teams.length,
      bet: 1,
      isRevealed: false,
      lastOutcome: {
        teamName: currentTeam.name,
        correct,
        deltaApplied: appliedDelta,
        movieTitle: movie.title,
      },
    }));
  };

  if (!movie) {
    return null;
  }

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <RibbonBanner>
            <Film size={16} aria-hidden="true" />
            <span>Adivinhe o Filme</span>
          </RibbonBanner>
        </div>

        <div className="stage-topbar">
          <span
            className="tabular-nums"
            style={{
              fontWeight: 800,
              fontSize: '0.92rem',
              color: '#583F2E',
              backgroundColor: '#F1E3C6',
              padding: '0.35rem 0.78rem',
              borderRadius: '9999px',
              border: '1.5px solid #DFC79D',
            }}
          >
            Filme {playedCount} de {MOVIE_CLUES.length}
          </span>

          {currentTeam && (
            <div className="stage-turn-pill" style={{ border: `2px solid ${currentTeam.color}` }}>
              <span aria-hidden="true">{currentTeam.badge}</span>
              <span>Vez: {currentTeam.name}</span>
            </div>
          )}
        </div>

        {/* Last round delta feedback */}
        {state.lastOutcome && (
          <div
            role="status"
            aria-live="polite"
            className="animate-reveal-item"
            style={{
              marginBottom: '0.85rem',
              padding: '0.65rem 0.85rem',
              borderRadius: '12px',
              backgroundColor: state.lastOutcome.correct ? '#E3F3E7' : '#FBEAE8',
              border: `1.5px solid ${state.lastOutcome.correct ? '#1E5631' : '#C42529'}`,
              fontSize: '0.95rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            {state.lastOutcome.correct ? (
              <CheckCircle2 size={18} color="#1E5631" aria-hidden="true" style={{ flexShrink: 0 }} />
            ) : (
              <XCircle size={18} color="#C42529" aria-hidden="true" style={{ flexShrink: 0 }} />
            )}
            <span>
              Rodada anterior ({state.lastOutcome.movieTitle}):{' '}
              <strong>{state.lastOutcome.teamName}</strong>{' '}
              {state.lastOutcome.correct ? 'acertou' : 'errou'} (
              <span className="tabular-nums">
                {state.lastOutcome.deltaApplied > 0
                  ? `+${state.lastOutcome.deltaApplied}`
                  : state.lastOutcome.deltaApplied}
              </span>{' '}
              pts).
            </span>
          </div>
        )}

        {/* Cinema Emoji stage */}
        <div
          className="stitched-card"
          style={{
            padding: '1.25rem 0.9rem',
            textAlign: 'center',
            marginBottom: '0.9rem',
          }}
        >
          <p style={{ margin: '0 0 0.55rem', fontSize: '1rem', fontWeight: 700, color: '#583F2E' }}>
            A equipe fala o palpite em voz alta!
          </p>
          <div className="tv-emoji movies-emoji-stage">{movie.emojis}</div>
        </div>

        {/* Risk bet selector (1 or 2 points) */}
        <div className="cream-plaque" style={{ padding: '0.85rem', marginBottom: '0.9rem' }}>
          <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.55rem', color: '#24130C' }}>
            Quanto {currentTeam?.name} quer arriscar antes de responder?
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            <button
              type="button"
              disabled={state.isRevealed}
              onClick={() => handleSetBet(1)}
              className="touch-target"
              style={{
                minHeight: '50px',
                padding: '0.45rem 0.65rem',
                borderRadius: '12px',
                border: `2.5px solid ${state.bet === 1 ? '#1E5631' : '#DFC79D'}`,
                backgroundColor: state.bet === 1 ? '#E3F3E7' : '#FFFDF7',
                fontWeight: 800,
                fontSize: '0.98rem',
                color: '#24130C',
                cursor: state.isRevealed ? 'default' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
              }}
            >
              <Shield size={16} color="#1E5631" aria-hidden="true" />
              <span>Arriscar 1 pt</span>
            </button>
            <button
              type="button"
              disabled={state.isRevealed}
              onClick={() => handleSetBet(2)}
              className="touch-target"
              style={{
                minHeight: '50px',
                padding: '0.45rem 0.65rem',
                borderRadius: '12px',
                border: `2.5px solid ${state.bet === 2 ? '#9B1B1E' : '#DFC79D'}`,
                backgroundColor: state.bet === 2 ? '#F9E7B6' : '#FFFDF7',
                fontWeight: 800,
                fontSize: '0.98rem',
                color: '#24130C',
                cursor: state.isRevealed ? 'default' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
              }}
            >
              <Star size={16} color="#9B1B1E" aria-hidden="true" />
              <span>Arriscar 2 pts</span>
            </button>
          </div>
        </div>

        {/* Reveal or Judge */}
        {!state.isRevealed ? (
          <button
            type="button"
            onClick={handleReveal}
            className="btn-primary touch-target"
            style={{ width: '100%', marginBottom: '0.75rem' }}
          >
            <Eye size={18} aria-hidden="true" />
            <span>Revelar filme</span>
          </button>
        ) : (
          <div className="animate-reveal-item" style={{ marginBottom: '0.85rem' }}>
            <div
              className="cream-plaque"
              style={{
                padding: '0.95rem',
                textAlign: 'center',
                borderColor: '#9B1B1E',
                marginBottom: '0.75rem',
              }}
            >
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#583F2E' }}>
                Resposta oficial:
              </div>
              <div
                className="tv-question font-display"
                style={{ fontSize: '1.5rem', fontWeight: 800, color: '#9B1B1E', marginTop: '0.2rem' }}
              >
                {movie.title}
              </div>
              {movie.hint && (
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.96rem', color: '#583F2E' }}>
                  {movie.hint}
                </p>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              <button
                type="button"
                onClick={() => handleRecordOutcome(true)}
                className="btn-green touch-target"
              >
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Acertou (+{state.bet})</span>
              </button>
              <button
                type="button"
                onClick={() => handleRecordOutcome(false)}
                className="btn-primary touch-target"
              >
                <XCircle size={18} aria-hidden="true" />
                <span>Errou (-{state.bet})</span>
              </button>
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            gap: '0.55rem',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <button type="button" onClick={onRestart} className="btn-secondary touch-target" style={{ flex: 1 }}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reiniciar Filmes</span>
          </button>
          <button type="button" onClick={onFinish} className="btn-secondary touch-target" style={{ flex: 1 }}>
            <Trophy size={16} aria-hidden="true" />
            <span>Encerrar agora</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
