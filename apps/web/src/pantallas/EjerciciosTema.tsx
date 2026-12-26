import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CLAVE_VACIA, NOMBRE_DIFICULTAD, type Ejercicio } from '../ejercicios.ts';
import { ejerciciosDeTema, estadoEjercicio, misEntregas, type Entrega } from '../entregas.ts';
import type { Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { Casillas } from './Casillas.tsx';
import { EntregarFoto } from './EntregarFoto.tsx';
import { ResultadoEntrega } from './ResultadoEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

/** Ejercicios abiertos de un tema, de uno en uno y con navegación numerada. */
export function EjerciciosTema({
  sb,
  tema,
  seccionId,
  estudianteId,
  ejercicioInicial,
  onVolver,
}: {
  sb: SupabaseClient;
  tema: Tema;
  seccionId: string;
  estudianteId: string;
  ejercicioInicial: number;
  onVolver: () => void;
}) {
  const [carga, setCarga] = useState<{ ejercicios: Omit<Ejercicio, 'clave'>[]; entregas: Entrega[] } | null>(null);
  const [error, setError] = useState(false);
  const [elegido, setElegido] = useState(ejercicioInicial);
  const [enviado, setEnviado] = useState<string | null>(null);
  const [conFotos, setConFotos] = useState<ReadonlySet<number>>(new Set());
  const [version, setVersion] = useState(0);
  const zona = useRef<HTMLDivElement>(null);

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

  const marcarFotos = useCallback((i: number, hay: boolean) => {
    setConFotos((previos) => {
      if (previos.has(i) === hay) return previos;
      const n = new Set(previos);
      if (hay) n.add(i);
      else n.delete(i);
      return n;
    });
  }, []);

  const total = carga?.ejercicios.length ?? 0;
  const actual = Math.min(elegido, Math.max(0, total - 1));
  const entregaDe = (id: string) => carga?.entregas.find((x) => x.ejercicio_id === id);
  const estados = carga?.ejercicios.map((e) => estadoEjercicio(entregaDe(e.id))) ?? [];
  const enviados = estados.filter((e) => e !== 'pendiente').length;

  function ir(i: number) {
    setElegido(i);
    setEnviado(null);
    if ((zona.current?.getBoundingClientRect().top ?? 0) < 0) zona.current?.scrollIntoView({ block: 'start' });
  }

  function volver() {
    if (conFotos.size === 0 || window.confirm('Tienes fotos sin enviar y se perderán. ¿Salir de todos modos?'))
      onVolver();
  }

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={volver}>
          ← Tus temas
        </button>
      </div>
      <section className="tarjeta" aria-labelledby="titulo-tema">
        <h2 id="titulo-tema">{tema.titulo}</h2>
        <p className="nota nota-junta">Resuelve en tu cuaderno, toma una foto y envíala. Tu docente la calificará.</p>
        {error && (
          <p className="error" role="alert">
            No pudimos cargar los ejercicios. Revisa tu conexión y vuelve a intentarlo.
          </p>
        )}
        {!carga && !error && <p>Cargando ejercicios…</p>}
        {carga && total === 0 && <p>Tu docente todavía no agrega ejercicios a este tema.</p>}
      </section>

      {carga && total > 0 && (
        <div className="cuestionario" ref={zona}>
          <nav className="tarjeta cuestionario-mapa" aria-label="Ejercicios del tema">
            <Casillas
              etiqueta="Ir a un ejercicio"
              estados={estados}
              actual={actual}
              conFotos={conFotos}
              onElegir={ir}
            />
            <p className="nota">
              {enviados} de {total} {total === 1 ? 'enviado' : 'enviados'}
            </p>
          </nav>

          {/* Los demás ejercicios siguen montados, ocultos: así no se pierden las fotos elegidas al cambiar. */}
          <div>
            {carga.ejercicios.map((e, i) => {
              const entrega = entregaDe(e.id);
              return (
                <article key={e.id} className="tarjeta ejercicio" aria-labelledby={`ej-${e.id}`} hidden={i !== actual}>
                  <p className="nota nota-junta">
                    Ejercicio {i + 1} de {total} · {NOMBRE_DIFICULTAD[e.dificultad]} ·{' '}
                    <span className={entrega ? 'estado-ok' : ''}>
                      {!entrega ? 'Sin entregar' : entrega.nota === null ? 'Entregado' : `Nota: ${entrega.nota} / 20`}
                    </span>
                  </p>
                  <h3 id={`ej-${e.id}`}>
                    <Texto>{e.titulo}</Texto>
                  </h3>
                  <VistaEjercicio ejercicio={{ ...e, clave: CLAVE_VACIA }} />
                  {enviado === e.id && (
                    <p className="exito" role="status">
                      Tu entrega se envió.
                    </p>
                  )}
                  {entrega && <ResultadoEntrega entrega={entrega} />}
                  {entrega?.nota == null && (
                    <Entregar
                      indice={i}
                      onFotos={marcarFotos}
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
                </article>
              );
            })}
            {total > 1 && (
              <div className="paso-a-paso">
                <button type="button" className="boton" disabled={actual === 0} onClick={() => ir(actual - 1)}>
                  <ArrowLeft /> Anterior
                </button>
                <button type="button" className="boton" disabled={actual === total - 1} onClick={() => ir(actual + 1)}>
                  Siguiente <ArrowRight />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Entregar({
  indice,
  onFotos,
  ...resto
}: { indice: number; onFotos: (i: number, hay: boolean) => void } & Omit<
  Parameters<typeof EntregarFoto>[0],
  'onPendientes'
>) {
  const avisar = useCallback((hay: boolean) => onFotos(indice, hay), [indice, onFotos]);
  // Al calificarse, el formulario desaparece y ya no hay nada por enviar.
  useEffect(() => () => onFotos(indice, false), [indice, onFotos]);
  return <EntregarFoto {...resto} onPendientes={avisar} />;
}
