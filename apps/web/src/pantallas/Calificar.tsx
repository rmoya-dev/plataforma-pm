import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState, type FormEvent } from 'react';
import { seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import { CLAVE_VACIA, type Clave } from '../ejercicios.ts';
import {
  calificar,
  claveDeEjercicio,
  comentariosUsados,
  contenidoDeEntrega,
  entregasParaCalificar,
  fechaHora,
  leerNota,
  type EntregaDocente,
  type FiltroEntregas,
} from '../entregas.ts';
import { cargarTemas, type Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { FotosEntrega } from './FotosEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

/** Cola de entregas del docente: la más antigua primero; al guardar pasa a la siguiente. */
export function Calificar({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [filtro, setFiltro] = useState<FiltroEntregas>({ estado: 'pendientes', seccionId: null, tema: null });
  const [opciones, setOpciones] = useState<{ secciones: SeccionConConteo[]; temas: Tema[] }>({
    secciones: [],
    temas: [],
  });
  const [cola, setCola] = useState<{ lista: EntregaDocente[]; total: number } | null>(null);
  const [comentarios, setComentarios] = useState<string[]>([]);
  const [actual, setActual] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let vivo = true;
    Promise.all([seccionesDocente(sb, perfil.id), cargarTemas(sb)]).then(
      ([secciones, temas]) => {
        if (vivo) setOpciones({ secciones, temas });
      },
      () => {
        if (vivo) setError('No se pudieron cargar tus secciones.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id]);

  useEffect(() => {
    let vivo = true;
    Promise.all([entregasParaCalificar(sb, perfil.id, filtro), comentariosUsados(sb, perfil.id)]).then(
      ([c, k]) => {
        if (!vivo) return;
        setCola(c);
        setComentarios(k);
        setError(null);
      },
      (e: unknown) => {
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudieron cargar las entregas.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, filtro, version]);

  function filtrar(parte: Partial<FiltroEntregas>) {
    setFiltro((f) => ({ ...f, ...parte }));
    setCola(null);
    setMensaje(null);
  }

  const nombreTema = (n: number) => opciones.temas.find((t) => t.numero === n)?.titulo ?? `Tema ${n}`;
  const pendientes = filtro.estado === 'pendientes';
  const indice = cola?.lista.findIndex((e) => e.id === actual) ?? -1;
  const entrega = cola?.lista[indice];

  if (cola && entrega) {
    const volver = () => {
      setActual(null);
      setVersion((v) => v + 1);
    };
    return (
      <Revision
        key={entrega.id}
        sb={sb}
        entrega={entrega}
        tema={nombreTema(entrega.tema)}
        posicion={pendientes ? `${indice + 1} de ${cola.lista.length} por calificar` : 'Corregir una nota'}
        comentarios={comentarios}
        aviso={mensaje}
        onVolver={() => {
          setMensaje(null);
          volver();
        }}
        onSaltar={
          pendientes && cola.lista.length > 1
            ? () => {
                setMensaje(null);
                setActual(cola.lista[(indice + 1) % cola.lista.length]?.id ?? null);
              }
            : null
        }
        onGuardada={(nota) => {
          setMensaje(`Guardado: ${entrega.estudiante}, ${nota} / 20.`);
          const resto = cola.lista.filter((e) => e.id !== entrega.id);
          const siguiente = pendientes ? (resto[indice] ?? resto[0]) : undefined;
          if (!siguiente) return volver();
          setCola({ lista: resto, total: cola.total - 1 });
          setActual(siguiente.id);
        }}
      />
    );
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-calificar">
      <h2 id="titulo-calificar">Calificar entregas</h2>
      <div className="fila-campos">
        <div>
          <label htmlFor="cal-estado" className="etiqueta">
            Mostrar
          </label>
          <select
            id="cal-estado"
            className="campo"
            value={filtro.estado}
            onChange={(e) => filtrar({ estado: e.target.value as FiltroEntregas['estado'] })}
          >
            <option value="pendientes">Por calificar</option>
            <option value="calificadas">Ya calificadas</option>
          </select>
        </div>
        <div>
          <label htmlFor="cal-seccion" className="etiqueta">
            Sección
          </label>
          <select
            id="cal-seccion"
            className="campo"
            value={filtro.seccionId ?? ''}
            onChange={(e) => filtrar({ seccionId: e.target.value || null })}
          >
            <option value="">Todas</option>
            {opciones.secciones.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cal-tema" className="etiqueta">
            Tema
          </label>
          <select
            id="cal-tema"
            className="campo"
            value={filtro.tema ?? ''}
            onChange={(e) => filtrar({ tema: Number(e.target.value) || null })}
          >
            <option value="">Todos</option>
            {opciones.temas.map((t) => (
              <option key={t.numero} value={t.numero}>
                {t.numero}. {t.titulo}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mensaje && (
        <p className="exito" role="status">
          {mensaje}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!cola ? (
        !error && <p>Cargando…</p>
      ) : cola.lista.length === 0 ? (
        <p>{pendientes ? 'No hay entregas por calificar.' : 'Todavía no hay entregas calificadas.'}</p>
      ) : (
        <>
          <h3>
            {pendientes ? 'Por calificar' : 'Calificadas'} ({cola.total})
          </h3>
          {cola.total > cola.lista.length && (
            <p className="nota">Se muestran {cola.lista.length}. Usa los filtros para ver las demás.</p>
          )}
          <ul className="lista rejilla" aria-label="Entregas">
            {cola.lista.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  className="lista-item lista-boton"
                  onClick={() => {
                    setMensaje(null);
                    setActual(e.id);
                  }}
                >
                  <span className="lista-titulo">{e.estudiante}</span>
                  <span>
                    <Texto>{e.titulo}</Texto>
                  </span>
                  <span className="nota">
                    {e.seccion} · {fechaHora(e.enviado_en)}
                    {e.nota !== null && ` · Nota: ${e.nota} / 20`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Revision({
  sb,
  entrega: e,
  tema,
  posicion,
  comentarios,
  aviso,
  onVolver,
  onSaltar,
  onGuardada,
}: {
  sb: SupabaseClient;
  entrega: EntregaDocente;
  tema: string;
  posicion: string;
  comentarios: string[];
  aviso: string | null;
  onVolver: () => void;
  onSaltar: (() => void) | null;
  onGuardada: (nota: number) => void;
}) {
  const [clave, setClave] = useState<Clave>(CLAVE_VACIA);
  const [nota, setNota] = useState(e.nota === null ? '' : String(e.nota));
  const [comentario, setComentario] = useState(e.comentario);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    window.scrollTo(0, 0);
    claveDeEjercicio(sb, e.ejercicio_id).then(
      (c) => {
        if (vivo) setClave(c);
      },
      () => {
        if (vivo) setError('No se pudo cargar la clave de respuestas.');
      },
    );
    return () => {
      vivo = false;
    };
  }, [sb, e.ejercicio_id]);

  async function guardar(ev: FormEvent) {
    ev.preventDefault();
    const n = leerNota(nota);
    if (n === null) {
      setError('Escribe una nota entera de 0 a 20.');
      return;
    }
    setGuardando(true);
    setError(null);
    try {
      await calificar(sb, e, n, comentario);
      onGuardada(n);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar la nota.');
      setGuardando(false);
    }
  }

  return (
    <>
      <div className="acciones barra">
        <button type="button" className="boton" onClick={onVolver}>
          ← Entregas
        </button>
        {onSaltar && (
          <button type="button" className="boton" onClick={onSaltar}>
            Dejar para después
          </button>
        )}
      </div>
      <section className="tarjeta" aria-labelledby="titulo-revision">
        {aviso && (
          <p className="exito" role="status">
            {aviso}
          </p>
        )}
        <p className="nota">{posicion}</p>
        <h2 id="titulo-revision">{e.estudiante}</h2>
        <p className="nota">
          {e.seccion} · {tema} · enviado el {fechaHora(e.enviado_en)}
        </p>
        <div className="revision">
          <FotosEntrega sb={sb} rutas={e.fotos} de={`entrega de ${e.estudiante}`} />
          <div className="revision-nota">
            <details>
              <summary>
                <span className="lista-titulo">
                  <Texto>{e.titulo}</Texto>
                </span>
                <span className="nota bloque">Ver enunciado y clave de respuestas</span>
              </summary>
              <VistaEjercicio ejercicio={contenidoDeEntrega(e, clave)} />
            </details>

            <form onSubmit={(ev) => void guardar(ev)} noValidate>
              <label htmlFor="nota" className="etiqueta">
                Nota (0 a 20)
              </label>
              <input
                id="nota"
                className="campo campo-nota"
                inputMode="numeric"
                autoComplete="off"
                maxLength={2}
                value={nota}
                onChange={(ev) => {
                  setNota(ev.target.value);
                  setError(null);
                }}
              />
              <label htmlFor="comentario" className="etiqueta">
                Comentario para el estudiante (opcional)
              </label>
              <textarea
                id="comentario"
                className="campo"
                rows={3}
                maxLength={2000}
                value={comentario}
                onChange={(ev) => setComentario(ev.target.value)}
              />
              {comentarios.length > 0 && (
                <>
                  <label htmlFor="usar-comentario" className="etiqueta">
                    Usar un comentario anterior
                  </label>
                  <select
                    id="usar-comentario"
                    className="campo"
                    value=""
                    onChange={(ev) => {
                      const elegido = comentarios[Number(ev.target.value)];
                      if (elegido)
                        setComentario((c) => (c.trim() ? `${c.trim()}\n${elegido}` : elegido).slice(0, 2000));
                    }}
                  >
                    <option value="" disabled>
                      Elegir…
                    </option>
                    {comentarios.map((c, i) => (
                      <option key={c} value={i}>
                        {c.length > 80 ? `${c.slice(0, 80)}…` : c}
                      </option>
                    ))}
                  </select>
                </>
              )}
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="boton boton-principal boton-ancho" disabled={guardando}>
                {guardando ? 'Guardando…' : e.nota === null ? 'Guardar nota' : 'Corregir nota'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
