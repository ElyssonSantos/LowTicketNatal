import { GameId } from '../types/game';

export interface GameCatalogItem {
  id: GameId;
  title: string;
  subtitle: string;
  badge: string;
  rulesSummary: string;
}

export const GAMES_CATALOG: GameCatalogItem[] = [
  {
    id: 'quiz',
    title: 'Quiz da Ceia',
    subtitle: '30 perguntas natalinas com cronômetro',
    badge: '1 pt por acerto',
    rulesSummary: 'Equipes se alternam respondendo 4 alternativas em até 30s.',
  },
  {
    id: 'movies',
    title: 'Adivinhe o Filme',
    subtitle: 'Pistas em emojis com aposta de risco',
    badge: 'Aposte 1 ou 2 pts',
    rulesSummary: 'Escolha apostar 1 ou 2 pontos antes de falar o palpite em voz alta.',
  },
  {
    id: 'memory',
    title: 'Duelo de Memória',
    subtitle: 'Cartas ilustradas em duplas natalinas',
    badge: '6 ou 12 pares',
    rulesSummary: 'Encontre pares para pontuar e jogar novamente.',
  },
  {
    id: 'challenge',
    title: 'Desafio de Um Minuto',
    subtitle: 'Missões rápidas contra o relógio',
    badge: '60 segundos',
    rulesSummary: 'Todas as equipes tentam a mesma missão, uma por vez.',
  },
  {
    id: 'bingo',
    title: 'Bingo Natalino',
    subtitle: 'Sorteio ao vivo e conferência das cartelas',
    badge: 'Cartelas 01 a 20',
    rulesSummary: 'Sorteie os 30 símbolos e confira linha, coluna ou diagonal.',
  },
];
