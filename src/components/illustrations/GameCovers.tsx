import React from 'react';
import { GameId } from '../../types/game';

export const HomeHeroIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`hero-art-stage ${className}`.trim()}>
    <img
      src="/art/hero-scene.webp"
      alt="Papai Noel, rena com cachecol natalino, galhos de pinheiro e luzes quentes"
      width={880}
      height={240}
      decoding="sync"
      draggable={false}
      className="hero-art-img"
    />
  </div>
);

export const GameCoverIllustration: React.FC<{
  gameId: GameId;
  alt: string;
  className?: string;
}> = ({ gameId, alt, className = '' }) => (
  <div className={`cover-art-stage ${className}`.trim()}>
    <img
      src={`/art/covers/${gameId}.webp`}
      alt={alt}
      width={640}
      height={300}
      decoding="async"
      draggable={false}
      className="cover-art-img"
    />
  </div>
);
