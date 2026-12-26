import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { conUnDecimal, miAvance, type ResumenUnidad } from '../notas.ts';
import { NOMBRE_UNIDAD } from '../temas.ts';

/** Avance y nota ajustada del estudiante, con el mismo cálculo que ve su docente. */
export function MiAvance({
  sb,
  seccionId,
  abiertas,
}: {
  sb: SupabaseClient;
  seccionId: string;
  /** Unidades con algo abierto; `null` mientras se consulta. */
  abiertas: ReadonlySet<number> | null;
}) {
  const [todas, setTodas] = useState<ResumenUnidad[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    miAvance(sb, seccionId).then(
      (u) => {
        if (vivo) setTodas(u);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId]);

  // Una unidad que se abrió y se cerró sin que el estudiante trabajara en ella no le dice nada.
  const unidades = todas.filter(
    (u) => u.exigidos > 0 || u.entregados > 0 || u.certificaciones_completas > 0 || abiertas?.has(u.unidad),
  );
  if (!error && unidades.length === 0)
    return (
      <p className="tarjeta">Aquí verás tu avance y tus notas cuando tu docente abra el primer tema con tareas.</p>
    );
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

/** Con más tramos no se distinguen en un celular angosto. */
const MAXIMO_TRAMOS = 20;

/** Un tramo por ejercicio: calificado, enviado o por hacer. */
function Tramos({ u }: { u: ResumenUnidad }) {
  if (u.exigidos === 0 || u.exigidos > MAXIMO_TRAMOS)
    return <progress max={100} value={u.avance ?? 0} aria-label={`Avance de la unidad ${u.unidad}`} />;
  const espera = u.entregados - u.calificados;
  return (
    <span
      className="tramos"
      role="img"
      aria-label={`Unidad ${u.unidad}: ${u.calificados} calificados, ${espera} en espera, de ${u.exigidos}`}
    >
      {Array.from({ length: u.exigidos }, (_, i) => (
        <span
          key={i}
          className={i < u.calificados ? 'tramo-calificado' : i < u.entregados ? 'tramo-entregado' : undefined}
        />
      ))}
    </span>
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
            <Tramos u={u} />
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
