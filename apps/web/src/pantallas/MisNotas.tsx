import type { SupabaseClient } from '@supabase/supabase-js';
import { Fragment, useEffect, useState } from 'react';
import { certificacionDeTema } from '../certificaciones.ts';
import { estadoEjercicio, misEntregas, type Entrega } from '../entregas.ts';
import { conUnDecimal, empezada, miAvance, ultimaEmpezada, type ResumenUnidad } from '../notas.ts';
import { NOMBRE_UNIDAD } from '../temas.ts';
import { BotonesUnidad } from './BotonesUnidad.tsx';
import { FilaEntrega } from './FilaEntrega.tsx';

/** Notas y entregas del estudiante, una unidad a la vez: la pantalla no crece con el curso. */
export function MisNotas({
  sb,
  seccionId,
  estudianteId,
}: {
  sb: SupabaseClient;
  seccionId: string;
  estudianteId: string;
}) {
  const [carga, setCarga] = useState<{ unidades: ResumenUnidad[]; entregas: Entrega[] } | null>(null);
  const [error, setError] = useState(false);
  const [elegida, setElegida] = useState<number | null>(null);

  useEffect(() => {
    let vivo = true;
    Promise.all([miAvance(sb, seccionId), misEntregas(sb, estudianteId, seccionId)]).then(
      ([unidades, entregas]) => {
        if (vivo) setCarga({ unidades, entregas });
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, estudianteId]);

  const unidad = elegida ?? ultimaEmpezada(carga?.unidades ?? []);
  const de = (n: number) => carga?.unidades.find((u) => u.unidad === n);
  const u = de(unidad);
  return (
    <section className="tarjeta" aria-labelledby={`notas-${seccionId}`}>
      <h2 id={`notas-${seccionId}`}>Mis notas</h2>
      {error ? (
        <p className="error" role="alert">
          No pudimos cargar tus notas. Revisa tu conexión y vuelve a abrir la página.
        </p>
      ) : !carga ? (
        <p>Cargando…</p>
      ) : (
        <>
          <BotonesUnidad
            valor={unidad}
            detalle={(n) => {
              const nota = de(n)?.nota_ajustada ?? null;
              return {
                texto: conUnDecimal(nota),
                lectura: nota === null ? 'aún sin nota' : `nota ajustada ${conUnDecimal(nota)}`,
              };
            }}
            onElegir={setElegida}
          />
          <p className="nota nota-junta">
            Unidad {unidad} · {NOMBRE_UNIDAD[unidad]}
          </p>
          {u && empezada(u) ? (
            <Unidad
              u={u}
              sb={sb}
              entregas={carga.entregas.filter((e) => certificacionDeTema(e.tema)?.unidad === unidad)}
            />
          ) : (
            <p>Tu docente todavía no abre esta unidad.</p>
          )}
        </>
      )}
    </section>
  );
}

function Unidad({ u, sb, entregas }: { u: ResumenUnidad; sb: SupabaseClient; entregas: Entrega[] }) {
  const temas = [...new Set(entregas.map((e) => e.tema))].sort((a, b) => a - b);
  const sinConfirmar = entregas.filter((e) => estadoEjercicio(e) === 'entregado').length;
  return (
    <>
      {u.avance !== null && (
        <div className="panel-nota">
          <p className="nota-grande">
            <strong>{conUnDecimal(u.nota_ajustada)}</strong>{' '}
            <span>{u.nota_ajustada === null ? 'Aún sin nota' : 'de 20 · nota ajustada'}</span>
          </p>
          <Tramos u={u} sinConfirmar={sinConfirmar} />
          {u.promedio !== null && (
            <p className="cuenta-nota">
              Promedio {conUnDecimal(u.promedio)} × avance {u.avance} % = {conUnDecimal(u.nota_ajustada)}
            </p>
          )}
        </div>
      )}
      {u.certificaciones > 0 && (
        <p>
          Certificaciones completas: {u.certificaciones_completas} de {u.certificaciones}
        </p>
      )}
      <details>
        <summary>Cómo se calcula mi nota ajustada</summary>
        <p>
          Es el promedio de tus ejercicios calificados multiplicado por tu avance. Por ejemplo, con promedio 16 y la
          mitad de los ejercicios, tu nota ajustada es 8. Sube a medida que completas más.
        </p>
        <p>
          Un ejercicio cuenta cuando tu docente lo califica. Las certificaciones muestran tu avance, pero no cambian la
          nota.
        </p>
        {u.exigidos > 0 && !u.con_meta && (
          <p>Si tu docente abre más ejercicios en la unidad, tu avance baja hasta que los resuelvas.</p>
        )}
      </details>
      {entregas.length > 0 && (
        <>
          <h3>Mis entregas</h3>
          {temas.map((t) => (
            <div key={t}>
              <h4>
                Tema {t}: {certificacionDeTema(t)?.titulo}
              </h4>
              <ul className="lista" aria-label={`Entregas del tema ${t}`}>
                {entregas
                  .filter((e) => e.tema === t)
                  .map((e) => (
                    <FilaEntrega key={e.id} sb={sb} entrega={e} />
                  ))}
              </ul>
            </div>
          ))}
        </>
      )}
    </>
  );
}

/** Con más tramos no se distinguen en un celular angosto. */
const MAXIMO_TRAMOS = 20;

/** Un tramo por ejercicio y, debajo, lo mismo en palabras: el color no va solo. */
function Tramos({ u, sinConfirmar }: { u: ResumenUnidad; sinConfirmar: number }) {
  const espera = u.entregados - u.calificados - sinConfirmar;
  const faltan = Math.max(0, u.exigidos - u.entregados);
  const leyenda = [
    { clase: 'tramo-calificado', texto: `${u.calificados} ${u.calificados === 1 ? 'calificado' : 'calificados'}` },
    ...(sinConfirmar > 0 ? [{ clase: 'tramo-entregado', texto: `${sinConfirmar} sin confirmar` }] : []),
    ...(espera > 0 ? [{ clase: 'tramo-entregado', texto: `${espera} en espera` }] : []),
    ...(faltan > 0 ? [{ clase: '', texto: `${faltan} por hacer` }] : []),
  ];
  return (
    <>
      {u.exigidos === 0 || u.exigidos > MAXIMO_TRAMOS ? (
        <progress className="progreso" max={100} value={u.avance ?? 0} aria-label={`Avance de la unidad ${u.unidad}`} />
      ) : (
        <span className="tramos" aria-hidden="true">
          {Array.from({ length: u.exigidos }, (_, i) => (
            <span
              key={i}
              className={i < u.calificados ? 'tramo-calificado' : i < u.entregados ? 'tramo-entregado' : undefined}
            />
          ))}
        </span>
      )}
      <p className="nota nota-junta cuenta-tramos">
        {leyenda.map(({ clase, texto }, i) => (
          <Fragment key={texto}>
            <span>
              <span className={`punto ${clase}`} aria-hidden="true" />
              {texto}
            </span>
            {i < leyenda.length - 1 && ' · '}
          </Fragment>
        ))}
      </p>
    </>
  );
}
