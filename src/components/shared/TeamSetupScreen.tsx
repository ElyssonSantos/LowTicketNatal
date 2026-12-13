import React, { useState } from 'react';
import { Play, Plus, Trash2, Users } from 'lucide-react';
import { TEAM_BADGES, TEAM_COLORS } from '../../store/useSessionStore';
import { Team } from '../../types/game';
import { RibbonBanner } from '../illustrations/FestiveDecor';

interface TeamSetupScreenProps {
  initialTeams: Team[];
  onSaveTeams: (teams: Team[]) => void;
}

export const TeamSetupScreen: React.FC<TeamSetupScreenProps> = ({
  initialTeams,
  onSaveTeams,
}) => {
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [error, setError] = useState<string | null>(null);

  const handleAddTeam = () => {
    if (teams.length >= 6) return;
    const idx = teams.length;
    const newTeam: Team = {
      id: `team-${Date.now()}-${idx}`,
      name: `Equipe ${idx + 1}`,
      color: TEAM_COLORS[idx % TEAM_COLORS.length],
      badge: TEAM_BADGES[idx % TEAM_BADGES.length],
    };
    setTeams((prev) => [...prev, newTeam]);
    setError(null);
  };

  const handleRemoveTeam = (id: string) => {
    if (teams.length <= 2) return;
    setTeams((prev) => prev.filter((t) => t.id !== id));
    setError(null);
  };

  const handleNameChange = (id: string, name: string) => {
    setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
    setError(null);
  };

  const handleCycleBadge = (id: string) => {
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const currIdx = TEAM_BADGES.indexOf(t.badge);
        const nextBadge = TEAM_BADGES[(currIdx + 1) % TEAM_BADGES.length];
        return { ...t, badge: nextBadge };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = teams.map((t, idx) => ({
      ...t,
      name: t.name.trim() || `Equipe ${idx + 1}`,
    }));
    if (cleaned.length < 2 || cleaned.length > 6) {
      setError('Cadastre entre 2 e 6 equipes para jogar.');
      return;
    }
    onSaveTeams(cleaned);
  };

  return (
    <div className="candy-cane-frame">
      <div className="candy-cane-inner">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <RibbonBanner>
            <Users size={17} aria-hidden="true" />
            <span>Cadastro das Equipes</span>
          </RibbonBanner>
          <p style={{ margin: '0.65rem auto 0', maxWidth: '480px', fontSize: '1rem', color: '#583F2E' }}>
            Cadastre de <strong>2 a 6 equipes</strong> para disputar a noite de Natal na mesma tela.
            Toque no ícone ao lado do nome para trocar o mascote.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1rem' }}>
            {teams.map((team, idx) => (
              <div
                key={team.id}
                className="cream-plaque"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 0.6rem',
                  borderLeft: `6px solid ${team.color}`,
                }}
              >
                <button
                  type="button"
                  onClick={() => handleCycleBadge(team.id)}
                  className="touch-target"
                  title="Trocar símbolo da equipe"
                  aria-label={`Trocar símbolo da ${team.name}`}
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '11px',
                    border: '2px solid #D4A24C',
                    backgroundColor: '#FFFDF7',
                    fontSize: '1.4rem',
                    cursor: 'pointer',
                    flexShrink: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {team.badge}
                </button>

                <input
                  type="text"
                  value={team.name}
                  maxLength={24}
                  enterKeyHint="done"
                  onChange={(e) => handleNameChange(team.id, e.target.value)}
                  aria-label={`Nome da equipe ${idx + 1}`}
                  placeholder={`Equipe ${idx + 1}`}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    minHeight: '46px',
                    padding: '0.45rem 0.7rem',
                    borderRadius: '10px',
                    border: '2px solid #DFC79D',
                    backgroundColor: '#FFFFFF',
                    color: '#24130C',
                    fontSize: '16px',
                    fontWeight: 800,
                  }}
                />

                {teams.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveTeam(team.id)}
                    className="btn-secondary touch-target"
                    aria-label={`Remover ${team.name}`}
                    style={{
                      minHeight: '46px',
                      minWidth: '46px',
                      padding: '0.45rem',
                      color: '#9B1B1E',
                      flexShrink: 0,
                    }}
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {error && (
            <p
              role="alert"
              style={{
                color: '#9B1B1E',
                fontWeight: 800,
                textAlign: 'center',
                marginBottom: '0.75rem',
              }}
            >
              {error}
            </p>
          )}

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            {teams.length < 6 && (
              <button
                type="button"
                onClick={handleAddTeam}
                className="btn-secondary touch-target"
                style={{ width: '100%' }}
              >
                <Plus size={18} aria-hidden="true" />
                <span>Adicionar equipe ({teams.length}/6)</span>
              </button>
            )}

            <button type="submit" className="btn-primary touch-target" style={{ width: '100%' }}>
              <Play size={18} aria-hidden="true" />
              <span>Ir para os jogos</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
