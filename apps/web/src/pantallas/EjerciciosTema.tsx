import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { CLAVE_VACIA, NOMBRE_DIFICULTAD, type Ejercicio } from '../ejercicios.ts';
import { ejerciciosDeTema, misEntregas, type Entrega } from '../entregas.ts';
import type { Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { EntregarFoto } from './EntregarFoto.tsx';
import { ResultadoEntrega } from './ResultadoEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

/** Ejercicios abiertos de un tema, con la entrega de cada uno. */
export function EjerciciosTema({
  sb,
  tema,
  seccionId,
  estudianteId,
  onVolver,
}: {
  sb: SupabaseClient;
  tema: Tema;
  seccionId: string;
  estudianteId: string;
  onVolver: () => void;
}) {
  const [carga, setCarga] = useState<{ ejercicios: Omit<Ejercicio, 'clave'>[]; entregas: Entrega[] } | null>(null);
  const [error, setError] = useState(false);
  const [enviado, setEnviado] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    Promise.all([ejerciciosDeTema(sb, tema.numero), misEntregas(sb, estudianteId, seccionId)]).then(
      ([ejercicios, entregas]) => {
        if (!vivo) return;
        setCarga({ ejercicios, entregas });
        setError(false);
      },
      () => {
        if (vivo) setError(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, tema.numero, estudianteId, seccionId, version]);

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={onVolver}>
          ← Tus temas
        </button>
      </div>
      <section className="tarjeta" aria-labelledby="titulo-tema">
        <h2 id="titulo-tema">{tema.titulo}</h2>
        <p className="nota">Resuelve en tu cuaderno, toma una foto y envíala. Tu docente la calificará.</p>
        {error && (
          <p className="error" role="alert">
            No pudimos cargar los ejercicios. Revisa tu conexión y vuelve a intentarlo.
          </p>
        )}
        {!carga && !error && <p>Cargando ejercicios…</p>}
        {carga?.ejercicios.length === 0 && <p>Tu docente todavía no agrega ejercicios a este tema.</p>}
        <ul className="lista" aria-label="Ejercicios">
          {carga?.ejercicios.map((e) => {
            const entrega = carga.entregas.find((x) => x.ejercicio_id === e.id);
            return (
              <li key={e.id} className="lista-item">
                <details>
                  <summary>
                    <span className="lista-titulo">
                      <Texto>{e.titulo}</Texto>
                    </span>
                    <span className="nota bloque">
                      {NOMBRE_DIFICULTAD[e.dificultad]} ·{' '}
                      <span className={entrega ? 'estado-ok' : ''}>
                        {!entrega ? 'Sin entregar' : entrega.nota === null ? 'Entregado' : `Nota: ${entrega.nota} / 20`}
                      </span>
                    </span>
                  </summary>
                  <VistaEjercicio ejercicio={{ ...e, clave: CLAVE_VACIA }} />
                  {enviado === e.id && (
                    <p className="exito" role="status">
                      Tu entrega se envió.
                    </p>
                  )}
                  {entrega && <ResultadoEntrega entrega={entrega} />}
                  {entrega?.nota == null && (
                    <EntregarFoto
                      sb={sb}
                      ejercicioId={e.id}
                      titulo={e.titulo}
                      seccionId={seccionId}
                      estudianteId={estudianteId}
                      anterior={entrega}
                      onEntregado={() => {
                        setEnviado(e.id);
                        setVersion((v) => v + 1);
                      }}
                    />
                  )}
                </details>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
