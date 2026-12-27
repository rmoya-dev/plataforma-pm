import { Check, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Predicha } from '../predicciones.ts';

/** Cierre de «Predice»: las predicciones se terminan, no vuelven a empezar solas. */
export function FinPredicciones({
  hechas,
  children,
  onRepetir,
}: {
  hechas: readonly Predicha[];
  children?: ReactNode;
  onRepetir: () => void;
}) {
  const aciertos = hechas.filter((h) => h.acierto).length;
  return (
    <>
      <div className="meta meta-lograda" role="status">
        <Check />
        <span>
          <strong>Terminaste las predicciones de este laboratorio.</strong> Acertaste {aciertos} de {hechas.length}.
        </span>
      </div>
      {children}
      <button type="button" className="boton boton-suave" onClick={onRepetir}>
        <RotateCcw /> Repetir las predicciones
      </button>
    </>
  );
}
