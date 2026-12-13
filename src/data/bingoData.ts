import { BingoCartela, BingoSymbol, BingoSymbolId } from '../types/game';

/**
 * 30 símbolos do bingo ilustrado do Natal da Família 2026 (PDFs Essencial/Completo).
 * Cada cartela usa 24 dos 30 símbolos, em subconjunto diferente.
 */
export const BINGO_SYMBOLS: BingoSymbol[] = [
  { id: 'papai_noel', name: 'Papai Noel' },
  { id: 'rena', name: 'Rena' },
  { id: 'treno', name: 'Trenó' },
  { id: 'arvore', name: 'Árvore de Natal' },
  { id: 'presente', name: 'Presente' },
  { id: 'sino', name: 'Sino' },
  { id: 'estrela', name: 'Estrela' },
  { id: 'vela', name: 'Vela' },
  { id: 'boneco_neve', name: 'Boneco de neve' },
  { id: 'gorro', name: 'Gorro' },
  { id: 'meia', name: 'Meia' },
  { id: 'bengala', name: 'Bengala doce' },
  { id: 'anjo', name: 'Anjo' },
  { id: 'bola', name: 'Bola de Natal' },
  { id: 'guirlanda', name: 'Guirlanda' },
  { id: 'pisca', name: 'Pisca-pisca' },
  { id: 'biscoito', name: 'Biscoito de gengibre' },
  { id: 'chocolate', name: 'Caneca de chocolate quente' },
  { id: 'pinguim', name: 'Pinguim' },
  { id: 'laco', name: 'Laço' },
  { id: 'saco', name: 'Saco de presentes' },
  { id: 'floco', name: 'Floco de neve' },
  { id: 'chamine', name: 'Chaminé' },
  { id: 'urso', name: 'Urso' },
  { id: 'presepio', name: 'Presépio' },
  { id: 'coroa', name: 'Coroa de Natal' },
  { id: 'peru', name: 'Peru assado' },
  { id: 'taca', name: 'Taça' },
  { id: 'castical', name: 'Castiçal' },
  { id: 'sino_igreja', name: 'Sino de igreja' },
];

export const BINGO_SYMBOL_MAP: Record<BingoSymbolId, BingoSymbol> = BINGO_SYMBOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BingoSymbolId, BingoSymbol>
);

/**
 * 20 cartelas numeradas (01 a 20), idênticas às dos PDFs (seed 20261210).
 * Grade 5x5 em ordem por linha (row-major), com o centro (índice 12) sendo 'LIVRE'.
 */
export const BINGO_CARTELAS: BingoCartela[] = [
  {
    number: 1,
    label: 'Cartela 01',
    grid: [
      'peru', 'chocolate', 'gorro', 'pisca', 'sino_igreja',
      'vela', 'floco', 'presente', 'bola', 'taca',
      'saco', 'arvore', 'LIVRE', 'bengala', 'chamine',
      'sino', 'presepio', 'boneco_neve', 'anjo', 'laco',
      'papai_noel', 'urso', 'castical', 'rena', 'guirlanda',
    ],
  },
  {
    number: 2,
    label: 'Cartela 02',
    grid: [
      'guirlanda', 'arvore', 'meia', 'anjo', 'pisca',
      'papai_noel', 'peru', 'pinguim', 'urso', 'taca',
      'bola', 'boneco_neve', 'LIVRE', 'laco', 'saco',
      'floco', 'sino_igreja', 'presepio', 'sino', 'estrela',
      'gorro', 'castical', 'biscoito', 'rena', 'chamine',
    ],
  },
  {
    number: 3,
    label: 'Cartela 03',
    grid: [
      'boneco_neve', 'taca', 'bengala', 'arvore', 'sino_igreja',
      'presente', 'guirlanda', 'papai_noel', 'anjo', 'pisca',
      'bola', 'laco', 'LIVRE', 'urso', 'estrela',
      'sino', 'chamine', 'treno', 'castical', 'pinguim',
      'vela', 'presepio', 'rena', 'meia', 'chocolate',
    ],
  },
  {
    number: 4,
    label: 'Cartela 04',
    grid: [
      'coroa', 'meia', 'rena', 'pisca', 'taca',
      'biscoito', 'treno', 'saco', 'chamine', 'estrela',
      'castical', 'chocolate', 'LIVRE', 'presente', 'guirlanda',
      'papai_noel', 'bola', 'anjo', 'arvore', 'urso',
      'presepio', 'bengala', 'vela', 'sino_igreja', 'boneco_neve',
    ],
  },
  {
    number: 5,
    label: 'Cartela 05',
    grid: [
      'biscoito', 'laco', 'guirlanda', 'floco', 'chamine',
      'estrela', 'papai_noel', 'vela', 'peru', 'gorro',
      'pisca', 'presepio', 'LIVRE', 'bengala', 'urso',
      'anjo', 'presente', 'pinguim', 'boneco_neve', 'sino',
      'taca', 'sino_igreja', 'chocolate', 'meia', 'rena',
    ],
  },
  {
    number: 6,
    label: 'Cartela 06',
    grid: [
      'arvore', 'sino', 'pisca', 'rena', 'sino_igreja',
      'peru', 'saco', 'urso', 'anjo', 'floco',
      'treno', 'bengala', 'LIVRE', 'taca', 'biscoito',
      'gorro', 'estrela', 'presente', 'castical', 'bola',
      'presepio', 'coroa', 'meia', 'boneco_neve', 'pinguim',
    ],
  },
  {
    number: 7,
    label: 'Cartela 07',
    grid: [
      'meia', 'saco', 'presepio', 'anjo', 'treno',
      'boneco_neve', 'guirlanda', 'papai_noel', 'peru', 'pinguim',
      'floco', 'castical', 'LIVRE', 'chocolate', 'bola',
      'coroa', 'vela', 'pisca', 'gorro', 'taca',
      'presente', 'rena', 'laco', 'biscoito', 'bengala',
    ],
  },
  {
    number: 8,
    label: 'Cartela 08',
    grid: [
      'boneco_neve', 'urso', 'guirlanda', 'pinguim', 'taca',
      'treno', 'papai_noel', 'castical', 'gorro', 'biscoito',
      'pisca', 'bola', 'LIVRE', 'arvore', 'chamine',
      'presepio', 'floco', 'peru', 'laco', 'rena',
      'coroa', 'bengala', 'saco', 'anjo', 'vela',
    ],
  },
  {
    number: 9,
    label: 'Cartela 09',
    grid: [
      'sino_igreja', 'treno', 'taca', 'meia', 'presepio',
      'floco', 'biscoito', 'bengala', 'gorro', 'pisca',
      'boneco_neve', 'laco', 'LIVRE', 'pinguim', 'guirlanda',
      'saco', 'peru', 'chocolate', 'urso', 'castical',
      'presente', 'vela', 'papai_noel', 'sino', 'bola',
    ],
  },
  {
    number: 10,
    label: 'Cartela 10',
    grid: [
      'sino_igreja', 'presente', 'boneco_neve', 'arvore', 'meia',
      'vela', 'laco', 'guirlanda', 'gorro', 'sino',
      'chamine', 'papai_noel', 'LIVRE', 'bengala', 'pinguim',
      'castical', 'saco', 'biscoito', 'chocolate', 'bola',
      'rena', 'anjo', 'pisca', 'taca', 'presepio',
    ],
  },
  {
    number: 11,
    label: 'Cartela 11',
    grid: [
      'arvore', 'coroa', 'pisca', 'chocolate', 'gorro',
      'pinguim', 'peru', 'anjo', 'chamine', 'treno',
      'biscoito', 'bola', 'LIVRE', 'saco', 'floco',
      'sino_igreja', 'guirlanda', 'meia', 'castical', 'boneco_neve',
      'rena', 'urso', 'papai_noel', 'presente', 'presepio',
    ],
  },
  {
    number: 12,
    label: 'Cartela 12',
    grid: [
      'presente', 'chamine', 'taca', 'guirlanda', 'peru',
      'papai_noel', 'treno', 'vela', 'saco', 'presepio',
      'pisca', 'sino', 'LIVRE', 'chocolate', 'gorro',
      'meia', 'sino_igreja', 'boneco_neve', 'bengala', 'biscoito',
      'anjo', 'arvore', 'rena', 'laco', 'castical',
    ],
  },
  {
    number: 13,
    label: 'Cartela 13',
    grid: [
      'gorro', 'coroa', 'rena', 'bola', 'castical',
      'chamine', 'estrela', 'sino_igreja', 'presepio', 'papai_noel',
      'arvore', 'urso', 'LIVRE', 'guirlanda', 'presente',
      'taca', 'peru', 'sino', 'pisca', 'chocolate',
      'vela', 'pinguim', 'biscoito', 'bengala', 'anjo',
    ],
  },
  {
    number: 14,
    label: 'Cartela 14',
    grid: [
      'castical', 'guirlanda', 'estrela', 'peru', 'bola',
      'saco', 'vela', 'biscoito', 'presente', 'laco',
      'treno', 'papai_noel', 'LIVRE', 'taca', 'sino',
      'chocolate', 'rena', 'pinguim', 'coroa', 'meia',
      'urso', 'gorro', 'presepio', 'sino_igreja', 'pisca',
    ],
  },
  {
    number: 15,
    label: 'Cartela 15',
    grid: [
      'estrela', 'meia', 'chocolate', 'anjo', 'castical',
      'saco', 'vela', 'boneco_neve', 'guirlanda', 'taca',
      'sino', 'pisca', 'LIVRE', 'urso', 'rena',
      'bengala', 'bola', 'papai_noel', 'coroa', 'biscoito',
      'treno', 'peru', 'floco', 'chamine', 'arvore',
    ],
  },
  {
    number: 16,
    label: 'Cartela 16',
    grid: [
      'bola', 'gorro', 'coroa', 'guirlanda', 'papai_noel',
      'presente', 'rena', 'biscoito', 'chamine', 'saco',
      'arvore', 'pinguim', 'LIVRE', 'boneco_neve', 'bengala',
      'vela', 'sino', 'anjo', 'meia', 'taca',
      'castical', 'peru', 'treno', 'laco', 'chocolate',
    ],
  },
  {
    number: 17,
    label: 'Cartela 17',
    grid: [
      'urso', 'coroa', 'laco', 'bola', 'presepio',
      'chocolate', 'sino_igreja', 'vela', 'saco', 'pinguim',
      'taca', 'chamine', 'LIVRE', 'boneco_neve', 'sino',
      'rena', 'gorro', 'guirlanda', 'presente', 'peru',
      'anjo', 'estrela', 'bengala', 'treno', 'floco',
    ],
  },
  {
    number: 18,
    label: 'Cartela 18',
    grid: [
      'arvore', 'meia', 'peru', 'treno', 'biscoito',
      'bola', 'pinguim', 'presente', 'guirlanda', 'bengala',
      'laco', 'castical', 'LIVRE', 'boneco_neve', 'sino',
      'sino_igreja', 'presepio', 'anjo', 'taca', 'gorro',
      'estrela', 'coroa', 'chocolate', 'saco', 'floco',
    ],
  },
  {
    number: 19,
    label: 'Cartela 19',
    grid: [
      'pisca', 'peru', 'floco', 'castical', 'meia',
      'bengala', 'pinguim', 'guirlanda', 'estrela', 'urso',
      'taca', 'rena', 'LIVRE', 'arvore', 'treno',
      'coroa', 'bola', 'sino_igreja', 'presente', 'papai_noel',
      'vela', 'gorro', 'boneco_neve', 'laco', 'sino',
    ],
  },
  {
    number: 20,
    label: 'Cartela 20',
    grid: [
      'pinguim', 'estrela', 'presente', 'sino', 'bengala',
      'laco', 'meia', 'floco', 'peru', 'vela',
      'guirlanda', 'papai_noel', 'LIVRE', 'treno', 'presepio',
      'chamine', 'chocolate', 'boneco_neve', 'castical', 'sino_igreja',
      'rena', 'pisca', 'saco', 'gorro', 'coroa',
    ],
  },
];

export interface BingoValidationResult {
  isWinner: boolean;
  winningLineType: string | null;
  winningIndices: number[];
}

const WINNING_LINES: { label: string; indices: number[] }[] = [
  // Linhas
  { label: 'Linha 1', indices: [0, 1, 2, 3, 4] },
  { label: 'Linha 2', indices: [5, 6, 7, 8, 9] },
  { label: 'Linha 3', indices: [10, 11, 12, 13, 14] },
  { label: 'Linha 4', indices: [15, 16, 17, 18, 19] },
  { label: 'Linha 5', indices: [20, 21, 22, 23, 24] },
  // Colunas
  { label: 'Coluna 1', indices: [0, 5, 10, 15, 20] },
  { label: 'Coluna 2', indices: [1, 6, 11, 16, 21] },
  { label: 'Coluna 3', indices: [2, 7, 12, 17, 22] },
  { label: 'Coluna 4', indices: [3, 8, 13, 18, 23] },
  { label: 'Coluna 5', indices: [4, 9, 14, 19, 24] },
  // Diagonais
  { label: 'Diagonal principal', indices: [0, 6, 12, 18, 24] },
  { label: 'Diagonal secundária', indices: [4, 8, 12, 16, 20] },
];

export function validateBingoCartela(
  cartelaNumber: number,
  drawnIds: BingoSymbolId[]
): BingoValidationResult {
  const cartela = BINGO_CARTELAS.find((c) => c.number === cartelaNumber);
  if (!cartela) {
    return { isWinner: false, winningLineType: null, winningIndices: [] };
  }
  const drawnSet = new Set<string>(drawnIds);
  for (const line of WINNING_LINES) {
    const complete = line.indices.every((idx) => {
      const cell = cartela.grid[idx];
      return cell === 'LIVRE' || drawnSet.has(cell);
    });
    if (complete) {
      return {
        isWinner: true,
        winningLineType: line.label,
        winningIndices: line.indices,
      };
    }
  }
  return { isWinner: false, winningLineType: null, winningIndices: [] };
}
