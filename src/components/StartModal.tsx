import { useState } from 'react';
import './modal.css';
import './StartModal.css';

interface Props {
  onStart: (clues: number) => void;
}

const MIN = 1;
const MAX = 81;

export function StartModal({ onStart }: Props) {
  const [clues, setClues] = useState(30);

  const handleStart = () => {
    const valid = Math.max(MIN, Math.min(MAX, clues || MIN));
    onStart(valid);
  };

  return (
    <div className="modal__overlay">
      <div className="modal">
        <h2 className="modal__title">Nueva partida</h2>
        <label className="modal__label">
          ¿Cuántas celdas empiezan ocupadas?
          <input
            className="modal__input"
            type="number"
            min={MIN}
            max={MAX}
            value={clues}
            onChange={(e) => setClues(Number(e.target.value))}
          />
        </label>
        <button className="modal__start" onClick={handleStart}>
          Comenzar
        </button>
      </div>
    </div>
  );
}
