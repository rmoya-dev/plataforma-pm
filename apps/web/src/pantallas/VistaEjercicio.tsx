import { NOMBRE_CLAVE, type Clave, type ContenidoEjercicio } from '../ejercicios.ts';
import { Texto } from '../Texto.tsx';

/** Enunciado y preguntas como los verá el estudiante, más la clave que solo ve el docente. */
export function VistaEjercicio({ ejercicio: e }: { ejercicio: ContenidoEjercicio }) {
  const clave = (Object.keys(NOMBRE_CLAVE) as (keyof Clave)[]).filter((c) => e.clave[c].trim());
  return (
    <div className="vista-ejercicio">
      <p>
        <Texto>{e.enunciado}</Texto>
      </p>
      <ul className="preguntas">
        {e.preguntas
          .filter((p) => p.trim())
          .map((p, i) => (
            <li key={i}>
              <Texto>{p}</Texto>
            </li>
          ))}
      </ul>
      {e.referencia && <p className="nota">{e.referencia}</p>}
      {clave.length > 0 && (
        <div className="aviso clave">
          <strong>Clave de respuestas (solo la ves tú)</strong>
          {clave.map((c) => (
            <p key={c}>
              <span className="nota">{NOMBRE_CLAVE[c]}:</span> <Texto>{e.clave[c]}</Texto>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
