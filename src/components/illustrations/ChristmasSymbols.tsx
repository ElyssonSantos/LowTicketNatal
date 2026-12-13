import React from 'react';
import { BINGO_SYMBOL_MAP } from '../../data/bingoData';
import { BingoSymbolId } from '../../types/game';

interface SymbolIconProps {
  id: BingoSymbolId;
  size?: number;
  className?: string;
}

export const ChristmasSymbolIcon: React.FC<SymbolIconProps> = ({
  id,
  size = 48,
  className = '',
}) => {
  const label = BINGO_SYMBOL_MAP[id]?.name ?? id;

  // Símbolos adicionados para igualar o bingo aos PDFs (30 símbolos):
  // ainda sem ilustração WebP, usam emoji até a arte final existir.
  const EMOJI_FALLBACK: Partial<Record<BingoSymbolId, string>> = {
    presepio: '👶',
    coroa: '👑',
    peru: '🦃',
    taca: '🥂',
    castical: '🕯️',
    sino_igreja: '🔔',
  };
  const emoji = EMOJI_FALLBACK[id];
  if (emoji) {
    return (
      <span
        aria-hidden="true"
        data-symbol-label={label}
        className={`symbol-artwork ${className}`.trim()}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          fontSize: `${Math.round(size * 0.8)}px`,
          lineHeight: `${size}px`,
          textAlign: 'center',
          display: 'block',
          flexShrink: 0,
        }}
      >
        {emoji}
      </span>
    );
  }

  return (
    <img
      src={`/art/symbols/${id}.webp`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      draggable={false}
      className={`symbol-artwork ${className}`.trim()}
      data-symbol-label={label}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
};
