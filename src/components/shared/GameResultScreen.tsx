import React from 'react';
import { LayoutGrid, RotateCcw, Trophy } from 'lucide-react';
import { GAMES_CATALOG } from '../../data/gamesCatalog';
import { GameId, Team } from '../../types/game';
import { RibbonBanner } from '../illustrations/FestiveDecor';

interface GameResultScreenProps {
  gameId: GameId;
  teams: Team[];
  gameScores: Record<string, number>;
  totalScores: Record<string, number>;
  onPlayAgain: () => void;
  onChooseAnotherGame: () => void;
}

export const GameResultScreen: React.FC<GameResultScreenProps> = ({
  gameId,
  teams,
  gameScores,
  totalScores,
  onPlayAgain,
  onChooseAnotherGame,
}) => {
  const gameMeta = GAMES_CATALOG.find((g) => g.id === gameId);

  const sortedByGame = [...teams].sort(
    (a, b) => (gameScores[b.id] ?? 0) - (gameScores[a.id] ?? 0)
  );
  const topGameScore = gameScores[sortedByGame[0]?.id ?? ''] ?? 0;
  const gameWinners = sortedByGame.filter((t) => (gameScores[t.id] ?? 0) === topGameScore);

  const sortedByTotal = [...teams].sort(
    (a, b) => (totalScores[b.id] ?? 0) - (totalScores[a.id] ?? 0)
  );

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <RibbonBanner variant="green">
            <Trophy size={17} aria-hidden="true" />
            <span>Fim de Jogo • {gameMeta?.title}</span>
          </RibbonBanner>

          <h2
            className="font-display"
            style={{
              margin: '0.85rem 0 0.35rem',
              fontSize: 'clamp(1.45rem, 5vw, 1.9rem)',
              color: '#9B1B1E',
            }}
          >
            {topGameScore > 0
              ? gameWinners.length > 1
                ? `Empate: ${gameWinners.map((w) => w.name).join(' & ')}!`
                : `Vitória de ${gameWinners[0]?.name}!`
              : 'Partida encerrada!'}
          </h2>
          <p style={{ margin: 0, color: '#583F2E', fontSize: '1rem' }}>
            Os pontos foram somados ao placar acumulado da família.
          </p>
        </div>

        {/* Placar desta partida */}
        <div className="stitched-card" style={{ padding: '0.95rem', marginBottom: '0.9rem' }}>
          <h3
            className="font-display"
            style={{ margin: '0 0 0.65rem', fontSize: '1.14rem', color: '#1E5631' }}
          >
            Pontos desta partida
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {sortedByGame.map((team, idx) => (
              <div
                key={team.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '11px',
                  backgroundColor: idx === 0 && topGameScore > 0 ? '#F9E7B6' : '#FAF3E4',
                  border: '1.5px solid #DFC79D',
                }}
              >
                <span style={{ fontWeight: 800, fontSize: '1rem', minWidth: 0, overflowWrap: 'break-word' }}>
                  {team.badge} {team.name}
                </span>
                <span
                  className="tabular-nums"
                  style={{ fontWeight: 800, fontSize: '1.15rem', color: '#9B1B1E', flexShrink: 0 }}
                >
                  +{gameScores[team.id] ?? 0} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Placar acumulado da noite */}
        <div className="stitched-card" style={{ padding: '0.95rem', marginBottom: '1.1rem' }}>
          <h3
            className="font-display"
            style={{ margin: '0 0 0.65rem', fontSize: '1.14rem', color: '#9B1B1E' }}
          >
            Placar acumulado da sessão
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {sortedByTotal.map((team, idx) => (
              <div
                key={team.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '11px',
                  backgroundColor: idx === 0 ? '#E5F2E8' : '#FAF3E4',
                  border: `1.5px solid ${idx === 0 ? '#1E5631' : '#DFC79D'}`,
                }}
              >
                <span style={{ fontWeight: 800, fontSize: '1rem', minWidth: 0, overflowWrap: 'break-word' }}>
                  {idx + 1}º • {team.badge} {team.name}
                </span>
                <span
                  className="tabular-nums"
                  style={{ fontWeight: 800, fontSize: '1.15rem', color: '#1E5631', flexShrink: 0 }}
                >
                  {totalScores[team.id] ?? 0} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <button type="button" onClick={onChooseAnotherGame} className="btn-primary touch-target" style={{ width: '100%' }}>
            <LayoutGrid size={18} aria-hidden="true" />
            <span>Escolher outro jogo (manter placar)</span>
          </button>

          <button type="button" onClick={onPlayAgain} className="btn-secondary touch-target" style={{ width: '100%' }}>
            <RotateCcw size={18} aria-hidden="true" />
            <span>Jogar {gameMeta?.title} novamente</span>
          </button>
        </div>
      </div>
    </div>
  );
};
