import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  cargarBanco,
  guardarEjercicio,
  guardarVarios,
  ocultarEjercicio,
  restaurarEjercicio,
  volverAlOriginal,
  type Destino,
} from '../banco.ts';
import type { Perfil } from '../datos.ts';
import {
  coincideBusqueda,
  copiaDeEjercicio,
  NOMBRE_DIFICULTAD,
  nombreCarreraEjercicio,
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

/** Mismo ancho en que styles.css pone la lista y el detalle en una sola columna. */
const UNA_COLUMNA = '(max-width: 59.99rem)';

/** Banco de ejercicios del docente. Sus cambios valen solo para sus secciones. */
export function Banco({ sb, perfil }: { sb: SupabaseClient; perfil: Perfil }) {
  const [temas, setTemas] = useState<Tema[]>([]);
  const [banco, setBanco] = useState<{ ejercicios: Ejercicio[]; ocultos: Set<string> } | null>(null);
  const [vista, setVista] = useState<Vista>({ tipo: 'lista' });
  const [tema, setTema] = useState(1);
  const [carrera, setCarrera] = useState<FiltroCarrera>('todas');
  const [busqueda, setBusqueda] = useState('');
  /** Vacío: en computadora se muestra el primero; en celular, solo la lista. */
  const [elegido, setElegido] = useState<string | null>(null);
  const detalle = useRef<HTMLHeadingElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const [mensaje, setMensaje] = useState<{ ok: boolean; texto: string } | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const [version, setVersion] = useState(0);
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
    return () => {
      vivo = false;
    };
  }, [sb, perfil.id, version]);

  function abrir(v: Vista) {
    setMensaje(null);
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
    setElegido(id);
    terminar('Ejercicio guardado.');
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
        esAdmin={esAdmin}
        onGuardar={async (lista, enBase) => {
          await guardarVarios(sb, lista, enBase);
        }}
        onTerminar={(n) => {
          setTema(0);
          setBusqueda('');
          setElegido(null);
          terminar(n === 1 ? 'Se guardó 1 ejercicio.' : `Se guardaron ${n} ejercicios.`);
        }}
        onCancelar={() => abrir({ tipo: 'lista' })}
      />
    );
  }

  const separado = separarBanco(banco?.ejercicios ?? [], banco?.ocultos ?? new Set());
  const pasa = (e: Ejercicio) =>
    (carrera === 'todas' || e.carrera === null || e.carrera === carrera) && coincideBusqueda(e, busqueda);
  const delTema = (e: Ejercicio) => tema === 0 || e.tema === tema;
  const visibles = separado.visibles.filter((e) => delTema(e) && pasa(e));
  const ocultos = separado.ocultos.filter((e) => delTema(e) && pasa(e));
  const listados = [...visibles, ...ocultos];
  const enOtrosTemas = busqueda.trim()
    ? [...separado.visibles, ...separado.ocultos].filter((e) => !delTema(e) && pasa(e)).length
    : 0;
  const abierto = listados.find((e) => e.id === elegido);
  const mostrado = abierto ?? listados[0];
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

  const filas = (ejercicios: Ejercicio[], etiqueta: string) => (
    <ul className="banco-filas" aria-label={etiqueta}>
      {ejercicios.map((e) => (
        <li key={e.id}>
          <button
            type="button"
            className="banco-fila"
            data-id={e.id}
            aria-current={e.id === mostrado?.id}
            onClick={() => elegir(e.id)}
          >
            <span className="lista-titulo">
              <Texto>{e.titulo}</Texto>
            </span>
            <span className="nota bloque">{resumen(e, tema === 0 ? nombreTema(e.tema) : null)}</span>
          </button>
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

            {mostrado && (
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
                </p>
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
                            () => ocultarEjercicio(sb, perfil.id, mostrado.id),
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
                </div>
                <VistaEjercicio ejercicio={mostrado} />
              </article>
            )}
          </div>
        </>
      )}
    </section>
  );
}

function origen(e: Ejercicio): string {
  if (e.docente_id === null) return 'Banco base';
  return e.reemplaza ? 'Tu versión' : 'Tuyo';
}

function resumen(e: Ejercicio, tema: string | null): string {
  return [tema, nombreCarreraEjercicio(e.carrera), NOMBRE_DIFICULTAD[e.dificultad], origen(e)]
    .filter(Boolean)
    .join(' · ');
}
