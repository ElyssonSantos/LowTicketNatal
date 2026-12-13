import React, { useState } from 'react';
import { Undo2 } from 'lucide-react';
import { ScoreAction, Team } from '../../types/game';

interface ScoreboardBarProps {
  teams: Team[];
  totalScores: Record<string, number>;
  activeTeamIndex?: number;
  canUndo: boolean;
  onUndo: () => ScoreAction | null;
}

export const ScoreboardBar: React.FC<ScoreboardBarProps> = ({
  teams,
  totalScores,
  activeTeamIndex,
  canUndo,
  onUndo,
}) => {
  const [undoBanner, setUndoBanner] = useState<string | null>(null);

  const handleUndo = () => {
    const undone = onUndo();
    if (undone) {
      const teamName = teams.find((t) => t.id === undone.teamId)?.name ?? 'Equipe';
      const sign = undone.appliedDelta >= 0 ? `+${undone.appliedDelta}` : `${undone.appliedDelta}`;
      setUndoBanner(`Desfeito: ${sign} pt (${teamName} — ${undone.reason})`);
      setTimeout(() => setUndoBanner(null), 3500);
    }
  };

  return (
    <section
      aria-label="Placar da sessão"
      className="cream-plaque"
      style={{ padding: '0.7rem 0.8rem', marginBottom: '0.85rem' }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          marginBottom: '0.55rem',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: '0.88rem',
            color: '#583F2E',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          Placar acumulado
        </span>
        {canUndo && (
          <button
            type="button"
            onClick={handleUndo}
            className="btn-secondary touch-target"
            style={{
              minHeight: '44px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.88rem',
            }}
          >
            <Undo2 size={16} aria-hidden="true" />
            <span>Desfazer ponto</span>
          </button>
        )}
      </div>

      {undoBanner && (
        <div
          role="status"
          aria-live="polite"
          style={{
            marginBottom: '0.55rem',
            padding: '0.45rem 0.7rem',
            borderRadius: '10px',
            backgroundColor: '#FFF3CD',
            border: '1.5px solid #D4A24C',
            color: '#583F2E',
            fontSize: '0.88rem',
            fontWeight: 700,
          }}
        >
          {undoBanner}
        </div>
      )}

      <div className="score-grid">
        {teams.map((team, idx) => {
          const isTurn = activeTeamIndex === idx;
          const pts = totalScores[team.id] ?? 0;
          return (
            <div
              key={team.id}
              className="score-team-card"
              style={{
                backgroundColor: isTurn ? '#FFFDF7' : '#F6EBD4',
                border: isTurn ? `2.5px solid ${team.color}` : '1.5px solid #DFC79D',
                boxShadow: isTurn ? '0 3px 10px rgba(155, 27, 30, 0.14)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', minWidth: 0, flex: 1 }}>
                <span aria-hidden="true" style={{ fontSize: '1.1rem', flexShrink: 0 }}>
                  {team.badge}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      color: '#24130C',
                      lineHeight: 1.18,
                      overflowWrap: 'break-word',
                    }}
                  >
                    {team.name}
                  </div>
                  {isTurn && (
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: team.color,
                        textTransform: 'uppercase',
                        letterSpacing: '0.03em',
                        whiteSpace: 'nowrap',
                        marginTop: '0.1rem',
                      }}
                    >
                      ★ Vez agora
                    </div>
                  )}
                </div>
              </div>
              <span
                key={`${team.id}-${pts}`}
                className="tabular-nums animate-reveal-item"
                style={{
                  fontWeight: 800,
                  fontSize: '1.18rem',
                  color: '#9B1B1E',
                  flexShrink: 0,
                  minWidth: '1.4rem',
                  textAlign: 'right',
                }}
              >
                {pts}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
