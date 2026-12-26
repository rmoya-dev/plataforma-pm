import { Check, Clock, ImageUp, Lock } from 'lucide-react';
import type { EstadoEjercicio } from '../entregas.ts';

const TEXTO: Record<EstadoEjercicio, string> = {
  pendiente: 'sin entregar',
  entregado: 'enviado, sin confirmar',
  confirmado: 'confirmado, espera nota',
  calificado: 'calificado',
};

/** Ejercicios numerados con su estado, como la navegación de un cuestionario. */
export function Casillas({
  etiqueta,
  estados,
  actual,
  conFotos,
  onElegir,
}: {
  etiqueta: string;
  estados: readonly EstadoEjercicio[];
  actual?: number;
  /** Ejercicios con fotos elegidas que aún no se envían. */
  conFotos?: ReadonlySet<number>;
  onElegir: (i: number) => void;
}) {
  return (
    <div className="casillas" role="group" aria-label={etiqueta}>
      {estados.map((e, i) => {
        const porEnviar = conFotos?.has(i);
        return (
          <button
            key={i}
            type="button"
            className={`casilla-ejercicio casilla-${porEnviar ? 'fotos' : e}`}
            aria-current={i === actual ? 'step' : undefined}
            aria-label={`Ejercicio ${i + 1}, ${porEnviar ? 'con fotos sin enviar' : TEXTO[e]}`}
            onClick={() => onElegir(i)}
          >
            {i + 1}
            {porEnviar ? (
              <ImageUp />
            ) : e === 'calificado' ? (
              <Check />
            ) : e === 'confirmado' ? (
              <Lock />
            ) : e === 'entregado' ? (
              <Clock />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
