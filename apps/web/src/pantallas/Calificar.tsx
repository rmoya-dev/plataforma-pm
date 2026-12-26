import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowRight, ClipboardCheck, ClipboardList, LockOpen } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { seccionesDocente, type Perfil, type SeccionConConteo } from '../datos.ts';
import { CLAVE_VACIA, type Clave } from '../ejercicios.ts';
import {
  agruparEntregas,
  calificar,
  claveDeEjercicio,
  comentariosUsados,
  contarEntregas,
  contenidoDeEntrega,
  entregasParaCalificar,
  fechaHora,
  leerNota,
  reabrirEntrega,
  type Agrupacion,
  type EntregaDocente,
  type FiltroEntregas,
} from '../entregas.ts';
import { cargarTemas, type Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { FotosEntrega } from './FotosEntrega.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

const NOTAS_RAPIDAS = [20, 18, 16, 14, 12, 10, 5, 0] as const;

/** Entregas del docente por estudiante o por ejercicio. Al guardar pasa a la siguiente del mismo grupo. */
export function Calificar({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [filtro, setFiltro] = useState<FiltroEntregas>({ estado: 'pendientes', seccionId: null, tema: null });
  const [opciones, setOpciones] = useState<{ secciones: SeccionConConteo[]; temas: Tema[] }>({
    secciones: [],
    temas: [],
  });
  const [cola, setCola] = useState<{ lista: EntregaDocente[]; total: number } | null>(null);
  const [otras, setOtras] = useState<number | null>(null);
  const [por, setPor] = useState<Agrupacion>('estudiante');
  const [conClave, setConClave] = useState(false);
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
    const contrario = filtro.estado === 'pendientes' ? 'calificadas' : 'pendientes';
    Promise.all([
      entregasParaCalificar(sb, perfil.id, filtro),
      comentariosUsados(sb, perfil.id),
      contarEntregas(sb, perfil.id, { ...filtro, estado: contrario }),
    ]).then(
      ([c, k, n]) => {
        if (!vivo) return;
        setCola(c);
        setOtras(n);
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
  const grupos = agruparEntregas(cola?.lista ?? [], por);
  // La cola sigue el orden de los grupos: se termina un estudiante o un ejercicio antes de pasar al otro.
  const orden = grupos.flatMap((g) => g.entregas);
  const indice = orden.findIndex((e) => e.id === actual);
  const entrega = orden[indice];
  const cuantas = { pendientes: pendientes ? cola?.total : otras, calificadas: pendientes ? otras : cola?.total };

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
        posicion={pendientes ? `${indice + 1} de ${orden.length} por calificar` : 'Corregir una nota'}
        comentarios={comentarios}
        aviso={mensaje}
        conClave={conClave}
        onClave={setConClave}
        onReabierta={() => {
          setMensaje(`${entrega.estudiante} ya puede cambiar sus fotos.`);
          volver();
        }}
        onVolver={() => {
          setMensaje(null);
          volver();
        }}
        onSaltar={
          pendientes && cola.lista.length > 1
            ? () => {
                setMensaje(null);
                setActual(orden[(indice + 1) % orden.length]?.id ?? null);
              }
            : null
        }
        onGuardada={(nota) => {
          setMensaje(`Guardado: ${entrega.estudiante}, ${nota} / 20.`);
          const resto = orden.filter((e) => e.id !== entrega.id);
          const siguiente = pendientes ? (resto[indice] ?? resto[0]) : undefined;
          if (!siguiente) return volver();
          setCola({ lista: resto, total: cola.total - 1 });
          setOtras((n) => (n === null ? null : n + 1));
          setActual(siguiente.id);
        }}
      />
    );
  }

  return (
    <section className="tarjeta" aria-labelledby="titulo-calificar">
      <h2 id="titulo-calificar">Calificar entregas</h2>
      <div className="modos" role="group" aria-label="Mostrar">
        {(['pendientes', 'calificadas'] as const).map((e) => (
          <button key={e} type="button" aria-pressed={filtro.estado === e} onClick={() => filtrar({ estado: e })}>
            {e === 'pendientes' ? <ClipboardList /> : <ClipboardCheck />}{' '}
            {e === 'pendientes' ? 'Por calificar' : 'Calificadas'}
            {cuantas[e] != null && ` (${cuantas[e]})`}
          </button>
        ))}
      </div>
      <div className="fila-campos">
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
        <div>
          <label htmlFor="cal-por" className="etiqueta">
            Agrupar por
          </label>
          <select id="cal-por" className="campo" value={por} onChange={(e) => setPor(e.target.value as Agrupacion)}>
            <option value="estudiante">Estudiante</option>
            <option value="ejercicio">Ejercicio</option>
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
          {cola.total > cola.lista.length && (
            <p className="nota">Se muestran {cola.lista.length}. Usa los filtros para ver las demás.</p>
          )}
          <div className="lista rejilla rejilla-ancha">
            {grupos.map(({ clave, entregas: suyas }) => {
              const [primera] = suyas;
              if (!primera) return null;
              const nombre = por === 'estudiante' ? primera.estudiante : primera.titulo;
              return (
                <section key={clave} className="grupo-entregas" aria-label={nombre}>
                  <h4>
                    <Texto>{nombre}</Texto>
                  </h4>
                  <span className="nota">
                    {por === 'estudiante' ? primera.seccion : nombreTema(primera.tema)} · {suyas.length}{' '}
                    {pendientes ? 'por calificar' : suyas.length === 1 ? 'calificada' : 'calificadas'}
                  </span>
                  <ul className="lista" aria-label={`Entregas de ${nombre}`}>
                    {suyas.map((e) => (
                      <li key={e.id}>
                        <button
                          type="button"
                          className="fila-entrega"
                          onClick={() => {
                            setMensaje(null);
                            setActual(e.id);
                          }}
                        >
                          <span>
                            <Texto>{por === 'estudiante' ? e.titulo : e.estudiante}</Texto>
                            <span className="nota bloque">
                              {por === 'estudiante' ? `Tema ${e.tema}` : e.seccion} · {fechaHora(e.enviado_en)}
                              {pendientes && !e.confirmado_en && (
                                <>
                                  {' '}
                                  · <span className="sin-confirmar">Sin confirmar</span>
                                </>
                              )}
                            </span>
                          </span>
                          {e.nota === null ? <ArrowRight /> : <strong>{e.nota} / 20</strong>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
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
  conClave,
  onClave,
  onReabierta,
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
  /** El enunciado y la clave siguen abiertos o cerrados al pasar a la siguiente. */
  conClave: boolean;
  onClave: (abierta: boolean) => void;
  onReabierta: () => void;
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

  async function reabrir() {
    if (
      !window.confirm(`${e.estudiante} podrá cambiar las fotos de este ejercicio si el tema sigue abierto. ¿Continuar?`)
    )
      return;
    setGuardando(true);
    setError(null);
    try {
      await reabrirEntrega(sb, e.id);
      onReabierta();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo completar.');
      setGuardando(false);
    }
  }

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
          {e.nota === null && !e.confirmado_en && (
            <>
              {' '}
              · <span className="sin-confirmar">Sin confirmar</span>: todavía puede cambiar sus fotos
            </>
          )}
        </p>
        <div className="revision">
          <FotosEntrega sb={sb} rutas={e.fotos} de={`entrega de ${e.estudiante}`} />
          <div className="revision-nota">
            <details open={conClave} onToggle={(ev) => onClave(ev.currentTarget.open)}>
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
              <div className="notas-rapidas" role="group" aria-label="Notas rápidas">
                {NOTAS_RAPIDAS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="boton"
                    aria-pressed={nota === String(n)}
                    onClick={() => {
                      setNota(String(n));
                      setError(null);
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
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
              {e.nota === null && e.confirmado_en && (
                <button type="button" className="boton boton-ancho" disabled={guardando} onClick={() => void reabrir()}>
                  <LockOpen /> Permitir que cambie la foto
                </button>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
