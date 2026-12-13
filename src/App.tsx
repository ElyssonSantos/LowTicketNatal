import React, { useState } from 'react';
import { Play, Trash2, Users } from 'lucide-react';
import { GAMES_CATALOG } from './data/gamesCatalog';
import { useSessionStore } from './store/useSessionStore';
import { HomeHeroIllustration } from './components/illustrations/GameCovers';
import { RibbonBanner } from './components/illustrations/FestiveDecor';
import { HeaderBar } from './components/shared/HeaderBar';
import { ScoreboardBar } from './components/shared/ScoreboardBar';
import { TeamSetupScreen } from './components/shared/TeamSetupScreen';
import { GameResultScreen } from './components/shared/GameResultScreen';
import { GameCoverCard } from './components/shared/GameCoverCard';
import { OfflineBadge } from './components/shared/OfflineBadge';
import { QuizGame } from './games/QuizGame';
import { MoviesGame } from './games/MoviesGame';
import { MemoryGame } from './games/MemoryGame';
import { ChallengeGame } from './games/ChallengeGame';
import { BingoGame } from './games/BingoGame';
import { GameId } from './types/game';

export const App: React.FC = () => {
  const {
    session,
    guardTap,
    setScreen,
    setViewMode,
    saveTeams,
    openGame,
    restartGame,
    finishGame,
    applyScore,
    undoLastScore,
    updateQuiz,
    updateMovies,
    updateMemory,
    updateChallenge,
    updateBingo,
    drawBingoSymbol,
    clearEntireSession,
  } = useSessionStore();

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const activeTurnIndex =
    session.activeGameId === 'quiz'
      ? session.quiz?.turnTeamIndex
      : session.activeGameId === 'movies'
      ? session.movies?.turnTeamIndex
      : session.activeGameId === 'memory'
      ? session.memory?.turnTeamIndex
      : session.activeGameId === 'challenge'
      ? session.challenge?.turnTeamIndex
      : undefined;

  const getGameScoresMap = (gameId: GameId): Record<string, number> => {
    if (gameId === 'quiz') return session.quiz?.resultsByTeam ?? {};
    if (gameId === 'movies') return session.movies?.resultsByTeam ?? {};
    if (gameId === 'memory') return session.memory?.matchedPairsByTeam ?? {};
    if (gameId === 'challenge') return session.challenge?.resultsByTeam ?? {};
    if (gameId === 'bingo') return session.bingo?.resultsByTeam ?? {};
    return {};
  };

  const hasAnyScore = Object.values(session.totalScores).some((v) => v > 0);
  const viewMode = session.viewMode ?? (session.tvMode ? 'tv' : 'auto');
  const isWideView = (session.screen === 'home' || session.screen === 'menu') && viewMode !== 'mobile';

  return (
    <div
      className={`app-backdrop ${viewMode === 'tv' ? 'tv-mode' : ''} ${
        viewMode === 'mobile' ? 'mobile-view-mode' : ''
      }`.trim()}
    >
      <div className={`app-shell ${isWideView ? 'app-shell--wide' : ''}`}>
        <HeaderBar
          screen={session.screen}
          viewMode={viewMode}
          onSetViewMode={setViewMode}
          onGoMenu={() => setScreen('menu')}
          onGoTeams={() => setScreen('teams')}
          onGoHome={() => setScreen('home')}
        />

        <main>
          {session.screen === 'home' && (
            <div>
              <div className="candy-cane-frame">
                <div className="candy-cane-inner hero-card-inner">
                  <HomeHeroIllustration />

                  <div className="hero-plaque-overlap">
                    <h1 className="hero-title font-display">Natal da Família</h1>
                    <p className="hero-subtitle">
                      Cinco jogos festivos em português para reunir pais, filhos, avós e amigos em
                      torno de uma única tela.
                    </p>

                    <div className={`hero-cta-group ${hasAnyScore ? 'hero-cta-group--split' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setScreen(hasAnyScore ? 'menu' : 'teams')}
                        className="btn-primary touch-target"
                        style={{ width: '100%', minHeight: '52px', fontSize: '1.1rem' }}
                      >
                        <Play size={20} aria-hidden="true" />
                        <span>{hasAnyScore ? 'Continuar jogando' : 'Começar a jogar'}</span>
                      </button>

                      {hasAnyScore && (
                        <button
                          type="button"
                          onClick={() => setScreen('teams')}
                          className="btn-secondary touch-target"
                          style={{ width: '100%', minHeight: '52px' }}
                        >
                          <Users size={18} aria-hidden="true" />
                          <span>Configurar equipes</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="collection-heading-wrap">
                <span className="collection-heading-line" aria-hidden="true" />
                <h2 className="collection-heading font-display">Os 5 jogos da coleção</h2>
                <span className="collection-heading-line" aria-hidden="true" />
              </div>

              <div className="game-grid game-grid--editorial">
                {GAMES_CATALOG.map((game, idx) => (
                  <GameCoverCard
                    key={game.id}
                    game={game}
                    variant="home"
                    index={idx}
                    onSelect={() => openGame(game.id)}
                  />
                ))}
              </div>

              <footer
                style={{
                  marginTop: '1.25rem',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <OfflineBadge />
              </footer>
            </div>
          )}

          {session.screen === 'teams' && (
            <TeamSetupScreen initialTeams={session.teams} onSaveTeams={saveTeams} />
          )}

          {session.screen === 'menu' && (
            <div>
              <ScoreboardBar
                teams={session.teams}
                totalScores={session.totalScores}
                canUndo={session.scoreHistory.length > 0}
                onUndo={undoLastScore}
              />

              <div className="candy-cane-frame" style={{ marginBottom: '0.95rem' }}>
                <div className="candy-cane-inner">
                  <div style={{ textAlign: 'center', marginBottom: '0.9rem' }}>
                    <RibbonBanner>Escolha o próximo jogo</RibbonBanner>
                  </div>

                  <div className="game-grid game-grid--editorial">
                    {GAMES_CATALOG.map((game, idx) => (
                      <GameCoverCard
                        key={game.id}
                        game={game}
                        variant="menu"
                        index={idx}
                        onSelect={() => openGame(game.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Confirmation before clearing entire session */}
              {!confirmClearOpen ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(true)}
                  className="btn-secondary touch-target"
                  style={{ width: '100%', color: '#9B1B1E' }}
                >
                  <Trash2 size={17} aria-hidden="true" />
                  <span>Apagar sessão e zerar placar</span>
                </button>
              ) : (
                <div
                  role="alertdialog"
                  aria-label="Confirmar limpeza da sessão"
                  className="cream-plaque"
                  style={{ padding: '0.95rem', borderColor: '#C42529' }}
                >
                  <p style={{ margin: '0 0 0.75rem', fontWeight: 800, color: '#9B1B1E', fontSize: '1rem' }}>
                    Tem certeza que deseja apagar todas as equipes, pontos e partidas em andamento?
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                    <button
                      type="button"
                      onClick={() => setConfirmClearOpen(false)}
                      className="btn-secondary touch-target"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmClearOpen(false);
                        clearEntireSession();
                      }}
                      className="btn-primary touch-target"
                    >
                      Sim, apagar tudo
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {session.screen === 'play' && session.activeGameId && (
            <div>
              <ScoreboardBar
                teams={session.teams}
                totalScores={session.totalScores}
                activeTeamIndex={activeTurnIndex}
                canUndo={session.scoreHistory.length > 0}
                onUndo={undoLastScore}
              />

              {session.activeGameId === 'quiz' && session.quiz && (
                <QuizGame
                  state={session.quiz}
                  teams={session.teams}
                  guardTap={guardTap}
                  onUpdate={updateQuiz}
                  onScore={(teamId, delta, reason) => applyScore(teamId, 'quiz', delta, reason)}
                  onRestart={() => restartGame('quiz')}
                  onFinish={() => finishGame('quiz')}
                />
              )}

              {session.activeGameId === 'movies' && session.movies && (
                <MoviesGame
                  state={session.movies}
                  teams={session.teams}
                  totalScores={session.totalScores}
                  guardTap={guardTap}
                  onUpdate={updateMovies}
                  onScore={(teamId, delta, reason) => applyScore(teamId, 'movies', delta, reason)}
                  onRestart={() => restartGame('movies')}
                  onFinish={() => finishGame('movies')}
                />
              )}

              {session.activeGameId === 'memory' && session.memory && (
                <MemoryGame
                  state={session.memory}
                  teams={session.teams}
                  guardTap={guardTap}
                  onUpdate={updateMemory}
                  onScore={(teamId, delta, reason) => applyScore(teamId, 'memory', delta, reason)}
                  onRestart={(pairCount) => restartGame('memory', pairCount)}
                  onFinish={() => finishGame('memory')}
                />
              )}

              {session.activeGameId === 'challenge' && session.challenge && (
                <ChallengeGame
                  state={session.challenge}
                  teams={session.teams}
                  guardTap={guardTap}
                  onUpdate={updateChallenge}
                  onScore={(teamId, delta, reason) =>
                    applyScore(teamId, 'challenge', delta, reason)
                  }
                  onRestart={() => restartGame('challenge')}
                  onFinish={() => finishGame('challenge')}
                />
              )}

              {session.activeGameId === 'bingo' && session.bingo && (
                <BingoGame
                  state={session.bingo}
                  teams={session.teams}
                  guardTap={guardTap}
                  onDrawSymbol={drawBingoSymbol}
                  onUpdate={updateBingo}
                  onScore={(teamId, delta, reason) => applyScore(teamId, 'bingo', delta, reason)}
                  onRestart={() => restartGame('bingo')}
                  onFinish={() => finishGame('bingo')}
                />
              )}
            </div>
          )}

          {session.screen === 'result' && session.activeGameId && (
            <GameResultScreen
              gameId={session.activeGameId}
              teams={session.teams}
              gameScores={getGameScoresMap(session.activeGameId)}
              totalScores={session.totalScores}
              onPlayAgain={() => restartGame(session.activeGameId!)}
              onChooseAnotherGame={() => setScreen('menu')}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
