import React, { useEffect } from 'react';
import { Check, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { BINGO_SYMBOL_MAP } from '../data/bingoData';
import { createMemoryCards } from '../store/useSessionStore';
import { MemoryGameState, Team } from '../types/game';
import { ChristmasSymbolIcon } from '../components/illustrations/ChristmasSymbols';
import { RibbonBanner } from '../components/illustrations/FestiveDecor';

interface MemoryGameProps {
  state: MemoryGameState;
  teams: Team[];
  guardTap: (key: string) => boolean;
  onUpdate: (updater: (m: MemoryGameState) => MemoryGameState) => void;
  onScore: (teamId: string, delta: number, reason: string) => void;
  onRestart: (pairCount?: 6 | 12) => void;
  onFinish: () => void;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({
  state,
  teams,
  guardTap,
  onUpdate,
  onScore,
  onRestart,
  onFinish,
}) => {
  const currentTeam = teams[state.turnTeamIndex % teams.length];
  const matchedCount = state.cards.filter((c) => c.matched).length / 2;

  useEffect(() => {
    if (state.flippedUids.length !== 2 || !state.isChecking) return;
    const [uidA, uidB] = state.flippedUids;
    const cardA = state.cards.find((c) => c.uid === uidA);
    const cardB = state.cards.find((c) => c.uid === uidB);
    if (!cardA || !cardB) return;

    const isMatch = cardA.symbolId === cardB.symbolId;
    const timer = window.setTimeout(
      () => {
        if (isMatch && currentTeam) {
          onScore(
            currentTeam.id,
            1,
            `Par: ${BINGO_SYMBOL_MAP[cardA.symbolId]?.name ?? cardA.symbolId}`
          );
          const updatedCards = state.cards.map((c) =>
            c.uid === uidA || c.uid === uidB ? { ...c, matched: true } : c
          );
          const allMatched = updatedCards.every((c) => c.matched);
          onUpdate((m) => ({
            ...m,
            cards: updatedCards,
            flippedUids: [],
            isChecking: false,
            finished: allMatched,
          }));
          if (allMatched) {
            onFinish();
          }
        } else {
          onUpdate((m) => ({
            ...m,
            flippedUids: [],
            isChecking: false,
            turnTeamIndex: (m.turnTeamIndex + 1) % teams.length,
          }));
        }
      },
      isMatch ? 450 : 950
    );

    return () => window.clearTimeout(timer);
  }, [state.flippedUids, state.isChecking, state.cards, currentTeam, teams.length, onScore, onUpdate, onFinish]);

  const handleCardClick = (uid: string) => {
    if (!guardTap(`memory-card-${uid}`)) return;
    onUpdate((m) => {
      if (m.isChecking || m.flippedUids.length >= 2 || m.flippedUids.includes(uid)) {
        return m;
      }
      const card = m.cards.find((c) => c.uid === uid);
      if (!card || card.matched) return m;

      const nextFlipped = [...m.flippedUids, uid];
      return {
        ...m,
        flippedUids: nextFlipped,
        isChecking: nextFlipped.length === 2,
      };
    });
  };

  const handleSwitchPairCount = (pairs: 6 | 12) => {
    onUpdate((m) => ({
      ...m,
      pairCount: pairs,
      cards: createMemoryCards(pairs),
      flippedUids: [],
      isChecking: false,
      turnTeamIndex: 0,
      finished: false,
    }));
  };

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <RibbonBanner variant="green">Duelo de Memória</RibbonBanner>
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
            Pares: {matchedCount}/{state.pairCount}
          </span>

          {currentTeam && (
            <div className="stage-turn-pill" style={{ border: `2px solid ${currentTeam.color}` }}>
              <span aria-hidden="true">{currentTeam.badge}</span>
              <span>Vez: {currentTeam.name}</span>
            </div>
          )}
        </div>

        {/* Pair count switcher */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.8rem' }}>
          <button
            type="button"
            onClick={() => handleSwitchPairCount(6)}
            className="btn-secondary touch-target"
            style={{
              backgroundColor: state.pairCount === 6 ? '#1E5631' : undefined,
              color: state.pairCount === 6 ? '#FAF3E4' : undefined,
              borderColor: state.pairCount === 6 ? '#1E5631' : undefined,
            }}
          >
            6 pares (12 cartas)
          </button>
          <button
            type="button"
            onClick={() => handleSwitchPairCount(12)}
            className="btn-secondary touch-target"
            style={{
              backgroundColor: state.pairCount === 12 ? '#1E5631' : undefined,
              color: state.pairCount === 12 ? '#FAF3E4' : undefined,
              borderColor: state.pairCount === 12 ? '#1E5631' : undefined,
            }}
          >
            12 pares (24 cartas)
          </button>
        </div>

        <p style={{ margin: '0 0 0.8rem', fontSize: '1rem', color: '#583F2E', textAlign: 'center' }}>
          Acertou o par? Ganha <strong>1 ponto</strong> e joga de novo!
        </p>

        {/* Card grid: fits 320px width naturally! */}
        <div className={`memory-grid memory-grid--${state.pairCount}`}>
          {state.cards.map((card, idx) => {
            const isFlipped = card.matched || state.flippedUids.includes(card.uid);
            const symbolName = BINGO_SYMBOL_MAP[card.symbolId]?.name ?? card.symbolId;

            const tileStateClass = card.matched
              ? 'memory-tile--matched animate-card-flip'
              : isFlipped
              ? 'memory-tile--open animate-card-flip'
              : 'memory-tile--closed';

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(card.uid)}
                disabled={isFlipped || state.isChecking}
                aria-label={isFlipped ? symbolName : `Carta ${idx + 1} fechada`}
                className={`touch-target memory-tile ${tileStateClass}`}
                style={{ cursor: isFlipped || state.isChecking ? 'default' : 'pointer' }}
              >
                {isFlipped ? (
                  <>
                    <ChristmasSymbolIcon
                      id={card.symbolId}
                      size={state.pairCount === 12 ? 36 : 48}
                    />
                    <span
                      style={{
                        fontSize: state.pairCount === 12 ? '0.68rem' : '0.78rem',
                        fontWeight: 800,
                        lineHeight: 1.08,
                        textAlign: 'center',
                        maxWidth: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {symbolName}
                    </span>
                    {card.matched && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '4px',
                          right: '4px',
                          width: '16px',
                          height: '16px',
                          borderRadius: '9999px',
                          backgroundColor: '#1E5631',
                          color: '#FAF3E4',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                    )}
                  </>
                ) : (
                  <Sparkles size={22} color="#E8B949" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => onRestart(state.pairCount)}
            className="btn-secondary touch-target"
            style={{ flex: 1 }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Embaralhar</span>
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
