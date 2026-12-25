import type { SupabaseClient } from '@supabase/supabase-js';
import { Award, PencilLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cargarCompletadas, certificacionDeTema } from '../certificaciones.ts';
import {
  cargarAperturas,
  cargarTemas,
  estadoApertura,
  fechaCorta,
  NOMBRE_ACTIVIDAD,
  NOMBRE_UNIDAD,
  porUnidad,
  type Actividad,
  type Apertura,
  type Tema,
} from '../temas.ts';

/** Temas que el docente ya abrió. Los demás ni siquiera llegan del servidor. */
export function TemasEstudiante({
  sb,
  seccionId,
  nombre,
  estudianteId,
  onAbrir,
}: {
  sb: SupabaseClient;
  seccionId: string;
  nombre: string;
  estudianteId: string;
  onAbrir: (tema: Tema, actividad: Actividad) => void;
}) {
  const [carga, setCarga] = useState<{
    temas: Tema[];
    aperturas: Apertura[];
    completadas: ReadonlyMap<string, boolean>;
    ahora: Date;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarAperturas(sb, seccionId), cargarCompletadas(sb, seccionId, estudianteId)]).then(
      ([temas, aperturas, completadas]) => {
        if (vivo) setCarga({ temas, aperturas, completadas, ahora: new Date() });
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, seccionId, estudianteId]);

  if (error)
    return (
      <p className="tarjeta error" role="alert">
        No pudimos cargar tus temas. Revisa tu conexión y vuelve a abrir la página.
      </p>
    );
  if (!carga) return <p className="tarjeta">Cargando tus temas…</p>;

  const abierta = (tema: number, actividad: Actividad) =>
    carga.aperturas.some(
      (a) => a.tema === tema && a.actividad === actividad && estadoApertura(a, carga.ahora) === 'abierta',
    );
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
            {lista.map((t) => {
              const certificacion = certificacionDeTema(t.numero);
              const completa = certificacion && carga.completadas.get(certificacion.clave);
              const textoBoton =
                completa === undefined
                  ? 'Empezar certificación'
                  : completa
                    ? 'Repasar certificación'
                    : 'Continuar certificación';
              return (
                <li key={t.numero} className="lista-item">
                  <span className="nota">Tema {t.numero}</span>
                  <span className="lista-titulo">
                    {t.titulo}
                    {completa && <span className="insignia">Completada</span>}
                  </span>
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
                  <div className="acciones">
                    {certificacion && abierta(t.numero, 'certificacion') && (
                      <button
                        type="button"
                        className="boton boton-principal"
                        aria-label={`${textoBoton} de ${t.titulo}`}
                        onClick={() => onAbrir(t, 'certificacion')}
                      >
                        <Award /> {textoBoton}
                      </button>
                    )}
                    {abierta(t.numero, 'tutor') && (
                      <button
                        type="button"
                        className={`boton ${certificacion && abierta(t.numero, 'certificacion') ? '' : 'boton-principal'}`}
                        aria-label={`Ver ejercicios de ${t.titulo}`}
                        onClick={() => onAbrir(t, 'tutor')}
                      >
                        <PencilLine /> Ver ejercicios
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
