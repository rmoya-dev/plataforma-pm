import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import {
  cargarAperturas,
  cargarTemas,
  estadoApertura,
  fechaCorta,
  NOMBRE_ACTIVIDAD,
  NOMBRE_UNIDAD,
  porUnidad,
  type Apertura,
  type Tema,
} from '../temas.ts';

/** Temas que el docente ya abrió. Los demás ni siquiera llegan del servidor. */
export function TemasEstudiante({
  sb,
  seccionId,
  nombre,
  onAbrir,
}: {
  sb: SupabaseClient;
  seccionId: string;
  nombre: string;
  onAbrir: (tema: Tema) => void;
}) {
  const [carga, setCarga] = useState<{ temas: Tema[]; aperturas: Apertura[]; ahora: Date } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarAperturas(sb, seccionId)]).then(
      ([temas, aperturas]) => {
        if (vivo) setCarga({ temas, aperturas, ahora: new Date() });
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId]);

  if (error)
    return (
      <p className="tarjeta error" role="alert">
        No pudimos cargar tus temas. Revisa tu conexión y vuelve a abrir la página.
      </p>
    );
  if (!carga) return <p className="tarjeta">Cargando tus temas…</p>;

  const visibles = carga.temas.filter((t) => carga.aperturas.some((a) => a.tema === t.numero));
  return (
    <section className="tarjeta" aria-label={`Temas de ${nombre}`}>
      <h2>Tus temas</h2>
      {visibles.length === 0 && <p>Tu docente todavía no abre ningún tema. Aparecerán aquí cuando lo haga.</p>}
      {porUnidad(visibles).map(([unidad, lista]) => (
        <div key={unidad}>
          <h3>
            Unidad {unidad}: {NOMBRE_UNIDAD[unidad]}
          </h3>
          <ul className="lista">
            {lista.map((t) => (
              <li key={t.numero} className="lista-item">
                <span className="lista-titulo">{t.titulo}</span>
                {carga.aperturas
                  .filter((a) => a.tema === t.numero)
                  .map((a) => {
                    const abierta = estadoApertura(a, carga.ahora) === 'abierta';
                    return (
                      <span key={a.actividad} className="nota">
                        {NOMBRE_ACTIVIDAD[a.actividad]}:{' '}
                        <span className={abierta ? 'estado-ok' : ''}>
                          {!abierta
                            ? 'cerrado'
                            : a.cierra_en
                              ? `abierto hasta el ${fechaCorta(a.cierra_en)}`
                              : 'abierto'}
                        </span>
                      </span>
                    );
                  })}
                {carga.aperturas.some(
                  (a) => a.tema === t.numero && a.actividad === 'tutor' && estadoApertura(a, carga.ahora) === 'abierta',
                ) && (
                  <div className="acciones">
                    <button
                      type="button"
                      className="boton boton-principal"
                      aria-label={`Ver ejercicios de ${t.titulo}`}
                      onClick={() => onAbrir(t)}
                    >
                      Ver ejercicios
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
