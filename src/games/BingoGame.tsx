import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  SearchCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  BINGO_CARTELAS,
  BINGO_SYMBOLS,
  BINGO_SYMBOL_MAP,
  validateBingoCartela,
} from '../data/bingoData';
import { BingoGameState, BingoSymbolId, Team } from '../types/game';
import { ChristmasSymbolIcon } from '../components/illustrations/ChristmasSymbols';
import { RibbonBanner } from '../components/illustrations/FestiveDecor';

interface BingoGameProps {
  state: BingoGameState;
  teams: Team[];
  guardTap: (key: string) => boolean;
  onDrawSymbol: () => BingoSymbolId | null;
  onUpdate: (updater: (b: BingoGameState) => BingoGameState) => void;
  onScore: (teamId: string, delta: number, reason: string) => void;
  onRestart: () => void;
  onFinish: () => void;
}

export const BingoGame: React.FC<BingoGameProps> = ({
  state,
  teams,
  guardTap,
  onDrawSymbol,
  onUpdate,
  onScore,
  onRestart,
  onFinish,
}) => {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedCartelaNum, setSelectedCartelaNum] = useState<number>(1);
  const [selectedWinnerTeamId, setSelectedWinnerTeamId] = useState<string>(teams[0]?.id ?? '');
  const [checkRequested, setCheckRequested] = useState(false);

  const currentSymbol = state.currentSymbolId ? BINGO_SYMBOL_MAP[state.currentSymbolId] : null;
  const remainingCount = BINGO_SYMBOLS.length - state.drawnIds.length;
  const selectedCartela = BINGO_CARTELAS.find((c) => c.number === selectedCartelaNum);
  const validation = validateBingoCartela(selectedCartelaNum, state.drawnIds);
  const effectiveWinnerTeamId = teams.some((t) => t.id === selectedWinnerTeamId)
    ? selectedWinnerTeamId
    : teams[0]?.id ?? '';

  const handleDraw = () => {
    if (remainingCount === 0) return;
    if (!guardTap('bingo-draw')) return;
    setCheckRequested(false);
    onDrawSymbol();
  };

  const handleAwardBingo = () => {
    if (!validation.isWinner || !validation.winningLineType) return;
    if (!effectiveWinnerTeamId) return;
    if (!guardTap(`bingo-win-${selectedCartelaNum}-${state.drawnIds.length}`)) return;

    onScore(
      effectiveWinnerTeamId,
      1,
      `Bingo Cartela ${String(selectedCartelaNum).padStart(2, '0')} (${validation.winningLineType})`
    );
    onUpdate((b) => ({
      ...b,
      winners: [
        ...b.winners,
        {
          teamId: effectiveWinnerTeamId,
          cartelaNumber: selectedCartelaNum,
          lineType: validation.winningLineType ?? 'Linha',
        },
      ],
    }));
    setCheckRequested(false);
  };

  const handleNewRound = () => {
    setCheckRequested(false);
    onRestart();
  };

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <RibbonBanner>Bingo Natalino Digital</RibbonBanner>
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
            Sorteados: {state.drawnIds.length} de {BINGO_SYMBOLS.length}
          </span>

          <button
            type="button"
            onClick={handleNewRound}
            className="btn-secondary touch-target"
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.9rem' }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Nova rodada</span>
          </button>
        </div>

        <div className="tv-bingo-grid">
          <div>
            {/* Large current drawn symbol stage */}
            <div className="stitched-card bingo-draw-stage">
              {currentSymbol ? (
                <div key={currentSymbol.id} className="animate-reveal-item">
                  <div
                    className="tv-bingo-symbol"
                    style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}
                  >
                    <ChristmasSymbolIcon id={currentSymbol.id} size={116} />
                  </div>
                  <div
                    className="tv-bingo-name font-display"
                    style={{ fontSize: '1.75rem', fontWeight: 800, color: '#9B1B1E', lineHeight: 1.15 }}
                  >
                    {currentSymbol.name}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#583F2E', marginTop: '0.25rem', fontWeight: 700 }}>
                    Último símbolo sorteado (#{state.drawnIds.length})
                  </div>
                </div>
              ) : (
                <div style={{ padding: '0.6rem 0', color: '#583F2E' }}>
                  <Sparkles size={38} color="#D4A24C" aria-hidden="true" />
                  <p style={{ margin: '0.45rem 0 0', fontWeight: 700, fontSize: '1.05rem' }}>
                    Toque em <strong>Sortear símbolo</strong> para iniciar a rodada!
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleDraw}
              disabled={remainingCount === 0}
              className="btn-primary touch-target"
              style={{ width: '100%', marginBottom: '0.8rem' }}
            >
              <Sparkles size={18} aria-hidden="true" />
              <span className="tabular-nums">
                {remainingCount > 0
                  ? `Sortear símbolo (${remainingCount} restantes)`
                  : 'Todos os 24 símbolos sorteados'}
              </span>
            </button>

            {/* Expandable draw history */}
            <div className="cream-plaque" style={{ padding: '0.55rem 0.8rem', marginBottom: '0.85rem' }}>
              <button
                type="button"
                onClick={() => setHistoryOpen((o) => !o)}
                aria-expanded={historyOpen}
                className="touch-target"
                style={{
                  width: '100%',
                  minHeight: '44px',
                  background: 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: 800,
                  fontSize: '0.98rem',
                  color: '#24130C',
                  cursor: 'pointer',
                  padding: '0.2rem 0',
                }}
              >
                <span className="tabular-nums">Histórico do sorteio ({state.drawnIds.length})</span>
                {historyOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {historyOpen && (
                <div className="bingo-history-grid">
                  {state.drawnIds.length === 0 ? (
                    <span style={{ fontSize: '0.95rem', color: '#583F2E', gridColumn: '1 / -1' }}>
                      Nenhum símbolo sorteado ainda.
                    </span>
                  ) : (
                    state.drawnIds.map((id, idx) => (
                      <div
                        key={id}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          padding: '0.4rem',
                          borderRadius: '10px',
                          backgroundColor: idx === 0 ? '#F9E7B6' : '#FFFDF7',
                          border: `1.5px solid ${idx === 0 ? '#9B1B1E' : '#DFC79D'}`,
                        }}
                      >
                        <ChristmasSymbolIcon id={id} size={36} />
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textAlign: 'center',
                            marginTop: '0.2rem',
                            lineHeight: 1.15,
                            color: '#24130C',
                          }}
                        >
                          {BINGO_SYMBOL_MAP[id]?.name}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right/Lower column: Cartela validator */}
          <div className="stitched-card" style={{ padding: '0.95rem', marginBottom: '0.85rem' }}>
            <h3
              className="font-display"
              style={{ margin: '0 0 0.6rem', fontSize: '1.18rem', color: '#1E5631' }}
            >
              Conferir cartela impressa
            </h3>

            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <select
                aria-label="Selecionar número da cartela"
                value={selectedCartelaNum}
                onChange={(e) => {
                  setSelectedCartelaNum(Number(e.target.value));
                  setCheckRequested(false);
                }}
                className="touch-target"
                style={{
                  flex: 1,
                  minWidth: '140px',
                  minHeight: '46px',
                  padding: '0.4rem 0.65rem',
                  borderRadius: '11px',
                  border: '2px solid #D4A24C',
                  backgroundColor: '#FFFDF7',
                  fontWeight: 800,
                  fontSize: '16px',
                  color: '#24130C',
                }}
              >
                {BINGO_CARTELAS.map((c) => (
                  <option key={c.number} value={c.number}>
                    {c.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setCheckRequested(true)}
                className="btn-green touch-target"
                style={{ flex: 1, minWidth: '140px' }}
              >
                <SearchCheck size={18} aria-hidden="true" />
                <span>Validar cartela</span>
              </button>
            </div>

            {selectedCartela && (
              <div className="bingo-cartela-grid">
                {selectedCartela.grid.map((cell, idx) => {
                  const isDrawn = cell === 'LIVRE' || state.drawnIds.includes(cell);
                  const isWinningCell =
                    checkRequested && validation.isWinner && validation.winningIndices.includes(idx);

                  return (
                    <div
                      key={idx}
                      style={{
                        aspectRatio: '1 / 1',
                        borderRadius: '9px',
                        border: isWinningCell
                          ? '2.5px solid #1E5631'
                          : isDrawn
                          ? '1.5px solid #D4A24C'
                          : '1px solid #DFC79D',
                        backgroundColor: isWinningCell
                          ? '#CDE8D4'
                          : isDrawn
                          ? '#F9E7B6'
                          : '#FFFDF7',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.15rem',
                        textAlign: 'center',
                      }}
                      title={cell === 'LIVRE' ? 'Centro LIVRE' : BINGO_SYMBOL_MAP[cell]?.name}
                    >
                      {cell === 'LIVRE' ? (
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#9B1B1E' }}>
                          LIVRE
                        </span>
                      ) : (
                        <ChristmasSymbolIcon id={cell} size={28} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {checkRequested && (
              <div
                role="status"
                aria-live="polite"
                className="animate-reveal-item"
                style={{
                  padding: '0.8rem',
                  borderRadius: '12px',
                  backgroundColor: validation.isWinner ? '#E3F3E7' : '#FBEAE8',
                  border: `2px solid ${validation.isWinner ? '#1E5631' : '#C42529'}`,
                }}
              >
                {validation.isWinner ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontWeight: 800,
                        color: '#133A20',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <CheckCircle2 size={20} color="#1E5631" aria-hidden="true" />
                      <span>
                        BINGO válido na Cartela {String(selectedCartelaNum).padStart(2, '0')} (
                        {validation.winningLineType})!
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                        Escolha a equipe vencedora (+1 pt):
                      </label>
                      <select
                        aria-label="Equipe vencedora do Bingo"
                        value={effectiveWinnerTeamId}
                        onChange={(e) => setSelectedWinnerTeamId(e.target.value)}
                        className="touch-target"
                        style={{
                          minHeight: '46px',
                          padding: '0.4rem 0.65rem',
                          borderRadius: '10px',
                          border: '2px solid #1E5631',
                          backgroundColor: '#FFFDF7',
                          fontWeight: 800,
                          fontSize: '16px',
                        }}
                      >
                        {teams.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.badge} {t.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAwardBingo}
                        className="btn-green touch-target"
                        style={{ width: '100%' }}
                      >
                        <Trophy size={18} aria-hidden="true" />
                        <span>Confirmar vitória (+1 ponto)</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontWeight: 800,
                      color: '#781114',
                    }}
                  >
                    <XCircle size={20} color="#C42529" aria-hidden="true" />
                    <span>
                      Ainda não completou nenhuma linha, coluna ou diagonal na Cartela{' '}
                      {String(selectedCartelaNum).padStart(2, '0')}.
                    </span>
                  </div>
                )}
              </div>
            )}

            {state.winners.length > 0 && (
              <div style={{ marginTop: '0.7rem', fontSize: '0.92rem', color: '#1E5631', fontWeight: 700 }}>
                Vitórias registradas nesta rodada:{' '}
                {state.winners
                  .map((w) => {
                    const t = teams.find((team) => team.id === w.teamId);
                    return `${t?.name ?? 'Equipe'} (Cartela ${String(w.cartelaNumber).padStart(2, '0')})`;
                  })
                  .join(', ')}
              </div>
            )}
          </div>
        </div>

        <button type="button" onClick={onFinish} className="btn-secondary touch-target" style={{ width: '100%' }}>
          <Trophy size={16} aria-hidden="true" />
          <span>Encerrar Bingo e ver placar</span>
        </button>
      </div>
    </div>
  );
};
