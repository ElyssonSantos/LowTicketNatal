import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { QuizGameState, Team } from '../types/game';
import { TimerControl } from '../components/shared/TimerControl';
import { RibbonBanner } from '../components/illustrations/FestiveDecor';

interface QuizGameProps {
  state: QuizGameState;
  teams: Team[];
  guardTap: (key: string) => boolean;
  onUpdate: (updater: (q: QuizGameState) => QuizGameState) => void;
  onScore: (teamId: string, delta: number, reason: string) => void;
  onRestart: () => void;
  onFinish: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const QuizGame: React.FC<QuizGameProps> = ({
  state,
  teams,
  guardTap,
  onUpdate,
  onScore,
  onRestart,
  onFinish,
}) => {
  const question = QUIZ_QUESTIONS[state.currentIndex];
  const currentTeam = teams[state.turnTeamIndex % teams.length];
  const isLast = state.currentIndex >= QUIZ_QUESTIONS.length - 1;

  if (!question) {
    return null;
  }

  const handleSelectOption = (idx: number) => {
    if (state.isRevealed) return;
    onUpdate((q) => ({ ...q, selectedOption: idx }));
  };

  const handleConfirmAnswer = () => {
    if (state.selectedOption === null || state.isRevealed) return;
    if (!guardTap(`quiz-step-${question.id}`)) return;

    const isCorrect = state.selectedOption === question.correctIndex;
    if (isCorrect && currentTeam) {
      onScore(currentTeam.id, 1, `Quiz #${question.id}`);
    }
    onUpdate((q) => ({ ...q, isRevealed: true }));
  };

  const handleTimerExpire = () => {
    onUpdate((q) => (q.isRevealed ? q : { ...q, isRevealed: true }));
  };

  const handleNextQuestion = () => {
    if (!guardTap(`quiz-step-${question.id}`)) return;
    if (isLast) {
      onFinish();
      return;
    }
    onUpdate((q) => ({
      ...q,
      currentIndex: q.currentIndex + 1,
      turnTeamIndex: (q.turnTeamIndex + 1) % teams.length,
      selectedOption: null,
      isRevealed: false,
    }));
  };

  const isCorrect = state.selectedOption === question.correctIndex;

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <RibbonBanner>Quiz da Ceia</RibbonBanner>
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
            Pergunta {state.currentIndex + 1} de {QUIZ_QUESTIONS.length}
          </span>

          {currentTeam && (
            <div
              className="stage-turn-pill"
              style={{ border: `2px solid ${currentTeam.color}` }}
            >
              <span aria-hidden="true">{currentTeam.badge}</span>
              <span>Vez: {currentTeam.name}</span>
            </div>
          )}
        </div>

        {!state.isRevealed && (
          <TimerControl
            initialSeconds={state.timerSeconds}
            allowDurationChange
            onDurationChange={(sec) => onUpdate((q) => ({ ...q, timerSeconds: sec }))}
            onExpire={handleTimerExpire}
            resetKey={question.id}
            label="Tempo da pergunta"
          />
        )}

        {/* Question card */}
        <div className="stitched-card" style={{ padding: '1.05rem', marginBottom: '0.85rem' }}>
          <h2
            className="tv-question font-display"
            style={{
              margin: 0,
              fontSize: '1.25rem',
              lineHeight: 1.35,
              color: '#24130C',
            }}
          >
            {question.question}
          </h2>
        </div>

        {/* 4 alternatives in 1 column, >=44px full-row touchable */}
        <div className="quiz-options-stack">
          {question.options.map((opt, idx) => {
            const isSelected = state.selectedOption === idx;
            const isRightOption = idx === question.correctIndex;

            let bg = '#FFFDF7';
            let border = '#D4A24C';
            let textColor = '#24130C';

            if (state.isRevealed) {
              if (isRightOption) {
                bg = '#E3F3E7';
                border = '#1E5631';
                textColor = '#133A20';
              } else if (isSelected && !isRightOption) {
                bg = '#FBEAE8';
                border = '#C42529';
                textColor = '#781114';
              }
            } else if (isSelected) {
              bg = '#F9E7B6';
              border = '#9B1B1E';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={state.isRevealed}
                onClick={() => handleSelectOption(idx)}
                className="tv-option quiz-option-btn touch-target"
                style={{
                  border: `2.5px solid ${border}`,
                  backgroundColor: bg,
                  color: textColor,
                  cursor: state.isRevealed ? 'default' : 'pointer',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '9999px',
                      backgroundColor:
                        state.isRevealed && isRightOption
                          ? '#1E5631'
                          : isSelected
                          ? '#9B1B1E'
                          : '#F1E3C6',
                      color:
                        (state.isRevealed && isRightOption) || isSelected ? '#FAF3E4' : '#24130C',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      flexShrink: 0,
                    }}
                  >
                    {OPTION_LABELS[idx]}
                  </span>
                  <span style={{ minWidth: 0, overflowWrap: 'break-word' }}>{opt}</span>
                </span>

                <span style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  {!state.isRevealed && isSelected && (
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#9B1B1E',
                        backgroundColor: '#FFFDF7',
                        border: '1px solid #9B1B1E',
                        padding: '0.15rem 0.48rem',
                        borderRadius: '9999px',
                      }}
                    >
                      Marcada
                    </span>
                  )}
                  {state.isRevealed && isRightOption && (
                    <CheckCircle2 size={22} color="#1E5631" aria-label="Resposta correta" />
                  )}
                  {state.isRevealed && isSelected && !isRightOption && (
                    <XCircle size={22} color="#C42529" aria-label="Resposta incorreta" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Confirm or Reveal feedback */}
        {!state.isRevealed ? (
          <button
            type="button"
            disabled={state.selectedOption === null}
            onClick={handleConfirmAnswer}
            className="btn-primary touch-target"
            style={{ width: '100%', marginBottom: '0.7rem' }}
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>
              {state.selectedOption === null
                ? 'Selecione uma alternativa'
                : 'Confirmar resposta'}
            </span>
          </button>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="animate-reveal-item"
            style={{
              padding: '0.9rem',
              borderRadius: '14px',
              marginBottom: '0.8rem',
              backgroundColor:
                state.selectedOption === null
                  ? '#FFF3CD'
                  : isCorrect
                  ? '#E3F3E7'
                  : '#FBEAE8',
              border: `2px solid ${
                state.selectedOption === null
                  ? '#D4A24C'
                  : isCorrect
                  ? '#1E5631'
                  : '#C42529'
              }`,
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: '1.05rem',
                marginBottom: '0.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              {state.selectedOption === null ? (
                <span>Tempo esgotado! Nenhum ponto marcado.</span>
              ) : isCorrect ? (
                <>
                  <CheckCircle2 size={20} color="#1E5631" aria-hidden="true" />
                  <span>Acertou! +1 ponto para {currentTeam?.name}</span>
                </>
              ) : (
                <>
                  <XCircle size={20} color="#C42529" aria-hidden="true" />
                  <span>Não foi dessa vez! (0 pontos)</span>
                </>
              )}
            </div>
            <p style={{ margin: 0, fontSize: '1rem', color: '#24130C' }}>
              {question.explanation}
            </p>
          </div>
        )}

        {state.isRevealed && (
          <button
            type="button"
            onClick={handleNextQuestion}
            className="btn-green touch-target"
            style={{ width: '100%', marginBottom: '0.7rem' }}
          >
            <span>{isLast ? 'Ver resultado final' : 'Próxima pergunta'}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}

        {/* Secondary match controls */}
        <div
          style={{
            display: 'flex',
            gap: '0.55rem',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginTop: '0.25rem',
          }}
        >
          <button type="button" onClick={onRestart} className="btn-secondary touch-target" style={{ flex: 1 }}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>Reiniciar Quiz</span>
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
