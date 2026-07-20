import type { CellState } from '../types/sudoku';
import './Cell.css';

interface Props extends CellState {
  row: number;
  col: number;
  isSelected: boolean;
  isSameGroup: boolean;
  isSameValue: boolean;
  isBoxRight: boolean;
  isBoxBottom: boolean;
  isInvalid: boolean;
  onClick: (row: number, col: number) => void;
}

export function Cell({
  value, isInitial, isSelected, isSameGroup, isSameValue,
  isBoxRight, isBoxBottom, isInvalid, row, col, onClick,
}: Props) {
  const className = [
    'cell',
    isInitial ? 'cell--initial' : 'cell--editable',
    isInvalid && 'cell--invalid',
    isSelected && 'cell--selected',
    !isSelected && !isInvalid && isSameGroup && 'cell--highlighted',
    !isSelected && !isInvalid && isSameValue && value !== null && 'cell--same-value',
    isBoxRight && 'cell--box-right',
    isBoxBottom && 'cell--box-bottom',
  ].filter(Boolean).join(' ');

  return (
    <div className={className} onClick={() => onClick(row, col)}>
      {value ?? ''}
    </div>
  );
}
