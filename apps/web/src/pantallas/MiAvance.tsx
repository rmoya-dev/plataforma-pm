import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { conUnDecimal, miAvance, type ResumenUnidad } from '../notas.ts';
import { NOMBRE_UNIDAD } from '../temas.ts';

/** Avance y nota ajustada del estudiante, con el mismo cálculo que ve su docente. */
export function MiAvance({ sb, seccionId }: { sb: SupabaseClient; seccionId: string }) {
  const [unidades, setUnidades] = useState<ResumenUnidad[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    miAvance(sb, seccionId).then(
      (u) => {
        if (vivo) setUnidades(u);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId]);

  if (!error && unidades.length === 0) return null;
  return (
    <section className="tarjeta" aria-labelledby={`avance-${seccionId}`}>
      <h2 id={`avance-${seccionId}`}>Mi avance</h2>
      {error ? (
        <p className="error" role="alert">
          No pudimos cargar tu avance. Revisa tu conexión y vuelve a abrir la página.
        </p>
      ) : (
        <>
          <ul className="lista" aria-label="Mi avance por unidad">
            {unidades.map((u) => (
              <Unidad key={u.unidad} u={u} />
            ))}
          </ul>
          <details>
            <summary>Cómo se calcula mi nota ajustada</summary>
            <p>
              Es el promedio de tus ejercicios calificados multiplicado por tu avance. Por ejemplo, con promedio 16 y la
              mitad de los ejercicios, tu nota ajustada es 8. Sube a medida que completas más.
            </p>
            <p>
              Un ejercicio cuenta cuando tu docente lo califica. Las certificaciones muestran tu avance, pero no cambian
              la nota.
            </p>
            {unidades.some((u) => u.exigidos > 0 && !u.con_meta) && (
              <p>Si tu docente abre más ejercicios en una unidad, tu avance baja hasta que los resuelvas.</p>
            )}
          </details>
        </>
      )}
    </section>
  );
}

function Unidad({ u }: { u: ResumenUnidad }) {
  const porCalificar = u.entregados - u.calificados;
  return (
    <li className="lista-item fila-nota">
      <div>
        <span className="lista-titulo">
          Unidad {u.unidad}. {NOMBRE_UNIDAD[u.unidad]}
        </span>
        {u.avance !== null && (
          <>
            <progress max={100} value={u.avance} aria-label={`Avance de la unidad ${u.unidad}`} />
            <span className="bloque">
              Avance {u.avance} % ({u.calificados} de {u.exigidos} ejercicios)
            </span>
            {u.promedio !== null && <span className="nota bloque">Promedio {conUnDecimal(u.promedio)}</span>}
          </>
        )}
        {porCalificar > 0 && (
          <span className="nota bloque">
            {porCalificar === 1 ? '1 entrega espera calificación' : `${porCalificar} entregas esperan calificación`}
          </span>
        )}
        {u.certificaciones > 0 && (
          <span className="nota bloque">
            Certificaciones completas: {u.certificaciones_completas} de {u.certificaciones}
          </span>
        )}
      </div>
      {u.avance !== null && (
        <p className="nota-ajustada">
          <strong>{conUnDecimal(u.nota_ajustada)}</strong>
          <span className="nota">{u.nota_ajustada === null ? 'Aún sin nota' : 'Nota ajustada'}</span>
        </p>
      )}
    </li>
  );
}
