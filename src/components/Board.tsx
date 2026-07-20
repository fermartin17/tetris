import type { GameBoard } from '../types/sudoku';
import { getConflicts } from '../logic/sudoku';
import { Cell } from './Cell';
import './Board.css';

interface Props {
  board: GameBoard;
  selected: [number, number] | null;
  onSelect: (row: number, col: number) => void;
}

export function Board({ board, selected, onSelect }: Props) {
  const [selRow, selCol] = selected ?? [-1, -1];
  const selValue = selected ? board[selRow][selCol].value : null;
  const conflicts = getConflicts(board);

  return (
    <div className="board">
      {board.map((row, r) =>
        row.map((cell, c) => {
          const isSameGroup =
            selected !== null &&
            (r === selRow ||
              c === selCol ||
              (Math.floor(r / 3) === Math.floor(selRow / 3) &&
                Math.floor(c / 3) === Math.floor(selCol / 3)));

          const isSameValue = selValue !== null && cell.value === selValue;
          const isInvalid = conflicts.has(`${r}-${c}`);

          return (
            <Cell
              key={`${r}-${c}`}
              {...cell}
              row={r}
              col={c}
              isSelected={r === selRow && c === selCol}
              isSameGroup={isSameGroup}
              isSameValue={isSameValue}
              isInvalid={isInvalid}
              isBoxRight={(c + 1) % 3 === 0 && c < 8}
              isBoxBottom={(r + 1) % 3 === 0 && r < 8}
              onClick={onSelect}
            />
          );
        })
      )}
    </div>
  );
}
