import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

interface TimerControlProps {
  initialSeconds: number;
  autoStart?: boolean;
  onExpire?: () => void;
  allowDurationChange?: boolean;
  onDurationChange?: (seconds: number) => void;
  resetKey?: string | number;
  label?: string;
}

function playBeepChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Ignore audio context restrictions
  }
}

export const TimerControl: React.FC<TimerControlProps> = ({
  initialSeconds,
  autoStart = false,
  onExpire,
  allowDurationChange = false,
  onDurationChange,
  resetKey,
  label = 'Cronômetro',
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(autoStart);
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setRunning(autoStart);
    expiredRef.current = false;
  }, [initialSeconds, autoStart, resetKey]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          if (!expiredRef.current) {
            expiredRef.current = true;
            playBeepChime();
            onExpireRef.current?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const ratio = initialSeconds > 0 ? Math.max(0, Math.min(1, secondsLeft / initialSeconds)) : 0;
  const isDanger = secondsLeft <= 5 && secondsLeft > 0;
  const isZero = secondsLeft === 0;
  const statusText = isZero
    ? 'Tempo esgotado'
    : running
    ? 'Contando...'
    : secondsLeft < initialSeconds
    ? 'Pausado'
    : 'Pronto';

  return (
    <div
      className="cream-plaque"
      style={{
        padding: '0.75rem 0.85rem',
        marginBottom: '0.85rem',
        borderColor: isZero ? '#C42529' : isDanger ? '#EA8C24' : '#D4A24C',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Timer size={22} color={isZero || isDanger ? '#C42529' : '#1E5631'} aria-hidden="true" />
          <div>
            <div style={{ fontWeight: 800, color: '#583F2E', fontSize: '0.82rem', lineHeight: 1.1 }}>
              {label}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.45rem' }}>
              <span
                className="tv-timer font-display tabular-nums"
                style={{
                  fontWeight: 800,
                  fontSize: '1.65rem',
                  lineHeight: 1.05,
                  color: isZero || isDanger ? '#C42529' : '#1E5631',
                  minWidth: '3.2rem',
                }}
                aria-live="polite"
              >
                {secondsLeft}s
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  padding: '0.12rem 0.48rem',
                  borderRadius: '9999px',
                  backgroundColor: isZero ? '#FBEAE8' : running ? '#E3F3E7' : '#F1E3C6',
                  color: isZero ? '#9B1B1E' : running ? '#133A20' : '#583F2E',
                }}
              >
                {statusText}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          {allowDurationChange && onDurationChange && (
            <select
              aria-label="Tempo do cronômetro"
              value={initialSeconds}
              onChange={(e) => onDurationChange(Number(e.target.value))}
              className="touch-target"
              style={{
                minHeight: '44px',
                padding: '0.35rem 0.55rem',
                borderRadius: '10px',
                border: '2px solid #D4A24C',
                backgroundColor: '#FFFDF7',
                fontWeight: 800,
                color: '#24130C',
                fontSize: '16px',
              }}
            >
              <option value={15}>15s</option>
              <option value={30}>30s</option>
              <option value={45}>45s</option>
              <option value={60}>60s</option>
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              if (secondsLeft === 0) {
                expiredRef.current = false;
                setSecondsLeft(initialSeconds);
                setRunning(true);
              } else {
                setRunning((r) => !r);
              }
            }}
            className={running ? 'btn-secondary touch-target' : 'btn-green touch-target'}
            style={{ minHeight: '44px', padding: '0.45rem 0.9rem', fontSize: '0.95rem' }}
          >
            {running ? (
              <>
                <Pause size={17} aria-hidden="true" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play size={17} aria-hidden="true" />
                <span>{secondsLeft === 0 ? 'Recomeçar' : 'Iniciar'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              expiredRef.current = false;
              setRunning(false);
              setSecondsLeft(initialSeconds);
            }}
            className="btn-secondary touch-target"
            style={{ minHeight: '44px', minWidth: '44px', padding: '0.45rem' }}
            aria-label="Reiniciar cronômetro"
          >
            <RotateCcw size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: '0.55rem',
          height: '8px',
          borderRadius: '9999px',
          backgroundColor: '#EBD9B5',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: '100%',
            transform: `scaleX(${ratio})`,
            transformOrigin: 'left center',
            backgroundColor: isZero || isDanger ? '#C42529' : '#1E5631',
            transition: 'transform 220ms linear, background-color 180ms ease',
          }}
        />
      </div>
    </div>
  );
};
