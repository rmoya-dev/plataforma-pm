import { Formula } from '../Formula.tsx';
import { PLANTILLAS, type Plantilla } from '../insertar.ts';

/** Botones para escribir fórmulas sin conocer LaTeX. `destino`: en qué campo se insertan. */
export function BarraFormulas({ destino, onInsertar }: { destino: string; onInsertar: (p: Plantilla) => void }) {
  return (
    <div className="barra-formulas" role="group" aria-label="Botones de fórmulas">
      <p className="nota nota-junta">
        Fórmulas para <strong>{destino}</strong>: toca un botón y reemplaza las letras del ejemplo.
      </p>
      <div className="barra-formulas-botones">
        {PLANTILLAS.map((p) => (
          <button
            key={p.nombre}
            type="button"
            className="boton"
            title={p.nombre}
            aria-label={p.nombre}
            // Así el campo no pierde el cursor ni se cierra el teclado del celular.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsertar(p)}
          >
            {p.muestra ? <Formula tex={p.muestra} /> : p.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}
