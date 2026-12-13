import { BingoSymbolId } from '../types/game';

/**
 * 12 pares de símbolos ilustrados baseados no PDF "Memoria-de-Natal.pdf".
 * No celular, o padrão inicia com 6 pares (12 cartas) e permite alternar para 12 pares (24 cartas).
 */
export const MEMORY_PAIR_SYMBOLS: { id: BingoSymbolId; name: string }[] = [
  { id: 'sino', name: 'Sino' },
  { id: 'anjo', name: 'Anjo' },
  { id: 'treno', name: 'Trenó' },
  { id: 'vela', name: 'Vela' },
  { id: 'floco', name: 'Floco de neve' },
  { id: 'pinguim', name: 'Pinguim' },
  { id: 'arvore', name: 'Árvore' },
  { id: 'biscoito', name: 'Biscoito' },
  { id: 'meia', name: 'Meia' },
  { id: 'urso', name: 'Urso' },
  { id: 'guirlanda', name: 'Guirlanda' },
  { id: 'papai_noel', name: 'Papai Noel' },
];
