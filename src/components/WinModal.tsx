import './modal.css';

interface Props {
  onRestart: () => void;
}

export function WinModal({ onRestart }: Props) {
  return (
    <div className="modal__overlay">
      <div className="modal">
        <h2 className="modal__title">Sudoku completo!</h2>
        <p className="modal__subtitle">Resolviste el tablero sin errores.</p>
        <button className="modal__start" onClick={onRestart}>
          Jugar de nuevo
        </button>
      </div>
    </div>
  );
}
