export type CellValue = number | null;

export interface CellState {
  value: CellValue;
  isInitial: boolean;
}

export type GameBoard = CellState[][];
