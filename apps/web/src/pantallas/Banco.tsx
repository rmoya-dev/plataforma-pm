import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowLeft, Library, Sparkles, Trash2, UserRound } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  cargarBanco,
  contarEntregas,
  eliminarEjercicios,
  guardarEjercicio,
  guardarVarios,
  ocultarEjercicios,
  restaurarEjercicio,
  volverAlOriginal,
  type Destino,
} from '../banco.ts';
import type { Perfil } from '../datos.ts';
import {
  avisoDeEliminar,
  avisoDeEliminarVarios,
  coincideBusqueda,
  copiaDeEjercicio,
  NOMBRE_DIFICULTAD,
  NOMBRE_ORIGEN,
  nombreCarreraEjercicio,
  origenDe,
  separarBanco,
  type CarreraEjercicio,
  type ContenidoEjercicio,
  type Ejercicio,
} from '../ejercicios.ts';
import { cargarTemas, type Tema } from '../temas.ts';
import { Texto } from '../Texto.tsx';
import { FormularioEjercicio } from './FormularioEjercicio.tsx';
import { PegarEjercicios } from './PegarEjercicios.tsx';
import { VistaEjercicio } from './VistaEjercicio.tsx';

type Vista =
  | { tipo: 'lista' }
  | { tipo: 'formulario'; ejercicio: Ejercicio | null; inicial?: ContenidoEjercicio }
  | { tipo: 'pegar'; conIA: boolean };
type FiltroCarrera = CarreraEjercicio | 'todas';
type FiltroOrigen = 'todos' | 'mios' | 'base';

/** Mismo ancho en que styles.css pone la lista y el detalle en una sola columna. */
const UNA_COLUMNA = '(max-width: 59.99rem)';

/** Banco de ejercicios del docente. Sus cambios valen solo para sus secciones. */
export function Banco({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [temas, setTemas] = useState<Tema[]>([]);
  const [banco, setBanco] = useState<{ ejercicios: Ejercicio[]; ocultos: Set<string> } | null>(null);
  const [vista, setVista] = useState<Vista>({ tipo: 'lista' });
  const [tema, setTema] = useState(1);
  const [carrera, setCarrera] = useState<FiltroCarrera>('todas');
  const [origen, setOrigen] = useState<FiltroOrigen>('todos');
  const [busqueda, setBusqueda] = useState('');
  /** Vacío: en computadora se muestra el primero; en celular, solo la lista. */
  const [elegido, setElegido] = useState<string | null>(null);
  const detalle = useRef<HTMLHeadingElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [version, setVersion] = useState(0);
  const [entregas, setEntregas] = useState<ReadonlyMap<string, number>>(new Map());
  /** Vacío: no se está seleccionando. */
  const [seleccion, setSeleccion] = useState<ReadonlySet<string> | null>(null);
  const separado = useMemo(() => separarBanco(banco?.ejercicios ?? [], banco?.ocultos ?? new Set()), [banco]);
  const vigentes = useMemo(() => [...separado.visibles, ...separado.ocultos], [separado]);
  // Quien puede escribir en el banco base.
  const esAdmin = perfil.rol === 'administrador' || perfil.responsable;

  useEffect(() => {
    let vivo = true;
    Promise.all([cargarTemas(sb), cargarBanco(sb, perfil.id)]).then(
      ([t, b]) => {
        if (!vivo) return;
        setTemas(t);
        setBanco(b);
      },
      (e: unknown) => {
        if (vivo) setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo cargar el banco.' });
      },
    );
    // El número de entregas es un dato de apoyo: si no carga, el banco funciona igual.
    contarEntregas(sb, perfil.id).then(
      (n) => {
        if (vivo) setEntregas(n);
      },
      () => undefined,
    );
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, version]);

  function abrir(v: Vista) {
    setMensaje(null);
    setSeleccion(null);
    setVista(v);
  }

  function terminar(texto: string) {
    setVista({ tipo: 'lista' });
    setMensaje({ ok: true, texto });
    setVersion((v) => v + 1);
  }

  async function accion(hacer: () => Promise<void>, exito: string) {
    setOcupado(true);
    setMensaje(null);
    try {
      await hacer();
      setMensaje({ ok: true, texto: exito });
      setVersion((v) => v + 1);
    } catch (e) {
      setMensaje({ ok: false, texto: e instanceof Error ? e.message : 'No se pudo guardar.' });
    } finally {
      setOcupado(false);
    }
  }

  async function guardar(original: Ejercicio | null, datos: ContenidoEjercicio, enBase: boolean) {
    let destino: Destino;
    if (!original) destino = { base: enBase };
    else if (original.docente_id !== null || enBase) destino = { id: original.id };
    else destino = { reemplaza: original.id };
    const id = await guardarEjercicio(sb, datos, destino);
    // Los filtros no deben esconder lo que se acaba de guardar.
    setTema(datos.tema);
    setBusqueda('');
    if (datos.carrera && carrera !== datos.carrera) setCarrera('todas');
    if (origen === (destino.base || (original?.docente_id === null && enBase) ? 'mios' : 'base')) setOrigen('todos');
    setElegido(id);
    terminar('Ejercicio guardado.');
  }

  async function eliminar(e: Ejercicio) {
    setOcupado(true);
    setMensaje(null);
    try {
      const conteo = await contarEntregas(sb, perfil.id);
      if (!window.confirm(avisoDeEliminar(e, conteo.get(e.id) ?? 0))) return;
      await eliminarEjercicios(sb, [e.id]);
      setElegido(null);
      setMensaje({ ok: true, texto: `Se eliminó «${e.titulo}».` });
      setVersion((v) => v + 1);
    } catch (err) {
      setMensaje({ ok: false, texto: err instanceof Error ? err.message : 'No se pudo eliminar.' });
    } finally {
      setOcupado(false);
    }
  }

  async function eliminarVarios(propios: Ejercicio[], excluidos: number) {
    setOcupado(true);
    setMensaje(null);
    try {
      const conteo = await contarEntregas(sb, perfil.id);
      const conEntregas = propios.filter((e) => (conteo.get(e.id) ?? 0) > 0).length;
      if (!window.confirm(avisoDeEliminarVarios(propios.length, conEntregas, excluidos))) return;
      const n = await eliminarEjercicios(
        sb,
        propios.map((e) => e.id),
      );
      setSeleccion(null);
      setMensaje({ ok: true, texto: n === 1 ? 'Se eliminó 1 ejercicio.' : `Se eliminaron ${n} ejercicios.` });
      setVersion((v) => v + 1);
    } catch (err) {
      setMensaje({ ok: false, texto: err instanceof Error ? err.message : 'No se pudieron eliminar.' });
      // Con muchos elegidos, una parte pudo borrarse antes del error.
      setVersion((v) => v + 1);
    } finally {
      setOcupado(false);
    }
  }

  if (vista.tipo === 'formulario') {
    return (
      <FormularioEjercicio
        ejercicio={vista.ejercicio}
        inicial={vista.inicial}
        temas={temas}
        temaInicial={tema || 1}
        esAdmin={esAdmin}
        onGuardar={(datos, enBase) => guardar(vista.ejercicio, datos, enBase)}
        onCancelar={() => abrir({ tipo: 'lista' })}
      />
    );
  }
  if (vista.tipo === 'pegar') {
    return (
      <PegarEjercicios
        temas={temas}
        temaInicial={tema || 1}
        conIA={vista.conIA}
        existentes={vigentes}
        esAdmin={esAdmin}
        onGuardar={async (lista, enBase) => {
          await guardarVarios(sb, lista, enBase);
        }}
        onTerminar={(n, enBase) => {
          // Se muestran aparte, para que no se pierdan entre los del banco base.
          setOrigen(enBase ? 'todos' : 'mios');
          setCarrera('todas');
          setTema(0);
          setBusqueda('');
          setElegido(null);
          terminar(n === 1 ? 'Se guardó 1 ejercicio.' : `Se guardaron ${n} ejercicios.`);
        }}
        onCancelar={() => abrir({ tipo: 'lista' })}
      />
    );
  }

  const pasa = (e: Ejercicio) =>
    (origen === 'todos' || (origen === 'base') === (e.docente_id === null)) &&
    (carrera === 'todas' || e.carrera === null || e.carrera === carrera) &&
    coincideBusqueda(e, busqueda);
  const delTema = (e: Ejercicio) => tema === 0 || e.tema === tema;
  const visibles = separado.visibles.filter((e) => delTema(e) && pasa(e));
  const ocultos = separado.ocultos.filter((e) => delTema(e) && pasa(e));
  const listados = [...visibles, ...ocultos];
  const enOtrosTemas = busqueda.trim() ? vigentes.filter((e) => !delTema(e) && pasa(e)).length : 0;
  const abierto = listados.find((e) => e.id === elegido);
  const mostrado = abierto ?? listados[0];
  // Solo cuenta lo que se ve: cambiar un filtro no debe dejar elegido algo oculto a la vista.
  const elegidos = listados.filter((e) => seleccion?.has(e.id));
  const porOcultar = elegidos.filter((e) => !separado.ocultos.includes(e));
  const porEliminar = elegidos.filter((e) => origenDe(e) === 'propio');
  const puedeEliminar = mostrado !== undefined && !mostrado.reemplaza && (mostrado.docente_id !== null || esAdmin);
  const mostradoOculto = mostrado !== undefined && ocultos.includes(mostrado);
  const nombreTema = (n: number) => temas.find((t) => t.numero === n)?.titulo ?? '';

  function elegir(id: string) {
    setElegido(id);
    setMensaje(null);
    // En celular el detalle ocupa el lugar de la lista.
    if (window.matchMedia(UNA_COLUMNA).matches) requestAnimationFrame(() => detalle.current?.focus());
  }

  function volverALista() {
    const id = elegido;
    setElegido(null);
    setMensaje(null);
    requestAnimationFrame(() => lista.current?.querySelector<HTMLElement>(`[data-id="${id}"]`)?.focus());
  }

  const contenidoFila = (e: Ejercicio) => (
    <>
      <span className="lista-titulo">
        <Texto>{e.titulo}</Texto>
      </span>
      <span className="nota bloque">
        {resumen(e, tema === 0 ? nombreTema(e.tema) : null)}
        {textoEntregas(entregas.get(e.id))}
      </span>
      <Procedencia ejercicio={e} />
    </>
  );

  const filas = (ejercicios: Ejercicio[], etiqueta: string) => (
    <ul className="banco-filas" aria-label={etiqueta}>
      {ejercicios.map((e) => (
        <li key={e.id}>
          {seleccion ? (
            <label className={`banco-fila banco-fila-elegir ${e.docente_id === null ? '' : 'banco-fila-propia'}`}>
              <input
                type="checkbox"
                checked={seleccion.has(e.id)}
                disabled={ocupado}
                onChange={(ev) => {
                  const n = new Set(seleccion);
                  if (ev.target.checked) n.add(e.id);
                  else n.delete(e.id);
                  setSeleccion(n);
                }}
              />
              <span>{contenidoFila(e)}</span>
            </label>
          ) : (
            <button
              type="button"
              className={`banco-fila ${e.docente_id === null ? '' : 'banco-fila-propia'}`}
              data-id={e.id}
              aria-current={e.id === mostrado?.id}
              onClick={() => elegir(e.id)}
            >
              {contenidoFila(e)}
            </button>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="tarjeta" aria-labelledby="titulo-banco">
      <h2 id="titulo-banco">Banco de ejercicios</h2>
      <p className="nota">Lo que cambies aquí vale para todas tus secciones y no afecta a otros docentes.</p>
      <div className="acciones">
        <button
          type="button"
          className="boton boton-principal"
          disabled={!banco}
          onClick={() => abrir({ tipo: 'formulario', ejercicio: null })}
        >
          Agregar ejercicio
        </button>
        <button type="button" className="boton" disabled={!banco} onClick={() => abrir({ tipo: 'pegar', conIA: true })}>
          <Sparkles /> Crear con ayuda de IA
        </button>
        <button
          type="button"
          className="boton"
          disabled={!banco}
          onClick={() => abrir({ tipo: 'pegar', conIA: false })}
        >
          Pegar varios
        </button>
      </div>

      <div className="fila-campos fila-campos-ancha">
        <div>
          <label htmlFor="filtro-buscar" className="etiqueta">
            Buscar
          </label>
          <input
            id="filtro-buscar"
            type="search"
            className="campo"
            value={busqueda}
            placeholder="Título o parte del enunciado"
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="filtro-tema" className="etiqueta">
            Tema
          </label>
          <select id="filtro-tema" className="campo" value={tema} onChange={(e) => setTema(Number(e.target.value))}>
            <option value={0}>Todos los temas</option>
            {temas.map((t) => (
              <option key={t.numero} value={t.numero}>
                {t.numero}. {t.titulo}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filtro-origen" className="etiqueta">
            Origen
          </label>
          <select
            id="filtro-origen"
            className="campo"
            value={origen}
            onChange={(e) => setOrigen(e.target.value as FiltroOrigen)}
          >
            <option value="todos">Todos</option>
            <option value="mios">Solo los míos</option>
            <option value="base">Solo el banco base</option>
          </select>
        </div>
        <div>
          <label htmlFor="filtro-carrera" className="etiqueta">
            Lo que ve
          </label>
          <select
            id="filtro-carrera"
            className="campo"
            value={carrera}
            onChange={(e) => setCarrera(e.target.value as FiltroCarrera)}
          >
            <option value="todas">Cualquier carrera</option>
            <option value="derecho">Derecho</option>
            <option value="psicologia">Psicología</option>
          </select>
        </div>
      </div>

      {mensaje && (
        <p className={mensaje.ok ? 'exito' : 'error'} role={mensaje.ok ? 'status' : 'alert'}>
          {mensaje.texto}
        </p>
      )}

      {!banco ? (
        !mensaje && <p>Cargando…</p>
      ) : (
        <>
          <div className={`banco ${abierto ? 'banco-abierto' : ''}`}>
            <div className="banco-lista" ref={lista}>
              <h3>Ejercicios ({visibles.length})</h3>
              {seleccion ? (
                <div className="banco-seleccion" role="group" aria-label="Acciones para los seleccionados">
                  <p className="nota nota-junta" role="status">
                    {elegidos.length === 1 ? '1 seleccionado' : `${elegidos.length} seleccionados`}
                  </p>
                  <div className="acciones">
                    <button
                      type="button"
                      className="boton"
                      disabled={ocupado || listados.length === 0}
                      onClick={() =>
                        setSeleccion(new Set(elegidos.length === listados.length ? [] : listados.map((e) => e.id)))
                      }
                    >
                      {elegidos.length > 0 && elegidos.length === listados.length ? 'Quitar todos' : 'Todos'}
                    </button>
                    <button
                      type="button"
                      className="boton"
                      disabled={ocupado || porOcultar.length === 0}
                      onClick={() =>
                        void accion(
                          async () => {
                            await ocultarEjercicios(
                              sb,
                              perfil.id,
                              porOcultar.map((e) => e.id),
                            );
                            setSeleccion(null);
                          },
                          porOcultar.length === 1
                            ? 'Se ocultó 1 ejercicio en tus secciones.'
                            : `Se ocultaron ${porOcultar.length} ejercicios en tus secciones.`,
                        )
                      }
                    >
                      Ocultar ({porOcultar.length})
                    </button>
                    <button
                      type="button"
                      className="boton boton-peligro"
                      disabled={ocupado || porEliminar.length === 0}
                      onClick={() => void eliminarVarios(porEliminar, elegidos.length - porEliminar.length)}
                    >
                      <Trash2 /> Eliminar ({porEliminar.length})
                    </button>
                    <button type="button" className="boton" disabled={ocupado} onClick={() => setSeleccion(null)}>
                      Terminar
                    </button>
                  </div>
                  <p className="nota nota-junta">Aquí solo se eliminan los que dicen «Tuyo».</p>
                </div>
              ) : (
                listados.length > 1 && (
                  <button
                    type="button"
                    className="boton banco-elegir"
                    onClick={() => {
                      setMensaje(null);
                      setElegido(null);
                      setSeleccion(new Set());
                    }}
                  >
                    Seleccionar varios
                  </button>
                )
              )}
              {visibles.length === 0 && (
                <p>
                  {busqueda.trim()
                    ? 'No encontramos ejercicios con esa búsqueda.'
                    : 'No hay ejercicios con este filtro. Agrega uno o pega varios.'}
                </p>
              )}
              {filas(visibles, 'Ejercicios visibles')}
              {ocultos.length > 0 && (
                <>
                  <h3>Ocultos ({ocultos.length})</h3>
                  <p className="nota nota-junta">Tus estudiantes no los ven.</p>
                  {filas(ocultos, 'Ejercicios ocultos')}
                </>
              )}
              {enOtrosTemas > 0 && (
                <button type="button" className="boton" onClick={() => setTema(0)}>
                  Ver {enOtrosTemas} más en otros temas
                </button>
              )}
            </div>

            {mostrado && !seleccion && (
              <article className="banco-detalle" aria-labelledby="titulo-detalle">
                <button type="button" className="boton banco-volver" onClick={volverALista}>
                  <ArrowLeft /> Volver a la lista
                </button>
                <h3 id="titulo-detalle" ref={detalle} tabIndex={-1}>
                  <Texto>{mostrado.titulo}</Texto>
                </h3>
                <p className="nota nota-junta">
                  {resumen(mostrado, nombreTema(mostrado.tema))}
                  {mostradoOculto && ' · Oculto'}
                  {textoEntregas(entregas.get(mostrado.id))}
                </p>
                <Procedencia ejercicio={mostrado} />
                <div className="acciones">
                  {mostradoOculto ? (
                    <button
                      type="button"
                      className="boton"
                      disabled={ocupado}
                      onClick={() =>
                        void accion(() => restaurarEjercicio(sb, perfil.id, mostrado.id), 'Ejercicio restaurado.')
                      }
                    >
                      Restaurar
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="boton"
                        disabled={ocupado}
                        onClick={() => abrir({ tipo: 'formulario', ejercicio: mostrado })}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="boton"
                        disabled={ocupado}
                        onClick={() =>
                          abrir({ tipo: 'formulario', ejercicio: null, inicial: copiaDeEjercicio(mostrado) })
                        }
                      >
                        Duplicar
                      </button>
                      <button
                        type="button"
                        className="boton"
                        disabled={ocupado}
                        onClick={() => {
                          setElegido(mostrado.id);
                          void accion(
                            () => ocultarEjercicios(sb, perfil.id, [mostrado.id]),
                            'Ejercicio oculto en tus secciones.',
                          );
                        }}
                      >
                        Ocultar
                      </button>
                      {mostrado.reemplaza && (
                        <button
                          type="button"
                          className="boton"
                          disabled={ocupado}
                          onClick={() => {
                            if (window.confirm('Se borrará tu versión y volverá el ejercicio original. ¿Continuar?')) {
                              setElegido(mostrado.reemplaza);
                              void accion(() => volverAlOriginal(sb, mostrado), 'Volvió el ejercicio original.');
                            }
                          }}
                        >
                          Volver al original
                        </button>
                      )}
                    </>
                  )}
                  {puedeEliminar && (
                    <button
                      type="button"
                      className="boton boton-peligro"
                      disabled={ocupado}
                      onClick={() => void eliminar(mostrado)}
                    >
                      <Trash2 /> Eliminar
                    </button>
                  )}
                </div>
                {mostrado.docente_id === null && !esAdmin && (
                  <p className="nota nota-junta">
                    Es del banco base, común a todos los docentes: puedes ocultarlo, pero no eliminarlo.
                  </p>
                )}
                <VistaEjercicio ejercicio={mostrado} />
              </article>
            )}
          </div>
        </>
      )}
    </section>
  );
}

/** El color distingue de un vistazo; el ícono y el texto lo dicen sin depender de él. */
function Procedencia({ ejercicio }: { ejercicio: Ejercicio }) {
  const origen = origenDe(ejercicio);
  return (
    <span className={`procedencia procedencia-${origen}`}>
      {origen === 'base' ? <Library /> : <UserRound />} {NOMBRE_ORIGEN[origen]}
    </span>
  );
}

function textoEntregas(n: number | undefined): string {
  return n ? ` · ${n === 1 ? '1 entrega' : `${n} entregas`}` : '';
}

function resumen(e: Ejercicio, tema: string | null): string {
  return [tema, nombreCarreraEjercicio(e.carrera), NOMBRE_DIFICULTAD[e.dificultad]].filter(Boolean).join(' · ');
}
