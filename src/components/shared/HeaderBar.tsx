import React from 'react';
import { ArrowLeft, Monitor, Smartphone, Sparkles, Users } from 'lucide-react';
import { ScreenRoute, ViewMode } from '../../types/game';
import { OfflineBadge } from './OfflineBadge';

interface HeaderBarProps {
  screen: ScreenRoute;
  viewMode: ViewMode;
  onSetViewMode: (mode: ViewMode) => void;
  onGoMenu: () => void;
  onGoTeams: () => void;
  onGoHome: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  screen,
  viewMode,
  onSetViewMode,
  onGoMenu,
  onGoTeams,
  onGoHome,
}) => {
  const isMobileForced = viewMode === 'mobile';
  const isTvForced = viewMode === 'tv';

  return (
    <header className="top-header">
      <div className="top-header-left">
        {screen !== 'home' ? (
          <button
            type="button"
            onClick={screen === 'play' || screen === 'result' ? onGoMenu : onGoHome}
            className="btn-secondary touch-target"
            aria-label={screen === 'play' || screen === 'result' ? 'Voltar aos jogos' : 'Voltar ao início'}
            style={{ padding: '0.45rem 0.85rem' }}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{screen === 'play' || screen === 'result' ? 'Jogos' : 'Início'}</span>
          </button>
        ) : (
          <span className="brand-edition-tag font-display">
            <Sparkles size={14} aria-hidden="true" />
            <span>Natal da Família • 2026</span>
          </span>
        )}
      </div>

      <div className="top-header-right">
        {screen !== 'home' && <OfflineBadge />}

        {screen !== 'home' && screen !== 'teams' && (
          <button
            type="button"
            onClick={onGoTeams}
            className="btn-secondary touch-target"
            style={{ padding: '0.45rem 0.85rem' }}
            aria-label="Editar equipes"
          >
            <Users size={18} aria-hidden="true" />
            <span>Equipes</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onSetViewMode(isMobileForced ? 'auto' : 'mobile')}
          className="btn-secondary touch-target tablet-desktop-only"
          aria-pressed={isMobileForced}
          title="Visualização compacta de celular"
          style={{
            padding: '0.45rem 0.85rem',
            backgroundColor: isMobileForced ? '#1E5631' : undefined,
            color: isMobileForced ? '#FAF3E4' : undefined,
            borderColor: isMobileForced ? '#1E5631' : undefined,
          }}
        >
          <Smartphone size={18} aria-hidden="true" />
          <span>{isMobileForced ? 'Modo Celular: Ligado' : 'Modo Celular'}</span>
        </button>

        <button
          type="button"
          onClick={() => onSetViewMode(isTvForced ? 'auto' : 'tv')}
          className="btn-secondary touch-target tv-desktop-only"
          aria-pressed={isTvForced}
          title="Modo Apresentação para TV"
          style={{
            padding: '0.45rem 0.85rem',
            backgroundColor: isTvForced ? '#E8B949' : undefined,
            color: isTvForced ? '#24130C' : undefined,
            borderColor: isTvForced ? '#FFFDF7' : undefined,
          }}
        >
          <Monitor size={18} aria-hidden="true" />
          <span>{isTvForced ? 'Modo TV: Ligado' : 'Modo TV'}</span>
        </button>
      </div>
    </header>
  );
};
