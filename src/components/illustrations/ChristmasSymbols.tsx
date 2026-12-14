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
