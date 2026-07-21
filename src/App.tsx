import { useState, useEffect, useCallback } from 'react';
import { Board } from './components/Board';
import { StartModal } from './components/StartModal';
import { WinModal } from './components/WinModal';
import { generatePuzzle, isSolved } from './logic/sudoku';
import type { GameBoard } from './types/sudoku';
import './App.css';

function App() {
  const [board, setBoard] = useState<GameBoard | null>(null);
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [dark, setDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  const solved = board !== null && isSolved(board);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!board || !selected || solved) return;
    const [row, col] = selected;

    if (e.key >= '1' && e.key <= '9') {
      if (board[row][col].isInitial) return;
      const num = parseInt(e.key);
      setBoard(prev => {
        if (!prev) return prev;
        const next = prev.map(r => r.map(c => ({ ...c })));
        next[row][col].value = num;
        return next;
      });
    } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
      if (board[row][col].isInitial) return;
      setBoard(prev => {
        if (!prev) return prev;
        const next = prev.map(r => r.map(c => ({ ...c })));
        next[row][col].value = null;
        return next;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected([Math.max(0, row - 1), col]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected([Math.min(8, row + 1), col]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelected([row, Math.max(0, col - 1)]);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelected([row, Math.min(8, col + 1)]);
    }
  }, [selected, board, solved]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const startGame = (clues: number) => {
    setBoard(generatePuzzle(clues));
    setSelected(null);
  };

  return (
    <main className="app">
      <div className="app__header">
        <h1 className="app__title">Sudoku</h1>
        <button
          className="app__toggle"
          onClick={() => setDark(d => !d)}
          aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {dark ? 'Light' : 'Dark'}
        </button>
      </div>

      {board === null ? (
        <StartModal onStart={startGame} />
      ) : (
        <>
          <Board
            board={board}
            selected={selected}
            onSelect={(r, c) => setSelected([r, c])}
          />
          <button
            className="app__btn"
            onClick={() => setBoard(null)}
          >
            Nuevo juego
          </button>
          <p className="app__hint">Clic para seleccionar · Teclado para ingresar números · Flechas para navegar</p>

          {solved && <WinModal onRestart={() => setBoard(null)} />}
        </>
      )}
    </main>
  );
}

export default App;
