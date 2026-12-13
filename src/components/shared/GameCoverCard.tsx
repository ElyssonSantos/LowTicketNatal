import React from 'react';
import { ChevronRight } from 'lucide-react';
import { GameCatalogItem } from '../../data/gamesCatalog';
import { GameCoverIllustration } from '../illustrations/GameCovers';

interface GameCoverCardProps {
  game: GameCatalogItem;
  variant: 'home' | 'menu';
  index: number;
  onSelect: () => void;
}

const CARD_CTA_LABEL: Record<GameCatalogItem['id'], string> = {
  quiz: 'Abrir Quiz',
  movies: 'Abrir Filmes',
  memory: 'Abrir Memória',
  challenge: 'Abrir Desafios',
  bingo: 'Abrir Bingo',
};

export const GameCoverCard: React.FC<GameCoverCardProps> = ({
  game,
  variant,
  index,
  onSelect,
}) => {
  const description = variant === 'home' ? game.subtitle : game.rulesSummary;
  const isOddHighlight = index % 2 === 0;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`game-cover-card touch-target game-cover-card--pos-${index + 1}`}
    >
      <div className="game-cover-media">
        <GameCoverIllustration gameId={game.id} alt={`Capa ilustrada de ${game.title}`} />
        <span
          className={`game-cover-badge ${
            isOddHighlight ? 'game-cover-badge--red' : 'game-cover-badge--green'
          }`}
        >
          {game.badge}
        </span>
      </div>

      <div className="game-cover-body">
        <h3 className="game-cover-title font-display">{game.title}</h3>
        <p className="game-cover-desc">{description}</p>
        <div className="game-cover-footer">
          <span className="game-cover-cta">{CARD_CTA_LABEL[game.id]}</span>
          <ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" />
        </div>
      </div>
    </button>
  );
};
