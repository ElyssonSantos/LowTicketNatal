import React from 'react';
import { CheckCircle2, Clock, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { ONE_MINUTE_CHALLENGES } from '../data/challengesData';
import { ChallengeGameState, Team } from '../types/game';
import { TimerControl } from '../components/shared/TimerControl';
import { RibbonBanner } from '../components/illustrations/FestiveDecor';

interface ChallengeGameProps {
  state: ChallengeGameState;
  teams: Team[];
  guardTap: (key: string) => boolean;
  onUpdate: (updater: (c: ChallengeGameState) => ChallengeGameState) => void;
  onScore: (teamId: string, delta: number, reason: string) => void;
  onRestart: () => void;
  onFinish: () => void;
}

export const ChallengeGame: React.FC<ChallengeGameProps> = ({
  state,
  teams,
  guardTap,
  onUpdate,
  onScore,
  onRestart,
  onFinish,
}) => {
  const challenge = ONE_MINUTE_CHALLENGES.find((c) => c.id === state.currentChallengeId);
  const currentTeam = teams[state.turnTeamIndex % teams.length];
  const roundNumber = ONE_MINUTE_CHALLENGES.length - state.remainingIds.length;

  if (!challenge) {
    return null;
  }

  const handleRecordAttempt = (success: boolean) => {
    if (!currentTeam) return;
    if (!guardTap(`challenge-${challenge.id}-${currentTeam.id}`)) return;

    if (success) {
      onScore(currentTeam.id, 1, `Desafio #${challenge.id}: ${challenge.title}`);
    }

    const updatedDone = [...state.teamsCompletedInRound, currentTeam.id];
    const allTeamsPlayedThisMission = updatedDone.length >= teams.length;

    if (allTeamsPlayedThisMission) {
      const nextChallengeId = state.remainingIds[0] ?? null;
      const nextRemaining = state.remainingIds.slice(1);

      if (nextChallengeId === null) {
        onUpdate((c) => ({
          ...c,
          remainingIds: [],
          currentChallengeId: null,
          teamsCompletedInRound: [],
          finished: true,
        }));
        onFinish();
        return;
      }

      onUpdate((c) => ({
        ...c,
        remainingIds: nextRemaining,
        currentChallengeId: nextChallengeId,
        turnTeamIndex: 0,
        teamsCompletedInRound: [],
      }));
    } else {
      onUpdate((c) => ({
        ...c,
        turnTeamIndex: (c.turnTeamIndex + 1) % teams.length,
        teamsCompletedInRound: updatedDone,
      }));
    }
  };

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <RibbonBanner>
            <Clock size={16} aria-hidden="true" />
            <span>Desafio de Um Minuto</span>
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
            Missão {roundNumber} de {ONE_MINUTE_CHALLENGES.length} • Tentativa{' '}
            {state.teamsCompletedInRound.length + 1}/{teams.length}
          </span>

          {currentTeam && (
            <div className="stage-turn-pill" style={{ border: `2px solid ${currentTeam.color}` }}>
              <span aria-hidden="true">{currentTeam.badge}</span>
              <span>Vez: {currentTeam.name}</span>
            </div>
          )}
        </div>

        {/* Highlighted 60-second countdown */}
        <TimerControl
          initialSeconds={60}
          resetKey={`${challenge.id}-${currentTeam?.id ?? 'none'}`}
          label="Tempo do desafio"
        />

        {/* Mission card always accessible during attempt */}
        <div className="stitched-card" style={{ padding: '1.05rem', marginBottom: '0.9rem' }}>
          <h2
            className="tv-question font-display"
            style={{ margin: '0 0 0.65rem', fontSize: '1.35rem', color: '#9B1B1E' }}
          >
            {challenge.title}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '16px' }}>
            <div
              style={{
                padding: '0.5rem 0.7rem',
                borderRadius: '10px',
                backgroundColor: '#FAF3E4',
                border: '1px solid #DFC79D',
              }}
            >
              <strong style={{ color: '#1E5631' }}>Materiais: </strong>
              <span>{challenge.materials}</span>
            </div>
            <div
              style={{
                padding: '0.5rem 0.7rem',
                borderRadius: '10px',
                backgroundColor: '#FAF3E4',
                border: '1px solid #DFC79D',
              }}
            >
              <strong style={{ color: '#1E5631' }}>Objetivo: </strong>
              <span>{challenge.objective}</span>
            </div>
            <div
              style={{
                padding: '0.5rem 0.7rem',
                borderRadius: '10px',
                backgroundColor: '#FFF5F2',
                border: '1px solid #E5B9B7',
              }}
            >
              <strong style={{ color: '#9B1B1E' }}>Condição de sucesso: </strong>
              <span>{challenge.successCondition}</span>
            </div>
          </div>
        </div>

        {/* Host outcome buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <button
            type="button"
            onClick={() => handleRecordAttempt(true)}
            className="btn-green touch-target"
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>Conseguiu (+1)</span>
          </button>
          <button
            type="button"
            onClick={() => handleRecordAttempt(false)}
            className="btn-primary touch-target"
          >
            <XCircle size={18} aria-hidden="true" />
            <span>Não conseguiu</span>
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button type="button" onClick={onRestart} className="btn-secondary touch-target" style={{ flex: 1 }}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reiniciar Desafios</span>
          </button>
          <button type="button" onClick={onFinish} className="btn-secondary touch-target" style={{ flex: 1 }}>
            <Trophy size={16} aria-hidden="true" />
            <span>Encerrar agora</span>
          </button>
        </div>
      </div>
    </div>
  );
};
