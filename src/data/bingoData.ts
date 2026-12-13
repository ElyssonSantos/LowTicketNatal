import { BingoCartela, BingoSymbol, BingoSymbolId } from '../types/game';

/**
 * 24 símbolos oficiais do Bingo Natalino (PDF "Bingo-Natalino.pdf").
 */
export const BINGO_SYMBOLS: BingoSymbol[] = [
  { id: 'arvore', name: 'Árvore' },
  { id: 'meia', name: 'Meia' },
  { id: 'biscoito', name: 'Biscoito' },
  { id: 'floco', name: 'Floco de neve' },
  { id: 'urso', name: 'Urso' },
  { id: 'vela', name: 'Vela' },
  { id: 'chocolate', name: 'Chocolate quente' },
  { id: 'bola', name: 'Bola de Natal' },
  { id: 'pisca', name: 'Pisca-pisca' },
  { id: 'anjo', name: 'Anjo' },
  { id: 'guirlanda', name: 'Guirlanda' },
  { id: 'gorro', name: 'Gorro' },
  { id: 'pinguim', name: 'Pinguim' },
  { id: 'laco', name: 'Laço' },
  { id: 'papai_noel', name: 'Papai Noel' },
  { id: 'rena', name: 'Rena' },
  { id: 'boneco_neve', name: 'Boneco de neve' },
  { id: 'treno', name: 'Trenó' },
  { id: 'saco', name: 'Saco de presentes' },
  { id: 'chamine', name: 'Chaminé' },
  { id: 'sino', name: 'Sino' },
  { id: 'estrela', name: 'Estrela' },
  { id: 'bengala', name: 'Bengala doce' },
  { id: 'presente', name: 'Presente' },
];

export const BINGO_SYMBOL_MAP: Record<BingoSymbolId, BingoSymbol> = BINGO_SYMBOLS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BingoSymbolId, BingoSymbol>
);

/**
 * 12 cartelas numeradas (01 a 12) exatamente como constam no PDF "Bingo-Natalino.pdf".
 * Grade 5x5 em ordem por linha (row-major), com o centro (índice 12) sendo 'LIVRE'.
 */
export const BINGO_CARTELAS: BingoCartela[] = [
  {
    number: 1,
    label: 'Cartela 01',
    grid: [
      'arvore', 'meia', 'biscoito', 'floco', 'urso',
      'vela', 'chocolate', 'bola', 'pisca', 'anjo',
      'guirlanda', 'gorro', 'LIVRE', 'pinguim', 'laco',
      'papai_noel', 'rena', 'boneco_neve', 'treno', 'saco',
      'chamine', 'sino', 'estrela', 'bengala', 'presente',
    ],
  },
  {
    number: 2,
    label: 'Cartela 02',
    grid: [
      'estrela', 'anjo', 'boneco_neve', 'bengala', 'saco',
      'chamine', 'biscoito', 'treno', 'meia', 'rena',
      'floco', 'bola', 'LIVRE', 'presente', 'laco',
      'vela', 'chocolate', 'pisca', 'papai_noel', 'sino',
      'pinguim', 'gorro', 'guirlanda', 'arvore', 'urso',
    ],
  },
  {
    number: 3,
    label: 'Cartela 03',
    grid: [
      'anjo', 'pinguim', 'chocolate', 'pisca', 'arvore',
      'bola', 'biscoito', 'saco', 'urso', 'guirlanda',
      'boneco_neve', 'presente', 'LIVRE', 'estrela', 'gorro',
      'vela', 'chamine', 'papai_noel', 'floco', 'rena',
      'sino', 'meia', 'treno', 'laco', 'bengala',
    ],
  },
  {
    number: 4,
    label: 'Cartela 04',
    grid: [
      'pisca', 'presente', 'urso', 'vela', 'arvore',
      'guirlanda', 'floco', 'boneco_neve', 'anjo', 'meia',
      'chamine', 'biscoito', 'LIVRE', 'pinguim', 'chocolate',
      'saco', 'estrela', 'bengala', 'rena', 'treno',
      'sino', 'papai_noel', 'laco', 'bola', 'gorro',
    ],
  },
  {
    number: 5,
    label: 'Cartela 05',
    grid: [
      'biscoito', 'pisca', 'bengala', 'estrela', 'boneco_neve',
      'chamine', 'guirlanda', 'urso', 'pinguim', 'anjo',
      'saco', 'laco', 'LIVRE', 'meia', 'papai_noel',
      'presente', 'sino', 'vela', 'bola', 'floco',
      'arvore', 'treno', 'rena', 'chocolate', 'gorro',
    ],
  },
  {
    number: 6,
    label: 'Cartela 06',
    grid: [
      'urso', 'pisca', 'treno', 'saco', 'boneco_neve',
      'chamine', 'bengala', 'arvore', 'estrela', 'chocolate',
      'bola', 'pinguim', 'LIVRE', 'floco', 'vela',
      'papai_noel', 'rena', 'gorro', 'biscoito', 'presente',
      'sino', 'meia', 'guirlanda', 'anjo', 'laco',
    ],
  },
  {
    number: 7,
    label: 'Cartela 07',
    grid: [
      'arvore', 'laco', 'rena', 'chocolate', 'boneco_neve',
      'bengala', 'presente', 'papai_noel', 'meia', 'pisca',
      'gorro', 'bola', 'LIVRE', 'vela', 'treno',
      'chamine', 'urso', 'pinguim', 'saco', 'floco',
      'estrela', 'guirlanda', 'biscoito', 'sino', 'anjo',
    ],
  },
  {
    number: 8,
    label: 'Cartela 08',
    grid: [
      'presente', 'pinguim', 'gorro', 'biscoito', 'bola',
      'anjo', 'urso', 'saco', 'estrela', 'pisca',
      'papai_noel', 'rena', 'LIVRE', 'guirlanda', 'chamine',
      'laco', 'sino', 'boneco_neve', 'bengala', 'floco',
      'vela', 'arvore', 'meia', 'treno', 'chocolate',
    ],
  },
  {
    number: 9,
    label: 'Cartela 09',
    grid: [
      'meia', 'arvore', 'pisca', 'guirlanda', 'pinguim',
      'sino', 'presente', 'biscoito', 'estrela', 'floco',
      'gorro', 'laco', 'LIVRE', 'vela', 'bola',
      'chamine', 'rena', 'saco', 'papai_noel', 'boneco_neve',
      'anjo', 'bengala', 'treno', 'urso', 'chocolate',
    ],
  },
  {
    number: 10,
    label: 'Cartela 10',
    grid: [
      'saco', 'estrela', 'pisca', 'papai_noel', 'presente',
      'biscoito', 'chamine', 'pinguim', 'laco', 'treno',
      'meia', 'guirlanda', 'LIVRE', 'chocolate', 'floco',
      'bengala', 'boneco_neve', 'gorro', 'vela', 'urso',
      'arvore', 'anjo', 'sino', 'rena', 'bola',
    ],
  },
  {
    number: 11,
    label: 'Cartela 11',
    grid: [
      'boneco_neve', 'guirlanda', 'pisca', 'bola', 'gorro',
      'chamine', 'sino', 'meia', 'floco', 'vela',
      'rena', 'urso', 'LIVRE', 'anjo', 'presente',
      'saco', 'arvore', 'bengala', 'papai_noel', 'estrela',
      'pinguim', 'treno', 'laco', 'chocolate', 'biscoito',
    ],
  },
  {
    number: 12,
    label: 'Cartela 12',
    grid: [
      'bengala', 'sino', 'urso', 'chocolate', 'pinguim',
      'saco', 'estrela', 'arvore', 'boneco_neve', 'pisca',
      'anjo', 'gorro', 'LIVRE', 'floco', 'biscoito',
      'bola', 'presente', 'guirlanda', 'chamine', 'vela',
      'rena', 'papai_noel', 'laco', 'meia', 'treno',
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
